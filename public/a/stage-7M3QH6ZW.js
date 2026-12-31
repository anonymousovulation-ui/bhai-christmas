var Su=0,wc=1,Eu=2;var Lr=1,wu=2,Ui=3,Fi=0,je=1,xe=2,is=0,Bs=1,Oi=2,Tc=3,Ac=4,Mo=5;var ss=100,Tu=101,Au=102,Ru=103,Cu=104,Pu=200,bo=201,Iu=202,Lu=203,Rc=204,Dr=205,Du=206,Nu=207,Uu=208,Fu=209,Ou=210,Bu=211,zu=212,Hu=213,ku=214,za=0,Ha=1,ka=2,ws=3,Ga=4,Va=5,Wa=6,Xa=7,Cc=0,Gu=1,Vu=2,In=0,Pc=1,Ic=2,Lc=3,Nr=4,Dc=5,Nc=6,Uc=7;var Fc=300,yi=301,Bi=302,Ur=303,Fr=304,Ji=1e3,ri=1001,qa=1002,He=1003,So=1004;var Oc=1005;var We=1006,Wu=1007;var ti=1008;var bn=1009,Bc=1010,zc=1011,zs=1012,Eo=1013,Ln=1014,Dn=1015,vn=1016,wo=1017,To=1018,rs=1020,Hc=35902,Or=35899,kc=1021,Br=1022,Nn=1023,ai=1026,hi=1027,Ao=1028,Ro=1029,zi=1030,Co=1031;var Po=1033,zr=33776,Hr=33777,kr=33778,Gr=33779,Io=35840,Lo=35841,Do=35842,No=35843,Uo=36196,Fo=37492,Oo=37496,Bo=37488,zo=37489,Vr=37490,Ho=37491,ko=37808,Go=37809,Vo=37810,Wo=37811,Xo=37812,qo=37813,Yo=37814,Zo=37815,Ko=37816,Jo=37817,$o=37818,Qo=37819,jo=37820,tl=37821,el=36492,nl=36494,il=36495,sl=36283,rl=36284,Wr=36285,al=36286;var ar=2300,Ya=2301,Oa=2302,fc=2303,dc=2400,pc=2401,mc=2402;var Xu=3200;var ol=0,qu=1,Mi="",rn="srgb",or="srgb-linear",lr="linear",Ae="srgb";var Ba=7680;var Yu=519,Zu=512,Ku=513,Ju=514,Gc=515,$u=516,Qu=517,Vc=518,Wc=519,ju=35044,Xc=35048;var qc="300 es",On=2e3,Ts=2001;function md(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var gd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(gd.Float16Array=Float16Array);function xd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function cr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function tf(){let i=cr("canvas");return i.style.display="block",i}var zh={},As=null;function Yc(...i){let t="THREE."+i.shift();As?As("log",t,...i):console.log(t,...i)}function ef(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Qt(...i){i=ef(i);let t="THREE."+i.shift();if(As)As("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Zt(...i){i=ef(i);let t="THREE."+i.shift();if(As)As("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Bn(...i){let t=i.join(" ");t in zh||(zh[t]=!0,Qt(...i))}function nf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var sf={[za]:za,[ka]:Wa,[Ga]:Ga,[ws]:Va,[Ha]:Ha,[Wa]:ka,[Xa]:Xa,[Va]:ws},oi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var zl=Math.PI/180,Za=180/Math.PI;function Hs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ln[i&255]+ln[i>>8&255]+ln[i>>16&255]+ln[i>>24&255]+"-"+ln[t&255]+ln[t>>8&255]+"-"+ln[t>>16&15|64]+ln[t>>24&255]+"-"+ln[e&63|128]+ln[e>>8&255]+"-"+ln[e>>16&255]+ln[e>>24&255]+ln[n&255]+ln[n>>8&255]+ln[n>>16&255]+ln[n>>24&255]).toLowerCase()}function ue(i,t,e){return Math.max(t,Math.min(e,i))}function vd(i,t){return(i%t+t)%t}function Hl(i,t,e){return(1-e)*i+e*t}function ll(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Zc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function _d(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Zc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function yd(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Zc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var th=class th{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};th.prototype.isVector2=!0;var it=th,Ze=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],d=r[a+1],p=r[a+2],x=r[a+3];if(u!==x||c!==f||l!==d||h!==p){let m=c*f+l*d+h*p+u*x;m<0&&(f=-f,d=-d,p=-p,x=-x,m=-m);let g=1-o;if(m<.9995){let _=Math.acos(m),M=Math.sin(_);g=Math.sin(g*_)/M,o=Math.sin(o*_)/M,c=c*g+f*o,l=l*g+d*o,h=h*g+p*o,u=u*g+x*o}else{c=c*g+f*o,l=l*g+d*o,h=h*g+p*o,u=u*g+x*o;let _=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=_,l*=_,h*=_,u*=_}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[a],f=r[a+1],d=r[a+2],p=r[a+3];return t[e]=o*p+h*u+c*d-l*f,t[e+1]=c*p+h*f+l*u-o*d,t[e+2]=l*p+h*d+o*f-c*u,t[e+3]=h*p-o*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(r/2),f=c(n/2),d=c(s/2),p=c(r/2);switch(a){case"XYZ":this._x=f*h*u+l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u+f*d*p;break;case"YZX":this._x=f*h*u+l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u-f*d*p;break;case"XZY":this._x=f*h*u-l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u+f*d*p;break;default:Qt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(a-s)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+l)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-l)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ue(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},eh=class eh{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Hh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Hh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return kl.copy(this).projectOnVector(t),this.sub(kl)}reflect(t){return this.sub(kl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};eh.prototype.isVector3=!0;var N=eh,kl=new N,Hh=new Ze,nh=class nh{constructor(t,e,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],x=s[0],m=s[3],g=s[6],_=s[1],M=s[4],y=s[7],T=s[2],b=s[5],v=s[8];return r[0]=a*x+o*_+c*T,r[3]=a*m+o*M+c*b,r[6]=a*g+o*y+c*v,r[1]=l*x+h*_+u*T,r[4]=l*m+h*M+u*b,r[7]=l*g+h*y+u*v,r[2]=f*x+d*_+p*T,r[5]=f*m+d*M+p*b,r[8]=f*g+d*y+p*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*a-o*l,f=o*c-h*r,d=l*r-a*c,p=e*u+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=u*x,t[1]=(s*l-h*n)*x,t[2]=(o*n-s*a)*x,t[3]=f*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-o*e)*x,t[6]=d*x,t[7]=(n*c-l*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return Bn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Gl.makeScale(t,e)),this}rotate(t){return Bn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Gl.makeRotation(-t)),this}translate(t,e){return Bn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Gl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};nh.prototype.isMatrix3=!0;var ee=nh,Gl=new ee,kh=new ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Gh=new ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Md(){let i={enabled:!0,workingColorSpace:or,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ae&&(s.r=vi(s.r),s.g=vi(s.g),s.b=vi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ae&&(s.r=Es(s.r),s.g=Es(s.g),s.b=Es(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Mi?lr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[or]:{primaries:t,whitePoint:n,transfer:lr,toXYZ:kh,fromXYZ:Gh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:rn},outputColorSpaceConfig:{drawingBufferColorSpace:rn}},[rn]:{primaries:t,whitePoint:n,transfer:Ae,toXYZ:kh,fromXYZ:Gh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:rn}}}),i}var ye=Md();function vi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Es(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var hs,Ka=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{hs===void 0&&(hs=cr("canvas")),hs.width=t.width,hs.height=t.height;let s=hs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=hs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=cr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=vi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(vi(e[n]/255)*255):e[n]=vi(e[n]);return{data:e,width:t.width,height:t.height}}else return Qt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},bd=0,Rs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:bd++}),this.uuid=Hs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Vl(s[a].image)):r.push(Vl(s[a]))}else r=Vl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Vl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ka.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Qt("Texture: Unable to serialize Texture."),{})}var Sd=0,Wl=new N,dn=class i extends oi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ri,s=ri,r=We,a=ti,o=Nn,c=bn,l=i.DEFAULT_ANISOTROPY,h=Mi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Sd++}),this.uuid=Hs(),this.name="",this.source=new Rs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new it(0,0),this.repeat=new it(1,1),this.center=new it(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ee,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Wl).x}get height(){return this.source.getSize(Wl).y}get depth(){return this.source.getSize(Wl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Qt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Qt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Fc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ji:t.x=t.x-Math.floor(t.x);break;case ri:t.x=t.x<0?0:1;break;case qa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ji:t.y=t.y-Math.floor(t.y);break;case ri:t.y=t.y<0?0:1;break;case qa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};dn.DEFAULT_IMAGE=null;dn.DEFAULT_MAPPING=Fc;dn.DEFAULT_ANISOTROPY=1;var ih=class ih{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ue(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],p=c[9],x=c[2],m=c[6],g=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(p+m)<.1&&Math.abs(l+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(l+1)/2,y=(d+1)/2,T=(g+1)/2,b=(h+f)/4,v=(u+x)/4,S=(p+m)/4;return M>y&&M>T?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=b/n,r=v/n):y>T?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=b/s,r=S/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=v/r,s=S/r),this.set(n,s,r,e),this}let _=Math.sqrt((m-p)*(m-p)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(m-p)/_,this.y=(u-x)/_,this.z=(f-h)/_,this.w=Math.acos((l+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this.w=ue(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this.w=ue(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};ih.prototype.isVector4=!0;var Re=ih,Ja=class extends oi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:We,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Re(0,0,t,e),this.scissorTest=!1,this.viewport=new Re(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new dn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:We,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=t,c.height=e,c.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Rs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},pn=class extends Ja{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},hr=class extends dn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=He,this.minFilter=He,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var $a=class extends dn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=He,this.minFilter=He,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var yo=class yo{constructor(t,e,n,s,r,a,o,c,l,h,u,f,d,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,h,u,f,d,p,x,m)}set(t,e,n,s,r,a,o,c,l,h,u,f,d,p,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=c,g[2]=l,g[6]=h,g[10]=u,g[14]=f,g[3]=d,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new yo().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/us.setFromMatrixColumn(t,0).length(),r=1/us.setFromMatrixColumn(t,1).length(),a=1/us.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,d=a*u,p=o*h,x=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+p*l,e[5]=f-x*l,e[9]=-o*c,e[2]=x-f*l,e[6]=p+d*l,e[10]=a*c}else if(t.order==="YXZ"){let f=c*h,d=c*u,p=l*h,x=l*u;e[0]=f+x*o,e[4]=p*o-d,e[8]=a*l,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-p,e[6]=x+f*o,e[10]=a*c}else if(t.order==="ZXY"){let f=c*h,d=c*u,p=l*h,x=l*u;e[0]=f-x*o,e[4]=-a*u,e[8]=p+d*o,e[1]=d+p*o,e[5]=a*h,e[9]=x-f*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let f=a*h,d=a*u,p=o*h,x=o*u;e[0]=c*h,e[4]=p*l-d,e[8]=f*l+x,e[1]=c*u,e[5]=x*l+f,e[9]=d*l-p,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let f=a*c,d=a*l,p=o*c,x=o*l;e[0]=c*h,e[4]=x-f*u,e[8]=p*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=d*u+p,e[10]=f-x*u}else if(t.order==="XZY"){let f=a*c,d=a*l,p=o*c,x=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+x,e[5]=a*h,e[9]=d*u-p,e[2]=p*u-d,e[6]=o*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ed,t,wd)}lookAt(t,e,n){let s=this.elements;return En.subVectors(t,e),En.lengthSq()===0&&(En.z=1),En.normalize(),wi.crossVectors(n,En),wi.lengthSq()===0&&(Math.abs(n.z)===1?En.x+=1e-4:En.z+=1e-4,En.normalize(),wi.crossVectors(n,En)),wi.normalize(),oa.crossVectors(En,wi),s[0]=wi.x,s[4]=oa.x,s[8]=En.x,s[1]=wi.y,s[5]=oa.y,s[9]=En.y,s[2]=wi.z,s[6]=oa.z,s[10]=En.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],x=n[6],m=n[10],g=n[14],_=n[3],M=n[7],y=n[11],T=n[15],b=s[0],v=s[4],S=s[8],C=s[12],A=s[1],L=s[5],O=s[9],I=s[13],F=s[2],B=s[6],q=s[10],H=s[14],Q=s[3],W=s[7],tt=s[11],pt=s[15];return r[0]=a*b+o*A+c*F+l*Q,r[4]=a*v+o*L+c*B+l*W,r[8]=a*S+o*O+c*q+l*tt,r[12]=a*C+o*I+c*H+l*pt,r[1]=h*b+u*A+f*F+d*Q,r[5]=h*v+u*L+f*B+d*W,r[9]=h*S+u*O+f*q+d*tt,r[13]=h*C+u*I+f*H+d*pt,r[2]=p*b+x*A+m*F+g*Q,r[6]=p*v+x*L+m*B+g*W,r[10]=p*S+x*O+m*q+g*tt,r[14]=p*C+x*I+m*H+g*pt,r[3]=_*b+M*A+y*F+T*Q,r[7]=_*v+M*L+y*B+T*W,r[11]=_*S+M*O+y*q+T*tt,r[15]=_*C+M*I+y*H+T*pt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],p=t[3],x=t[7],m=t[11],g=t[15],_=c*d-l*f,M=o*d-l*u,y=o*f-c*u,T=a*d-l*h,b=a*f-c*h,v=a*u-o*h;return e*(x*_-m*M+g*y)-n*(p*_-m*T+g*b)+s*(p*M-x*T+g*v)-r*(p*y-x*b+m*v)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],c=t[2],l=t[6],h=t[10];return e*(a*h-o*l)-n*(r*h-o*c)+s*(r*l-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],p=t[12],x=t[13],m=t[14],g=t[15],_=e*o-n*a,M=e*c-s*a,y=e*l-r*a,T=n*c-s*o,b=n*l-r*o,v=s*l-r*c,S=h*x-u*p,C=h*m-f*p,A=h*g-d*p,L=u*m-f*x,O=u*g-d*x,I=f*g-d*m,F=_*I-M*O+y*L+T*A-b*C+v*S;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/F;return t[0]=(o*I-c*O+l*L)*B,t[1]=(s*O-n*I-r*L)*B,t[2]=(x*v-m*b+g*T)*B,t[3]=(f*b-u*v-d*T)*B,t[4]=(c*A-a*I-l*C)*B,t[5]=(e*I-s*A+r*C)*B,t[6]=(m*y-p*v-g*M)*B,t[7]=(h*v-f*y+d*M)*B,t[8]=(a*O-o*A+l*S)*B,t[9]=(n*A-e*O-r*S)*B,t[10]=(p*b-x*y+g*_)*B,t[11]=(u*y-h*b-d*_)*B,t[12]=(o*C-a*L-c*S)*B,t[13]=(e*L-n*C+s*S)*B,t[14]=(x*M-p*T-m*_)*B,t[15]=(h*T-u*M+f*_)*B,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,u=o+o,f=r*l,d=r*h,p=r*u,x=a*h,m=a*u,g=o*u,_=c*l,M=c*h,y=c*u,T=n.x,b=n.y,v=n.z;return s[0]=(1-(x+g))*T,s[1]=(d+y)*T,s[2]=(p-M)*T,s[3]=0,s[4]=(d-y)*b,s[5]=(1-(f+g))*b,s[6]=(m+_)*b,s[7]=0,s[8]=(p+M)*v,s[9]=(m-_)*v,s[10]=(1-(f+x))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=us.set(s[0],s[1],s[2]).length(),o=us.set(s[4],s[5],s[6]).length(),c=us.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Xn.copy(this);let l=1/a,h=1/o,u=1/c;return Xn.elements[0]*=l,Xn.elements[1]*=l,Xn.elements[2]*=l,Xn.elements[4]*=h,Xn.elements[5]*=h,Xn.elements[6]*=h,Xn.elements[8]*=u,Xn.elements[9]*=u,Xn.elements[10]*=u,e.setFromRotationMatrix(Xn),n.x=a,n.y=o,n.z=c,this}makePerspective(t,e,n,s,r,a,o=On,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),p,x;if(c)p=r/(a-r),x=a*r/(a-r);else if(o===On)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Ts)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=On,c=!1){let l=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s),p,x;if(c)p=1/(a-r),x=a/(a-r);else if(o===On)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===Ts)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};yo.prototype.isMatrix4=!0;var oe=yo,us=new N,Xn=new oe,Ed=new N(0,0,0),wd=new N(1,1,1),wi=new N,oa=new N,En=new N,Vh=new oe,Wh=new Ze,yn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ue(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ue(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ue(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ue(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ue(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ue(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Qt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Vh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Vh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Wh.setFromEuler(this),this.setFromQuaternion(Wh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};yn.DEFAULT_ORDER="XYZ";var Cs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Td=0,Xh=new N,fs=new Ze,di=new oe,la=new N,$s=new N,Ad=new N,Rd=new Ze,qh=new N(1,0,0),Yh=new N(0,1,0),Zh=new N(0,0,1),Kh={type:"added"},Cd={type:"removed"},ds={type:"childadded",child:null},Xl={type:"childremoved",child:null},ql=!0,Yl=!0,Oe=class i extends oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Td++}),this.uuid=Hs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new N,e=new yn,n=new Ze,s=new N(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new oe},normalMatrix:{value:new ee}}),this.matrix=new oe,this.matrixWorld=new oe,this.matrixAutoUpdate=ql,this.matrixWorldAutoUpdate=Yl,this.matrixWorldNeedsUpdate=!1,this.layers=new Cs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return fs.setFromAxisAngle(t,e),this.quaternion.multiply(fs),this}rotateOnWorldAxis(t,e){return fs.setFromAxisAngle(t,e),this.quaternion.premultiply(fs),this}rotateX(t){return this.rotateOnAxis(qh,t)}rotateY(t){return this.rotateOnAxis(Yh,t)}rotateZ(t){return this.rotateOnAxis(Zh,t)}translateOnAxis(t,e){return Xh.copy(t).applyQuaternion(this.quaternion),this.position.add(Xh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(qh,t)}translateY(t){return this.translateOnAxis(Yh,t)}translateZ(t){return this.translateOnAxis(Zh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(di.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?la.copy(t):la.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),$s.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?di.lookAt($s,la,this.up):di.lookAt(la,$s,this.up),this.quaternion.setFromRotationMatrix(di),s&&(di.extractRotation(s.matrixWorld),fs.setFromRotationMatrix(di),this.quaternion.premultiply(fs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Zt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Kh),ds.child=t,this.dispatchEvent(ds),ds.child=null):Zt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Cd),Xl.child=t,this.dispatchEvent(Xl),Xl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),di.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),di.multiply(t.parent.matrixWorld)),t.applyMatrix4(di),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Kh),ds.child=t,this.dispatchEvent(ds),ds.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($s,t,Ad),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($s,Rd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Bn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ql}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Bn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ql=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Bn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Yl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Bn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Yl=t}};Oe.DEFAULT_UP=new N(0,1,0);var Te=class extends Oe{constructor(){super(),this.isGroup=!0,this.type="Group"}},Pd={type:"move"},Ps=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Te,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Te,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Te,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),g=this._getHandJoint(l,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;l.inputState.pinching&&f>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Pd)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Te;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},rf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qn={h:0,s:0,l:0},Wi={h:0,s:0,l:0};function Zl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var se=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=rn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ye.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ye.workingColorSpace){return this.r=t,this.g=e,this.b=n,ye.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ye.workingColorSpace){if(t=vd(t,1),e=ue(e,0,1),n=ue(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Zl(a,r,t+1/3),this.g=Zl(a,r,t),this.b=Zl(a,r,t-1/3)}return ye.colorSpaceToWorking(this,s),this}setStyle(t,e=rn){function n(r){r!==void 0&&parseFloat(r)<1&&Qt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Qt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Qt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=rn){let n=rf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Qt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=vi(t.r),this.g=vi(t.g),this.b=vi(t.b),this}copyLinearToSRGB(t){return this.r=Es(t.r),this.g=Es(t.g),this.b=Es(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=rn){return ye.workingToColorSpace(cn.copy(this),t),Math.round(ue(cn.r*255,0,255))*65536+Math.round(ue(cn.g*255,0,255))*256+Math.round(ue(cn.b*255,0,255))}getHexString(t=rn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ye.workingColorSpace){ye.workingToColorSpace(cn.copy(this),e);let n=cn.r,s=cn.g,r=cn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ye.workingColorSpace){return ye.workingToColorSpace(cn.copy(this),e),t.r=cn.r,t.g=cn.g,t.b=cn.b,t}getStyle(t=rn){ye.workingToColorSpace(cn.copy(this),t);let e=cn.r,n=cn.g,s=cn.b;return t!==rn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(qn),this.setHSL(qn.h+t,qn.s+e,qn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(qn),t.getHSL(Wi),qn.s===0&&(qn.h=Wi.h),Wi.s===0&&(Wi.h=qn.h);let n=Hl(qn.h,Wi.h,e),s=Hl(qn.s,Wi.s,e),r=Hl(qn.l,Wi.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},cn=new se;se.NAMES=rf;var ur=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new se(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ci=class extends Oe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yn,this.environmentIntensity=1,this.environmentRotation=new yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Yn=new N,pi=new N,Kl=new N,mi=new N,ps=new N,ms=new N,Jh=new N,Jl=new N,$l=new N,Ql=new N,jl=new Re,tc=new Re,ec=new Re,fr=class i{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Yn.subVectors(t,e),s.cross(Yn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Yn.subVectors(s,e),pi.subVectors(n,e),Kl.subVectors(t,e);let a=Yn.dot(Yn),o=Yn.dot(pi),c=Yn.dot(Kl),l=pi.dot(pi),h=pi.dot(Kl),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-o*h)*f,p=(a*h-o*c)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,mi)===null?!1:mi.x>=0&&mi.y>=0&&mi.x+mi.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,mi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,mi.x),c.addScaledVector(a,mi.y),c.addScaledVector(o,mi.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return jl.setScalar(0),tc.setScalar(0),ec.setScalar(0),jl.fromBufferAttribute(t,e),tc.fromBufferAttribute(t,n),ec.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(jl,r.x),a.addScaledVector(tc,r.y),a.addScaledVector(ec,r.z),a}static isFrontFacing(t,e,n,s){return Yn.subVectors(n,e),pi.subVectors(t,e),Yn.cross(pi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Yn.subVectors(this.c,this.b),pi.subVectors(this.a,this.b),Yn.cross(pi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;ps.subVectors(s,n),ms.subVectors(r,n),Jl.subVectors(t,n);let c=ps.dot(Jl),l=ms.dot(Jl);if(c<=0&&l<=0)return e.copy(n);$l.subVectors(t,s);let h=ps.dot($l),u=ms.dot($l);if(h>=0&&u<=h)return e.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),e.copy(n).addScaledVector(ps,a);Ql.subVectors(t,r);let d=ps.dot(Ql),p=ms.dot(Ql);if(p>=0&&d<=p)return e.copy(r);let x=d*l-c*p;if(x<=0&&l>=0&&p<=0)return o=l/(l-p),e.copy(n).addScaledVector(ms,o);let m=h*p-d*u;if(m<=0&&u-h>=0&&d-p>=0)return Jh.subVectors(r,s),o=(u-h)/(u-h+(d-p)),e.copy(s).addScaledVector(Jh,o);let g=1/(m+x+f);return a=x*g,o=f*g,e.copy(n).addScaledVector(ps,a).addScaledVector(ms,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},li=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Zn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Zn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Zn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Zn):Zn.fromBufferAttribute(r,a),Zn.applyMatrix4(t.matrixWorld),this.expandByPoint(Zn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ca.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ca.copy(n.boundingBox)),ca.applyMatrix4(t.matrixWorld),this.union(ca)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Zn),Zn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Qs),ha.subVectors(this.max,Qs),gs.subVectors(t.a,Qs),xs.subVectors(t.b,Qs),vs.subVectors(t.c,Qs),!nc(Id,gs,xs,vs,ha)))return!1;Ti.subVectors(xs,gs),Ai.subVectors(vs,xs),Xi.subVectors(gs,vs);let e=[0,-Ti.z,Ti.y,0,-Ai.z,Ai.y,0,-Xi.z,Xi.y,Ti.z,0,-Ti.x,Ai.z,0,-Ai.x,Xi.z,0,-Xi.x,-Ti.y,Ti.x,0,-Ai.y,Ai.x,0,-Xi.y,Xi.x,0];return nc(e,gs,xs,vs,ha)?(ua.crossVectors(Ti,Ai),e=[ua.x,ua.y,ua.z],nc(e,gs,xs,vs,ha)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Zn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Zn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(gi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},gi=[new N,new N,new N,new N,new N,new N,new N,new N],Zn=new N,ca=new li,gs=new N,xs=new N,vs=new N,Ti=new N,Ai=new N,Xi=new N,Qs=new N,ha=new N,ua=new N,qi=new N,Id=[1,0,0,0,1,0,0,0,1];function nc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){qi.fromArray(i,r);let o=s.x*Math.abs(qi.x)+s.y*Math.abs(qi.y)+s.z*Math.abs(qi.z),c=t.dot(qi),l=e.dot(qi),h=n.dot(qi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Ye=new N,fa=new it,Ld=0,Qe=class extends oi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ld++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ju,this.updateRanges=[],this.gpuType=Dn,this.version=0,this._normalizationScale=t!==void 0?Zc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)fa.fromBufferAttribute(this,e),fa.applyMatrix3(t),this.setXY(e,fa.x,fa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix3(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix4(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyNormalMatrix(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.transformDirection(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):_d(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):yd(t,this.array)}};var dr=class extends Qe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var pr=class extends Qe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Lt=class extends Qe{constructor(t,e,n){super(new Float32Array(t),e,n)}},Dd=new li,js=new N,ic=new N,Jn=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Dd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;js.subVectors(t,this.center);let e=js.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(js,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ic.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(js.copy(t.center).add(ic)),this.expandByPoint(js.copy(t.center).sub(ic))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Nd=0,Fn=new oe,sc=new Oe,_s=new N,wn=new li,tr=new li,ii=new N,da=new N,pa=new N,Se=class i extends oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Nd++}),this.uuid=Hs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(md(t)?pr:dr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ee().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Fn.makeRotationFromQuaternion(t),this.applyMatrix4(Fn),this}rotateX(t){return Fn.makeRotationX(t),this.applyMatrix4(Fn),this}rotateY(t){return Fn.makeRotationY(t),this.applyMatrix4(Fn),this}rotateZ(t){return Fn.makeRotationZ(t),this.applyMatrix4(Fn),this}translate(t,e,n){return Fn.makeTranslation(t,e,n),this.applyMatrix4(Fn),this}scale(t,e,n){return Fn.makeScale(t,e,n),this.applyMatrix4(Fn),this}lookAt(t){return sc.lookAt(t),sc.updateMatrix(),this.applyMatrix4(sc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_s).negate(),this.translate(_s.x,_s.y,_s.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Lt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Qt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new li);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Zt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];wn.setFromBufferAttribute(r),this.morphTargetsRelative?(da.addVectors(this.boundingBox.min,wn.min),pa.addVectors(this.boundingBox.max,wn.max),this.boundingBox.expandByPoint(da),this.boundingBox.expandByPoint(pa)):(this.boundingBox.expandByPoint(wn.min),this.boundingBox.expandByPoint(wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Zt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Jn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Zt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let n=this.boundingSphere.center;if(wn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];tr.setFromBufferAttribute(o),this.morphTargetsRelative?(da.addVectors(wn.min,tr.min),pa.addVectors(wn.max,tr.max),wn.expandByPoint(da),wn.expandByPoint(pa)):(wn.expandByPoint(tr.min),wn.expandByPoint(tr.max))}wn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)ii.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ii));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)ii.fromBufferAttribute(o,l),c&&(_s.fromBufferAttribute(t,l),ii.add(_s)),s=Math.max(s,n.distanceToSquared(ii))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Zt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Zt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Qe(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new N,c[C]=new N;let h=new N,u=new N,f=new N,d=new it,p=new it,x=new it,m=new N,g=new N;function _(C,A,L){l[C]=l[A]=l[L]=1,h.fromBufferAttribute(n,C),u.fromBufferAttribute(n,A),f.fromBufferAttribute(n,L),d.fromBufferAttribute(r,C),p.fromBufferAttribute(r,A),x.fromBufferAttribute(r,L),u.sub(h),f.sub(h),p.sub(d),x.sub(d);let O=1/(p.x*x.y-x.x*p.y);isFinite(O)&&(m.copy(u).multiplyScalar(x.y).addScaledVector(f,-p.y).multiplyScalar(O),g.copy(f).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(O),o[C].add(m),o[A].add(m),o[L].add(m),c[C].add(g),c[A].add(g),c[L].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let C=0,A=M.length;C<A;++C){let L=M[C],O=L.start,I=L.count;for(let F=O,B=Math.min(t.count,O+I);F<B;F+=3)_(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let y=new N,T=new N,b=new N,v=new N;function S(C){b.fromBufferAttribute(s,C),v.copy(b);let A=o[C];y.copy(A),y.sub(b.multiplyScalar(b.dot(A))).normalize(),y.lengthSq()===0&&(Math.abs(v.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(v,y).normalize()),T.crossVectors(v,A);let O=T.dot(c[C])<0?-1:1;a.setXYZW(C,y.x,y.y,y.z,O)}for(let C=0,A=n.count;C<A;++C)l[C]&&S(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Qe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new N,r=new N,a=new N,o=new N,c=new N,l=new N,h=new N,u=new N;if(t)for(let f=0,d=t.count;f<d;f+=3){let p=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,p),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ii.fromBufferAttribute(t,e),ii.normalize(),t.setXYZ(e,ii.x,ii.y,ii.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,u=o.normalized,f=new l.constructor(c.length*h),d=0,p=0;for(let x=0,m=c.length;x<m;x++){o.isInterleavedBufferAttribute?d=c[x]*o.data.stride+o.offset:d=c[x]*h;for(let g=0;g<h;g++)f[p++]=l[d++]}return new Qe(f,h,u)}if(this.index===null)return Qt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=t(f,n);c.push(d)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var rc=new N,Ud=new N,Fd=new ee,Kn=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=rc.subVectors(n,e).cross(Ud.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(rc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Fd.getNormalMatrix(t),s=this.coplanarPoint(rc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Od=0,_i=class extends oi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Od++}),this.uuid=Hs(),this.name="",this.type="Material",this.blending=Bs,this.side=Fi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Rc,this.blendDst=Dr,this.blendEquation=ss,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new se(0,0,0),this.blendAlpha=0,this.depthFunc=ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Yu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ba,this.stencilZFail=Ba,this.stencilZPass=Ba,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Qt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Qt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new se().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Kn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new it().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new it().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var xi=new N,ac=new N,ma=new N,ga=new N,Is=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,xi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=xi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(xi.copy(this.origin).addScaledVector(this.direction,e),xi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ac.copy(t).add(e).multiplyScalar(.5),ma.copy(e).sub(t).normalize(),ga.copy(this.origin).sub(ac);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ma),o=ga.dot(this.direction),c=-ga.dot(ma),l=ga.lengthSq(),h=Math.abs(1-a*a),u,f,d,p;if(h>0)if(u=a*c-o,f=a*o-c,p=r*h,u>=0)if(f>=-p)if(f<=p){let x=1/h;u*=x,f*=x,d=u*(u+a*f+2*o)+f*(a*u+f+2*c)+l}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f<=-p?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=p?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ac).addScaledVector(ma,f),d}intersectSphere(t,e){if(t.radius<0)return null;xi.subVectors(t.center,this.origin);let n=xi.dot(this.direction),s=xi.dot(xi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,xi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,u=t.x-a.x,f=t.y-a.y,d=t.z-a.z,p=e.x-a.x,x=e.y-a.y,m=e.z-a.z,g=n.x-a.x,_=n.y-a.y,M=n.z-a.z,y=Math.abs(c),T=Math.abs(l),b=Math.abs(h),v,S,C,A,L,O,I,F,B,q,H,Q;if(y>=T&&y>=b?(C=c,O=u,B=p,Q=g,c>=0?(v=l,S=h,A=f,L=d,I=x,F=m,q=_,H=M):(v=h,S=l,A=d,L=f,I=m,F=x,q=M,H=_)):T>=b?(C=l,O=f,B=x,Q=_,l>=0?(v=h,S=c,A=d,L=u,I=m,F=p,q=M,H=g):(v=c,S=h,A=u,L=d,I=p,F=m,q=g,H=M)):(C=h,O=d,B=m,Q=M,h>=0?(v=c,S=l,A=u,L=f,I=p,F=x,q=g,H=_):(v=l,S=c,A=f,L=u,I=x,F=p,q=_,H=g)),C===0)return null;let W=v/C,tt=S/C,pt=1/C,Rt=A-W*O,jt=L-tt*O,K=I-W*B,ht=F-tt*B,It=q-W*Q,zt=H-tt*Q,xt=It*ht-zt*K,kt=Rt*zt-jt*It,Ce=K*jt-ht*Rt;if(s){if(xt<0||kt<0||Ce<0)return null}else if((xt<0||kt<0||Ce<0)&&(xt>0||kt>0||Ce>0))return null;let Gt=xt+kt+Ce;if(Gt===0)return null;let re=pt*(xt*O+kt*B+Ce*Q);return(Gt>0?re<0:re>0)?null:this.at(re/Gt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},mn=class extends _i{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=Cc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},$h=new oe,Yi=new Is,xa=new Jn,Qh=new N,va=new N,_a=new N,ya=new N,jh=new N,tu=new N,eu=new N,Ma=new it,ba=new it,Sa=new it,oc=new Re,Ea=new Re,nu=new N,wa=new N,Nt=class extends Oe{constructor(t=new Se,e=new mn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let c=this.morphTargetInfluences;if(a&&c){Ea.setScalar(0);for(let l=0,h=a.length;l<h;l++){let u=c[l];u!==0&&(oc.fromBufferAttribute(a[l],e),o?Ea.addScaledVector(oc,u):Ea.addScaledVector(oc.sub(n),u))}n.add(Ea)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),xa.copy(n.boundingSphere),xa.applyMatrix4(r),Yi.copy(t.ray).recast(t.near),!(xa.containsPoint(Yi.origin)===!1&&(Yi.intersectSphere(xa,Qh)===null||Yi.origin.distanceToSquared(Qh)>(t.far-t.near)**2))&&($h.copy(r).invert(),Yi.copy(t.ray).applyMatrix4($h),!(n.boundingBox!==null&&Yi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Yi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=f.length;p<x;p++){let m=f[p],g=a[m.materialIndex],_=Math.max(m.start,d.start),M=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let y=_,T=M;y<T;y+=3){let b=o.getX(y),v=o.getX(y+1),S=o.getX(y+2);s=Ta(this,g,t,n,l,h,u,b,v,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let _=o.getX(m),M=o.getX(m+1),y=o.getX(m+2);s=Ta(this,a,t,n,l,h,u,_,M,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let p=0,x=f.length;p<x;p++){let m=f[p],g=a[m.materialIndex],_=Math.max(m.start,d.start),M=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let y=_,T=M;y<T;y+=3){let b=y,v=y+1,S=y+2;s=Ta(this,g,t,n,l,h,u,b,v,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let _=m,M=m+1,y=m+2;s=Ta(this,a,t,n,l,h,u,_,M,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Bd(i,t,e,n,s,r,a,o){let c;if(t.side===je?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===Fi,o),c===null)return null;wa.copy(o),wa.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(wa);return l<e.near||l>e.far?null:{distance:l,point:wa.clone(),object:i}}function Ta(i,t,e,n,s,r,a,o,c,l){i.getVertexAttribute("position",o,va),i.getVertexAttribute("position",c,_a),i.getVertexAttribute("position",l,ya);let h=Bd(i,t,e,n,va,_a,ya,nu);if(h){let u=new N;fr.getBarycoord(nu,va,_a,ya,u),s&&(i.getVertexAttribute("uv",o,Ma),i.getVertexAttribute("uv",c,ba),i.getVertexAttribute("uv",l,Sa),h.uv=new it().addScaledVector(Ma,u.x).addScaledVector(ba,u.y).addScaledVector(Sa,u.z)),r&&(i.getVertexAttribute("uv1",o,Ma),i.getVertexAttribute("uv1",c,ba),i.getVertexAttribute("uv1",l,Sa),h.uv1=new it().addScaledVector(Ma,u.x).addScaledVector(ba,u.y).addScaledVector(Sa,u.z)),a&&(i.getVertexAttribute("normal",o,jh),i.getVertexAttribute("normal",c,tu),i.getVertexAttribute("normal",l,eu),h.normal=new N().addScaledVector(jh,u.x).addScaledVector(tu,u.y).addScaledVector(eu,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new N,materialIndex:0};fr.getNormal(va,_a,ya,f.normal),h.face=f,h.barycoord=u}return h}var $i=class extends dn{constructor(t=null,e=1,n=1,s,r,a,o,c,l=He,h=He,u,f){super(null,a,o,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Be=class extends Qe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ys=new oe,iu=new oe,Aa=[],su=new li,zd=new oe,er=new Nt,nr=new Jn,gn=class extends Nt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Be(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,zd)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new li),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ys),su.copy(t.boundingBox).applyMatrix4(ys),this.boundingBox.union(su)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Jn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ys),nr.copy(t.boundingSphere).applyMatrix4(ys),this.boundingSphere.union(nr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(er.geometry=this.geometry,er.material=this.material,er.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),nr.copy(this.boundingSphere),nr.applyMatrix4(n),t.ray.intersectsSphere(nr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ys),iu.multiplyMatrices(n,ys),er.matrixWorld=iu,er.raycast(t,Aa);for(let a=0,o=Aa.length;a<o;a++){let c=Aa[a];c.instanceId=r,c.object=this,e.push(c)}Aa.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Be(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new $i(new Float32Array(s*this.count),s,this.count,Ao,Dn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Zi=new Jn,Hd=new it(.5,.5),Ra=new N,Pi=class{constructor(t=new Kn,e=new Kn,n=new Kn,s=new Kn,r=new Kn,a=new Kn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=On,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],x=r[9],m=r[10],g=r[11],_=r[12],M=r[13],y=r[14],T=r[15];if(s[0].setComponents(l-a,d-h,g-p,T-_).normalize(),s[1].setComponents(l+a,d+h,g+p,T+_).normalize(),s[2].setComponents(l+o,d+u,g+x,T+M).normalize(),s[3].setComponents(l-o,d-u,g-x,T-M).normalize(),n)s[4].setComponents(c,f,m,y).normalize(),s[5].setComponents(l-c,d-f,g-m,T-y).normalize();else if(s[4].setComponents(l-c,d-f,g-m,T-y).normalize(),e===On)s[5].setComponents(l+c,d+f,g+m,T+y).normalize();else if(e===Ts)s[5].setComponents(c,f,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Zi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Zi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Zi)}intersectsSprite(t){Zi.center.set(0,0,0);let e=Hd.distanceTo(t.center);return Zi.radius=.7071067811865476+e,Zi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Zi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ra.x=s.normal.x>0?t.max.x:t.min.x,Ra.y=s.normal.y>0?t.max.y:t.min.y,Ra.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ra)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ru=new oe,Qa=class i{constructor(){this.coordinateSystem=On,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];ru.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Pi),n[s].setFromProjectionMatrix(ru,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Pi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var ja=class extends _i{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new se(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},au=new oe,gc=new Is,Ca=new Jn,Pa=new N,Ls=class extends Oe{constructor(t=new Se,e=new ja){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ca.copy(n.boundingSphere),Ca.applyMatrix4(s),Ca.radius+=r,t.ray.intersectsSphere(Ca)===!1)return;au.copy(s).invert(),gc.copy(t.ray).applyMatrix4(au);let o=r/s.getMaxScaleOnAxis(),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){let f=Math.max(0,a.start),d=Math.min(l.count,a.start+a.count);for(let p=f,x=d;p<x;p++){let m=l.getX(p);Pa.fromBufferAttribute(u,m),ou(Pa,m,c,s,t,e,this)}}else{let f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let p=f,x=d;p<x;p++)Pa.fromBufferAttribute(u,p),ou(Pa,p,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ou(i,t,e,n,s,r,a){let o=gc.distanceSqToPoint(i);if(o<e){let c=new N;gc.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var mr=class extends dn{constructor(t=[],e=yi,n,s,r,a,o,c,l,h){super(t,e,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Qi=class extends dn{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var $n=class extends dn{constructor(t,e,n=Ln,s,r,a,o=He,c=He,l,h=ai,u=1){if(h!==ai&&h!==hi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Rs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},gr=class extends $n{constructor(t,e=Ln,n=yi,s,r,a=He,o=He,c,l=ai){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},xr=class extends dn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Xt=class i extends Se{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Lt(l,3)),this.setAttribute("normal",new Lt(h,3)),this.setAttribute("uv",new Lt(u,2));function p(x,m,g,_,M,y,T,b,v,S,C){let A=y/v,L=T/S,O=y/2,I=T/2,F=b/2,B=v+1,q=S+1,H=0,Q=0,W=new N;for(let tt=0;tt<q;tt++){let pt=tt*L-I;for(let Rt=0;Rt<B;Rt++){let jt=Rt*A-O;W[x]=jt*_,W[m]=pt*M,W[g]=F,l.push(W.x,W.y,W.z),W[x]=0,W[m]=0,W[g]=b>0?1:-1,h.push(W.x,W.y,W.z),u.push(Rt/v),u.push(1-tt/S),H+=1}}for(let tt=0;tt<S;tt++)for(let pt=0;pt<v;pt++){let Rt=f+pt+B*tt,jt=f+pt+B*(tt+1),K=f+(pt+1)+B*(tt+1),ht=f+(pt+1)+B*tt;c.push(Rt,jt,ht),c.push(jt,K,ht),Q+=6}o.addGroup(d,Q,C),d+=Q,f+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Tn=class i extends Se{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],c=[],l=new N,h=new it;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Lt(a,3)),this.setAttribute("normal",new Lt(o,3)),this.setAttribute("uv",new Lt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ne=class i extends Se{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],p=0,x=[],m=n/2,g=0;_(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Lt(u,3)),this.setAttribute("normal",new Lt(f,3)),this.setAttribute("uv",new Lt(d,2));function _(){let y=new N,T=new N,b=0,v=(e-t)/n;for(let S=0;S<=r;S++){let C=[],A=S/r,L=A*(e-t)+t;for(let O=0;O<=s;O++){let I=O/s,F=I*c+o,B=Math.sin(F),q=Math.cos(F);T.x=L*B,T.y=-A*n+m,T.z=L*q,u.push(T.x,T.y,T.z),y.set(B,v,q).normalize(),f.push(y.x,y.y,y.z),d.push(I,1-A),C.push(p++)}x.push(C)}for(let S=0;S<s;S++)for(let C=0;C<r;C++){let A=x[C][S],L=x[C+1][S],O=x[C+1][S+1],I=x[C][S+1];(t>0||C!==0)&&(h.push(A,L,I),b+=3),(e>0||C!==r-1)&&(h.push(L,O,I),b+=3)}l.addGroup(g,b,0),g+=b}function M(y){let T=p,b=new it,v=new N,S=0,C=y===!0?t:e,A=y===!0?1:-1;for(let O=1;O<=s;O++)u.push(0,m*A,0),f.push(0,A,0),d.push(.5,.5),p++;let L=p;for(let O=0;O<=s;O++){let F=O/s*c+o,B=Math.cos(F),q=Math.sin(F);v.x=C*q,v.y=m*A,v.z=C*B,u.push(v.x,v.y,v.z),f.push(0,A,0),b.x=B*.5+.5,b.y=q*.5*A+.5,d.push(b.x,b.y),p++}for(let O=0;O<s;O++){let I=T+O,F=L+O;y===!0?h.push(F,F+1,I):h.push(F+1,F,I),S+=3}l.addGroup(g,S,y===!0?1:2),g+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ci=class i extends ne{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},vr=class i extends Se{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),l(n),h(),this.setAttribute("position",new Lt(r,3)),this.setAttribute("normal",new Lt(r.slice(),3)),this.setAttribute("uv",new Lt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let M=new N,y=new N,T=new N;for(let b=0;b<e.length;b+=3)d(e[b+0],M),d(e[b+1],y),d(e[b+2],T),c(M,y,T,_)}function c(_,M,y,T){let b=T+1,v=[];for(let S=0;S<=b;S++){v[S]=[];let C=_.clone().lerp(y,S/b),A=M.clone().lerp(y,S/b),L=b-S;for(let O=0;O<=L;O++)O===0&&S===b?v[S][O]=C:v[S][O]=C.clone().lerp(A,O/L)}for(let S=0;S<b;S++)for(let C=0;C<2*(b-S)-1;C++){let A=Math.floor(C/2);C%2===0?(f(v[S][A+1]),f(v[S+1][A]),f(v[S][A])):(f(v[S][A+1]),f(v[S+1][A+1]),f(v[S+1][A]))}}function l(_){let M=new N;for(let y=0;y<r.length;y+=3)M.x=r[y+0],M.y=r[y+1],M.z=r[y+2],M.normalize().multiplyScalar(_),r[y+0]=M.x,r[y+1]=M.y,r[y+2]=M.z}function h(){let _=new N;for(let M=0;M<r.length;M+=3){_.x=r[M+0],_.y=r[M+1],_.z=r[M+2];let y=m(_)/2/Math.PI+.5,T=g(_)/Math.PI+.5;a.push(y,1-T)}p(),u()}function u(){for(let _=0;_<a.length;_+=6){let M=a[_+0],y=a[_+2],T=a[_+4],b=Math.max(M,y,T),v=Math.min(M,y,T);b>.9&&v<.1&&(M<.2&&(a[_+0]+=1),y<.2&&(a[_+2]+=1),T<.2&&(a[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function d(_,M){let y=_*3;M.x=t[y+0],M.y=t[y+1],M.z=t[y+2]}function p(){let _=new N,M=new N,y=new N,T=new N,b=new it,v=new it,S=new it;for(let C=0,A=0;C<r.length;C+=9,A+=6){_.set(r[C+0],r[C+1],r[C+2]),M.set(r[C+3],r[C+4],r[C+5]),y.set(r[C+6],r[C+7],r[C+8]),b.set(a[A+0],a[A+1]),v.set(a[A+2],a[A+3]),S.set(a[A+4],a[A+5]),T.copy(_).add(M).add(y).divideScalar(3);let L=m(T);x(b,A+0,_,L),x(v,A+2,M,L),x(S,A+4,y,L)}}function x(_,M,y,T){T<0&&_.x===1&&(a[M]=_.x-1),y.x===0&&y.z===0&&(a[M]=T/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var An=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Qt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(a-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new it:new N);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new N,s=[],r=[],a=[],o=new N,c=new oe;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new N)}r[0]=new N,a[0]=new N;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(ue(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(o,p))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(ue(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],d*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Ds=class extends An{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new it){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},to=class extends Ds{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Kc(){let i=0,t=0,e=0,n=0;function s(r,a,o,c){i=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let f=(a-r)/l-(o-r)/(l+h)+(o-a)/h,d=(o-a)/h-(c-a)/(h+u)+(c-o)/u;f*=h,d*=h,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var lu=new N,cu=new N,lc=new Kc,cc=new Kc,hc=new Kc,Rn=class extends An{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new N){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(cu.subVectors(s[0],s[1]).add(s[0]),l=cu);let u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(lu.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=lu),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),lc.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,p,x,m),cc.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,p,x,m),hc.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,p,x,m)}else this.curveType==="catmullrom"&&(lc.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),cc.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),hc.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(lc.calc(c),cc.calc(c),hc.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new N().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function hu(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,c=i*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*i+e}function kd(i,t){let e=1-i;return e*e*t}function Gd(i,t){return 2*(1-i)*i*t}function Vd(i,t){return i*i*t}function sr(i,t,e,n){return kd(i,t)+Gd(i,e)+Vd(i,n)}function Wd(i,t){let e=1-i;return e*e*e*t}function Xd(i,t){let e=1-i;return 3*e*e*i*t}function qd(i,t){return 3*(1-i)*i*i*t}function Yd(i,t){return i*i*i*t}function rr(i,t,e,n,s){return Wd(i,t)+Xd(i,e)+qd(i,n)+Yd(i,s)}var _r=class extends An{constructor(t=new it,e=new it,n=new it,s=new it){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new it){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(rr(t,s.x,r.x,a.x,o.x),rr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},eo=class extends An{constructor(t=new N,e=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new N){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(rr(t,s.x,r.x,a.x,o.x),rr(t,s.y,r.y,a.y,o.y),rr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},yr=class extends An{constructor(t=new it,e=new it){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new it){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new it){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},no=class extends An{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Mr=class extends An{constructor(t=new it,e=new it,n=new it){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new it){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(sr(t,s.x,r.x,a.x),sr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},br=class extends An{constructor(t=new N,e=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new N){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(sr(t,s.x,r.x,a.x),sr(t,s.y,r.y,a.y),sr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Sr=class extends An{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new it){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(hu(o,c.x,l.x,h.x,u.x),hu(o,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new it().fromArray(s))}return this}},io=Object.freeze({__proto__:null,ArcCurve:to,CatmullRomCurve3:Rn,CubicBezierCurve:_r,CubicBezierCurve3:eo,EllipseCurve:Ds,LineCurve:yr,LineCurve3:no,QuadraticBezierCurve:Mr,QuadraticBezierCurve3:br,SplineCurve:Sr}),so=class extends An{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new io[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new io[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},ji=class extends so{constructor(t){super(),this.type="Path",this.currentPoint=new it,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new yr(this.currentPoint.clone(),new it(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Mr(this.currentPoint.clone(),new it(t,e),new it(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new _r(this.currentPoint.clone(),new it(t,e),new it(n,s),new it(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Sr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,a,o,c),this}absellipse(t,e,n,s,r,a,o,c){let l=new Ds(t,e,n,s,r,a,o,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},zn=class extends ji{constructor(t){super(t),this.uuid=Hs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new ji().fromJSON(s))}return this}};function Zd(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=af(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=jd(i,t,r,e)),i.length>80*e){o=i[0],c=i[1];let h=o,u=c;for(let f=e;f<s;f+=e){let d=i[f],p=i[f+1];d<o&&(o=d),p<c&&(c=p),d>h&&(h=d),p>u&&(u=p)}l=Math.max(h-o,u-c),l=l!==0?32767/l:0}return Er(r,a,e,o,c,l,0),a}function af(i,t,e,n,s){let r;if(s===hp(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=uu(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=uu(a/n|0,i[a],i[a+1],r);return r&&Ns(r,r.next)&&(Tr(r),r=r.next),r}function ts(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Ns(e,e.next)||ze(e.prev,e,e.next)===0)){if(Tr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Er(i,t,e,n,s,r,a){if(!i)return;!a&&r&&sp(i,n,s,r);let o=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?Jd(i,n,s,r):Kd(i)){t.push(c.i,i.i,l.i),Tr(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=$d(ts(i),t),Er(i,t,e,n,s,r,2)):a===2&&Qd(i,t,e,n,s,r):Er(ts(i),t,e,n,s,r,1);break}}}function Kd(i){let t=i.prev,e=i,n=i.next;if(ze(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,c=e.y,l=n.y,h=Math.min(s,r,a),u=Math.min(o,c,l),f=Math.max(s,r,a),d=Math.max(o,c,l),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&ir(s,o,r,c,a,l,p.x,p.y)&&ze(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Jd(i,t,e,n){let s=i.prev,r=i,a=i.next;if(ze(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,h=s.y,u=r.y,f=a.y,d=Math.min(o,c,l),p=Math.min(h,u,f),x=Math.max(o,c,l),m=Math.max(h,u,f),g=xc(d,p,t,e,n),_=xc(x,m,t,e,n),M=i.prevZ,y=i.nextZ;for(;M&&M.z>=g&&y&&y.z<=_;){if(M.x>=d&&M.x<=x&&M.y>=p&&M.y<=m&&M!==s&&M!==a&&ir(o,h,c,u,l,f,M.x,M.y)&&ze(M.prev,M,M.next)>=0||(M=M.prevZ,y.x>=d&&y.x<=x&&y.y>=p&&y.y<=m&&y!==s&&y!==a&&ir(o,h,c,u,l,f,y.x,y.y)&&ze(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;M&&M.z>=g;){if(M.x>=d&&M.x<=x&&M.y>=p&&M.y<=m&&M!==s&&M!==a&&ir(o,h,c,u,l,f,M.x,M.y)&&ze(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;y&&y.z<=_;){if(y.x>=d&&y.x<=x&&y.y>=p&&y.y<=m&&y!==s&&y!==a&&ir(o,h,c,u,l,f,y.x,y.y)&&ze(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function $d(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Ns(n,s)&&lf(n,e,e.next,s)&&wr(n,s)&&wr(s,n)&&(t.push(n.i,e.i,s.i),Tr(e),Tr(e.next),e=i=s),e=e.next}while(e!==i);return ts(e)}function Qd(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&op(a,o)){let c=cf(a,o);a=ts(a,a.next),c=ts(c,c.next),Er(a,t,e,n,s,r,0),Er(c,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function jd(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,c=r<a-1?t[r+1]*n:i.length,l=af(i,o,c,n,!1);l===l.next&&(l.steiner=!0),s.push(ap(l))}s.sort(tp);for(let r=0;r<s.length;r++)e=ep(s[r],e);return e}function tp(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function ep(i,t){let e=np(i,t);if(!e)return t;let n=cf(e,i);return ts(n,n.next),ts(e,e.next)}function np(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Ns(i,e))return e;do{if(Ns(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,c=a.x,l=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=c&&n!==e.x&&of(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);wr(e,i)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&ip(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function ip(i,t){return ze(i.prev,i,t.prev)<0&&ze(t.next,i,i.next)<0}function sp(i,t,e,n){let s=i;do s.z===0&&(s.z=xc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,rp(s)}function rp(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let l=0;l<e&&(o++,a=a.nextZ,!!a);l++);let c=e;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function xc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function ap(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function of(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function ir(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&of(i,t,e,n,s,r,a,o)}function op(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!lp(i,t)&&(wr(i,t)&&wr(t,i)&&cp(i,t)&&(ze(i.prev,i,t.prev)||ze(i,t.prev,t))||Ns(i,t)&&ze(i.prev,i,i.next)>0&&ze(t.prev,t,t.next)>0)}function ze(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Ns(i,t){return i.x===t.x&&i.y===t.y}function lf(i,t,e,n){let s=La(ze(i,t,e)),r=La(ze(i,t,n)),a=La(ze(e,n,i)),o=La(ze(e,n,t));return!!(s!==r&&a!==o||s===0&&Ia(i,e,t)||r===0&&Ia(i,n,t)||a===0&&Ia(e,i,n)||o===0&&Ia(e,t,n))}function Ia(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function La(i){return i>0?1:i<0?-1:0}function lp(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&lf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function wr(i,t){return ze(i.prev,i,i.next)<0?ze(i,t,i.next)>=0&&ze(i,i.prev,t)>=0:ze(i,t,i.prev)<0||ze(i,i.next,t)<0}function cp(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function cf(i,t){let e=vc(i.i,i.x,i.y),n=vc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function uu(i,t,e,n){let s=vc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Tr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function vc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function hp(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var _c=class{static triangulate(t,e,n=2){return Zd(t,e,n)}},Ki=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];fu(t),du(n,t);let a=t.length;e.forEach(fu);for(let c=0;c<e.length;c++)s.push(a),a+=e[c].length,du(n,e[c]);let o=_c.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function fu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function du(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Qn=class i extends Se{constructor(t=new zn([new it(.5,.5),new it(-.5,.5),new it(-.5,-.5),new it(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,c=t.length;o<c;o++){let l=t[o];a(l)}this.setAttribute("position",new Lt(s,3)),this.setAttribute("uv",new Lt(r,2)),this.computeVertexNormals();function a(o){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:up,M,y=!1,T,b,v,S;if(g){M=g.getSpacedPoints(h),y=!0,f=!1;let j=g.isCatmullRomCurve3?g.closed:!1;T=g.computeFrenetFrames(h,j),b=new N,v=new N,S=new N}f||(m=0,d=0,p=0,x=0);let C=o.extractPoints(l),A=C.shape,L=C.holes;!Ki.isClockWise(A)&&(A=A.reverse());for(let j=0,ft=L.length;j<ft;j++){let k=L[j];Ki.isClockWise(k)&&(L[j]=k.reverse())}function I(j){let k=10000000000000001e-36,et=j[0];for(let rt=1;rt<=j.length;rt++){let Ct=rt%j.length,yt=j[Ct],Yt=yt.x-et.x,qt=yt.y-et.y,Kt=Yt*Yt+qt*qt,D=Math.max(Math.abs(yt.x),Math.abs(yt.y),Math.abs(et.x),Math.abs(et.y)),Me=k*D*D;if(Kt<=Me){j.splice(Ct,1),rt--;continue}et=yt}}I(A),L.forEach(I);let F=L.length,B=A;for(let j=0;j<F;j++){let ft=L[j];A=A.concat(ft)}function q(j,ft,k){return ft||Zt("ExtrudeGeometry: vec does not exist"),j.clone().addScaledVector(ft,k)}let H=A.length;function Q(j,ft,k){let et,rt,Ct,yt=j.x-ft.x,Yt=j.y-ft.y,qt=k.x-j.x,Kt=k.y-j.y,D=yt*yt+Yt*Yt,Me=yt*Kt-Yt*qt;if(Math.abs(Me)>Number.EPSILON){let Vt=Math.sqrt(D),ge=Math.sqrt(qt*qt+Kt*Kt),lt=ft.x-Yt/Vt,de=ft.y+yt/Vt,Ht=k.x-Kt/ge,Jt=k.y+qt/ge,R=((Ht-lt)*Kt-(Jt-de)*qt)/(yt*Kt-Yt*qt);et=lt+yt*R-j.x,rt=de+Yt*R-j.y;let E=et*et+rt*rt;if(E<=2)return new it(et,rt);Ct=Math.sqrt(E/2)}else{let Vt=!1;yt>Number.EPSILON?qt>Number.EPSILON&&(Vt=!0):yt<-Number.EPSILON?qt<-Number.EPSILON&&(Vt=!0):Math.sign(Yt)===Math.sign(Kt)&&(Vt=!0),Vt?(et=-Yt,rt=yt,Ct=Math.sqrt(D)):(et=yt,rt=Yt,Ct=Math.sqrt(D/2))}return new it(et/Ct,rt/Ct)}let W=[];for(let j=0,ft=B.length,k=ft-1,et=j+1;j<ft;j++,k++,et++)k===ft&&(k=0),et===ft&&(et=0),W[j]=Q(B[j],B[k],B[et]);let tt=[],pt,Rt=W.concat();for(let j=0,ft=F;j<ft;j++){let k=L[j];pt=[];for(let et=0,rt=k.length,Ct=rt-1,yt=et+1;et<rt;et++,Ct++,yt++)Ct===rt&&(Ct=0),yt===rt&&(yt=0),pt[et]=Q(k[et],k[Ct],k[yt]);tt.push(pt),Rt=Rt.concat(pt)}let jt;if(m===0)jt=Ki.triangulateShape(B,L);else{let j=[],ft=[];for(let k=0;k<m;k++){let et=k/m,rt=d*Math.cos(et*Math.PI/2),Ct=p*Math.sin(et*Math.PI/2)+x;for(let yt=0,Yt=B.length;yt<Yt;yt++){let qt=q(B[yt],W[yt],Ct);kt(qt.x,qt.y,-rt),et===0&&j.push(qt)}for(let yt=0,Yt=F;yt<Yt;yt++){let qt=L[yt];pt=tt[yt];let Kt=[];for(let D=0,Me=qt.length;D<Me;D++){let Vt=q(qt[D],pt[D],Ct);kt(Vt.x,Vt.y,-rt),et===0&&Kt.push(Vt)}et===0&&ft.push(Kt)}}jt=Ki.triangulateShape(j,ft)}let K=jt.length,ht=p+x;for(let j=0;j<H;j++){let ft=f?q(A[j],Rt[j],ht):A[j];y?(v.copy(T.normals[0]).multiplyScalar(ft.x),b.copy(T.binormals[0]).multiplyScalar(ft.y),S.copy(M[0]).add(v).add(b),kt(S.x,S.y,S.z)):kt(ft.x,ft.y,0)}for(let j=1;j<=h;j++)for(let ft=0;ft<H;ft++){let k=f?q(A[ft],Rt[ft],ht):A[ft];y?(v.copy(T.normals[j]).multiplyScalar(k.x),b.copy(T.binormals[j]).multiplyScalar(k.y),S.copy(M[j]).add(v).add(b),kt(S.x,S.y,S.z)):kt(k.x,k.y,u/h*j)}for(let j=m-1;j>=0;j--){let ft=j/m,k=d*Math.cos(ft*Math.PI/2),et=p*Math.sin(ft*Math.PI/2)+x;for(let rt=0,Ct=B.length;rt<Ct;rt++){let yt=q(B[rt],W[rt],et);kt(yt.x,yt.y,u+k)}for(let rt=0,Ct=L.length;rt<Ct;rt++){let yt=L[rt];pt=tt[rt];for(let Yt=0,qt=yt.length;Yt<qt;Yt++){let Kt=q(yt[Yt],pt[Yt],et);y?kt(Kt.x,Kt.y+M[h-1].y,M[h-1].x+k):kt(Kt.x,Kt.y,u+k)}}}It(),zt();function It(){let j=s.length/3;if(f){let ft=0,k=H*ft;for(let et=0;et<K;et++){let rt=jt[et];Ce(rt[2]+k,rt[1]+k,rt[0]+k)}ft=h+m*2,k=H*ft;for(let et=0;et<K;et++){let rt=jt[et];Ce(rt[0]+k,rt[1]+k,rt[2]+k)}}else{for(let ft=0;ft<K;ft++){let k=jt[ft];Ce(k[2],k[1],k[0])}for(let ft=0;ft<K;ft++){let k=jt[ft];Ce(k[0]+H*h,k[1]+H*h,k[2]+H*h)}}n.addGroup(j,s.length/3-j,0)}function zt(){let j=s.length/3,ft=0;xt(B,ft),ft+=B.length;for(let k=0,et=L.length;k<et;k++){let rt=L[k];xt(rt,ft),ft+=rt.length}n.addGroup(j,s.length/3-j,1)}function xt(j,ft){let k=j.length;for(;--k>=0;){let et=k,rt=k-1;rt<0&&(rt=j.length-1);for(let Ct=0,yt=h+m*2;Ct<yt;Ct++){let Yt=H*Ct,qt=H*(Ct+1),Kt=ft+et+Yt,D=ft+rt+Yt,Me=ft+rt+qt,Vt=ft+et+qt;Gt(Kt,D,Me,Vt)}}}function kt(j,ft,k){c.push(j),c.push(ft),c.push(k)}function Ce(j,ft,k){re(j),re(ft),re(k);let et=s.length/3,rt=_.generateTopUV(n,s,et-3,et-2,et-1);ce(rt[0]),ce(rt[1]),ce(rt[2])}function Gt(j,ft,k,et){re(j),re(ft),re(et),re(ft),re(k),re(et);let rt=s.length/3,Ct=_.generateSideWallUV(n,s,rt-6,rt-3,rt-2,rt-1);ce(Ct[0]),ce(Ct[1]),ce(Ct[3]),ce(Ct[1]),ce(Ct[2]),ce(Ct[3])}function re(j){s.push(c[j*3+0]),s.push(c[j*3+1]),s.push(c[j*3+2])}function ce(j){r.push(j.x),r.push(j.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return fp(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new io[s.type]().fromJSON(s)),new i(n,t.options)}},up={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new it(r,a),new it(o,c),new it(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[s*3],d=t[s*3+1],p=t[s*3+2],x=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new it(a,1-c),new it(l,1-u),new it(f,1-p),new it(x,1-g)]:[new it(o,1-c),new it(h,1-u),new it(d,1-p),new it(m,1-g)]}};function fp(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Cn=class i extends vr{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Hn=class i extends Se{constructor(t=[new it(0,-.5),new it(.5,0),new it(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ue(s,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],h=1/e,u=new N,f=new it,d=new N,p=new N,x=new N,m=0,g=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:m=t[_+1].x-t[_].x,g=t[_+1].y-t[_].y,d.x=g*1,d.y=-m,d.z=g*0,x.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:x.normalize(),c.push(x.x,x.y,x.z);break;default:m=t[_+1].x-t[_].x,g=t[_+1].y-t[_].y,d.x=g*1,d.y=-m,d.z=g*0,p.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),c.push(d.x,d.y,d.z),x.copy(p)}for(let _=0;_<=e;_++){let M=n+_*h*s,y=Math.sin(M),T=Math.cos(M);for(let b=0;b<=t.length-1;b++){u.x=t[b].x*y,u.y=t[b].y,u.z=t[b].x*T,a.push(u.x,u.y,u.z),f.x=_/e,f.y=b/(t.length-1),o.push(f.x,f.y);let v=c[3*b+0]*y,S=c[3*b+1],C=c[3*b+0]*T;l.push(v,S,C)}}for(let _=0;_<e;_++)for(let M=0;M<t.length-1;M++){let y=M+_*t.length,T=y,b=y+t.length,v=y+t.length+1,S=y+1;r.push(T,b,S),r.push(v,S,b)}this.setIndex(r),this.setAttribute("position",new Lt(a,3)),this.setAttribute("uv",new Lt(o,2)),this.setAttribute("normal",new Lt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},Us=class i extends vr{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Ke=class i extends Se{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=t/o,f=e/c,d=[],p=[],x=[],m=[];for(let g=0;g<h;g++){let _=g*f-a;for(let M=0;M<l;M++){let y=M*u-r;p.push(y,-_,0),x.push(0,0,1),m.push(M/o),m.push(1-g/c)}}for(let g=0;g<c;g++)for(let _=0;_<o;_++){let M=_+l*g,y=_+l*(g+1),T=_+1+l*(g+1),b=_+1+l*g;d.push(M,y,b),d.push(y,T,b)}this.setIndex(d),this.setAttribute("position",new Lt(p,3)),this.setAttribute("normal",new Lt(x,3)),this.setAttribute("uv",new Lt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var De=class i extends Se{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new N,f=new N,d=[],p=[],x=[],m=[];for(let g=0;g<=n;g++){let _=[],M=g/n,y=a+M*o,T=t*Math.cos(y),b=Math.sqrt(t*t-T*T),v=0;g===0&&a===0?v=.5/e:g===n&&c===Math.PI&&(v=-.5/e);for(let S=0;S<=e;S++){let C=S/e,A=s+C*r;u.x=-b*Math.cos(A),u.y=T,u.z=b*Math.sin(A),p.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(C+v,1-M),_.push(l++)}h.push(_)}for(let g=0;g<n;g++)for(let _=0;_<e;_++){let M=h[g][_+1],y=h[g][_],T=h[g+1][_],b=h[g+1][_+1];(g!==0||a>0)&&d.push(M,y,b),(g!==n-1||c<Math.PI)&&d.push(y,T,b)}this.setIndex(d),this.setAttribute("position",new Lt(p,3)),this.setAttribute("normal",new Lt(x,3)),this.setAttribute("uv",new Lt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var xn=class i extends Se{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],h=[],u=[],f=new N,d=new N,p=new N;for(let x=0;x<=n;x++){let m=a+x/n*o;for(let g=0;g<=s;g++){let _=g/s*r;d.x=(t+e*Math.cos(m))*Math.cos(_),d.y=(t+e*Math.cos(m))*Math.sin(_),d.z=e*Math.sin(m),l.push(d.x,d.y,d.z),f.x=t*Math.cos(_),f.y=t*Math.sin(_),p.subVectors(d,f).normalize(),h.push(p.x,p.y,p.z),u.push(g/s),u.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=s;m++){let g=(s+1)*x+m-1,_=(s+1)*(x-1)+m-1,M=(s+1)*(x-1)+m,y=(s+1)*x+m;c.push(g,_,y),c.push(_,M,y)}this.setIndex(c),this.setAttribute("position",new Lt(l,3)),this.setAttribute("normal",new Lt(h,3)),this.setAttribute("uv",new Lt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var jn=class i extends Se{constructor(t=new br(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new N,c=new N,l=new it,h=new N,u=[],f=[],d=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new Lt(u,3)),this.setAttribute("normal",new Lt(f,3)),this.setAttribute("uv",new Lt(d,2));function x(){for(let M=0;M<e;M++)m(M);m(r===!1?e:0),_(),g()}function m(M){h=t.getPointAt(M/e,h);let y=a.normals[M],T=a.binormals[M];for(let b=0;b<=s;b++){let v=b/s*Math.PI*2,S=Math.sin(v),C=-Math.cos(v);c.x=C*y.x+S*T.x,c.y=C*y.y+S*T.y,c.z=C*y.z+S*T.z,c.normalize(),f.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,u.push(o.x,o.y,o.z)}}function g(){for(let M=1;M<=e;M++)for(let y=1;y<=s;y++){let T=(s+1)*(M-1)+(y-1),b=(s+1)*M+(y-1),v=(s+1)*M+y,S=(s+1)*(M-1)+y;p.push(T,b,S),p.push(b,v,S)}}function _(){for(let M=0;M<=e;M++)for(let y=0;y<=s;y++)l.x=M/e,l.y=y/s,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new io[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function as(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(pu(s))s.isRenderTargetTexture?(Qt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(pu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function un(i){let t={};for(let e=0;e<i.length;e++){let n=as(i[e]);for(let s in n)t[s]=n[s]}return t}function pu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function dp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Jc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ye.workingColorSpace}var hf={clone:as,merge:un},pp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,mp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,we=class extends _i{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=pp,this.fragmentShader=mp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=as(t.uniforms),this.uniformsGroups=dp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new se().setHex(s.value);break;case"v2":this.uniforms[n].value=new it().fromArray(s.value);break;case"v3":this.uniforms[n].value=new N().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Re().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ee().fromArray(s.value);break;case"m4":this.uniforms[n].value=new oe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ro=class extends we{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ie=class extends _i{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new se(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ol,this.normalScale=new it(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ke=class extends ie{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new it(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new se(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new se(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new se(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return ue(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Bn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Bn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var ao=class extends _i{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Xu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},oo=class extends _i{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ms(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Da(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ii=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},lo=class extends Ii{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:dc,endingEnd:dc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case pc:r=t,o=2*e-n;break;case mc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case pc:a=t,c=2*n-e;break;case mc:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-e)/(s-e),x=p*p,m=x*p,g=-f*m+2*f*x-f*p,_=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*p+1,M=(-1-d)*m+(1.5+d)*x+.5*p,y=d*m-d*x;for(let T=0;T!==o;++T)r[T]=g*a[h+T]+_*a[l+T]+M*a[c+T]+y*a[u+T];return r}},co=class extends Ii{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[l+f]*u+a[c+f]*h;return r}},ho=class extends Ii{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},uo=class extends Ii{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-e)/(s-e),x=1-p;for(let m=0;m!==o;++m)r[m]=a[l+m]*x+a[c+m]*p;return r}let f=o*2,d=t-1;for(let p=0;p!==o;++p){let x=a[l+p],m=a[c+p],g=d*f+p*2,_=u[g],M=u[g+1],y=t*f+p*2,T=h[y],b=h[y+1],v=xp(n,e,_,T,s);r[p]=uf(v,x,M,b,m)}return r}};function uf(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function gp(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function xp(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=uf(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let c=gp(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var Pn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ms(e,this.TimeBufferType),this.values=Ms(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ms(t.times,Array),values:Ms(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Da(t.settings)&&(n.settings={inTangents:Ms(t.settings.inTangents,Array),outTangents:Ms(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ho(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new co(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new lo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new uo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ar:e=this.InterpolantFactoryMethodDiscrete;break;case Ya:e=this.InterpolantFactoryMethodLinear;break;case Oa:e=this.InterpolantFactoryMethodSmooth;break;case fc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Qt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ar;case this.InterpolantFactoryMethodLinear:return Ya;case this.InterpolantFactoryMethodSmooth:return Oa;case this.InterpolantFactoryMethodBezier:return fc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Da(this.settings)&&(mu(this.settings.inTangents,t),mu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Da(this.settings)&&(gu(this.settings.inTangents,t),gu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Zt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Zt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){Zt("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){Zt("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&xd(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){Zt("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Oa,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let u=o*n,f=u-n,d=u+n;for(let p=0;p!==n;++p){let x=e[u+p];if(x!==e[f+p]||x!==e[d+p]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Da(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function mu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function gu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Pn.prototype.ValueTypeName="";Pn.prototype.TimeBufferType=Float32Array;Pn.prototype.ValueBufferType=Float32Array;Pn.prototype.DefaultInterpolation=Ya;var Li=class extends Pn{constructor(t,e,n){super(t,e,n)}};Li.prototype.ValueTypeName="bool";Li.prototype.ValueBufferType=Array;Li.prototype.DefaultInterpolation=ar;Li.prototype.InterpolantFactoryMethodLinear=void 0;Li.prototype.InterpolantFactoryMethodSmooth=void 0;var fo=class extends Pn{constructor(t,e,n,s){super(t,e,n,s)}};fo.prototype.ValueTypeName="color";var po=class extends Pn{constructor(t,e,n,s){super(t,e,n,s)}};po.prototype.ValueTypeName="number";var mo=class extends Ii{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)Ze.slerpFlat(r,0,a,l-o,a,l,c);return r}},Ar=class extends Pn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new mo(this.times,this.values,this.getValueSize(),t)}};Ar.prototype.ValueTypeName="quaternion";Ar.prototype.InterpolantFactoryMethodSmooth=void 0;var Di=class extends Pn{constructor(t,e,n){super(t,e,n)}};Di.prototype.ValueTypeName="string";Di.prototype.ValueBufferType=Array;Di.prototype.DefaultInterpolation=ar;Di.prototype.InterpolantFactoryMethodLinear=void 0;Di.prototype.InterpolantFactoryMethodSmooth=void 0;var go=class extends Pn{constructor(t,e,n,s){super(t,e,n,s)}};go.prototype.ValueTypeName="vector";var xo=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],p=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ff=new xo,vo=class{constructor(t){this.manager=t!==void 0?t:ff,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};vo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Fs=class extends Oe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new se(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Rr=class extends Fs{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Oe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new se(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},uc=new oe,xu=new N,vu=new N,Cr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new it(512,512),this.mapType=bn,this.map=null,this.mapPass=null,this.matrix=new oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Pi,this._frameExtents=new it(1,1),this._viewportCount=1,this._viewports=[new Re(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;xu.setFromMatrixPosition(t.matrixWorld),e.position.copy(xu),vu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(vu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){uc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(uc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===Ts||t.reversedDepth?e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),e.multiply(uc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Na=new N,Ua=new Ze,si=new N,es=class extends Oe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new oe,this.projectionMatrix=new oe,this.projectionMatrixInverse=new oe,this.coordinateSystem=On,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Na,Ua,si),si.x===1&&si.y===1&&si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Na,Ua,si.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Na,Ua,si),si.x===1&&si.y===1&&si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Na,Ua,si.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ri=new N,_u=new it,yu=new it,hn=class extends es{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Za*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(zl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Za*2*Math.atan(Math.tan(zl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ri.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ri.x,Ri.y).multiplyScalar(-t/Ri.z),Ri.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ri.x,Ri.y).multiplyScalar(-t/Ri.z)}getViewSize(t,e){return this.getViewBounds(t,_u,yu),e.subVectors(yu,_u)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(zl*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var yc=class extends Cr{constructor(){super(new hn(90,1,.5,500)),this.isPointLightShadow=!0}},ns=class extends Fs{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new yc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Pr=class extends es{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Mc=class extends Cr{constructor(){super(new Pr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Os=class extends Fs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Oe.DEFAULT_UP),this.updateMatrix(),this.target=new Oe,this.shadow=new Mc}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Mn=class extends Se{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var bs=-90,Ss=1,Ni=class extends Oe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new hn(bs,Ss,t,e);s.layers=this.layers,this.add(s);let r=new hn(bs,Ss,t,e);r.layers=this.layers,this.add(r);let a=new hn(bs,Ss,t,e);a.layers=this.layers,this.add(a);let o=new hn(bs,Ss,t,e);o.layers=this.layers,this.add(o);let c=new hn(bs,Ss,t,e);c.layers=this.layers,this.add(c);let l=new hn(bs,Ss,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===On)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Ts)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},_o=class extends hn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var $c="\\[\\]\\.:\\/",vp=new RegExp("["+$c+"]","g"),Qc="[^"+$c+"]",_p="[^"+$c.replace("\\.","")+"]",yp=/((?:WC+[\/:])*)/.source.replace("WC",Qc),Mp=/(WCOD+)?/.source.replace("WCOD",_p),bp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Qc),Sp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Qc),Ep=new RegExp("^"+yp+Mp+bp+Sp+"$"),wp=["material","materials","bones","map"],Fa=["__proto__","constructor","prototype"],bc=class{constructor(t,e,n){let s=n||Fe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Fe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(vp,"")}static parseTrackName(t){let e=Ep.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);wp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Qt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Fa.includes(n)||Fa.includes(e.objectIndex)||Fa.includes(s)||Fa.includes(r)){Zt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){Zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Zt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Zt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Zt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Zt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){Zt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;Zt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Zt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Fe.Composite=bc;Fe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Fe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Fe.prototype.GetterByBindingType=[Fe.prototype._getValue_direct,Fe.prototype._getValue_array,Fe.prototype._getValue_arrayElement,Fe.prototype._getValue_toArray];Fe.prototype.SetterByBindingTypeAndVersioning=[[Fe.prototype._setValue_direct,Fe.prototype._setValue_direct_setNeedsUpdate,Fe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_array,Fe.prototype._setValue_array_setNeedsUpdate,Fe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_arrayElement,Fe.prototype._setValue_arrayElement_setNeedsUpdate,Fe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_fromArray,Fe.prototype._setValue_fromArray_setNeedsUpdate,Fe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Vv=new Float32Array(1);var Mu=new oe,Ir=class{constructor(t,e,n=0,s=1/0){this.ray=new Is(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Cs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Zt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Mu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Mu),this}intersectObject(t,e=!0,n=[]){return Sc(t,this,n,e),n.sort(bu),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Sc(t[s],this,n,e);return n.sort(bu),n}};function bu(i,t){return i.distance-t.distance}function Sc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Sc(r[a],t,e,!0)}}var sh=class sh{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};sh.prototype.isMatrix2=!0;var Ec=sh;function jc(i,t,e,n){let s=Tp(n);switch(e){case kc:return i*t;case Ao:return i*t/s.components*s.byteLength;case Ro:return i*t/s.components*s.byteLength;case zi:return i*t*2/s.components*s.byteLength;case Co:return i*t*2/s.components*s.byteLength;case Br:return i*t*3/s.components*s.byteLength;case Nn:return i*t*4/s.components*s.byteLength;case Po:return i*t*4/s.components*s.byteLength;case zr:case Hr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case kr:case Gr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Lo:case No:return Math.max(i,16)*Math.max(t,8)/4;case Io:case Do:return Math.max(i,8)*Math.max(t,8)/2;case Uo:case Fo:case Bo:case zo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Oo:case Vr:case Ho:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ko:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Go:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Vo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Wo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Xo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case qo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Yo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Zo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ko:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Jo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case $o:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Qo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case jo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case tl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case el:case nl:case il:return Math.ceil(i/4)*Math.ceil(t/4)*16;case sl:case rl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Wr:case al:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Tp(i){switch(i){case bn:case Bc:return{byteLength:1,components:1};case zs:case zc:case vn:return{byteLength:2,components:1};case wo:case To:return{byteLength:2,components:4};case Ln:case Eo:case Dn:return{byteLength:4,components:1};case Hc:case Or:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Qt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Nf(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Rp(i){let t=new WeakMap;function e(c,l){let h=c.array,u=c.usage,f=h.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,h,u),c.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:f}}function n(c,l,h){let u=l.array,f=l.updateRanges;if(i.bindBuffer(h,c),f.length===0)i.bufferSubData(h,0,u);else{f.sort(s);let d=0;for(let p=1;p<f.length;p++){let x=f[d],m=f[p];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++d,f[d]=m)}f.length=d+1;for(let p=0,x=f.length;p<x;p++){let m=f[p];i.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=t.get(c);l&&(i.deleteBuffer(l.buffer),t.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let u=t.get(c);(!u||u.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=t.get(c);if(h===void 0)t.set(c,e(c,l));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,c,l),h.version=c.version}}return{get:r,remove:a,update:o}}var Cp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Pp=`#ifdef USE_ALPHAHASH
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
#endif`,Ip=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Lp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Dp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Np=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Up=`#ifdef USE_AOMAP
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
#endif`,Fp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Op=`#ifdef USE_BATCHING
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
#endif`,Bp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,zp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Hp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,kp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Gp=`#ifdef USE_IRIDESCENCE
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
#endif`,Vp=`#ifdef USE_BUMPMAP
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
#endif`,Wp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Xp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,qp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Yp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Zp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Kp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Jp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,$p=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Qp=`#define PI 3.141592653589793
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
} // validated`,jp=`vec3 transformedNormal = objectNormal;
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
#endif`,tm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,em=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,nm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,im=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,sm="gl_FragColor = linearToOutputTexel( gl_FragColor );",rm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,am=`#ifdef USE_ENVMAP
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
#endif`,om=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,lm=`#ifdef USE_ENVMAP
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
#endif`,cm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,hm=`#ifdef USE_ENVMAP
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
#endif`,um=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,dm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,pm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,mm=`#ifdef USE_GRADIENTMAP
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
}`,gm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,xm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,vm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,_m=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,ym=`#ifdef USE_ANISOTROPY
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
#endif`,Mm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,bm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Sm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Em=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,wm=`PhysicalMaterial material;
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
#endif`,Tm=`uniform sampler2D dfgLUT;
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
}`,Am=`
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
#endif`,Rm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Cm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Pm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Im=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Lm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Nm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Um=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Fm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Om=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Bm=`#if defined( USE_POINTS_UV )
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
#endif`,zm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Hm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,km=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Gm=`#if defined( USE_MORPHCOLORS )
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
#endif`,Vm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wm=`#ifdef USE_MORPHTARGETS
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
#endif`,Xm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ym=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Zm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Km=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,$m=`#ifdef USE_NORMALMAP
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
#endif`,Qm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,jm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,t0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,e0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,n0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,i0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,s0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,r0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,a0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,o0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,l0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,c0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,h0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,u0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,f0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,d0=`float getShadowMask() {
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
}`,p0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,m0=`#ifdef USE_SKINNING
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
#endif`,g0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,x0=`#ifdef USE_SKINNING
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
#endif`,v0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,y0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,M0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,b0=`#ifdef USE_TRANSMISSION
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
#endif`,S0=`#ifdef USE_TRANSMISSION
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
#endif`,E0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,w0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,T0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,A0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,R0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,C0=`uniform sampler2D t2D;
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
}`,P0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,I0=`uniform float backgroundBlurriness;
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
}`,L0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,D0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,N0=`#include <common>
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
}`,U0=`#if DEPTH_PACKING == 3200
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
}`,F0=`#define DISTANCE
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
}`,O0=`#define DISTANCE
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
}`,B0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,z0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,H0=`uniform float scale;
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
}`,k0=`uniform vec3 diffuse;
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
}`,G0=`#include <common>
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
}`,V0=`uniform vec3 diffuse;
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
}`,W0=`#define LAMBERT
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
}`,X0=`#define LAMBERT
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
}`,q0=`#define MATCAP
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
}`,Y0=`#define MATCAP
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
}`,Z0=`#define NORMAL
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
}`,K0=`#define NORMAL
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
}`,J0=`#define PHONG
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
}`,$0=`#define PHONG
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
}`,Q0=`#define STANDARD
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
}`,j0=`#define STANDARD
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
}`,tg=`#define TOON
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
}`,eg=`#define TOON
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
}`,ng=`uniform float size;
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
}`,ig=`uniform vec3 diffuse;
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
}`,sg=`#include <common>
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
}`,rg=`uniform vec3 color;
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
}`,ag=`uniform float rotation;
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
}`,og=`uniform vec3 diffuse;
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
}`,fe={alphahash_fragment:Cp,alphahash_pars_fragment:Pp,alphamap_fragment:Ip,alphamap_pars_fragment:Lp,alphatest_fragment:Dp,alphatest_pars_fragment:Np,aomap_fragment:Up,aomap_pars_fragment:Fp,batching_pars_vertex:Op,batching_vertex:Bp,begin_vertex:zp,beginnormal_vertex:Hp,bsdfs:kp,iridescence_fragment:Gp,bumpmap_pars_fragment:Vp,clipping_planes_fragment:Wp,clipping_planes_pars_fragment:Xp,clipping_planes_pars_vertex:qp,clipping_planes_vertex:Yp,color_fragment:Zp,color_pars_fragment:Kp,color_pars_vertex:Jp,color_vertex:$p,common:Qp,defaultnormal_vertex:jp,displacementmap_pars_vertex:tm,displacementmap_vertex:em,emissivemap_fragment:nm,emissivemap_pars_fragment:im,colorspace_fragment:sm,colorspace_pars_fragment:rm,envmap_fragment:am,envmap_common_pars_fragment:om,envmap_pars_fragment:lm,envmap_pars_vertex:cm,envmap_physical_pars_fragment:ym,envmap_vertex:hm,fog_vertex:um,fog_pars_vertex:fm,fog_fragment:dm,fog_pars_fragment:pm,gradientmap_pars_fragment:mm,lightmap_pars_fragment:gm,lights_lambert_fragment:xm,lights_lambert_pars_fragment:vm,lights_pars_begin:_m,lights_toon_fragment:Mm,lights_toon_pars_fragment:bm,lights_phong_fragment:Sm,lights_phong_pars_fragment:Em,lights_physical_fragment:wm,lights_physical_pars_fragment:Tm,lights_fragment_begin:Am,lights_fragment_maps:Rm,lights_fragment_end:Cm,lightprobes_pars_fragment:Pm,logdepthbuf_fragment:Im,logdepthbuf_pars_fragment:Lm,logdepthbuf_pars_vertex:Dm,logdepthbuf_vertex:Nm,map_fragment:Um,map_pars_fragment:Fm,map_particle_fragment:Om,map_particle_pars_fragment:Bm,metalnessmap_fragment:zm,metalnessmap_pars_fragment:Hm,morphinstance_vertex:km,morphcolor_vertex:Gm,morphnormal_vertex:Vm,morphtarget_pars_vertex:Wm,morphtarget_vertex:Xm,normal_fragment_begin:qm,normal_fragment_maps:Ym,normal_pars_fragment:Zm,normal_pars_vertex:Km,normal_vertex:Jm,normalmap_pars_fragment:$m,clearcoat_normal_fragment_begin:Qm,clearcoat_normal_fragment_maps:jm,clearcoat_pars_fragment:t0,iridescence_pars_fragment:e0,opaque_fragment:n0,packing:i0,premultiplied_alpha_fragment:s0,project_vertex:r0,dithering_fragment:a0,dithering_pars_fragment:o0,roughnessmap_fragment:l0,roughnessmap_pars_fragment:c0,shadowmap_pars_fragment:h0,shadowmap_pars_vertex:u0,shadowmap_vertex:f0,shadowmask_pars_fragment:d0,skinbase_vertex:p0,skinning_pars_vertex:m0,skinning_vertex:g0,skinnormal_vertex:x0,specularmap_fragment:v0,specularmap_pars_fragment:_0,tonemapping_fragment:y0,tonemapping_pars_fragment:M0,transmission_fragment:b0,transmission_pars_fragment:S0,uv_pars_fragment:E0,uv_pars_vertex:w0,uv_vertex:T0,worldpos_vertex:A0,background_vert:R0,background_frag:C0,backgroundCube_vert:P0,backgroundCube_frag:I0,cube_vert:L0,cube_frag:D0,depth_vert:N0,depth_frag:U0,distance_vert:F0,distance_frag:O0,equirect_vert:B0,equirect_frag:z0,linedashed_vert:H0,linedashed_frag:k0,meshbasic_vert:G0,meshbasic_frag:V0,meshlambert_vert:W0,meshlambert_frag:X0,meshmatcap_vert:q0,meshmatcap_frag:Y0,meshnormal_vert:Z0,meshnormal_frag:K0,meshphong_vert:J0,meshphong_frag:$0,meshphysical_vert:Q0,meshphysical_frag:j0,meshtoon_vert:tg,meshtoon_frag:eg,points_vert:ng,points_frag:ig,shadow_vert:sg,shadow_frag:rg,sprite_vert:ag,sprite_frag:og},os=class extends pn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new mr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Xt(5,5,5),r=new we({name:"CubemapFromEquirect",uniforms:as(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:je,blending:is});r.uniforms.tEquirect.value=e;let a=new Nt(s,r),o=e.minFilter;return e.minFilter===ti&&(e.minFilter=We),new Ni(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},ul=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Ni(1,10,null),this._boxMesh=new Nt(new Xt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===yi||t.mapping===Bi?(this._cubemapMaterial===null&&(this._cubemapMaterial=pf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=df(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=pf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=df(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function fl(i,t,e){return new os(i,{minFilter:ti,generateMipmaps:t,type:vn,colorSpace:or,depthBuffer:e})}function Vs(i,t,e){return new we({name:i,uniforms:t,vertexShader:fe.cube_vert,fragmentShader:e,side:je,blending:is,depthTest:!1,depthWrite:!1})}function df(i){return Vs(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function pf(i){return Vs(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var lg=256,mf=256,cg=512,oh=class{constructor(t){this._cubeMapGenerator=new ul(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(ll(6/r),16),lg),o=Math.min(2*a,mf),c=2/o,l=2/a,h=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=fl(a,!1,!1),n.texture.minFilter=We);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=hg());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===yi||t.mapping===Bi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(ll(s),mf),cg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=fl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function hg(){return Vs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Tt={common:{diffuse:{value:new se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ee}},envmap:{envMap:{value:null},envMapRotation:{value:new ee},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ee},normalScale:{value:new it(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new se(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0},uvTransform:{value:new ee}},sprite:{diffuse:{value:new se(16777215)},opacity:{value:1},center:{value:new it(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}}},fi={basic:{uniforms:un([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.fog]),vertexShader:fe.meshbasic_vert,fragmentShader:fe.meshbasic_frag},lambert:{uniforms:un([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new se(0)},envMapIntensity:{value:1}}]),vertexShader:fe.meshlambert_vert,fragmentShader:fe.meshlambert_frag},phong:{uniforms:un([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new se(0)},specular:{value:new se(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:fe.meshphong_vert,fragmentShader:fe.meshphong_frag},standard:{uniforms:un([Tt.common,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.roughnessmap,Tt.metalnessmap,Tt.fog,Tt.lights,{emissive:{value:new se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag},toon:{uniforms:un([Tt.common,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.gradientmap,Tt.fog,Tt.lights,{emissive:{value:new se(0)}}]),vertexShader:fe.meshtoon_vert,fragmentShader:fe.meshtoon_frag},matcap:{uniforms:un([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,{matcap:{value:null}}]),vertexShader:fe.meshmatcap_vert,fragmentShader:fe.meshmatcap_frag},points:{uniforms:un([Tt.points,Tt.fog]),vertexShader:fe.points_vert,fragmentShader:fe.points_frag},dashed:{uniforms:un([Tt.common,Tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:fe.linedashed_vert,fragmentShader:fe.linedashed_frag},depth:{uniforms:un([Tt.common,Tt.displacementmap]),vertexShader:fe.depth_vert,fragmentShader:fe.depth_frag},normal:{uniforms:un([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,{opacity:{value:1}}]),vertexShader:fe.meshnormal_vert,fragmentShader:fe.meshnormal_frag},sprite:{uniforms:un([Tt.sprite,Tt.fog]),vertexShader:fe.sprite_vert,fragmentShader:fe.sprite_frag},background:{uniforms:{uvTransform:{value:new ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:fe.background_vert,fragmentShader:fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ee}},vertexShader:fe.backgroundCube_vert,fragmentShader:fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:fe.cube_vert,fragmentShader:fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:fe.equirect_vert,fragmentShader:fe.equirect_frag},distance:{uniforms:un([Tt.common,Tt.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:fe.distance_vert,fragmentShader:fe.distance_frag},shadow:{uniforms:un([Tt.lights,Tt.fog,{color:{value:new se(0)},opacity:{value:1}}]),vertexShader:fe.shadow_vert,fragmentShader:fe.shadow_frag}};fi.physical={uniforms:un([fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ee},clearcoatNormalScale:{value:new it(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ee},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ee},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ee},sheen:{value:0},sheenColor:{value:new se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ee},transmissionSamplerSize:{value:new it},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ee},attenuationDistance:{value:0},attenuationColor:{value:new se(0)},specularColor:{value:new se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ee},anisotropyVector:{value:new it},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ee}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag};var cl={r:0,b:0,g:0},ug=new oe,Uf=new ee;Uf.set(-1,0,0,0,1,0,0,0,1);function fg(i,t,e,n,s,r){let a=new se(0),o=s===!0?0:1,c,l,h=null,u=0,f=null,d=new WeakMap,p=null;function x(T){let b=T.isScene===!0?T.background:null;if(b&&b.isTexture){let v=b.mapping;(v===yi||v===Bi||v===Ur||v===Fr)&&T.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=m(T):b=t.get(b)}return b}function m(T){let b=T.background,v=d.get(T);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},d.set(T,v));let S=T.backgroundBlurriness;if(v.texture!==b||v.version!==b.pmremVersion||v.blurriness!==S){let C=b.image;if(!(C&&(b.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;p===null&&(p=new oh(i)),v.renderTarget=p.fromTexture(b,S,v.renderTarget),v.texture!==b&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),b.addEventListener("dispose",v.onTextureDispose),v.texture=b),v.version=b.pmremVersion,v.blurriness=S}return v.renderTarget.texture}function g(T){let b=!1,v=x(T);v===null?M(a,o):v&&v.isColor&&(M(v,1),b=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(T,b){let v=x(b);v&&v.isCubeTexture?(l===void 0&&(l=new Nt(new Xt(1,1,1),new we({name:"BackgroundCubeMaterial",uniforms:as(fi.backgroundCube.uniforms),vertexShader:fi.backgroundCube.vertexShader,fragmentShader:fi.backgroundCube.fragmentShader,side:je,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(S,C,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=v,l.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(ug.makeRotationFromEuler(b.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Uf),l.material.toneMapped=ye.getTransfer(v.colorSpace)!==Ae,(h!==v||u!==v.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=v,u=v.version,f=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Nt(new Ke(2,2),new we({name:"BackgroundMaterial",uniforms:as(fi.background.uniforms),vertexShader:fi.background.vertexShader,fragmentShader:fi.background.fragmentShader,side:Fi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=ye.getTransfer(v.colorSpace)!==Ae,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||u!==v.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,u=v.version,f=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function M(T,b){T.getRGB(cl,Jc(i)),e.buffers.color.setClear(cl.r,cl.g,cl.b,b,r)}function y(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(T,b=1){a.set(T),o=b,M(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,M(a,o)},render:g,addToRenderList:_,dispose:y}}function dg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(L,O,I,F,B){let q=!1,H=u(L,F,I,O);r!==H&&(r=H,l(r.object)),q=d(L,F,I,B),q&&p(L,F,I,B),B!==null&&t.update(B,i.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,y(L,O,I,F),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function c(){return i.createVertexArray()}function l(L){return i.bindVertexArray(L)}function h(L){return i.deleteVertexArray(L)}function u(L,O,I,F){let B=F.wireframe===!0,q=n[O.id];q===void 0&&(q={},n[O.id]=q);let H=L.isInstancedMesh===!0?L.id:0,Q=q[H];Q===void 0&&(Q={},q[H]=Q);let W=Q[I.id];W===void 0&&(W={},Q[I.id]=W);let tt=W[B];return tt===void 0&&(tt=f(c()),W[B]=tt),tt}function f(L){let O=[],I=[],F=[];for(let B=0;B<e;B++)O[B]=0,I[B]=0,F[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:I,attributeDivisors:F,object:L,attributes:{},index:null}}function d(L,O,I,F){let B=r.attributes,q=O.attributes,H=0,Q=I.getAttributes();for(let W in Q)if(Q[W].location>=0){let pt=B[W],Rt=q[W];if(Rt===void 0&&(W==="instanceMatrix"&&L.instanceMatrix&&(Rt=L.instanceMatrix),W==="instanceColor"&&L.instanceColor&&(Rt=L.instanceColor)),pt===void 0||pt.attribute!==Rt||Rt&&pt.data!==Rt.data)return!0;H++}return r.attributesNum!==H||r.index!==F}function p(L,O,I,F){let B={},q=O.attributes,H=0,Q=I.getAttributes();for(let W in Q)if(Q[W].location>=0){let pt=q[W];pt===void 0&&(W==="instanceMatrix"&&L.instanceMatrix&&(pt=L.instanceMatrix),W==="instanceColor"&&L.instanceColor&&(pt=L.instanceColor));let Rt={};Rt.attribute=pt,pt&&pt.data&&(Rt.data=pt.data),B[W]=Rt,H++}r.attributes=B,r.attributesNum=H,r.index=F}function x(){let L=r.newAttributes;for(let O=0,I=L.length;O<I;O++)L[O]=0}function m(L){g(L,0)}function g(L,O){let I=r.newAttributes,F=r.enabledAttributes,B=r.attributeDivisors;I[L]=1,F[L]===0&&(i.enableVertexAttribArray(L),F[L]=1),B[L]!==O&&(i.vertexAttribDivisor(L,O),B[L]=O)}function _(){let L=r.newAttributes,O=r.enabledAttributes;for(let I=0,F=O.length;I<F;I++)O[I]!==L[I]&&(i.disableVertexAttribArray(I),O[I]=0)}function M(L,O,I,F,B,q,H){H===!0?i.vertexAttribIPointer(L,O,I,B,q):i.vertexAttribPointer(L,O,I,F,B,q)}function y(L,O,I,F){x();let B=F.attributes,q=I.getAttributes(),H=O.defaultAttributeValues;for(let Q in q){let W=q[Q];if(W.location>=0){let tt=B[Q];if(tt===void 0&&(Q==="instanceMatrix"&&L.instanceMatrix&&(tt=L.instanceMatrix),Q==="instanceColor"&&L.instanceColor&&(tt=L.instanceColor)),tt!==void 0){let pt=tt.normalized,Rt=tt.itemSize,jt=t.get(tt);if(jt===void 0)continue;let K=jt.buffer,ht=jt.type,It=jt.bytesPerElement,zt=ht===i.INT||ht===i.UNSIGNED_INT||tt.gpuType===Eo;if(tt.isInterleavedBufferAttribute){let xt=tt.data,kt=xt.isInterleavedBuffer===!0?xt.stride:xt.itemSize,Ce=tt.offset;if(xt.isInstancedInterleavedBuffer||xt.isInstancedBufferAttribute){for(let Gt=0;Gt<W.locationSize;Gt++)g(W.location+Gt,xt.meshPerAttribute);L.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let Gt=0;Gt<W.locationSize;Gt++)m(W.location+Gt);i.bindBuffer(i.ARRAY_BUFFER,K);for(let Gt=0;Gt<W.locationSize;Gt++)M(W.location+Gt,Rt/W.locationSize,ht,pt,kt*It,(Ce+Rt/W.locationSize*Gt)*It,zt)}else{if(tt.isInstancedBufferAttribute){for(let xt=0;xt<W.locationSize;xt++)g(W.location+xt,tt.meshPerAttribute);L.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let xt=0;xt<W.locationSize;xt++)m(W.location+xt);i.bindBuffer(i.ARRAY_BUFFER,K);for(let xt=0;xt<W.locationSize;xt++)M(W.location+xt,Rt/W.locationSize,ht,pt,Rt*It,Rt/W.locationSize*xt*It,zt)}}else if(H!==void 0){let pt=H[Q];if(pt!==void 0)switch(pt.length){case 2:i.vertexAttrib2fv(W.location,pt);break;case 3:i.vertexAttrib3fv(W.location,pt);break;case 4:i.vertexAttrib4fv(W.location,pt);break;default:i.vertexAttrib1fv(W.location,pt)}}}}_()}function T(){C();for(let L in n){let O=n[L];for(let I in O){let F=O[I];for(let B in F){let q=F[B];for(let H in q)h(q[H].object),delete q[H];delete F[B]}}delete n[L]}}function b(L){if(n[L.id]===void 0)return;let O=n[L.id];for(let I in O){let F=O[I];for(let B in F){let q=F[B];for(let H in q)h(q[H].object),delete q[H];delete F[B]}}delete n[L.id]}function v(L){for(let O in n){let I=n[O];for(let F in I){let B=I[F];if(B[L.id]===void 0)continue;let q=B[L.id];for(let H in q)h(q[H].object),delete q[H];delete B[L.id]}}}function S(L){for(let O in n){let I=n[O],F=L.isInstancedMesh===!0?L.id:0,B=I[F];if(B!==void 0){for(let q in B){let H=B[q];for(let Q in H)h(H[Q].object),delete H[Q];delete B[q]}delete I[F],Object.keys(I).length===0&&delete n[O]}}}function C(){A(),a=!0,r!==s&&(r=s,l(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:A,dispose:T,releaseStatesOfGeometry:b,releaseStatesOfObject:S,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:m,disableUnusedAttributes:_}}function pg(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function a(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),e.update(l,n,h))}function o(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let f=0;for(let d=0;d<h;d++)f+=l[d];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function mg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==Nn&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let S=v===vn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==bn&&v!==Dn&&!S&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(Qt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Qt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Qt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:y,maxSamples:T,samples:b}}function gg(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Kn,o=new ee,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,g=i.get(u);if(!s||p===null||p.length===0||r&&!m)r?h(null):l();else{let _=r?0:n,M=_*4,y=g.clippingState||null;c.value=y,y=h(p,f,M,d);for(let T=0;T!==M;++T)y[T]=e[T];g.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,p){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=c.value,p!==!0||m===null){let g=d+x*4,_=f.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<g)&&(m=new Float32Array(g));for(let M=0,y=d;M!==x;++M,y+=4)a.copy(u[M]).applyMatrix4(_,o),a.normal.toArray(m,y),m[y+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var gf=256,xg=3,vg=20,Ff=256,Of=16,_g=3,yg=new N,Mg=new se,Gs=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ul(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=yg}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,f=c.autoClearColor,d=c.autoClearDepth,p=c.autoClearStencil,x=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(t.background=c.getClearColor(Mg));let m=new Ni(n,s,h);return m.position.copy(o),m.update(c,t),c.autoClear=u,c.autoClearColor=f,c.autoClearDepth=d,c.autoClearStencil=p,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(gf,ll(t))}_fromTexture(t,e){t.mapping===yi||t.mapping===Bi?this._setSize(t.image.length===0?gf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=fl(t,!1,!1),n=Math.log2(t)-xg;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=fl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=bg(),this._integrationMaterial=Sg());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Of);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-_g)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let c=o>0?Math.log2(e)+.5*Math.log2(6/(Ff*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Eg());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function bg(){return Vs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ff}u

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
	`)}function Sg(){return Vs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Of}},`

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
	`)}function Eg(){return Vs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${vg}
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
	`)}function wg(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Ur||d===Fr)if(t.has(f)){let p=t.get(f).texture;return o(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let x=new os(p.height);return x.fromEquirectangularTexture(i,f),t.set(f,x),f.addEventListener("dispose",l),o(x.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===Ur||d===Fr,x=d===yi||d===Bi;if(p||x){let m=e.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new Gs(i)),m=p?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{let _=f.image;return p&&_&&_.height>0||x&&_&&c(_)?(n===null&&(n=new Gs(i)),m=p?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function o(f,d){return d===Ur?f.mapping=yi:d===Fr&&(f.mapping=Bi),f}function c(f){let d=0,p=6;for(let x=0;x<p;x++)f[x]!==void 0&&d++;return d===p}function l(f){let d=f.target;d.removeEventListener("dispose",l);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Tg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Bn("WebGLRenderer: "+n+" extension not supported."),s}}}function Ag(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){c(p.target)}function c(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let x=r.get(p);x&&(t.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function l(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(p){let x=p.attributes;for(let m in x)t.update(x[m],i.ARRAY_BUFFER)}function u(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let _=x!==null?x.count:m.count-1,M=m.count>=65535?pr:dr,y=new M(Math.ceil(_/3)*6,1),T=y.array;if(x!==null){let v=x.array;g=x.version;for(let S=0,C=0;S<_;S+=3){let A=v[S+0],L=v[S+1],O=v[S+2];T[C++]=A,T[C++]=L,T[C++]=L,T[C++]=O,T[C++]=O,T[C++]=A}}else{g=m.version;for(let v=0,S=0;v<_;v+=3){let C=v+0,A=v+1,L=v+2;T[S++]=C,T[S++]=A,T[S++]=A,T[S++]=L,T[S++]=L,T[S++]=C}}y.version=g;let b=r.get(p);b&&t.remove(b),r.set(p,y)}function f(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&u(p)}else u(p);return r.get(p)}function d(){for(let p in s){let x=s[p].deref();x!==void 0&&c(x)}}return{get:l,update:h,getWireframeAttribute:f,dispose:d}}function Rg(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,f){i.drawElements(n,f,r,u*a),e.update(f,n,1)}function l(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*a,d),e.update(f,n,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let x=0;for(let m=0;m<d;m++)x+=f[m];e.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function Cg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Zt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Pg(i,t,e){let n=new WeakMap,s=new Re;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let C=function(){v.dispose(),n.delete(o),o.removeEventListener("dispose",C)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],M=0;d===!0&&(M=1),p===!0&&(M=2),x===!0&&(M=3);let y=o.attributes.position.count*M,T=1;y>t.maxTextureSize&&(T=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let b=new Float32Array(y*T*4*u),v=new hr(b,y,T,u);v.type=Dn,v.needsUpdate=!0;let S=M*4;for(let A=0;A<u;A++){let L=m[A],O=g[A],I=_[A],F=y*T*4*A;for(let B=0;B<L.count;B++){let q=B*S;d===!0&&(s.fromBufferAttribute(L,B),b[F+q+0]=s.x,b[F+q+1]=s.y,b[F+q+2]=s.z,b[F+q+3]=0),p===!0&&(s.fromBufferAttribute(O,B),b[F+q+4]=s.x,b[F+q+5]=s.y,b[F+q+6]=s.z,b[F+q+7]=0),x===!0&&(s.fromBufferAttribute(I,B),b[F+q+8]=s.x,b[F+q+9]=s.y,b[F+q+10]=s.z,b[F+q+11]=I.itemSize===4?s.w:1)}}f={count:u,texture:v,size:new it(y,T)},n.set(o,f),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let p=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Ig(i,t,e,n,s){let r=new WeakMap;function a(l){let h=s.render.frame,u=l.geometry,f=t.get(l,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Lg={[Pc]:"LINEAR_TONE_MAPPING",[Ic]:"REINHARD_TONE_MAPPING",[Lc]:"CINEON_TONE_MAPPING",[Nr]:"ACES_FILMIC_TONE_MAPPING",[Nc]:"AGX_TONE_MAPPING",[Uc]:"NEUTRAL_TONE_MAPPING",[Dc]:"CUSTOM_TONE_MAPPING"};function Dg(i,t,e,n,s,r){let a=new pn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new Se;h.setAttribute("position",new Lt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Lt([0,2,0,0,2,0],2));let u=new ro({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Nt(h,u),d=new Pr(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,_=null,M=[],y=!1,T=performance.now();this.setSize=function(b,v){a.setSize(b,v),o!==null&&o.setSize(b,v),c!==null&&c.setSize(b,v);for(let S=0;S<M.length;S++){let C=M[S];C.setSize&&C.setSize(b,v)}},this.setEffects=function(b){M=b,y=M.length>0&&M[0].isRenderPass===!0;let v=a.width,S=a.height;M.length>0&&o===null&&(o=new pn(v,S,{type:vn,depthBuffer:!1,stencilBuffer:!1}),c=new pn(v,S,{type:vn,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&M.some(A=>A.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&l===null&&(l=new $n(v,S),r===!0&&(l.format=hi,l.type=rs)),a.dispose(),a.depthTexture=C?l:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let A=0;A<M.length;A++){let L=M[A];L.setSize&&L.setSize(v,S),C&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(l)}},this.begin=function(b,v){if(m||b.toneMapping===In&&M.length===0)return!1;if(_=v,v!==null){let S=v.width,C=v.height;(a.width!==S||a.height!==C)&&this.setSize(S,C)}return y===!1&&b.setRenderTarget(a),g=b.toneMapping,b.toneMapping=In,!0},this.hasRenderPass=function(){return y},this.end=function(b){b.toneMapping=g,m=!0;let v=performance.now(),S=(v-T)/1e3;T=v;let C=a,A=o;for(let L=0;L<M.length;L++){let O=M[L];O.enabled!==!1&&(O.render(b,A,C,S),O.needsSwap!==!1&&(C=A,A=A===o?c:o))}if(p!==b.outputColorSpace||x!==b.toneMapping){p=b.outputColorSpace,x=b.toneMapping,u.defines={},ye.getTransfer(p)===Ae&&(u.defines.SRGB_TRANSFER="");let L=Lg[x];L&&(u.defines[L]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=C.texture,b.setRenderTarget(_),b.render(f,d),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var Bf=new dn,zf=new $n(1,1),Hf=new gr(1),kf=new hr,Gf=new $a,Vf=new mr,xf=[],vf=[],_f=new Float32Array(16),yf=new Float32Array(9),Mf=new Float32Array(4);function Ws(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=xf[s];if(r===void 0&&(r=new Float32Array(s),xf[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function tn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function en(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function pl(i,t){let e=vf[t];e===void 0&&(e=new Int32Array(t),vf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Ng(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Ug(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;i.uniform2fv(this.addr,t),en(e,t)}}function Fg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(tn(e,t))return;i.uniform3fv(this.addr,t),en(e,t)}}function Og(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;i.uniform4fv(this.addr,t),en(e,t)}}function Bg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(tn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),en(e,t)}else{if(tn(e,n))return;Mf.set(n),i.uniformMatrix2fv(this.addr,!1,Mf),en(e,n)}}function zg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(tn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),en(e,t)}else{if(tn(e,n))return;yf.set(n),i.uniformMatrix3fv(this.addr,!1,yf),en(e,n)}}function Hg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(tn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),en(e,t)}else{if(tn(e,n))return;_f.set(n),i.uniformMatrix4fv(this.addr,!1,_f),en(e,n)}}function kg(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Gg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;i.uniform2iv(this.addr,t),en(e,t)}}function Vg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(tn(e,t))return;i.uniform3iv(this.addr,t),en(e,t)}}function Wg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;i.uniform4iv(this.addr,t),en(e,t)}}function Xg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function qg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;i.uniform2uiv(this.addr,t),en(e,t)}}function Yg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(tn(e,t))return;i.uniform3uiv(this.addr,t),en(e,t)}}function Zg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;i.uniform4uiv(this.addr,t),en(e,t)}}function ml(i){return i.version===0&&(i.compareFunction=Wc,i.needsUpdate=!0),i}function Kg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=ml(zf):r=Bf,e.setTexture2D(t||r,s)}function Jg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Gf,s)}function $g(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=ml(Hf):r=Vf,e.setTextureCube(t||r,s)}function Qg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||kf,s)}function jg(i){switch(i){case 5126:return Ng;case 35664:return Ug;case 35665:return Fg;case 35666:return Og;case 35674:return Bg;case 35675:return zg;case 35676:return Hg;case 5124:case 35670:return kg;case 35667:case 35671:return Gg;case 35668:case 35672:return Vg;case 35669:case 35673:return Wg;case 5125:return Xg;case 36294:return qg;case 36295:return Yg;case 36296:return Zg;case 35678:case 36198:case 36298:case 36306:case 35682:return Kg;case 35679:case 36299:case 36307:return Jg;case 35680:case 36300:case 36308:case 36293:return $g;case 36289:case 36303:case 36311:case 36292:return Qg}}function tx(i,t){i.uniform1fv(this.addr,t)}function ex(i,t){let e=Ws(t,this.size,2);i.uniform2fv(this.addr,e)}function nx(i,t){let e=Ws(t,this.size,3);i.uniform3fv(this.addr,e)}function ix(i,t){let e=Ws(t,this.size,4);i.uniform4fv(this.addr,e)}function sx(i,t){let e=Ws(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function rx(i,t){let e=Ws(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function ax(i,t){let e=Ws(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function ox(i,t){i.uniform1iv(this.addr,t)}function lx(i,t){i.uniform2iv(this.addr,t)}function cx(i,t){i.uniform3iv(this.addr,t)}function hx(i,t){i.uniform4iv(this.addr,t)}function ux(i,t){i.uniform1uiv(this.addr,t)}function fx(i,t){i.uniform2uiv(this.addr,t)}function dx(i,t){i.uniform3uiv(this.addr,t)}function px(i,t){i.uniform4uiv(this.addr,t)}function mx(i,t,e){let n=this.cache,s=t.length,r=pl(e,s);tn(n,r)||(i.uniform1iv(this.addr,r),en(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=ml(zf):a=Bf;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function gx(i,t,e){let n=this.cache,s=t.length,r=pl(e,s);tn(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Gf,r[a])}function xx(i,t,e){let n=this.cache,s=t.length,r=pl(e,s);tn(n,r)||(i.uniform1iv(this.addr,r),en(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=ml(Hf):a=Vf;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function vx(i,t,e){let n=this.cache,s=t.length,r=pl(e,s);tn(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||kf,r[a])}function _x(i){switch(i){case 5126:return tx;case 35664:return ex;case 35665:return nx;case 35666:return ix;case 35674:return sx;case 35675:return rx;case 35676:return ax;case 5124:case 35670:return ox;case 35667:case 35671:return lx;case 35668:case 35672:return cx;case 35669:case 35673:return hx;case 5125:return ux;case 36294:return fx;case 36295:return dx;case 36296:return px;case 35678:case 36198:case 36298:case 36306:case 35682:return mx;case 35679:case 36299:case 36307:return gx;case 35680:case 36300:case 36308:case 36293:return xx;case 36289:case 36303:case 36311:case 36292:return vx}}var lh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=jg(e.type)}},ch=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=_x(e.type)}},hh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},rh=/(\w+)(\])?(\[|\.)?/g;function bf(i,t){i.seq.push(t),i.map[t.id]=t}function yx(i,t,e){let n=i.name,s=n.length;for(rh.lastIndex=0;;){let r=rh.exec(n),a=rh.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){bf(e,l===void 0?new lh(o,i,t):new ch(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new hh(o),bf(e,u)),e=u}}}var ks=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);yx(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Sf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Mx=37297,bx=0;function Sx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Ef=new ee;function Ex(i){ye._getMatrix(Ef,ye.workingColorSpace,i);let t=`mat3( ${Ef.elements.map(e=>e.toFixed(4))} )`;switch(ye.getTransfer(i)){case lr:return[t,"LinearTransferOETF"];case Ae:return[t,"sRGBTransferOETF"];default:return Qt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function wf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Sx(i.getShaderSource(t),o)}else return r}function wx(i,t){let e=Ex(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Tx={[Pc]:"Linear",[Ic]:"Reinhard",[Lc]:"Cineon",[Nr]:"ACESFilmic",[Nc]:"AgX",[Uc]:"Neutral",[Dc]:"Custom"};function Ax(i,t){let e=Tx[t];return e===void 0?(Qt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var hl=new N;function Rx(){ye.getLuminanceCoefficients(hl);let i=hl.x.toFixed(4),t=hl.y.toFixed(4),e=hl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Cx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qr).join(`
`)}function Px(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Ix(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function qr(i){return i!==""}function Tf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Af(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Lx=/^[ \t]*#include +<([\w\d./]+)>/gm;function uh(i){return i.replace(Lx,Dx)}function Dx(i,t){let e=fe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return uh(e)}var Nx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Rf(i){return i.replace(Nx,Ux)}function Ux(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Cf(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Fx={[Lr]:"SHADOWMAP_TYPE_PCF",[Ui]:"SHADOWMAP_TYPE_VSM"};function Ox(i){return Fx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Bx={[Bi]:"ENVMAP_MODE_REFRACTION"};function zx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Bx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Hx={[Cc]:"ENVMAP_BLENDING_MULTIPLY",[Gu]:"ENVMAP_BLENDING_MIX",[Vu]:"ENVMAP_BLENDING_ADD"};function kx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Hx[i.combine]||"ENVMAP_BLENDING_NONE"}function Gx(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=Ox(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=zx(e),u=kx(e),f=Cx(e),d=Px(r),p=s.createProgram(),x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(qr).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(qr).join(`
`),m.length>0&&(m+=`
`)):(x=[Cf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qr).join(`
`),m=[Cf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==In?"#define TONE_MAPPING":"",e.toneMapping!==In?fe.tonemapping_pars_fragment:"",e.toneMapping!==In?Ax("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",fe.colorspace_pars_fragment,wx("linearToOutputTexel",e.outputColorSpace),Rx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(qr).join(`
`)),a=uh(a),a=Tf(a,e),a=Af(a,e),o=uh(o),o=Tf(o,e),o=Af(o,e),a=Rf(a),o=Rf(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===qc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===qc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=g+x+a,M=g+m+o,y=Sf(s,s.VERTEX_SHADER,_),T=Sf(s,s.FRAGMENT_SHADER,M);s.attachShader(p,y),s.attachShader(p,T),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function b(A){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(p)||"",O=s.getShaderInfoLog(y)||"",I=s.getShaderInfoLog(T)||"",F=L.trim(),B=O.trim(),q=I.trim(),H=!0,Q=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,y,T);else{let W=wf(s,y,"vertex"),tt=wf(s,T,"fragment");Zt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+F+`
`+W+`
`+tt)}else F!==""?Qt("WebGLProgram: Program Info Log:",F):(B===""||q==="")&&(Q=!1);Q&&(A.diagnostics={runnable:H,programLog:F,vertexShader:{log:B,prefix:x},fragmentShader:{log:q,prefix:m}})}s.deleteShader(y),s.deleteShader(T),v=new ks(s,p),S=Ix(s,p)}let v;this.getUniforms=function(){return v===void 0&&b(this),v};let S;this.getAttributes=function(){return S===void 0&&b(this),S};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(p,Mx)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=bx++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=T,this}var Vx=0,fh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new dh(t),e.set(t,n)),n}},dh=class{constructor(t){this.id=Vx++,this.code=t,this.usedTimes=0}};function Wx(i){return i===zi||i===Vr||i===Wr}function Xx(i,t,e,n,s,r){let a=new Cs,o=new fh,c=new Set,l=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return c.add(v),v===0?"uv":`uv${v}`}function p(v,S,C,A,L,O){let I=A.fog,F=L.geometry,B=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?A.environment:null,q=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,H=t.get(v.envMap||B,q),Q=f[v.type],W=n.precision;v.precision!==null&&(W=n.getMaxPrecision(v.precision),W!==v.precision&&Qt("WebGLProgram.getParameters:",v.precision,"not supported, using",W,"instead."));let tt=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,pt=tt!==void 0?tt.length:0,Rt=0;F.morphAttributes.position!==void 0&&(Rt=1),F.morphAttributes.normal!==void 0&&(Rt=2),F.morphAttributes.color!==void 0&&(Rt=3);let jt,K,ht,It;if(Q){let Et=fi[Q];jt=Et.vertexShader,K=Et.fragmentShader}else{jt=v.vertexShader,K=v.fragmentShader;let Et=o.getVertexShaderStage(v),he=o.getFragmentShaderStage(v);o.update(v,Et,he),ht=Et.id,It=he.id}let zt=i.getRenderTarget(),xt=i.state.buffers.depth.getReversed(),kt=L.isInstancedMesh===!0,Ce=L.isBatchedMesh===!0,Gt=!!v.map,re=!!v.matcap,ce=!!H,j=ce&&H.isPMREMTexture===!0,ft=!!v.aoMap,k=!!v.lightMap,et=!!v.bumpMap&&v.wireframe===!1,rt=!!v.normalMap,Ct=!!v.displacementMap,yt=!!v.emissiveMap,Yt=!!v.metalnessMap,qt=!!v.roughnessMap,Kt=v.anisotropy>0,D=v.clearcoat>0,Me=v.diffuseRoughness>0,Vt=v.dispersion>0,ge=v.retroreflectivity>0,lt=v.iridescence>0,de=v.sheen>0,Ht=v.transmission>0,Jt=Kt&&!!v.anisotropyMap,R=D&&!!v.clearcoatMap,E=D&&!!v.clearcoatNormalMap,z=D&&!!v.clearcoatRoughnessMap,st=Me&&!!v.diffuseRoughnessMap,$=lt&&!!v.iridescenceMap,ut=lt&&!!v.iridescenceThicknessMap,mt=de&&!!v.sheenColorMap,Y=de&&!!v.sheenRoughnessMap,Z=!!v.specularMap,gt=!!v.specularColorMap,Dt=!!v.specularIntensityMap,P=Ht&&!!v.transmissionMap,J=Ht&&!!v.thicknessMap,at=!!v.gradientMap,ct=!!v.alphaMap,Mt=v.alphaTest>0,St=!!v.alphaHash,$t=!!v.extensions,ot=In;v.toneMapped&&(zt===null||zt.isXRRenderTarget===!0)&&(ot=i.toneMapping);let le=j?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,Bt={shaderID:Q,shaderType:v.type,shaderName:v.name,vertexShader:jt,fragmentShader:K,defines:v.defines,customVertexShaderID:ht,customFragmentShaderID:It,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:W,batching:Ce,batchingColor:Ce&&L._colorsTexture!==null,instancing:kt,instancingColor:kt&&L.instanceColor!==null,instancingMorph:kt&&L.morphTexture!==null,outputColorSpace:zt===null?i.outputColorSpace:zt.isXRRenderTarget===!0?zt.texture.colorSpace:ye.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Gt,matcap:re,envMap:ce,envMapMode:ce&&H.mapping,envMapPMREM:j,envMapMaxLod:j?le.length-1:null,envMapSize:j?le[0].width:null,aoMap:ft,lightMap:k,bumpMap:et,normalMap:rt,displacementMap:Ct,emissiveMap:yt,normalMapObjectSpace:rt&&v.normalMapType===qu,normalMapTangentSpace:rt&&v.normalMapType===ol,packedNormalMap:rt&&v.normalMapType===ol&&Wx(v.normalMap.format),metalnessMap:Yt,roughnessMap:qt,anisotropy:Kt,anisotropyMap:Jt,clearcoat:D,clearcoatMap:R,clearcoatNormalMap:E,clearcoatRoughnessMap:z,diffuseRoughness:Me,diffuseRoughnessMap:st,dispersion:Vt,retroreflection:ge,iridescence:lt,iridescenceMap:$,iridescenceThicknessMap:ut,sheen:de,sheenColorMap:mt,sheenRoughnessMap:Y,specularMap:Z,specularColorMap:gt,specularIntensityMap:Dt,transmission:Ht,transmissionMap:P,thicknessMap:J,gradientMap:at,opaque:v.transparent===!1&&v.blending===Bs&&v.alphaToCoverage===!1,alphaMap:ct,alphaTest:Mt,alphaHash:St,combine:v.combine,mapUv:Gt&&d(v.map.channel),aoMapUv:ft&&d(v.aoMap.channel),lightMapUv:k&&d(v.lightMap.channel),bumpMapUv:et&&d(v.bumpMap.channel),normalMapUv:rt&&d(v.normalMap.channel),displacementMapUv:Ct&&d(v.displacementMap.channel),emissiveMapUv:yt&&d(v.emissiveMap.channel),metalnessMapUv:Yt&&d(v.metalnessMap.channel),roughnessMapUv:qt&&d(v.roughnessMap.channel),anisotropyMapUv:Jt&&d(v.anisotropyMap.channel),clearcoatMapUv:R&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:E&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:st&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:$&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:ut&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:mt&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:Y&&d(v.sheenRoughnessMap.channel),specularMapUv:Z&&d(v.specularMap.channel),specularColorMapUv:gt&&d(v.specularColorMap.channel),specularIntensityMapUv:Dt&&d(v.specularIntensityMap.channel),transmissionMapUv:P&&d(v.transmissionMap.channel),thicknessMapUv:J&&d(v.thicknessMap.channel),alphaMapUv:ct&&d(v.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(rt||Kt),vertexNormals:!!F.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!F.attributes.uv&&(Gt||ct),fog:!!I,useFog:v.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||F.attributes.normal===void 0&&rt===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:xt,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:pt,morphTextureStride:Rt,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(Et=>Et.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:ot,decodeVideoTexture:Gt&&v.map.isVideoTexture===!0&&ye.getTransfer(v.map.colorSpace)===Ae,decodeVideoTextureEmissive:yt&&v.emissiveMap.isVideoTexture===!0&&ye.getTransfer(v.emissiveMap.colorSpace)===Ae,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===xe,flipSided:v.side===je,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:$t&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($t&&v.extensions.multiDraw===!0||Ce)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Bt.vertexUv1s=c.has(1),Bt.vertexUv2s=c.has(2),Bt.vertexUv3s=c.has(3),c.clear(),Bt}function x(v){let S=[];if(v.shaderID?S.push(v.shaderID):(S.push(v.customVertexShaderID),S.push(v.customFragmentShaderID)),v.defines!==void 0)for(let C in v.defines)S.push(C),S.push(v.defines[C]);return v.isRawShaderMaterial===!1&&(m(S,v),g(S,v)),S.push(v.customProgramCacheKey),S.join()}function m(v,S){v.push(S.precision),v.push(S.outputColorSpace),v.push(S.envMapMode),v.push(S.envMapPMREM),v.push(S.envMapMaxLod),v.push(S.envMapSize),v.push(S.mapUv),v.push(S.alphaMapUv),v.push(S.lightMapUv),v.push(S.aoMapUv),v.push(S.bumpMapUv),v.push(S.normalMapUv),v.push(S.displacementMapUv),v.push(S.emissiveMapUv),v.push(S.metalnessMapUv),v.push(S.roughnessMapUv),v.push(S.anisotropyMapUv),v.push(S.clearcoatMapUv),v.push(S.clearcoatNormalMapUv),v.push(S.clearcoatRoughnessMapUv),v.push(S.diffuseRoughnessMapUv),v.push(S.iridescenceMapUv),v.push(S.iridescenceThicknessMapUv),v.push(S.sheenColorMapUv),v.push(S.sheenRoughnessMapUv),v.push(S.specularMapUv),v.push(S.specularColorMapUv),v.push(S.specularIntensityMapUv),v.push(S.transmissionMapUv),v.push(S.thicknessMapUv),v.push(S.combine),v.push(S.fogExp2),v.push(S.sizeAttenuation),v.push(S.morphTargetsCount),v.push(S.numSunLights),v.push(S.numDirLights),v.push(S.numPointLights),v.push(S.numSpotLights),v.push(S.numSpotLightMaps),v.push(S.numHemiLights),v.push(S.numRectAreaLights),v.push(S.numSunLightShadows),v.push(S.numDirLightShadows),v.push(S.numPointLightShadows),v.push(S.numSpotLightShadows),v.push(S.numSpotLightShadowsWithMaps),v.push(S.numLightProbeGrids),v.push(S.shadowMapType),v.push(S.toneMapping),v.push(S.numClippingPlanes),v.push(S.numClipIntersection),v.push(S.depthPacking)}function g(v,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function _(v){let S=f[v.type],C;if(S){let A=fi[S];C=hf.clone(A.uniforms)}else C=v.uniforms;return C}function M(v,S){let C=h.get(S);return C!==void 0?++C.usedTimes:(C=new Gx(i,S,v,s),l.push(C),h.set(S,C)),C}function y(v){if(--v.usedTimes===0){let S=l.indexOf(v);l[S]=l[l.length-1],l.pop(),h.delete(v.cacheKey),v.destroy()}}function T(v){o.remove(v)}function b(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:_,acquireProgram:M,releaseProgram:y,releaseShaderCache:T,programs:l,dispose:b}}function qx(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Yx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Pf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function If(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,p,x,m,g){let _=i[t];return _===void 0?(_={id:f.id,object:f,geometry:d,material:p,materialVariant:a(f),groupOrder:x,renderOrder:f.renderOrder,z:m,group:g},i[t]=_):(_.id=f.id,_.object=f,_.geometry=d,_.material=p,_.materialVariant=a(f),_.groupOrder=x,_.renderOrder=f.renderOrder,_.z=m,_.group=g),t++,_}function c(f,d,p,x,m,g,_){_.reversedDepth===!0&&(m=-m);let M=o(f,d,p,x,m,g);p.transmission>0?n.push(M):p.transparent===!0?s.push(M):e.push(M)}function l(f,d,p,x,m,g){let _=o(f,d,p,x,m,g);p.transmission>0?n.unshift(_):p.transparent===!0?s.unshift(_):e.unshift(_)}function h(f,d){e.length>1&&e.sort(f||Yx),n.length>1&&n.sort(d||Pf),s.length>1&&s.sort(d||Pf)}function u(){for(let f=t,d=i.length;f<d;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:u,sort:h}}function Zx(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new If,i.set(n,[a])):s>=r.length?(a=new If,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Kx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new N,color:new se};break;case"SpotLight":e={position:new N,direction:new N,color:new se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new se,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new se,groundColor:new se};break;case"RectAreaLight":e={color:new se,position:new N,halfWidth:new N,halfHeight:new N};break}return i[t.id]=e,e}}}function Jx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var $x=0;function Qx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function jx(i){let t=new Kx,e=Jx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new N,r=new oe,a=new oe;function o(l){let h=0,u=0,f=0,d=0,p=0,x=0,m=0,g=0,_=0,M=0,y=0,T=0,b=0,v=0,S=0,C=0;l.sort(Qx);for(let L=0,O=l.length;L<O;L++){let I=l[L],F=I.color,B=I.intensity,q=I.distance,H=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===zi?H=I.shadow.map.texture:H=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=F.r*B,u+=F.g*B,f+=F.b*B;else if(I.isSunLight){let Q=t.get(I);if(Q.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let W=I.shadow,tt=e.get(I);tt.shadowIntensity=W.intensity,tt.shadowBias=W.bias,tt.shadowNormalBias=W.normalBias,tt.shadowRadius=W.radius,tt.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[p]=tt,n.sunShadowMap[p]=H;let pt=W.getViewportCount();for(let Rt=0;Rt<pt;Rt++)n.sunShadowMatrix[x+Rt]=W.getMatrix(Rt),n.sunShadowCascade[x+Rt]=W._cascadeData[Rt];x+=pt,p++}n.sun[d]=Q,d++}else if(I.isDirectionalLight){let Q=t.get(I);if(Q.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let W=I.shadow,tt=e.get(I);tt.shadowIntensity=W.intensity,tt.shadowBias=W.bias,tt.shadowNormalBias=W.normalBias,tt.shadowRadius=W.radius,tt.shadowMapSize=W.mapSize,n.directionalShadow[m]=tt,n.directionalShadowMap[m]=H,n.directionalShadowMatrix[m]=I.shadow.matrix,T++}n.directional[m]=Q,m++}else if(I.isSpotLight){let Q=t.get(I);Q.position.setFromMatrixPosition(I.matrixWorld),Q.color.copy(F).multiplyScalar(B),Q.distance=q,Q.coneCos=Math.cos(I.angle),Q.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),Q.decay=I.decay,n.spot[_]=Q;let W=I.shadow;if(I.map&&(n.spotLightMap[S]=I.map,S++,W.updateMatrices(I),I.castShadow&&C++),n.spotLightMatrix[_]=W.matrix,I.castShadow){let tt=e.get(I);tt.shadowIntensity=W.intensity,tt.shadowBias=W.bias,tt.shadowNormalBias=W.normalBias,tt.shadowRadius=W.radius,tt.shadowMapSize=W.mapSize,n.spotShadow[_]=tt,n.spotShadowMap[_]=H,v++}_++}else if(I.isRectAreaLight){let Q=t.get(I);Q.color.copy(F).multiplyScalar(B),Q.halfWidth.set(I.width*.5,0,0),Q.halfHeight.set(0,I.height*.5,0),n.rectArea[M]=Q,M++}else if(I.isPointLight){let Q=t.get(I);if(Q.color.copy(I.color).multiplyScalar(I.intensity),Q.distance=I.distance,Q.decay=I.decay,I.castShadow){let W=I.shadow,tt=e.get(I);tt.shadowIntensity=W.intensity,tt.shadowBias=W.bias,tt.shadowNormalBias=W.normalBias,tt.shadowRadius=W.radius,tt.shadowMapSize=W.mapSize,tt.shadowCameraNear=W.camera.near,tt.shadowCameraFar=W.camera.far,n.pointShadow[g]=tt,n.pointShadowMap[g]=H,n.pointShadowMatrix[g]=I.shadow.matrix,b++}n.point[g]=Q,g++}else if(I.isHemisphereLight){let Q=t.get(I);Q.skyColor.copy(I.color).multiplyScalar(B),Q.groundColor.copy(I.groundColor).multiplyScalar(B),n.hemi[y]=Q,y++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Tt.LTC_FLOAT_1,n.rectAreaLTC2=Tt.LTC_FLOAT_2):(n.rectAreaLTC1=Tt.LTC_HALF_1,n.rectAreaLTC2=Tt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let A=n.hash;(A.sunLength!==d||A.directionalLength!==m||A.pointLength!==g||A.spotLength!==_||A.rectAreaLength!==M||A.hemiLength!==y||A.numSunShadows!==p||A.numDirectionalShadows!==T||A.numPointShadows!==b||A.numSpotShadows!==v||A.numSpotMaps!==S)&&(n.sun.length=d,n.directional.length=m,n.spot.length=_,n.rectArea.length=M,n.point.length=g,n.hemi.length=y,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+S-C,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=C,A.sunLength=d,A.directionalLength=m,A.pointLength=g,A.spotLength=_,A.rectAreaLength=M,A.hemiLength=y,A.numSunShadows=p,A.numDirectionalShadows=T,A.numPointShadows=b,A.numSpotShadows=v,A.numSpotMaps=S,n.version=$x++)}function c(l,h){let u=0,f=0,d=0,p=0,x=0,m=0,g=h.matrixWorldInverse;for(let _=0,M=l.length;_<M;_++){let y=l[_];if(y.isSunLight){let T=n.sun[u];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(g),u++}else if(y.isDirectionalLight){let T=n.directional[f];T.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),f++}else if(y.isSpotLight){let T=n.spot[p];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),p++}else if(y.isRectAreaLight){let T=n.rectArea[x];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(g),a.identity(),r.copy(y.matrixWorld),r.premultiply(g),a.extractRotation(r),T.halfWidth.set(y.width*.5,0,0),T.halfHeight.set(0,y.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),x++}else if(y.isPointLight){let T=n.point[d];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(g),d++}else if(y.isHemisphereLight){let T=n.hemi[m];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(g),m++}}}return{setup:o,setupView:c,state:n}}function Lf(i){let t=new jx(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){n.push(u)}function c(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function l(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function tv(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Lf(i),t.set(s,[o])):r>=a.length?(o=new Lf(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var ev=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,nv=`uniform sampler2D shadow_pass;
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
}`,iv=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],sv=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],Df=new oe,Xr=new N,ah=new N;function rv(i,t,e){let n=new Pi,s=new it,r=new it,a=new Re,o=new ao,c=new oo,l={},h=e.maxTextureSize,u={[Fi]:je,[je]:Fi,[xe]:xe},f=new we({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new it},radius:{value:4}},vertexShader:ev,fragmentShader:nv}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new Se;p.setAttribute("position",new Qe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Nt(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Lr;let g=this.type;this.render=function(b,v,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===wu&&(Qt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Lr);let C=i.getRenderTarget(),A=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),O=i.state;O.setBlending(is),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let I=g!==this.type;I&&v.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(B=>B.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,B=b.length;F<B;F++){let q=b[F],H=q.shadow;if(H===void 0){Qt("WebGLShadowMap:",q,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let Q=H.getFrameExtents();s.multiply(Q),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Q.x),s.x=r.x*Q.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Q.y),s.y=r.y*Q.y,H.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(H.camera._reversedDepth=W,H.map===null||I===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Ui){if(q.isPointLight){Qt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new pn(s.x,s.y,{format:zi,type:vn,minFilter:We,magFilter:We,generateMipmaps:!1}),H.map.texture.name=q.name+".shadowMap",H.map.depthTexture=new $n(s.x,s.y,Dn),H.map.depthTexture.name=q.name+".shadowMapDepth",H.map.depthTexture.format=ai,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=He,H.map.depthTexture.magFilter=He}else q.isPointLight?(H.map=new os(s.x),H.map.depthTexture=new gr(s.x,Ln)):(H.map=new pn(s.x,s.y),H.map.depthTexture=new $n(s.x,s.y,Ln)),H.map.depthTexture.name=q.name+".shadowMap",H.map.depthTexture.format=ai,this.type===Lr?(H.map.depthTexture.compareFunction=W?Vc:Gc,H.map.depthTexture.minFilter=We,H.map.depthTexture.magFilter=We):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=He,H.map.depthTexture.magFilter=He);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);let tt=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();q.isPointLight!==!0&&H.updateMatrices(q,S);let pt=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:S.layers;for(let Rt=0;Rt<tt;Rt++){let jt=H.getCamera(Rt);if(q.isPointLight){let K=H.camera,ht=H.matrix,It=q.distance||K.far;It!==K.far&&(K.far=It,K.updateProjectionMatrix()),Xr.setFromMatrixPosition(q.matrixWorld),K.position.copy(Xr),ah.copy(K.position),ah.add(iv[Rt]),K.up.copy(sv[Rt]),K.lookAt(ah),K.updateMatrixWorld(),ht.makeTranslation(-Xr.x,-Xr.y,-Xr.z),Df.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),H._frustum.setFromProjectionMatrix(Df,K.coordinateSystem,K.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)i.setRenderTarget(H.map,Rt),i.clear();else{Rt===0&&(i.setRenderTarget(H.map),i.clear());let K=H.getViewport(Rt);a.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),O.viewport(a)}n=H.getFrustum(Rt),y(v,S,jt,q,pt,this.type)}H.isPointLightShadow!==!0&&this.type===Ui&&_(H,S),H.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(C,A,L)};function _(b,v){let S=t.update(x);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null?b.mapPass=new pn(s.x,s.y,{format:zi,type:vn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),f.uniforms.shadow_pass.value=b.map.depthTexture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(v,null,S,f,x,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(v,null,S,d,x,null)}function M(b,v,S,C){let A=null,L=S.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(L!==void 0)A=L;else if(A=S.isPointLight===!0?c:o,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let O=A.uuid,I=v.uuid,F=l[O];F===void 0&&(F={},l[O]=F);let B=F[I];B===void 0&&(B=A.clone(),F[I]=B,v.addEventListener("dispose",T)),A=B}if(A.visible=v.visible,A.wireframe=v.wireframe,C===Ui?A.side=v.shadowSide!==null?v.shadowSide:v.side:A.side=v.shadowSide!==null?v.shadowSide:u[v.side],A.alphaMap=v.alphaMap,A.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,A.map=v.map,A.clipShadows=v.clipShadows,A.clippingPlanes=v.clippingPlanes,A.clipIntersection=v.clipIntersection,A.displacementMap=v.displacementMap,A.displacementScale=v.displacementScale,A.displacementBias=v.displacementBias,A.wireframeLinewidth=v.wireframeLinewidth,A.linewidth=v.linewidth,S.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let O=i.properties.get(A);O.light=S}return A}function y(b,v,S,C,A,L){if(b.visible===!1)return;if(b.layers.test(A)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&L===Ui)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,b.matrixWorld);let F=t.update(b),B=b.material;if(Array.isArray(B)){let q=F.groups;for(let H=0,Q=q.length;H<Q;H++){let W=q[H],tt=B[W.materialIndex];if(tt&&tt.visible){let pt=M(b,tt,C,L);b.onBeforeShadow(i,b,v,S,F,pt,W),i.renderBufferDirect(S,null,F,pt,b,W),b.onAfterShadow(i,b,v,S,F,pt,W)}}}else if(B.visible){let q=M(b,B,C,L);b.onBeforeShadow(i,b,v,S,F,q,null),i.renderBufferDirect(S,null,F,q,b,null),b.onAfterShadow(i,b,v,S,F,q,null)}}let I=b.children;for(let F=0,B=I.length;F<B;F++)y(I[F],v,S,C,A,L)}function T(b){b.target.removeEventListener("dispose",T);for(let S in l){let C=l[S],A=b.target.uuid;A in C&&(C[A].dispose(),delete C[A])}}}function av(i,t){function e(){let P=!1,J=new Re,at=null,ct=new Re(0,0,0,0);return{setMask:function(Mt){at!==Mt&&!P&&(i.colorMask(Mt,Mt,Mt,Mt),at=Mt)},setLocked:function(Mt){P=Mt},setClear:function(Mt,St,$t,ot,le){le===!0&&(Mt*=ot,St*=ot,$t*=ot),J.set(Mt,St,$t,ot),ct.equals(J)===!1&&(i.clearColor(Mt,St,$t,ot),ct.copy(J))},reset:function(){P=!1,at=null,ct.set(-1,0,0,0)}}}function n(){let P=!1,J=!1,at=null,ct=null,Mt=null;return{setReversed:function(St){if(J!==St){let $t=t.get("EXT_clip_control");St?$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.ZERO_TO_ONE_EXT):$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.NEGATIVE_ONE_TO_ONE_EXT),J=St;let ot=Mt;Mt=null,this.setClear(ot)}},getReversed:function(){return J},setTest:function(St){St?xt(i.DEPTH_TEST):kt(i.DEPTH_TEST)},setMask:function(St){at!==St&&!P&&(i.depthMask(St),at=St)},setFunc:function(St){if(J&&(St=sf[St]),ct!==St){switch(St){case za:i.depthFunc(i.NEVER);break;case Ha:i.depthFunc(i.ALWAYS);break;case ka:i.depthFunc(i.LESS);break;case ws:i.depthFunc(i.LEQUAL);break;case Ga:i.depthFunc(i.EQUAL);break;case Va:i.depthFunc(i.GEQUAL);break;case Wa:i.depthFunc(i.GREATER);break;case Xa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ct=St}},setLocked:function(St){P=St},setClear:function(St){Mt!==St&&(Mt=St,J&&(St=1-St),i.clearDepth(St))},reset:function(){P=!1,at=null,ct=null,Mt=null,J=!1}}}function s(){let P=!1,J=null,at=null,ct=null,Mt=null,St=null,$t=null,ot=null,le=null;return{setTest:function(Bt){P||(Bt?xt(i.STENCIL_TEST):kt(i.STENCIL_TEST))},setMask:function(Bt){J!==Bt&&!P&&(i.stencilMask(Bt),J=Bt)},setFunc:function(Bt,Et,he){(at!==Bt||ct!==Et||Mt!==he)&&(i.stencilFunc(Bt,Et,he),at=Bt,ct=Et,Mt=he)},setOp:function(Bt,Et,he){(St!==Bt||$t!==Et||ot!==he)&&(i.stencilOp(Bt,Et,he),St=Bt,$t=Et,ot=he)},setLocked:function(Bt){P=Bt},setClear:function(Bt){le!==Bt&&(i.clearStencil(Bt),le=Bt)},reset:function(){P=!1,J=null,at=null,ct=null,Mt=null,St=null,$t=null,ot=null,le=null}}}let r=new e,a=new n,o=new s,c={},l=new WeakMap,h={},u={},f={},d=new WeakMap,p=[],x=null,m=!1,g=null,_=null,M=null,y=null,T=null,b=null,v=null,S=new se(0,0,0),C=0,A=!1,L=null,O=null,I=null,F=null,B=null,q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,Q=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(W)[1]),H=Q>=1):W.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),H=Q>=2);let tt=null,pt={},Rt=i.getParameter(i.SCISSOR_BOX),jt=i.getParameter(i.VIEWPORT),K=new Re().fromArray(Rt),ht=new Re().fromArray(jt);function It(P,J,at,ct){let Mt=new Uint8Array(4),St=i.createTexture();i.bindTexture(P,St),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let $t=0;$t<at;$t++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(J,0,i.RGBA,1,1,ct,0,i.RGBA,i.UNSIGNED_BYTE,Mt):i.texImage2D(J+$t,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Mt);return St}let zt={};zt[i.TEXTURE_2D]=It(i.TEXTURE_2D,i.TEXTURE_2D,1),zt[i.TEXTURE_CUBE_MAP]=It(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),zt[i.TEXTURE_2D_ARRAY]=It(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),zt[i.TEXTURE_3D]=It(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),xt(i.DEPTH_TEST),a.setFunc(ws),rt(!1),Ct(wc),xt(i.CULL_FACE),k(is);function xt(P){h[P]!==!0&&(i.enable(P),h[P]=!0)}function kt(P){h[P]!==!1&&(i.disable(P),h[P]=!1)}function Ce(P,J){return P===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===J&&f[i.READ_FRAMEBUFFER]===J?!1:(i.bindFramebuffer(i.FRAMEBUFFER,J),f[i.DRAW_FRAMEBUFFER]=J,f[i.READ_FRAMEBUFFER]=J,!0):f[P]===J?!1:(i.bindFramebuffer(P,J),f[P]=J,!0)}function Gt(P){return P===i.FRAMEBUFFER&&(P=i.DRAW_FRAMEBUFFER),f[P]||null}function re(P,J){let at=p,ct=!1;if(P){at=d.get(J),at===void 0&&(at=[],d.set(J,at));let Mt=P.textures;if(at.length!==Mt.length||at[0]!==i.COLOR_ATTACHMENT0){for(let St=0,$t=Mt.length;St<$t;St++)at[St]=i.COLOR_ATTACHMENT0+St;at.length=Mt.length,ct=!0}}else at[0]!==i.BACK&&(at[0]=i.BACK,ct=!0);ct&&i.drawBuffers(at)}function ce(P){return x!==P?(i.useProgram(P),x=P,!0):!1}let j={[ss]:i.FUNC_ADD,[Tu]:i.FUNC_SUBTRACT,[Au]:i.FUNC_REVERSE_SUBTRACT};j[Ru]=i.MIN,j[Cu]=i.MAX;let ft={[Pu]:i.ZERO,[bo]:i.ONE,[Iu]:i.SRC_COLOR,[Rc]:i.SRC_ALPHA,[Ou]:i.SRC_ALPHA_SATURATE,[Uu]:i.DST_COLOR,[Du]:i.DST_ALPHA,[Lu]:i.ONE_MINUS_SRC_COLOR,[Dr]:i.ONE_MINUS_SRC_ALPHA,[Fu]:i.ONE_MINUS_DST_COLOR,[Nu]:i.ONE_MINUS_DST_ALPHA,[Bu]:i.CONSTANT_COLOR,[zu]:i.ONE_MINUS_CONSTANT_COLOR,[Hu]:i.CONSTANT_ALPHA,[ku]:i.ONE_MINUS_CONSTANT_ALPHA};function k(P,J,at,ct,Mt,St,$t,ot,le,Bt){if(P===is){m===!0&&(kt(i.BLEND),m=!1);return}if(m===!1&&(xt(i.BLEND),m=!0),P!==Mo){if(P!==g||Bt!==A){if((_!==ss||T!==ss)&&(i.blendEquation(i.FUNC_ADD),_=ss,T=ss),Bt)switch(P){case Bs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Oi:i.blendFunc(i.ONE,i.ONE);break;case Tc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ac:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Zt("WebGLState: Invalid blending: ",P);break}else switch(P){case Bs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Oi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Tc:Zt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ac:Zt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Zt("WebGLState: Invalid blending: ",P);break}M=null,y=null,b=null,v=null,S.set(0,0,0),C=0,g=P,A=Bt}return}Mt=Mt||J,St=St||at,$t=$t||ct,(J!==_||Mt!==T)&&(i.blendEquationSeparate(j[J],j[Mt]),_=J,T=Mt),(at!==M||ct!==y||St!==b||$t!==v)&&(i.blendFuncSeparate(ft[at],ft[ct],ft[St],ft[$t]),M=at,y=ct,b=St,v=$t),(ot.equals(S)===!1||le!==C)&&(i.blendColor(ot.r,ot.g,ot.b,le),S.copy(ot),C=le),g=P,A=!1}function et(P,J){P.side===xe?kt(i.CULL_FACE):xt(i.CULL_FACE);let at=P.side===je;J&&(at=!at),rt(at),P.blending===Bs&&P.transparent===!1?k(is):k(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let ct=P.stencilWrite;o.setTest(ct),ct&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),Yt(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?xt(i.SAMPLE_ALPHA_TO_COVERAGE):kt(i.SAMPLE_ALPHA_TO_COVERAGE)}function rt(P){L!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),L=P)}function Ct(P){P!==Su?(xt(i.CULL_FACE),P!==O&&(P===wc?i.cullFace(i.BACK):P===Eu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):kt(i.CULL_FACE),O=P}function yt(P){P!==I&&(H&&i.lineWidth(P),I=P)}function Yt(P,J,at){P?(xt(i.POLYGON_OFFSET_FILL),(F!==J||B!==at)&&(F=J,B=at,a.getReversed()&&(J=-J,at=-at),i.polygonOffset(J,at))):kt(i.POLYGON_OFFSET_FILL)}function qt(P){P?xt(i.SCISSOR_TEST):kt(i.SCISSOR_TEST)}function Kt(P){P===void 0&&(P=i.TEXTURE0+q-1),tt!==P&&(i.activeTexture(P),tt=P)}function D(P,J,at){at===void 0&&(tt===null?at=i.TEXTURE0+q-1:at=tt);let ct=pt[at];ct===void 0&&(ct={type:void 0,texture:void 0},pt[at]=ct),(ct.type!==P||ct.texture!==J)&&(tt!==at&&(i.activeTexture(at),tt=at),i.bindTexture(P,J||zt[P]),ct.type=P,ct.texture=J)}function Me(){let P=pt[tt];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function Vt(){try{i.compressedTexImage2D(...arguments)}catch(P){Zt("WebGLState:",P)}}function ge(){try{i.compressedTexImage3D(...arguments)}catch(P){Zt("WebGLState:",P)}}function lt(){try{i.texSubImage2D(...arguments)}catch(P){Zt("WebGLState:",P)}}function de(){try{i.texSubImage3D(...arguments)}catch(P){Zt("WebGLState:",P)}}function Ht(){try{i.compressedTexSubImage2D(...arguments)}catch(P){Zt("WebGLState:",P)}}function Jt(){try{i.compressedTexSubImage3D(...arguments)}catch(P){Zt("WebGLState:",P)}}function R(){try{i.texStorage2D(...arguments)}catch(P){Zt("WebGLState:",P)}}function E(){try{i.texStorage3D(...arguments)}catch(P){Zt("WebGLState:",P)}}function z(){try{i.texImage2D(...arguments)}catch(P){Zt("WebGLState:",P)}}function st(){try{i.texImage3D(...arguments)}catch(P){Zt("WebGLState:",P)}}function $(P){return u[P]!==void 0?u[P]:i.getParameter(P)}function ut(P,J){u[P]!==J&&(i.pixelStorei(P,J),u[P]=J)}function mt(P){K.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),K.copy(P))}function Y(P){ht.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),ht.copy(P))}function Z(P,J){let at=l.get(J);at===void 0&&(at=new WeakMap,l.set(J,at));let ct=at.get(P);ct===void 0&&(ct=i.getUniformBlockIndex(J,P.name),i.uniformBlockBinding(J,ct,ct),at.set(P,ct))}function gt(P,J,at){let Mt=l.get(J).get(P);c[Mt]!==at&&(i.bindBufferBase(i.UNIFORM_BUFFER,Mt,at),c[Mt]=at)}function Dt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},tt=null,pt={},f={},c={},d=new WeakMap,p=[],x=null,m=!1,g=null,_=null,M=null,y=null,T=null,b=null,v=null,S=new se(0,0,0),C=0,A=!1,L=null,O=null,I=null,F=null,B=null,K.set(0,0,i.canvas.width,i.canvas.height),ht.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:xt,disable:kt,bindFramebuffer:Ce,getBoundFramebuffer:Gt,drawBuffers:re,useProgram:ce,setBlending:k,setMaterial:et,setFlipSided:rt,setCullFace:Ct,setLineWidth:yt,setPolygonOffset:Yt,setScissorTest:qt,activeTexture:Kt,bindTexture:D,unbindTexture:Me,compressedTexImage2D:Vt,compressedTexImage3D:ge,texImage2D:z,texImage3D:st,pixelStorei:ut,getParameter:$,updateUBOMapping:Z,uniformBlockBinding:gt,texStorage2D:R,texStorage3D:E,texSubImage2D:lt,texSubImage3D:de,compressedTexSubImage2D:Ht,compressedTexSubImage3D:Jt,scissor:mt,viewport:Y,reset:Dt}}function ov(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new it,h=new WeakMap,u=new Set,f,d=new WeakMap,p=new Set,x=new FinalizationRegistry(R=>p.delete(R)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,E){return m?new OffscreenCanvas(R,E):cr("canvas")}function _(R,E,z){let st=1,$=Jt(R);if(($.width>z||$.height>z)&&(st=z/Math.max($.width,$.height)),st<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let ut=Math.floor(st*$.width),mt=Math.floor(st*$.height);f===void 0&&(f=g(ut,mt));let Y=E?g(ut,mt):f;return Y.width=ut,Y.height=mt,Y.getContext("2d").drawImage(R,0,0,ut,mt),Qt("WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+ut+"x"+mt+")."),Y}else return"data"in R&&Qt("WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),R;return R}function M(R){return R.type===Dn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function y(R){i.generateMipmap(R)}function T(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(R,E,z,st,$,ut=!1){if(R!==null){if(i[R]!==void 0)return i[R];Qt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let mt;st&&(mt=t.get("EXT_texture_norm16"),mt||Qt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=E;if(E===i.RED&&(z===i.FLOAT&&(Y=i.R32F),z===i.HALF_FLOAT&&(Y=i.R16F),z===i.UNSIGNED_BYTE&&(Y=i.R8),z===i.UNSIGNED_SHORT&&mt&&(Y=mt.R16_EXT),z===i.SHORT&&mt&&(Y=mt.R16_SNORM_EXT)),E===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(Y=i.R8UI),z===i.UNSIGNED_SHORT&&(Y=i.R16UI),z===i.UNSIGNED_INT&&(Y=i.R32UI),z===i.BYTE&&(Y=i.R8I),z===i.SHORT&&(Y=i.R16I),z===i.INT&&(Y=i.R32I)),E===i.RG&&(z===i.FLOAT&&(Y=i.RG32F),z===i.HALF_FLOAT&&(Y=i.RG16F),z===i.UNSIGNED_BYTE&&(Y=i.RG8),z===i.UNSIGNED_SHORT&&mt&&(Y=mt.RG16_EXT),z===i.SHORT&&mt&&(Y=mt.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(Y=i.RG8UI),z===i.UNSIGNED_SHORT&&(Y=i.RG16UI),z===i.UNSIGNED_INT&&(Y=i.RG32UI),z===i.BYTE&&(Y=i.RG8I),z===i.SHORT&&(Y=i.RG16I),z===i.INT&&(Y=i.RG32I)),E===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),z===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),z===i.UNSIGNED_INT&&(Y=i.RGB32UI),z===i.BYTE&&(Y=i.RGB8I),z===i.SHORT&&(Y=i.RGB16I),z===i.INT&&(Y=i.RGB32I)),E===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),z===i.UNSIGNED_INT&&(Y=i.RGBA32UI),z===i.BYTE&&(Y=i.RGBA8I),z===i.SHORT&&(Y=i.RGBA16I),z===i.INT&&(Y=i.RGBA32I)),E===i.RGB&&(z===i.UNSIGNED_SHORT&&mt&&(Y=mt.RGB16_EXT),z===i.SHORT&&mt&&(Y=mt.RGB16_SNORM_EXT),z===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),z===i.UNSIGNED_INT_10F_11F_11F_REV&&(Y=i.R11F_G11F_B10F)),E===i.RGBA){let Z=ut?lr:ye.getTransfer($);z===i.FLOAT&&(Y=i.RGBA32F),z===i.HALF_FLOAT&&(Y=i.RGBA16F),z===i.UNSIGNED_BYTE&&(Y=Z===Ae?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT&&mt&&(Y=mt.RGBA16_EXT),z===i.SHORT&&mt&&(Y=mt.RGBA16_SNORM_EXT),z===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function v(R,E){let z;return R?E===null||E===Ln||E===rs?z=i.DEPTH24_STENCIL8:E===Dn?z=i.DEPTH32F_STENCIL8:E===zs&&(z=i.DEPTH24_STENCIL8,Qt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Ln||E===rs?z=i.DEPTH_COMPONENT24:E===Dn?z=i.DEPTH_COMPONENT32F:E===zs&&(z=i.DEPTH_COMPONENT16),z}function S(R,E){return M(R)===!0||R.isFramebufferTexture&&R.minFilter!==He&&R.minFilter!==We?Math.log2(Math.max(E.width,E.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?E.mipmaps.length:1}function C(R){let E=new WeakRef(R);n.get(R).__ref=E,p.add(E),x.register(R,E,E)}function A(R){let E=n.get(R).__ref;E!==void 0&&(p.delete(E),x.unregister(E))}function L(R){I(R.target)}function O(R){F(R.target)}function I(R){R.removeEventListener("dispose",L),A(R),q(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&u.delete(R)}function F(R){R.removeEventListener("dispose",O),A(R),Q(R)}function B(){for(let R of p){let E=R.deref();E!==void 0&&(E.isRenderTarget===!0?F(E):I(E))}p.clear(),u.clear()}function q(R){let E=n.get(R);if(E.__webglInit===void 0)return;let z=R.source,st=d.get(z);if(st){let $=st[E.__cacheKey];$.usedTimes--,$.usedTimes===0&&H(R),Object.keys(st).length===0&&d.delete(z)}n.remove(R)}function H(R){let E=n.get(R);i.deleteTexture(E.__webglTexture);let z=R.source,st=d.get(z);delete st[E.__cacheKey],a.memory.textures--}function Q(R){let E=n.get(R);E.__depthDisposeCallback&&E.__depthDisposeCallback();let z=R.depthTexture;if(z&&z.renderTarget===R&&I(z),R.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(E.__webglFramebuffer[$]))for(let ut=0;ut<E.__webglFramebuffer[$].length;ut++)i.deleteFramebuffer(E.__webglFramebuffer[$][ut]);else i.deleteFramebuffer(E.__webglFramebuffer[$]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[$])}else{if(Array.isArray(E.__webglFramebuffer))for(let $=0;$<E.__webglFramebuffer.length;$++)i.deleteFramebuffer(E.__webglFramebuffer[$]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let $=0;$<E.__webglColorRenderbuffer.length;$++)E.__webglColorRenderbuffer[$]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[$]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let st=R.textures;for(let $=0,ut=st.length;$<ut;$++){let mt=n.get(st[$]);mt.__webglTexture&&(i.deleteTexture(mt.__webglTexture),a.memory.textures--),n.remove(st[$])}n.remove(R)}let W=0;function tt(){W=0}function pt(){return W}function Rt(R){W=R}function jt(){let R=W;return R>=s.maxTextures&&Qt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,R}function K(R){let E=[];return E.push(R.wrapS),E.push(R.wrapT),E.push(R.wrapR||0),E.push(R.magFilter),E.push(R.minFilter),E.push(R.anisotropy),E.push(R.internalFormat),E.push(R.format),E.push(R.type),E.push(R.generateMipmaps),E.push(R.mipmapsAutoUpdate),E.push(R.premultiplyAlpha),E.push(R.flipY),E.push(R.unpackAlignment),E.push(R.colorSpace),E.join()}function ht(R,E){let z=n.get(R);if(R.isVideoTexture&&de(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&z.__version!==R.version){let st=R.image;if(st===null)Qt("WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)Qt("WebGLRenderer: Texture marked for update but image is incomplete");else{k(z,R,E);return}}else R.isExternalTexture&&(z.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+E)}function It(R,E){let z=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){k(z,R,E);return}else R.isExternalTexture&&(z.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+E)}function zt(R,E){let z=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){k(z,R,E);return}e.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+E)}function xt(R,E){let z=n.get(R);if(R.version>0&&z.__version!==R.version){et(z,R,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+E)}let kt={[Ji]:i.REPEAT,[ri]:i.CLAMP_TO_EDGE,[qa]:i.MIRRORED_REPEAT},Ce={[He]:i.NEAREST,[So]:i.NEAREST_MIPMAP_NEAREST,[Oc]:i.NEAREST_MIPMAP_LINEAR,[We]:i.LINEAR,[Wu]:i.LINEAR_MIPMAP_NEAREST,[ti]:i.LINEAR_MIPMAP_LINEAR},Gt={[Zu]:i.NEVER,[Wc]:i.ALWAYS,[Ku]:i.LESS,[Gc]:i.LEQUAL,[Ju]:i.EQUAL,[Vc]:i.GEQUAL,[$u]:i.GREATER,[Qu]:i.NOTEQUAL};function re(R,E){let z=E.magFilter,st=E.minFilter;if(E.type===Dn&&E.format!==ai&&E.format!==hi&&t.has("OES_texture_float_linear")===!1&&((z!==He||st!==He&&st!==So)&&Bn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),z=He,st=st!==He&&st!==We&&E.mipmaps.length>0?So:He),i.texParameteri(R,i.TEXTURE_WRAP_S,kt[E.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,kt[E.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,kt[E.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,Ce[z]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,Ce[st]),E.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Gt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===He||E.minFilter!==Oc&&E.minFilter!==ti||E.type===Dn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let $=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function ce(R,E){let z=!1;R.__webglInit===void 0&&(R.__webglInit=!0,E.addEventListener("dispose",L),C(E));let st=E.source,$=d.get(st);$===void 0&&($={},d.set(st,$));let ut=K(E);if(ut!==R.__cacheKey){$[ut]===void 0&&($[ut]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,z=!0),$[ut].usedTimes++;let mt=$[R.__cacheKey];mt!==void 0&&($[R.__cacheKey].usedTimes--,mt.usedTimes===0&&H(E)),R.__cacheKey=ut,R.__webglTexture=$[ut].texture}return z}function j(R,E,z){return Math.floor(Math.floor(R/z)/E)}function ft(R,E,z,st){let ut=R.updateRanges;if(ut.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,z,st,E.data);else{ut.sort((Dt,P)=>Dt.start-P.start);let mt=0;for(let Dt=1;Dt<ut.length;Dt++){let P=ut[mt],J=ut[Dt],at=P.start+P.count,ct=j(J.start,E.width,4),Mt=j(P.start,E.width,4);J.start<=at+1&&ct===Mt&&j(J.start+J.count-1,E.width,4)===ct?P.count=Math.max(P.count,J.start+J.count-P.start):(++mt,ut[mt]=J)}ut.length=mt+1;let Y=e.getParameter(i.UNPACK_ROW_LENGTH),Z=e.getParameter(i.UNPACK_SKIP_PIXELS),gt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let Dt=0,P=ut.length;Dt<P;Dt++){let J=ut[Dt],at=Math.floor(J.start/4),ct=Math.ceil(J.count/4),Mt=at%E.width,St=Math.floor(at/E.width),$t=ct,ot=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Mt),e.pixelStorei(i.UNPACK_SKIP_ROWS,St),e.texSubImage2D(i.TEXTURE_2D,0,Mt,St,$t,ot,z,st,E.data)}R.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Y),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Z),e.pixelStorei(i.UNPACK_SKIP_ROWS,gt)}}function k(R,E,z){let st=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(st=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(st=i.TEXTURE_3D);let $=ce(R,E),ut=E.source;e.bindTexture(st,R.__webglTexture,i.TEXTURE0+z);let mt=n.get(ut);if(ut.version!==mt.__version||$===!0){if(e.activeTexture(i.TEXTURE0+z),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let ot=ye.getPrimaries(ye.workingColorSpace),le=E.colorSpace===Mi?null:ye.getPrimaries(E.colorSpace),Bt=E.colorSpace===Mi||ot===le?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Bt)}e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let Z=_(E.image,!1,s.maxTextureSize);Z=Ht(E,Z);let gt=r.convert(E.format,E.colorSpace),Dt=r.convert(E.type),P=b(E.internalFormat,gt,Dt,E.normalized,E.colorSpace,E.isVideoTexture);re(st,E);let J,at=E.mipmaps,ct=E.isVideoTexture!==!0,Mt=mt.__version===void 0||$===!0,St=ut.dataReady,$t=S(E,Z);if(E.isDepthTexture)P=v(E.format===hi,E.type),Mt&&(ct?e.texStorage2D(i.TEXTURE_2D,1,P,Z.width,Z.height):e.texImage2D(i.TEXTURE_2D,0,P,Z.width,Z.height,0,gt,Dt,null));else if(E.isDataTexture)if(at.length>0){ct&&Mt&&e.texStorage2D(i.TEXTURE_2D,$t,P,at[0].width,at[0].height);for(let ot=0,le=at.length;ot<le;ot++)J=at[ot],ct?St&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,J.width,J.height,gt,Dt,J.data):e.texImage2D(i.TEXTURE_2D,ot,P,J.width,J.height,0,gt,Dt,J.data);E.generateMipmaps=!1}else ct?(Mt&&e.texStorage2D(i.TEXTURE_2D,$t,P,Z.width,Z.height),St&&ft(E,Z,gt,Dt)):e.texImage2D(i.TEXTURE_2D,0,P,Z.width,Z.height,0,gt,Dt,Z.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){ct&&Mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,$t,P,at[0].width,at[0].height,Z.depth);for(let ot=0,le=at.length;ot<le;ot++)if(J=at[ot],E.format!==Nn)if(gt!==null)if(ct){if(St)if(E.layerUpdates.size>0){let Bt=jc(J.width,J.height,E.format,E.type);for(let Et of E.layerUpdates){let he=J.data.subarray(Et*Bt/J.data.BYTES_PER_ELEMENT,(Et+1)*Bt/J.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,Et,J.width,J.height,1,gt,he)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,0,J.width,J.height,Z.depth,gt,J.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ot,P,J.width,J.height,Z.depth,0,J.data,0,0);else Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ct?St&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,0,J.width,J.height,Z.depth,gt,Dt,J.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ot,P,J.width,J.height,Z.depth,0,gt,Dt,J.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{ct&&Mt&&e.texStorage2D(i.TEXTURE_2D,$t,P,at[0].width,at[0].height);for(let ot=0,le=at.length;ot<le;ot++)J=at[ot],E.format!==Nn?gt!==null?ct?St&&e.compressedTexSubImage2D(i.TEXTURE_2D,ot,0,0,J.width,J.height,gt,J.data):e.compressedTexImage2D(i.TEXTURE_2D,ot,P,J.width,J.height,0,J.data):Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ct?St&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,J.width,J.height,gt,Dt,J.data):e.texImage2D(i.TEXTURE_2D,ot,P,J.width,J.height,0,gt,Dt,J.data)}else if(E.isDataArrayTexture)if(ct){if(Mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,$t,P,Z.width,Z.height,Z.depth),St)if(E.layerUpdates.size>0){let ot=jc(Z.width,Z.height,E.format,E.type);for(let le of E.layerUpdates){let Bt=Z.data.subarray(le*ot/Z.data.BYTES_PER_ELEMENT,(le+1)*ot/Z.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,le,Z.width,Z.height,1,gt,Dt,Bt)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,gt,Dt,Z.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,P,Z.width,Z.height,Z.depth,0,gt,Dt,Z.data);else if(E.isData3DTexture)ct?(Mt&&e.texStorage3D(i.TEXTURE_3D,$t,P,Z.width,Z.height,Z.depth),St&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,gt,Dt,Z.data)):e.texImage3D(i.TEXTURE_3D,0,P,Z.width,Z.height,Z.depth,0,gt,Dt,Z.data);else if(E.isFramebufferTexture){if(Mt)if(ct)e.texStorage2D(i.TEXTURE_2D,$t,P,Z.width,Z.height);else{let ot=Z.width,le=Z.height;for(let Bt=0;Bt<$t;Bt++)e.texImage2D(i.TEXTURE_2D,Bt,P,ot,le,0,gt,Dt,null),ot>>=1,le>>=1}}else if(E.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ot=i.canvas;if(ot.getAttribute("content")!=="drawable"&&ot.setAttribute("content","drawable"),Z.hasAttribute("drawable")||Z.setAttribute("drawable",""),Z.parentNode!==ot){ot.appendChild(Z),u.add(E),ot.onpaint=he=>{let qe=he.changedElements;for(let Vn of u)qe.includes(Vn.image)&&(Vn.needsUpdate=!0)},ot.requestPaint();return}let le;try{le=ot.getElementImageDefaultSize(Z)}catch(he){if(he.name!=="InvalidStateError")throw he;ot.requestPaint();return}let Bt=Math.ceil(le.width),Et=Math.ceil(le.height);if(Bt===0||Et===0)return;(Mt||R.__width!==Bt||R.__height!==Et)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Bt,Et,0,i.RGBA,i.UNSIGNED_BYTE,null),R.__width=Bt,R.__height=Et),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Z,{width:Bt,height:Et}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(at.length>0){if(ct&&Mt){let ot=Jt(at[0]);e.texStorage2D(i.TEXTURE_2D,$t,P,ot.width,ot.height)}for(let ot=0,le=at.length;ot<le;ot++)J=at[ot],ct?St&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,gt,Dt,J):e.texImage2D(i.TEXTURE_2D,ot,P,gt,Dt,J);E.generateMipmaps=!1}else if(ct){if(Mt){let ot=Jt(Z);e.texStorage2D(i.TEXTURE_2D,$t,P,ot.width,ot.height)}St&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,gt,Dt,Z)}else e.texImage2D(i.TEXTURE_2D,0,P,gt,Dt,Z);M(E)&&E.mipmapsAutoUpdate===!0&&y(st),mt.__version=ut.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function et(R,E,z){if(E.image.length!==6)return;let st=ce(R,E),$=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+z);let ut=n.get($);if($.version!==ut.__version||st===!0){e.activeTexture(i.TEXTURE0+z);let mt=ye.getPrimaries(ye.workingColorSpace),Y=E.colorSpace===Mi?null:ye.getPrimaries(E.colorSpace),Z=E.colorSpace===Mi||mt===Y?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);let gt=E.isCompressedTexture||E.image[0].isCompressedTexture,Dt=E.image[0]&&E.image[0].isDataTexture,P=[];for(let Et=0;Et<6;Et++)!gt&&!Dt?P[Et]=_(E.image[Et],!0,s.maxCubemapSize):P[Et]=Dt?E.image[Et].image:E.image[Et],P[Et]=Ht(E,P[Et]);let J=P[0],at=r.convert(E.format,E.colorSpace),ct=r.convert(E.type),Mt=b(E.internalFormat,at,ct,E.normalized,E.colorSpace),St=E.isVideoTexture!==!0,$t=ut.__version===void 0||st===!0,ot=$.dataReady,le=S(E,J);re(i.TEXTURE_CUBE_MAP,E);let Bt;if(E.isDepthTexture){if(Mt=v(E.format===hi,E.type),$t)if(St)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Mt,J.width,J.height);else for(let Et=0;Et<6;Et++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,Mt,J.width,J.height,0,at,ct,null)}else if(gt){St&&$t&&e.texStorage2D(i.TEXTURE_CUBE_MAP,le,Mt,J.width,J.height);for(let Et=0;Et<6;Et++){Bt=P[Et].mipmaps;for(let he=0;he<Bt.length;he++){let qe=Bt[he];E.format!==Nn?at!==null?St?ot&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,he,0,0,qe.width,qe.height,at,qe.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,he,Mt,qe.width,qe.height,0,qe.data):Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):St?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,he,0,0,qe.width,qe.height,at,ct,qe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,he,Mt,qe.width,qe.height,0,at,ct,qe.data)}}}else{if(Bt=E.mipmaps,St&&$t){Bt.length>0&&le++;let Et=Jt(P[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,le,Mt,Et.width,Et.height)}for(let Et=0;Et<6;Et++)if(Dt){St?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,P[Et].width,P[Et].height,at,ct,P[Et].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,Mt,P[Et].width,P[Et].height,0,at,ct,P[Et].data);for(let he=0;he<Bt.length;he++){let Vn=Bt[he].image[Et].image;St?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,he+1,0,0,Vn.width,Vn.height,at,ct,Vn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,he+1,Mt,Vn.width,Vn.height,0,at,ct,Vn.data)}}else{St?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,at,ct,P[Et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,Mt,at,ct,P[Et]);for(let he=0;he<Bt.length;he++){let qe=Bt[he];St?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,he+1,0,0,at,ct,qe.image[Et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,he+1,Mt,at,ct,qe.image[Et])}}}M(E)&&E.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),ut.__version=$.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function rt(R,E,z,st,$,ut){let mt=r.convert(z.format,z.colorSpace),Y=r.convert(z.type),Z=b(z.internalFormat,mt,Y,z.normalized,z.colorSpace),gt=n.get(E),Dt=n.get(z);if(Dt.__renderTarget=E,!gt.__hasExternalTextures){let P=Math.max(1,E.width>>ut),J=Math.max(1,E.height>>ut);$===i.TEXTURE_3D||$===i.TEXTURE_2D_ARRAY?e.texImage3D($,ut,Z,P,J,E.depth,0,mt,Y,null):e.texImage2D($,ut,Z,P,J,0,mt,Y,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),lt(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,$,Dt.__webglTexture,0,ge(E)):($===i.TEXTURE_2D||$>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,st,$,Dt.__webglTexture,ut),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ct(R,E,z){if(i.bindRenderbuffer(i.RENDERBUFFER,R),E.depthBuffer){let st=E.depthTexture,$=st&&st.isDepthTexture?st.type:null,ut=v(E.stencilBuffer,$),mt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;lt(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ge(E),ut,E.width,E.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,ge(E),ut,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,ut,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,mt,i.RENDERBUFFER,R)}else{let st=E.textures;for(let $=0;$<st.length;$++){let ut=st[$],mt=r.convert(ut.format,ut.colorSpace),Y=r.convert(ut.type),Z=b(ut.internalFormat,mt,Y,ut.normalized,ut.colorSpace);lt(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ge(E),Z,E.width,E.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,ge(E),Z,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Z,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function yt(R,E,z){let st=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let $=n.get(E.depthTexture);$.__renderTarget=E;let ut=st?E.depthTexture.image[0]:E.depthTexture.image;(!$.__webglTexture||ut.width!==E.width||ut.height!==E.height)&&(ut.width=E.width,ut.height=E.height,E.depthTexture.needsUpdate=!0),st?xt(E.depthTexture,0):ht(E.depthTexture,0);let mt=$.__webglTexture,Y=ge(E),Z=st?i.TEXTURE_CUBE_MAP_POSITIVE_X+z:i.TEXTURE_2D,gt=E.depthTexture.format===hi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===ai)lt(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,gt,Z,mt,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,gt,Z,mt,0);else if(E.depthTexture.format===hi)lt(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,gt,Z,mt,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,gt,Z,mt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Yt(R){let E=n.get(R),z=R.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==R.depthTexture){let st=R.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),st){let $=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,st.removeEventListener("dispose",$)};st.addEventListener("dispose",$),E.__depthDisposeCallback=$}E.__boundDepthTexture=st}if(R.depthTexture&&!E.__autoAllocateDepthBuffer)if(z)for(let st=0;st<6;st++)yt(E.__webglFramebuffer[st],R,st);else R.texture.mipmaps.length>0?yt(E.__webglFramebuffer[0],R,0):yt(E.__webglFramebuffer,R,0);else if(z){E.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[st]),E.__webglDepthbuffer[st]===void 0)E.__webglDepthbuffer[st]=i.createRenderbuffer(),Ct(E.__webglDepthbuffer[st],R,!1);else{let $=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=E.__webglDepthbuffer[st];i.bindRenderbuffer(i.RENDERBUFFER,ut),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,ut)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),Ct(E.__webglDepthbuffer,R,!1);else{let $=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ut),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,ut)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function qt(R,E,z){let st=n.get(R);E!==void 0&&rt(st.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&Yt(R)}function Kt(R){let E=R.texture,z=n.get(R),st=n.get(E);R.addEventListener("dispose",O),C(R);let $=R.textures,ut=R.isWebGLCubeRenderTarget===!0,mt=$.length>1;if(mt||(st.__webglTexture===void 0&&(st.__webglTexture=i.createTexture()),st.__version=E.version,a.memory.textures++),ut){z.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(E.mipmaps.length>0){z.__webglFramebuffer[Y]=[];for(let Z=0;Z<E.mipmaps.length;Z++)z.__webglFramebuffer[Y][Z]=i.createFramebuffer()}else z.__webglFramebuffer[Y]=i.createFramebuffer()}else{if(E.mipmaps.length>0){z.__webglFramebuffer=[];for(let Y=0;Y<E.mipmaps.length;Y++)z.__webglFramebuffer[Y]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(mt)for(let Y=0,Z=$.length;Y<Z;Y++){let gt=n.get($[Y]);gt.__webglTexture===void 0&&(gt.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&lt(R)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let Y=0;Y<$.length;Y++){let Z=$[Y];z.__webglColorRenderbuffer[Y]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[Y]);let gt=r.convert(Z.format,Z.colorSpace),Dt=r.convert(Z.type),P=b(Z.internalFormat,gt,Dt,Z.normalized,Z.colorSpace,R.isXRRenderTarget===!0),J=ge(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,J,P,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Y,i.RENDERBUFFER,z.__webglColorRenderbuffer[Y])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),Ct(z.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ut){e.bindTexture(i.TEXTURE_CUBE_MAP,st.__webglTexture),re(i.TEXTURE_CUBE_MAP,E);for(let Y=0;Y<6;Y++)if(E.mipmaps.length>0)for(let Z=0;Z<E.mipmaps.length;Z++)rt(z.__webglFramebuffer[Y][Z],R,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Z);else rt(z.__webglFramebuffer[Y],R,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);M(E)?y(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(mt){for(let Y=0,Z=$.length;Y<Z;Y++){let gt=$[Y],Dt=n.get(gt),P=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(P=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(P,Dt.__webglTexture),re(P,gt),rt(z.__webglFramebuffer,R,gt,i.COLOR_ATTACHMENT0+Y,P,0),M(gt)&&y(P)}e.unbindTexture()}else{let Y=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Y=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Y,st.__webglTexture),re(Y,E),E.mipmaps.length>0)for(let Z=0;Z<E.mipmaps.length;Z++)rt(z.__webglFramebuffer[Z],R,E,i.COLOR_ATTACHMENT0,Y,Z);else rt(z.__webglFramebuffer,R,E,i.COLOR_ATTACHMENT0,Y,0);M(E)?y(Y):E.mipmaps.length>0&&i.texParameteri(Y,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&Yt(R)}function D(R){let E=R.textures;for(let z=0,st=E.length;z<st;z++){let $=E[z];if(M($)&&$.mipmapsAutoUpdate===!0){let ut=T(R),mt=n.get($).__webglTexture;e.bindTexture(ut,mt),y(ut),e.unbindTexture()}}}let Me=[];function Vt(R){if(R.samples>0){if(lt(R)===!1){let E=R.textures,z=R.width,st=R.height,$=i.COLOR_BUFFER_BIT,ut=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=n.get(R),Y=E.length>1;if(Y)for(let gt=0;gt<E.length;gt++)e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,mt.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,mt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,mt.__webglFramebuffer);for(let gt=0;gt<E.length;gt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&($|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&($|=i.STENCIL_BUFFER_BIT)),Y){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,mt.__webglColorRenderbuffer[gt]);let Dt=n.get(E[gt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Dt,0)}i.blitFramebuffer(0,0,z,st,0,0,z,st,$,i.NEAREST),c===!0&&(Me.length=0,Me.push(i.COLOR_ATTACHMENT0+gt),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Me.push(ut),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Me))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Y)for(let gt=0;gt<E.length;gt++){e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,mt.__webglColorRenderbuffer[gt]);let Dt=n.get(E[gt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,Dt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,mt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&c){let E=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function ge(R){return Math.min(s.maxSamples,R.samples)}function lt(R){let E=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function de(R){let E=a.render.frame;h.get(R)!==E&&(h.set(R,E),R.update())}function Ht(R,E){let z=R.colorSpace,st=R.format,$=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||z!==or&&z!==Mi&&(ye.getTransfer(z)===Ae?(st!==Nn||$!==bn)&&Qt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Zt("WebGLTextures: Unsupported texture color space:",z)),E}function Jt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=jt,this.resetTextureUnits=tt,this.getTextureUnits=pt,this.setTextureUnits=Rt,this.setTexture2D=ht,this.setTexture2DArray=It,this.setTexture3D=zt,this.setTextureCube=xt,this.rebindTextures=qt,this.setupRenderTarget=Kt,this.updateRenderTargetMipmap=D,this.updateMultisampleRenderTarget=Vt,this.setupDepthRenderbuffer=Yt,this.setupFrameBufferTexture=rt,this.useMultisampledRTT=lt,this.dispose=B}function lv(i,t){function e(n,s=Mi){let r,a=ye.getTransfer(s);if(n===bn)return i.UNSIGNED_BYTE;if(n===wo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===To)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Hc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Or)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Bc)return i.BYTE;if(n===zc)return i.SHORT;if(n===zs)return i.UNSIGNED_SHORT;if(n===Eo)return i.INT;if(n===Ln)return i.UNSIGNED_INT;if(n===Dn)return i.FLOAT;if(n===vn)return i.HALF_FLOAT;if(n===kc)return i.ALPHA;if(n===Br)return i.RGB;if(n===Nn)return i.RGBA;if(n===ai)return i.DEPTH_COMPONENT;if(n===hi)return i.DEPTH_STENCIL;if(n===Ao)return i.RED;if(n===Ro)return i.RED_INTEGER;if(n===zi)return i.RG;if(n===Co)return i.RG_INTEGER;if(n===Po)return i.RGBA_INTEGER;if(n===zr||n===Hr||n===kr||n===Gr)if(a===Ae)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===zr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===zr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Hr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===kr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Gr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Io||n===Lo||n===Do||n===No)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Io)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Lo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Do)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===No)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Uo||n===Fo||n===Oo||n===Bo||n===zo||n===Vr||n===Ho)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Uo||n===Fo)return a===Ae?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Oo)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Bo)return r.COMPRESSED_R11_EAC;if(n===zo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Vr)return r.COMPRESSED_RG11_EAC;if(n===Ho)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ko||n===Go||n===Vo||n===Wo||n===Xo||n===qo||n===Yo||n===Zo||n===Ko||n===Jo||n===$o||n===Qo||n===jo||n===tl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ko)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Go)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Vo)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Wo)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Xo)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===qo)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Yo)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Zo)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ko)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Jo)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===$o)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Qo)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===jo)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===tl)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===el||n===nl||n===il)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===el)return a===Ae?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===nl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===il)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===sl||n===rl||n===Wr||n===al)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===sl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===rl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Wr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===al)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===rs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var cv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,hv=`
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

}`,ph=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new xr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new we({vertexShader:cv,fragmentShader:hv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Nt(new Ke(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},mh=class extends oi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,p=null,x=typeof XRWebGLBinding<"u",m=new ph,g={},_=e.getContextAttributes(),M=null,y=null,T=[],b=[],v=new it,S=null,C=null,A=new hn;A.viewport=new Re;let L=new hn;L.viewport=new Re;let O=[A,L],I=new _o,F=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ht=T[K];return ht===void 0&&(ht=new Ps,T[K]=ht),ht.getTargetRaySpace()},this.getControllerGrip=function(K){let ht=T[K];return ht===void 0&&(ht=new Ps,T[K]=ht),ht.getGripSpace()},this.getHand=function(K){let ht=T[K];return ht===void 0&&(ht=new Ps,T[K]=ht),ht.getHandSpace()};function q(K){let ht=b.indexOf(K.inputSource);if(ht===-1)return;let It=T[ht];It!==void 0&&(It.update(K.inputSource,K.frame,l||a),It.dispatchEvent({type:K.type,data:K.inputSource}))}function H(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",Q);for(let K=0;K<T.length;K++){let ht=b[K];ht!==null&&(b[K]=null,T[K].disconnect(ht))}F=null,B=null,m.reset();for(let K in g)delete g[K];if(t.setRenderTarget(M),d=null,f=null,u=null,s=null,y=null,jt.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(v.width,v.height,!1),C!==null){let K=C.camera;K.fov=C.fov,K.zoom=C.zoom,K.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&Qt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&Qt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",H),s.addEventListener("inputsourceschange",Q),_.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let It=null,zt=null,xt=null;_.depth&&(xt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,It=_.stencil?hi:ai,zt=_.stencil?rs:Ln);let kt={colorFormat:e.RGBA8,depthFormat:xt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(kt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new pn(f.textureWidth,f.textureHeight,{format:Nn,type:bn,depthTexture:new $n(f.textureWidth,f.textureHeight,zt,void 0,void 0,void 0,void 0,void 0,void 0,It),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let It={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,It),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new pn(d.framebufferWidth,d.framebufferHeight,{format:Nn,type:bn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),jt.setContext(s),jt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Q(K){for(let ht=0;ht<K.removed.length;ht++){let It=K.removed[ht],zt=b.indexOf(It);zt>=0&&(b[zt]=null,T[zt].disconnect(It))}for(let ht=0;ht<K.added.length;ht++){let It=K.added[ht],zt=b.indexOf(It);if(zt===-1){for(let kt=0;kt<T.length;kt++)if(kt>=b.length){b.push(It),zt=kt;break}else if(b[kt]===null){b[kt]=It,zt=kt;break}if(zt===-1)break}let xt=T[zt];xt&&xt.connect(It)}}function W(K,ht){ht===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ht.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let ht=K.near,It=K.far;m.texture!==null&&(m.depthNear>0&&(ht=m.depthNear),m.depthFar>0&&(It=m.depthFar)),I.near=L.near=A.near=ht,I.far=L.far=A.far=It,(F!==I.near||B!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),F=I.near,B=I.far),I.layers.mask=K.layers.mask|6,A.layers.mask=I.layers.mask&-5,L.layers.mask=I.layers.mask&-3;let zt=K.parent,xt=I.cameras;W(I,zt);for(let kt=0;kt<xt.length;kt++)W(xt[kt],zt);I.projectionMatrix.copy(A.projectionMatrix),I.projectionMatrixInverse.copy(A.projectionMatrixInverse),C===null&&K.isPerspectiveCamera&&(C={camera:K,fov:K.fov,zoom:K.zoom}),tt(K,I,zt)};function tt(K,ht,It){It===null?K.matrix.copy(ht.matrixWorld):(K.matrix.copy(It.matrixWorld),K.matrix.invert(),K.matrix.multiply(ht.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(ht.projectionMatrix),K.projectionMatrixInverse.copy(ht.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Za*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(K){c=K,f!==null&&(f.fixedFoveation=K),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function(K){return g[K]};let pt=null;function Rt(K,ht){if(h=ht.getViewerPose(l||a),p=ht,h!==null){let It=h.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let zt=!1;It.length!==I.cameras.length&&(I.cameras.length=0,zt=!0);for(let Gt=0;Gt<It.length;Gt++){let re=It[Gt],ce=null;if(d!==null)ce=d.getViewport(re);else{let ft=u.getViewSubImage(f,re);ce=ft.viewport,Gt===0&&(t.setRenderTargetTextures(y,ft.colorTexture,ft.depthStencilTexture),t.setRenderTarget(y))}let j=O[Gt];j===void 0&&(j=new hn,j.layers.enable(Gt),j.viewport=new Re,O[Gt]=j),j.matrix.fromArray(re.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(re.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(ce.x,ce.y,ce.width,ce.height),Gt===0&&(I.matrix.copy(j.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),zt===!0&&I.cameras.push(j)}let xt=s.enabledFeatures;if(xt&&xt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let Gt=u.getDepthInformation(It[0]);Gt&&Gt.isValid&&Gt.texture&&m.init(Gt,s.renderState)}if(xt&&xt.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let Gt=0;Gt<It.length;Gt++){let re=It[Gt].camera;if(re){let ce=g[re];ce||(ce=new xr,g[re]=ce);let j=u.getCameraImage(re);ce.sourceTexture=j}}}}for(let It=0;It<T.length;It++){let zt=b[It],xt=T[It];zt!==null&&xt!==void 0&&xt.update(zt,ht,l||a)}pt&&pt(K,ht),ht.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ht}),p=null}let jt=new Nf;jt.setAnimationLoop(Rt),this.setAnimationLoop=function(K){pt=K},this.dispose=function(){}}},uv=new oe,Wf=new ee;Wf.set(-1,0,0,0,1,0,0,0,1);function fv(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Jc(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,_,M,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,y)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?c(m,g,_,M):g.isSpriteMaterial?l(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===je&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===je&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let _=t.get(g),M=_.envMap,y=_.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(uv.makeRotationFromEuler(y)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Wf),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function c(m,g,_,M){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*_,m.scale.value=M*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function l(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,_){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===je&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let _=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function dv(i,t,e,n){let s={},r={};function a(_,M){let y=M.program;n.uniformBlockBinding(_,y,s[_.id])}function o(_,M){let y=s[_.id];y===void 0&&(p(_),y=c(_),s[_.id]=y,_.addEventListener("dispose",m));let T=M.program;n.updateUBOMapping(_,T);let b=t.render.frame;r[_.id]!==b&&(l(_),r[_.id]=b)}function c(_){let M=i.createBuffer(),y=_.__size,T=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,y,T),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function l(_){let M=s[_.id],y=_.uniforms,T=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let b=0,v=y.length;b<v;b++){let S=y[b];if(Array.isArray(S))for(let C=0,A=S.length;C<A;C++)h(S[C],b,C,T);else h(S,b,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,M,y,T){if(f(_,M,y,T)===!0){let b=_.__offset,v=_.value;if(Array.isArray(v)){let S=0;for(let C=0;C<v.length;C++){let A=v[C],L=x(A,!0);u(A,_.__data,S),S+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else u(v,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,_.__data)}}function u(_,M,y){typeof _=="number"||typeof _=="boolean"?M[y]=_:_.isMatrix3?(M[y]=_.elements[0],M[y+1]=_.elements[1],M[y+2]=_.elements[2],M[y+3]=0,M[y+4]=_.elements[3],M[y+5]=_.elements[4],M[y+6]=_.elements[5],M[y+7]=0,M[y+8]=_.elements[6],M[y+9]=_.elements[7],M[y+10]=_.elements[8],M[y+11]=0):ArrayBuffer.isView(_)?M.set(_.subarray(0,M.length-y),y):_.toArray(M,y)}function f(_,M,y,T){let b=_.value,v=M+"_"+y;if(Array.isArray(b)){T[v]===void 0&&(T[v]=[]);let S=T[v],C=!1;for(let A=0;A<b.length;A++)d(b[A],S,A)===!0&&(C=!0);return C}return d(b,T,v)}function d(_,M,y){if(M[y]===void 0)return typeof _=="number"||typeof _=="boolean"?M[y]=_:ArrayBuffer.isView(_)?M[y]=_.slice():M[y]=_.clone(),!0;{let T=M[y];if(typeof _=="number"||typeof _=="boolean"){if(T!==_)return M[y]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(T.equals(_)===!1)return T.copy(_),!0}}return!1}function p(_){let M=_.uniforms,y=0,T=16;for(let v=0,S=M.length;v<S;v++){let C=Array.isArray(M[v])?M[v]:[M[v]];for(let A=0,L=C.length;A<L;A++){let O=C[A],I=Array.isArray(O.value)?O.value:[O.value],F=Array.isArray(M[v])||Array.isArray(O.value),B=y;for(let H=0,Q=I.length;H<Q;H++){let W=I[H],tt=x(W,F),pt=y%T,Rt=pt%tt.boundary,jt=pt+Rt;y+=Rt,jt!==0&&T-jt<tt.storage&&(y+=T-jt),H===0&&(B=y),y+=tt.storage}let q=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new q((y-B)/Float32Array.BYTES_PER_ELEMENT),O.__offset=B}}let b=y%T;return b>0&&(y+=T-b),_.__size=y,_.__cache={},this}function x(_,M){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=16,y.storage=48):_.isMatrix4?(y.boundary=16,y.storage=64):_.isTexture?Qt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(y.boundary=16,y.storage=_.byteLength):Qt("WebGLRenderer: Unsupported uniform value type.",_),M===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(_){let M=_.target;M.removeEventListener("dispose",m),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function g(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:g}}var pv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ui=null;function mv(){return ui===null&&(ui=new $i(pv,16,16,zi,vn),ui.name="DFG_LUT",ui.minFilter=We,ui.magFilter=We,ui.wrapS=ri,ui.wrapT=ri,ui.generateMipmaps=!1,ui.needsUpdate=!0),ui}var dl=class{constructor(t={}){let{canvas:e=tf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=bn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let x=d,m=new Set([Po,Co,Ro]),g=new Set([bn,Ln,zs,rs,wo,To]),_=new Uint32Array(4),M=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,b=null,v=[],S=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=In,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,L=!1,O=null,I=null,F=null,B=null;this._outputColorSpace=rn;let q=0,H=0,Q=null,W=-1,tt=null,pt=new Re,Rt=new Re,jt=null,K=new se(0),ht=0,It=e.width,zt=e.height,xt=1,kt=null,Ce=null,Gt=new Re(0,0,It,zt),re=new Re(0,0,It,zt),ce=!1,j=new Pi,ft=new Qa,k=!1,et=!1,rt=new oe,Ct=new N,yt=new Re,Yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},qt=!1;function Kt(){return Q===null?xt:1}let D=n;function Me(w,U){return e.getContext(w,U)}let Vt,ge,lt,de,Ht,Jt,R,E,z,st,$,ut,mt,Y,Z,gt,Dt,P,J,at,ct,Mt,St;try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",le,!1),e.addEventListener("webglcontextrestored",Bt,!1),e.addEventListener("webglcontextcreationerror",Et,!1),D===null){let U="webgl2";if(D=Me(U,w),D===null)throw Me(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$t()}catch(w){throw e.removeEventListener("webglcontextlost",le,!1),e.removeEventListener("webglcontextrestored",Bt,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),Zt("WebGLRenderer: "+w.message),w}function $t(){Vt=new Tg(D),Vt.init(),ct=new lv(D,Vt),ge=new mg(D,Vt,t,ct),lt=new av(D,Vt),ge.reversedDepthBuffer&&f&&lt.buffers.depth.setReversed(!0),I=D.createFramebuffer(),F=D.createFramebuffer(),B=D.createFramebuffer(),de=new Cg(D),Ht=new qx,Jt=new ov(D,Vt,lt,Ht,ge,ct,de),R=new wg(A),E=new Rp(D),Mt=new dg(D,E),z=new Ag(D,E,de,Mt),st=new Ig(D,z,E,Mt,de),P=new Pg(D,ge,Jt),Z=new gg(Ht),$=new Xx(A,R,Vt,ge,Mt,Z),ut=new fv(A,Ht),mt=new Zx,Y=new tv(Vt),Dt=new fg(A,R,lt,st,p,c),gt=new rv(A,st,ge),St=new dv(D,de,ge,lt),J=new pg(D,Vt,de),at=new Rg(D,Vt,de),de.programs=$.programs,A.capabilities=ge,A.extensions=Vt,A.properties=Ht,A.renderLists=mt,A.shadowMap=gt,A.state=lt,A.info=de}x!==bn&&(C=new Dg(x,e.width,e.height,o,s,r));let ot=new mh(A,D);this.xr=ot,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let w=Vt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Vt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return xt},this.setPixelRatio=function(w){w===void 0||w===xt||(xt=w,this.setSize(It,zt,!1))},this.getSize=function(w){return w.set(It,zt)},this.setSize=function(w,U,X=!0){if(ot.isPresenting){Qt("WebGLRenderer: Can't change size while VR device is presenting.");return}It=w,zt=U,e.width=Math.floor(w*xt),e.height=Math.floor(U*xt),X===!0&&(e.style.width=w+"px",e.style.height=U+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,w,U)},this.getDrawingBufferSize=function(w){return w.set(It*xt,zt*xt).floor()},this.setDrawingBufferSize=function(w,U,X){It=w,zt=U,xt=X,e.width=Math.floor(w*X),e.height=Math.floor(U*X),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,w,U)},this.setEffects=function(w){if(x===bn){Zt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let U=0;U<w.length;U++)if(w[U].isOutputPass===!0){Qt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(pt)},this.getViewport=function(w){return w.copy(Gt)},this.setViewport=function(w,U,X,G){w.isVector4?Gt.set(w.x,w.y,w.z,w.w):Gt.set(w,U,X,G),lt.viewport(pt.copy(Gt).multiplyScalar(Kt()).round())},this.getScissor=function(w){return w.copy(re)},this.setScissor=function(w,U,X,G){w.isVector4?re.set(w.x,w.y,w.z,w.w):re.set(w,U,X,G),lt.scissor(Rt.copy(re).multiplyScalar(Kt()).round())},this.getScissorTest=function(){return ce},this.setScissorTest=function(w){lt.setScissorTest(ce=w)},this.setOpaqueSort=function(w){kt=w},this.setTransparentSort=function(w){Ce=w},this.getClearColor=function(w){return w.copy(Dt.getClearColor())},this.setClearColor=function(){Dt.setClearColor(...arguments)},this.getClearAlpha=function(){return Dt.getClearAlpha()},this.setClearAlpha=function(){Dt.setClearAlpha(...arguments)},this.clear=function(w=!0,U=!0,X=!0){let G=0;if(w){let V=!1;if(Q!==null){let vt=Q.texture.format;V=m.has(vt)}if(V){let vt=Q.texture.type,Ut=g.has(vt),_t=Dt.getClearColor(),At=Dt.getClearAlpha(),Wt=_t.r,te=_t.g,_e=_t.b;Ut?(_[0]=Wt,_[1]=te,_[2]=_e,_[3]=At,D.clearBufferuiv(D.COLOR,0,_)):(M[0]=Wt,M[1]=te,M[2]=_e,M[3]=At,D.clearBufferiv(D.COLOR,0,M))}else G|=D.COLOR_BUFFER_BIT}U&&(G|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(G|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&D.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),O=w},this.dispose=function(){e.removeEventListener("webglcontextlost",le,!1),e.removeEventListener("webglcontextrestored",Bt,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),C!==null&&C.dispose(),Dt.dispose(),mt.dispose(),Y.dispose(),Jt.dispose(),Ht.dispose(),R.dispose(),st.dispose(),z.dispose(),Mt.dispose(),St.dispose(),$.dispose(),ot.dispose(),ot.removeEventListener("sessionstart",Ch),ot.removeEventListener("sessionend",Ph),ki.stop()};function le(w){w.preventDefault(),Yc("WebGLRenderer: Context Lost."),L=!0}function Bt(){Yc("WebGLRenderer: Context Restored."),L=!1;let w=de.autoReset,U=gt.enabled,X=gt.autoUpdate,G=gt.needsUpdate,V=gt.type;$t(),de.autoReset=w,gt.enabled=U,gt.autoUpdate=X,gt.needsUpdate=G,gt.type=V}function Et(w){Zt("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function he(w){let U=w.target;U.removeEventListener("dispose",he),qe(U)}function qe(w){Vn(w),Ht.remove(w)}function Vn(w){let U=Ht.get(w).programs;U!==void 0&&(U.forEach(function(X){$.releaseProgram(X)}),(w.isShaderMaterial||w.isNodeMaterial)&&$.releaseShaderCache(w))}this.renderBufferDirect=function(w,U,X,G,V,vt){U===null&&(U=Yt);let Ut=V.isMesh&&V.matrixWorld.determinantAffine()<0,_t=fd(w,U,X,G,V);lt.setMaterial(G,Ut);let At=X.index,Wt=1;if(G.wireframe===!0){if(At=z.getWireframeAttribute(X),At===void 0)return;Wt=2}let te=X.drawRange,_e=X.attributes.position,Ot=te.start*Wt,pe=(te.start+te.count)*Wt;vt!==null&&(Ot=Math.max(Ot,vt.start*Wt),pe=Math.min(pe,(vt.start+vt.count)*Wt)),At!==null?(Ot=Math.max(Ot,0),pe=Math.min(pe,At.count)):_e!=null&&(Ot=Math.max(Ot,0),pe=Math.min(pe,_e.count));let Ve=pe-Ot;if(Ve<0||Ve===1/0)return;Mt.setup(V,G,_t,X,At);let Le,Pe=J;if(At!==null&&(Le=E.get(At),Pe=at,Pe.setIndex(Le)),V.isMesh)G.wireframe===!0?(lt.setLineWidth(G.wireframeLinewidth*Kt()),Pe.setMode(D.LINES)):Pe.setMode(D.TRIANGLES);else if(V.isLine){let an=G.linewidth;an===void 0&&(an=1),lt.setLineWidth(an*Kt()),V.isLineSegments?Pe.setMode(D.LINES):V.isLineLoop?Pe.setMode(D.LINE_LOOP):Pe.setMode(D.LINE_STRIP)}else V.isPoints?Pe.setMode(D.POINTS):V.isSprite&&Pe.setMode(D.TRIANGLES);if(V.isBatchedMesh)if(Vt.get("WEBGL_multi_draw"))Pe.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let an=V._multiDrawStarts,Ft=V._multiDrawCounts,fn=V._multiDrawCount,Ee=At?E.get(At).bytesPerElement:1,Gi=Ht.get(G).currentProgram.getUniforms();for(let on=0;on<fn;on++)Gi.setValue(D,"_gl_DrawID",on),Pe.render(an[on]/Ee,Ft[on])}else if(V.isInstancedMesh)Pe.renderInstances(Ot,Ve,V.count);else if(X.isInstancedBufferGeometry){let an=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Ft=Math.min(X.instanceCount,an);Pe.renderInstances(Ot,Ve,Ft)}else Pe.render(Ot,Ve)};function Rh(w,U,X,G){O!==null&&w.isNodeMaterial&&O.setObject(G,w),k===!0&&Z.setState(w,X,!1),w.transparent===!0&&w.side===xe&&w.forceSinglePass===!1?(w.side=je,w.needsUpdate=!0,Js(w,U,G),w.side=Fi,w.needsUpdate=!0,Js(w,U,G),w.side=xe):Js(w,U,G)}this.compile=function(w,U,X=null){X===null&&(X=w),O!==null&&O.renderStart(w,U,X),b=Y.get(X),b.init(U),S.push(b),X.traverseVisible(function(V){V.isLight&&V.layers.test(U.layers)&&(b.pushLight(V),V.castShadow&&b.pushShadow(V))}),w!==X&&w.traverseVisible(function(V){V.isLight&&V.layers.test(U.layers)&&(b.pushLight(V),V.castShadow&&b.pushShadow(V))}),b.setupLights(),O!==null&&O.updateLights(b.state.lightsArray),et=this.localClippingEnabled,k=Z.init(this.clippingPlanes,et),k===!0&&Z.setGlobalState(this.clippingPlanes,U),O!==null&&gt.render(b.state.shadowsArray,X,U);let G=new Set;return w.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let vt=V.material;if(vt)if(Array.isArray(vt))for(let Ut=0;Ut<vt.length;Ut++){let _t=vt[Ut];Rh(_t,X,U,V),G.add(_t)}else Rh(vt,X,U,V),G.add(vt)}),b=S.pop(),O!==null&&O.renderEnd(),G},this.compileAsync=function(w,U,X=null){let G=this.compile(w,U,X);return new Promise(V=>{function vt(){if(G.forEach(function(Ut){let At=Ht.get(Ut).currentProgram;(At===void 0||At.isReady())&&G.delete(Ut)}),G.size===0){V(w);return}setTimeout(vt,10)}Vt.get("KHR_parallel_shader_compile")!==null?vt():setTimeout(vt,10)})};let Ol=null;function hd(w){Ol&&Ol(w)}function Ch(){ki.stop()}function Ph(){ki.start()}let ki=new Nf;ki.setAnimationLoop(hd),typeof self<"u"&&ki.setContext(self),this.setAnimationLoop=function(w){Ol=w,ot.setAnimationLoop(w),w===null?ki.stop():ki.start()},ot.addEventListener("sessionstart",Ch),ot.addEventListener("sessionend",Ph),this.render=function(w,U){if(U!==void 0&&U.isCamera!==!0){Zt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;O!==null&&O.renderStart(w,U);let X=ot.enabled===!0&&ot.isPresenting===!0,G=C!==null&&(Q===null||X)&&C.begin(A,Q);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(U),U=ot.getCamera()),w.isScene===!0&&w.onBeforeRender(A,w,U,Q),b=Y.get(w,S.length),b.init(U),b.state.textureUnits=Jt.getTextureUnits(),S.push(b),rt.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?ft.setFromArrayCamera(U):j.setFromProjectionMatrix(rt,On,U.reversedDepth),et=this.localClippingEnabled,k=Z.init(this.clippingPlanes,et),T=mt.get(w,v.length),T.init(),v.push(T),this.info.render.frame++,ot.enabled===!0&&ot.isPresenting===!0){let Ut=A.xr.getDepthSensingMesh();Ut!==null&&Bl(Ut,U,-1/0,A.sortObjects)}Bl(w,U,0,A.sortObjects),T.finish(),O!==null&&O.updateLights(b.state.lightsArray),A.sortObjects===!0&&T.sort(kt,Ce),qt=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,qt&&Dt.addToRenderList(T,w),this.info.autoReset===!0&&this.info.reset(),k===!0&&Z.beginShadows();let V=b.state.shadowsArray;if(gt.render(V,w,U),k===!0&&Z.endShadows(),(G&&C.hasRenderPass())===!1){let Ut=T.opaque,_t=T.transmissive;if(b.setupLights(),U.isArrayCamera){let At=U.cameras;if(_t.length>0)for(let Wt=0,te=At.length;Wt<te;Wt++){let _e=At[Wt];Lh(Ut,_t,w,_e)}qt&&Dt.render(w);for(let Wt=0,te=At.length;Wt<te;Wt++){let _e=At[Wt];Ih(T,w,_e,_e.viewport)}}else _t.length>0&&Lh(Ut,_t,w,U),qt&&Dt.render(w),Ih(T,w,U)}Q!==null&&H===0&&(Jt.updateMultisampleRenderTarget(Q),Jt.updateRenderTargetMipmap(Q)),G&&C.end(A),w.isScene===!0&&w.onAfterRender(A,w,U),Mt.resetDefaultState(),W=-1,tt=null,S.pop(),S.length>0?(b=S[S.length-1],Jt.setTextureUnits(b.state.textureUnits),k===!0&&Z.setGlobalState(A.clippingPlanes,b.state.camera)):b=null,v.pop(),v.length>0?T=v[v.length-1]:T=null,O!==null&&O.renderEnd()};function Bl(w,U,X,G){if(w.visible===!1)return;if(w.layers.test(U.layers)){if(w.isGroup)X=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(U);else if(w.isLight)b.pushLight(w),w.castShadow&&b.pushShadow(w);else if(w.isSprite){let Ut=U.isArrayCamera?ft:j;if(!w.frustumCulled||w.intersectsFrustum(Ut)){G&&yt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(rt);let _t=st.update(w),At=w.material;At.visible&&T.push(w,_t,At,X,yt.z,null,U)}}else if(w.isMesh||w.isLine||w.isPoints){let Ut=U.isArrayCamera?ft:j;if(!w.frustumCulled||w.intersectsFrustum(Ut)){let _t=st.update(w),At=w.material;if(G&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),yt.copy(w.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),yt.copy(_t.boundingSphere.center)),yt.applyMatrix4(w.matrixWorld).applyMatrix4(rt)),Array.isArray(At)){let Wt=_t.groups;for(let te=0,_e=Wt.length;te<_e;te++){let Ot=Wt[te],pe=At[Ot.materialIndex];pe&&pe.visible&&T.push(w,_t,pe,X,yt.z,Ot,U)}}else At.visible&&T.push(w,_t,At,X,yt.z,null,U)}}}let vt=w.children;for(let Ut=0,_t=vt.length;Ut<_t;Ut++)Bl(vt[Ut],U,X,G)}function Ih(w,U,X,G){let{opaque:V,transmissive:vt,transparent:Ut}=w;b.setupLightsView(X),k===!0&&Z.setGlobalState(A.clippingPlanes,X),G&&lt.viewport(pt.copy(G)),V.length>0&&ra(V,U,X),vt.length>0&&ra(vt,U,X),Ut.length>0&&ra(Ut,U,X),lt.buffers.depth.setTest(!0),lt.buffers.depth.setMask(!0),lt.buffers.color.setMask(!0),lt.setPolygonOffset(!1)}function Lh(w,U,X,G){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[G.id]===void 0){let Ot=Vt.has("EXT_color_buffer_half_float")||Vt.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[G.id]=new pn(1,1,{generateMipmaps:!0,type:Ot?vn:bn,minFilter:ti,samples:Math.max(4,ge.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ye.workingColorSpace})}let vt=b.state.transmissionRenderTarget[G.id],Ut=G.viewport||pt;vt.setSize(Ut.z*A.transmissionResolutionScale,Ut.w*A.transmissionResolutionScale);let _t=A.getRenderTarget(),At=A.getActiveCubeFace(),Wt=A.getActiveMipmapLevel();A.setRenderTarget(vt),A.getClearColor(K),ht=A.getClearAlpha(),ht<1&&A.setClearColor(16777215,.5),A.clear(),qt&&Dt.render(X);let te=A.toneMapping;A.toneMapping=In;let _e=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),b.setupLightsView(G),k===!0&&Z.setGlobalState(A.clippingPlanes,G),ra(w,X,G),Jt.updateMultisampleRenderTarget(vt),Jt.updateRenderTargetMipmap(vt),Vt.has("WEBGL_multisampled_render_to_texture")===!1){let Ot=!1;for(let pe=0,Ve=U.length;pe<Ve;pe++){let Le=U[pe],{object:Pe,geometry:an,material:Ft,group:fn}=Le;if(Ft.side===xe&&Pe.layers.test(G.layers)){let Ee=Ft.side;Ft.side=je,Ft.needsUpdate=!0,Dh(Pe,X,G,an,Ft,fn),Ft.side=Ee,Ft.needsUpdate=!0,Ot=!0}}Ot===!0&&(Jt.updateMultisampleRenderTarget(vt),Jt.updateRenderTargetMipmap(vt))}A.setRenderTarget(_t,At,Wt),A.setClearColor(K,ht),_e!==void 0&&(G.viewport=_e),A.toneMapping=te}function ra(w,U,X){let G=U.isScene===!0?U.overrideMaterial:null;for(let V=0,vt=w.length;V<vt;V++){let Ut=w[V],{object:_t,geometry:At,group:Wt}=Ut,te=Ut.material;te.allowOverride===!0&&G!==null&&(te=G),_t.layers.test(X.layers)&&Dh(_t,U,X,At,te,Wt)}}function Dh(w,U,X,G,V,vt){O!==null&&V.isNodeMaterial&&O.setObject(w,V),w.onBeforeRender(A,U,X,G,V,vt),w.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),V.onBeforeRender(A,U,X,G,w,vt),V.transparent===!0&&V.side===xe&&V.forceSinglePass===!1?(V.side=je,V.needsUpdate=!0,A.renderBufferDirect(X,U,G,V,w,vt),V.side=Fi,V.needsUpdate=!0,A.renderBufferDirect(X,U,G,V,w,vt),V.side=xe):A.renderBufferDirect(X,U,G,V,w,vt),w.onAfterRender(A,U,X,G,V,vt)}function Nh(w){let U=0;for(let X of w)X.texture!==null&&U++;return U}function Js(w,U,X){U.isScene!==!0&&(U=Yt);let G=Ht.get(w),V=b.state.lights,vt=b.state.shadowsArray,Ut=V.state.version,_t=$.getParameters(w,V.state,vt,U,X,b.state.lightProbeGridArray),At=$.getProgramCacheKey(_t),Wt=G.programs;G.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?U.environment:null,G.fog=U.fog;let te=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;G.envMap=R.get(w.envMap||G.environment,te),G.envMapRotation=G.environment!==null&&w.envMap===null?U.environmentRotation:w.envMapRotation,Wt===void 0&&(w.addEventListener("dispose",he),Wt=new Map,G.programs=Wt,G.programVariants=new Map);let _e=Wt.get(At);if(_e!==void 0){if(G.currentProgram===_e&&G.lightsStateVersion===Ut)return Fh(w,_t),_e}else _t.uniforms=$.getUniforms(w),O!==null&&w.isNodeMaterial&&O.build(w,X,_t),w.onBeforeCompile(_t,A),_e=$.acquireProgram(_t,At),Wt.set(At,_e),G.uniforms=_t.uniforms;let Ot=G.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ot.clippingPlanes=Z.uniform),Fh(w,_t),G.needsLights=pd(w),G.lightsStateVersion=Ut,G.needsLights&&(Ot.ambientLightColor.value=V.state.ambient,Ot.sunLights.value=V.state.sun,Ot.sunLightShadows.value=V.state.sunShadow,Ot.directionalLights.value=V.state.directional,Ot.directionalLightShadows.value=V.state.directionalShadow,Ot.spotLights.value=V.state.spot,Ot.spotLightShadows.value=V.state.spotShadow,Ot.rectAreaLights.value=V.state.rectArea,Ot.ltc_1.value=V.state.rectAreaLTC1,Ot.ltc_2.value=V.state.rectAreaLTC2,Ot.pointLights.value=V.state.point,Ot.pointLightShadows.value=V.state.pointShadow,Ot.hemisphereLights.value=V.state.hemi,Ot.sunShadowMatrix.value=V.state.sunShadowMatrix,Ot.sunShadowCascade.value=V.state.sunShadowCascade,Ot.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Ot.spotLightMatrix.value=V.state.spotLightMatrix,Ot.spotLightMap.value=V.state.spotLightMap,Ot.pointShadowMatrix.value=V.state.pointShadowMatrix),G.numLightProbeGrids=Nh(b.state.lightProbeGridArray),G.currentProgram=_e,G.uniformsList=null,_e}function ud(w,U,X,G,V){let vt=Ht.get(w),Ut=vt.currentProgram.id+","+G+","+V,_t=vt.programVariants.get(Ut);return _t===void 0?(_t=Js(w,U,X),vt.programVariants.set(Ut,_t)):(vt.currentProgram=_t,vt.uniformsList=null,vt.outputColorSpace=G,vt.toneMapping=V),_t}function Uh(w){if(w.uniformsList===null){let U=w.currentProgram.getUniforms();w.uniformsList=ks.seqWithValue(U.seq,w.uniforms)}return w.uniformsList}function Fh(w,U){let X=Ht.get(w);X.outputColorSpace=U.outputColorSpace,X.batching=U.batching,X.batchingColor=U.batchingColor,X.instancing=U.instancing,X.instancingColor=U.instancingColor,X.instancingMorph=U.instancingMorph,X.skinning=U.skinning,X.morphTargets=U.morphTargets,X.morphNormals=U.morphNormals,X.morphColors=U.morphColors,X.morphTargetsCount=U.morphTargetsCount,X.numClippingPlanes=U.numClippingPlanes,X.numIntersection=U.numClipIntersection,X.vertexAlphas=U.vertexAlphas,X.vertexTangents=U.vertexTangents,X.toneMapping=U.toneMapping}function fd(w,U,X,G,V){U.isScene!==!0&&(U=Yt),Jt.resetTextureUnits();let vt=U.fog,Ut=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?U.environment:null,_t=Q===null?A.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:ye.workingColorSpace,At=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Wt=R.get(G.envMap||Ut,At),te=G.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,_e=!!X.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Ot=!!X.morphAttributes.position,pe=!!X.morphAttributes.normal,Ve=!!X.morphAttributes.color,Le=In;G.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Le=A.toneMapping);let Pe=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,an=Pe!==void 0?Pe.length:0,Ft=Ht.get(G),fn=b.state.lights;if(k===!0&&(et===!0||w!==tt)){let Ue=w===tt&&G.id===W;Z.setState(G,w,Ue)}let Ee=!1,Gi=!1;G.version===Ft.__version?Ft.needsLights&&Ft.lightsStateVersion!==fn.state.version||V.isBatchedMesh&&Ft.batching===!1||!V.isBatchedMesh&&Ft.batching===!0||V.isBatchedMesh&&Ft.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Ft.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Ft.instancing===!1||!V.isInstancedMesh&&Ft.instancing===!0||V.isSkinnedMesh&&Ft.skinning===!1||!V.isSkinnedMesh&&Ft.skinning===!0||V.isInstancedMesh&&Ft.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Ft.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Ft.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Ft.instancingMorph===!1&&V.morphTexture!==null||Ft.envMap!==Wt||G.fog===!0&&Ft.fog!==vt||Ft.numClippingPlanes!==void 0&&(Ft.numClippingPlanes!==Z.numPlanes||Ft.numIntersection!==Z.numIntersection)||Ft.vertexAlphas!==te||Ft.vertexTangents!==_e||Ft.morphTargets!==Ot||Ft.morphNormals!==pe||Ft.morphColors!==Ve||Ft.morphTargetsCount!==an||Ft.numLightProbeGrids!==Nh(b.state.lightProbeGridArray)?Ee=!0:(Ft.outputColorSpace!==_t||Ft.toneMapping!==Le)&&(Gi=!0):(Ee=!0,Ft.__version=G.version);let on=Ft.currentProgram;(Ee===!0||Gi===!0)&&(on=Gi===!0?ud(G,U,V,_t,Le):Js(G,U,V),O&&G.isNodeMaterial&&O.onUpdateProgram(G,on,Ft));let aa=!1,Ei=!1,Vi=!1,be=on.getUniforms(),sn=Ft.uniforms;if(lt.useProgram(on.program)&&(aa=!0,Ei=!0,Vi=!0),G.id!==W&&(W=G.id,Ei=!0),aa||tt!==w){lt.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),be.setValue(D,"projectionMatrix",w.projectionMatrix),be.setValue(D,"viewMatrix",w.matrixWorldInverse);let $e=be.map.cameraPosition;$e!==void 0&&$e.setValue(D,Ct.setFromMatrixPosition(w.matrixWorld)),ge.logarithmicDepthBuffer&&be.setValue(D,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&be.setValue(D,"isOrthographic",w.isOrthographicCamera===!0),tt!==w&&(tt=w,Ei=!0,Vi=!0)}if(Ft.needsLights&&(fn.state.sunShadowMap.length>0&&be.setValue(D,"sunShadowMap",fn.state.sunShadowMap,Jt),fn.state.directionalShadowMap.length>0&&be.setValue(D,"directionalShadowMap",fn.state.directionalShadowMap,Jt),fn.state.spotShadowMap.length>0&&be.setValue(D,"spotShadowMap",fn.state.spotShadowMap,Jt),fn.state.pointShadowMap.length>0&&be.setValue(D,"pointShadowMap",fn.state.pointShadowMap,Jt)),V.isSkinnedMesh){be.setOptional(D,V,"bindMatrix"),be.setOptional(D,V,"bindMatrixInverse");let Ue=V.skeleton;Ue&&(Ue.boneTexture===null&&Ue.computeBoneTexture(),be.setValue(D,"boneTexture",Ue.boneTexture,Jt))}V.isBatchedMesh&&(be.setOptional(D,V,"batchingTexture"),be.setValue(D,"batchingTexture",V._matricesTexture,Jt),be.setOptional(D,V,"batchingIdTexture"),be.setValue(D,"batchingIdTexture",V._indirectTexture,Jt),be.setOptional(D,V,"batchingColorTexture"),V._colorsTexture!==null&&be.setValue(D,"batchingColorTexture",V._colorsTexture,Jt));let Wn=X.morphAttributes;if((Wn.position!==void 0||Wn.normal!==void 0||Wn.color!==void 0)&&P.update(V,X,on),(Ei||Ft.receiveShadow!==V.receiveShadow)&&(Ft.receiveShadow=V.receiveShadow,be.setValue(D,"receiveShadow",V.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&U.environment!==null&&(sn.envMapIntensity.value=U.environmentIntensity),sn.dfgLUT!==void 0&&(sn.dfgLUT.value=mv()),Ei){if(be.setValue(D,"toneMappingExposure",A.toneMappingExposure),Ft.needsLights&&dd(sn,Vi),vt&&G.fog===!0&&ut.refreshFogUniforms(sn,vt),ut.refreshMaterialUniforms(sn,G,xt,zt,b.state.transmissionRenderTarget[w.id]),Ft.needsLights&&Ft.numLightProbeGrids>0){let Ue=y,$e=0;for(let ni of b.state.lightProbeGridArray)ni.texture!==null&&(Ue.textures[$e]=ni.texture,Ue.min[$e]=ni.boundingBox.min,Ue.max[$e]=ni.boundingBox.max,Ue.resolution[$e]=ni.resolution,Ue.intensity[$e]=ni.intensity,$e++);for(let ni in Ue)Ue[ni].length=$e;sn.probesSH.value=Ue.textures,sn.probesMin.value=Ue.min,sn.probesMax.value=Ue.max,sn.probesResolution.value=Ue.resolution,sn.probesIntensity.value=Ue.intensity}ks.upload(D,Uh(Ft),sn,Jt)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(ks.upload(D,Uh(Ft),sn,Jt),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&be.setValue(D,"center",V.center),be.setValue(D,"modelViewMatrix",V.modelViewMatrix),be.setValue(D,"normalMatrix",V.normalMatrix),be.setValue(D,"modelMatrix",V.matrixWorld),G.uniformsGroups!==void 0){let Ue=G.uniformsGroups;for(let $e=0,ni=Ue.length;$e<ni;$e++){let Bh=Ue[$e];St.update(Bh,on),St.bind(Bh,on)}}return on}function dd(w,U){w.ambientLightColor.needsUpdate=U,w.sunLights.needsUpdate=U,w.sunLightShadows.needsUpdate=U,w.directionalLights.needsUpdate=U,w.directionalLightShadows.needsUpdate=U,w.pointLights.needsUpdate=U,w.pointLightShadows.needsUpdate=U,w.spotLights.needsUpdate=U,w.spotLightShadows.needsUpdate=U,w.rectAreaLights.needsUpdate=U,w.hemisphereLights.needsUpdate=U}function pd(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(w,U,X){let G=Ht.get(w);G.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Ht.get(w.texture).__webglTexture=U,Ht.get(w.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:X,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,U){let X=Ht.get(w);X.__webglFramebuffer=U,X.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(w,U=0,X=0){Q=w,q=U,H=X;let G=null,V=!1,vt=!1;if(w){let _t=Ht.get(w);if(_t.__useDefaultFramebuffer!==void 0){lt.bindFramebuffer(D.FRAMEBUFFER,_t.__webglFramebuffer),pt.copy(w.viewport),Rt.copy(w.scissor),jt=w.scissorTest,lt.viewport(pt),lt.scissor(Rt),lt.setScissorTest(jt),W=-1;return}else if(_t.__webglFramebuffer===void 0)Jt.setupRenderTarget(w);else if(_t.__hasExternalTextures)Jt.rebindTextures(w,Ht.get(w.texture).__webglTexture,Ht.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let te=w.depthTexture;if(_t.__boundDepthTexture!==te){if(te!==null&&Ht.has(te)&&(w.width!==te.image.width||w.height!==te.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Jt.setupDepthRenderbuffer(w)}}let At=w.texture;(At.isData3DTexture||At.isDataArrayTexture||At.isCompressedArrayTexture)&&(vt=!0);let Wt=Ht.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Wt[U])?G=Wt[U][X]:G=Wt[U],V=!0):w.samples>0&&Jt.useMultisampledRTT(w)===!1?G=Ht.get(w).__webglMultisampledFramebuffer:Array.isArray(Wt)?G=Wt[X]:G=Wt,pt.copy(w.viewport),Rt.copy(w.scissor),jt=w.scissorTest}else pt.copy(Gt).multiplyScalar(xt).round(),Rt.copy(re).multiplyScalar(xt).round(),jt=ce;if(X!==0&&(G=I),lt.bindFramebuffer(D.FRAMEBUFFER,G)&&lt.drawBuffers(w,G),lt.viewport(pt),lt.scissor(Rt),lt.setScissorTest(jt),V){let _t=Ht.get(w.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+U,_t.__webglTexture,X)}else if(vt){let _t=U;for(let At=0;At<w.textures.length;At++){let Wt=Ht.get(w.textures[At]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+At,Wt.__webglTexture,X,_t)}}else if(w!==null&&X!==0){let _t=Ht.get(w.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,_t.__webglTexture,X)}W=-1};function Oh(w){let U=Ht.get(w);return(U.__readFormat!==w.format||U.__readType!==w.type)&&(U.__readFormat=w.format,U.__readType=w.type,U.__formatReadable=ge.textureFormatReadable(w.format),U.__typeReadable=ge.textureTypeReadable(w.type)),U}this.readRenderTargetPixels=function(w,U,X,G,V,vt,Ut,_t=0){if(!(w&&w.isWebGLRenderTarget)){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=Ht.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ut!==void 0&&(At=At[Ut]),Array.isArray(At)&&(At=At[0]),At){let Wt=lt.getBoundFramebuffer(D.READ_FRAMEBUFFER);lt.bindFramebuffer(D.READ_FRAMEBUFFER,At);try{let te=w.textures[_t],_e=te.format,Ot=te.type;w.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+_t);let pe=Oh(te);if(pe.__formatReadable===!1){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(pe.__typeReadable===!1){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=w.width-G&&X>=0&&X<=w.height-V&&D.readPixels(U,X,G,V,ct.convert(_e),ct.convert(Ot),vt)}finally{lt.bindFramebuffer(D.READ_FRAMEBUFFER,Wt)}}},this.readRenderTargetPixelsAsync=async function(w,U,X,G,V,vt,Ut,_t=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=Ht.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ut!==void 0&&(At=At[Ut]),Array.isArray(At)&&(At=At[0]),At)if(U>=0&&U<=w.width-G&&X>=0&&X<=w.height-V){let Wt=lt.getBoundFramebuffer(D.READ_FRAMEBUFFER);lt.bindFramebuffer(D.READ_FRAMEBUFFER,At);let te=w.textures[_t],_e=te.format,Ot=te.type;w.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+_t);let pe=Oh(te);if(pe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(pe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ve=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Ve),D.bufferData(D.PIXEL_PACK_BUFFER,vt.byteLength,D.STREAM_READ),D.readPixels(U,X,G,V,ct.convert(_e),ct.convert(Ot),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),lt.bindFramebuffer(D.READ_FRAMEBUFFER,Wt);let Le=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await nf(D,Le,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Ve),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,vt),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(Ve),D.deleteSync(Le),vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,U=null,X=0){let G=Math.pow(2,-X),V=Math.floor(w.image.width*G),vt=Math.floor(w.image.height*G),Ut=U!==null?U.x:0,_t=U!==null?U.y:0;Jt.setTexture2D(w,0),lt.activeTexture(D.TEXTURE0),D.copyTexSubImage2D(D.TEXTURE_2D,X,0,0,Ut,_t,V,vt),lt.unbindTexture()},this.copyTextureToTexture=function(w,U,X=null,G=null,V=0,vt=0){let Ut,_t,At,Wt,te,_e,Ot,pe,Ve,Le=w.isCompressedTexture?w.mipmaps[vt]:w.image;if(X!==null)Ut=X.max.x-X.min.x,_t=X.max.y-X.min.y,At=X.isBox3?X.max.z-X.min.z:1,Wt=X.min.x,te=X.min.y,_e=X.isBox3?X.min.z:0;else{let be=Math.pow(2,-V);Ut=Math.floor(w.width*be),_t=Math.floor(w.height*be),w.isDataArrayTexture?At=Le.depth:w.isData3DTexture?At=Math.floor(Le.depth*be):At=1,Wt=0,te=0,_e=0}G!==null?(Ot=G.x,pe=G.y,Ve=G.z):(Ot=0,pe=0,Ve=0);let Pe=ct.convert(U.format),an=ct.convert(U.type),Ft;U.isData3DTexture?(Jt.setTexture3D(U,0),Ft=D.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Jt.setTexture2DArray(U,0),Ft=D.TEXTURE_2D_ARRAY):(Jt.setTexture2D(U,0),Ft=D.TEXTURE_2D),lt.activeTexture(D.TEXTURE0),lt.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,U.flipY),lt.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),lt.pixelStorei(D.UNPACK_ALIGNMENT,U.unpackAlignment);let fn=lt.getParameter(D.UNPACK_ROW_LENGTH),Ee=lt.getParameter(D.UNPACK_IMAGE_HEIGHT),Gi=lt.getParameter(D.UNPACK_SKIP_PIXELS),on=lt.getParameter(D.UNPACK_SKIP_ROWS),aa=lt.getParameter(D.UNPACK_SKIP_IMAGES);lt.pixelStorei(D.UNPACK_ROW_LENGTH,Le.width),lt.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Le.height),lt.pixelStorei(D.UNPACK_SKIP_PIXELS,Wt),lt.pixelStorei(D.UNPACK_SKIP_ROWS,te),lt.pixelStorei(D.UNPACK_SKIP_IMAGES,_e);let Ei=w.isDataArrayTexture||w.isData3DTexture,Vi=U.isDataArrayTexture||U.isData3DTexture;if(w.isDepthTexture){let be=Ht.get(w),sn=Ht.get(U),Wn=Ht.get(be.__renderTarget),Ue=Ht.get(sn.__renderTarget);lt.bindFramebuffer(D.READ_FRAMEBUFFER,Wn.__webglFramebuffer),lt.bindFramebuffer(D.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let $e=0;$e<At;$e++)Ei&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ht.get(w).__webglTexture,V,_e+$e),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ht.get(U).__webglTexture,vt,Ve+$e)),D.blitFramebuffer(Wt,te,Wt+Ut,te+_t,Ot,pe,Ot+Ut,pe+_t,D.DEPTH_BUFFER_BIT,D.NEAREST);lt.bindFramebuffer(D.READ_FRAMEBUFFER,null),lt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(V!==0||w.isRenderTargetTexture||Ht.has(w)){let be=Ht.get(w),sn=Ht.get(U);lt.bindFramebuffer(D.READ_FRAMEBUFFER,F),lt.bindFramebuffer(D.DRAW_FRAMEBUFFER,B);for(let Wn=0;Wn<At;Wn++)Ei?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,be.__webglTexture,V,_e+Wn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,be.__webglTexture,V),Vi?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,sn.__webglTexture,vt,Ve+Wn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,sn.__webglTexture,vt),V!==0?D.blitFramebuffer(Wt,te,Wt+Ut,te+_t,Ot,pe,Ot+Ut,pe+_t,D.COLOR_BUFFER_BIT,D.NEAREST):Vi?D.copyTexSubImage3D(Ft,vt,Ot,pe,Ve+Wn,Wt,te,Ut,_t):D.copyTexSubImage2D(Ft,vt,Ot,pe,Wt,te,Ut,_t);lt.bindFramebuffer(D.READ_FRAMEBUFFER,null),lt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Vi?w.isDataTexture||w.isData3DTexture?D.texSubImage3D(Ft,vt,Ot,pe,Ve,Ut,_t,At,Pe,an,Le.data):U.isCompressedArrayTexture?D.compressedTexSubImage3D(Ft,vt,Ot,pe,Ve,Le.width,Le.height,At,Pe,Le.data):D.texSubImage3D(Ft,vt,Ot,pe,Ve,Ut,_t,At,Pe,an,Le):w.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,vt,Ot,pe,Ut,_t,Pe,an,Le.data):w.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,vt,Ot,pe,Le.width,Le.height,Pe,Le.data):D.texSubImage2D(D.TEXTURE_2D,vt,Ot,pe,Ut,_t,Pe,an,Le);lt.pixelStorei(D.UNPACK_ROW_LENGTH,fn),lt.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Ee),lt.pixelStorei(D.UNPACK_SKIP_PIXELS,Gi),lt.pixelStorei(D.UNPACK_SKIP_ROWS,on),lt.pixelStorei(D.UNPACK_SKIP_IMAGES,aa),vt===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&D.generateMipmap(Ft),lt.unbindTexture()},this.initRenderTarget=function(w){Ht.get(w).__webglFramebuffer===void 0&&Jt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Jt.setTextureCube(w,0):w.isData3DTexture?Jt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Jt.setTexture2DArray(w,0):Jt.setTexture2D(w,0),lt.unbindTexture()},this.resetState=function(){q=0,H=0,Q=null,lt.reset(),Mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return On}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ye._getDrawingBufferColorSpace(t),e.unpackColorSpace=ye._getUnpackColorSpace()}};var ve=(i,t,e)=>Math.max(t,Math.min(e,i)),ae=(i,t,e)=>i+(t-i)*e,gl=(i,t,e)=>{let n=ve((e-i)/(t-i),0,1);return n*n*(3-2*n)},Pt=Math.PI*2;function Ne(i){let t=i>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var Yr=i=>{let t=2166136261;for(let e of String(i))t^=e.codePointAt(0),t=Math.imul(t,16777619);return t>>>0},Je=(i,t,e,n)=>ae(i,t,1-Math.exp(-e*n)),dt=(i,t,e)=>new N(i,t,e),wt=i=>new se(i),bt={uTime:{value:0},uWind:{value:.3},uGust:{value:new it},uTouch:{value:new N(0,-99,0)},uTouchF:{value:0},uSnow:{value:1},uPat:{value:1},uPatS:{value:1},uBeat:{value:0},uBeatN:{value:0},uLights:{value:1},uParty:{value:0},uKeyDir:{value:dt(.5,.7,.6).normalize()},uKeyCol:{value:wt("#ffe0b8")},uRimDir:{value:dt(-.6,.4,-.7).normalize()},uRimCol:{value:wt("#86a8ff")},uSkyCol:{value:wt("#5a78c8")},uGndCol:{value:wt("#2a3764")},uFogCol:{value:wt("#33487f")},uFogD:{value:.03},uGlow:{value:wt("#ffb45c")},uGlowK:{value:1},uNoise:{value:null},uPx:{value:1},uDust:{value:0}},nn=`
uniform float uTime, uWind, uTouchF, uPat, uPatS, uBeat, uBeatN, uLights, uParty, uFogD;
uniform vec2 uGust; uniform vec3 uTouch, uFogCol;
float sst(float a, float b, float x){ float t = clamp((x - a) / (b - a), 0., 1.); return t * t * (3. - 2. * t); }
vec3 qrot(vec4 q, vec3 v){ return v + 2.0 * cross(q.xyz, cross(q.xyz, v) + q.w * v); }
float h11(float p){ p = fract(p * .1031); p *= p + 33.33; p *= p + p; return fract(p); }
// How bright a bulb is right now. ph: its own phase, u: how high up the string it sits.
float twinkle(float ph, float u){
  float t = uTime * uPatS;
  float a = 1.0;
  if (uPat > 5.5) a = .2 + 1.15 * uBeat * (.4 + .6 * step(.5, fract(ph * 7. + uBeatN * .5)));
  else if (uPat > 4.5) { float e = t * 1.8 + ph * 9.; a = .2 + 1.6 * step(.8, h11(floor(e) + ph * 31.)) * pow(1. - fract(e), 2.); }
  else if (uPat > 3.5) a = .08 + 1.15 * pow(.5 + .5 * cos(6.28318 * (u * 22. - t * .9)), 3.);
  else if (uPat > 2.5) a = .13 + .9 * pow(.5 + .5 * sin(t * 1.5), 1.5);
  else if (uPat > 1.5) a = .16 + .84 * pow(max(0., sin(t * 2.2 - u * 9.)), 1.5);
  else if (uPat > .5) { float s = sin(t * (1.1 + h11(ph) * 1.7) + ph * 6.283); a = .62 + .38 * s; a *= 1. - .75 * sst(.93, 1., sin(t * .7 + ph * 40.)); }
  float beat = step(.5, fract(t * 2.1 + floor(ph * 3.) / 3.));
  return mix(a, .1 + 1.6 * beat, uParty) * uLights;
}
vec3 fogged(vec3 c, float d){ float f = 1. - exp(-uFogD * uFogD * d * d); return mix(c, uFogCol, f); }
`;function Sn(i,t,e){let n=document.createElement("canvas");return n.width=i,n.height=t||i,e(n.getContext("2d",{willReadFrequently:!1}),n.width,n.height),n}function Xe(i,{srgb:t=!1,repeat:e=0,aniso:n=4,mips:s=!0}={}){let r=new Qi(i);return t&&(r.colorSpace=rn),e&&(r.wrapS=r.wrapT=Ji,e!==!0&&r.repeat.set(...[].concat(e,e).slice(0,2))),r.anisotropy=n,r.generateMipmaps=s,s||(r.minFilter=We),r}var ei;function Zr(){if(ei)return ei;let i=256,t=new Uint8Array(i*i*4),e=Ne(7),n=[];for(let r=0;r<4;r++)for(let a=0;a<5;a++){let o=8<<a,c=new Float32Array(o*o);for(let l=0;l<c.length;l++)c[l]=e();n.push([o,c])}let s=(r,a,o,c)=>{let l=o*r/i,h=c*r/i,u=l|0,f=h|0,d=l-u,p=h-f;d=d*d*(3-2*d),p=p*p*(3-2*p);let x=(u+1)%r,m=(f+1)%r;return ae(ae(a[f*r+u],a[f*r+x],d),ae(a[m*r+u],a[m*r+x],d),p)};for(let r=0;r<i;r++)for(let a=0;a<i;a++)for(let o=0;o<4;o++){let c=0,l=.5;for(let h=0;h<5;h++){let[u,f]=n[o*5+h];c+=l*s(u,f,a,r),l*=.5}t[(r*i+a)*4+o]=ve(c/.97,0,1)*255}return ei=new $i(t,i,i),ei.wrapS=ei.wrapT=Ji,ei.magFilter=We,ei.minFilter=ti,ei.generateMipmaps=!0,ei.needsUpdate=!0,bt.uNoise.value=ei,ei}var XM=new oe,qM=new Ze,YM=new yn;function nt(i=0,t=0,e=0,n=0,s=0,r=0,a=1,o=a,c=a){return new oe().compose(dt(i,t,e),new Ze().setFromEuler(new yn(n,s,r)),dt(a,o,c))}var me=class{constructor(){this.p=[],this.n=[],this.c=[],this.uv=[],this.i=[],this.v=0}add(t,e,n,s){let r=t,a=r.attributes.position,o=r.attributes.normal,c=r.attributes.uv,l=wt(e),h=n&&new ee().getNormalMatrix(n),u=dt(),f=dt();for(let d=0;d<a.count;d++){u.fromBufferAttribute(a,d),f.fromBufferAttribute(o,d);let p=s?s(u,f):1;n&&(u.applyMatrix4(n),f.applyMatrix3(h).normalize()),this.p.push(u.x,u.y,u.z),this.n.push(f.x,f.y,f.z),typeof p=="number"?this.c.push(l.r*p,l.g*p,l.b*p):this.c.push(p.r,p.g,p.b),c?this.uv.push(c.getX(d),c.getY(d)):this.uv.push(0,0)}if(r.index)for(let d=0;d<r.index.count;d++)this.i.push(r.index.getX(d)+this.v);else for(let d=0;d<a.count;d++)this.i.push(d+this.v);return this.v+=a.count,this}get empty(){return!this.v}geometry(){let t=new Se;return t.setAttribute("position",new Lt(this.p,3)),t.setAttribute("normal",new Lt(this.n,3)),t.setAttribute("color",new Lt(this.c,3)),t.setAttribute("uv",new Lt(this.uv,2)),t.setIndex(this.i),t}};function Kr(i,t,{closed:e=!1,up:n=dt(0,0,1),notch:s=0,cup:r=0}={}){let a=i.length,o=[],c=[],l=[],h=[],u=4,f=dt(),d=dt(),p=dt();for(let _=0;_<a;_++){let M=i[e?(_-1+a)%a:Math.max(0,_-1)],y=i[e?(_+1)%a:Math.min(a-1,_+1)];f.subVectors(y,M).normalize();let T=Array.isArray(n)?n[_]:n;d.copy(T).addScaledVector(f,-T.dot(f)).normalize(),p.crossVectors(d,f).normalize();let b=typeof t=="function"?t(_/(a-1)):t;for(let v=0;v<=u;v++){let S=v/u-.5,C=S*S*4*r*b,A=s&&_===a-1?-s*(.5-Math.abs(S))*2:0;o.push(i[_].x+d.x*S*b+p.x*C+f.x*A,i[_].y+d.y*S*b+p.y*C+f.y*A,i[_].z+d.z*S*b+p.z*C+f.z*A);let L=S*2*(.25+r*2);c.push(p.x-d.x*-L,p.y-d.y*-L,p.z-d.z*-L),l.push(v/u,_/(a-1))}}let x=e?a:a-1,m=u+1;for(let _=0;_<x;_++)for(let M=0;M<u;M++){let y=_*m+M,T=(_+1)%a*m+M;h.push(y,y+1,T,T,y+1,T+1)}let g=new Se;return g.setAttribute("position",new Lt(o,3)),g.setAttribute("normal",new Lt(c,3)),g.setAttribute("uv",new Lt(l,2)),g.setIndex(h),g.normalizeNormals(),g}function Xs(i){var t;i.traverse(e=>{e.geometry&&!e.geometry.userData.keep&&e.geometry.dispose(),e.material&&[].concat(e.material).forEach(n=>{n.userData.keep||n.dispose()}),e.isInstancedMesh&&e.dispose()}),(t=i.parent)==null||t.remove(i)}function Ge(i,{sss:t="#8fb0ff",amount:e=.35,sparkle:n=0,pool:s=0,noflip:r=!1}={}){return i.onBeforeCompile=a=>{Object.assign(a.uniforms,{uKeyDir:bt.uKeyDir,uRimDir:bt.uRimDir,uTime:bt.uTime,uGlow:bt.uGlow,uGlowK:bt.uGlowK,uSss:{value:wt(t)}}),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWp;`).replace("#include <fog_vertex>",`#include <fog_vertex>
      vec4 wq = vec4(transformed, 1.);
      #ifdef USE_INSTANCING
      wq = instanceMatrix * wq;
      #endif
      vWp = (modelMatrix * wq).xyz;`),r&&(a.fragmentShader=a.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal = normalize(vNormal);`)),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
      varying vec3 vWp; uniform vec3 uKeyDir, uRimDir, uGlow, uSss; uniform float uGlowK, uTime;
      float sst(float a, float b, float x){ float t = clamp((x - a) / (b - a), 0., 1.); return t * t * (3. - 2. * t); }
      vec3 h33(vec3 p){ p = fract(p * vec3(.1031,.1030,.0973)); p += dot(p, p.yxz + 33.33); return fract((p.xxy + p.yxx) * p.zyx); }`).replace("#include <opaque_fragment>",`
      vec3 V = normalize(cameraPosition - vWp), N = inverseTransformDirection(normal, viewMatrix);
      float back = pow(clamp(dot(V, -normalize(uRimDir + N * .5)), 0., 1.), 2.) + .35 * pow(clamp(1. - abs(dot(V, N)), 0., 1.), 2.);
      outgoingLight += uSss * diffuseColor.rgb * back * ${e.toFixed(3)};
      ${s?`float rr = dot(vWp.xz, vWp.xz), near = 1. / (1. + rr * rr * .035);
      // The lights reach out across the floor, broken up by the branches they shine through.
      float an = atan(vWp.x, vWp.z), rad = sqrt(rr), rays = .5 + .5 * sin(an * 9. + sin(rad * 1.7) * 1.3) * sin(an * 23. - rad * 2.1);
      float far = exp(-rr * .034) * (.42 + .5 * rays) * sst(.9, 2.4, rad);
      outgoingLight += diffuseColor.rgb * uGlow * uGlowK * ${s.toFixed(3)} * (near + far * .95) * exp(-vWp.y * .5);`:""}
      ${n?`{ vec3 c = floor(vWp * 34.); vec3 r = h33(c); vec3 q = fract(vWp * 34.) - r; vec3 gn = normalize(r - .5);
        float g = pow(abs(dot(reflect(-V, gn), normalize(uKeyDir + vec3(0., .2, 0.)))), 60.) * sst(.45, .0, length(q)) * step(.86, r.x);
        outgoingLight += g * ${n.toFixed(2)} * exp(-.02 * dot(cameraPosition - vWp, cameraPosition - vWp)) * vec3(1.6, 1.8, 2.2); }`:""}
      #include <opaque_fragment>`)},i.customProgramCacheKey=()=>`soft${e}${n}${s}${r}`,i}var Jr={classic:{top:"#081644",mid:"#24489c",low:"#ffa071",fog:"#2c4a94",snow:"#d5e2f8",key:"#ffcf9c",keyI:1.55,rim:"#7ea6ff",rimI:1.7,sky:"#4468c4",gnd:"#2a3a78",stars:.7,exp:1.02,lift:[0,.004,.018],gain:[1.05,1,.98],sat:1.16,sash:"#b3222c",band:"#b01c2a"},desi:{top:"#170d44",mid:"#5e2766",low:"#ff9550",fog:"#5b3260",snow:"#f3e2dc",key:"#ffd8ac",keyI:1.55,rim:"#ff8ab4",rimI:1.5,sky:"#7d5aa2",gnd:"#4c3056",stars:.4,exp:1.02,lift:[.008,.002,.018],gain:[1.04,.99,.97],sat:1.04,sash:"#c2185b",band:"#c2185b"},midnight:{top:"#02040f",mid:"#0b1c4a",low:"#235a8a",fog:"#13264f",snow:"#cfdcf2",key:"#c6dcff",keyI:1.3,rim:"#7fc0ff",rimI:1.7,sky:"#3b5ba6",gnd:"#1e2c56",stars:1,exp:1.05,lift:[.002,.008,.022],gain:[.97,1,1.06],sat:1.04,sash:"#2c4f9a",band:"#2c5aa8",cold:!0},gulabi:{top:"#3a0f3c",mid:"#a2386e",low:"#ffb3a0",fog:"#8c3f6c",snow:"#ffe3e6",key:"#ffd9c0",keyI:1.6,rim:"#ff9cc4",rimI:1.6,sky:"#b8639a",gnd:"#6b2f55",stars:.35,exp:1,lift:[.012,.002,.012],gain:[1.05,.98,.99],sat:1.06,sash:"#e0457b",band:"#d13a72"},goa:{top:"#0a2d4e",mid:"#1f7f8f",low:"#ff8a5c",fog:"#2f6d80",snow:"#e2f1ee",key:"#ffc48a",keyI:1.65,rim:"#5fe0d6",rimI:1.5,sky:"#4aa0ac",gnd:"#2a5560",stars:.35,exp:1.02,lift:[0,.006,.012],gain:[1.06,1,.95],sat:1.12,sash:"#ff6a3d",band:"#1c8a93"},neon:{top:"#07021c",mid:"#2b0f63",low:"#ff2e9a",fog:"#2a1160",snow:"#cdc6ff",key:"#d9b8ff",keyI:1.25,rim:"#2ee6ff",rimI:2.2,sky:"#5a3bc0",gnd:"#2a1560",stars:.8,exp:1.06,lift:[.006,0,.024],gain:[1.02,.98,1.06],sat:1.22,sash:"#7a2bff",band:"#ff2e9a",cold:!0},kesar:{top:"#3b1a12",mid:"#9c5a35",low:"#ffdc94",fog:"#7a4a30",snow:"#fbe9cf",key:"#ffe0a0",keyI:1.75,rim:"#ffb46a",rimI:1.4,sky:"#a89274",gnd:"#5a3f28",stars:.25,exp:1,lift:[.01,.004,0],gain:[1.04,1,.95],sat:1.04,sash:"#d9780f",band:"#a8321c"},pahadi:{top:"#123a5a",mid:"#4f8fa6",low:"#ffd0b0",fog:"#5a8aa0",snow:"#eef6fb",key:"#ffe6c8",keyI:1.7,rim:"#b8e4ff",rimI:1.5,sky:"#7fb0c8",gnd:"#4a6a80",stars:.25,exp:.98,lift:[0,.004,.01],gain:[1.02,1,1],sat:1.1,sash:"#b8442e",band:"#2f6f86"},jungle:{top:"#03140f",mid:"#0f4a3a",low:"#d8c46a",fog:"#12403a",snow:"#d6ebe0",key:"#ffe6a8",keyI:1.4,rim:"#6af0b4",rimI:1.6,sky:"#3a8a70",gnd:"#1a4438",stars:.8,exp:1.04,lift:[0,.008,.008],gain:[.99,1.02,.97],sat:1.1,sash:"#0f7a50",band:"#a11f2a"}},Xf=i=>Jr[i]||Jr.classic;var xl=6,gv={steady:0,twinkle:1,breathe:2,chase:3,wave:4,comet:5,sparkle:6,fade:7,rainbow:8,dance:9};bt.uSc={value:Array.from({length:xl*4},()=>wt("#fff"))};bt.uSp={value:Array.from({length:xl},()=>new Re(0,1,1,1))};bt.uStrips={value:1};var $r=`
uniform vec3 uSc[${xl*4}]; uniform vec4 uSp[${xl}]; uniform float uStrips;
// q: which strip, how far along it (0 to 1), which bulb. h: height. Gives colour, and brightness in a.
vec4 strip(vec3 q, float h){
  int i = int(q.x + .5), b = i * 4; vec4 P = uSp[i]; float m = P.x, k = P.w, n = q.z, t = uTime * P.y, a = 1.;
  float r = h11(n * 1.37 + q.x * 17. + 1.);
  vec3 c = uSc[b + int(mod(n, k))];
  if (m < .5) a = 1.;
  else if (m < 1.5) { a = .5 + .5 * sin(t * (1.2 + r * 2.) + r * 40.); a = .16 + .95 * a * a; }
  else if (m < 2.5) a = .10 + .95 * pow(.5 + .5 * sin(t * 1.5), 1.6);
  else if (m < 3.5) a = .06 + 1.25 * pow(.5 + .5 * cos(6.28318 * (n / 4. - t * .8)), 3.);
  else if (m < 4.5) a = .24 + 1.2 * pow(.5 + .5 * sin(h * 9. - t * 2.4), 2.);
  else if (m < 5.5) a = .05 + 1.7 * exp(-9. * (1. - fract(q.y * 2. - t * .22)));
  else if (m < 6.5) { float e = t * 1.8 + r * 7.; a = .16 + 1.7 * step(.78, h11(floor(e) + n * 3.1)) * pow(1. - fract(e), 2.); }
  else if (m < 7.5) { float e = t * .35, f = floor(e); c = mix(uSc[b + int(mod(f, k))], uSc[b + int(mod(f + 1., k))], sst(.35, 1., fract(e))); }
  else if (m < 8.5) c = clamp(abs(mod(fract(q.y * 1.6 - t * .12) * 6. + vec3(0., 4., 2.), 6.) - 3.) - 1., 0.02, 1.);
  else a = .16 + 1.3 * uBeat * (.4 + .6 * step(.5, fract((n + uBeatN) * .5)));
  return vec4(c, a * P.z * uStrips);
}`,ls=(i,t)=>Array.from({length:i+1},(e,n)=>t(n/i));function xv(i,t,e){let n=i.shape,s=n.y0+.2,r=n.y1-.24,a=t.look==="tube"?.055:.035,o=e*1.93+.4,c=ve(+t.wraps||5,1,9),l=(f,d,p=0)=>dt(Math.cos(f),0,Math.sin(f)).multiplyScalar(i.radius(d)*1+a+p).setY(d),h=f=>1-Math.pow(1-f,1.25),u=f=>ls(240,d=>l(o+f*d*Pt*c,ae(s,r,h(d))));switch(t.path){case"cross":return[u(1),u(-1)];case"drops":{let f=Math.round(c*2)+2;return Array.from({length:f},(d,p)=>ls(40,x=>l(o+p/f*Pt+Math.sin(x*3)*.04,ae(r,s,x))))}case"rings":{let f=Math.round(c)+1;return Array.from({length:f},(d,p)=>{let x=ae(s+.05,r-.1,h((p+.5)/f));return ls(72,m=>l(o+m*Pt,x))})}case"zigzag":{let f=Math.round(c)+2;return[ls(f*24,d=>{let p=d*f%1,x=p<.5?p*2:2-p*2;return l(o+d*Pt,ae(s+.1,r-.35,x))})]}case"swag":return[ls(280,f=>{let d=ae(s+.1,r-.1,h(f)),p=Math.pow(Math.abs(Math.sin(f*c*Math.PI*3)),1.3);return l(o-f*Pt*c,d-p*.17*(1-f*.5))})];case"pot":return[ls(72,f=>dt(Math.cos(o+f*Pt)*.62,.45-e%3*.09,Math.sin(o+f*Pt)*.62)),ls(90,f=>dt(Math.cos(o+f*Pt)*(1.02+e%3*.1),.05,Math.sin(o+f*Pt)*(1.02+e%3*.1)))];default:return[u(e%2?-1:1)]}}var qf={dot:{r:.024,tall:1.2,halo:.34,glow:.5},bulb:{r:.046,tall:1.4,halo:.5,glow:.5},globe:{r:.078,tall:1,halo:.74,glow:.42},tube:{r:.015,halo:.36,glow:.3}};var vl=class{constructor(t,e){this.tree=t,this.sway=e,this.group=new Te,this.list=[],this.bulbs=[];let n=nn+e+$r+`attribute vec4 iPos; attribute vec4 iS; varying vec3 vC, vN, vV;
        void main(){ vec3 p = position * vec3(iPos.w, iPos.w * iS.w, iPos.w) + sway(iPos.xyz, .9, iS.z * 2.4); vec4 mv = modelViewMatrix * vec4(p, 1.);
          vN = normalMatrix * normal; vV = -mv.xyz; vec4 L = strip(iS.xyz, iPos.y / 5.5);
          vC = L.rgb * L.rgb * (.2 + 10. * L.a) + (L.rgb * .55 + .45) * L.a * 1.7; gl_Position = projectionMatrix * mv; }`,s=`
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`;this.bulbMat=new we({uniforms:bt,vertexShader:n,fragmentShader:`varying vec3 vC, vN, vV; void main(){ float f = max(0., dot(normalize(vN), normalize(vV))); gl_FragColor = vec4(vC * (.32 + .9 * f * f), 1.);${s}`}),this.tubeMat=new we({uniforms:bt,vertexShader:nn+e+$r+`attribute vec3 aS; varying vec3 vC, vN, vV; void main(){ vec3 p = sway(position, .9, 0.); vec4 mv = modelViewMatrix * vec4(p, 1.); vN = normalMatrix * normal; vV = -mv.xyz;
          vec4 L = strip(aS, position.y / 5.5); vC = L.rgb * (.12 + 3.4 * L.a) + (L.rgb * .4 + .6) * L.a * .9; gl_Position = projectionMatrix * mv; }`,fragmentShader:`varying vec3 vC, vN, vV; void main(){ float f = max(0., dot(normalize(vN), normalize(vV))); gl_FragColor = vec4(vC * (.45 + .8 * f), 1.);${s}`}),this.haloMat=new we({transparent:!0,depthWrite:!1,blending:Oi,uniforms:{...bt,uK:{value:1}},vertexShader:nn+e+$r+`attribute vec4 iPos; attribute vec4 iS; varying vec2 vU; varying vec3 vC; uniform float uK;
        void main(){ vU = position.xy * 2.; vec4 mv = modelViewMatrix * vec4(sway(iPos.xyz, .9, iS.z * 2.4), 1.); vec4 L = strip(iS.xyz, iPos.y / 5.5);
          mv.xyz += normalize(-mv.xyz) * .1; mv.xy += position.xy * iPos.w * (.65 + .35 * min(L.a, 1.4)); vC = L.rgb * L.a * iS.w * uK * exp(-uFogD * uFogD * dot(mv.xyz, mv.xyz)); gl_Position = projectionMatrix * mv; }`,fragmentShader:`varying vec2 vU; varying vec3 vC; void main(){ float d = length(vU); if (d > 1.) discard; gl_FragColor = vec4(vC * (pow(1. - d, 3.) * .6 + pow(max(0., 1. - d * 3.2), 2.)), 1.);${s}`});for(let r of[this.bulbMat,this.tubeMat,this.haloMat])r.userData.keep=!0}tint(t){this.list=t;let e=bt.uSc.value,n=bt.uSp.value;this.avg=wt(0),this.power=0,t.forEach((s,r)=>{let a=Math.max(1,Math.min(4,s.colors.length)),o=wt(0);for(let c=0;c<4;c++)e[r*4+c].set(s.colors[c%a]),o.add(e[r*4+c]);n[r].set(gv[s.pat]??0,s.speed,s.bright,a),s.pat==="rainbow"&&o.set("#d9d9d9").multiplyScalar(4),this.avg.add(o.multiplyScalar(s.bright/4)),this.power+=s.bright}),this.power&&this.avg.multiplyScalar(1/this.power)}build(t,e){for(let x of[...this.group.children])Xs(x);if(this.tint(t),this.bulbs=[],!t.length)return this;let n=e.tier>=2?1:e.tier?.75:.5,s=e.tier>=2?420:e.tier?280:150,r=t.reduce((x,m)=>x+(m.look==="tube"?60:m.n),0),a=Math.min(n,s/Math.max(1,r)),o=[],c=[],l=[],h=[];t.forEach((x,m)=>{let g=qf[x.look]||qf.dot,_=xv(this.tree,x,m),M=_.map(C=>C.reduce((A,L,O)=>O?A+L.distanceTo(C[O-1]):0,0)),y=M.reduce((C,A)=>C+A,0),T=x.look==="tube",b=Math.max(_.length*3,Math.round((T?60:x.n)*a)),v=0,S=0;_.forEach((C,A)=>{let L=new Rn(C),O=Math.max(3,Math.round(b*M[A]/y));for(let I=0;I<O;I++){let F=(I+.5)/O,B=L.getPointAt(F),q=(v+F*M[A])/y;this.bulbs.push({p:B,i:m,s:q,n:S}),T||(o.push(B.x,B.y,B.z,g.r),c.push(m,q,S,g.tall)),l.push(B.x,B.y,B.z,g.halo),h.push(m,q,S,g.glow),S++}if(T){let I=Math.round(ve(M[A]*13,24,e.tier>=2?460:260)),F=new jn(L,I,g.r,e.tier>=2?6:4),B=F.attributes.uv,q=new Float32Array(B.count*3);for(let Q=0;Q<B.count;Q++){let W=(v+B.getX(Q)*M[A])/y;q.set([m,W,Math.floor(W*60)],Q*3)}F.setAttribute("aS",new Qe(q,3));let H=new Nt(F,this.tubeMat);H.frustumCulled=!1,this.group.add(H)}v+=M[A]})});let u=(x,m,g,_,M=0)=>{if(!m.length)return;x.setAttribute("iPos",new Be(new Float32Array(m),4)),x.setAttribute("iS",new Be(new Float32Array(g),4)),x.instanceCount=m.length/4;let y=new Nt(x,_);y.frustumCulled=!1,y.renderOrder=M,this.group.add(y)},f=new Cn(1,e.tier>=2?1:0),d=new Mn;d.setAttribute("position",f.attributes.position),d.setAttribute("normal",f.attributes.normal),u(d,o,c,this.bulbMat);let p=new Mn;return p.setAttribute("position",new Lt([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3)),p.setIndex([0,1,2,0,2,3]),this.haloMat.uniforms.uK.value=e.tier?1:.45,u(p,l,h,this.haloMat,5),this}spill(t){let e=new Float32Array(t.length),n=.25,s=new Map;for(let r of this.bulbs){let a=Math.floor(r.p.y/n);for(let o=a-2;o<=a+2;o++)(s.get(o)||s.set(o,[]).get(o)).push(r)}for(let r=0;r<t.length;r+=4){let a=s.get(Math.floor(t[r+1]/n));if(!a)continue;let o=.36,c=null;for(let l of a){let h=l.p.x-t[r],u=l.p.y-t[r+1],f=l.p.z-t[r+2],d=h*h+u*u+f*f;d<o&&(o=d,c=l)}c&&(e[r]=c.i,e[r+1]=c.s,e[r+2]=c.n,e[r+3]=Math.min(2.6,.085/(o+.022)*(1-o/.36)))}return e}};var Yf={evergreen:{dark:"#0c2a1c",main:"#1f5a35",tip:"#5f9a4c",frost:.3},frosted:{dark:"#12322d",main:"#2f6656",tip:"#8fc0ae",frost:.85},emerald:{dark:"#052a20",main:"#0f6b4c",tip:"#3fae78",frost:.16},silver:{dark:"#0c1c33",main:"#26507a",tip:"#86b3dc",frost:.62},velvet:{dark:"#06282d",main:"#146069",tip:"#4fa6a2",frost:.24},champagne:{dark:"#3a4a50",main:"#7c959b",tip:"#d3e2e4",frost:1},ivory:{dark:"#6a6f78",main:"#c3cad2",tip:"#f6f8fb",frost:.5},blush:{dark:"#4a1830",main:"#b8527f",tip:"#ffb3cf",frost:.2},gold:{dark:"#3d2606",main:"#a87416",tip:"#ffd977",frost:.1},ember:{dark:"#3a0f08",main:"#9c3412",tip:"#f08a3a",frost:.1},plum:{dark:"#1c0d33",main:"#56308a",tip:"#a884dc",frost:.25},onyx:{dark:"#050807",main:"#16211d",tip:"#42564e",frost:.15}},gh={classic:{y0:.78,y1:5.25,r:1.95,pow:.86},alpine:{y0:.74,y1:5.75,r:1.5,pow:.96},spruce:{y0:.76,y1:4.95,r:2.25,pow:.76},royal:{y0:.76,y1:5.5,r:2.05,pow:.86,tiers:6},pencil:{y0:.72,y1:5.8,r:1.14,pow:.82},round:{y0:.8,y1:4.7,r:2.05,pow:.52},cake:{y0:.76,y1:5.2,r:2.12,pow:.8,tiers:3}},Zf={tungsten:["#ffb352","#ffc470","#ffd79a"],"ruby-gold":["#ff4a3d","#ffbe55","#ffd08a"],ice:["#bcd9ff","#7db4ff","#f0f6ff"],bazaar:["#ff3f8c","#ffa41c","#20d6bd","#ffe04a","#8a5bff"],aurora:["#3df5b8","#5aa2ff","#b9ffe0"],rainbow:["#ff3b30","#ff9500","#ffe03a","#34e06a","#2f9bff","#a24bff"],tiranga:["#ff8a1f","#fff6e6","#1fbf4a"],candy:["#ff2f3f","#fff1ef"],gulabi:["#ff5fa2","#ffc0d9","#ff8fc0"],purple:["#a35bff","#d9b3ff","#6f3bff"],emerald:["#1fe08a","#b8ffcf","#ffd36a"],neon:["#ff2e9a","#2ee6ff","#b14bff"],diya:["#ff7a1c","#ffb03a","#ff5a14"]},vv={steady:0,twinkle:1,cascade:2,breathe:3,chase:4,sparkle:5,dance:6,off:1};function _v(i,t){let e=[],n=[],s=[],r=Ne(11),a=.36;for(let c=0;c<i;c++){let l=(c+r()*.6)/i,h=c*2.39996+r()*.3,u=l*a,f=Math.cos(h),d=Math.sin(h),p=.15*(1-.42*l)*(.85+r()*.3),x=.62+l*.55+(r()-.5)*.15,m=dt(f,d,0).multiplyScalar(Math.cos(x)).add(dt(0,0,Math.sin(x))),g=dt(-d,f,0).multiplyScalar(t*.5),_=dt(0,0,u),M=_.clone().addScaledVector(m,p);for(let[y,T]of[[_.clone().sub(g),0],[_.clone().add(g),0],[M,1]])e.push(y.x,y.y,y.z),n.push(f,d,.35),s.push(T,l)}for(let c of[dt(.007,0,0),dt(0,.007,0)])for(let l of[c.clone().negate(),c,dt(0,0,a)])e.push(l.x,l.y,l.z),n.push(0,1,0),s.push(-1,0);let o=new Mn;return o.setAttribute("position",new Lt(e,3)),o.setAttribute("normal",new Lt(n,3)),o.setAttribute("aT",new Lt(s,2)),o}var _l=`
vec3 sway(vec3 p, float flex, float ph){
  float t = uTime;
  vec2 w = vec2(sin(t * 1.3 + p.y * .9 + ph), cos(t * 1.07 + p.y * 1.1 + ph * 1.7)) * uWind * .028;
  w += uGust * (.55 + .45 * sin(t * 5. + ph * 3.)) * .16;
  p.xz += w * flex; p.y -= dot(w, w) * flex * 1.2;
  vec3 d = p - uTouch; float f = exp(-dot(d, d) * 5.5) * uTouchF * flex;
  p += normalize(d + vec3(0., -.35, 0.)) * f * .3;
  return p;
}`,Jf=`
uniform vec3 uKeyDir, uKeyCol, uRimDir, uRimCol, uSkyCol, uGndCol;
vec3 ambientAt(vec3 n){ return mix(uGndCol, uSkyCol, n.y * .5 + .5); }`,$f=`
#ifdef STRIPS
${$r}
attribute vec4 iGlow;
vec3 spill(float y){ if (iGlow.w < .02) return vec3(0.); vec4 L = strip(iGlow.xyz, y / 5.5); return L.rgb * L.a * iGlow.w; }
#endif`;function yv(){return new we({side:xe,uniforms:{...bt,uDark:{value:wt("#0c2a1c")},uMain:{value:wt("#1f5a35")},uTip:{value:wt("#5f9a4c")},uFrost:{value:.3}},vertexShader:nn+_l+Jf+$f+`
      attribute vec2 aT; attribute vec4 iPos, iQuat, iData, iLight; // iData: ao, flex, phase, string height
      uniform vec3 uDark, uMain, uTip; uniform float uFrost, uSnow;
      varying vec3 vC;
      void main(){
        vec3 p = qrot(iQuat, position * iPos.w) + iPos.xyz, n = qrot(iQuat, normal);
        p = sway(p, iData.y, iData.z * 6.283);
        vec4 mv = modelViewMatrix * vec4(p, 1.);
        vec3 V = normalize(cameraPosition - (modelMatrix * vec4(p, 1.)).xyz);
        vec3 vol = normalize(vec3(p.x, .55, p.z)), N = normalize(mix(n, vol, .5));
        float ao = iData.x, tip = max(aT.x, 0.), rnd = h11(iData.z * 91.7);
        vec3 alb = mix(uDark, uMain, .25 + .75 * tip * (.5 + .5 * aT.y));
        alb = mix(alb, uTip, tip * aT.y * aT.y * (.25 + .5 * rnd) * ao);
        alb *= .8 + .4 * rnd; if (aT.x < -.5) alb = vec3(.10, .055, .03);
        float fr = uFrost * uSnow * sst(-.1, .75, n.y + (rnd - .5) * .6) * tip * sst(.35, .9, ao);
        alb = mix(alb, vec3(.78, .86, .97), clamp(fr, 0., 1.));
        float shade = ao * ao;
        vec3 c = alb * ambientAt(N) * (.35 + .65 * ao);
        c += alb * uKeyCol * max(0., (dot(N, uKeyDir) + .35) / 1.35) * shade * 1.1;
        // Light passing through thin needles from behind.
        float thru = pow(clamp(dot(V, -normalize(uRimDir + N * .35)), 0., 1.), 2.5);
        c += (alb * .7 + uTip * .22) * uRimCol * (thru * 1.5 + max(0., dot(N, uRimDir)) * .55) * shade;
        c += uKeyCol * pow(clamp(dot(n, normalize(uKeyDir + V)), 0., 1.), 24.) * .10 * tip * ao;
        c += (alb * 1.15 + .012) * iLight.rgb * twinkle(iLight.a, iData.w) * (.55 + .45 * tip);
        #ifdef STRIPS
        c += (alb * 1.2 + .014) * spill(iPos.y) * (.5 + .5 * tip);
        #endif
        vC = fogged(c, length(mv.xyz));
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`varying vec3 vC; void main(){ gl_FragColor = vec4(vC, 1.);
#include <tonemapping_fragment>
      #include <colorspace_fragment>
      }`})}function Mv(){return new we({uniforms:{...bt,uAmt:{value:.3}},vertexShader:nn+_l+Jf+$f+`
      attribute vec4 iPos, iQuat, iData, iLight; uniform float uAmt, uSnow; varying vec3 vC;
      void main(){
        float a = uAmt * uSnow, k = sst(iData.x - .12, iData.x + .12, a) * step(.03, a);
        vec3 s = vec3(.7 + .5 * h11(iData.z * 13.), k, 1.) * iPos.w * sst(0., .1, k);
        vec3 p = qrot(iQuat, position * s) + iPos.xyz, n = normalize(qrot(iQuat, normal));
        p = sway(p, iData.y, iData.z * 6.283);
        vec4 mv = modelViewMatrix * vec4(p, 1.); vec3 V = normalize(cameraPosition - p);
        vec3 alb = vec3(.86, .91, .99);
        vec3 c = alb * ambientAt(n) * 1.15 + alb * uKeyCol * max(0., (dot(n, uKeyDir) + .45) / 1.45) * .95;
        c += vec3(.62, .76, 1.) * uRimCol * (pow(clamp(dot(V, -normalize(uRimDir + n * .5)), 0., 1.), 2.) * .8 + max(0., dot(n, uRimDir)) * .5);
        c += alb * iLight.rgb * twinkle(iLight.a, iData.w) * .75;
        #ifdef STRIPS
        c += alb * spill(iPos.y) * .7;
        #endif
        vC = fogged(c, length(mv.xyz)); gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`varying vec3 vC; void main(){ gl_FragColor = vec4(vC, 1.);
#include <tonemapping_fragment>
      #include <colorspace_fragment>
      }`})}function bv(i=0){return new we({transparent:!0,depthWrite:!1,blending:Oi,uniforms:{...bt,uK:{value:1},uNear:{value:.12}},defines:{SPIKES:i},vertexShader:nn+`attribute vec4 iPos, iCol; attribute vec2 iTw; varying vec2 vU; varying vec3 vC; uniform float uK, uNear;
      void main(){ vU = position.xy * 2.; vec4 mv = modelViewMatrix * vec4(iPos.xyz, 1.);
        float t = twinkle(iTw.x, iTw.y); if (iTw.y < 0.) t = 1.;
        mv.xyz += normalize(-mv.xyz) * uNear; mv.xy += position.xy * iPos.w * (.7 + .3 * t);
        vC = iCol.rgb * iCol.a * t * uK * exp(-uFogD * uFogD * dot(mv.xyz, mv.xyz)); gl_Position = projectionMatrix * mv; }`,fragmentShader:`varying vec2 vU; varying vec3 vC; void main(){ float d = length(vU); if (d > 1.) discard;
      float g = pow(1. - d, 3.) * .6 + pow(max(0., 1. - d * 3.2), 2.);
      #if SPIKES > 0
      float a = atan(vU.y, vU.x); g += pow(abs(cos(a * 2.)), 60.) * pow(1. - d, 2.) * .9 + pow(abs(cos(a * 2. + .785)), 90.) * pow(1. - d, 4.) * .5;
      #endif
      gl_FragColor = vec4(vC * g, 1.);
#include <tonemapping_fragment>
      #include <colorspace_fragment>
      }`})}var Sv=()=>{let i=new Mn;return i.setAttribute("position",new Lt([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3)),i.setIndex([0,1,2,0,2,3]),i};function kn(i,t){let e=Sv(),n=[],s=[],r=[];for(let o of i)n.push(...o.p,o.s),s.push(o.c.r,o.c.g,o.c.b,o.a??1),r.push(o.ph??0,o.u??-1);e.setAttribute("iPos",new Be(new Float32Array(n),4)),e.setAttribute("iCol",new Be(new Float32Array(s),4)),e.setAttribute("iTw",new Be(new Float32Array(r),2)),e.instanceCount=i.length;let a=new Nt(e,bv(t));return a.frustumCulled=!1,a.renderOrder=5,a}function Ml(i=.3,t=i*.55){let e=new Ke(1,1);e.translate(0,.5,0);let n=new Nt(e,new we({transparent:!0,depthWrite:!1,blending:Oi,side:xe,uniforms:{uTime:bt.uTime,uSize:{value:new it(t,i)},uSeed:{value:Math.random()*9},uLean:{value:0},uOn:{value:1}},vertexShader:`uniform vec2 uSize; uniform float uLean; varying vec2 vU; void main(){ vU = uv; vec4 mv = modelViewMatrix * vec4(0., 0., 0., 1.); vec2 up = normalize((viewMatrix * vec4(0., 1., 0., 0.)).xy + vec2(1e-4, 0.)); vec2 rt = vec2(up.y, -up.x);
      mv.xy += rt * (position.x * uSize.x * 2. + uLean * uv.y * uv.y * uSize.y) + up * position.y * uSize.y * 1.25; gl_Position = projectionMatrix * mv; }`,fragmentShader:`uniform float uTime, uSeed, uOn; varying vec2 vU; float sst(float a, float b, float x){ float t = clamp((x - a) / (b - a), 0., 1.); return t * t * (3. - 2. * t); } void main(){ float t = uTime * 1.6 + uSeed; vec2 p = vec2((vU.x - .5) * 2., vU.y);
      p.x += (sin(t * 3.1 + p.y * 5.) * .10 + sin(t * 7.3 + p.y * 9.) * .04) * p.y; float w = .46 * pow(max(0., 1. - p.y), .62) * sst(-.02, .22, p.y) + .012;
      float d = abs(p.x) / w; float body = sst(1., .25, d) * sst(1., .86, p.y); float core = sst(.75, .0, d) * sst(.85, .1, p.y);
      vec3 c = mix(vec3(1., .26, .03), vec3(1., .74, .26), core) * body * 5. + vec3(1., .93, .72) * core * core * 6.; c += vec3(.1, .22, 1.) * sst(.2, .0, p.y) * body * .7;
      c += vec3(1., .5, .16) * exp(-6. * dot(p - vec2(0., .35), p - vec2(0., .35))) * .35; gl_FragColor = vec4(c * uOn, 1.);
#include <tonemapping_fragment>
      #include <colorspace_fragment>
      }`}));return n.frustumCulled=!1,n.renderOrder=6,n}var qs=14,yl=class{constructor(){this.group=new Te,this.needles=yv(),this.snowMat=Mv(),this.needles.userData.keep=this.snowMat.userData.keep=!0,this.bulbs=[],this.spin=[],this.strips=new vl(this,_l),this.shape=gh.classic,this.topY=5.4}radius(t){let e=this.shape,n=ve((e.y1-t)/(e.y1-e.y0),0,1),s=e.r*this.lush*Math.pow(n,e.pow);if(e.tiers){let r=n*e.tiers%1;s*=e.tiers<4?.54+.54*Math.pow(r,.9):.76+.32*Math.pow(r,.8)}return s}yOf(t){return ae(this.shape.y0+.14,this.shape.y1-.28,ve((t-14)/76,0,1))}pctOf(t){return ve(Math.round(14+76*(t-this.shape.y0-.14)/(this.shape.y1-.42-this.shape.y0)),14,90)}build(t,e,n,s=1){var ft;this.lowGlow=!n.tier,this.q=n,this.mood=Xf(e),this.group.remove(this.strips.group);for(let k of[...this.group.children])Xs(k);this.spin=[],this.flames=[];let r=gh[t.shape]||gh.classic,a=1+Math.min(Math.max(s-1,0),8)*.03;this.shape={...r,y1:r.y1*a,r:r.r*a},this.lush=ve(Number(t.density)||100,80,125)/100;let o=Yf[t.foliage]||Yf.evergreen,c=this.needles.uniforms;c.uDark.value.set(o.dark),c.uMain.value.set(o.main),c.uTip.value.set(o.tip),this.frost=t.frost===void 0||t.frost===null?o.frost:ve(+t.frost/100||0,0,1),this.sash=t.sash,this.setSnowy(this.snowy??!0),bt.uPat.value=vv[t.lightPattern]??1,bt.uPatS.value=ve(+t.lightSpeed||1,.25,3),this.lightsOn=t.lightPattern!=="off",this.bulbSize=ve(+t.lightSize||1,.6,2.2);let l=this.shape,h=l.y1-l.y0,u=(t.lightColor==="mine"&&((ft=t.lightMine)!=null&&ft.length)?t.lightMine:Zf[t.lightColor]||Zf.tungsten).map(wt),f=n.tier?128:80,d=[];for(let k=0;k<f;k++){let et=1-Math.pow(1-(k+.5)/f,.62),rt=ae(l.y0+.16,l.y1-.2,et),Ct=Math.sqrt(1-et+.02)*46+k%2*.12,yt=this.radius(rt)*.985+.02;d.push({p:[Math.cos(Ct)*yt,rt-.03+Math.sin(k*2.7)*.05,Math.sin(Ct)*yt],c:u[k%u.length],ph:k*.6180339%1,u:et})}this.bulbs=d;let p=u.reduce((k,et)=>k.add(et),wt(0)).multiplyScalar(1/u.length);this.glow=p,bt.uGlow.value.copy(p);let x=Ne(4242),m=[],g=[],_=[],M=[],y=[],T=[],b=[],v=[],S=dt(0,0,1),C=dt(0,1,0),A=dt(),L=dt(),O=dt(),I=new Ze,F=dt(),B=new Ze,q=(k,et,rt)=>{let Ct=0,yt=0,Yt=0,qt=9,Kt=0,D=0;for(let Me of d){let Vt=Me.p[0]-k,ge=Me.p[1]-et,lt=Me.p[2]-rt,de=Vt*Vt+ge*ge+lt*lt;if(de>.5)continue;let Ht=.062/(de+.014)*(1-de/.5);Ct+=Me.c.r*Ht,yt+=Me.c.g*Ht,Yt+=Me.c.b*Ht,de<qt&&(qt=de,Kt=Me.ph,D=Me.u)}return[Math.min(Ct,3.4),Math.min(yt,3.4),Math.min(Yt,3.4),Kt,D]},H=(k,et,rt,Ct,yt,Yt)=>{let qt=this.radius(et)||.05,Kt=Math.hypot(k,rt),D=ve(Kt/Math.max(qt,.12),0,1.15);if(D<.4&&et<l.y1-.7||et<.44)return;I.setFromUnitVectors(S,Ct),B.setFromAxisAngle(S,x()*Pt),I.multiply(B);let Me=ve(.17+.9*Math.pow(D,1.8),.16,1),Vt=q(k,et,rt);m.push(k,et,rt,yt*Q),g.push(I.x,I.y,I.z,I.w),_.push(Me,Yt,x(),Vt[4]),M.push(Vt[0],Vt[1],Vt[2],Vt[3])},Q=n.tier>=2?1.06:n.tier?1.28:1.5,W=n.tier>=2?1:n.tier?.84:.72,tt=Math.round(25*W*(l.tiers?1.08:1));for(let k=0;k<tt;k++){let et=k/(tt-1),rt=ae(l.y0+.08,l.y1-.22,1-Math.pow(1-et,1.12)),Ct=this.radius(rt),yt=Math.max(4,Math.round(ae(13,6,et)*(.7+.3*W)));for(let Yt=0;Yt<yt;Yt++){let qt=k*1.37+Yt/yt*Pt+(x()-.5)*.35,Kt=Ct*(.9+x()*.2),D=Math.max(ae(-.2,.75,Math.pow(et,1.4))+(x()-.5)*.4,et<.12?-.06:-.4),Me=ae(.55,.1,et),Vt=Math.cos(qt)*.05,ge=rt+(x()-.5)*.26,lt=Math.sin(qt)*.05,de=0,Ht=Kt*.3,Jt=Kt*.24,R=1,E=.045,z=Math.max(3,Math.ceil(Kt/E));for(let st=0;st<z;st++){de=st/z;let $=D-.34*Math.sin(de*2.4)*(1-et)+Me*de*de,ut=Math.cos($);A.set(Math.cos(qt)*ut,Math.sin($),Math.sin(qt)*ut),Vt+=A.x*Kt/z,ge+=A.y*Kt/z,lt+=A.z*Kt/z;let mt=de*Kt;if(mt>=Ht&&(Ht+=.19/W,H(Vt,ge,lt,A,1.05-.25*de,.15+de*.85)),mt>=Jt){Jt+=.15/W,R=-R;let Y=Math.min(.62,(1-de)*Kt*.6+.1);L.crossVectors(C,A).normalize().multiplyScalar(R),F.copy(A).multiplyScalar(.72).addScaledVector(L,.78+x()*.15),F.y-=.06+x()*.1,F.normalize();for(let Z=.03;Z<Y;Z+=.23/W)H(Vt+F.x*Z,ge+F.y*Z,lt+F.z*Z,F,.95-.35*(Z/Y)*(Y>.3?1:.4),.2+de*.8)}if(st>z*.5&&x()<.2){let Y=q(Vt,ge,lt);I.setFromUnitVectors(S,A),B.setFromAxisAngle(S,(x()-.5)*.5),I.multiply(B),y.push(Vt,ge+.045,lt,.62+x()*.62),T.push(I.x,I.y,I.z,I.w),b.push(x(),.15+de*.85,x(),Y[4]),v.push(Y[0],Y[1],Y[2],Y[3])}}H(Vt,ge,lt,A,.85,1)}}for(let k=0;k<9;k++){let et=k*2.4;H(Math.cos(et)*.015,l.y1-.42+k*.035,Math.sin(et)*.015,F.set(Math.cos(et)*.55,.9,Math.sin(et)*.55).normalize(),.7,.4)}let pt=(k,et,rt,Ct,yt,Yt)=>{for(let[Kt,D]of[["iPos",et],["iQuat",rt],["iData",Ct],["iLight",yt]])k.setAttribute(Kt,new Be(new Float32Array(D),4));k.instanceCount=et.length/4;let qt=new Nt(k,Yt);return qt.frustumCulled=!1,this.group.add(qt),qt};this.sprigs=m.length/4;let Rt=_v(n.tier>=2?n.touch?38:46:n.tier?34:24,n.tier>=2?n.touch?.0152:.0135:.02),jt=Array.from({length:qs+1},()=>[[],[],[],[]]);for(let k=0;k<this.sprigs;k++){let et=m[k*4],rt=m[k*4+1],Ct=m[k*4+2],yt=rt>l.y1-1||Math.hypot(et,Ct)<.3,Yt=jt[yt?qs:Math.floor((Math.atan2(et,Ct)+Pt)%Pt/(Pt/qs))%qs];[m,g,_,M].forEach((qt,Kt)=>Yt[Kt].push(...qt.slice(k*4,k*4+4)))}this.slices=jt.map((k,et)=>{let rt=new Mn;for(let yt of["position","normal","aT"])rt.setAttribute(yt,Rt.attributes[yt]);let Ct=pt(rt,...k,this.needles);return Ct.userData.at=et<qs?(et+.5)/qs*Pt:null,Ct});let K=new Cn(.105,n.tier>=3&&!n.touch?2:1),ht=K.attributes.position;for(let k=0;k<ht.count;k++){let et=ht.getX(k),rt=ht.getY(k),Ct=ht.getZ(k),yt=1+.16*Math.sin(et*60)*Math.cos(Ct*47);ht.setXYZ(k,et*.78*yt,Math.max(-.012,rt*.62*yt),Ct*1.35*yt)}let It=K.attributes.normal,zt=dt();for(let k=0;k<ht.count;k++)zt.set(ht.getX(k)/.61,ht.getY(k)/.38,ht.getZ(k)/1.82).normalize(),It.setXYZ(k,zt.x,zt.y,zt.z);let xt=new Mn;xt.setAttribute("position",ht),xt.setAttribute("normal",K.attributes.normal),this.snowMesh=pt(xt,y,T,b,v,this.snowMat),this.plants=[...this.slices.map(k=>[k,.45,.13]),[this.snowMesh,0,.15]].map(([k,et,rt])=>{let Ct=k.geometry.attributes;return{m:k,len:et,rad:rt,pos:Ct.iPos.array.slice(),data:Ct.iData.array.slice(),quat:Ct.iQuat.array,bent:!1}}),this.clumps=y;let kt=[];for(let k=0;k<=14;k++){let et=ae(l.y0+.12,l.y1-.35,k/14);kt.push(new it(Math.max(.02,this.radius(et)*.44-.05),et))}let Ce=new Nt(new Hn(kt,20),new we({side:xe,uniforms:{...bt,uC:{value:wt(o.dark).lerp(wt(o.main),.35)}},vertexShader:"varying float vD; varying vec3 vQ; void main(){ vQ = position; vec4 mv = modelViewMatrix * vec4(position, 1.); vD = length(mv.xyz); gl_Position = projectionMatrix * mv; }",fragmentShader:nn+`varying float vD; varying vec3 vQ; uniform vec3 uC, uGlow; uniform float uGlowK; uniform sampler2D uNoise; void main(){ float a = atan(vQ.x, vQ.z); float n = texture2D(uNoise, vec2(a * 1.3, vQ.y * .55)).g * texture2D(uNoise, vec2(a * 5., vQ.y * .9)).r; 
        vec3 c = mix(uC, vec3(dot(uC, vec3(.33))), .35) * (.3 + 1.2 * n);
        // Lights deep inside, half hidden: a soft glow on the inner boughs, and a few small points.
        float in1 = texture2D(uNoise, vec2(a * .8, vQ.y * .16 + .3)).r; c += (uC * 2.2 + .012) * uGlow * uGlowK * sst(.3, .75, in1) * 1.1;
        vec2 g = vec2(a * 3.1831, vQ.y * 2.6), id = floor(g); float r = h11(dot(id, vec2(12.7, 57.3))); vec2 q = fract(g) - .5 - (vec2(h11(r * 71.), h11(r * 37.)) - .5) * .6; float p = step(.42, r) * exp(-dot(q, q) * mix(22., 80., h11(r * 19.))); c += uGlow * uGlowK * p * (.55 + .45 * sin(uTime * (.6 + r) + r * 40.)) * 1.1;
        gl_FragColor = vec4(fogged(c, vD), 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}));this.group.add(Ce);let Gt=[];for(let k=0;k<=26;k++){let et=ae(l.y0-.02,l.y1,k/26);Gt.push(new it(this.radius(et)*(.86+.14*(k%2)),et))}let re=new Nt(new Hn(Gt,22),new mn({colorWrite:!1,depthWrite:!1,side:xe}));re.castShadow=!0;let ce=re.geometry.attributes.position,j=Ne(3);for(let k=0;k<ce.count;k++){let et=.86+j()*.26;ce.setX(k,ce.getX(k)*et),ce.setZ(k,ce.getZ(k)*et)}return this.group.add(re),this.trunk(),this.lights(d),this.garland(t.garland,n),this.topper(t.topper),this.mainGlow=this.glow.clone(),this.setStrips(t.strips||[]),this.group.add(this.strips.group),this}setStrips(t){var n;this.strips.build(t,this.q);let e=t.length>0&&this.q.tier>0;for(let s of[this.needles,this.snowMat])!!((n=s.defines)!=null&&n.STRIPS)!==e&&(s.defines=e?{STRIPS:1}:{},s.needsUpdate=!0);if(e)for(let s of this.plants)s.m.geometry.setAttribute("iGlow",new Be(this.strips.spill(s.pos),4));this.blend()}tintStrips(t){this.strips.tint(t),this.blend()}blend(){let t=this.strips,e=Math.min(.75,t.power*.25);this.glow=this.lightsOn?this.mainGlow.clone().lerp(t.avg,e):t.power?t.avg.clone():this.mainGlow.clone(),this.lit=this.lightsOn||t.power>0,bt.uGlow.value.copy(this.glow)}setSnowy(t){this.snowy=t;let e=t?this.frost:this.frost>.5?this.frost*.8:0;this.needles.uniforms.uFrost.value=e*.9,this.snowMat.uniforms.uAmt.value=e}trunk(){let t=Xe(Sn(128,256,(f,d,p)=>{let x=Ne(5);f.fillStyle="#4a3020",f.fillRect(0,0,d,p);for(let m=0;m<420;m++)f.fillStyle=x()>.5?"rgba(20,11,6,.4)":"rgba(140,96,62,.28)",f.fillRect(x()*d,x()*p,1+x()*4,14+x()*46)}),{srgb:!0,repeat:[2,1]}),e=new Nt(new ne(.13,.19,1.3,14),new ie({map:t,bumpMap:t,bumpScale:2,roughness:.95}));e.position.y=.6,e.castShadow=!0,this.group.add(e);let n=Sn(256,128,(f,d,p)=>{f.fillStyle="#4b2d14",f.fillRect(0,0,d,p);let x=16,m=12;for(let g=0;g<p/m;g++)for(let _=0;_<d/x;_++){let M=(_+g)%2,y=_*x,T=g*m,b=f.createLinearGradient(y,T,y,T+m),v=M?["#e0b070","#b67c3c","#6b431d"]:["#a4703a","#84562a","#4b2d14"];b.addColorStop(0,v[2]),b.addColorStop(.35,v[0]),b.addColorStop(.7,v[1]),b.addColorStop(1,v[2]),f.fillStyle=b,f.beginPath(),(f.roundRect||f.rect).call(f,y-(M?1.5:-1.5),T+.7,x+(M?3:-3),m-1.4,4),f.fill()}}),s=Xe(n,{srgb:!0,repeat:[5,1]}),r=Xe(n,{repeat:[5,1]}),a=[[.4,0],[.47,.03],[.55,.3],[.58,.46],[.56,.47],[.5,.42]].map(([f,d])=>new it(f,d)),o=new Nt(new Hn(a,40),new ie({map:s,bumpMap:r,bumpScale:4,roughness:.62,side:xe}));o.castShadow=o.receiveShadow=!0;let c=Array.from({length:121},(f,d)=>{let p=d/120*Pt;return dt(Math.cos(p)*(.575+.012*Math.sin(p*30)),.47+.014*Math.cos(p*30),Math.sin(p)*(.575+.012*Math.sin(p*30)))}),l=new Nt(new jn(new Rn(c,!0),160,.026,7,!0),new ie({color:"#c08a48",roughness:.55}));l.castShadow=!0;let h=new Nt(new Tn(.54,24).rotateX(-Math.PI/2),new ie({color:"#2a1a10",roughness:1}));h.position.y=.42;let u=new Nt(new ne(.556,.522,.11,48,1,!0),new ie({color:/^#[0-9a-f]{6}$/i.test(this.sash||"")?this.sash:this.mood.sash,roughness:.42,metalness:.15,side:xe}));u.position.y=.24,this.group.add(o,l,h,u)}lights(t){if(!this.lightsOn)return;let e=this.bulbSize,n=new Mn,s=new Cn(.03*e,1);n.setAttribute("position",s.attributes.position),n.setAttribute("normal",s.attributes.normal);let r=[],a=[],o=[];for(let l of t)r.push(...l.p,1),a.push(l.c.r,l.c.g,l.c.b,1),o.push(l.ph,l.u);n.setAttribute("iPos",new Be(new Float32Array(r),4)),n.setAttribute("iCol",new Be(new Float32Array(a),4)),n.setAttribute("iTw",new Be(new Float32Array(o),2)),n.instanceCount=t.length;let c=new Nt(n,new we({uniforms:bt,vertexShader:nn+_l+"attribute vec4 iPos, iCol; attribute vec2 iTw; varying vec3 vC; varying vec3 vN, vV; void main(){ vec3 p = position * vec3(1., 1.35, 1.) + sway(iPos.xyz, .9, iTw.x * 6.28); vec4 mv = modelViewMatrix * vec4(p, 1.); vN = normalMatrix * normal; vV = -mv.xyz; float t = twinkle(iTw.x, iTw.y); vC = iCol.rgb * iCol.rgb * (.25 + 11. * t) + vec3(1., .9, .75) * t * 1.6; gl_Position = projectionMatrix * mv; }",fragmentShader:`varying vec3 vC, vN, vV; void main(){ float f = max(0., dot(normalize(vN), normalize(vV))); gl_FragColor = vec4(vC * (.35 + .9 * f * f), 1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));c.frustumCulled=!1,this.group.add(c),this.halo=kn(t.map(l=>({p:l.p,s:.42*(.55+.45*e),c:l.c,a:.5,ph:l.ph,u:l.u}))),this.halo.material.uniforms.uK.value=this.lowGlow?.4:1,this.group.add(this.halo)}garland(t,e){if(!t||t==="none")return;let n=this.shape,s=[],r=4.3,a=260;for(let M=0;M<=a;M++){let y=M/a,T=ae(n.y0+.34,n.y1-.5,y),b=-y*Pt*r+1,v=Math.pow(Math.abs(Math.sin(y*r*Math.PI*3.5)),1.4),S=T-v*.13*(1-y*.6);s.push(dt(Math.cos(b),0,Math.sin(b)).multiplyScalar(this.radius(S)+(t==="ribbon"?.05:.07)).setY(S))}let o=new Rn(s);if(t==="ribbon"){let M=s.map(b=>dt(b.x,this.radius(b.y)*1.7,b.z).normalize().cross(dt(b.x,0,b.z).normalize()).cross(dt(b.x,0,b.z).normalize()).negate().lerp(dt(0,1,0),.4).normalize()),y=Xe(Sn(64,64,b=>{b.fillStyle=this.mood.band,b.fillRect(0,0,64,64),b.fillStyle="#e8bd66",b.fillRect(3,0,5,64),b.fillRect(56,0,5,64),b.globalAlpha=.25,b.fillStyle="#fff";for(let v=0;v<64;v+=2)b.fillRect(0,v,64,1)}),{srgb:!0,repeat:[1,60]}),T=new Nt(Kr(s,.17,{up:M,cup:.18}),new ke({map:y,roughness:.5,metalness:.15,sheen:1,sheenColor:wt("#ff9db0"),sheenRoughness:.35,side:xe}));T.castShadow=!0,this.group.add(T);return}let c=t==="gold-beads"||t==="silver-beads",l=t==="marigold",h=t==="popcorn",u=t==="mirchi",f=l?116:u?130:h?170:210,d,p;l?(d=bl(e.tier>=2?1:.6),p=Ge(new ie({vertexColors:!0,roughness:.75,side:xe}),{sss:"#ffb03a",amount:.6,noflip:!0})):h?(d=wv(),p=Ge(new ie({vertexColors:!0,roughness:.85}),{sss:"#fff0cc",amount:.5,noflip:!0})):u?(d=Tv(e.tier>=2?9:6).scale(1.4,1.4,1.4),p=new ke({vertexColors:!0,roughness:.28,clearcoat:1,clearcoatRoughness:.2})):(d=new De(c?.034:.038,e.tier>=2?e.touch?10:12:8,e.tier>=2?e.touch?7:9:6),p=c?new ie({color:t==="silver-beads"?"#e6ecf6":"#f0b953",metalness:1,roughness:.16}):new ke({color:"#f6efe9",roughness:.24,metalness:.05,clearcoat:1,iridescence:.8,iridescenceIOR:1.6}));let x=new gn(d,p,f),m=new Oe,g=wt(),_=Ne(8);for(let M=0;M<f;M++){let y=o.getPointAt(M/(f-1));m.position.copy(y),u?m.rotation.set((_()-.5)*.7,_()*6,(_()-.5)*.7):m.rotation.set(_()*6,_()*6,_()*6),m.scale.setScalar(l||h||u?.85+_()*.35:M%7===0?1.55:1),m.updateMatrix(),x.setMatrixAt(M,m.matrix),l&&x.setColorAt(M,g.set(M%3===0?"#ffc21a":M%3===1?"#ff8a0c":"#ff6a08"))}this.group.add(x)}topper(t){let e=new Te,n=this.shape.y1;e.position.y=n+.2,this.topY=n+.32;let s=!!this.mood.cold,r=new ie({color:s?"#dfe9fb":"#ffc861",metalness:1,roughness:.17,emissive:s?"#6fa4ff":"#ff9d2a",emissiveIntensity:.85});this.starMat=r;let a=(c,l=r,h=0,u=0,f=0)=>{let d=new Nt(c,l);return d.position.set(h,u,f),d.castShadow=!0,e.add(d),d};if(t==="halo"){let c=[.4,.29,.19].map((l,h)=>{let u=a(new xn(l,.022-h*.004,12,72));return u.rotation.set(h*.9,h*.7,0),u});a(new Us(.1),new ie({color:"#fff",emissive:s?"#a8ccff":"#ffd48a",emissiveIntensity:5})),e.position.y+=.22,this.spin.push(l=>c.forEach((h,u)=>{h.rotation.x=l*(.4+u*.25)+u,h.rotation.y=l*(.3+u*.2)}))}else if(t==="crescent"){let c=new zn;{let x=Math.acos(.5882352941176472),m=Math.PI-Math.acos((.17*.17+.33*.33-.4*.4)/(2*.17*.33)),g=40;for(let _=0;_<=g;_++){let M=x+(Pt-2*x)*_/g;_?c.lineTo(Math.cos(M)*.4,Math.sin(M)*.4):c.moveTo(Math.cos(M)*.4,Math.sin(M)*.4)}for(let _=1;_<g;_++){let M=Pt-m-(Pt-2*m)*_/g;c.lineTo(.17+Math.cos(M)*.33,Math.sin(M)*.33)}c.closePath()}let l=new Qn(c,{depth:.05,bevelEnabled:!0,bevelThickness:.03,bevelSize:.014,bevelSegments:4,curveSegments:40});l.center();let h=a(l);h.rotation.z=.5;let u=a(Kf(.13,.05,.05),r,.15,.02);e.position.y+=.26,this.spin.push((f,d,p)=>{e.rotation.y=p+Math.sin(f*.5)*.55,u.rotation.y=f*1.4})}else if(t==="diya"){let c=Ge(new ie({color:"#b5562a",roughness:.7}),{sss:"#ff8a4a",amount:.4}),l=[[0,-.17],[.13,-.17],[.16,-.14],[.12,-.11],[.26,0],[.33,.1],[.3,.1],[.22,.02],[0,-.03]].map(([x,m])=>new it(x,m)),h=new Hn(l,40),u=h.attributes.position;for(let x=0;x<u.count;x++){let m=u.getX(x),g=u.getZ(x),_=Math.atan2(g,m),M=1+.42*Math.pow(Math.max(0,Math.cos(_-Math.PI/2)),7)*gl(.12,.3,Math.hypot(m,g));u.setX(x,m*M),u.setZ(x,g*M)}h.computeVertexNormals(),a(h,c),a(new Tn(.25,28).rotateX(-Math.PI/2),new ke({color:"#e09a2a",roughness:.05,transparent:!0,opacity:.85}),0,.055);let f=new gn(new De(.018,8,6),r,18),d=new Oe;for(let x=0;x<18;x++){let m=x/18*Pt;d.position.set(Math.cos(m)*.29,.02,Math.sin(m)*.29),d.updateMatrix(),f.setMatrixAt(x,d.matrix)}e.add(f);let p=Ml(.46);p.position.set(0,.07,.24),e.add(p),this.flames.push(p),e.position.y+=.1}else if(t==="disco"){let c=[],l=new Ke(1,1),h=new gn(l,new ie({color:"#f2f6ff",metalness:1,roughness:.04}),420),u=new Oe,f=0;for(let d=0;d<17;d++){let p=(d+.5)/17*Math.PI,x=Math.max(1,Math.round(Math.sin(p)*34));for(let m=0;m<x&&f<420;m++){let g=m/x*Pt,_=dt(Math.sin(p)*Math.cos(g),Math.cos(p),Math.sin(p)*Math.sin(g));u.position.copy(_).multiplyScalar(.33),u.lookAt(_.multiplyScalar(2)),u.rotateX((Ev(f)-.5)*.12),u.scale.set(.057,.057,1),u.updateMatrix(),h.setMatrixAt(f++,u.matrix)}}h.count=f,e.add(h),a(new De(.325,20,14),new ie({color:"#1b1e28",roughness:.6})),a(new ne(.05,.06,.08,14),r,0,.35),e.position.y+=.24,this.spin.push(d=>{e.rotation.y=d*.8})}else if(t==="snowflake"){let c=new ke({color:"#eaf5ff",roughness:.12,metalness:.1,clearcoat:1,iridescence:1,iridescenceIOR:1.4,emissive:"#8fc4ff",emissiveIntensity:.7}),l=new Te;for(let h=0;h<6;h++){let u=new Te,f=(d,p,x,m,g)=>{let _=new Nt(new Xt(p,d,.045),c);_.position.set(x,m,0),_.rotation.z=g,_.castShadow=!0,u.add(_)};f(.46,.042,0,.23,0);for(let[d,p]of[[.2,.15],[.32,.12]])for(let x of[-1,1])f(p,.032,x*p*.36,d+p*.33,-x*.85);u.rotation.z=h*Math.PI/3,l.add(u)}l.position.y=.28,e.add(l),this.spin.push((h,u,f)=>{l.rotation.y=f+Math.sin(h*.5)*.5,l.rotation.z=h*.12})}else if(t==="heart"){let c=new zn;c.moveTo(0,-.34),c.bezierCurveTo(-.14,-.2,-.4,-.04,-.4,.16),c.bezierCurveTo(-.4,.36,-.12,.4,0,.2),c.bezierCurveTo(.12,.4,.4,.36,.4,.16),c.bezierCurveTo(.4,-.04,.14,-.2,0,-.34);let l=new Qn(c,{depth:.08,bevelEnabled:!0,bevelThickness:.07,bevelSize:.05,bevelSegments:5,curveSegments:18});l.center();let h=a(l,new ke({color:"#e01238",roughness:.12,metalness:.25,clearcoat:1,emissive:"#ff2450",emissiveIntensity:.55}),0,.3);this.spin.push((u,f,d)=>{let p=u*1.15*Pt*.5,x=1+.05*Math.max(0,Math.sin(p))+.07*Math.pow(Math.max(0,Math.sin(p+.9)),6);h.scale.setScalar(x),h.rotation.y=d+Math.sin(u*.45)*.35})}else if(t==="crown"){let c=a(new ne(.3,.27,.12,40,1,!0),r,0,.1);r.side=xe,c.castShadow=!0;let l=["#e0183c","#1f7dff","#18b36a"].map(h=>new ke({color:h,roughness:.05,clearcoat:1,emissive:h,emissiveIntensity:.6}));for(let h=0;h<8;h++){let u=h/8*Pt,f=a(new ci(.085,.27,4),r,Math.cos(u)*.3,.28,Math.sin(u)*.3);f.scale.z=.35,f.rotation.set(0,-u+Math.PI/2,0),a(new De(.035,12,8),r,Math.cos(u)*.31,.43,Math.sin(u)*.31),a(new Us(.042),l[h%3],Math.cos(u)*.3,.11,Math.sin(u)*.3)}this.spin.push(h=>{e.rotation.y=h*.35})}else{let c=a(Kf(.46,.19,.13));c.position.y=.24,this.spin.push((l,h,u)=>{c.rotation.y=u+Math.sin(l*.45)*.32})}let o=a(new ne(.03,.075,.3,14),r,0,-.1);o.position.y=-.12-(e.position.y-(n+.2)),this.glare=kn([{p:[0,t==="diya"?.35:.24,0],s:3.4,c:wt(s?"#a9caff":"#ffbd66"),a:1.5,u:-1}],1),this.glare.material.uniforms.uK.value=this.lowGlow?.16:1,(t==="heart"||t==="crown")&&(this.glare.material.uniforms.uNear.value=-.42),e.add(this.glare),this.group.add(e),this.top=e}update(t,e,n){for(let s of this.spin)s(t,e,n)}face(t,e){for(let n of this.slices||[]){let s=n.userData.at;n.visible=s===null||t===null||e>.42||Math.cos(s-t)>-.42}}press(t){let e=dt(),n=new Ze;for(let s of this.plants||[]){let{pos:r,data:a,quat:o,len:c,rad:l}=s,h=s.m.geometry.attributes,u=h.iPos.array,f=h.iData.array,d=!1;s.bent&&(u.set(r),f.set(a));for(let{p,n:x,t:m,b:g,hw:_,hh:M}of t)for(let y=0;y<r.length;y+=4){let T=r[y]-p.x,b=r[y+1]-p.y,v=r[y+2]-p.z;if(T*T+b*b+v*v>1.1)continue;let S=T*x.x+b*x.y+v*x.z;if(S<-.7)continue;let C=r[y+3],A=c*C,L=l*C,O=0,I=0,F=0;A&&(e.set(0,0,1).applyQuaternion(n.fromArray(o,y)),O=e.dot(x)*A,I=e.dot(m)*A,F=e.dot(g)*A);let B=T*m.x+b*m.y+v*m.z,q=T*g.x+b*g.y+v*g.z;if(Math.min(B,B+I)-L>_||Math.max(B,B+I)+L<-_||Math.min(q,q+F)-L>M||Math.max(q,q+F)+L<-M)continue;let H=Math.max(S,S+O)+L+.035;H<=0||(u[y]=r[y]-x.x*H,u[y+1]=r[y+1]-x.y*H,u[y+2]=r[y+2]-x.z*H,f[y+1]=a[y+1]*.15,d=!0)}(d||s.bent)&&(h.iPos.needsUpdate=h.iData.needsUpdate=!0),s.bent=d}}},Ev=i=>{let t=Math.sin(i*12.9898)*43758.5453;return t-Math.floor(t)};function Kf(i,t,e){let n=[],s=Array.from({length:10},(a,o)=>{let c=o*Math.PI/5+Math.PI/2,l=o%2?t:i;return[Math.cos(c)*l,Math.sin(c)*l,0]});for(let a=0;a<10;a++){let o=s[a],c=s[(a+1)%10];n.push(...o,...c,0,0,e,...c,...o,0,0,-e)}let r=new Se;return r.setAttribute("position",new Lt(n,3)),r.setAttribute("uv",new Lt(new Array(n.length/3*2).fill(0),2)),r.computeVertexNormals(),r}function bl(i=1){let t=[],e=[],n=[],s=[],r=Ne(2),a=[[.012,.9,6],[.024,.62,9],[.036,.34,11],[.044,.06,12],[.04,-.3,10]].map(([c,l,h])=>[c,l,Math.round(h*i)]);for(let[c,l,h]of a)for(let u=0;u<h;u++){let f=u/h*Pt+r()*.5,d=dt(Math.cos(f)*Math.cos(l),Math.sin(l),Math.sin(f)*Math.cos(l)),p=dt(-Math.sin(f),0,Math.cos(f)),x=d.clone().multiplyScalar(c*.6),m=.045+r()*.014,g=.021,_=t.length/3;for(let M=0;M<3;M++){let y=M/2,T=x.clone().addScaledVector(d,m*y);T.y+=Math.sin(y*2.6)*.007;for(let b of[-1,1]){let v=T.clone().addScaledVector(p,b*g*(.45+.75*y)*(M===2?.8:1));v.y+=(r()-.5)*.008*y,t.push(v.x,v.y,v.z),n.push(d.x,d.y,d.z);let S=.45+.6*y;e.push(S,S*(.8+.2*y),S)}}for(let M=0;M<2;M++)s.push(_+M*2,_+M*2+1,_+M*2+2,_+M*2+1,_+M*2+3,_+M*2+2)}let o=new Se;return o.setAttribute("position",new Lt(t,3)),o.setAttribute("normal",new Lt(n,3)),o.setAttribute("color",new Lt(e,3)),o.setIndex(s),o}function wv(){let i=new Cn(.05,2),t=i.attributes.position,e=[];for(let n=0;n<t.count;n++){let s=dt().fromBufferAttribute(t,n).normalize(),r=Math.pow(Math.abs(Math.sin(s.x*3.1+1)*Math.cos(s.y*3.4)+Math.sin(s.z*3.7+2)*.6),.7),a=.034+.028*r;t.setXYZ(n,s.x*a,s.y*a,s.z*a),e.push(...r<.35?[.95,.66,.22]:[1,.95,.83])}return i.setAttribute("color",new Lt(e,3)),i.computeVertexNormals(),i}function Tv(i){let t=[],e=[],n=[],r=[.62,.012,.01],a=[.08,.3,.04];for(let c=0;c<=9;c++){let l=c/9,h=l<.16,u=.05-l*.21,f=h?.006:.021*Math.pow(Math.max(0,1-(l-.16)/.84),.6)+8e-4,d=.05*l*l;for(let p=0;p<i;p++){let x=p/i*Pt;t.push(d+Math.cos(x)*f,u,Math.sin(x)*f),e.push(...h?a:r)}if(c)for(let p=0;p<i;p++){let x=(c-1)*i+p,m=(c-1)*i+(p+1)%i;n.push(x,m,x+i,m,m+i,x+i)}}let o=new Se;return o.setAttribute("position",new Lt(t,3)),o.setAttribute("color",new Lt(e,3)),o.setIndex(n),o.computeVertexNormals(),o}var El={uCube:{value:null},uCubeK:{value:1}},xh=new Map,Ie=(i,t)=>{if(!xh.has(i)){let e=t();e!=null&&e.userData&&(e.userData.keep=!0),xh.set(i,e)}return xh.get(i)},vh=(i="#ffffff",{ior:t=1.5,density:e=1.2,glow:n=0}={})=>Ie(`glass${i}${t}${e}${n}`,()=>new we({uniforms:{...bt,...El,uTint:{value:wt(i)}},vertexShader:`varying vec3 vN, vW; varying float vD; void main(){ vec4 p = vec4(position, 1.); vec3 n = normal;
    #ifdef USE_INSTANCING
    p = instanceMatrix * p; n = mat3(instanceMatrix) * n;
    #endif
    p = modelMatrix * p; vW = p.xyz; vN = normalize(mat3(modelMatrix) * n); vec4 mv = viewMatrix * p; vD = length(mv.xyz); gl_Position = projectionMatrix * mv; }`,fragmentShader:nn+`varying vec3 vN, vW; varying float vD; uniform samplerCube uCube; uniform vec3 uTint, uKeyDir, uKeyCol; uniform float uCubeK;
    void main(){ vec3 V = normalize(vW - cameraPosition), N = normalize(vN); if (dot(N, V) > 0.) N = -N; float c = -dot(N, V);
      float F = .04 + .96 * pow(1. - c, 5.); float e = 1. / ${t.toFixed(3)};
      vec3 r = reflect(V, N), T = vec3(textureCube(uCube, refract(V, N, e * 1.018)).r, textureCube(uCube, refract(V, N, e)).g, textureCube(uCube, refract(V, N, e * .982)).b);
      vec3 inner = textureCube(uCube, reflect(refract(V, N, e), -N)).rgb; float thick = c * ${e.toFixed(2)};
      vec3 absb = exp(-(1. - uTint) * thick * 2.6); vec3 col = (T * .85 + inner * .28) * absb * uCubeK + textureCube(uCube, r).rgb * F * 1.6 * uCubeK;
      col += uKeyCol * pow(max(0., dot(r, uKeyDir)), 420.) * 9. + uTint * ${n.toFixed(2)} * (.4 + .6 * c);
      gl_FragColor = vec4(fogged(col, vD), 1.);
#include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`})),_h=()=>Ie("shell",()=>new we({transparent:!0,depthWrite:!1,uniforms:{...bt,...El},vertexShader:Av(),fragmentShader:`varying vec3 vN, vW; uniform samplerCube uCube; uniform vec3 uKeyDir, uKeyCol; void main(){ vec3 V = normalize(vW - cameraPosition), N = normalize(vN); float F = .05 + .95 * pow(1. - abs(dot(N, V)), 3.5); vec3 r = reflect(V, N);
    vec3 c = textureCube(uCube, r).rgb * F * 1.3 + uKeyCol * pow(max(0., dot(r, uKeyDir)), 300.) * 6.; float a = clamp(F * .55 + max(c.r, c.g) * .4, 0., 1.); gl_FragColor = vec4(c, a);
#include <tonemapping_fragment>
    #include <colorspace_fragment>
    }`}));function Av(){return`varying vec3 vN, vW; void main(){ vec4 p = vec4(position, 1.); vec3 n = normal;
  #ifdef USE_INSTANCING
  p = instanceMatrix * p; n = mat3(instanceMatrix) * n;
  #endif
  p = modelMatrix * p; vW = p.xyz; vN = normalize(mat3(modelMatrix) * n); gl_Position = projectionMatrix * viewMatrix * p; }`}var _n=(i,t)=>Ie("std"+i,()=>new ie(t)),Ys=()=>_n("gold",{color:"#f3bd58",metalness:1,roughness:.2}),yh=()=>_n("silver",{color:"#e8edf5",metalness:1,roughness:.14}),Qf=[{id:"velvet",name:"Crimson velvet",base:"#7a0f1f",accent:"#f0bd62"},{id:"midnight",name:"Midnight stars",base:"#13244f",accent:"#e9d29a"},{id:"marigold",name:"Banarasi silk",base:"#c25a0c",accent:"#ffd277"},{id:"candy",name:"Candy stripe",base:"#f6efe6",accent:"#c4202f"},{id:"linen",name:"Pahadi wool",base:"#24503f",accent:"#efe4c8"},{id:"obsidian",name:"Kintsugi black",base:"#15151b",accent:"#f0b84e"}],Qr=[{id:"gold",name:"Gold",main:"#e2a83c"},{id:"ivory",name:"Ivory",main:"#f3ead9"},{id:"ruby",name:"Ruby",main:"#c01a2c"},{id:"ice",name:"Ice",main:"#a9cbf4"},{id:"emerald",name:"Emerald",main:"#157a5a"},{id:"marigold",name:"Marigold",main:"#f68b0e"}];function Rv(i,t){let e=Qf.find(d=>d.id===i)||Qf[0],n=Ne(i.length*77),s=t/256,r=[0,1,2].map(()=>{let d=document.createElement("canvas");d.width=d.height=t;let p=d.getContext("2d");return p.scale(s,s),p}),[a,o,c]=r,l={velvet:[.9,0],midnight:[.55,.05],marigold:[.42,.25],candy:[.3,0],linen:[.92,0],obsidian:[.2,.75]}[i],h=(d,p)=>`rgb(0,${Math.round(d*255)},${Math.round(p*255)})`;a.fillStyle=e.base,a.fillRect(0,0,256,256),o.fillStyle=h(...l),o.fillRect(0,0,256,256),c.fillStyle="#808080",c.fillRect(0,0,256,256);let u=d=>{a.fillStyle=a.strokeStyle=e.accent,o.fillStyle=o.strokeStyle=h(.22,1),c.fillStyle=c.strokeStyle="#b8b8b8",r.forEach(d)},f=(d,p,x,m,g=5,_=.42)=>{d.beginPath();for(let M=0;M<g*2;M++){let y=M*Math.PI/g-Math.PI/2,T=M%2?m*_:m;d.lineTo(p+Math.cos(y)*T,x+Math.sin(y)*T)}d.closePath(),d.fill()};if(i==="velvet"){for(let d=0;d<2600;d++)a.fillStyle=n()>.5?"rgba(255,90,110,.05)":"rgba(20,0,5,.09)",a.fillRect(n()*256,n()*256,1,2+n()*4);for(let d=0;d<8;d++)for(let p=0;p<8;p++)u(x=>{let m=p*32+d%2*16+8,g=d*32+16;(p+d)%3?(x.beginPath(),x.arc(m,g,2.6,0,Pt),x.fill()):f(x,m,g,7,8,.36)})}else if(i==="midnight"){let d=a.createLinearGradient(0,0,256,256);d.addColorStop(0,"#1b3472"),d.addColorStop(1,"#0b1636"),a.fillStyle=d,a.fillRect(0,0,256,256);let p=Array.from({length:34},()=>[n()*256,n()*256,1.2+n()*n()*8]);u(x=>{p.forEach(([m,g,_])=>_>4?f(x,m,g,_,4,.22):(x.beginPath(),x.arc(m,g,_*.5,0,Pt),x.fill())),x.lineWidth=.7,x.globalAlpha=.6,x.beginPath(),p.slice(0,14).forEach(([m,g],_)=>_%5?x.lineTo(m,g):x.moveTo(m,g)),x.stroke(),x.globalAlpha=1})}else if(i==="marigold"){for(let p=0;p<256;p+=2)a.fillStyle=p%4?"rgba(255,200,90,.10)":"rgba(90,20,0,.12)",a.fillRect(0,p,256,1);let d=(p,x,m,g,_)=>{p.save(),p.translate(x,m),p.scale(g*_,g),p.beginPath(),p.moveTo(0,14),p.bezierCurveTo(-13,12,-14,-4,-4,-10),p.bezierCurveTo(2,-14,10,-12,9,-5),p.bezierCurveTo(8,-1,3,-2,4,-5),p.bezierCurveTo(-2,-4,12,6,0,14),p.fill(),p.lineWidth=1;for(let M=0;M<7;M++)p.beginPath(),p.arc(-13+M*.6,10-M*4.2,1.3,0,Pt),p.fill();p.restore()};u(p=>{for(let x=0;x<5;x++)for(let m=0;m<5;m++)d(p,m*51.2+x%2*25.6+13,x*51.2+25,1.05,x%2?-1:1);p.lineWidth=2;for(let x of[4,252])p.beginPath(),p.moveTo(0,x),p.lineTo(256,x),p.stroke()})}else if(i==="candy")for(let[d,p]of[[a,e.accent],[c,"#a0a0a0"]]){d.fillStyle=p,d.save(),d.translate(128,128),d.rotate(-Math.PI/4);for(let x=-256;x<256;x+=45.25)d.fillRect(x,-260,18,520),d.fillRect(x+25,-260,3.4,520);d.restore()}else if(i==="linen"){let d=(p,x,m,g)=>{p.fillStyle=x;for(let _=0;_<4;_++)p.fillRect(0,_*64+g,256,m),p.fillRect(_*64+g,0,m,256)};a.globalAlpha=.45,d(a,"#0f2f25",18,8),a.globalAlpha=.8,d(a,"#b2292e",5,40),a.globalAlpha=.75,d(a,e.accent,1.6,50),a.globalAlpha=1;for(let p=0;p<256;p+=3)for(let x=0;x<256;x+=3){let m=(x+p)/3%2;c.fillStyle=m?"#b0b0b0":"#505050",c.fillRect(x,p,2.4,2.4),a.fillStyle=m?"rgba(255,255,255,.06)":"rgba(0,0,0,.14)",a.fillRect(x,p,3,3)}}else{for(let p=0;p<46;p++){let x=n()*256,m=n()*256,g=c.createLinearGradient(x,m,x+40,m+30*(n()-.5));g.addColorStop(0,"rgba(255,255,255,.16)"),g.addColorStop(1,"rgba(0,0,0,.18)"),c.fillStyle=g,c.beginPath();for(let _=0;_<4;_++)c.lineTo(x+(n()-.5)*110,m+(n()-.5)*110);c.fill()}let d=[];for(let p=0;p<7;p++){let x=n()*256,m=p%2?0:n()*256,g=n()*1.6+.2,_=[[x,m]];for(let M=0;M<14;M++)g+=(n()-.5)*1.1,x+=Math.cos(g)*22,m+=Math.sin(g)*22,_.push([x,m]);d.push([_,.8+n()*2])}u(p=>d.forEach(([x,m])=>{p.lineWidth=m,p.lineJoin="round",p.beginPath(),x.forEach(([g,_])=>p.lineTo(g,_)),p.stroke()}))}return r.map(d=>d.canvas)}function Mh(i,t){return Ie("wrap"+i+t,()=>{let[e,n,s]=Rv(i,t>=2?512:256),r={map:Xe(e,{srgb:!0,aniso:8}),roughnessMap:Xe(n),metalnessMap:void 0,bumpMap:Xe(s),bumpScale:i==="linen"?1.2:i==="obsidian"?2.4:.8,roughness:1,metalness:1};r.metalnessMap=r.roughnessMap;let a=t>=1&&{velvet:{sheen:1,sheenRoughness:.4,sheenColor:wt("#ff5a70")},marigold:{sheen:.7,sheenRoughness:.3,sheenColor:wt("#ffce7a")},candy:{clearcoat:1,clearcoatRoughness:.08},linen:{sheen:.5,sheenRoughness:.8,sheenColor:wt("#a8d4bd")}}[i];return Ge(a?new ke({...r,...a}):new ie(r),{amount:.05,pool:.5})})}var jr=i=>Ie("satin"+i,()=>Ge(i>=1?new ke({color:"#fff",roughness:.33,metalness:.42,sheen:.22,sheenRoughness:.3,sheenColor:wt("#ffffff"),side:xe}):new ie({color:"#fff",roughness:.34,metalness:.35,side:xe}),{sss:"#ffffff",amount:.05,pool:.4})),Sl=class{constructor(t,e=!1){this.source=t,this.N=8,this.S=e?256:192,this.slots=new Map,this.c=document.createElement("canvas"),this.c.width=this.c.height=this.N*this.S,this.x=this.c.getContext("2d"),this.tex=Xe(this.c,{srgb:!0,aniso:8}),this.tex.userData={}}slot(t){if(this.slots.has(t))return this.slots.get(t);let e=this.slots.size%(this.N*this.N),n={u:e%this.N/this.N,v:1-(Math.floor(e/this.N)+1)/this.N,X:e%this.N*this.S,Y:Math.floor(e/this.N)*this.S};return this.slots.set(t,n),this.paint(n,null),this.source(t).then(s=>{if(!s)return;this.paint(n,s);let r=Math.max(.7,Math.min(1.9,s.img&&s.img.naturalWidth/s.img.naturalHeight||1));n.w=.92*Math.min(1,r),n.h=.92/Math.max(1,r),clearTimeout(this.st),this.st=setTimeout(()=>{var a;return(a=this.onshape)==null?void 0:a.call(this)},50)}).catch(()=>{}),n}refresh(){for(let[t,e]of[...this.slots])this.source(t).then(n=>n&&this.paint(e,n))}paint({X:t,Y:e},n){let s=this.x,r=this.S;s.clearRect(t,e,r,r),bh(s,t,e,r,n==null?void 0:n.img,n==null?void 0:n.meme),clearTimeout(this.t),this.t=setTimeout(()=>{var a;this.tex.needsUpdate=!0,(a=this.onpaint)==null||a.call(this)},40)}};function bh(i,t,e,n,s,r=!0){let a=s?Math.max(.7,Math.min(1.9,(s.naturalWidth||s.width||1)/(s.naturalHeight||s.height||1))):1,o=n*.92,c=a>=1?o:o*a,l=a>=1?o/a:o,h=t+(n-c)/2,u=e+(n-l)/2,f=n*.07;i.save(),i.fillStyle="#fbfaf6",i.fillRect(h,u,c,l),i.globalCompositeOperation="destination-out";let d=n*.062,p=n*.0185;for(let x=0,m=Math.round(c/d);x<=m;x++)for(let g of[u,u+l])i.beginPath(),i.arc(h+x*c/m,g,p,0,Pt),i.fill();for(let x=0,m=Math.round(l/d);x<=m;x++)for(let g of[h,h+c])i.beginPath(),i.arc(g,u+x*l/m,p,0,Pt),i.fill();if(i.globalCompositeOperation="source-over",i.beginPath(),i.rect(h+f,u+f,c-f*2,l-f*2),i.clip(),r)i.fillStyle="#d9dfe6",i.fillRect(h,u,c,l);else{let x=i.createRadialGradient(t+n/2,e+n*.42,4,t+n/2,e+n/2,n*.62);x.addColorStop(0,"#cfe3f0"),x.addColorStop(1,"#8db7d4"),i.fillStyle=x,i.fillRect(h,u,c,l)}if(s){let x=s.naturalWidth||s.width||120,m=s.naturalHeight||s.height||120,g=c-f*2,_=l-f*2,M=(r?Math.max:Math.min)(g/x,_/m)*(r?1:.92);i.drawImage(s,t+n/2-x*M/2,e+n/2-m*M/2,x*M,m*M)}i.restore()}var ta=i=>Ie("stamps",()=>{let t=new ie({map:i.tex,alphaTest:.5,roughness:.42,side:xe});return t.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 iCell;`).replace("#include <uv_vertex>",`#include <uv_vertex>
vMapUv = iCell + uv / ${i.N}.0;`),e.fragmentShader=e.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
diffuseColor.rgb *= 1.12;`)},t});var Zs=(i,t=32)=>new Hn(i.map(([e,n])=>new it(e,n)),t),cs=(i=0)=>{let t=new me;return t.add(new ne(.04,.046,.05,18,1),"#fff",nt(0,i-.065)),t.add(new xn(.022,.006,8,18),"#fff",nt(0,i-.02)),t.geometry()},Ks=(i,t,e=36,n=24)=>new De(i,e,n).translate(0,t,0),Cv=()=>{let i=(t,e)=>Sn(512,256,(n,s,r)=>{n.fillStyle=t,n.fillRect(0,0,s,r),n.strokeStyle=n.fillStyle=e,n.lineWidth=3;for(let a of[92,164])n.beginPath(),n.moveTo(0,a),n.lineTo(s,a),n.stroke();for(let a=0;a<16;a++){let o=a*32+16;n.save(),n.translate(o,128);for(let c=0;c<8;c++)n.rotate(Pt/8),n.beginPath(),n.ellipse(0,-11,3.4,8,0,0,Pt),n.fill();n.restore();for(let c of[-1,1])n.beginPath(),n.arc(o,128+c*44,10,c>0?0:Math.PI,c>0?Math.PI:Pt),n.stroke(),n.beginPath(),n.arc(o,128+c*60,2.6,0,Pt),n.fill()}});return{map:Xe(i("#a50d1e","#ffd27a"),{srgb:!0}),roughnessMap:Xe(i("rgb(0,16,0)","rgb(0,96,0)"))}},Pv=()=>Xe(Sn(64,64,i=>{i.fillStyle="#fdf8f0",i.fillRect(0,0,64,64),i.fillStyle="#c8142a",i.beginPath(),i.moveTo(0,0),i.lineTo(28,0),i.lineTo(-36,64),i.lineTo(-64,64),i.fill(),i.beginPath(),i.moveTo(64,0),i.lineTo(92,0),i.lineTo(28,64),i.lineTo(0,64),i.fill()}),{srgb:!0,repeat:[1,7]});function Eh(){let i=new me,t=(e,n,s,r)=>{let a=[];for(let o=0;o<22;o++){let c=o/22*Pt,l=n*(.5-.5*Math.cos(c)),h=Math.sin(c)*n*.34*(.6+.4*Math.sin(c/2));a.push(dt(l,h,0))}i.add(Kr(a,o=>r*(.42+.58*Math.sin(Math.PI*ve(o,.04,.96))),{closed:!0,cup:.12}),"#fff",new oe().makeRotationY(e).multiply(new oe().makeRotationZ(s)))};for(let[e,n,s,r,a]of[[2,.34,.22,.13,.25],[2,.3,.5,.12,1.75],[2,.22,1,.1,.95]])for(let o=0;o<e;o++)t(a+o*Math.PI,n,s,r);for(let e of[-1,1]){let n=Array.from({length:9},(s,r)=>{let a=r/8;return dt(e*(.04+a*.38),.035+Math.sin(a*5)*.03*(1-a),.06+a*.26)});i.add(Kr(n,.1,{up:dt(-e*.6,0,.8).normalize(),notch:.06,cup:.1}),"#fff")}return i.add(new De(.052,14,10),"#fff",nt(0,.045,0,0,0,0,1.15,.85,1)),i.geometry()}function wh(){let i=new me,t=(e,n,s,r=0)=>{let a=new zn(e.map(([o,c])=>new it(o,c)));return new Qn(a,{depth:n,bevelEnabled:!0,bevelSize:s,bevelThickness:s,bevelSegments:3}).translate(0,0,-n/2+r)};i.add(t([[-.42,.08],[.2,.08],[.34,.14],[.44,.17],[.42,.34],[.33,.36],[.3,.2],[-.05,.19],[-.05,.36],[-.43,.36]],.42,.025),"#1d7a43"),i.add(t([[-.44,.66],[-.45,.4],[-.4,.38],[-.38,.62],[.16,.65],[.32,.4],[.36,.4],[.2,.72],[-.38,.73]],.42,.025),"#ffc21a"),i.add(t([[-.38,.38],[-.06,.38],[-.06,.24],[-.38,.24]],.3,.02),"#3a1a14");for(let[e,n,s]of[[.33,0,.1],[-.27,.2,.11],[-.27,-.2,.11]])i.add(new xn(s*.72,s*.3,10,20),"#14141a",nt(e,s,n)),i.add(new ne(s*.45,s*.45,.05,12),"#c9ccd2",nt(e,s,n,Math.PI/2));return i.add(new De(.045,12,8),"#fff3c4",nt(.46,.27,0)),i.geometry()}var Sh={"bauble-gold":()=>[[Ks(.17,-.25),_n("bgold",{color:"#ffbf4e",metalness:1,roughness:.07})],[cs(),Ys()]],"bauble-ruby":()=>[[Ks(.175,-.255),Ie("ruby",()=>new ke({...Cv(),metalness:.92,roughness:1,clearcoat:1,clearcoatRoughness:.03}))],[cs(),Ys()]],"bauble-ice":()=>[[new Cn(.165,1).scale(.85,1.2,.85).translate(0,-.27,0),vh("#bfe0ff",{ior:1.9,density:.7})],[cs(-.01),yh()]],bow:()=>[[Eh().rotateX(-Math.PI/2+.35).scale(.85,.85,.85).translate(0,-.13,.03),Ie("redsatin",()=>Ge(new ke({color:"#c4142a",roughness:.4,metalness:.15,sheen:1,sheenRoughness:.3,sheenColor:wt("#ff8a98"),side:xe}),{sss:"#ff4a5a",amount:.2}))]],cane:()=>[[new jn(new Rn([[.075,-.5],[.075,-.3],[.075,-.13],[.05,-.06],[0,-.03],[-.05,-.06],[-.068,-.13]].map(([i,t])=>dt(i,t,0))),48,.031,14,!1),Ie("cane",()=>Ge(new ke({map:Pv(),roughness:.22,clearcoat:1,clearcoatRoughness:.05}),{sss:"#ff9aa0",amount:.35}))]],bell:()=>[[Zs([[0,-.07],[.05,-.075],[.085,-.11],[.1,-.2],[.12,-.29],[.175,-.35],[.185,-.375],[.172,-.375],[.11,-.3],[.085,-.2],[.05,-.12]],40),_n("brass",{color:"#e8ab46",metalness:1,roughness:.24,side:xe})],[Ks(.038,-.38,14,10),_n("clap",{color:"#8b5e1c",metalness:1,roughness:.35})],[cs(),Ys()]],lantern:()=>{let i=new me;for(let[t,e]of[[1,1],[1,-1],[-1,1],[-1,-1]])i.add(new ne(.011,.011,.25,8),"#fff",nt(t*.09,-.27,e*.09));return i.add(new ne(.03,.17,.1,4,1).rotateY(Math.PI/4),"#fff",nt(0,-.1)),i.add(new Xt(.24,.03,.24),"#fff",nt(0,-.41)),i.add(new Xt(.2,.018,.2),"#fff",nt(0,-.15)),[[i.geometry(),_n("iron",{color:"#8a6a3a",metalness:1,roughness:.42})],[new ne(.032,.036,.12,14).translate(0,-.335,0),Ie("wax",()=>Ge(new ie({color:"#fff0d2",roughness:.5,emissive:"#ff9a3a",emissiveIntensity:.7}),{sss:"#ffb060",amount:.6}))],[Ks(.022,-.255,10,8).scale(1,1,1),Ie("wick",()=>new mn({color:wt("#ffae45").multiplyScalar(9)}))],[new Xt(.17,.23,.17).translate(0,-.27,0),_h()]]},starburst:()=>{let i=new me,t=Ne(9);for(let e=0;e<46;e++){let n=dt(t()-.5,t()-.5,t()-.5).normalize(),s=.13+t()*.09,r=new Ze().setFromUnitVectors(dt(0,1,0),n);i.add(new ci(.0085,s,5).translate(0,s/2,0),"#fff",new oe().compose(dt(0,-.25,0),r,dt(1,1,1)))}return[[i.geometry(),_n("spark",{color:"#fff0cf",metalness:1,roughness:.16,emissive:"#ffb648",emissiveIntensity:.35})],[Ks(.03,-.25,12,8),Ie("sparkc",()=>new mn({color:wt("#ffd48a").multiplyScalar(5)}))]]},kulhad:()=>{let i=Zs([[0,-.42],[.085,-.42],[.098,-.4],[.115,-.3],[.138,-.18],[.143,-.16],[.13,-.16],[.105,-.29]],36),t=i.attributes.position;for(let e=0;e<t.count;e++){let n=t.getY(e),s=1+.018*Math.sin(n*210);t.setX(e,t.getX(e)*s),t.setZ(e,t.getZ(e)*s)}return i.computeVertexNormals(),[[i,Ie("clay",()=>Ge(new ie({color:"#b9602f",roughness:.88,side:xe}),{sss:"#ff8a50",amount:.3}))],[new Tn(.125,28).rotateX(-Math.PI/2).translate(0,-.195,0),Ie("chai",()=>new ke({color:"#a9693a",roughness:.08,clearcoat:1}))],[new xn(.146,.006,6,30).rotateX(Math.PI/2).translate(0,-.17,0),_n("jute",{color:"#c9a36a",roughness:1})],[(()=>{let e=new me;for(let n of[-1,1])e.add(new ne(.004,.004,.2,5),"#fff",nt(n*.07,-.085,0,0,0,n*.82));return e.geometry()})(),_n("jute")]]},nazar:()=>{let i=new me;i.add(new ne(.004,.004,.42,5),"#d9d2bf",nt(0,-.2));let t=new De(.075,22,16),e=t.attributes.position;for(let n=0;n<e.count;n++){let s=e.getY(n);e.setY(n,s*(1+.28*Math.pow(Math.abs(s)/.075,6)))}t.computeVertexNormals(),i.add(t,"#ffe13a",nt(0,-.13));for(let n=0;n<7;n++){let s=n*2.4,r=n===5,a=-.235-n*.028,o=new Rn([dt(0,0,0),dt(.05,.004,0),dt(.1,-.03,0),dt(.125,-.085,0)]),c=new jn(o,12,.018,8),l=c.attributes.position;for(let h=0;h<l.count;h++){let u=Math.floor(h/9)/12,f=o.getPointAt(u),d=1-.85*u*u;l.setXYZ(h,f.x+(l.getX(h)-f.x)*d,f.y+(l.getY(h)-f.y)*d,l.getZ(h)*d)}c.computeVertexNormals(),i.add(c,r?"#d81f16":"#2f9a35",nt(0,a,0,0,s,0))}return[[i.geometry(),Ie("chilli",()=>Ge(new ke({vertexColors:!0,roughness:.3,clearcoat:.6}),{sss:"#d8ff80",amount:.25}))]]},globe:()=>{let i=new me;for(let e=0;e<3;e++)i.add(new ci(.06-e*.015,.07,10),"#2f7a4a",nt(0,-.29+e*.045));i.add(new De(.13,20,8,0,Pt,Math.PI*.62,Math.PI*.38),"#f2f7ff",nt(0,-.24)),i.add(new Xt(.05,.04,.045),"#c0392b",nt(.075,-.315,.02,0,.4));let t=Zs([[0,-.44],[.12,-.44],[.125,-.42],[.1,-.385],[.1,-.36],[0,-.36]],32);return[[i.geometry(),_n("toy",{vertexColors:!0,roughness:.7})],[t,_n("teak",{color:"#5a3016",roughness:.35})],[Ks(.16,-.25,36,24),_h()],[cs(-.02),Ys()]]},icicle:()=>[[(()=>{let i=Zs(Array.from({length:26},(e,n)=>{let s=n/25;return[.042*(1-s)*(1+.16*Math.sin(s*26))+.002,-.05-s*.5]}),18),t=i.attributes.position;for(let e=0;e<t.count;e++){let n=t.getY(e),s=Math.atan2(t.getZ(e),t.getX(e)),r=1+.2*Math.sin(s*3+n*40);t.setX(e,t.getX(e)*r),t.setZ(e,t.getZ(e)*r)}return i.computeVertexNormals(),i})(),vh("#dcefff",{ior:1.33,density:.3})],[cs(.02),yh()]],jhumka:()=>{let i=new me,t=new me;i.add(Zs([[.01,-.12],[.06,-.14],[.115,-.2],[.14,-.28],[.145,-.31],[.13,-.31],[.1,-.22],[.05,-.16]],40),"#fff"),i.add(new xn(.142,.012,8,40).rotateX(Math.PI/2),"#fff",nt(0,-.3)),i.add(new ne(.055,.055,.016,24).rotateX(Math.PI/2),"#fff",nt(0,-.055));for(let e=0;e<12;e++){let n=e/12*Pt;i.add(new De(.012,8,6),"#fff",nt(Math.cos(n)*.05,-.055+Math.sin(n)*.05,.01))}for(let e=0;e<16;e++){let n=e/16*Pt;for(let s=0;s<2+e%2;s++)t.add(new De(.013,10,8),"#fff",nt(Math.cos(n)*.138,-.33-s*.028,Math.sin(n)*.138))}return t.add(new De(.026,14,10),"#e2304a",nt(0,-.055,.014)),[[i.geometry(),_n("jgold",{color:"#ffb93e",metalness:1,roughness:.26,side:xe})],[t.geometry(),Ie("pearl",()=>new ke({vertexColors:!0,roughness:.2,clearcoat:1,iridescence:.6}))]]},dhol:()=>{let i=new me,t=nt(0,-.22,0,0,0,Math.PI/2);i.add(Zs([[.1,-.17],[.13,-.08],[.137,0],[.13,.08],[.1,.17]],32),"#b5202c",t);for(let n of[-1,1])i.add(new ne(.108,.108,.02,30),"#f3e3c0",nt(n*.178,-.22,0,0,0,Math.PI/2)),i.add(new xn(.108,.013,8,30).rotateY(Math.PI/2),"#ffc23a",nt(n*.165,-.22));let e=[];for(let n=0;n<=28;n++){let s=n/28*Pt;e.push(dt((n%2?1:-1)*.15,-.22+Math.sin(s)*.128,Math.cos(s)*.128))}i.add(new jn(new Rn(e,!0,"catmullrom",.1),168,.0055,5,!0),"#ffe9b8");for(let n of[-1,1])i.add(new ne(.005,.005,.2,5),"#ffe9b8",nt(n*.075,-.075,0,0,0,n*.95));return[[i.geometry(),Ge(_n("dhol",{vertexColors:!0,roughness:.42}),{amount:.1})]]},auto:()=>[[wh().scale(.42,.42,.42).translate(0,-.42,0),_n("autop",{vertexColors:!0,roughness:.28,metalness:.15})],[cs(-.02),Ys()]]},f1=Object.keys(Sh),Iv=i=>Ie("parts"+i,()=>{let t=(Sh[i]||Sh["bauble-gold"])();return t.forEach(([e])=>{e.userData.keep=!0}),t});var jf=.16,td=new oe,Lv=()=>Ie("pegs",()=>{let i=(n,s)=>{let r=new zn;r.moveTo(-.026,-.062),r.lineTo(.026,-.062),r.lineTo(.03,.05),r.quadraticCurveTo(.03,.075,.012,.078),r.lineTo(-.012,.078),r.quadraticCurveTo(-.03,.075,-.03,.05);let a=new Qn(r,{depth:.014,bevelEnabled:!0,bevelSize:.004,bevelThickness:.004,bevelSegments:1,curveSegments:3});return a.rotateX(s),a.translate(0,0,n),a},t=new ne(.0095,.0095,.072,8);t.rotateZ(Math.PI/2),t.translate(0,.01,.012);let e=[[i(.006,.05),new ie({color:"#d9a86a",roughness:.62})],[i(-.03,-.05),new ie({color:"#b98548",roughness:.7})],[t,new ie({color:"#c9d0da",metalness:1,roughness:.28})]];return e.forEach(([n])=>n.userData.keep=!0),e}),wl=class{constructor(t,e){this.tree=t,this.sheet=e,this.group=new Te,this.items=[],this.o=new Oe}build(t,e){let n=new Map(this.items.map(a=>[a.id,a]));for(let a of[...this.group.children])this.group.remove(a),a.isInstancedMesh&&(a.dispose(),a.geometry.userData.keep||a.geometry.dispose());this.items=(t||[]).map(a=>{var o;return{...a,sw:((o=n.get(a.id))==null?void 0:o.sw)||{a:0,b:0,va:0,vb:0},m:[]}}),this.selected=e;let s=new Map;for(let a of this.items)this.place(a),a.kind!=="sticker"&&(s.get(a.itemId)||s.set(a.itemId,[]).get(a.itemId)).push(a);for(let[a,o]of s)for(let[c,l]of Iv(a)){let h=new gn(c,l,o.length);h.frustumCulled=!1,l.transparent&&(h.renderOrder=4),o.forEach((u,f)=>u.m.push([h,f])),this.group.add(h)}let r=this.items.filter(a=>a.kind==="sticker");if(r.length){let a=new Ke(1,1,8,1),o=new Float32Array(r.length*2);r.forEach((h,u)=>{let f=this.sheet.slot(h.itemId);o[u*2]=f.u,o[u*2+1]=f.v});let c=a.attributes.position;for(let h=0;h<c.count;h++)c.setZ(h,.05*(.25-c.getX(h)**2));a.computeVertexNormals(),a.setAttribute("iCell",new Be(o,2));let l=new gn(a,ta(this.sheet),r.length);l.frustumCulled=!1,r.forEach((h,u)=>h.m.push([l,u])),this.group.add(l);for(let[h,u]of Lv()){let f=new gn(h,u,r.length);f.frustumCulled=!1,r.forEach((d,p)=>d.m.push([f,p,!0])),this.group.add(f)}}this.items.forEach(a=>this.pose(a,!0)),this.press()}press(){this.loose=!1;let t=new yn(0,0,0,"YXZ"),e=new Ze;this.tree.press(this.items.filter(n=>n.kind==="sticker").map(n=>{e.setFromEuler(t.set(-jf,n.a,(n.rot||0)*Math.PI/180));let s=this.sheet.slot(n.itemId),r=n.scale*.62;return{p:n.pos,n:dt(0,0,1).applyQuaternion(e),t:dt(1,0,0).applyQuaternion(e),b:dt(0,1,0).applyQuaternion(e),hw:(s.w||.92)*.5*r+.015,hh:(s.h||.92)*.5*r+.015}}))}settle(){for(let t of this.items)t.kind==="sticker"&&this.pose(t);this.press()}place(t){let e=this.tree.yOf(t.height),n=t.angle*Math.PI/180,s=t.kind==="sticker",r=s?this.tree.radius(Math.max(this.tree.shape.y0+.1,e-.29*t.scale))+.1:this.tree.radius(e-.1)+.03;t.pos=dt(Math.sin(n)*r,e+(s?0:.12),Math.cos(n)*r),s&&(this.loose=!0),t.a=n,t.r=(s?.3:.2)*t.scale,t.mid=t.pos.clone().setY(t.pos.y-(s?0:.24*t.scale))}pose(t){let e=this.o,n=t.sw,s=t.kind==="sticker";e.position.copy(t.pos),e.rotation.set(0,0,0),e.rotation.order="YXZ",e.rotation.y=t.a,e.rotation.x=n.a-(s?jf:0),e.rotation.z=n.b+(t.rot||0)*Math.PI/180,e.scale.setScalar(t.scale*(s?.62:1)*(t.id===this.selected?1.12+.04*Math.sin(bt.uTime.value*5):1)),e.updateMatrix();for(let[r,a,o]of t.m){if(o){let c=this.sheet.slot(t.itemId).h||.92;td.makeTranslation(0,c/2-.045,.014).premultiply(e.matrix)}r.setMatrixAt(a,o?td:e.matrix),r.instanceMatrix.needsUpdate=!0}}poke(t,e=1,n=0){t.sw.va-=2.6*e,t.sw.vb+=(n||(Math.random()-.5)*2)*2.2*e,t.live=!0}jostle(t,e=0){for(let n of this.items)this.poke(n,t*(.4+Math.random()*.6),e)}update(t){let e=bt.uWind.value;t=Math.min(t,.033),this.loose&&this.press();for(let n of this.items){let s=n.sw,r=n.id===this.selected;if((e>.5||bt.uGust.value.lengthSq()>.02)&&(s.va+=(Math.random()-.5)*e*.12,n.live=!0),!n.live&&!r)continue;let a=n.kind==="sticker"?90:42/Math.max(.6,n.scale),o=n.kind==="sticker"?4.5:1.5;s.va+=(-a*Math.sin(s.a)-o*s.va)*t,s.vb+=(-a*Math.sin(s.b)-o*s.vb)*t,s.a+=s.va*t,s.b+=s.vb*t,s.a>.12&&(s.a=.12,s.va*=-.35),!r&&Math.abs(s.va)+Math.abs(s.vb)+Math.abs(s.a)+Math.abs(s.b)<.004&&(s.a=s.b=s.va=s.vb=0,n.live=!1),this.pose(n)}}};var ea=new N;function Gn(i,t,e,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),c=Math.PI/4;ea.copy(t),ea[n]=0,ea.normalize();let l=.5*a/(a+o),h=1-ea.angleTo(i)/c;return Math.sign(ea[e])===1?h*l:o/(a+o)+l+l*(1-h)}var Si=class i extends Xt{constructor(t=1,e=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let c=new N,l=new N,h=new N(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,p=u.length/6,x=new N,m=.5/a;for(let g=0,_=0;g<u.length;g+=3,_+=2)switch(c.fromArray(u,g),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),u[g+0]=h.x*Math.sign(c.x)+l.x*r,u[g+1]=h.y*Math.sign(c.y)+l.y*r,u[g+2]=h.z*Math.sign(c.z)+l.z*r,f[g+0]=l.x,f[g+1]=l.y,f[g+2]=l.z,Math.floor(g/p)){case 0:x.set(1,0,0),d[_+0]=Gn(x,l,"z","y",r,n),d[_+1]=1-Gn(x,l,"y","z",r,e);break;case 1:x.set(-1,0,0),d[_+0]=1-Gn(x,l,"z","y",r,n),d[_+1]=1-Gn(x,l,"y","z",r,e);break;case 2:x.set(0,1,0),d[_+0]=1-Gn(x,l,"x","z",r,t),d[_+1]=Gn(x,l,"z","x",r,n);break;case 3:x.set(0,-1,0),d[_+0]=1-Gn(x,l,"x","z",r,t),d[_+1]=1-Gn(x,l,"z","x",r,n);break;case 4:x.set(0,0,1),d[_+0]=1-Gn(x,l,"x","y",r,t),d[_+1]=1-Gn(x,l,"y","x",r,e);break;case 5:x.set(0,0,-1),d[_+0]=Gn(x,l,"x","y",r,t),d[_+1]=1-Gn(x,l,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var Un={body:()=>Ie("gbody",()=>new Si(1,1,1,4,.03).translate(0,.5,0)),lid:()=>Ie("glid",()=>new Si(1.075,.23,1.075,4,.03).translate(0,.115,.5375)),bands:()=>Ie("gbands",()=>{let i=new me;return i.add(new Si(.17,.99,1.014,2,.02),"#fff",nt(0,.5)),i.add(new Si(1.014,.99,.17,2,.02),"#fff",nt(0,.5)),i.geometry()}),lidBands:()=>Ie("glb",()=>{let i=new me;return i.add(new Si(.172,.244,1.09,2,.02),"#fff",nt(0,.116,.5375)),i.add(new Si(1.09,.244,.172,2,.02),"#fff",nt(0,.116,.5375)),i.geometry()}),bow:()=>Ie("gbow",()=>Eh()),inside:()=>Ie("gin",()=>{let i=new Ke(.95,.95,16,16).rotateX(-Math.PI/2),t=i.attributes.position,e=Ne(31),n=[];for(let a=0;a<t.count;a++){let o=t.getX(a),c=t.getZ(a),l=Math.max(Math.abs(o),Math.abs(c))/.475,h=l>.98?-.01:.075+.045*Math.sin(o*17+1)*Math.cos(c*15)+(e()-.5)*.075+(l>.6?.03*e():0);t.setY(a,h),l<.98&&(t.setX(a,o+(e()-.5)*.03),t.setZ(a,c+(e()-.5)*.03));let u=.35+.9*Math.pow(1-Math.min(1,l),.7)+e()*.2;n.push(u,u*.86,u*.66)}let s=i.toNonIndexed();i.setAttribute("color",new Lt(n,3));let r=i.toNonIndexed();return r.computeVertexNormals(),s.dispose(),r})};Object.values(Un).forEach(i=>i().userData.keep=!0);var ed=()=>new ie({vertexColors:!0,color:"#fff3dc",roughness:.7,emissive:"#ffa040",emissiveIntensity:.55,side:xe}),Dv=()=>Ie("ginner",ed);function nd(i){let t=Ne(Yr(i));return{w:.56+t()*.2,h:.42+t()*.26,d:.56+t()*.16}}function Nv(i){let t=i.length,e=ve(Math.sqrt(26/Math.max(t,1)),.5,1),n=i.map((s,r)=>{let a=Number(s.pos_x??50),o=Number(s.pos_y??80),c=(a-50)/42*Math.PI,l=ae(1.5,2.9,ve((o-16)/78,0,1)),h=nd(s.id);return{g:s,x:Math.sin(c)*l,z:Math.cos(c)*l,y:0,s:h,k:e*ve(Number(s.scale)||1,.85,1.2),rad:(h.w+h.d)*.36*e,i:r}});for(let s=0;s<60;s++)for(let r=0;r<t;r++){let a=n[r];for(let u=r+1;u<t;u++){let f=n[u],d=f.x-a.x,p=f.z-a.z,x=Math.hypot(d,p),m=a.rad+f.rad;if(x<m){x<.01&&(d=Math.cos(r*2.1),p=Math.sin(r*2.1),x=1);let g=(m-x)*.5/x;a.x-=d*g,a.z-=p*g,f.x+=d*g,f.z+=p*g}}let o=Math.hypot(a.x,a.z)||1,c=.9+a.rad,h=ve(o,c,3.05)/o;a.x*=h,a.z*=h}for(let s of n)s.ry=Math.atan2(s.x,s.z)*.72+(Number(s.g.rotation)||0)*Math.PI/260;return n}var Tl=class{constructor(t){this.sheet=t,this.group=new Te,this.slots=[]}build(t,e,n=0){var x;for(let m of[...this.group.children])this.group.remove(m),(x=m.dispose)==null||x.call(m),m.geometry.userData.keep||m.geometry.dispose();this.slots=Nv(t);let s=new Oe,r=new oe,a=new Map;if(!this.slots.length)return;for(let m of this.slots)(a.get(m.g.box_style)||a.set(m.g.box_style,[]).get(m.g.box_style)).push(m);let o=(m,g,_,M=!0)=>{let y=new gn(m,g,_);return y.castShadow=M,y.receiveShadow=!0,y.frustumCulled=!1,this.group.add(y),y};for(let m of this.slots){m.y=n,s.position.set(m.x,n,m.z),s.rotation.set(0,m.ry,0),s.scale.setScalar(m.k),s.updateMatrix(),m.base=s.matrix.clone(),m.mBody=m.base.clone().multiply(r.makeScale(m.s.w,m.s.h,m.s.d)).clone(),m.mid=dt(m.x,n+m.s.h*m.k*.5,m.z),m.rad=Math.hypot(m.s.w,m.s.h,m.s.d)*.5*m.k;let g=m.g.is_opened?-1.05:0;m.mHinge=m.base.clone().multiply(nt(0,m.s.h-.02,-m.s.d*.5375,g,0,0,m.s.w,.72*Math.min(1,m.s.h*1.9),m.s.d)),m.mBow=m.base.clone().multiply(nt(0,m.s.h-.02,-m.s.d*.5375,g)).multiply(nt(0,.125,m.s.d*.5375,0,Yr(m.g.id)%60/60,0,.78*m.s.w/.65))}for(let[m,g]of a){let _=Mh(m,e),M=o(Un.body(),_,g.length),y=o(Un.lid(),_,g.length);g.forEach((T,b)=>{M.setMatrixAt(b,T.mBody),y.setMatrixAt(b,T.mHinge)})}let c=jr(e),l=o(Un.bands(),c,this.slots.length,!1),h=o(Un.lidBands(),c,this.slots.length,!1),u=o(Un.bow(),c,this.slots.length),f=wt();this.slots.forEach((m,g)=>{f.set((Qr.find(_=>_.id===m.g.ribbon_color)||Qr[0]).main),l.setMatrixAt(g,m.mBody),h.setMatrixAt(g,m.mHinge),u.setMatrixAt(g,m.mBow),l.setColorAt(g,f),h.setColorAt(g,f),u.setColorAt(g,f)});let d=this.slots.filter(m=>m.g.sticker_id);if(d.length){let m=new Ke(1,1),g=new Float32Array(d.length*2);d.forEach((M,y)=>{let T=this.sheet.slot(M.g.sticker_id);g[y*2]=T.u,g[y*2+1]=T.v}),m.setAttribute("iCell",new Be(g,2));let _=o(m,ta(this.sheet),d.length,!1);d.forEach((M,y)=>_.setMatrixAt(y,M.base.clone().multiply(nt(M.s.w*.02,M.s.h*.48,M.s.d*.5+.013,0,0,(Yr(M.g.id)%20-10)*.012,Math.min(M.s.w,M.s.h)*.98))))}let p=this.slots.filter(m=>m.g.is_opened);if(p.length){let m=o(Un.inside(),Dv(),p.length,!1);p.forEach((g,_)=>m.setMatrixAt(_,g.base.clone().multiply(nt(0,g.s.h*1.003,0,0,0,0,g.s.w,1,g.s.d)))),this.group.add(kn(p.map(g=>({p:[g.x,n+g.s.h*g.k*1.15,g.z],s:.9,c:wt("#ffb75e"),a:.55,u:-1}))))}}},Al=class{constructor(t){this.sheet=t,this.group=new Te,this.group.visible=!1,this.t={open:0,untie:0}}set({box:t,ribbon:e,sticker:n,id:s},r){let a=s?nd(s):{w:.68,h:.56,d:.68};this.s=a;let o=this.group,c=this.key===`${s}`;this.key=`${s}`;for(let d of[...o.children])o.remove(d),d.traverse(p=>{p.geometry&&!p.geometry.userData.keep&&p.geometry.dispose()});let l=Mh(t,r),h=jr(r).clone();h.onBeforeCompile=jr(r).onBeforeCompile,h.customProgramCacheKey=jr(r).customProgramCacheKey,h.color.set((Qr.find(d=>d.id===e)||Qr[0]).main);let u=(d,p,x=o)=>{let m=new Nt(d,p);return m.castShadow=m.receiveShadow=!0,x.add(m),m};this.body=u(Un.body(),l),this.body.scale.set(a.w,a.h,a.d),this.bands=u(Un.bands(),h),this.bands.scale.copy(this.body.scale),this.hinge=new Te,this.hinge.position.set(0,a.h-.02,-a.d*.5375),o.add(this.hinge);let f=dt(a.w,.72*Math.min(1,a.h*1.9),a.d);if(this.lid=u(Un.lid(),l,this.hinge),this.lid.scale.copy(f),this.lidBands=u(Un.lidBands(),h,this.hinge),this.lidBands.scale.copy(f),this.bow=u(Un.bow(),h,this.hinge),this.bow.position.set(0,.125,a.d*.5375),this.bow.scale.setScalar(.92*a.w/.65),this.bow.rotation.y=s?Yr(s)%60/60:.4,this.light=u(Un.inside(),ed()),this.light.position.y=a.h*1.002,this.light.scale.set(a.w,.62,a.d),this.light.castShadow=!1,this.stamp=null,n){let d=this.sheet.slot(n),p=new Ke(1,1);p.setAttribute("iCell",new Qe(new Float32Array(8).map((x,m)=>m%2?d.v:d.u),2)),this.stamp=u(p,ta(this.sheet)),this.stamp.castShadow=!1,this.stamp.position.set(0,a.h*.48,a.d*.5+.013),this.stamp.rotation.z=-.05,this.stampSize=Math.min(a.w,a.h)*.98,this.stamp.scale.setScalar(this.stampSize)}c||(this.t={open:0,untie:0}),o.visible=!0,this.apply()}apply(){let{open:t,untie:e}=this.t,n=e;this.bow.scale.set((1+n*.35)*.96,Math.max(.02,1-n*.9)*.96,1+n*.5).multiplyScalar(this.s.w/.65),this.bow.position.set(n*n*.5,.125-n*n*.42,this.s.d*.5375+n*n*.55),this.bow.rotation.z=-n*n*1.1;let s=1-ve((n-.35)/.65,0,1);this.bands.scale.set(this.s.w*(1+(1-s)*.05),Math.max(.001,this.s.h*s),this.s.d*(1+(1-s)*.05)),this.bands.visible=this.lidBands.visible=s>.01,this.bow.visible=n<.995,this.hinge.rotation.x=-t*2.05,this.hinge.position.y=this.s.h-.02+Math.sin(Math.min(1,t)*Math.PI)*.12,this.light.visible=t>.01,this.light.material.emissiveIntensity=Math.min(1,t*1.5)*.7}};var Uv=new Set(["hearth","home","studio"]),Th=dt(-.404,.086,-.91).normalize(),Fv=(i=Date.now())=>{let t=(i-Date.UTC(2e3,0,6,18,14))/864e5/29.530588853;return t-Math.floor(t)};function Ov(i,t){let e=new we({side:je,depthWrite:!1,uniforms:{...bt,uTop:{value:wt(i.top)},uMid:{value:wt(i.mid)},uLow:{value:wt(i.low)},uStars:{value:i.stars},uMoon:{value:Th},uPhase:{value:Fv()},uAur:{value:t.aurora?1:0},uMtn:{value:t.mountains??0},uHorizon:{value:t.horizon??1}},vertexShader:"varying vec3 vP; void main(){ vP = position; vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.); gl_Position = p.xyww; }",fragmentShader:nn+`
      varying vec3 vP; uniform vec3 uTop, uMid, uLow, uMoon; uniform float uStars, uPhase, uAur, uMtn, uHorizon; uniform sampler2D uNoise;
      float n1(vec2 p){ return texture2D(uNoise, p).r; }
      void main(){
        vec3 raw = normalize(vP), d = normalize(vec3(raw.x, raw.y * 3.1, raw.z)); float h = d.y, az = atan(d.x, -d.z), up = max(h, 0.);
        float west = .45 + .55 * sst(-.4, 1., cos(az + .45));
        vec3 c = mix(uMid, uTop, pow(clamp(up * 1.35, 0., 1.), .55));
        c = mix(c, uLow, exp(-up * 9.) * .85 * west * uHorizon); c = mix(c, mix(uLow, uMid, .5), exp(-up * 3.2) * .3 * west * uHorizon);
        vec2 cu = d.xz / (up + .28); float cl = n1(cu * .055 + uTime * .0006) * .65 + n1(cu * .16 - uTime * .0011) * .35;
        float cloud = sst(.5, .82, cl) * sst(.02, .3, h) * (1. - uAur * .8); c = mix(c, mix(uLow, uMid, .35 + up) * 1.05, cloud * .42);
        // Stars, each with its own colour and flicker.
        vec3 sd = raw * 130., id = floor(sd); vec3 r = fract(sin(vec3(dot(id, vec3(12.98, 78.23, 37.7)), dot(id, vec3(39.3, 11.1, 83.1)), dot(id, vec3(73.1, 52.2, 9.1)))) * 43758.5);
        float st = sst(.24, .0, length(fract(sd) - .5 - (r - .5) * .5)) * step(.955, r.x) * max(0., .5 + .5 * sin(uTime * (1. + r.y * 3.) + r.z * 40.)) * sst(.02, .3, h) * (1. - cloud);
        c += st * uStars * mix(vec3(1., .82, .62), vec3(.7, .84, 1.), r.y) * 2.2;
        // The moon, lit exactly as much as it is tonight.
        vec3 mx = normalize(cross(vec3(0., 1., 0.), uMoon)), my = cross(uMoon, mx); vec2 q = vec2(dot(raw, mx), dot(raw, my)) / .021; float rr = dot(q, q);
        if (dot(raw, uMoon) > 0.) {
          float z = sqrt(max(0., 1. - rr)), ang = uPhase * 6.28318; vec3 sun = vec3(sin(ang), .12, -cos(ang)); float litm = sst(-.08, .22, dot(vec3(q, z), sun));
          float maria = .74 + .36 * n1(q * .13 + .3) - .3 * sst(.45, .66, n1(q * .07 + .11)); float disc = sst(1.02, .97, rr); float full = .5 - .5 * cos(ang);
          c = mix(c, c * .7 + vec3(1.9, 1.8, 1.55) * maria * (litm + .015), disc); c += vec3(.62, .72, 1.) * (.03 + .16 * full) * exp(-max(0., sqrt(rr) - 1.) * .55) * (1. - disc);
        }
        if (uAur > .5 && h > .0) { // curtains of green and violet
          vec3 a = vec3(0.); for (int i = 0; i < 7; i++) { float fi = float(i), H = .55 + fi * .11; vec2 p = d.xz / (h + .12) * H * .30; float w = n1(p * .16 + vec2(uTime * .0022, fi * .003)); float band = pow(max(0., 1. - abs(w - .5) * 9.), 2.2); float ray = .45 + .85 * n1(vec2(p.x * 1.15 + p.y * .5 + uTime * .006, .3)); a += band * ray * mix(vec3(.10, 1., .55), vec3(.45, .22, 1.), fi / 6.) * (1. - fi * .09); }
          c += a * .34 * sst(.03, .3, h) * sst(1., .55, h); }
        if (uMtn > 0.) for (int i = 0; i < 3; i++) { float fi = float(i), sc = .55 + fi * .33; float ridge = (.29 - fi * .085) * uMtn * (.45 + .95 * n1(vec2(az * .16 * sc + fi * .37, .21 + fi * .3)) * .9 + .16 * n1(vec2(az * 1.3 * sc, .7)) );
          if (h < ridge) { float t = clamp(h / ridge, 0., 1.), rock = n1(vec2(az * 1.7 * sc + h * 3., h * 5. + fi)); vec3 snow = mix(uMid * .8 + .05, uLow * .55 + uMid * .5, .35 + .3 * west), stone = uTop * .65; vec3 mc = mix(stone, snow, sst(.38, .62, rock * .7 + t * .42)); c = mix(mc, uFogCol, .72 - fi * .2 + (1. - t) * .2); } }
        c = mix(uFogCol, c, sst(-.03, .045, h + .012 * uMtn));
        gl_FragColor = vec4(c, 1.);
#include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),n=new Nt(new De(60,32,20),e);return n.renderOrder=5,n.frustumCulled=!1,n}function ia(i,t=""){let e=i.onBeforeCompile;return i.onBeforeCompile=n=>{e==null||e.call(i,n),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vCw;`).replace("#include <begin_vertex>",`#include <begin_vertex>
      vec4 cw = vec4(transformed, 1.);
      #ifdef USE_INSTANCING
      cw = instanceMatrix * cw;
      #endif
      vCw = (modelMatrix * cw).xyz;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vCw;
float cst(float a, float b, float x){ float t = clamp((x - a) / (b - a), 0., 1.); return t * t * (3. - 2. * t); }`).replace("void main() {",`void main() {
      { vec2 a = normalize(vCw.xz), b = normalize(cameraPosition.xz); float k = cst(.12, .42, dot(a, b)) * cst(3.7, 4.3, length(vCw.xz)); float n = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715)))); if (k > n) discard; }`)},i.customProgramCacheKey=()=>"cut"+t+(i.map?1:0),i}var Hi=(i={})=>ia(new ie({vertexColors:!0,roughness:.8,...i}),"kit"+(i.roughness||"")),na=()=>ia(new mn({vertexColors:!0}),"glow");function Bv(i,t,e){let n=new Te,s=e>=2&&!Rl?96:64,r=new Tn(34,s),a=34,o=[],c=[],l=[];for(let g=0;g<=a;g++)for(let _=0;_<=s;_++){let M=34*Math.pow(g/a,2),y=_/s*Pt,T=Math.cos(y)*M,b=Math.sin(y)*M,v=0;if(i==="snow"){let S=ve((M-3.6)/5,0,1);v=S*(Math.sin(T*.42+1)*.3+Math.cos(b*.37)*.28+Math.sin(T*.9+b*.8)*.1+M*.012)-.04*S;let C=Math.hypot(T,b);v+=.07*Math.exp(-Math.pow((C-.75)*3.5,2))+.018*Math.sin(T*3.1)*Math.sin(b*2.7)}o.push(T,v,b);{let S={snow:3,ice:7,wood:5,tile:6,stone:7,studio:8}[i];c.push(T/S,b/S)}}for(let g=0;g<a;g++)for(let _=0;_<s;_++){let M=g*(s+1)+_,y=M+s+1;l.push(M,M+1,y,y,M+1,y+1)}r.dispose();let h=new Se;h.setAttribute("position",new Lt(o,3)),h.setAttribute("uv",new Lt(c,2)),h.setIndex(l),h.computeVertexNormals();let u,f=Zr(),d=()=>Sn(512,512,g=>{let _=Ne(12);for(let M=0;M<8;M++){let y=-_()*300;for(;y<512;){let T=160+_()*240,b=.75+_()*.4;g.fillStyle=`rgb(${96*b},${58*b},${34*b})`,g.fillRect(M*64,y,64,T);for(let v=0;v<26;v++)g.fillStyle=`rgba(${_()>.5?"30,14,6":"190,130,84"},${.05+_()*.1})`,g.fillRect(M*64+_()*62,y,1+_()*2,T);g.fillStyle="rgba(10,5,2,.85)",g.fillRect(M*64,y,64,2),y+=T}g.fillRect(M*64,0,2,512)}}),p=(g,_,M)=>Sn(512,512,y=>{let T=Ne(33),b=512/M;y.fillStyle=_,y.fillRect(0,0,512,512);for(let v=0;v<M;v++)for(let S=0;S<M;S++){y.fillStyle=g,y.globalAlpha=.72+T()*.28,y.fillRect(S*b+2,v*b+2,b-4,b-4),y.globalAlpha=.12;for(let C=0;C<40;C++)y.fillStyle=T()>.5?"#000":"#fff",y.fillRect(S*b+T()*b,v*b+T()*b,2+T()*9,1+T()*2);y.globalAlpha=1}});if(i==="snow")u=Ge(new ie({color:t.snow,roughness:.95,bumpMap:f,bumpScale:5}),{sss:"#6f95ff",amount:.3,sparkle:e?2.2:0,pool:.5});else if(i==="ice")u=Ge(new ke({color:"#5e86ab",roughness:.42,metalness:.1,bumpMap:f,bumpScale:.5,clearcoat:.4,clearcoatRoughness:.42}),{sss:"#4fd0c0",amount:.3,pool:.5});else if(i==="wood"){let g=Xe(d(),{srgb:!0,repeat:[1,1],aniso:8});u=Ge(new ie({map:g,bumpMap:g,bumpScale:1,roughness:.46}),{amount:0,pool:.8})}else if(i==="tile"||i==="stone"){let g=Xe(i==="tile"?p("#a8573a","#5c2c20",6):p("#a58a6c","#54443a",4),{srgb:!0,repeat:[1,1],aniso:8});u=Ge(new ie({map:g,bumpMap:g,bumpScale:1.4,roughness:.62}),{amount:0,pool:.85})}else u=Ge(new ie({color:wt(t.mid).lerp(wt("#8a93a8"),.35),roughness:.38}),{amount:0,pool:.55});let x=new Nt(h,u);x.receiveShadow=!0,n.add(x);let m=new Nt(new Tn(2.6,40).rotateX(-Math.PI/2),new mn({transparent:!0,depthWrite:!1,map:Xe(Sn(128,128,g=>{let _=g.createRadialGradient(64,64,6,64,64,63);_.addColorStop(0,"rgba(6,8,26,.8)"),_.addColorStop(.3,"rgba(8,10,32,.5)"),_.addColorStop(.62,"rgba(10,14,40,.17)"),_.addColorStop(1,"rgba(10,14,40,0)"),g.fillStyle=_,g.fillRect(0,0,128,128)}),{srgb:!0})}));return m.position.y=i==="snow"?.075:.012,m.renderOrder=1,m.material.polygonOffset=!0,m.material.polygonOffsetFactor=-4,n.add(m),n}function id(){let i=Sn(1024,1024,(e,n)=>{let s=n/2,r=["#ff2f7e","#ffb300","#fff6ea","#1fb8a6","#8a3ffc","#ff6a1a"];e.translate(s,s);let a=(h,u,f)=>{e.strokeStyle=f,e.lineWidth=u,e.beginPath(),e.arc(0,0,h,0,Pt),e.stroke()},o=(h,u,f,d,p,x)=>{for(let m=0;m<h;m++)e.save(),e.rotate(m*Pt/h),e.beginPath(),e.moveTo(0,-u),e.bezierCurveTo(d,-ae(u,f,.35),d*.8,-ae(u,f,.8),0,-f),e.bezierCurveTo(-d*.8,-ae(u,f,.8),-d,-ae(u,f,.35),0,-u),e.fillStyle=p,e.fill(),x&&(e.strokeStyle=x,e.lineWidth=5,e.stroke()),e.restore()},c=(h,u,f,d)=>{e.fillStyle=d;for(let p=0;p<h;p++){let x=p*Pt/h;e.beginPath(),e.arc(Math.cos(x)*u,Math.sin(x)*u,f,0,Pt),e.fill()}};a(488,9,r[2]),c(56,468,7,r[1]),o(28,372,456,30,r[0],r[2]),o(28,384,428,13,r[1]),a(366,12,r[3]),a(352,5,r[2]),o(14,236,344,46,r[4],r[2]),o(14,250,316,24,r[5]),c(14,332,8,r[2]),a(228,10,r[1]),c(28,214,6,r[2]),o(10,90,204,40,r[0],r[2]),o(10,110,178,20,r[1]),e.globalCompositeOperation="destination-out";let l=Ne(4);for(let h=0;h<9e3;h++)e.fillStyle=`rgba(0,0,0,${l()*.5})`,e.fillRect((l()-.5)*n,(l()-.5)*n,1+l()*2.4,1+l()*2.4)}),t=new Nt(new Tn(3.42,72).rotateX(-Math.PI/2),Ge(new ie({map:Xe(i,{srgb:!0,aniso:8}),transparent:!0,roughness:1,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),{amount:0,pool:.9}));return t.position.y=.008,t.receiveShadow=!0,t}var Rl=matchMedia("(pointer: coarse)").matches;function sd(i,t,e,n,s){Rl&&(i=Math.round(i*.8));let r=new me,a=Ne(21),o=s>=2?Rl?9:12:8,c=s>=2?Rl?18:24:16;for(let u=0;u<o;u++){let f=u/(o-1),d=.35+f*2.75,p=ae(1.05,.14,Math.pow(f,.9)),x=ae(.6,.36,f),m=[],g=[],_=[],M=[],y=wt("#ffffff");for(let S=0;S<=2;S++)for(let C=0;C<=c;C++){let A=C/c*Pt+u,L=S/2,O=C%c,I=S===2?.7+.5*(O%2)*(.6+.4*((O*7+u*3)%5)/4):.92+.16*((O*5+u)%3)/2,F=p*L*I;m.push(Math.cos(A)*F,d+x*(1-L)-(S===2?C%c%2*.12:-.03),Math.sin(A)*F)}for(let S=0;S<2;S++)for(let C=0;C<c;C++){let A=S*(c+1)+C,L=A+c+1;M.push(A,A+1,L,L,A+1,L+1)}let T=new Se;T.setAttribute("position",new Lt(m,3)),T.setIndex(M),T.computeVertexNormals();let b=wt("#143331"),v=wt("#dbe6f7");r.add(T,"#fff",null,S=>{let C=Math.hypot(S.x,S.z)/p;return b.clone().lerp(v,C<.2?.05:C<.62?.72+a()*.28:a()*a()*.55)})}r.add(new ne(.09,.12,.5,6),"#2a1c18",nt(0,.2));let l=new gn(r.geometry(),ia(new ie({vertexColors:!0,roughness:1,side:xe}),"pine"),i),h=new Oe;for(let u=0;u<i;u++){let f=a()*Pt,d=ae(t,e,Math.pow(a(),.8)),p=1.1+a()*1.5;h.position.set(Math.cos(f)*d,-.1+d*.008,Math.sin(f)*d),h.rotation.y=a()*Pt,h.scale.set(p*.9,p*(.95+a()*.35),p*.9),h.updateMatrix(),l.setMatrixAt(u,h.matrix)}return l.frustumCulled=!1,l}function rd(i,t,e,n,s){let r=new Mn,a=new Xt(1,1,1).translate(0,.5,0);r.index=a.index;for(let f of["position","normal","uv"])r.setAttribute(f,a.attributes[f]);let o=Ne(77),c=[],l=[];for(let f=0;f<i;f++){let d=o()*Pt,p=ae(t,e,o()),x=2+o()*o()*9*(p/e);c.push(Math.cos(d)*p,-2.6,Math.sin(d)*p,-d),l.push(1.6+o()*2.2,x+2.6,1.6+o()*2.2,o())}r.setAttribute("iA",new Be(new Float32Array(c),4)),r.setAttribute("iB",new Be(new Float32Array(l),4)),r.instanceCount=i;let h=new we({uniforms:{...bt,uWall:{value:wt(n.fog).multiplyScalar(.42)},uW1:{value:wt(s[0])},uW2:{value:wt(s[1])}},vertexShader:nn+"attribute vec4 iA, iB; varying vec2 vQ; varying float vD, vS, vT; varying vec2 vXZ; void main(){ vec3 p = position * iB.xyz; float c = cos(iA.w), s = sin(iA.w); p.xz = mat2(c, -s, s, c) * p.xz; p += iA.xyz; float side = abs(normal.x) > .5 ? iB.z : iB.x; vQ = vec2(uv.x * side, uv.y * iB.y) * vec2(2.3, 1.9); vS = iB.w + dot(normal, vec3(3., 0., 7.)); vT = normal.y; vXZ = p.xz; vec4 mv = modelViewMatrix * vec4(p, 1.); vD = length(mv.xyz); gl_Position = projectionMatrix * mv; }",fragmentShader:nn+`varying vec2 vQ, vXZ; varying float vD, vS, vT; uniform vec3 uWall, uW1, uW2; void main(){ { float k = sst(.12, .42, dot(normalize(vXZ), normalize(cameraPosition.xz))); if (k > .5) discard; } vec2 id = floor(vQ), f = fract(vQ); float r = h11(dot(id, vec2(12.7, 57.3)) + vS * 91.); float w = step(.24, f.x) * step(f.x, .76) * step(.3, f.y) * step(f.y, .78) * step(vT, .5); float on = step(.52, r) * (.55 + .45 * h11(r * 77.)); vec3 c = uWall * (.8 + .5 * vT); c = mix(c, mix(uW1, uW2, h11(r * 13.)) * 2.6 * on + uWall * .6, w); gl_FragColor = vec4(fogged(c, vD * .72), 1.);
#include <tonemapping_fragment>
    #include <colorspace_fragment>
    }`}),u=new Nt(r,h);return u.frustumCulled=!1,u}function ad(i,t,e,n=.7,s=11){let r=[];for(let a=0;a<i.length;a++){let o=i[a],c=i[(a+1)%i.length];for(let l=0;l<=s;l++){let h=l/s;r.push({p:[ae(o[0],c[0],h),t-Math.sin(h*Math.PI)*n,ae(o[1],c[1],h)],s:.55,c:wt(e),a:.95,ph:(l*.37+a*.2)%1,u:-1})}}return kn(r)}function od(i,t=!0){let e=new me,n=new Te,s=[[0,0],[.06,0],[.075,.015],[.11,.055],[.1,.055],[.06,.025],[0,.02]].map(([a,o])=>new it(a,o)),r=new Hn(s,18);for(let[a,o,c=0]of i)if(e.add(r,"#b5552a",nt(a,c,o)),t){let l=Ml(.15);l.position.set(a,c+.045,o),n.add(l)}return n.add(new Nt(e.geometry(),Ge(new ie({vertexColors:!0,roughness:.8}),{sss:"#ff8a40",amount:.4})),kn(i.map(([a,o,c=0])=>({p:[a,c+.13,o],s:.75,c:wt("#ff9a3a"),a:.55,u:-1})))),n}var ld={clearing(i,t,e){i.add(sd(e>=2?96:64,12.5,32,t,e));let n=new me,s=new me,r=a=>nt(-10.5,.35,-13,0,.6).multiply(a);for(let a=0;a<9;a++)n.add(new ne(.15,.15,4,8).rotateZ(Math.PI/2),a%2?"#5b3a24":"#6b4630",r(nt(0,a*.27,1.5))),n.add(new ne(.15,.15,3.2,8).rotateX(Math.PI/2),"#54351f",r(nt(1.9,a*.27,0))),n.add(new ne(.15,.15,3.2,8).rotateX(Math.PI/2),"#54351f",r(nt(-1.9,a*.27,0)));for(let a of[-1,1])n.add(new Xt(4.9,.26,2.7),"#e6eefb",r(nt(0,3,a*1.02,a*.72)));n.add(new Xt(.6,1.5,.6),"#59504e",r(nt(1.1,3.6,-.5)));for(let a of[-1.1,1.1])s.add(new Xt(.78,.86,.06),"#ffa848",r(nt(a,1.25,1.68)),()=>4.5);s.add(new Xt(.7,1.5,.05),"#7a3a1c",r(nt(0,.8,1.68)),()=>.7),i.add(new Nt(n.geometry(),Hi({roughness:.95})),new Nt(s.geometry(),na()))},aurora(i,t,e){i.add(sd(e>=2?70:44,17,34,t,e));let n=new me,s=Ne(3);for(let r=0;r<26;r++){let a=s()*Pt,o=7.5+s()*10,c=.3+s()*.9,l=new Cn(c,1),h=l.attributes.position;for(let u=0;u<h.count;u++)h.setY(u,Math.max(-.1,h.getY(u)*.55));l.computeVertexNormals(),n.add(l,"#dbe7f8",nt(Math.cos(a)*o,0,Math.sin(a)*o,0,s()*6))}i.add(new Nt(n.geometry(),Ge(Hi(),{sss:"#70a8ff",amount:.4})))},hearth(i,t,e,n){let s=new me,r=new me,a=7.2,o=Ne(8);for(let h=0;h<15;h++)for(let u=0;u<4;u++){let f=u*Math.PI/2,d=.8+o()*.35;s.add(new ne(.3,.3,a*2+.6,10).rotateZ(Math.PI/2),"#6e4529",nt(-Math.sin(f)*a,h*.55+.25,-Math.cos(f)*a,0,f),()=>d)}let c=(h,u,f,d,p=.5)=>{let x=.75+o()*.4;s.add(new Xt(f*.96,d*.95,p),"#8b8078",nt(h,u,-6.7+o()*.08,0,(o()-.5)*.04),()=>x)};for(let h=0;h<13;h++)for(let u=0;u<6;u++){let f=(u-2.5)*.72+h%2*.2-.1,d=h*.55+.27;Math.abs(f)<1&&d<1.9||c(f,d,.72,.55,.9)}s.add(new Xt(5.2,.22,1.4),"#4a2a16",nt(0,2.35,-6.4)),s.add(new Xt(2.3,.1,1.8),"#3a3634",nt(0,.06,-6.2)),s.add(new Xt(2.2,2,.1),"#171210",nt(0,1,-6.95));for(let[h,u]of[[-.3,.2],[.3,-.25],[0,.05]])s.add(new ne(.1,.11,1.2,9).rotateZ(Math.PI/2),"#3a2013",nt(h*.5,.25+Math.abs(h)*.25,-6.35,0,u));for(let h=0;h<4;h++){let u=-1.65+h*1.1,f=["#b3202c","#1f5a45","#e8dfcf","#c2185b"][h];s.add(new ne(.13,.12,.5,12),f,nt(u,1.95,-5.7)),s.add(new De(.14,12,8),f,nt(u+.08,1.7,-5.7,0,0,0,1.35,.85,1)),s.add(new ne(.15,.15,.12,12),"#f7f3ec",nt(u,2.2,-5.7))}for(let h of[-2.1,-1.7,1.8,2.2])s.add(new ne(.07,.07,.3+o()*.25,12),"#f3e6cc",nt(h,2.6,-6.3));for(let h of[-1,1]){r.add(new Xt(2,2.2,.05),"#4f78c8",nt(h*5,3,-6.86),()=>.85);for(let u of[-1,0,1])s.add(new Xt(.09,2.4,.12),"#4a2a16",nt(h*5+u,3,-6.8));for(let u of[-1.1,0,1.1])s.add(new Xt(2.2,.09,.12),"#4a2a16",nt(h*5,3+u,-6.8))}i.add(new Nt(s.geometry(),Hi({roughness:.78})),new Nt(r.geometry(),na()));for(let h=0;h<5;h++){let u=Ml(.9+o()*.5,.55);u.position.set(-.55+h*.27,.28,-6.2+h%2*.12),i.add(u)}i.add(kn([{p:[0,.9,-5.9],s:6,c:wt("#ff7a24"),a:.7,u:-1},...[-2.1,-1.7,1.8,2.2].map(h=>({p:[h,2.98,-6.3],s:.7,c:wt("#ffb060"),a:1.1,u:-1}))]));let l=new ns("#ff8436",60,14,1.8);l.position.set(0,1.2,-5.2),i.add(l),n.flicker=l},home(i,t){let e=new me,n=new me,s=7,r=Ne(18),a="#5d6f86",o=[];for(let l=0;l<4;l++){let h=l*Math.PI/2,u=(f,d,p)=>nt(0,0,0,0,h).multiply(nt(f,d,-s+p));e.add(new Ke(s*2,8),a,u(0,4,0)),e.add(new Xt(s*2,1.5,.08),"#e8e4dc",u(0,.75,.03)),e.add(new Xt(s*2,.09,.16),"#f4f1ea",u(0,1.52,.06)),e.add(new Xt(s*2,.26,.14),"#f4f1ea",u(0,.13,.07));for(let f=0;f<9;f++)e.add(new Xt(1.2,1,.05),"#dcd7cd",u(-6.2+f*1.55,.83,.08))}n.add(new Ke(3,3.4),"#1d3a86",nt(0,3.6,-s+.05),()=>.9);for(let l of[-1.5,0,1.5])e.add(new Xt(.1,3.5,.12),"#f4f1ea",nt(l,3.6,-s+.1));for(let l of[1.88,3.6,5.32])e.add(new Xt(3.1,.1,.12),"#f4f1ea",nt(0,l,-s+.1));for(let l of[-1,1])for(let h=0;h<7;h++)e.add(new ne(.13,.17,5,8),h%2?"#a7323b":"#8f2630",nt(l*(1.75+h*.17),3,-s+.3));e.add(new ne(.05,.05,6.4,10).rotateZ(Math.PI/2),"#caa35a",nt(0,5.6,-s+.34));for(let l=0;l<6;l++){e.add(new Xt(2.6,.07,.5),"#5a3822",nt(-5,1.6+l*.72,-s+.3));let h=-6.2;for(;h<-3.9;){let u=.07+r()*.09,f=.4+r()*.2;r()>.15&&e.add(new Xt(u,f,.34),["#b3432f","#2f5f6b","#d9b36a","#e9e2d2","#50406a","#2f6b46"][Math.floor(r()*6)],nt(h,1.65+l*.72+f/2,-s+.3)),h+=u+.012}}for(let l of[-6.32,-3.68])e.add(new Xt(.08,4.4,.5),"#5a3822",nt(l,3.4,-s+.3));for(let[l,h,u,f]of[[4.2,3.9,1.1,1.4],[5.6,4.2,.8,.8],[5.6,3.1,.8,1],[4.2,2.6,1.1,.7]])e.add(new Xt(u,f,.08),"#c9a052",nt(l,h,-s+.06)),e.add(new Xt(u-.16,f-.16,.09),"#f4efe4",nt(l,h,-s+.07)),e.add(new Xt(u-.4,f-.4,.1),["#c96b4a","#4a7a8c","#e2b04a","#7a5a86"][Math.floor(r()*4)],nt(l,h,-s+.07));e.add(new ne(.03,.03,2.6,8),"#b89252",nt(-2.9,1.3,-6)),n.add(new ne(.3,.52,.6,20,1,!0),"#ffcf8a",nt(-2.9,2.75,-6),()=>2.4),e.add(new Xt(3.2,.5,1.1),"#3c5a58",nt(4.6,.55,-5.9)),e.add(new Xt(3.2,.9,.3),"#355250",nt(4.6,1.05,-6.35));for(let l of[-1,1])e.add(new Xt(.3,.75,1.1),"#355250",nt(4.6+l*1.6,.75,-5.9));e.add(new Xt(.6,.6,.2),"#e8b04a",nt(3.7,1.1,-6,-.2,.2,.1));for(let l=0;l<26;l++)o.push({p:[-1.4+r()*2.8,2.2+r()*1.6,-s+.07],s:.28+r()*.3,c:wt(r()>.4?"#ffb060":"#9cc4ff"),a:.7,u:-1});o.push({p:[-2.9,2.75,-5.9],s:4.4,c:wt("#ffb35c"),a:.5,u:-1}),i.add(new Nt(e.geometry(),Hi({roughness:.7})),new Nt(n.geometry(),na()),kn(o));let c=new ns("#ffc07a",34,12,1.8);c.position.set(-2.9,2.8,-5),i.add(c)},studio(i,t){let e=new Nt(new ne(11,11,14,48,1,!0),ia(new ie({color:wt(t.mid).lerp(wt("#8a93a8"),.35),roughness:.9,side:je}),"cyc"));e.position.y=6.9,i.add(e);let n=new me,s=new me;for(let[r,a,o,c,l,h]of[[-6,4.4,-4,2.4,3.2,"#cfe0ff"],[6.2,4,-3.4,2.2,2.8,"#ffd9a8"],[0,8.6,-5,4,1.6,"#ffffff"]]){let u=new oe().lookAt(dt(r,a,o),dt(0,2.4,0),dt(0,1,0)).setPosition(r,a,o);n.add(new Ke(c,l).rotateY(Math.PI),h,u,()=>3.2),s.add(new Xt(c+.16,l+.16,.3),"#16161c",u.clone().multiply(nt(0,0,.18)))}i.add(new Nt(n.geometry(),na()),new Nt(s.geometry(),Hi({roughness:.5})))},balcony(i,t,e){i.add(rd(e>=2?150:90,17,42,t,["#ffc878","#ff9a5a"]));let n=new me,s=6.4,r=88;for(let l=0;l<r;l++){let h=l/r*Pt;n.add(new ne(.03,.03,1,6),"#20222c",nt(Math.cos(h)*s,.55,Math.sin(h)*s))}for(let[l,h]of[[1.08,.06],[.12,.04]])n.add(new xn(s,h,8,96).rotateX(Math.PI/2),l>1?"#a8763f":"#20222c",nt(0,l));let a=Ne(6),o=bl(.5);for(let l=0;l<9;l++){let h=l/9*Pt+.3,u=Math.cos(h)*5.7,f=Math.sin(h)*5.7;n.add(new ne(.26,.19,.42,14),"#b8643a",nt(u,.21,f));for(let d=0;d<26;d++){let p=a()*Pt,x=.4+a()*.75;n.add(new De(.07,5,4),a()>.5?"#2f6b3e":"#3f8450",nt(u+Math.cos(p)*a()*.3,x,f+Math.sin(p)*a()*.3,a(),a(),0,1.6,.5,.8))}for(let d=0;d<5;d++)n.add(o,l%2?"#ff8a1a":"#ff3f6c",nt(u+(a()-.5)*.5,.75+a()*.45,f+(a()-.5)*.5,0,0,0,1.5))}i.add(new Nt(n.geometry(),Hi({roughness:.55})));let c=Array.from({length:8},(l,h)=>[Math.cos(h/8*Pt)*s,Math.sin(h/8*Pt)*s]);i.add(ad(c,5.4,"#ffb85e",.8,9))},rooftop(i,t,e){i.add(rd(e>=2?170:100,13,40,t,["#ffb84d","#ff6f9c"]));let n=new me,s=6.6,r=Ne(14);for(let l=0;l<4;l++){let h=(u,f,d,p=0)=>nt(0,0,0,0,l*Math.PI/2).multiply(nt(u,f,-s+d,0,p));n.add(new Xt(s*2,.3,.3),"#d98a4e",h(0,.15,0)),n.add(new Xt(s*2+.3,.14,.42),"#f0b878",h(0,1.18,0));for(let u=0;u<27;u++)n.add(new ne(.06,.1,.5,8),"#e59b5c",h(-6.4+u*.49,.52,0)),n.add(new ne(.1,.06,.4,8),"#e59b5c",h(-6.4+u*.49,.95,0));n.add(new ne(.05,.06,4.6,8),"#3b2a36",h(-s,2.3,0))}for(let[l,h]of[[-5,-5.3],[-3.5,-5.6]]){n.add(new ne(.62,.62,1.1,22),"#17171c",nt(l,1.35,h));for(let u=0;u<4;u++)n.add(new xn(.63,.03,6,26).rotateX(Math.PI/2),"#24242b",nt(l,.98+u*.25,h));n.add(new ne(.2,.6,.22,20),"#17171c",nt(l,2,h)),n.add(new Xt(1.4,.8,1.4),"#c87a48",nt(l,.4,h))}let a=bl(.45);for(let l=0;l<4;l++)for(let h=0;h<56;h++){let u=h/55,f=nt(0,0,0,0,l*Math.PI/2).multiply(nt(-s+u*s*2,3.9-Math.abs(Math.sin(u*Math.PI*4))*.55,-s,r()*6,r()*6,0,2.3));n.add(a,h%4<2?"#ff8a10":"#ffc21a",f)}i.add(new Nt(n.geometry(),Hi({roughness:.75,side:xe}))),i.add(ad([[-s,-s],[s,-s],[s,s],[-s,s]],4.6,"#ffab42",.9,14)),i.add(id(),od(Array.from({length:12},(l,h)=>[Math.cos(h/12*Pt+.13)*3.75,Math.sin(h/12*Pt+.13)*3.75])));let o=new me;for(let l=0;l<6;l++){let h=l*1.05+.4,u=new Tn(.5,4);o.add(u,["#ff3f6c","#ffd23a","#2dd4bf","#ff7a1a","#b78bff","#fff"][l],nt(Math.cos(h)*17,8+l*1.1,Math.sin(h)*17,.3,-h-Math.PI/2,.3))}let c=new Nt(o.geometry(),new mn({vertexColors:!0,side:xe,fog:!0}));i.add(c),i.userData.bob=c},courtyard(i,t,e){let n=new me,s=[],r=7.4,a=10,o=2*r*Math.tan(Math.PI/a),c=[],l=new zn([[-o/2,0],[o/2,0],[o/2,5.6],[-o/2,5.6]].map(([m,g])=>new it(m,g))),h=new ji,u=o*.33;h.moveTo(-u,.35),h.lineTo(-u,2.5);let f=7;for(let m=0;m<f;m++){let g=Math.PI-m/f*Math.PI,_=Math.PI-(m+1)/f*Math.PI,M=(S,C=1)=>[Math.cos(S)*u*C,2.5+Math.sin(S)*u*1.25*C],[y,T]=M((g+_)/2,1.17),[b,v]=M(_);h.quadraticCurveTo(y,T,b,v)}h.lineTo(u,.35),h.lineTo(-u,.35),l.holes.push(h);let d=new Qn(l,{depth:.55,bevelEnabled:!0,bevelSize:.05,bevelThickness:.05,bevelSegments:2,curveSegments:8});for(let m=0;m<a;m++){let g=m/a*Pt,_=nt(0,0,0,0,g).multiply(nt(0,0,-r-.5));n.add(d,m%2?"#d9a06a":"#cf9560",_),n.add(new Xt(o+.2,.3,1.1),"#b87848",_.clone().multiply(nt(0,5.7,.4))),n.add(new Xt(o+.2,.16,1.05),"#eaf0fa",_.clone().multiply(nt(0,5.92,.4)));for(let y of[-o/2])n.add(new ne(.17,.22,2.6,14),"#e4b383",_.clone().multiply(nt(y,1.3,.75))),n.add(new Xt(.55,.22,.55),"#c98a58",_.clone().multiply(nt(y,2.7,.75)));let M=dt(0,2.75,.2).applyMatrix4(_);s.push({p:M.toArray(),s:2.2,c:wt(["#ffb14a","#ff7a5a","#7fe0c8"][m%3]),a:.75,u:-1}),c.push([Math.cos(g+.31)*6.2,Math.sin(g+.31)*6.2])}let p=new me;s.forEach(m=>p.add(new De(.17,12,10),"#fff",nt(...m.p),()=>m.c.clone().multiplyScalar(5))),i.add(new Nt(n.geometry(),Hi({roughness:.82})),new Nt(p.geometry(),na()),kn(s),od(c,e>0),id());let x=new Nt(new ne(r+2.6,r+2.6,5.4,40,1,!0),ia(new ie({color:"#33224a",roughness:1,side:je}),"crt"));x.position.y=2.7,i.add(x)}},zv={clearing:"snow",aurora:"ice",hearth:"wood",home:"wood",studio:"studio",balcony:"tile",rooftop:"tile",courtyard:"stone"},Cl=class{constructor(t){this.scene=t,this.group=new Te,t.add(this.group),Zr(),this.hemi=new Rr("#fff","#fff",1),this.key=new Os("#fff",2),this.key.position.set(8,7.4,4.2),this.key.castShadow=!0;let e=this.key.shadow.camera;e.left=-6.4,e.bottom=-5.6,e.right=6.4,e.top=6.6,e.near=1,e.far=26,this.key.shadow.bias=-6e-4,this.key.shadow.normalBias=.03,this.key.shadow.radius=7,this.key.shadow.blurSamples=12,this.rim=new Os("#fff",1.4),this.rim.position.set(-6,4.4,-7),this.fill=new ns("#ffb060",6,7,1.6),this.fill.position.set(0,1.5,0),t.add(this.hemi,this.key,this.rim,this.fill),t.fog=new ur("#333",.02)}build(t,e,n){let s=this.mood=Jr[e]||Jr.classic,r=this.indoor=Uv.has(t),a=ld[t]?t:"clearing";this.id=a;for(let p of[...this.group.children])Xs(p);this.flicker=null,this.group.add(Ov(s,{aurora:a==="aurora",mountains:a==="clearing"?.72:a==="aurora"?1.25:0,horizon:a==="aurora"?.35:1})),this.floor=Bv(zv[a],s,n),this.group.add(this.floor);let o=this.set=new Te;this.group.add(o),ld[a](o,s,n,this);let c=a==="hearth"||a==="home",l=wt(s.key),h=wt(s.sky),u=wt(s.gnd);c&&(l.lerp(wt("#ffd2a0"),.6),h.lerp(wt("#c9a083"),.6),u.lerp(wt("#6b4630"),.7));let f=c?1.25:a==="studio"?1.6:1;this.hemi.color.copy(h),this.hemi.groundColor.copy(u),this.hemi.intensity=1.25*f,this.key.color.copy(l),this.key.intensity=s.keyI*(c?1.15:a==="studio"?1.7:1.1),this.rim.color.set(s.rim),this.rim.intensity=s.rimI*(r?.7:1.1),bt.uKeyDir.value.copy(this.key.position).normalize(),bt.uKeyCol.value.copy(l).multiplyScalar(s.keyI*.62),bt.uRimDir.value.copy(this.rim.position).normalize(),bt.uRimCol.value.set(s.rim).multiplyScalar(s.rimI*(r?.5:.75)),bt.uSkyCol.value.copy(h).multiplyScalar(.95*f),bt.uGndCol.value.copy(u).multiplyScalar(.75*f);let d=wt(s.fog);return r&&d.lerp(wt(c?"#4a2f28":s.mid),.8),bt.uFogCol.value.copy(d),bt.uFogD.value=r?.008:a==="clearing"?.026:.02,this.scene.fog.color.copy(d),this.scene.fog.density=bt.uFogD.value,this}update(t){var e;this.flicker&&(this.flicker.intensity=60*(.8+.14*Math.sin(t*9.7)+.09*Math.sin(t*23.1))),(e=this.set)!=null&&e.userData.bob&&(this.set.userData.bob.rotation.y=Math.sin(t*.13)*.12)}},Pl=class{constructor(t){this.scene=t;let e=this.N=1600;this.i=0;let n=this.g=new Se;for(let[s,r]of[["position",3],["aV",3],["aC",4],["aB",4]])n.setAttribute(s,new Qe(new Float32Array(e*r),r).setUsage(Xc));n.attributes.aB.array.fill(-99),this.pts=new Ls(n,new we({transparent:!0,depthWrite:!1,blending:Mo,blendSrc:bo,blendDst:Dr,uniforms:bt,vertexShader:nn+`attribute vec3 aV; attribute vec4 aC, aB; uniform float uPx; varying vec4 vC; varying vec3 vK; // aB: birth, life, kind, seed
        void main(){ float t = uTime - aB.x, k = aB.z, L = t / aB.y; if (L < 0. || L > 1.) { gl_Position = vec4(0., 0., 9., 1.); gl_PointSize = 0.; return; } float s = aB.w; vec3 p = position;
          float drag = k < .5 ? 2.6 : k < 1.5 ? 1.7 : k < 2.5 ? 1.9 : k < 3.5 ? 1.2 : k < 4.5 ? 1.5 : k < 5.5 ? 1.15 : 1.6; p += aV * (1. - exp(-drag * t)) / drag;
          float grav = k < .5 ? .35 : k < 1.5 ? 1.25 : k < 2.5 ? .45 : k < 3.5 ? -.12 : k < 4.5 ? .2 : k < 5.5 ? .85 : -.35; p.y -= grav * t * t * .5 / (1. + t * .7);
          if (k > .5 && k < 4.) p.xz += vec2(sin(t * (1.6 + s) + s * 40.), cos(t * (1.3 + s) + s * 23.)) * .16 * min(t, 2.); if (k > 5.5) p.x += t * .12; if (k < 5. ) p.y = max(p.y, .03);
          vec4 mv = modelViewMatrix * vec4(p, 1.); float fade = sst(0., .04, L) * (1. - sst(.62, 1., L)); if (k > 2.5 && k < 3.5) fade *= .5 + .5 * sin(uTime * (3. + s * 4.) + s * 50.); if (k > 4.5 && k < 5.5) fade *= .55 + .45 * sin(uTime * 34. + s * 90.);
          float grow = k > 5.5 ? 1. + L * 3.5 : k < .5 ? 1. + L : 1.; vC = vec4(aC.rgb, fade); vK = vec3(k, t * (3. + s * 5.) + s * 6., s); gl_PointSize = aC.a * grow * uPx / -mv.z; gl_Position = projectionMatrix * mv; }`,fragmentShader:`float sst(float a, float b, float x){ float t = clamp((x - a) / (b - a), 0., 1.); return t * t * (3. - 2. * t); } varying vec4 vC; varying vec3 vK; void main(){ vec2 q = gl_PointCoord * 2. - 1.; float k = vK.x, d = length(q), a, add = 0.; vec3 c = vC.rgb; float cs = cos(vK.y), sn = sin(vK.y); vec2 r = mat2(cs, -sn, sn, cs) * q;
          if (k < .5) { a = sst(1., .2, d) * .75; } else if (k < 1.5) { float f = abs(cos(vK.y * 1.7)); a = step(abs(r.x), .62) * step(abs(r.y), .36 * (.2 + f)); c *= .55 + .7 * f; } else if (k < 2.5) { float f = .35 + .65 * abs(cos(vK.y)); a = sst(.1, 0., length(vec2(r.x * (1.25 + r.y * .4), r.y / f)) - .72); c *= .6 + .5 * gl_PointCoord.x; }
          else if (k < 4.5) { float g = pow(max(0., 1. - d), 3.); if (k > 3.5) g += (pow(max(0., 1. - abs(q.x) * 9.), 2.) + pow(max(0., 1. - abs(q.y) * 9.), 2.)) * pow(max(0., 1. - d), 1.5); a = g; add = 1.; c *= 3.; } else if (k < 5.5) { a = pow(max(0., 1. - d), 2.); add = 1.; c *= 6.; } else a = sst(1., 0., d) * .13;
          a *= vC.a; if (a < .003) discard; gl_FragColor = vec4(c * a, a * (1. - add));
#include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`})),this.pts.frustumCulled=!1,this.pts.renderOrder=8,t.add(this.pts)}emit(t,e){let n=this.g.attributes,s=bt.uTime.value;for(let r=0;r<t;r++){let a=this.i=(this.i+1)%this.N,o=e(r);n.position.setXYZ(a,...o.p),n.aV.setXYZ(a,...o.v),n.aC.setXYZW(a,o.c.r,o.c.g,o.c.b,o.s),n.aB.setXYZW(a,s+(o.delay||0),o.life,o.kind,Math.random())}for(let r in n)n[r].needsUpdate=!0}burst(t,e="snow",n=70,s=1,r=1){let a={snow:[0,["#ffffff","#dbe8ff"],.1,2.2,1.7],confetti:[1,["#ff3f6c","#ffc93a","#2dd4bf","#6b8cff","#fff","#ff7a1a"],.13,4.6,4.2],petals:[2,["#ff9a1a","#ffc93a","#ff5a2a","#ff3f7c"],.15,3.4,5],fireflies:[3,["#ffd76a","#c8ff7a","#ffe9a8"],.16,1.5,6.5],stars:[4,["#ffe7b0","#fff","#bcd8ff"],.24,3,3],diyas:[3,["#ff8a2a","#ffb04a","#ffd27a"],.24,1.3,7]}[e]||[0,["#fff"],.1,2,2],o=a[1].map(wt);this.emit(n,c=>{let l=Math.random()*Pt,h=Math.random(),u=a[3]*s*(.35+Math.random()*.75),f=.35+h*1.1;return{p:[t.x+(Math.random()-.5)*.15,t.y,t.z+(Math.random()-.5)*.15],v:[Math.cos(l)*u*.7,u*f,Math.sin(l)*u*.7],c:o[c%o.length],s:a[2]*r*(.6+Math.random()*.8),life:a[4]*(.6+Math.random()*.6),kind:a[0]}})}shed(t,e=160){let n=[wt("#ffffff"),wt("#d4e4ff")];this.emit(Math.min(e,t.length/4),()=>{let s=Math.floor(Math.random()*t.length/4)*4;return{p:[t[s],t[s+1],t[s+2]],v:[t[s]*.5,.4*Math.random(),t[s+2]*.5],c:n[s%2],s:.05+Math.random()*.12,life:1.4+Math.random()*1.6,kind:0,delay:Math.random()*.5}})}firework(t,e,n=90){let s=wt(e),r=wt("#fff2d0");this.emit(n,a=>{let o=Math.random()*2-1,c=Math.random()*Pt,l=Math.sqrt(1-o*o),h=5.2*(.8+Math.random()*.3);return{p:[t.x,t.y,t.z],v:[Math.cos(c)*l*h,o*h,Math.sin(c)*l*h],c:a%6?s:r,s:.26,life:1.5+Math.random()*.9,kind:5}})}steam(t,e=3,n=.35){let s=wt("#e8eefc");this.emit(e,()=>({p:[t.x,t.y,t.z],v:[(Math.random()-.5)*.25,.7+Math.random()*.4,(Math.random()-.5)*.25],c:s,s:n,life:1.6+Math.random(),kind:6}))}weather(t,e,n,s){if(this.w&&(this.scene.remove(this.w),this.w.geometry.dispose(),this.w.material.dispose(),this.w=null),bt.uWind.value=t==="blizzard"?1.5:n?.08:.35,t==="off")return;let r=t==="confetti",a=t==="fireflies",o=t==="stardust",c=t==="petals"||r,l=a||o||n&&!c,h=Math.round((t==="blizzard"?2600:a||o?420:r?460:c?260:l?170:1300)*[.35,.65,1,1.2][e]),u=new Se,f=new Float32Array(h*3),d=new Float32Array(h*2);for(let p=0;p<h;p++)f[p*3]=Math.random(),f[p*3+1]=Math.random(),f[p*3+2]=Math.random(),d[p*2]=Math.random(),d[p*2+1]=Math.random();u.setAttribute("position",new Qe(f,3)),u.setAttribute("aR",new Qe(d,2)),this.w=new Ls(u,new we({transparent:!0,depthWrite:e>=2&&!l,defines:{PETAL:+c,DUST:+l,HUE:r?1:a?2:0},uniforms:{...bt,uFall:{value:t==="blizzard"?2.7:c?.62:o?.32:l?-.05:.62},uBlow:{value:t==="blizzard"?3:0},uBhai:this.bhai||={value:0},uWord:this.word||={value:null}},vertexShader:nn+`attribute vec2 aR; uniform float uPx, uFall, uBlow; varying float vA, vS; varying vec2 vR; void main(){ vec3 B = vec3(24., 13., 24.); float sp = uFall * (.6 + .8 * aR.x); vec3 p = position * B; p.y = mod(p.y - uTime * sp, B.y); p.x += uTime * uBlow * (.6 + aR.y) + sin(uTime * (.35 + aR.y * .5) + aR.x * 40.) * .55; p.z += cos(uTime * (.3 + aR.x * .4) + aR.y * 40.) * .55; p.xz += uGust * 2.; p.xz = mod(p.xz, B.xz) - B.xz * .5; vec4 mv = modelViewMatrix * vec4(p, 1.); float z = -mv.z;
        #if PETAL
        float s = .16 * (.7 + aR.x * .6);
        #elif DUST
        float s = HUE == 2 ? .13 : .05;
        #else
        float s = .048 * (.55 + aR.x);
        #endif
        float px = s * uPx / z; float blur = clamp((9. - z) / 7., 0., 1.); px *= 1. + blur * 2.6; gl_PointSize = max(px, 1.6); vA = min(1., px / 1.6) * sst(0., .7, p.y) * sst(B.y, B.y - 1.5, p.y) * sst(1.2, 3., z) * mix(1., .3, blur); vS = blur; vR = aR; gl_Position = projectionMatrix * mv; }`,fragmentShader:nn+`varying float vA, vS; varying vec2 vR; uniform vec3 uSkyCol, uKeyCol; uniform float uBhai; uniform sampler2D uWord; void main(){ vec2 q = gl_PointCoord * 2. - 1.; float a, t = uTime * (1. + vR.y * 1.5) + vR.x * 30.;
        #if PETAL
        float c = cos(t), s = sin(t); q = mat2(c, -s, s, c) * q; float f = .3 + .7 * abs(cos(t * .8)); a = sst(.12, 0., length(vec2(q.x * (1.2 + q.y * .35), q.y / f)) - .7); vec3 k = mix(vec3(1., .33, .03), vec3(1., .68, .10), vR.x) * (.7 + .8 * f);
        #if HUE == 1
        k = clamp(abs(mod(vR.x * 6. + vec3(0., 4., 2.), 6.) - 3.) - 1., .06, 1.) * (.6 + .7 * f);
        #endif
        #elif DUST
        a = pow(max(0., 1. - length(q)), 2.) * (.4 + .6 * sin(t)); vec3 k = vec3(1., .72, .38) * 1.8;
        #if HUE == 2
        k = vec3(.72, 1., .22) * 3.; a *= .3 + 1.4 * pow(.5 + .5 * sin(uTime * (.8 + vR.y) + vR.x * 50.), 3.);
        #endif
        #else
        a = sst(1., mix(.25, .75, vS), length(q)); vec3 k = (uSkyCol * 1.1 + uKeyCol * .7 + .12) * 1.15; if (uBhai > .5) { a = texture2D(uWord, vec2(gl_PointCoord.x, 1. - gl_PointCoord.y)).a; k *= 1.6; }
        #endif
        a *= vA; if (a < .05) discard; gl_FragColor = vec4(k, a);
#include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})),this.w.frustumCulled=!1,this.w.renderOrder=7,this.scene.add(this.w)}},Il=class{constructor(t){this.parts=t,this.group=new Te,this.R=3.5,this.a=2.2,this.v=.12,this.boost=0;let e=new me,n=this.R;for(let f of[n-.075,n+.075])e.add(new xn(f,.011,6,120).rotateX(Math.PI/2),"#c7ccd6",nt(0,.045));for(let f=0;f<90;f++){let d=f/90*Pt;e.add(new Xt(.25,.022,.05),"#5a3a26",nt(Math.cos(d)*n,.022,Math.sin(d)*n,0,-d))}let s=new ie({vertexColors:!0,roughness:.36,metalness:.25});this.group.add(new Nt(e.geometry(),s));let r=(f,d,p,x,m,g=0,_=0)=>[new ne(f,f,d,18),nt(p,x,m,g,0,_)],a=(f,d,p,x,m,g=0)=>[new Xt(f,d,p),nt(x,m,g)],o=(f,d)=>{for(let p of d)for(let x of[-.085,.085]){let[m,g]=r(.042,.018,p,.095,x,Math.PI/2);f.add(m,"#b3202c",g);let[_,M]=r(.014,.024,p,.095,x,Math.PI/2);f.add(_,"#e8bd66",M)}},c=new me,l=(f,d,[p,x])=>f.add(p,d,x),h="#1f58b0";l(c,"#17181e",a(.46,.035,.15,0,.13)),l(c,h,r(.068,.24,.07,.215,0,0,Math.PI/2)),l(c,"#e8bd66",r(.071,.012,0,.215,0,0,Math.PI/2)),l(c,"#e8bd66",r(.071,.012,.13,.215,0,0,Math.PI/2)),l(c,"#17181e",r(.07,.02,.195,.215,0,0,Math.PI/2)),l(c,"#17181e",r(.02,.09,.14,.315,0)),l(c,"#e8bd66",r(.026,.014,.14,.36,0)),l(c,"#e8bd66",r(.022,.035,.04,.295,0)),l(c,h,a(.14,.16,.17,-.13,.23)),l(c,"#b3202c",a(.19,.02,.21,-.13,.325)),l(c,"#ffdf9a",a(.07,.06,.175,-.13,.26)),l(c,"#b3202c",a(.03,.05,.15,.235,.12)),o(c,[-.14,-.02,.1,.19]);let u=f=>{let d=new me;l(d,"#17181e",a(.36,.03,.14,0,.13)),l(d,f,a(.36,.09,.16,0,.19)),l(d,"#f4ead6",a(.36,.09,.158,0,.275));for(let p=0;p<4;p++)l(d,"#ffcf7a",a(.055,.06,.164,-.13+p*.087,.275));return l(d,"#2b2f3a",a(.39,.022,.185,0,.33)),o(d,[-.11,.11]),d};this.cars=[c,u("#b3202c"),u("#1f6b4a"),u("#1f58b0")].map((f,d)=>{let p=new Nt(f.geometry(),s);return p.castShadow=!1,p.scale.setScalar(1.25),p.userData.off=d?.155+(d-1)*.143+0:0,this.group.add(p),p}),this.lamp=kn([{p:[0,0,0],s:.6,c:wt("#ffe0a0"),a:1,u:-1}]),this.group.add(this.lamp)}update(t,e){this.boost=Math.max(0,this.boost-e*.25),this.a+=(this.v+this.boost*.9)*e,this.cars.forEach(r=>{let a=-(this.a-r.userData.off);r.position.set(Math.cos(a)*this.R,0,Math.sin(a)*this.R),r.rotation.y=-a+Math.PI/2});let n=this.cars[0],s=dt(.31,.26,0).applyEuler(n.rotation).add(n.position);if(this.lamp.position.copy(s),this.puff=(this.puff||0)-e*(1+this.boost*4),this.puff<0){this.puff=.55;let r=dt(.175,.5,0).applyEuler(n.rotation).add(n.position);this.parts.steam(r,1,.16)}}},Ll=class{constructor(t,e){this.parts=e,this.m=new Te;let n=new Nt(wh(),new ie({vertexColors:!0,roughness:.3,emissive:"#3a2a10"})),s=new me;s.add(new De(.11,14,10),"#f0c8a8",nt(-.17,.56)),s.add(new ci(.11,.2,14),"#d21f2e",nt(-.18,.68,0,0,0,.25)),s.add(new De(.035,8,6),"#fff",nt(-.23,.78)),s.add(new De(.09,12,8),"#ffffff",nt(-.12,.5)),s.add(new De(.15,14,10),"#d21f2e",nt(-.2,.36));for(let r=0;r<5;r++)s.add(new Xt(.15,.13,.15),["#ffc93a","#2dd4bf","#ff3f6c","#6b8cff","#fff"][r],nt(-.3+r%3*.17,.81+(r>2?.13:0),(r%2-.5)*.16,0,r));this.m.add(n,new Nt(s.geometry(),new ie({vertexColors:!0,roughness:.7,emissive:"#221a10"})),kn([{p:[.55,.27,0],s:1.5,c:wt("#ffe2a0"),a:1.4,u:-1}])),this.m.scale.setScalar(.92),this.m.visible=!1,t.add(this.m),this.t=-1}fly(t){return this.t>=0?!1:(this.t=0,this.th=t,this.m.visible=!0,!0)}update(t){if(this.t<0)return;this.t+=t/7;let e=this.t;if(e>1){this.t=-1,this.m.visible=!1;return}let n=ae(-6.4,6.4,e),s=3.6+Math.sin(e*Math.PI)*1.7+Math.sin(e*22)*.06,r=-2.6,a=Math.cos(this.th),o=Math.sin(this.th);this.m.position.set(n*a+r*o,s,-n*o+r*a),this.m.rotation.set(0,this.th,Math.cos(e*Math.PI)*.32+Math.sin(e*30)*.03,"YXZ");let c=this.m.position;this.parts.emit(3,()=>({p:[c.x+(Math.random()-.5)*.4-a*.5,c.y+.15+Math.random()*.2,c.z+(Math.random()-.5)*.4+o*.5],v:[-a*.8,-.3,o*.8],c:wt(["#ffd27a","#fff","#ff9a5a"][Math.floor(Math.random()*3)]),s:.2,life:1.6,kind:4}))}};var Hv="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }",Dl=new Se;Dl.setAttribute("position",new Lt([-1,-1,0,3,-1,0,-1,3,0],3));Dl.setAttribute("uv",new Lt([0,0,2,0,0,2],2));var sa=(i,t,e={})=>new we({vertexShader:Hv,fragmentShader:`varying vec2 vUv;
float sst(float a, float b, float x){ float t = clamp((x - a) / (b - a), 0., 1.); return t * t * (3. - 2. * t); }
`+i,uniforms:t,defines:e,depthTest:!1,depthWrite:!1}),Nl=class{constructor(t,e,n=!1){this.r=t,this.tier=e,this.samples=e>=2?n?2:4:e?2:0,this.slim=n&&!!t.getContext().getExtension("EXT_color_buffer_float"),this.cam=new es,this.mesh=new Nt(Dl,null),this.mesh.frustumCulled=!1,this.dofOn=e>=2;let s=this.sizes=6;this.down=[],this.up=[],this.mDown=sa(`uniform sampler2D tA; uniform vec2 uT; uniform float uFirst; vec3 S(vec2 o){ return min(texture2D(tA, vUv + o * uT).rgb, vec3(60.)); } float K(vec3 c){ return 1. / (1. + max(c.r, max(c.g, c.b)) * uFirst); }
      void main(){ vec3 a = S(vec2(-1.)), b = S(vec2(1., -1.)), c = S(vec2(-1., 1.)), d = S(vec2(1.)), e = S(vec2(0.)); float ka = K(a), kb = K(b), kc = K(c), kd = K(d), ke = K(e) * 2.; gl_FragColor = vec4((a * ka + b * kb + c * kc + d * kd + e * ke) / (ka + kb + kc + kd + ke), 1.); }`,{tA:{value:null},uT:{value:new it},uFirst:{value:0}}),this.mUp=sa("uniform sampler2D tA, tB; uniform vec2 uT; uniform float uW; void main(){ vec2 o = uT * .5; vec3 s = texture2D(tB, vUv + o).rgb + texture2D(tB, vUv - o).rgb + texture2D(tB, vUv + vec2(o.x, -o.y)).rgb + texture2D(tB, vUv - vec2(o.x, -o.y)).rgb; gl_FragColor = vec4(mix(texture2D(tA, vUv).rgb, s * .25, uW), 1.); }",{tA:{value:null},tB:{value:null},uT:{value:new it},uW:{value:.62}});let r="uniform sampler2D tC, tD; uniform float uNear, uFar, uFocus, uAp, uMax; float lin(vec2 p){ float z = texture2D(tD, p).x * 2. - 1.; return 2. * uNear * uFar / (uFar + uNear - z * (uFar - uNear)); } float coc(float z){ float d = abs(z - uFocus); return clamp(max(0., d - uFocus * .09) / z * uAp, 0., uMax); }";this.dofU={tC:{value:null},tD:{value:null},uNear:{value:.1},uFar:{value:80},uFocus:{value:20},uAp:{value:10},uMax:{value:11},uT:{value:new it}},this.mPre=sa(r+"uniform vec2 uT; void main(){ vec3 c = vec3(0.); float w = 0.; for (int i = 0; i < 4; i++) { vec2 o = vec2(mod(float(i), 2.) - .5, floor(float(i) / 2.) - .5); vec3 s = min(texture2D(tC, vUv + o * uT).rgb, vec3(30.)); float k = 1. / (1. + max(s.r, max(s.g, s.b)) * .25); c += s * k; w += k; } gl_FragColor = vec4(c / w, lin(vUv)); }",this.dofU),this.dofU.tP={value:null},this.dofU.uStep={value:1},this.mDof=sa(`uniform sampler2D tP; uniform vec2 uT; uniform float uFocus, uAp, uMax, uStep; float coc(float z){ float d = abs(z - uFocus); return clamp(max(0., d - uFocus * .09) / z * uAp, 0., uMax); }
      void main(){ vec4 m0 = texture2D(tP, vUv); float cz = m0.a, cs = coc(cz), n = 1., near = 0., st = STEP * uStep, r = st, a = 0.; vec3 c = m0.rgb;
        for (int i = 0; i < TAPS; i++) { if (r > uMax || (i == 14 && near == 0. && cs < .3)) break; a += 2.39996323; vec4 s = texture2D(tP, vUv + vec2(cos(a), sin(a)) * uT * r); float z = s.a, q = coc(z); if (z > cz) q = clamp(q, 0., cs * 2.); float m = sst(r - .7, r + .7, q); c += mix(c / n, s.rgb, m); n += 1.; if (z < cz - .5) near += m; r += st / r; }
        gl_FragColor = vec4(c / n, max(cs, uMax * near / n * 2.) / uMax); }`,this.dofU,{TAPS:e>=3?48:34,STEP:e>=3?n?"1.45":"1.2":"1.75"}),this.compU={...this.dofU,tB:{value:null},tF:{value:null},tDof:{value:null},tFrost:{value:null},tN:{value:Zr()},uFrostK:{value:0},uTime:bt.uTime,uBloom:{value:.09},uExp:{value:1},uLift:{value:new N},uGain:{value:new N(1,1,1)},uSat:{value:1.08},uAsp:{value:1},uFlash:{value:0},uVig:{value:1},uRes:{value:new it},uDim:{value:0}},this.mComp=sa(r+`
      uniform sampler2D tB, tF, tDof, tFrost, tN; uniform float uFrostK, uTime, uBloom, uExp, uSat, uAsp, uFlash, uVig, uDim; uniform vec3 uLift, uGain; uniform vec2 uRes;
      vec3 aces(vec3 v){ v = mat3(.59719, .07600, .02840, .35458, .90834, .13383, .04823, .01566, .83777) * v; vec3 a = v * (v + .0245786) - .000090537, b = v * (.983729 * v + .4329510) + .238081; return clamp(mat3(1.60475, -.10208, -.00327, -.53108, 1.10813, -.07276, -.07367, -.00605, 1.07602) * (a / b), 0., 1.); }
      float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
      vec4 scene(vec2 p){ vec3 c = texture2D(tC, p).rgb; float k = 0.;
        #if DOF
        vec2 e = .8 / uRes * 2.; vec4 b = texture2D(tDof, p) * .3333 + (texture2D(tDof, p + e) + texture2D(tDof, p - e) + texture2D(tDof, p + vec2(e.x, -e.y)) + texture2D(tDof, p - vec2(e.x, -e.y))) * .16667; k = sst(.06, .32, b.a); c = mix(c, b.rgb, k);
        #endif
        return vec4(c, k); }
      void main(){ vec2 uv = vUv, q = uv - .5; float r2 = dot(q, q), fog = 0.; vec2 off = vec2(0.);
        #if FROST
        float drop = 0., spark = 0.;
        if (uFrostK > .001) { // breath on the window: blur, haze, beads of water, clear where a finger went
          vec2 e = vec2(1. / 256., 0.), ey = e.yx / uAsp; vec4 T = texture2D(tFrost, uv), l = texture2D(tFrost, uv - e), rr = texture2D(tFrost, uv + e), dn = texture2D(tFrost, uv - ey), up = texture2D(tFrost, uv + ey);
          float grain = texture2D(tN, uv * vec2(2.2, 2.2 / uAsp)).r;
          // It thaws the way real glass does: softly, and thinner in some places than others.
          float last = clamp((texture2D(tN, uv * vec2(.9, .9 / uAsp)).b - .3) * 1.8, 0., 1.), thaw = sst(-.55, .55, uFrostK * 2.1 - .55 - last * 1.), f0 = T.r;
          vec2 g = vec2(rr.r - l.r, up.r - dn.r); fog = sst(.1, .72, f0 * (.72 + .56 * grain)) * thaw; off += g * .05 * fog;
          for (int i = 0; i < 2; i++) { float sc = i == 0 ? 15. : 34.; vec2 cuv = uv * vec2(sc, sc / uAsp), id = floor(cuv); vec2 h2 = vec2(h(id + float(i) * 9.), h(id * 1.7 + 4.)); vec2 d = fract(cuv) - .5 - (h2 - .5) * .55; float R = (.07 + .17 * h(id + 7.)) * step(.66, h(id * 2.3)); float k = R > .01 ? 1. - sst(R * .55, R, length(d * vec2(1., .86))) : 0.; if (k > 0. && f0 > .04) { off -= d * .10 * k * sst(.04, .3, f0) * thaw; fog *= 1. - .85 * k; } }
          // Running water: a bright upside-down picture of the lights in every bead.
          float w = T.g * sst(0., .22, uFrostK); drop = sst(.26, .5, w);
          if (drop > 0.) { vec2 wn = vec2(rr.g - l.g, up.g - dn.g) * 1.7; off -= wn * .075 * drop; fog *= 1. - .96 * drop; spark = sst(.35, .95, dot(wn, vec2(-.55, .83)) * 1.5) * drop; drop *= sst(.12, .7, length(wn)); }
        }
        #endif
        uv = clamp(uv + off, .001, .999); vec2 ca = q * r2 * .010; vec4 sc = scene(uv); vec3 c0 = texture2D(tC, uv).rgb, c = sc.rgb; c.r = max(0., c.r + (texture2D(tC, uv + ca).r - c0.r) * (1. - sc.a)); c.b = max(0., c.b + (texture2D(tC, uv - ca).b - c0.b) * (1. - sc.a));
        vec3 bl = texture2D(tB, uv).rgb; c = mix(c, bl, uBloom) + bl * uBloom * .6;
        #if FROST
        if (fog > .001) { vec3 b = texture2D(tF, uv).rgb; c = mix(c, b * .82 + vec3(.34, .43, .62) * .32 + dot(b, vec3(.25)) * .1, fog * .97); }
        c = c * (1. - .42 * drop) + spark * vec3(.62, .72, .95);
        #endif
        c *= uExp * (1. - uDim * .5); c += uFlash * vec3(1., .86, .62) * (1.2 - r2 * 2.);
        c *= mix(1., 1. - sst(.18, 1.05, r2 * (1. + .5 * abs(q.x))), .5 * uVig); c = aces(c * 1.12); c = mix(c, c * c * (3. - 2. * c), .38); float l = dot(c, vec3(.2126, .7152, .0722)); c = mix(vec3(l), c, uSat); c = c * uGain + uLift * (1. - l) * (1. - l);
        c = pow(clamp(c, 0., 1.), vec3(1. / 2.2)); c += (h(vUv * uRes + fract(uTime) * 61.) - .5) * (.016 * (1. - l) + .005); gl_FragColor = vec4(c, 1.); }`,this.compU,{DOF:this.dofOn?1:0,FROST:1})}rt(t,e,n={}){return new pn(Math.max(1,t|0),Math.max(1,e|0),{type:vn,format:Nn,depthBuffer:!1,minFilter:We,magFilter:We,generateMipmaps:!1,...n})}resize(t,e){var a,o;(o=(a=this.main)==null?void 0:a.depthTexture)==null||o.dispose(),[this.main,this.pre,this.dof,...this.down,...this.up].forEach(c=>c==null?void 0:c.dispose()),this.w=t,this.h=e;let n=this.slim?{type:Or,format:Br}:{};this.main=this.rt(t,e,{depthBuffer:!0,samples:this.samples,...n}),this.dofOn&&(this.main.depthTexture=new $n(t|0,e|0,Ln),this.pre=this.rt(t/2,e/2),this.dof=this.rt(t/2,e/2)),this.down=[],this.up=[];let s=t/2,r=e/2;for(let c=0;c<this.sizes&&Math.min(s,r)>5;c++)this.down.push(this.rt(s,r,n)),this.up.push(this.rt(s,r,n)),s/=2,r/=2;return this.compU.uAsp.value=t/e,this.compU.uRes.value.set(t,e),this}ready(){let t=new Ci;for(let n of[this.mDown,this.mUp,this.mComp,...this.dofOn?[this.mPre,this.mDof]:[]]){let s=new Nt(Dl,n);s.frustumCulled=!1,t.add(s)}this.r.setRenderTarget(this.up[0]||null);let e=this.r.compileAsync(t,this.cam);return this.r.setRenderTarget(null),e}draw(t,e){this.mesh.material=t,this.r.setRenderTarget(e),this.r.render(this.mesh,this.cam)}render(t,e,n=null){let s=this.r,r=s.autoClear;s.setRenderTarget(this.main),s.clear(),s.render(t,e),s.autoClear=!1;let a=this.main.texture,o=this.w,c=this.h;this.mDown.uniforms.uFirst.value=1;for(let u of this.down)this.mDown.uniforms.tA.value=a,this.mDown.uniforms.uT.value.set(1/o,1/c),this.draw(this.mDown,u),a=u.texture,o=u.width,c=u.height,this.mDown.uniforms.uFirst.value=0;let l=this.down.at(-1);for(let u=this.down.length-2;u>=0;u--){let f=this.mUp.uniforms;f.tA.value=this.down[u].texture,f.tB.value=l.texture,f.uT.value.set(1/l.width,1/l.height),this.draw(this.mUp,this.up[u]),l=this.up[u]}let h=this.dofU;h.tC.value=this.main.texture,h.uNear.value=e.near,h.uFar.value=e.far,this.dofOn&&(h.tD.value=this.main.depthTexture,h.uT.value.set(1/this.w,1/this.h),this.draw(this.mPre,this.pre),h.tP.value=this.pre.texture,h.uT.value.set(2/this.w,2/this.h),this.draw(this.mDof,this.dof),this.compU.tDof.value=this.dof.texture),this.compU.tB.value=this.up[0].texture,this.compU.tF.value=(this.up[2]||this.up[0]).texture,this.draw(this.mComp,n),s.autoClear=r}dispose(){var t,e;(e=(t=this.main)==null?void 0:t.depthTexture)==null||e.dispose(),[this.main,this.pre,this.dof,...this.down,...this.up].forEach(n=>n==null?void 0:n.dispose()),[this.mDown,this.mUp,this.mPre,this.mDof,this.mComp].forEach(n=>n.dispose())}},kv="rgb(255,0,0)",Ah=256,Ul=class{constructor(){this.c=document.createElement("canvas"),this.x=this.c.getContext("2d"),this.k=0,this.goal=0,this.wiped=0,this.drops=[],this.beads=[],this.ink=null,this.tilt=0;let t=this.bead=document.createElement("canvas");t.width=t.height=32;let e=t.getContext("2d"),n=e.createRadialGradient(16,16,1,16,16,16);n.addColorStop(0,"rgb(0,255,0)"),n.addColorStop(.45,"rgba(0,255,0,.78)"),n.addColorStop(1,"rgba(0,255,0,0)"),e.fillStyle=n,e.fillRect(0,0,32,32),this.resize(.5)}resize(t){var s;let e=Math.round(ve(Ah/t,128,590));if(this.tex&&e===this.c.height)return;let n=null;this.tex&&this.k>0&&(n=document.createElement("canvas"),n.width=this.c.width,n.height=this.c.height,n.getContext("2d").drawImage(this.c,0,0)),this.c.width=Ah,this.c.height=e,(s=this.tex)==null||s.dispose(),this.tex=new Qi(this.c),this.tex.generateMipmaps=!1,this.tex.minFilter=We,this.drops=[],this.beads=[],n&&this.x.drawImage(n,0,0,Ah,e)}fill(t){let e=this.x,n=this.c.width,s=this.c.height;if(e.globalCompositeOperation="source-over",e.fillStyle=kv,e.fillRect(0,0,n,s),this.wiped=0,this.drops=[],this.beads=[],this.ink=null,t){let r=document.createElement("canvas");r.width=n,r.height=Math.round(n*.62);let a=r.getContext("2d");a.fillStyle="#000",a.font=`700 ${Math.round(n*.31)}px Kalam, "Segoe Script", cursive`,a.textAlign="center",a.textBaseline="alphabetic",a.translate(n/2,r.height*.66),a.rotate(-.06),a.fillText(t,0,0),this.ink={c:r,y:Math.round(s*.36-r.height*.66),at:n*.14,to:n*.88,wait:.55}}return this.k=this.goal=1,this.tex.needsUpdate=!0,this}clearFog(t){let e=this.x;e.save(),e.globalCompositeOperation="multiply",t(e),e.restore()}drip(t,e,n,s=.3+Math.random()*.9){if(!(this.drops.length>26)){for(let r of this.drops)if(r.wait>0&&Math.abs(r.x-t)<7&&Math.abs(r.y-e)<9){r.m=Math.min(5.4,r.m+n*.35),r.y=Math.max(r.y,e);return}this.drops.push({x:t,y:e,m:n,wait:s,v:0,s:Math.random()*9,last:e})}}wipe(t,e,n=t,s=e,r=.085){let a=this.c.width,o=this.c.height,c=Math.hypot((t-n)*a,(e-s)*o),l=Math.max(1,Math.ceil(c/4)),h=r*a;if(this.clearFog(u=>{for(let f=1;f<=l;f++){let d=f/l,p=(n+(t-n)*d)*a,x=(s+(e-s)*d)*o,m=u.createRadialGradient(p,x,h*.42,p,x,h);m.addColorStop(0,"rgba(0,255,255,.95)"),m.addColorStop(1,"rgba(0,255,255,0)"),u.fillStyle=m,u.fillRect(p-h,x-h,h*2,h*2)}}),this.pool=(this.pool||0)+c+.6,this.pool>15){this.pool=0;let u=Math.random()*2-1;this.drip(t*a+u*h*.62,e*o+h*(.62+.25*(1-Math.abs(u))),1.7+Math.random()*2.3)}return this.wiped+=c*h*1.4/(a*o),this.quiet=0,this.tex.needsUpdate=!0,this.wiped}clear(){this.goal=0}update(t){if(this.k!==this.goal&&(this.k+=Math.sign(this.goal-this.k)*Math.min(Math.abs(this.goal-this.k),t*(this.goal?1.5:.46))),this.k<=0)return this.drops.length=this.beads.length=0,this.k=0;if(this.acc=(this.acc||0)+Math.min(t,.1),this.acc<.03)return this.k;let e=this.acc;return this.acc=0,this.quiet=(this.quiet||0)+e,this.flow(e),this.k}flow(t){var a;let e=this.x,n=this.c.width,s=this.c.height,r=this.drops.length||this.beads.length||this.ink;if(this.ink){let o=this.ink;if((o.wait-=t)<0){let c=o.at,l=o.at=Math.min(o.to,o.at+t*n*.52);if(this.x.save(),e.beginPath(),e.rect(c-1,0,l-c+2,s),e.clip(),e.globalAlpha=.93,e.drawImage(o.c,0,o.y),e.restore(),l>=o.to){this.ink=null;for(let[h,u,f]of[[.33,3.2,.5],[.55,4.3,.15],[.7,2.6,1.2]])this.drip(n*h,o.y+o.c.height*.7,u,f)}}}if(this.chill=(this.chill||0)+t,this.goal&&this.quiet>1.6&&this.chill>.12&&(e.globalCompositeOperation="lighter",e.fillStyle="rgb(3,0,0)",e.fillRect(0,0,n,s),this.chill=0,r=!0),!!r){e.globalCompositeOperation="multiply",e.fillStyle="rgb(255,0,255)",e.fillRect(0,0,n,s);for(let o of this.drops){if((o.wait-=t)>0){o.y+=t*1.1;continue}o.ran||(o.ran=!0,(a=this.onrun)==null||a.call(this,o.m));let c=Math.sin(o.y*.11+o.s)*.5+Math.sin(o.y*.043+o.s*3)*.5,l=Math.max(0,(o.m-.9)*26*(.62+c*.75));o.v+=(l-o.v)*Math.min(1,t*5);let h=o.v*t,u=o.y,f=o.x;o.y+=h,o.x+=(Math.sin(o.y*.07+o.s*5)*.16+this.tilt*.9)*h,o.m-=h*.0135+t*.02,e.lineCap="round",e.strokeStyle="rgba(0,255,255,.9)",e.lineWidth=1.3+o.m*.85,e.beginPath(),e.moveTo(f,u-1),e.lineTo(o.x,o.y),e.stroke(),o.y-o.last>13+Math.random()*22&&(o.last=o.y,this.beads.length>90&&this.beads.shift(),this.beads.push({x:o.x+(Math.random()-.5)*2,y:o.y-4,r:1.2+Math.random()*1.1,t:9}));for(let d=this.beads.length-1;d>=0;d--){let p=this.beads[d];p.y>o.y&&p.y<o.y+5&&Math.abs(p.x-o.x)<5&&(o.m=Math.min(5.6,o.m+.35),this.beads.splice(d,1))}}for(let o of this.drops)o.m<1.05&&o.wait<=0&&this.beads.push({x:o.x,y:o.y,r:1.9,t:12});this.drops=this.drops.filter(o=>o.y<s+12&&(o.wait>0||o.m>=1.05)),e.globalCompositeOperation="lighter";for(let o of this.drops){let c=o.wait>0?Math.min(1,1-o.wait*.6):1,l=(1.8+o.m*1.15)*Math.max(.35,c),h=1.12+Math.min(1.1,o.v*.011);e.drawImage(this.bead,o.x-l,o.y-l*h*1.25,l*2,l*2*h)}for(let o=this.beads.length-1;o>=0;o--){let c=this.beads[o];if((c.t-=t)<0){this.beads.splice(o,1);continue}let l=c.r*Math.min(1,c.t);e.drawImage(this.bead,c.x-l,c.y-l,l*2,l*2)}e.globalCompositeOperation="source-over",this.tex.needsUpdate=!0}}};function Y1(){var h,u;let i=new URLSearchParams(location.search).get("q");if(i!==null&&i!=="")return ve(+i|0,0,3);let t=document.createElement("canvas").getContext("webgl2");if(!t)return-1;let e=t.getExtension("WEBGL_debug_renderer_info"),n=String(e?t.getParameter(e.UNMASKED_RENDERER_WEBGL):"").toLowerCase(),s=navigator.deviceMemory||4,r=navigator.hardwareConcurrency||4,a=t.getExtension("EXT_color_buffer_float")||t.getExtension("EXT_color_buffer_half_float");if((h=t.getExtension("WEBGL_lose_context"))==null||h.loseContext(),!a||/swiftshader|llvmpipe|software/.test(n))return 0;let o=matchMedia("(pointer: coarse)").matches,c=+(n.match(/adreno[^0-9]*(\d{3})/)||[])[1]||0,l=(n.match(/mali-g(\d+)/)||[])[1];return(u=navigator.connection)!=null&&u.saveData||s<=2||r<=3||/mali-[t4]|powervr|adreno[^0-9]*[34]\d\d/.test(n)?0:o?/apple/.test(n)?2:c?c>=640?2:1:l?+l>=76||+l>600?2:1:/immortalis|xclipse/.test(n)?2:1:/intel|uhd|iris/.test(n)?2:3}var Gv=[1,1.3,1.5,1.5],Z1=()=>(navigator.deviceMemory||9)<=4||(navigator.hardwareConcurrency||9)<=4,Fl=[[1,1],[.9,1.15],[.8,1.35],[.72,1.6],[.64,1.9],[.56,2.2]],cd=class{constructor(t,{stamps:e,tier:n,calm:s=!1,plain:r=!1,on:a={}}){this.host=t,this.on=a,this.tools={drawStamp:bh},this.calm=s,this.plain=r,this.tier=n;let o=this.touch=matchMedia("(pointer: coarse)").matches;this.q={tier:n,touch:o};let c=this.r=new dl({antialias:n===0&&!r,alpha:!1,powerPreference:"high-performance",stencil:!1});c.outputColorSpace=rn,c.toneMapping=n?In:Nr,c.toneMappingExposure=1.1,c.shadowMap.enabled=!0,c.shadowMap.type=Ui,c.shadowMap.autoUpdate=!1,c.debug.checkShaderErrors=/^(localhost|127\.)/.test(location.hostname)&&!/fast/.test(location.search),c.domElement.setAttribute("role","img"),c.domElement.setAttribute("aria-label","A 3D Christmas tree with lights, decorations and gifts under it. The gifts are also in the Gifts list."),t.appendChild(c.domElement),this.scene=new Ci,this.cam=new hn(28,1,.5,90),this.last=0,this.sheet=new Sl(e,n>=2),this.sheet.onshape=()=>this.decor.settle(),this.env=new Cl(this.scene),this.env.key.shadow.mapSize.setScalar(n>=2?1536:1024),this.tree=new yl,this.decor=new wl(this.tree,this.sheet),this.gifts=new Tl(this.sheet),this.hero=new Al(this.sheet),this.world=new Te,this.world.add(this.tree.group,this.decor.group,this.gifts.group),this.scene.add(this.world,this.hero.group),this.fx=new Pl(this.scene),this.train=new Il(this.fx),this.world.add(this.train.group),this.santa=new Ll(this.scene,this.fx),this.frost=new Ul,this.frost.onrun=l=>{var h,u;return(u=(h=this.on).drip)==null?void 0:u.call(h,l)},n&&(this.post=new Nl(c,n,o)),this.th=.35,this.tTh=.35,this.el=.15,this.tEl=.15,this.zoom=1,this.tZoom=1,this.vel=0,this.dist=30,this.look=dt(0,2.7,0),this.tLook=dt(0,2.7,0),this.ins={t:0,b:0,r:0},this.tIns={t:0,b:0,r:0},this.mode="tree",this.gyro={x:0,y:0,tx:0,ty:0},this.lastTouch=-9,this.scale=1,this.rung=0,this.tweens=[],this.flash=0,this.party=0,this.snowLeft=1,this.ptr=new Map,this.heroSpin=0,this.tHeroSpin=0,this.ray=new Ir,this.resize(),this.bind(),this.loop=this.loop.bind(this)}setTree({theme:t,config:e,years:n=1}){this.theme=t,this.cfg=e,this.years=n,this.env.build(e.env,t,this.tier);let s=!this.env.indoor;this.tree.build(e,t,this.q,n),this.tree.setSnowy(s&&e.snowMode!=="petals"&&!["rooftop","balcony"].includes(this.env.id)),this.decor.build(e.decor,this.selected),this.fx.weather(e.snowMode,this.tier,this.env.indoor,t);let r=this.env.mood;if(this.post){let a=this.post.compU;a.uLift.value.set(...r.lift),a.uGain.value.set(...r.gain),a.uSat.value=r.sat,a.uExp.value=r.exp}else this.r.toneMappingExposure=r.exp*1.1;bt.uLights.value=this.tree.lightsOn?1:0,this.relight(),this.dirty()}relight(){this.env.fill.color.copy(this.tree.glow),bt.uGlowK.value=this.tree.lit?1.5:.05}setStrips(t,e){e?this.tree.tintStrips(t):this.tree.setStrips(t),this.relight(),clearTimeout(this.lt),this.lt=setTimeout(()=>this.dirty(),500)}beat(){bt.uBeat.value>.6||(bt.uBeat.value=1,bt.uBeatN.value=(bt.uBeatN.value+1)%64,this.beatAt=this.time||0)}setGifts(t){this.giftList=t,this.gifts.build(t,this.tier,.012),this.dirty()}setDecor(t,e){this.selected=e,this.decor.build(t,e)}dirty(){this.r.shadowMap.needsUpdate=!0,clearTimeout(this.ct),this.ct=setTimeout(()=>this.wantCube=!0,this.booted?260:0)}probe(){let t=this.tier>=2?160:96;this.cubeRT||=new os(t,{type:vn,generateMipmaps:!0,minFilter:ti}),this.cube||=new Ni(.3,80,this.cubeRT),this.cube.position.set(.6,2.1,4.3),this.pm||=new Gs(this.r)}reflect(){let t=this.pmRT;this.pmRT=this.pm.fromCubemap(this.cubeRT.texture),this.scene.environment=this.pmRT.texture,this.scene.environmentIntensity=1.05,t==null||t.dispose(),El.uCube.value=this.cubeRT.texture}blankSky(){this.probe(),this.cube.update(this.r,new Ci),this.reflect()}softboxes(){if(!this.soft){this.soft=new Te;for(let[t,e,n,s,r,a,o]of[[4.5,5,9,3,4,"#ffe2bd",2.6],[-5.5,3.6,8,2,4.4,"#a9c6ff",2.2],[0,9,4,5,2,"#ffffff",1.4]]){let c=new Nt(new Ke(s,r),new mn({color:wt(a).multiplyScalar(o),side:xe,fog:!1}));c.position.set(t,e,n),c.lookAt(0,2,2),this.soft.add(c)}this.scene.add(this.soft)}}capture(){this.wantCube=!1,this.probe(),this.softboxes();let t=[this.decor.group,this.hero.group,this.fx.pts,this.fx.w].filter(Boolean),e=t.map(s=>s.visible);t.forEach(s=>s.visible=!1),this.soft.visible=!0,this.tree.face(null);let n=this.r.toneMapping;this.r.toneMapping=In,this.cube.update(this.r,this.scene),this.r.toneMapping=n,this.soft.visible=!1,t.forEach((s,r)=>s.visible=e[r]),this.reflect()}resize(){var o;let t=this.host.clientWidth||innerWidth,e=this.host.clientHeight||innerHeight,n=this.touch?Math.sqrt([.5,.8,1.15,1.45][this.tier]/(t*e/1e6)):9,s=Math.min(devicePixelRatio||1,this.plain?1:Gv[this.tier],Math.max(1,n))*this.scale;this.w=t,this.h=e,this.r.setPixelRatio(s),this.r.setSize(t,e,!1),this.cam.aspect=t/e;let r=Math.round(t*s),a=Math.round(e*s);(o=this.post)==null||o.resize(r,a),this.frost.resize(t/e),this.pxH=a}inset(t){Object.assign(this.tIns,t),this.booted||Object.assign(this.ins,this.tIns)}focusFor(){let t=Math.tan(this.cam.fov*Math.PI/360)*2,e=Math.max(.3,1-(this.ins.t+this.ins.b)/this.h),n=(this.w-this.ins.r)/this.h;if(this.mode==="gift")return{d:Math.max(1.95/(t*e),1.45/(t*n)),l:this.heroAt.clone().setY(this.heroAt.y+(this.lookUp||.38)),ap:34};let s=this.tree.topY+1,r=Math.max(s/(t*e),4.35/(t*n));return this.mode==="place"?{d:Math.max(6.6/(t*n),5.6/(t*e))*.92,l:dt(0,.7,0),ap:5}:{d:r*this.zoom,l:dt(0,ae(s*.5-.42,2+(this.pan||0),gl(.95,.6,this.zoom)),0),ap:15}}setMode(t){this.mode=t,t==="place"?this.tEl=.86:t==="gift"?this.tEl=.24:this.tEl=.15,this.vel=0}resetView(){this.tZoom=1,this.tEl=.15,this.pan=0}holdGift(t,e=!0){this.hero.set(t,this.tier),e&&(this.tTh=Math.round(this.th*1e3)/1e3,this.heroAt=dt(Math.sin(this.tTh)*4.7,.02,Math.cos(this.tTh)*4.7),this.hero.group.position.copy(this.heroAt),this.hero.group.scale.setScalar(1),this.heroSpin=this.tHeroSpin=.42,this.setMode("gift"),this.vel=0),this.r.shadowMap.needsUpdate=!0}dropHero(){this.hero.group.visible=!1,this.setMode("tree"),this.r.shadowMap.needsUpdate=!0}hideSlot(t){return this.gifts.slots.find(n=>n.g.id===t)}tween(t,e,n=s=>s*s*(3-2*s)){return this.calm&&(t*=.35),new Promise(s=>this.tweens.push({t:0,sec:t,f:e,ease:n,ok:s}))}async unwrap(t){var s,r,a,o,c,l;let e=this.hero,n=this.heroAt.clone();await this.tween(.28,h=>{e.group.rotation.z=Math.sin(h*Math.PI*4)*.045*(1-h),e.group.scale.setScalar(1+.03*Math.sin(h*Math.PI))}),(r=(s=this.on).sfx)==null||r.call(s,"ribbon"),await this.tween(1,h=>{e.t.untie=h,e.apply()}),(o=(a=this.on).sfx)==null||o.call(a,"lid"),this.tween(.9,h=>{e.t.open=h,e.apply(),this.flash=.34*Math.sin(h*Math.PI)},h=>1-Math.pow(1-h,3)),await this.tween(.3,()=>{}),this.fx.burst(dt(n.x,.62,n.z),t,this.tier?190:80,.9,.5),this.fx.burst(dt(n.x,.6,n.z),"stars",26,.6,.6),(l=(c=this.on).sfx)==null||l.call(c,"open"),this.jingle(.5),await this.tween(.75,()=>{})}async sendHero(t){var o,c,l,h;let e=this.hero.group,n=e.position.clone(),s=t||dt(0,0,2.2),r=e.scale.x,a=this.hero.group.rotation.y;this.setMode("tree"),(c=(o=this.on).sfx)==null||c.call(o,"whoosh"),await this.tween(1.05,u=>{e.position.lerpVectors(n,s,u),e.position.y=ae(n.y,s.y,u)+Math.sin(u*Math.PI)*1.7,e.rotation.y=a+u*Pt,e.scale.setScalar(ae(r,.9,u))},u=>u<.5?2*u*u:1-2*(1-u)*(1-u)),this.fx.burst(dt(s.x,.08,s.z),this.env.indoor?"stars":"snow",60,.7),(h=(l=this.on).sfx)==null||h.call(l,"land"),this.hero.group.visible=!1}jingle(t=1){this.decor.jostle(t)}shake(t=1,e=0){var s,r;bt.uGust.value.x+=Math.cos(this.th)*e*t,bt.uGust.value.y+=-Math.sin(this.th)*e*t,this.decor.jostle(t*.9,e);let n=this.tree.snowMat.uniforms.uAmt.value;n>.02&&this.snowLeft>.25&&(this.fx.shed(this.tree.clumps,Math.round(240*n*t*this.snowLeft+40)),this.snowLeft=Math.max(.05,this.snowLeft-.55*t),(r=(s=this.on).sfx)==null||r.call(s,"shed"))}setParty(t){this.partyOn=t,t&&(this.partyAt=0,this.jingle(1.4))}flyAuto(){var e,n;let t=this.santa.fly(this.th);return t&&((n=(e=this.on).sfx)==null||n.call(e,"auto")),t}setWord(t,e="\u092D\u093E\u0908"){var n;if(t&&!((n=this.fx.word)!=null&&n.value)){let s=Sn(96,96,r=>{r.fillStyle="#fff",r.textAlign="center",r.textBaseline="middle",r.font="700 44px Kalam, 'Noto Sans Devanagari', sans-serif",r.fillText(e,48,52)});this.fx.word||={value:null},this.fx.word.value=Xe(s),this.fx.w&&(this.fx.w.material.uniforms.uWord=this.fx.word)}this.fx.bhai&&(this.fx.bhai.value=t?1:0)}breathe(){this.frost.fill(),this.frost.k=.02,this.frost.goal=1}sparkle(t=[36,60,80,110][this.tier],e=0){let n=["#ffb84d","#ff4f7b","#7fd0ff","#8dffb0","#ffd9a0","#c79bff"],s=this.th,r=(Math.random()-.5)*Math.min(9,5.2*this.cam.aspect+3);this.fx.firework(dt(-Math.sin(s)*5+Math.cos(s)*r,4.7+Math.random()*2.6,-Math.cos(s)*5-Math.sin(s)*r),n[Math.floor(Math.random()*6)],t),this.flash=Math.max(this.flash,e)}async midnight(){var n,s;(s=(n=this.on).sfx)==null||s.call(n,"midnight");let t=this.tree.lightsOn?1:0;bt.uLights.value=bt.uStrips.value=0,await this.tween(1.3,()=>{}),this.flash=0,await this.tween(.8,r=>{bt.uLights.value=r*1.7*t,bt.uStrips.value=r*1.5,this.flash=.3*Math.sin(r*Math.PI)}),this.jingle(1.2);let e=this.tier?12:6;for(let r=0;r<e;r++)setTimeout(()=>{var a,o;this.sparkle(this.tier>=2?120:70,.05),(o=(a=this.on).sfx)==null||o.call(a,"boom")},r*420+Math.random()*200);this.tween(5,r=>{bt.uLights.value=ae(1.7,1,r)*t,bt.uStrips.value=ae(1.5,1,r)})}bind(){let t=this.host,e=0,n=0,s=0,r=null,a=null,o=l=>{let h=t.getBoundingClientRect();return[(l.clientX-h.left)/h.width,(l.clientY-h.top)/h.height]};t.addEventListener("pointerdown",l=>{var h,u;try{t.setPointerCapture(l.pointerId)}catch{}if(this.ptr.set(l.pointerId,[l.clientX,l.clientY]),this.lastTouch=this.time,n=0,s=performance.now(),r=o(l),this.vel=0,this.wiping=this.frost.goal>.5,this.ptr.size===2){let[f,d]=[...this.ptr.values()];e=Math.hypot(f[0]-d[0],f[1]-d[1]),a=null}else if(this.frost.goal<.5&&this.mode==="tree"){let f=this.pick(l.clientX,l.clientY);a=(u=(h=this.on).grab)!=null&&u.call(h,f)?f:null,clearTimeout(this.hold),this.hold=setTimeout(()=>{var d,p;n<6&&this.ptr.size===1&&(s=-1e9,(p=(d=this.on).hold)==null||p.call(d,f,l.clientX,l.clientY))},620)}}),t.addEventListener("pointermove",l=>{var x,m,g,_;let h=this.ptr.get(l.pointerId);if(!h){l.pointerType==="mouse"&&this.mode==="tree"&&!this.calm&&this.brush(l.clientX,l.clientY,.35,0);return}let u=l.clientX-h[0],f=l.clientY-h[1];if(this.ptr.set(l.pointerId,[l.clientX,l.clientY]),this.lastTouch=this.time,this.ptr.size===2){let[M,y]=[...this.ptr.values()],T=Math.hypot(M[0]-y[0],M[1]-y[1]);e&&this.mode==="tree"&&(this.tZoom=ve(this.tZoom*e/T,.42,1.5)),e=T,n=99;return}n+=Math.hypot(u,f),n>6&&clearTimeout(this.hold);let d=o(l);if(this.frost.goal>.5){let M=this.frost.wipe(d[0],d[1],r[0],r[1]);(m=(x=this.on).wipe)==null||m.call(x,M),r=d;return}if(this.wiping||(r=d,n<5))return;if(a){(_=(g=this.on).drag)==null||_.call(g,a,l.clientX,l.clientY);return}if(this.mode==="gift"){this.tHeroSpin+=u*.011;return}let p=.0062*(380/Math.min(this.w,700));this.tTh-=u*p,this.vel=ae(this.vel,-u*p*60,.35),this.tZoom<.8?(this.pan=ve((this.pan||0)+f*.0046*this.tZoom*1.7,-1.5,2.6),this.tEl=ve(this.tEl+f*.0012,-.03,1.15)):this.tEl=ve(this.tEl+f*.0042,-.03,1.15),this.mode==="tree"&&this.brush(l.clientX,l.clientY,1,u)});let c=l=>{var u,f,d,p,x,m,g,_;if(!this.ptr.delete(l.pointerId))return;clearTimeout(this.hold),e=0;let h=l.type==="pointerup"&&n<9&&performance.now()-s<520;if(this.wiping&&!h){this.wiping=!1;return}if(a){if((f=(u=this.on).drop)==null||f.call(u,a,n>6),n>6){a=null;return}a=null}if(h&&this.frost.goal>.5){let M=o(l);(p=(d=this.on).wipe)==null||p.call(d,this.frost.wipe(M[0],M[1]));return}h?(m=(x=this.on).tap)==null||m.call(x,this.pick(l.clientX,l.clientY),l.clientX,l.clientY):Math.abs(this.vel)>9.5&&this.mode==="tree"&&((_=(g=this.on).fling)==null||_.call(g,this.vel))};t.addEventListener("pointerup",c),t.addEventListener("pointercancel",c),t.addEventListener("wheel",l=>{this.mode==="tree"&&(l.preventDefault(),this.tZoom=ve(this.tZoom*(1+l.deltaY*.0012),.42,1.5),this.lastTouch=this.time)},{passive:!1}),addEventListener("deviceorientation",l=>{if(l.gamma==null||this.calm)return;let h=this.gyro;h.x0??=l.gamma,h.y0??=l.beta,h.x0=ae(h.x0,l.gamma,.012),h.y0=ae(h.y0,l.beta,.012),h.tx=ve((l.gamma-h.x0)/30,-1,1),h.ty=ve((l.beta-h.y0)/30,-1,1)}),this.r.domElement.addEventListener("webglcontextlost",l=>{var h,u;l.preventDefault(),(u=(h=this.on).lost)==null||u.call(h)})}aim(t,e){let n=this.host.getBoundingClientRect();return this.ray.setFromCamera(new it((t-n.left)/n.width*2-1,1-(e-n.top)/n.height*2),this.cam),this.ray.ray}treeHit(t){let e=dt(),n=-(t.origin.x*t.direction.x+t.origin.z*t.direction.z)/(t.direction.x**2+t.direction.z**2);for(let s=0;s<70;s++)if(t.at(n-2.8+s*.05,e),e.y>this.tree.shape.y0-.1&&e.y<this.tree.shape.y1&&Math.hypot(e.x,e.z)<this.tree.radius(e.y)+.04)return e.clone();return null}groundHit(t){let e=-t.origin.y/t.direction.y;return e>0?t.at(e,dt()):null}pick(t,e){let n=this.aim(t,e),s=new Jn,r=dt(),a=[],o=(h,u,f)=>{s.set(h,u),n.intersectSphere(s,r)&&a.push({d:r.distanceTo(n.origin),...f})};if(this.mode==="gift")return o(this.heroAt.clone().setY(.35),.6,{type:"hero"}),a[0]||{type:"air"};let c=this.treeHit(n),l=this.groundHit(n);if(this.mode==="place")return l?{type:"ground",p:l}:{type:"air"};o(dt(0,this.tree.topY+.05,0),.42,{type:"topper"});for(let h of this.decor.items)o(h.mid,Math.max(h.r*1.1,.2),{type:"decor",item:h});for(let h of this.gifts.slots)o(h.mid,h.rad*.9,{type:"gift",id:h.g.id});for(let h of this.train.cars)o(h.position.clone().setY(.25),.3,{type:"train"});return c&&a.push({type:"tree",d:c.distanceTo(n.origin)+.25,p:c}),a.sort((h,u)=>h.d-u.d),a.length?{...a[0],treePoint:c}:!this.env.indoor&&n.direction.dot(Th)>.9992?{type:"moon"}:l&&l.length()<9?{type:"ground",p:l}:{type:"sky"}}touchAt(t){bt.uTouch.value.copy(t)}brush(t,e,n,s){var a,o;let r=this.treeHit(this.aim(t,e));if(r){bt.uTouch.value.copy(r),this.touchF=Math.max(this.touchF||0,n);for(let c of this.decor.items)c.mid.distanceTo(r)<.32&&(!c.last||this.time-c.last>.35)&&(c.last=this.time,this.decor.poke(c,.5*n,Math.sign(s)),(o=(a=this.on).strum)==null||o.call(a,c));n>.9&&Math.random()<.12&&this.tree.snowMat.uniforms.uAmt.value>.1&&this.fx.burst(r,"snow",7,.35)}}toDecor(t){return{angle:Math.round(Math.atan2(t.x,t.z)*180/Math.PI),height:this.tree.pctOf(t.y)}}async warm(){var e,n;if(!this.r.compileAsync)return;this.scene.environment||this.blankSky(),this.softboxes(),this.soft.visible=!0,this.r.setRenderTarget(((e=this.post)==null?void 0:e.main)||null);let t=this.r.compileAsync(this.scene,this.cam);this.r.setRenderTarget(null),this.soft.visible=!1,await Promise.race([Promise.all([t,(n=this.post)==null?void 0:n.ready()]),new Promise(s=>setTimeout(s,6e3))]).catch(()=>{}),this.wantCube=!0}start(){this.running||(this.running=!0,this.last=performance.now(),requestAnimationFrame(this.loop))}stop(){this.running=!1}loop(){var n;if(!this.running||(requestAnimationFrame(this.loop),document.hidden||document.body.classList.contains("covered")))return;let t=performance.now(),e=t-this.last;e<(this.steady?27:9.5)||(this.last=t,this.govern(e/1e3),this.frame(Math.min(e/1e3,.09)),(n=this.onframe)==null||n.call(this))}govern(t){if(!this.booted||t>.6)return;let e=this.pace||={n:0,t:0,slow:0,good:0,climb:14,fps:0};if(e.n++,e.t+=t,e.t<.9)return;let n=e.t/e.n;if(e.fps=1/n,e.n=e.t=0,!((this.warm=(this.warm||0)+1)<3)){if(this.steady){n>.045&&this.rung<Fl.length-1&&this.setRung(this.rung+1);return}if(n>.0215){if(e.good=0,++e.slow<2&&n<.03)return;e.slow=0,e.tried&&(e.climb*=3,e.tried=!1),this.rung<Fl.length-1?this.setRung(Math.min(Fl.length-1,this.rung+(n>.034?2:1))):n>.0235&&(this.steady=!0)}else e.slow=0,e.good+=.9,e.good>5&&(e.tried=!1),this.rung&&e.good>e.climb&&this.frost.k===0&&(e.good=0,e.tried=!0,this.setRung(this.rung-1))}}setRung(t){this.rung=t;let[e,n]=Fl[t];this.post&&(this.post.dofU.uStep.value=n),e!==this.scale&&(this.scale=e,this.resize())}report(){var t,e;return{fps:(t=this.pace)!=null&&t.fps?Math.round(Math.min(60,this.pace.fps)):0,sharp:Math.round(this.scale*100),blur:!!((e=this.post)!=null&&e.dofOn)}}frame(t){var u,f;let e=this.time=(this.time||0)+t;bt.uTime.value=e;for(let d of[...this.tweens])d.t=Math.min(1,d.t+t/d.sec),d.f(d.ease(d.t)),d.t>=1&&(this.tweens.splice(this.tweens.indexOf(d),1),d.ok());this.ptr.size||(this.vel&&(this.tTh+=this.vel*t,this.vel*=Math.exp(-2.1*t),Math.abs(this.vel)<.02&&(this.vel=0)),this.mode==="tree"&&!this.calm&&e-this.lastTouch>5&&!this.selected&&this.frost.goal<.5&&(this.tTh+=t*.07),this.mode==="gift"&&!this.calm&&e-this.lastTouch>3&&!this.hero.t.open&&!this.faceStamp&&(this.tHeroSpin+=t*.28)),this.th=Je(this.th,this.tTh,11,t),this.el=Je(this.el,this.tEl,6,t),this.zoom=Je(this.zoom,this.tZoom,8,t);for(let d of["t","b","r"])this.ins[d]=Je(this.ins[d],this.tIns[d],7,t);let n=this.gyro;n.x=Je(n.x,n.tx,4,t),n.y=Je(n.y,n.ty,4,t);let s=this.focusFor(),r=this.booted?3.6:1e3;this.dist=Je(this.dist,s.d,r,t),this.look.set(Je(this.look.x,s.l.x,r,t),Je(this.look.y,s.l.y,r,t),Je(this.look.z,s.l.z,r,t));let a=this.th+n.x*.09,o=ve(this.el+n.y*.05,-.04,1.2),c=this.cam;c.position.set(this.look.x+Math.sin(a)*Math.cos(o)*this.dist,Math.max(.35,this.look.y+Math.sin(o)*this.dist),this.look.z+Math.cos(a)*Math.cos(o)*this.dist),c.lookAt(this.look),c.near=Math.max(.3,this.dist*.06),c.far=this.dist+66,c.setViewOffset(this.w,this.h,this.ins.r/2,(this.ins.b-this.ins.t)/2,this.w,this.h),this.hero.group.visible&&this.mode==="gift"&&(this.heroSpin=Je(this.heroSpin,this.tHeroSpin,9,t),this.hero.group.rotation.y=this.th+this.heroSpin,this.hero.group.position.y=.02),this.touchF=Je(this.touchF||0,0,3.2,t),bt.uTouchF.value=Je(bt.uTouchF.value,this.touchF,14,t);let l=bt.uGust.value;l.multiplyScalar(Math.exp(-2.4*t)),Math.abs(this.vel)>1.5&&(l.x+=Math.cos(this.th)*this.vel*t*.05,l.y-=Math.sin(this.th)*this.vel*t*.05),this.party=Je(this.party,this.partyOn?1:0,3,t),bt.uParty.value=this.party,bt.uBeat.value*=Math.exp(-4.6*t),e-(this.beatAt??-9)>1.6&&(this.beat(),this.beatAt=e-.7),this.partyOn&&(this.tTh+=t*1.1,this.partyAt+=t,this.partyAt>.46&&(this.partyAt=0,this.decor.jostle(.35),this.fx.burst(dt((Math.random()-.5)*3,5.6,(Math.random()-.5)*3),Math.random()>.5?"petals":"confetti",9,.6))),this.snowLeft=Math.min(1,this.snowLeft+t*(((u=this.cfg)==null?void 0:u.snowMode)==="blizzard"?.06:((f=this.cfg)==null?void 0:f.snowMode)==="off"?0:.018)),bt.uSnow.value=Je(bt.uSnow.value,this.snowLeft,5,t),this.tree.update(e,t,this.th),this.tree.face(a,o),this.mode==="tree"&&e-this.lastTouch>7&&!this.ptr.size&&this.tZoom>.8&&(this.tEl=Je(this.tEl,.15,.6,t)),this.decor.update(t),this.env.update(e),this.calm&&this.env.w&&(this.env.w.visible=!1),this.train.update(e,t),this.santa.update(t),bt.uPx.value=this.pxH/(2*Math.tan(c.fov*Math.PI/360)),(this.wantCube||!this.scene.environment)&&this.capture(),this.flash=Je(this.flash,0,3,t),this.frost.tilt=this.gyro.x;let h=this.frost.update(t);if(this.post){let d=this.post.compU,p=this.post.dofU;p.uFocus.value=Je(p.uFocus.value,this.mode==="tree"?this.dist-this.tree.radius(this.look.y)*.8:this.dist-(this.mode==="gift"?.3:0),8,t),this.ap=Je(this.ap??s.ap,s.ap,3,t);let x=this.post.h/1e3;p.uAp.value=this.ap*x,p.uMax.value=Math.min(13,12*x+1),d.uFrostK.value=h,d.tFrost.value=this.frost.tex,d.uFlash.value=this.flash,this.post.render(this.scene,c)}else this.r.render(this.scene,c);this.booted=!0}photo(t,e){var l;let n=[this.w,this.h,{...this.ins}],s=this.frost.k;this.frost.k=this.frost.goal=0,this.r.setPixelRatio(1),this.r.setSize(t,e,!1),this.w=t,this.h=e,this.cam.aspect=t/e,(l=this.post)==null||l.resize(t,e),this.pxH=e,Object.assign(this.ins,{t:e*.05,b:e*.15,r:0});let r=this.dist,a=this.zoom,o={...this.tIns};this.zoom=this.tZoom,Object.assign(this.tIns,this.ins),this.dist=this.focusFor().d,this.frame(1e-4);let c=document.createElement("canvas");return c.width=t,c.height=e,c.getContext("2d").drawImage(this.r.domElement,0,0),this.dist=r,this.zoom=a,Object.assign(this.tIns,o),[this.w,this.h]=n,Object.assign(this.ins,n[2]),this.frost.k=this.frost.goal=s,this.resize(),this.frame(1e-4),c}};export{cd as Stage,Y1 as guessTier,Z1 as modest};

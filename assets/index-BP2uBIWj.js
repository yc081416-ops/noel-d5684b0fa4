(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))n(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();const tl="180",zf=0,wl=1,Bf=2,Nc=1,kf=2,Xn=3,pi=0,sn=1,rn=2,hi=0,xr=1,na=2,Tl=3,Al=4,Jn=5,Ci=100,Vf=101,Hf=102,Gf=103,Wf=104,Kn=200,Wt=201,Xf=202,qf=203,Tn=204,ia=205,Yf=206,Zf=207,jf=208,Jf=209,Kf=210,$f=211,Qf=212,eu=213,tu=214,ra=0,sa=1,oa=2,Er=3,aa=4,la=5,ca=6,fa=7,Fc=0,nu=1,iu=2,di=0,ru=1,su=2,ou=3,au=4,lu=5,cu=6,fu=7,Oc=300,wr=301,Tr=302,ua=303,ha=304,fo=306,eo=1e3,Li=1001,da=1002,un=1003,uu=1004,xs=1005,Dn=1006,Mo=1007,fi=1008,$n=1009,zc=1010,Bc=1011,$r=1012,nl=1013,Bi=1014,Un=1015,hs=1016,il=1017,rl=1018,Qr=1020,kc=35902,Vc=35899,Hc=1021,Gc=1022,wn=1023,es=1026,ts=1027,sl=1028,ol=1029,Wc=1030,al=1031,ll=1033,Ys=33776,Zs=33777,js=33778,Js=33779,pa=35840,ma=35841,ga=35842,va=35843,_a=36196,xa=37492,Ma=37496,ya=37808,Sa=37809,ba=37810,Ea=37811,wa=37812,Ta=37813,Aa=37814,Ra=37815,Ca=37816,Pa=37817,La=37818,Da=37819,Ua=37820,Ia=37821,Na=36492,Fa=36494,Oa=36495,za=36283,Ba=36284,ka=36285,Va=36286,hu=3200,du=3201,pu=0,mu=1,ci="",gn="srgb",Ar="srgb-linear",to="linear",pt="srgb",Ki=7680,Rl=519,gu=512,vu=513,_u=514,Xc=515,xu=516,Mu=517,yu=518,Su=519,Cl=35044,Pl="300 es",In=2e3,no=2001;class Lr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const r=n[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const qt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Ll=1234567;const Yr=Math.PI/180,ns=180/Math.PI;function qi(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(qt[i&255]+qt[i>>8&255]+qt[i>>16&255]+qt[i>>24&255]+"-"+qt[e&255]+qt[e>>8&255]+"-"+qt[e>>16&15|64]+qt[e>>24&255]+"-"+qt[t&63|128]+qt[t>>8&255]+"-"+qt[t>>16&255]+qt[t>>24&255]+qt[n&255]+qt[n>>8&255]+qt[n>>16&255]+qt[n>>24&255]).toLowerCase()}function Je(i,e,t){return Math.max(e,Math.min(t,i))}function cl(i,e){return(i%e+e)%e}function bu(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function Eu(i,e,t){return i!==e?(t-i)/(e-i):0}function Zr(i,e,t){return(1-t)*i+t*e}function wu(i,e,t,n){return Zr(i,e,1-Math.exp(-t*n))}function Tu(i,e=1){return e-Math.abs(cl(i,e*2)-e)}function Au(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Ru(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Cu(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Pu(i,e){return i+Math.random()*(e-i)}function Lu(i){return i*(.5-Math.random())}function Du(i){i!==void 0&&(Ll=i);let e=Ll+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Uu(i){return i*Yr}function Iu(i){return i*ns}function Nu(i){return(i&i-1)===0&&i!==0}function Fu(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Ou(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function zu(i,e,t,n,r){const s=Math.cos,o=Math.sin,a=s(t/2),c=o(t/2),l=s((e+n)/2),f=o((e+n)/2),u=s((e-n)/2),h=o((e-n)/2),d=s((n-e)/2),g=o((n-e)/2);switch(r){case"XYX":i.set(a*f,c*u,c*h,a*l);break;case"YZY":i.set(c*h,a*f,c*u,a*l);break;case"ZXZ":i.set(c*u,c*h,a*f,a*l);break;case"XZX":i.set(a*f,c*g,c*d,a*l);break;case"YXY":i.set(c*d,a*f,c*g,a*l);break;case"ZYZ":i.set(c*g,c*d,a*f,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function hr(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Jt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Ni={DEG2RAD:Yr,RAD2DEG:ns,generateUUID:qi,clamp:Je,euclideanModulo:cl,mapLinear:bu,inverseLerp:Eu,lerp:Zr,damp:wu,pingpong:Tu,smoothstep:Au,smootherstep:Ru,randInt:Cu,randFloat:Pu,randFloatSpread:Lu,seededRandom:Du,degToRad:Uu,radToDeg:Iu,isPowerOfTwo:Nu,ceilPowerOfTwo:Fu,floorPowerOfTwo:Ou,setQuaternionFromProperEuler:zu,normalize:Jt,denormalize:hr};class ye{constructor(e=0,t=0){ye.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ds{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let c=n[r+0],l=n[r+1],f=n[r+2],u=n[r+3];const h=s[o+0],d=s[o+1],g=s[o+2],_=s[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=f,e[t+3]=u;return}if(a===1){e[t+0]=h,e[t+1]=d,e[t+2]=g,e[t+3]=_;return}if(u!==_||c!==h||l!==d||f!==g){let m=1-a;const p=c*h+l*d+f*g+u*_,w=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){const P=Math.sqrt(b),T=Math.atan2(P,p*w);m=Math.sin(m*T)/P,a=Math.sin(a*T)/P}const M=a*w;if(c=c*m+h*M,l=l*m+d*M,f=f*m+g*M,u=u*m+_*M,m===1-a){const P=1/Math.sqrt(c*c+l*l+f*f+u*u);c*=P,l*=P,f*=P,u*=P}}e[t]=c,e[t+1]=l,e[t+2]=f,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,s,o){const a=n[r],c=n[r+1],l=n[r+2],f=n[r+3],u=s[o],h=s[o+1],d=s[o+2],g=s[o+3];return e[t]=a*g+f*u+c*d-l*h,e[t+1]=c*g+f*h+l*u-a*d,e[t+2]=l*g+f*d+a*h-c*u,e[t+3]=f*g-a*u-c*h-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),f=a(r/2),u=a(s/2),h=c(n/2),d=c(r/2),g=c(s/2);switch(o){case"XYZ":this._x=h*f*u+l*d*g,this._y=l*d*u-h*f*g,this._z=l*f*g+h*d*u,this._w=l*f*u-h*d*g;break;case"YXZ":this._x=h*f*u+l*d*g,this._y=l*d*u-h*f*g,this._z=l*f*g-h*d*u,this._w=l*f*u+h*d*g;break;case"ZXY":this._x=h*f*u-l*d*g,this._y=l*d*u+h*f*g,this._z=l*f*g+h*d*u,this._w=l*f*u-h*d*g;break;case"ZYX":this._x=h*f*u-l*d*g,this._y=l*d*u+h*f*g,this._z=l*f*g-h*d*u,this._w=l*f*u+h*d*g;break;case"YZX":this._x=h*f*u+l*d*g,this._y=l*d*u+h*f*g,this._z=l*f*g-h*d*u,this._w=l*f*u-h*d*g;break;case"XZY":this._x=h*f*u-l*d*g,this._y=l*d*u-h*f*g,this._z=l*f*g+h*d*u,this._w=l*f*u+h*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],f=t[6],u=t[10],h=n+a+u;if(h>0){const d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(f-c)*d,this._y=(s-l)*d,this._z=(o-r)*d}else if(n>a&&n>u){const d=2*Math.sqrt(1+n-a-u);this._w=(f-c)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+l)/d}else if(a>u){const d=2*Math.sqrt(1+a-n-u);this._w=(s-l)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(c+f)/d}else{const d=2*Math.sqrt(1+u-n-a);this._w=(o-r)/d,this._x=(s+l)/d,this._y=(c+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Je(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,f=t._w;return this._x=n*f+o*a+r*l-s*c,this._y=r*f+o*c+s*a-n*l,this._z=s*f+o*l+n*c-r*a,this._w=o*f-n*a-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,r=this._y,s=this._z,o=this._w;let a=o*e._w+n*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;const c=1-a*a;if(c<=Number.EPSILON){const d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*r+t*this._y,this._z=d*s+t*this._z,this.normalize(),this}const l=Math.sqrt(c),f=Math.atan2(l,a),u=Math.sin((1-t)*f)/l,h=Math.sin(t*f)/l;return this._w=o*u+this._w*h,this._x=n*u+this._x*h,this._y=r*u+this._y*h,this._z=s*u+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class F{constructor(e=0,t=0,n=0){F.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Dl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Dl.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*r-a*n),f=2*(a*t-s*r),u=2*(s*n-o*t);return this.x=t+c*l+o*u-a*f,this.y=n+c*f+a*l-s*u,this.z=r+c*u+s*f-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=r*c-s*a,this.y=s*o-n*c,this.z=n*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return yo.copy(this).projectOnVector(e),this.sub(yo)}reflect(e){return this.sub(yo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const yo=new F,Dl=new ds;class Ye{constructor(e,t,n,r,s,o,a,c,l){Ye.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,c,l)}set(e,t,n,r,s,o,a,c,l){const f=this.elements;return f[0]=e,f[1]=r,f[2]=a,f[3]=t,f[4]=s,f[5]=c,f[6]=n,f[7]=o,f[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],f=n[4],u=n[7],h=n[2],d=n[5],g=n[8],_=r[0],m=r[3],p=r[6],w=r[1],b=r[4],M=r[7],P=r[2],T=r[5],S=r[8];return s[0]=o*_+a*w+c*P,s[3]=o*m+a*b+c*T,s[6]=o*p+a*M+c*S,s[1]=l*_+f*w+u*P,s[4]=l*m+f*b+u*T,s[7]=l*p+f*M+u*S,s[2]=h*_+d*w+g*P,s[5]=h*m+d*b+g*T,s[8]=h*p+d*M+g*S,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],f=e[8];return t*o*f-t*a*l-n*s*f+n*a*c+r*s*l-r*o*c}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],f=e[8],u=f*o-a*l,h=a*c-f*s,d=l*s-o*c,g=t*u+n*h+r*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=u*_,e[1]=(r*l-f*n)*_,e[2]=(a*n-r*o)*_,e[3]=h*_,e[4]=(f*t-r*c)*_,e[5]=(r*s-a*t)*_,e[6]=d*_,e[7]=(n*c-l*t)*_,e[8]=(o*t-n*s)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){const c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-r*l,r*c,-r*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(So.makeScale(e,t)),this}rotate(e){return this.premultiply(So.makeRotation(-e)),this}translate(e,t){return this.premultiply(So.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const So=new Ye;function qc(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function io(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Bu(){const i=io("canvas");return i.style.display="block",i}const Ul={};function is(i){i in Ul||(Ul[i]=!0,console.warn(i))}function ku(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}const Il=new Ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Nl=new Ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Vu(){const i={enabled:!0,workingColorSpace:Ar,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===pt&&(r.r=Zn(r.r),r.g=Zn(r.g),r.b=Zn(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===pt&&(r.r=Mr(r.r),r.g=Mr(r.g),r.b=Mr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===ci?to:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return is("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return is("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ar]:{primaries:e,whitePoint:n,transfer:to,toXYZ:Il,fromXYZ:Nl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:gn},outputColorSpaceConfig:{drawingBufferColorSpace:gn}},[gn]:{primaries:e,whitePoint:n,transfer:pt,toXYZ:Il,fromXYZ:Nl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:gn}}}),i}const ot=Vu();function Zn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Mr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let $i;class Hu{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{$i===void 0&&($i=io("canvas")),$i.width=e.width,$i.height=e.height;const r=$i.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=$i}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=io("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Zn(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Zn(t[n]/255)*255):t[n]=Zn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Gu=0;class fl{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Gu++}),this.uuid=qi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(bo(r[o].image)):s.push(bo(r[o]))}else s=bo(r);n.url=s}return t||(e.images[this.uuid]=n),n}}function bo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Hu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Wu=0;const Eo=new F;class Xt extends Lr{constructor(e=Xt.DEFAULT_IMAGE,t=Xt.DEFAULT_MAPPING,n=Li,r=Li,s=Dn,o=fi,a=wn,c=$n,l=Xt.DEFAULT_ANISOTROPY,f=ci){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Wu++}),this.uuid=qi(),this.name="",this.source=new fl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ye(0,0),this.repeat=new ye(1,1),this.center=new ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Eo).x}get height(){return this.source.getSize(Eo).y}get depth(){return this.source.getSize(Eo).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Oc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case eo:e.x=e.x-Math.floor(e.x);break;case Li:e.x=e.x<0?0:1;break;case da:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case eo:e.y=e.y-Math.floor(e.y);break;case Li:e.y=e.y<0?0:1;break;case da:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Xt.DEFAULT_IMAGE=null;Xt.DEFAULT_MAPPING=Oc;Xt.DEFAULT_ANISOTROPY=1;class Ct{constructor(e=0,t=0,n=0,r=1){Ct.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s;const c=e.elements,l=c[0],f=c[4],u=c[8],h=c[1],d=c[5],g=c[9],_=c[2],m=c[6],p=c[10];if(Math.abs(f-h)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(f+h)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const b=(l+1)/2,M=(d+1)/2,P=(p+1)/2,T=(f+h)/4,S=(u+_)/4,C=(g+m)/4;return b>M&&b>P?b<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(b),r=T/n,s=S/n):M>P?M<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(M),n=T/r,s=C/r):P<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(P),n=S/s,r=C/s),this.set(n,r,s,t),this}let w=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(h-f)*(h-f));return Math.abs(w)<.001&&(w=1),this.x=(m-g)/w,this.y=(u-_)/w,this.z=(h-f)/w,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this.w=Je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this.w=Je(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Xu extends Lr{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Dn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ct(0,0,e,t),this.scissorTest=!1,this.viewport=new Ct(0,0,e,t);const r={width:e,height:t,depth:n.depth},s=new Xt(r);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:Dn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new fl(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Qn extends Xu{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Yc extends Xt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=un,this.minFilter=un,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class qu extends Xt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=un,this.minFilter=un,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Yi{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(xn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(xn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=xn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,xn):xn.fromBufferAttribute(s,o),xn.applyMatrix4(e.matrixWorld),this.expandByPoint(xn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ms.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ms.copy(n.boundingBox)),Ms.applyMatrix4(e.matrixWorld),this.union(Ms)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,xn),xn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Nr),ys.subVectors(this.max,Nr),Qi.subVectors(e.a,Nr),er.subVectors(e.b,Nr),tr.subVectors(e.c,Nr),ii.subVectors(er,Qi),ri.subVectors(tr,er),yi.subVectors(Qi,tr);let t=[0,-ii.z,ii.y,0,-ri.z,ri.y,0,-yi.z,yi.y,ii.z,0,-ii.x,ri.z,0,-ri.x,yi.z,0,-yi.x,-ii.y,ii.x,0,-ri.y,ri.x,0,-yi.y,yi.x,0];return!wo(t,Qi,er,tr,ys)||(t=[1,0,0,0,1,0,0,0,1],!wo(t,Qi,er,tr,ys))?!1:(Ss.crossVectors(ii,ri),t=[Ss.x,Ss.y,Ss.z],wo(t,Qi,er,tr,ys))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,xn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(xn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Bn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Bn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Bn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Bn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Bn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Bn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Bn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Bn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Bn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Bn=[new F,new F,new F,new F,new F,new F,new F,new F],xn=new F,Ms=new Yi,Qi=new F,er=new F,tr=new F,ii=new F,ri=new F,yi=new F,Nr=new F,ys=new F,Ss=new F,Si=new F;function wo(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){Si.fromArray(i,s);const a=r.x*Math.abs(Si.x)+r.y*Math.abs(Si.y)+r.z*Math.abs(Si.z),c=e.dot(Si),l=t.dot(Si),f=n.dot(Si);if(Math.max(-Math.max(c,l,f),Math.min(c,l,f))>a)return!1}return!0}const Yu=new Yi,Fr=new F,To=new F;class Dr{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Yu.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Fr.subVectors(e,this.center);const t=Fr.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(Fr,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(To.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Fr.copy(e.center).add(To)),this.expandByPoint(Fr.copy(e.center).sub(To))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const kn=new F,Ao=new F,bs=new F,si=new F,Ro=new F,Es=new F,Co=new F;class Zc{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,kn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=kn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(kn.copy(this.origin).addScaledVector(this.direction,t),kn.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Ao.copy(e).add(t).multiplyScalar(.5),bs.copy(t).sub(e).normalize(),si.copy(this.origin).sub(Ao);const s=e.distanceTo(t)*.5,o=-this.direction.dot(bs),a=si.dot(this.direction),c=-si.dot(bs),l=si.lengthSq(),f=Math.abs(1-o*o);let u,h,d,g;if(f>0)if(u=o*c-a,h=o*a-c,g=s*f,u>=0)if(h>=-g)if(h<=g){const _=1/f;u*=_,h*=_,d=u*(u+o*h+2*a)+h*(o*u+h+2*c)+l}else h=s,u=Math.max(0,-(o*h+a)),d=-u*u+h*(h+2*c)+l;else h=-s,u=Math.max(0,-(o*h+a)),d=-u*u+h*(h+2*c)+l;else h<=-g?(u=Math.max(0,-(-o*s+a)),h=u>0?-s:Math.min(Math.max(-s,-c),s),d=-u*u+h*(h+2*c)+l):h<=g?(u=0,h=Math.min(Math.max(-s,-c),s),d=h*(h+2*c)+l):(u=Math.max(0,-(o*s+a)),h=u>0?s:Math.min(Math.max(-s,-c),s),d=-u*u+h*(h+2*c)+l);else h=o>0?-s:s,u=Math.max(0,-(o*h+a)),d=-u*u+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Ao).addScaledVector(bs,h),d}intersectSphere(e,t){kn.subVectors(e.center,this.origin);const n=kn.dot(this.direction),r=kn.dot(kn)-n*n,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,c;const l=1/this.direction.x,f=1/this.direction.y,u=1/this.direction.z,h=this.origin;return l>=0?(n=(e.min.x-h.x)*l,r=(e.max.x-h.x)*l):(n=(e.max.x-h.x)*l,r=(e.min.x-h.x)*l),f>=0?(s=(e.min.y-h.y)*f,o=(e.max.y-h.y)*f):(s=(e.max.y-h.y)*f,o=(e.min.y-h.y)*f),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),u>=0?(a=(e.min.z-h.z)*u,c=(e.max.z-h.z)*u):(a=(e.max.z-h.z)*u,c=(e.min.z-h.z)*u),n>c||a>r)||((a>n||n!==n)&&(n=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,kn)!==null}intersectTriangle(e,t,n,r,s){Ro.subVectors(t,e),Es.subVectors(n,e),Co.crossVectors(Ro,Es);let o=this.direction.dot(Co),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;si.subVectors(this.origin,e);const c=a*this.direction.dot(Es.crossVectors(si,Es));if(c<0)return null;const l=a*this.direction.dot(Ro.cross(si));if(l<0||c+l>o)return null;const f=-a*si.dot(Co);return f<0?null:this.at(f/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class St{constructor(e,t,n,r,s,o,a,c,l,f,u,h,d,g,_,m){St.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,c,l,f,u,h,d,g,_,m)}set(e,t,n,r,s,o,a,c,l,f,u,h,d,g,_,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=f,p[10]=u,p[14]=h,p[3]=d,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new St().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,r=1/nr.setFromMatrixColumn(e,0).length(),s=1/nr.setFromMatrixColumn(e,1).length(),o=1/nr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(r),l=Math.sin(r),f=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){const h=o*f,d=o*u,g=a*f,_=a*u;t[0]=c*f,t[4]=-c*u,t[8]=l,t[1]=d+g*l,t[5]=h-_*l,t[9]=-a*c,t[2]=_-h*l,t[6]=g+d*l,t[10]=o*c}else if(e.order==="YXZ"){const h=c*f,d=c*u,g=l*f,_=l*u;t[0]=h+_*a,t[4]=g*a-d,t[8]=o*l,t[1]=o*u,t[5]=o*f,t[9]=-a,t[2]=d*a-g,t[6]=_+h*a,t[10]=o*c}else if(e.order==="ZXY"){const h=c*f,d=c*u,g=l*f,_=l*u;t[0]=h-_*a,t[4]=-o*u,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*f,t[9]=_-h*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){const h=o*f,d=o*u,g=a*f,_=a*u;t[0]=c*f,t[4]=g*l-d,t[8]=h*l+_,t[1]=c*u,t[5]=_*l+h,t[9]=d*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){const h=o*c,d=o*l,g=a*c,_=a*l;t[0]=c*f,t[4]=_-h*u,t[8]=g*u+d,t[1]=u,t[5]=o*f,t[9]=-a*f,t[2]=-l*f,t[6]=d*u+g,t[10]=h-_*u}else if(e.order==="XZY"){const h=o*c,d=o*l,g=a*c,_=a*l;t[0]=c*f,t[4]=-u,t[8]=l*f,t[1]=h*u+_,t[5]=o*f,t[9]=d*u-g,t[2]=g*u-d,t[6]=a*f,t[10]=_*u+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Zu,e,ju)}lookAt(e,t,n){const r=this.elements;return ln.subVectors(e,t),ln.lengthSq()===0&&(ln.z=1),ln.normalize(),oi.crossVectors(n,ln),oi.lengthSq()===0&&(Math.abs(n.z)===1?ln.x+=1e-4:ln.z+=1e-4,ln.normalize(),oi.crossVectors(n,ln)),oi.normalize(),ws.crossVectors(ln,oi),r[0]=oi.x,r[4]=ws.x,r[8]=ln.x,r[1]=oi.y,r[5]=ws.y,r[9]=ln.y,r[2]=oi.z,r[6]=ws.z,r[10]=ln.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],f=n[1],u=n[5],h=n[9],d=n[13],g=n[2],_=n[6],m=n[10],p=n[14],w=n[3],b=n[7],M=n[11],P=n[15],T=r[0],S=r[4],C=r[8],x=r[12],v=r[1],A=r[5],L=r[9],I=r[13],N=r[2],k=r[6],G=r[10],B=r[14],U=r[3],X=r[7],$=r[11],te=r[15];return s[0]=o*T+a*v+c*N+l*U,s[4]=o*S+a*A+c*k+l*X,s[8]=o*C+a*L+c*G+l*$,s[12]=o*x+a*I+c*B+l*te,s[1]=f*T+u*v+h*N+d*U,s[5]=f*S+u*A+h*k+d*X,s[9]=f*C+u*L+h*G+d*$,s[13]=f*x+u*I+h*B+d*te,s[2]=g*T+_*v+m*N+p*U,s[6]=g*S+_*A+m*k+p*X,s[10]=g*C+_*L+m*G+p*$,s[14]=g*x+_*I+m*B+p*te,s[3]=w*T+b*v+M*N+P*U,s[7]=w*S+b*A+M*k+P*X,s[11]=w*C+b*L+M*G+P*$,s[15]=w*x+b*I+M*B+P*te,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],f=e[2],u=e[6],h=e[10],d=e[14],g=e[3],_=e[7],m=e[11],p=e[15];return g*(+s*c*u-r*l*u-s*a*h+n*l*h+r*a*d-n*c*d)+_*(+t*c*d-t*l*h+s*o*h-r*o*d+r*l*f-s*c*f)+m*(+t*l*u-t*a*d-s*o*u+n*o*d+s*a*f-n*l*f)+p*(-r*a*f-t*c*u+t*a*h+r*o*u-n*o*h+n*c*f)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],f=e[8],u=e[9],h=e[10],d=e[11],g=e[12],_=e[13],m=e[14],p=e[15],w=u*m*l-_*h*l+_*c*d-a*m*d-u*c*p+a*h*p,b=g*h*l-f*m*l-g*c*d+o*m*d+f*c*p-o*h*p,M=f*_*l-g*u*l+g*a*d-o*_*d-f*a*p+o*u*p,P=g*u*c-f*_*c-g*a*h+o*_*h+f*a*m-o*u*m,T=t*w+n*b+r*M+s*P;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const S=1/T;return e[0]=w*S,e[1]=(_*h*s-u*m*s-_*r*d+n*m*d+u*r*p-n*h*p)*S,e[2]=(a*m*s-_*c*s+_*r*l-n*m*l-a*r*p+n*c*p)*S,e[3]=(u*c*s-a*h*s-u*r*l+n*h*l+a*r*d-n*c*d)*S,e[4]=b*S,e[5]=(f*m*s-g*h*s+g*r*d-t*m*d-f*r*p+t*h*p)*S,e[6]=(g*c*s-o*m*s-g*r*l+t*m*l+o*r*p-t*c*p)*S,e[7]=(o*h*s-f*c*s+f*r*l-t*h*l-o*r*d+t*c*d)*S,e[8]=M*S,e[9]=(g*u*s-f*_*s-g*n*d+t*_*d+f*n*p-t*u*p)*S,e[10]=(o*_*s-g*a*s+g*n*l-t*_*l-o*n*p+t*a*p)*S,e[11]=(f*a*s-o*u*s-f*n*l+t*u*l+o*n*d-t*a*d)*S,e[12]=P*S,e[13]=(f*_*r-g*u*r+g*n*h-t*_*h-f*n*m+t*u*m)*S,e[14]=(g*a*r-o*_*r-g*n*c+t*_*c+o*n*m-t*a*m)*S,e[15]=(o*u*r-f*a*r+f*n*c-t*u*c-o*n*h+t*a*h)*S,this}scale(e){const t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,c=e.z,l=s*o,f=s*a;return this.set(l*o+n,l*a-r*c,l*c+r*a,0,l*a+r*c,f*a+n,f*c-r*o,0,l*c-r*a,f*c+r*o,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){const r=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,f=o+o,u=a+a,h=s*l,d=s*f,g=s*u,_=o*f,m=o*u,p=a*u,w=c*l,b=c*f,M=c*u,P=n.x,T=n.y,S=n.z;return r[0]=(1-(_+p))*P,r[1]=(d+M)*P,r[2]=(g-b)*P,r[3]=0,r[4]=(d-M)*T,r[5]=(1-(h+p))*T,r[6]=(m+w)*T,r[7]=0,r[8]=(g+b)*S,r[9]=(m-w)*S,r[10]=(1-(h+_))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){const r=this.elements;let s=nr.set(r[0],r[1],r[2]).length();const o=nr.set(r[4],r[5],r[6]).length(),a=nr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Mn.copy(this);const l=1/s,f=1/o,u=1/a;return Mn.elements[0]*=l,Mn.elements[1]*=l,Mn.elements[2]*=l,Mn.elements[4]*=f,Mn.elements[5]*=f,Mn.elements[6]*=f,Mn.elements[8]*=u,Mn.elements[9]*=u,Mn.elements[10]*=u,t.setFromRotationMatrix(Mn),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,r,s,o,a=In,c=!1){const l=this.elements,f=2*s/(t-e),u=2*s/(n-r),h=(t+e)/(t-e),d=(n+r)/(n-r);let g,_;if(c)g=s/(o-s),_=o*s/(o-s);else if(a===In)g=-(o+s)/(o-s),_=-2*o*s/(o-s);else if(a===no)g=-o/(o-s),_=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=f,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=In,c=!1){const l=this.elements,f=2/(t-e),u=2/(n-r),h=-(t+e)/(t-e),d=-(n+r)/(n-r);let g,_;if(c)g=1/(o-s),_=o/(o-s);else if(a===In)g=-2/(o-s),_=-(o+s)/(o-s);else if(a===no)g=-1/(o-s),_=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=f,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const nr=new F,Mn=new St,Zu=new F(0,0,0),ju=new F(1,1,1),oi=new F,ws=new F,ln=new F,Fl=new St,Ol=new ds;class ei{constructor(e=0,t=0,n=0,r=ei.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],f=r[9],u=r[2],h=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(Je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Je(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Je(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Je(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Je(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-f,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Fl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Fl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ol.setFromEuler(this),this.setFromQuaternion(Ol,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ei.DEFAULT_ORDER="XYZ";class jc{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Ju=0;const zl=new F,ir=new ds,Vn=new St,Ts=new F,Or=new F,Ku=new F,$u=new ds,Bl=new F(1,0,0),kl=new F(0,1,0),Vl=new F(0,0,1),Hl={type:"added"},Qu={type:"removed"},rr={type:"childadded",child:null},Po={type:"childremoved",child:null};class en extends Lr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ju++}),this.uuid=qi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=en.DEFAULT_UP.clone();const e=new F,t=new ei,n=new ds,r=new F(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new St},normalMatrix:{value:new Ye}}),this.matrix=new St,this.matrixWorld=new St,this.matrixAutoUpdate=en.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=en.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new jc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ir.setFromAxisAngle(e,t),this.quaternion.multiply(ir),this}rotateOnWorldAxis(e,t){return ir.setFromAxisAngle(e,t),this.quaternion.premultiply(ir),this}rotateX(e){return this.rotateOnAxis(Bl,e)}rotateY(e){return this.rotateOnAxis(kl,e)}rotateZ(e){return this.rotateOnAxis(Vl,e)}translateOnAxis(e,t){return zl.copy(e).applyQuaternion(this.quaternion),this.position.add(zl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Bl,e)}translateY(e){return this.translateOnAxis(kl,e)}translateZ(e){return this.translateOnAxis(Vl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Vn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ts.copy(e):Ts.set(e,t,n);const r=this.parent;this.updateWorldMatrix(!0,!1),Or.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Vn.lookAt(Or,Ts,this.up):Vn.lookAt(Ts,Or,this.up),this.quaternion.setFromRotationMatrix(Vn),r&&(Vn.extractRotation(r.matrixWorld),ir.setFromRotationMatrix(Vn),this.quaternion.premultiply(ir.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Hl),rr.child=e,this.dispatchEvent(rr),rr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Qu),Po.child=e,this.dispatchEvent(Po),Po.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Vn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Vn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Vn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Hl),rr.child=e,this.dispatchEvent(rr),rr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Or,e,Ku),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Or,$u,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,f=c.length;l<f;l++){const u=c[l];s(e.shapes,u)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];r.animations.push(s(e.animations,c))}}if(t){const a=o(e.geometries),c=o(e.materials),l=o(e.textures),f=o(e.images),u=o(e.shapes),h=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),f.length>0&&(n.images=f),u.length>0&&(n.shapes=u),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=r,n;function o(a){const c=[];for(const l in a){const f=a[l];delete f.metadata,c.push(f)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const r=e.children[n];this.add(r.clone())}return this}}en.DEFAULT_UP=new F(0,1,0);en.DEFAULT_MATRIX_AUTO_UPDATE=!0;en.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const yn=new F,Hn=new F,Lo=new F,Gn=new F,sr=new F,or=new F,Gl=new F,Do=new F,Uo=new F,Io=new F,No=new Ct,Fo=new Ct,Oo=new Ct;class En{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),yn.subVectors(e,t),r.cross(yn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){yn.subVectors(r,t),Hn.subVectors(n,t),Lo.subVectors(e,t);const o=yn.dot(yn),a=yn.dot(Hn),c=yn.dot(Lo),l=Hn.dot(Hn),f=Hn.dot(Lo),u=o*l-a*a;if(u===0)return s.set(0,0,0),null;const h=1/u,d=(l*c-a*f)*h,g=(o*f-a*c)*h;return s.set(1-d-g,g,d)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Gn)===null?!1:Gn.x>=0&&Gn.y>=0&&Gn.x+Gn.y<=1}static getInterpolation(e,t,n,r,s,o,a,c){return this.getBarycoord(e,t,n,r,Gn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Gn.x),c.addScaledVector(o,Gn.y),c.addScaledVector(a,Gn.z),c)}static getInterpolatedAttribute(e,t,n,r,s,o){return No.setScalar(0),Fo.setScalar(0),Oo.setScalar(0),No.fromBufferAttribute(e,t),Fo.fromBufferAttribute(e,n),Oo.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(No,s.x),o.addScaledVector(Fo,s.y),o.addScaledVector(Oo,s.z),o}static isFrontFacing(e,t,n,r){return yn.subVectors(n,t),Hn.subVectors(e,t),yn.cross(Hn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return yn.subVectors(this.c,this.b),Hn.subVectors(this.a,this.b),yn.cross(Hn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return En.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return En.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return En.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return En.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return En.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,r=this.b,s=this.c;let o,a;sr.subVectors(r,n),or.subVectors(s,n),Do.subVectors(e,n);const c=sr.dot(Do),l=or.dot(Do);if(c<=0&&l<=0)return t.copy(n);Uo.subVectors(e,r);const f=sr.dot(Uo),u=or.dot(Uo);if(f>=0&&u<=f)return t.copy(r);const h=c*u-f*l;if(h<=0&&c>=0&&f<=0)return o=c/(c-f),t.copy(n).addScaledVector(sr,o);Io.subVectors(e,s);const d=sr.dot(Io),g=or.dot(Io);if(g>=0&&d<=g)return t.copy(s);const _=d*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(or,a);const m=f*g-d*u;if(m<=0&&u-f>=0&&d-g>=0)return Gl.subVectors(s,r),a=(u-f)/(u-f+(d-g)),t.copy(r).addScaledVector(Gl,a);const p=1/(m+_+h);return o=_*p,a=h*p,t.copy(n).addScaledVector(sr,o).addScaledVector(or,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Jc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ai={h:0,s:0,l:0},As={h:0,s:0,l:0};function zo(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class lt{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=gn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ot.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=ot.workingColorSpace){return this.r=e,this.g=t,this.b=n,ot.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=ot.workingColorSpace){if(e=cl(e,1),t=Je(t,0,1),n=Je(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=zo(o,s,e+1/3),this.g=zo(o,s,e),this.b=zo(o,s,e-1/3)}return ot.colorSpaceToWorking(this,r),this}setStyle(e,t=gn){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=gn){const n=Jc[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Zn(e.r),this.g=Zn(e.g),this.b=Zn(e.b),this}copyLinearToSRGB(e){return this.r=Mr(e.r),this.g=Mr(e.g),this.b=Mr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=gn){return ot.workingToColorSpace(Yt.copy(this),e),Math.round(Je(Yt.r*255,0,255))*65536+Math.round(Je(Yt.g*255,0,255))*256+Math.round(Je(Yt.b*255,0,255))}getHexString(e=gn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ot.workingColorSpace){ot.workingToColorSpace(Yt.copy(this),t);const n=Yt.r,r=Yt.g,s=Yt.b,o=Math.max(n,r,s),a=Math.min(n,r,s);let c,l;const f=(a+o)/2;if(a===o)c=0,l=0;else{const u=o-a;switch(l=f<=.5?u/(o+a):u/(2-o-a),o){case n:c=(r-s)/u+(r<s?6:0);break;case r:c=(s-n)/u+2;break;case s:c=(n-r)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=f,e}getRGB(e,t=ot.workingColorSpace){return ot.workingToColorSpace(Yt.copy(this),t),e.r=Yt.r,e.g=Yt.g,e.b=Yt.b,e}getStyle(e=gn){ot.workingToColorSpace(Yt.copy(this),e);const t=Yt.r,n=Yt.g,r=Yt.b;return e!==gn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(ai),this.setHSL(ai.h+e,ai.s+t,ai.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ai),e.getHSL(As);const n=Zr(ai.h,As.h,t),r=Zr(ai.s,As.s,t),s=Zr(ai.l,As.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Yt=new lt;lt.NAMES=Jc;let eh=0;class ps extends Lr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:eh++}),this.uuid=qi(),this.name="",this.type="Material",this.blending=xr,this.side=pi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Tn,this.blendDst=ia,this.blendEquation=Ci,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new lt(0,0,0),this.blendAlpha=0,this.depthFunc=Er,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Rl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ki,this.stencilZFail=Ki,this.stencilZPass=Ki,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==xr&&(n.blending=this.blending),this.side!==pi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Tn&&(n.blendSrc=this.blendSrc),this.blendDst!==ia&&(n.blendDst=this.blendDst),this.blendEquation!==Ci&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Er&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Rl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ki&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ki&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ki&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const o=[];for(const a in s){const c=s[a];delete c.metadata,o.push(c)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class ro extends ps{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.combine=Fc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Ut=new F,Rs=new ye;let th=0;class Zt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:th++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Cl,this.updateRanges=[],this.gpuType=Un,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Rs.fromBufferAttribute(this,t),Rs.applyMatrix3(e),this.setXY(t,Rs.x,Rs.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix3(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix4(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyNormalMatrix(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.transformDirection(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=hr(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Jt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=hr(t,this.array)),t}setX(e,t){return this.normalized&&(t=Jt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=hr(t,this.array)),t}setY(e,t){return this.normalized&&(t=Jt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=hr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Jt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=hr(t,this.array)),t}setW(e,t){return this.normalized&&(t=Jt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Jt(t,this.array),n=Jt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=Jt(t,this.array),n=Jt(n,this.array),r=Jt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=Jt(t,this.array),n=Jt(n,this.array),r=Jt(r,this.array),s=Jt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Cl&&(e.usage=this.usage),e}}class Kc extends Zt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class ul extends Zt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Ze extends Zt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let nh=0;const pn=new St,Bo=new en,ar=new F,cn=new Yi,zr=new Yi,kt=new F;class ht extends Lr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:nh++}),this.uuid=qi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(qc(e)?ul:Kc)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Ye().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return pn.makeRotationFromQuaternion(e),this.applyMatrix4(pn),this}rotateX(e){return pn.makeRotationX(e),this.applyMatrix4(pn),this}rotateY(e){return pn.makeRotationY(e),this.applyMatrix4(pn),this}rotateZ(e){return pn.makeRotationZ(e),this.applyMatrix4(pn),this}translate(e,t,n){return pn.makeTranslation(e,t,n),this.applyMatrix4(pn),this}scale(e,t,n){return pn.makeScale(e,t,n),this.applyMatrix4(pn),this}lookAt(e){return Bo.lookAt(e),Bo.updateMatrix(),this.applyMatrix4(Bo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ar).negate(),this.translate(ar.x,ar.y,ar.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ze(n,3))}else{const n=Math.min(e.length,t.count);for(let r=0;r<n;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){const s=t[n];cn.setFromBufferAttribute(s),this.morphTargetsRelative?(kt.addVectors(this.boundingBox.min,cn.min),this.boundingBox.expandByPoint(kt),kt.addVectors(this.boundingBox.max,cn.max),this.boundingBox.expandByPoint(kt)):(this.boundingBox.expandByPoint(cn.min),this.boundingBox.expandByPoint(cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Dr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){const n=this.boundingSphere.center;if(cn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];zr.setFromBufferAttribute(a),this.morphTargetsRelative?(kt.addVectors(cn.min,zr.min),cn.expandByPoint(kt),kt.addVectors(cn.max,zr.max),cn.expandByPoint(kt)):(cn.expandByPoint(zr.min),cn.expandByPoint(zr.max))}cn.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)kt.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(kt));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],c=this.morphTargetsRelative;for(let l=0,f=a.count;l<f;l++)kt.fromBufferAttribute(a,l),c&&(ar.fromBufferAttribute(e,l),kt.add(ar)),r=Math.max(r,n.distanceToSquared(kt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Zt(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let C=0;C<n.count;C++)a[C]=new F,c[C]=new F;const l=new F,f=new F,u=new F,h=new ye,d=new ye,g=new ye,_=new F,m=new F;function p(C,x,v){l.fromBufferAttribute(n,C),f.fromBufferAttribute(n,x),u.fromBufferAttribute(n,v),h.fromBufferAttribute(s,C),d.fromBufferAttribute(s,x),g.fromBufferAttribute(s,v),f.sub(l),u.sub(l),d.sub(h),g.sub(h);const A=1/(d.x*g.y-g.x*d.y);isFinite(A)&&(_.copy(f).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(A),m.copy(u).multiplyScalar(d.x).addScaledVector(f,-g.x).multiplyScalar(A),a[C].add(_),a[x].add(_),a[v].add(_),c[C].add(m),c[x].add(m),c[v].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let C=0,x=w.length;C<x;++C){const v=w[C],A=v.start,L=v.count;for(let I=A,N=A+L;I<N;I+=3)p(e.getX(I+0),e.getX(I+1),e.getX(I+2))}const b=new F,M=new F,P=new F,T=new F;function S(C){P.fromBufferAttribute(r,C),T.copy(P);const x=a[C];b.copy(x),b.sub(P.multiplyScalar(P.dot(x))).normalize(),M.crossVectors(T,x);const A=M.dot(c[C])<0?-1:1;o.setXYZW(C,b.x,b.y,b.z,A)}for(let C=0,x=w.length;C<x;++C){const v=w[C],A=v.start,L=v.count;for(let I=A,N=A+L;I<N;I+=3)S(e.getX(I+0)),S(e.getX(I+1)),S(e.getX(I+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Zt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);const r=new F,s=new F,o=new F,a=new F,c=new F,l=new F,f=new F,u=new F;if(e)for(let h=0,d=e.count;h<d;h+=3){const g=e.getX(h+0),_=e.getX(h+1),m=e.getX(h+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),f.subVectors(o,s),u.subVectors(r,s),f.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),a.add(f),c.add(f),l.add(f),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let h=0,d=t.count;h<d;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),f.subVectors(o,s),u.subVectors(r,s),f.cross(u),n.setXYZ(h+0,f.x,f.y,f.z),n.setXYZ(h+1,f.x,f.y,f.z),n.setXYZ(h+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)kt.fromBufferAttribute(e,t),kt.normalize(),e.setXYZ(t,kt.x,kt.y,kt.z)}toNonIndexed(){function e(a,c){const l=a.array,f=a.itemSize,u=a.normalized,h=new l.constructor(c.length*f);let d=0,g=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?d=c[_]*a.data.stride+a.offset:d=c[_]*f;for(let p=0;p<f;p++)h[g++]=l[d++]}return new Zt(h,f,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new ht,n=this.index.array,r=this.attributes;for(const a in r){const c=r[a],l=e(c,n);t.setAttribute(a,l)}const s=this.morphAttributes;for(const a in s){const c=[],l=s[a];for(let f=0,u=l.length;f<u;f++){const h=l[f],d=e(h,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const r={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],f=[];for(let u=0,h=l.length;u<h;u++){const d=l[u];f.push(d.toJSON(e.data))}f.length>0&&(r[c]=f,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const r=e.attributes;for(const l in r){const f=r[l];this.setAttribute(l,f.clone(t))}const s=e.morphAttributes;for(const l in s){const f=[],u=s[l];for(let h=0,d=u.length;h<d;h++)f.push(u[h].clone(t));this.morphAttributes[l]=f}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let l=0,f=o.length;l<f;l++){const u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Wl=new St,bi=new Zc,Cs=new Dr,Xl=new F,Ps=new F,Ls=new F,Ds=new F,ko=new F,Us=new F,ql=new F,Is=new F;class Qt extends en{constructor(e=new ht,t=new ro){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){Us.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const f=a[c],u=s[c];f!==0&&(ko.fromBufferAttribute(u,e),o?Us.addScaledVector(ko,f):Us.addScaledVector(ko.sub(t),f))}t.add(Us)}return t}raycast(e,t){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Cs.copy(n.boundingSphere),Cs.applyMatrix4(s),bi.copy(e.ray).recast(e.near),!(Cs.containsPoint(bi.origin)===!1&&(bi.intersectSphere(Cs,Xl)===null||bi.origin.distanceToSquared(Xl)>(e.far-e.near)**2))&&(Wl.copy(s).invert(),bi.copy(e.ray).applyMatrix4(Wl),!(n.boundingBox!==null&&bi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,bi)))}_computeIntersections(e,t,n){let r;const s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,f=s.attributes.uv1,u=s.attributes.normal,h=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=h.length;g<_;g++){const m=h[g],p=o[m.materialIndex],w=Math.max(m.start,d.start),b=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let M=w,P=b;M<P;M+=3){const T=a.getX(M),S=a.getX(M+1),C=a.getX(M+2);r=Ns(this,p,e,n,l,f,u,T,S,C),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const g=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){const w=a.getX(m),b=a.getX(m+1),M=a.getX(m+2);r=Ns(this,o,e,n,l,f,u,w,b,M),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=h.length;g<_;g++){const m=h[g],p=o[m.materialIndex],w=Math.max(m.start,d.start),b=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let M=w,P=b;M<P;M+=3){const T=M,S=M+1,C=M+2;r=Ns(this,p,e,n,l,f,u,T,S,C),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const g=Math.max(0,d.start),_=Math.min(c.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){const w=m,b=m+1,M=m+2;r=Ns(this,o,e,n,l,f,u,w,b,M),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}}function ih(i,e,t,n,r,s,o,a){let c;if(e.side===sn?c=n.intersectTriangle(o,s,r,!0,a):c=n.intersectTriangle(r,s,o,e.side===pi,a),c===null)return null;Is.copy(a),Is.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(Is);return l<t.near||l>t.far?null:{distance:l,point:Is.clone(),object:i}}function Ns(i,e,t,n,r,s,o,a,c,l){i.getVertexPosition(a,Ps),i.getVertexPosition(c,Ls),i.getVertexPosition(l,Ds);const f=ih(i,e,t,n,Ps,Ls,Ds,ql);if(f){const u=new F;En.getBarycoord(ql,Ps,Ls,Ds,u),r&&(f.uv=En.getInterpolatedAttribute(r,a,c,l,u,new ye)),s&&(f.uv1=En.getInterpolatedAttribute(s,a,c,l,u,new ye)),o&&(f.normal=En.getInterpolatedAttribute(o,a,c,l,u,new F),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));const h={a,b:c,c:l,normal:new F,materialIndex:0};En.getNormal(Ps,Ls,Ds,h.normal),f.face=h,f.barycoord=u}return f}class Zi extends ht{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const c=[],l=[],f=[],u=[];let h=0,d=0;g("z","y","x",-1,-1,n,t,e,o,s,0),g("z","y","x",1,-1,n,t,-e,o,s,1),g("x","z","y",1,1,e,n,t,r,o,2),g("x","z","y",1,-1,e,n,-t,r,o,3),g("x","y","z",1,-1,e,t,n,r,s,4),g("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new Ze(l,3)),this.setAttribute("normal",new Ze(f,3)),this.setAttribute("uv",new Ze(u,2));function g(_,m,p,w,b,M,P,T,S,C,x){const v=M/S,A=P/C,L=M/2,I=P/2,N=T/2,k=S+1,G=C+1;let B=0,U=0;const X=new F;for(let $=0;$<G;$++){const te=$*A-I;for(let fe=0;fe<k;fe++){const ce=fe*v-L;X[_]=ce*w,X[m]=te*b,X[p]=N,l.push(X.x,X.y,X.z),X[_]=0,X[m]=0,X[p]=T>0?1:-1,f.push(X.x,X.y,X.z),u.push(fe/S),u.push(1-$/C),B+=1}}for(let $=0;$<C;$++)for(let te=0;te<S;te++){const fe=h+te+k*$,ce=h+te+k*($+1),K=h+(te+1)+k*($+1),_e=h+(te+1)+k*$;c.push(fe,ce,_e),c.push(ce,K,_e),U+=6}a.addGroup(d,U,x),d+=U,h+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zi(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Rr(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function Kt(i){const e={};for(let t=0;t<i.length;t++){const n=Rr(i[t]);for(const r in n)e[r]=n[r]}return e}function rh(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function $c(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ot.workingColorSpace}const sh={clone:Rr,merge:Kt};var oh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ah=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Dt extends ps{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=oh,this.fragmentShader=ah,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Rr(e.uniforms),this.uniformsGroups=rh(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Qc extends en{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new St,this.projectionMatrix=new St,this.projectionMatrixInverse=new St,this.coordinateSystem=In,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const li=new F,Yl=new ye,Zl=new ye;class vn extends Qc{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ns*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Yr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ns*2*Math.atan(Math.tan(Yr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(li.x,li.y).multiplyScalar(-e/li.z),li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(li.x,li.y).multiplyScalar(-e/li.z)}getViewSize(e,t){return this.getViewBounds(e,Yl,Zl),t.subVectors(Zl,Yl)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Yr*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*n/l,r*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const lr=-90,cr=1;class lh extends en{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new vn(lr,cr,e,t);r.layers=this.layers,this.add(r);const s=new vn(lr,cr,e,t);s.layers=this.layers,this.add(s);const o=new vn(lr,cr,e,t);o.layers=this.layers,this.add(o);const a=new vn(lr,cr,e,t);a.layers=this.layers,this.add(a);const c=new vn(lr,cr,e,t);c.layers=this.layers,this.add(c);const l=new vn(lr,cr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,c]=t;for(const l of t)this.remove(l);if(e===In)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===no)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,c,l,f]=this.children,u=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,o),e.setRenderTarget(n,2,r),e.render(t,a),e.setRenderTarget(n,3,r),e.render(t,c),e.setRenderTarget(n,4,r),e.render(t,l),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,r),e.render(t,f),e.setRenderTarget(u,h,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class ef extends Xt{constructor(e=[],t=wr,n,r,s,o,a,c,l,f){super(e,t,n,r,s,o,a,c,l,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class ch extends Qn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new ef(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Zi(5,5,5),s=new Dt({name:"CubemapFromEquirect",uniforms:Rr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:sn,blending:hi});s.uniforms.tEquirect.value=t;const o=new Qt(r,s),a=t.minFilter;return t.minFilter===fi&&(t.minFilter=Dn),new lh(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}}class Di extends en{constructor(){super(),this.isGroup=!0,this.type="Group"}}const fh={type:"move"};class Vo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Di,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Di,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Di,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(const _ of e.hand.values()){const m=t.getJointPose(_,n),p=this._getHandJoint(l,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const f=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],h=f.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&h>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(fh)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Di;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class uh extends en{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ei,this.environmentIntensity=1,this.environmentRotation=new ei,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class hh extends Xt{constructor(e=null,t=1,n=1,r,s,o,a,c,l=un,f=un,u,h){super(null,o,a,c,l,f,r,s,u,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class jl extends Zt{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const fr=new St,Jl=new St,Fs=[],Kl=new Yi,dh=new St,Br=new Qt,kr=new Dr;class ph extends Qt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new jl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,dh)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Yi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,fr),Kl.copy(e.boundingBox).applyMatrix4(fr),this.boundingBox.union(Kl)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Dr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,fr),kr.copy(e.boundingSphere).applyMatrix4(fr),this.boundingSphere.union(kr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(e,t){const n=this.matrixWorld,r=this.count;if(Br.geometry=this.geometry,Br.material=this.material,Br.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),kr.copy(this.boundingSphere),kr.applyMatrix4(n),e.ray.intersectsSphere(kr)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,fr),Jl.multiplyMatrices(n,fr),Br.matrixWorld=Jl,Br.raycast(e,Fs);for(let o=0,a=Fs.length;o<a;o++){const c=Fs[o];c.instanceId=s,c.object=this,t.push(c)}Fs.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new jl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new hh(new Float32Array(r*this.count),r,this.count,sl,Un));const s=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=r*e;s[c]=a,s.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Ho=new F,mh=new F,gh=new Ye;class Ai{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const r=Ho.subVectors(n,t).cross(mh.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Ho),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||gh.getNormalMatrix(e),r=this.coplanarPoint(Ho).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ei=new Dr,vh=new ye(.5,.5),Os=new F;class tf{constructor(e=new Ai,t=new Ai,n=new Ai,r=new Ai,s=new Ai,o=new Ai){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=In,n=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],c=s[2],l=s[3],f=s[4],u=s[5],h=s[6],d=s[7],g=s[8],_=s[9],m=s[10],p=s[11],w=s[12],b=s[13],M=s[14],P=s[15];if(r[0].setComponents(l-o,d-f,p-g,P-w).normalize(),r[1].setComponents(l+o,d+f,p+g,P+w).normalize(),r[2].setComponents(l+a,d+u,p+_,P+b).normalize(),r[3].setComponents(l-a,d-u,p-_,P-b).normalize(),n)r[4].setComponents(c,h,m,M).normalize(),r[5].setComponents(l-c,d-h,p-m,P-M).normalize();else if(r[4].setComponents(l-c,d-h,p-m,P-M).normalize(),t===In)r[5].setComponents(l+c,d+h,p+m,P+M).normalize();else if(t===no)r[5].setComponents(c,h,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ei.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ei.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ei)}intersectsSprite(e){Ei.center.set(0,0,0);const t=vh.distanceTo(e.center);return Ei.radius=.7071067811865476+t,Ei.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ei)}intersectsSphere(e){const t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const r=t[n];if(Os.x=r.normal.x>0?e.max.x:e.min.x,Os.y=r.normal.y>0?e.max.y:e.min.y,Os.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Os)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class _h extends ps{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new lt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const $l=new St,Ha=new Zc,zs=new Dr,Bs=new F;class ji extends en{constructor(e=new ht,t=new _h){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),zs.copy(n.boundingSphere),zs.applyMatrix4(r),zs.radius+=s,e.ray.intersectsSphere(zs)===!1)return;$l.copy(r).invert(),Ha.copy(e.ray).applyMatrix4($l);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){const h=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let g=h,_=d;g<_;g++){const m=l.getX(g);Bs.fromBufferAttribute(u,m),Ql(Bs,m,c,r,e,t,this)}}else{const h=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=h,_=d;g<_;g++)Bs.fromBufferAttribute(u,g),Ql(Bs,g,c,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Ql(i,e,t,n,r,s,o){const a=Ha.distanceSqToPoint(i);if(a<t){const c=new F;Ha.closestPointToPoint(i,c),c.applyMatrix4(n);const l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class nf extends Xt{constructor(e,t,n,r,s,o,a,c,l){super(e,t,n,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class rf extends Xt{constructor(e,t,n=Bi,r,s,o,a=un,c=un,l,f=es,u=1){if(f!==es&&f!==ts)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:t,depth:u};super(h,r,s,o,a,c,f,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new fl(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class sf extends Xt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class yr extends ht{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};const l=this;r=Math.floor(r),s=Math.floor(s);const f=[],u=[],h=[],d=[];let g=0;const _=[],m=n/2;let p=0;w(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(f),this.setAttribute("position",new Ze(u,3)),this.setAttribute("normal",new Ze(h,3)),this.setAttribute("uv",new Ze(d,2));function w(){const M=new F,P=new F;let T=0;const S=(t-e)/n;for(let C=0;C<=s;C++){const x=[],v=C/s,A=v*(t-e)+e;for(let L=0;L<=r;L++){const I=L/r,N=I*c+a,k=Math.sin(N),G=Math.cos(N);P.x=A*k,P.y=-v*n+m,P.z=A*G,u.push(P.x,P.y,P.z),M.set(k,S,G).normalize(),h.push(M.x,M.y,M.z),d.push(I,1-v),x.push(g++)}_.push(x)}for(let C=0;C<r;C++)for(let x=0;x<s;x++){const v=_[x][C],A=_[x+1][C],L=_[x+1][C+1],I=_[x][C+1];(e>0||x!==0)&&(f.push(v,A,I),T+=3),(t>0||x!==s-1)&&(f.push(A,L,I),T+=3)}l.addGroup(p,T,0),p+=T}function b(M){const P=g,T=new ye,S=new F;let C=0;const x=M===!0?e:t,v=M===!0?1:-1;for(let L=1;L<=r;L++)u.push(0,m*v,0),h.push(0,v,0),d.push(.5,.5),g++;const A=g;for(let L=0;L<=r;L++){const N=L/r*c+a,k=Math.cos(N),G=Math.sin(N);S.x=x*G,S.y=m*v,S.z=x*k,u.push(S.x,S.y,S.z),h.push(0,v,0),T.x=k*.5+.5,T.y=G*.5*v+.5,d.push(T.x,T.y),g++}for(let L=0;L<r;L++){const I=P+L,N=A+L;M===!0?f.push(N,N+1,I):f.push(N+1,N,I),C+=3}l.addGroup(p,C,M===!0?1:2),p+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new yr(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class On{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let r=0;const s=n.length;let o;t?o=t:o=e*n[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=n[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,n[r]===o)return r/(s-1);const f=n[r],h=n[r+1]-f,d=(o-f)/h;return(r+d)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),c=t||(o.isVector2?new ye:new F);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new F,r=[],s=[],o=[],a=new F,c=new St;for(let d=0;d<=e;d++){const g=d/e;r[d]=this.getTangentAt(g,new F)}s[0]=new F,o[0]=new F;let l=Number.MAX_VALUE;const f=Math.abs(r[0].x),u=Math.abs(r[0].y),h=Math.abs(r[0].z);f<=l&&(l=f,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),h<=l&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(r[d-1],r[d]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(Je(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(r[d],s[d])}if(t===!0){let d=Math.acos(Je(s[0].dot(s[e]),-1,1));d/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(d=-d);for(let g=1;g<=e;g++)s[g].applyMatrix4(c.makeRotationAxis(r[g],d*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class hl extends On{constructor(e=0,t=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new ye){const n=t,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+e*s;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const f=Math.cos(this.aRotation),u=Math.sin(this.aRotation),h=c-this.aX,d=l-this.aY;c=h*f-d*u+this.aX,l=h*u+d*f+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class xh extends hl{constructor(e,t,n,r,s,o){super(e,t,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function dl(){let i=0,e=0,t=0,n=0;function r(s,o,a,c){i=s,e=a,t=-3*s+3*o-2*a-c,n=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){r(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,f,u){let h=(o-s)/l-(a-s)/(l+f)+(a-o)/f,d=(a-o)/f-(c-o)/(f+u)+(c-a)/u;h*=f,d*=f,r(o,a,h,d)},calc:function(s){const o=s*s,a=o*s;return i+e*s+t*o+n*a}}}const ks=new F,Go=new dl,Wo=new dl,Xo=new dl;class ki extends On{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new F){const n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,f;this.closed||a>0?l=r[(a-1)%s]:(ks.subVectors(r[0],r[1]).add(r[0]),l=ks);const u=r[a%s],h=r[(a+1)%s];if(this.closed||a+2<s?f=r[(a+2)%s]:(ks.subVectors(r[s-1],r[s-2]).add(r[s-1]),f=ks),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(u),d),_=Math.pow(u.distanceToSquared(h),d),m=Math.pow(h.distanceToSquared(f),d);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),Go.initNonuniformCatmullRom(l.x,u.x,h.x,f.x,g,_,m),Wo.initNonuniformCatmullRom(l.y,u.y,h.y,f.y,g,_,m),Xo.initNonuniformCatmullRom(l.z,u.z,h.z,f.z,g,_,m)}else this.curveType==="catmullrom"&&(Go.initCatmullRom(l.x,u.x,h.x,f.x,this.tension),Wo.initCatmullRom(l.y,u.y,h.y,f.y,this.tension),Xo.initCatmullRom(l.z,u.z,h.z,f.z,this.tension));return n.set(Go.calc(c),Wo.calc(c),Xo.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(new F().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function ec(i,e,t,n,r){const s=(n-e)*.5,o=(r-t)*.5,a=i*i,c=i*a;return(2*t-2*n+s+o)*c+(-3*t+3*n-2*s-o)*a+s*i+t}function Mh(i,e){const t=1-i;return t*t*e}function yh(i,e){return 2*(1-i)*i*e}function Sh(i,e){return i*i*e}function jr(i,e,t,n){return Mh(i,e)+yh(i,t)+Sh(i,n)}function bh(i,e){const t=1-i;return t*t*t*e}function Eh(i,e){const t=1-i;return 3*t*t*i*e}function wh(i,e){return 3*(1-i)*i*i*e}function Th(i,e){return i*i*i*e}function Jr(i,e,t,n,r){return bh(i,e)+Eh(i,t)+wh(i,n)+Th(i,r)}class of extends On{constructor(e=new ye,t=new ye,n=new ye,r=new ye){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new ye){const n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Jr(e,r.x,s.x,o.x,a.x),Jr(e,r.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Ah extends On{constructor(e=new F,t=new F,n=new F,r=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new F){const n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Jr(e,r.x,s.x,o.x,a.x),Jr(e,r.y,s.y,o.y,a.y),Jr(e,r.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class af extends On{constructor(e=new ye,t=new ye){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ye){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ye){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Rh extends On{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class lf extends On{constructor(e=new ye,t=new ye,n=new ye){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ye){const n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(jr(e,r.x,s.x,o.x),jr(e,r.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class cf extends On{constructor(e=new F,t=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new F){const n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(jr(e,r.x,s.x,o.x),jr(e,r.y,s.y,o.y),jr(e,r.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ff extends On{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ye){const n=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,c=r[o===0?o:o-1],l=r[o],f=r[o>r.length-2?r.length-1:o+1],u=r[o>r.length-3?r.length-1:o+2];return n.set(ec(a,c.x,l.x,f.x,u.x),ec(a,c.y,l.y,f.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(new ye().fromArray(r))}return this}}var so=Object.freeze({__proto__:null,ArcCurve:xh,CatmullRomCurve3:ki,CubicBezierCurve:of,CubicBezierCurve3:Ah,EllipseCurve:hl,LineCurve:af,LineCurve3:Rh,QuadraticBezierCurve:lf,QuadraticBezierCurve3:cf,SplineCurve:ff});class Ch extends On{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new so[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=n){const o=r[s]-n,a=this.curves[s],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let r=0,s=this.curves;r<s.length;r++){const o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){const f=c[l];n&&n.equals(f)||(t.push(f),n=f)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const r=e.curves[t];this.curves.push(new so[r.type]().fromJSON(r))}return this}}class tc extends Ch{constructor(e){super(),this.type="Path",this.currentPoint=new ye,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new af(this.currentPoint.clone(),new ye(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){const s=new lf(this.currentPoint.clone(),new ye(e,t),new ye(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,o){const a=new of(this.currentPoint.clone(),new ye(e,t),new ye(n,r),new ye(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new ff(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,r,s,o),this}absarc(e,t,n,r,s,o){return this.absellipse(e,t,n,n,r,s,o),this}ellipse(e,t,n,r,s,o,a,c){const l=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(e+l,t+f,n,r,s,o,a,c),this}absellipse(e,t,n,r,s,o,a,c){const l=new hl(e,t,n,r,s,o,a,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const f=l.getPoint(1);return this.currentPoint.copy(f),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class uf extends tc{constructor(e){super(e),this.uuid=qi(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const r=e.holes[t];this.holes.push(new tc().fromJSON(r))}return this}}function Ph(i,e,t=2){const n=e&&e.length,r=n?e[0]*t:i.length;let s=hf(i,0,r,t,!0);const o=[];if(!s||s.next===s.prev)return o;let a,c,l;if(n&&(s=Nh(i,e,s,t)),i.length>80*t){a=1/0,c=1/0;let f=-1/0,u=-1/0;for(let h=t;h<r;h+=t){const d=i[h],g=i[h+1];d<a&&(a=d),g<c&&(c=g),d>f&&(f=d),g>u&&(u=g)}l=Math.max(f-a,u-c),l=l!==0?32767/l:0}return rs(s,o,t,a,c,l,0),o}function hf(i,e,t,n,r){let s;if(r===qh(i,e,t,n)>0)for(let o=e;o<t;o+=n)s=nc(o/n|0,i[o],i[o+1],s);else for(let o=t-n;o>=e;o-=n)s=nc(o/n|0,i[o],i[o+1],s);return s&&Cr(s,s.next)&&(os(s),s=s.next),s}function Vi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Cr(t,t.next)||At(t.prev,t,t.next)===0)){if(os(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function rs(i,e,t,n,r,s,o){if(!i)return;!o&&s&&kh(i,n,r,s);let a=i;for(;i.prev!==i.next;){const c=i.prev,l=i.next;if(s?Dh(i,n,r,s):Lh(i)){e.push(c.i,i.i,l.i),os(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=Uh(Vi(i),e),rs(i,e,t,n,r,s,2)):o===2&&Ih(i,e,t,n,r,s):rs(Vi(i),e,t,n,r,s,1);break}}}function Lh(i){const e=i.prev,t=i,n=i.next;if(At(e,t,n)>=0)return!1;const r=e.x,s=t.x,o=n.x,a=e.y,c=t.y,l=n.y,f=Math.min(r,s,o),u=Math.min(a,c,l),h=Math.max(r,s,o),d=Math.max(a,c,l);let g=n.next;for(;g!==e;){if(g.x>=f&&g.x<=h&&g.y>=u&&g.y<=d&&Gr(r,a,s,c,o,l,g.x,g.y)&&At(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Dh(i,e,t,n){const r=i.prev,s=i,o=i.next;if(At(r,s,o)>=0)return!1;const a=r.x,c=s.x,l=o.x,f=r.y,u=s.y,h=o.y,d=Math.min(a,c,l),g=Math.min(f,u,h),_=Math.max(a,c,l),m=Math.max(f,u,h),p=Ga(d,g,e,t,n),w=Ga(_,m,e,t,n);let b=i.prevZ,M=i.nextZ;for(;b&&b.z>=p&&M&&M.z<=w;){if(b.x>=d&&b.x<=_&&b.y>=g&&b.y<=m&&b!==r&&b!==o&&Gr(a,f,c,u,l,h,b.x,b.y)&&At(b.prev,b,b.next)>=0||(b=b.prevZ,M.x>=d&&M.x<=_&&M.y>=g&&M.y<=m&&M!==r&&M!==o&&Gr(a,f,c,u,l,h,M.x,M.y)&&At(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;b&&b.z>=p;){if(b.x>=d&&b.x<=_&&b.y>=g&&b.y<=m&&b!==r&&b!==o&&Gr(a,f,c,u,l,h,b.x,b.y)&&At(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;M&&M.z<=w;){if(M.x>=d&&M.x<=_&&M.y>=g&&M.y<=m&&M!==r&&M!==o&&Gr(a,f,c,u,l,h,M.x,M.y)&&At(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Uh(i,e){let t=i;do{const n=t.prev,r=t.next.next;!Cr(n,r)&&pf(n,t,t.next,r)&&ss(n,r)&&ss(r,n)&&(e.push(n.i,t.i,r.i),os(t),os(t.next),t=i=r),t=t.next}while(t!==i);return Vi(t)}function Ih(i,e,t,n,r,s){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Gh(o,a)){let c=mf(o,a);o=Vi(o,o.next),c=Vi(c,c.next),rs(o,e,t,n,r,s,0),rs(c,e,t,n,r,s,0);return}a=a.next}o=o.next}while(o!==i)}function Nh(i,e,t,n){const r=[];for(let s=0,o=e.length;s<o;s++){const a=e[s]*n,c=s<o-1?e[s+1]*n:i.length,l=hf(i,a,c,n,!1);l===l.next&&(l.steiner=!0),r.push(Hh(l))}r.sort(Fh);for(let s=0;s<r.length;s++)t=Oh(r[s],t);return t}function Fh(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=n-r}return t}function Oh(i,e){const t=zh(i,e);if(!t)return e;const n=mf(t,i);return Vi(n,n.next),Vi(t,t.next)}function zh(i,e){let t=e;const n=i.x,r=i.y;let s=-1/0,o;if(Cr(i,t))return t;do{if(Cr(i,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){const u=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>s&&(s=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,c=o.x,l=o.y;let f=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&df(r<l?n:s,r,c,l,r<l?s:n,r,t.x,t.y)){const u=Math.abs(r-t.y)/(n-t.x);ss(t,i)&&(u<f||u===f&&(t.x>o.x||t.x===o.x&&Bh(o,t)))&&(o=t,f=u)}t=t.next}while(t!==a);return o}function Bh(i,e){return At(i.prev,i,e.prev)<0&&At(e.next,i,i.next)<0}function kh(i,e,t,n){let r=i;do r.z===0&&(r.z=Ga(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,Vh(r)}function Vh(i){let e,t=1;do{let n=i,r;i=null;let s=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(r=n,n=n.nextZ,a--):(r=o,o=o.nextZ,c--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=o}s.nextZ=null,t*=2}while(e>1);return i}function Ga(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Hh(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function df(i,e,t,n,r,s,o,a){return(r-o)*(e-a)>=(i-o)*(s-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(n-a)}function Gr(i,e,t,n,r,s,o,a){return!(i===o&&e===a)&&df(i,e,t,n,r,s,o,a)}function Gh(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Wh(i,e)&&(ss(i,e)&&ss(e,i)&&Xh(i,e)&&(At(i.prev,i,e.prev)||At(i,e.prev,e))||Cr(i,e)&&At(i.prev,i,i.next)>0&&At(e.prev,e,e.next)>0)}function At(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Cr(i,e){return i.x===e.x&&i.y===e.y}function pf(i,e,t,n){const r=Hs(At(i,e,t)),s=Hs(At(i,e,n)),o=Hs(At(t,n,i)),a=Hs(At(t,n,e));return!!(r!==s&&o!==a||r===0&&Vs(i,t,e)||s===0&&Vs(i,n,e)||o===0&&Vs(t,i,n)||a===0&&Vs(t,e,n))}function Vs(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Hs(i){return i>0?1:i<0?-1:0}function Wh(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&pf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function ss(i,e){return At(i.prev,i,i.next)<0?At(i,e,i.next)>=0&&At(i,i.prev,e)>=0:At(i,e,i.prev)<0||At(i,i.next,e)<0}function Xh(i,e){let t=i,n=!1;const r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function mf(i,e){const t=Wa(i.i,i.x,i.y),n=Wa(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function nc(i,e,t,n){const r=Wa(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function os(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Wa(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function qh(i,e,t,n){let r=0;for(let s=e,o=t-n;s<t;s+=n)r+=(i[o]-i[s])*(i[s+1]+i[o+1]),o=s;return r}class Yh{static triangulate(e,t,n=2){return Ph(e,t,n)}}class pr{static area(e){const t=e.length;let n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return pr.area(e)<0}static triangulateShape(e,t){const n=[],r=[],s=[];ic(e),rc(n,e);let o=e.length;t.forEach(ic);for(let c=0;c<t.length;c++)r.push(o),o+=t[c].length,rc(n,t[c]);const a=Yh.triangulate(n,r);for(let c=0;c<a.length;c+=3)s.push(a.slice(c,c+3));return s}}function ic(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function rc(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class pl extends ht{constructor(e=new uf([new ye(.5,.5),new ye(-.5,.5),new ye(-.5,-.5),new ye(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,r=[],s=[];for(let a=0,c=e.length;a<c;a++){const l=e[a];o(l)}this.setAttribute("position",new Ze(r,3)),this.setAttribute("uv",new Ze(s,2)),this.computeVertexNormals();function o(a){const c=[],l=t.curveSegments!==void 0?t.curveSegments:12,f=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1;let h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3;const p=t.extrudePath,w=t.UVGenerator!==void 0?t.UVGenerator:Zh;let b,M=!1,P,T,S,C;p&&(b=p.getSpacedPoints(f),M=!0,h=!1,P=p.computeFrenetFrames(f,!1),T=new F,S=new F,C=new F),h||(m=0,d=0,g=0,_=0);const x=a.extractPoints(l);let v=x.shape;const A=x.holes;if(!pr.isClockWise(v)){v=v.reverse();for(let se=0,ie=A.length;se<ie;se++){const Q=A[se];pr.isClockWise(Q)&&(A[se]=Q.reverse())}}function I(se){const Q=10000000000000001e-36;let ee=se[0];for(let he=1;he<=se.length;he++){const le=he%se.length,ge=se[le],He=ge.x-ee.x,ke=ge.y-ee.y,R=He*He+ke*ke,y=Math.max(Math.abs(ge.x),Math.abs(ge.y),Math.abs(ee.x),Math.abs(ee.y)),W=Q*y*y;if(R<=W){se.splice(le,1),he--;continue}ee=ge}}I(v),A.forEach(I);const N=A.length,k=v;for(let se=0;se<N;se++){const ie=A[se];v=v.concat(ie)}function G(se,ie,Q){return ie||console.error("THREE.ExtrudeGeometry: vec does not exist"),se.clone().addScaledVector(ie,Q)}const B=v.length;function U(se,ie,Q){let ee,he,le;const ge=se.x-ie.x,He=se.y-ie.y,ke=Q.x-se.x,R=Q.y-se.y,y=ge*ge+He*He,W=ge*R-He*ke;if(Math.abs(W)>Number.EPSILON){const q=Math.sqrt(y),ae=Math.sqrt(ke*ke+R*R),J=ie.x-He/q,Ue=ie.y+ge/q,de=Q.x-R/ae,Pe=Q.y+ke/ae,Le=((de-J)*R-(Pe-Ue)*ke)/(ge*R-He*ke);ee=J+ge*Le-se.x,he=Ue+He*Le-se.y;const ue=ee*ee+he*he;if(ue<=2)return new ye(ee,he);le=Math.sqrt(ue/2)}else{let q=!1;ge>Number.EPSILON?ke>Number.EPSILON&&(q=!0):ge<-Number.EPSILON?ke<-Number.EPSILON&&(q=!0):Math.sign(He)===Math.sign(R)&&(q=!0),q?(ee=-He,he=ge,le=Math.sqrt(y)):(ee=ge,he=He,le=Math.sqrt(y/2))}return new ye(ee/le,he/le)}const X=[];for(let se=0,ie=k.length,Q=ie-1,ee=se+1;se<ie;se++,Q++,ee++)Q===ie&&(Q=0),ee===ie&&(ee=0),X[se]=U(k[se],k[Q],k[ee]);const $=[];let te,fe=X.concat();for(let se=0,ie=N;se<ie;se++){const Q=A[se];te=[];for(let ee=0,he=Q.length,le=he-1,ge=ee+1;ee<he;ee++,le++,ge++)le===he&&(le=0),ge===he&&(ge=0),te[ee]=U(Q[ee],Q[le],Q[ge]);$.push(te),fe=fe.concat(te)}let ce;if(m===0)ce=pr.triangulateShape(k,A);else{const se=[],ie=[];for(let Q=0;Q<m;Q++){const ee=Q/m,he=d*Math.cos(ee*Math.PI/2),le=g*Math.sin(ee*Math.PI/2)+_;for(let ge=0,He=k.length;ge<He;ge++){const ke=G(k[ge],X[ge],le);Ae(ke.x,ke.y,-he),ee===0&&se.push(ke)}for(let ge=0,He=N;ge<He;ge++){const ke=A[ge];te=$[ge];const R=[];for(let y=0,W=ke.length;y<W;y++){const q=G(ke[y],te[y],le);Ae(q.x,q.y,-he),ee===0&&R.push(q)}ee===0&&ie.push(R)}}ce=pr.triangulateShape(se,ie)}const K=ce.length,_e=g+_;for(let se=0;se<B;se++){const ie=h?G(v[se],fe[se],_e):v[se];M?(S.copy(P.normals[0]).multiplyScalar(ie.x),T.copy(P.binormals[0]).multiplyScalar(ie.y),C.copy(b[0]).add(S).add(T),Ae(C.x,C.y,C.z)):Ae(ie.x,ie.y,0)}for(let se=1;se<=f;se++)for(let ie=0;ie<B;ie++){const Q=h?G(v[ie],fe[ie],_e):v[ie];M?(S.copy(P.normals[se]).multiplyScalar(Q.x),T.copy(P.binormals[se]).multiplyScalar(Q.y),C.copy(b[se]).add(S).add(T),Ae(C.x,C.y,C.z)):Ae(Q.x,Q.y,u/f*se)}for(let se=m-1;se>=0;se--){const ie=se/m,Q=d*Math.cos(ie*Math.PI/2),ee=g*Math.sin(ie*Math.PI/2)+_;for(let he=0,le=k.length;he<le;he++){const ge=G(k[he],X[he],ee);Ae(ge.x,ge.y,u+Q)}for(let he=0,le=A.length;he<le;he++){const ge=A[he];te=$[he];for(let He=0,ke=ge.length;He<ke;He++){const R=G(ge[He],te[He],ee);M?Ae(R.x,R.y+b[f-1].y,b[f-1].x+Q):Ae(R.x,R.y,u+Q)}}}z(),ne();function z(){const se=r.length/3;if(h){let ie=0,Q=B*ie;for(let ee=0;ee<K;ee++){const he=ce[ee];be(he[2]+Q,he[1]+Q,he[0]+Q)}ie=f+m*2,Q=B*ie;for(let ee=0;ee<K;ee++){const he=ce[ee];be(he[0]+Q,he[1]+Q,he[2]+Q)}}else{for(let ie=0;ie<K;ie++){const Q=ce[ie];be(Q[2],Q[1],Q[0])}for(let ie=0;ie<K;ie++){const Q=ce[ie];be(Q[0]+B*f,Q[1]+B*f,Q[2]+B*f)}}n.addGroup(se,r.length/3-se,0)}function ne(){const se=r.length/3;let ie=0;Se(k,ie),ie+=k.length;for(let Q=0,ee=A.length;Q<ee;Q++){const he=A[Q];Se(he,ie),ie+=he.length}n.addGroup(se,r.length/3-se,1)}function Se(se,ie){let Q=se.length;for(;--Q>=0;){const ee=Q;let he=Q-1;he<0&&(he=se.length-1);for(let le=0,ge=f+m*2;le<ge;le++){const He=B*le,ke=B*(le+1),R=ie+ee+He,y=ie+he+He,W=ie+he+ke,q=ie+ee+ke;We(R,y,W,q)}}}function Ae(se,ie,Q){c.push(se),c.push(ie),c.push(Q)}function be(se,ie,Q){it(se),it(ie),it(Q);const ee=r.length/3,he=w.generateTopUV(n,r,ee-3,ee-2,ee-1);D(he[0]),D(he[1]),D(he[2])}function We(se,ie,Q,ee){it(se),it(ie),it(ee),it(ie),it(Q),it(ee);const he=r.length/3,le=w.generateSideWallUV(n,r,he-6,he-3,he-2,he-1);D(le[0]),D(le[1]),D(le[3]),D(le[1]),D(le[2]),D(le[3])}function it(se){r.push(c[se*3+0]),r.push(c[se*3+1]),r.push(c[se*3+2])}function D(se){s.push(se.x),s.push(se.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return jh(t,n,e)}static fromJSON(e,t){const n=[];for(let s=0,o=e.shapes.length;s<o;s++){const a=t[e.shapes[s]];n.push(a)}const r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new so[r.type]().fromJSON(r)),new pl(n,e.options)}}const Zh={generateTopUV:function(i,e,t,n,r){const s=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[r*3],f=e[r*3+1];return[new ye(s,o),new ye(a,c),new ye(l,f)]},generateSideWallUV:function(i,e,t,n,r,s){const o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],f=e[n*3+1],u=e[n*3+2],h=e[r*3],d=e[r*3+1],g=e[r*3+2],_=e[s*3],m=e[s*3+1],p=e[s*3+2];return Math.abs(a-f)<Math.abs(o-l)?[new ye(o,1-c),new ye(l,1-u),new ye(h,1-g),new ye(_,1-p)]:[new ye(a,1-c),new ye(f,1-u),new ye(d,1-g),new ye(m,1-p)]}};function jh(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){const s=i[n];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class ml extends ht{constructor(e=[new ye(0,-.5),new ye(.5,0),new ye(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=Je(r,0,Math.PI*2);const s=[],o=[],a=[],c=[],l=[],f=1/t,u=new F,h=new ye,d=new F,g=new F,_=new F;let m=0,p=0;for(let w=0;w<=e.length-1;w++)switch(w){case 0:m=e[w+1].x-e[w].x,p=e[w+1].y-e[w].y,d.x=p*1,d.y=-m,d.z=p*0,_.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:c.push(_.x,_.y,_.z);break;default:m=e[w+1].x-e[w].x,p=e[w+1].y-e[w].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),c.push(d.x,d.y,d.z),_.copy(g)}for(let w=0;w<=t;w++){const b=n+w*f*r,M=Math.sin(b),P=Math.cos(b);for(let T=0;T<=e.length-1;T++){u.x=e[T].x*M,u.y=e[T].y,u.z=e[T].x*P,o.push(u.x,u.y,u.z),h.x=w/t,h.y=T/(e.length-1),a.push(h.x,h.y);const S=c[3*T+0]*M,C=c[3*T+1],x=c[3*T+0]*P;l.push(S,C,x)}}for(let w=0;w<t;w++)for(let b=0;b<e.length-1;b++){const M=b+w*e.length,P=M,T=M+e.length,S=M+e.length+1,C=M+1;s.push(P,T,C),s.push(S,C,T)}this.setIndex(s),this.setAttribute("position",new Ze(o,3)),this.setAttribute("uv",new Ze(a,2)),this.setAttribute("normal",new Ze(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ml(e.points,e.segments,e.phiStart,e.phiLength)}}class Hi extends ht{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(n),c=Math.floor(r),l=a+1,f=c+1,u=e/a,h=t/c,d=[],g=[],_=[],m=[];for(let p=0;p<f;p++){const w=p*h-o;for(let b=0;b<l;b++){const M=b*u-s;g.push(M,-w,0),_.push(0,0,1),m.push(b/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let w=0;w<a;w++){const b=w+l*p,M=w+l*(p+1),P=w+1+l*(p+1),T=w+1+l*p;d.push(b,M,T),d.push(M,P,T)}this.setIndex(d),this.setAttribute("position",new Ze(g,3)),this.setAttribute("normal",new Ze(_,3)),this.setAttribute("uv",new Ze(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Hi(e.width,e.height,e.widthSegments,e.heightSegments)}}class mi extends ht{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const f=[],u=new F,h=new F,d=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){const w=[],b=p/n;let M=0;p===0&&o===0?M=.5/t:p===n&&c===Math.PI&&(M=-.5/t);for(let P=0;P<=t;P++){const T=P/t;u.x=-e*Math.cos(r+T*s)*Math.sin(o+b*a),u.y=e*Math.cos(o+b*a),u.z=e*Math.sin(r+T*s)*Math.sin(o+b*a),g.push(u.x,u.y,u.z),h.copy(u).normalize(),_.push(h.x,h.y,h.z),m.push(T+M,1-b),w.push(l++)}f.push(w)}for(let p=0;p<n;p++)for(let w=0;w<t;w++){const b=f[p][w+1],M=f[p][w],P=f[p+1][w],T=f[p+1][w+1];(p!==0||o>0)&&d.push(b,M,T),(p!==n-1||c<Math.PI)&&d.push(M,P,T)}this.setIndex(d),this.setAttribute("position",new Ze(g,3)),this.setAttribute("normal",new Ze(_,3)),this.setAttribute("uv",new Ze(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new mi(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class gi extends ht{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);const o=[],a=[],c=[],l=[],f=new F,u=new F,h=new F;for(let d=0;d<=n;d++)for(let g=0;g<=r;g++){const _=g/r*s,m=d/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(_),u.y=(e+t*Math.cos(m))*Math.sin(_),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),f.x=e*Math.cos(_),f.y=e*Math.sin(_),h.subVectors(u,f).normalize(),c.push(h.x,h.y,h.z),l.push(g/r),l.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=r;g++){const _=(r+1)*d+g-1,m=(r+1)*(d-1)+g-1,p=(r+1)*(d-1)+g,w=(r+1)*d+g;o.push(_,m,w),o.push(m,p,w)}this.setIndex(o),this.setAttribute("position",new Ze(a,3)),this.setAttribute("normal",new Ze(c,3)),this.setAttribute("uv",new Ze(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new gi(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class gl extends ht{constructor(e=new cf(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};const o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new F,c=new F,l=new ye;let f=new F;const u=[],h=[],d=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new Ze(u,3)),this.setAttribute("normal",new Ze(h,3)),this.setAttribute("uv",new Ze(d,2));function _(){for(let b=0;b<t;b++)m(b);m(s===!1?t:0),w(),p()}function m(b){f=e.getPointAt(b/t,f);const M=o.normals[b],P=o.binormals[b];for(let T=0;T<=r;T++){const S=T/r*Math.PI*2,C=Math.sin(S),x=-Math.cos(S);c.x=x*M.x+C*P.x,c.y=x*M.y+C*P.y,c.z=x*M.z+C*P.z,c.normalize(),h.push(c.x,c.y,c.z),a.x=f.x+n*c.x,a.y=f.y+n*c.y,a.z=f.z+n*c.z,u.push(a.x,a.y,a.z)}}function p(){for(let b=1;b<=t;b++)for(let M=1;M<=r;M++){const P=(r+1)*(b-1)+(M-1),T=(r+1)*b+(M-1),S=(r+1)*b+M,C=(r+1)*(b-1)+M;g.push(P,T,C),g.push(T,S,C)}}function w(){for(let b=0;b<=t;b++)for(let M=0;M<=r;M++)l.x=b/t,l.y=M/r,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new gl(new so[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class Jh extends ps{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=hu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Kh extends ps{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class gf extends Qc{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-e,o=n+e,a=r+t,c=r-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=f*this.view.offsetY,c=a-f*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class $h extends vn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}function sc(i,e,t,n){const r=Qh(n);switch(t){case Hc:return i*e;case sl:return i*e/r.components*r.byteLength;case ol:return i*e/r.components*r.byteLength;case Wc:return i*e*2/r.components*r.byteLength;case al:return i*e*2/r.components*r.byteLength;case Gc:return i*e*3/r.components*r.byteLength;case wn:return i*e*4/r.components*r.byteLength;case ll:return i*e*4/r.components*r.byteLength;case Ys:case Zs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case js:case Js:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ma:case va:return Math.max(i,16)*Math.max(e,8)/4;case pa:case ga:return Math.max(i,8)*Math.max(e,8)/2;case _a:case xa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ma:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ya:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Sa:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ba:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ea:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case wa:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ta:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Aa:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ra:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ca:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Pa:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case La:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Da:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ua:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ia:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Na:case Fa:case Oa:return Math.ceil(i/4)*Math.ceil(e/4)*16;case za:case Ba:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ka:case Va:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Qh(i){switch(i){case $n:case zc:return{byteLength:1,components:1};case $r:case Bc:case hs:return{byteLength:2,components:1};case il:case rl:return{byteLength:2,components:4};case Bi:case nl:case Un:return{byteLength:4,components:1};case kc:case Vc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:tl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=tl);function vf(){let i=null,e=!1,t=null,n=null;function r(s,o){t(s,o),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function ed(i){const e=new WeakMap;function t(a,c){const l=a.array,f=a.usage,u=l.byteLength,h=i.createBuffer();i.bindBuffer(c,h),i.bufferData(c,l,f),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){const f=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,f);else{u.sort((d,g)=>d.start-g.start);let h=0;for(let d=1;d<u.length;d++){const g=u[h],_=u[d];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++h,u[h]=_)}u.length=h+1;for(let d=0,g=u.length;d<g;d++){const _=u[d];i.bufferSubData(l,_.start*f.BYTES_PER_ELEMENT,f,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const f=e.get(a);(!f||f.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var td=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,nd=`#ifdef USE_ALPHAHASH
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
#endif`,id=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,rd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,od=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ad=`#ifdef USE_AOMAP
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
#endif`,ld=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,cd=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,fd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ud=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,hd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,dd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,pd=`#ifdef USE_IRIDESCENCE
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
#endif`,md=`#ifdef USE_BUMPMAP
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
#endif`,gd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,vd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_d=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,xd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Md=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,yd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Sd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,bd=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Ed=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,wd=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Td=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Ad=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Rd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Cd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Pd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ld="gl_FragColor = linearToOutputTexel( gl_FragColor );",Dd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ud=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Id=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Nd=`#ifdef USE_ENVMAP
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
#endif`,Fd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Od=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,zd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Bd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,kd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Vd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Hd=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Gd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Wd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Xd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,qd=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif`,Yd=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Zd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,jd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Jd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Kd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$d=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,Qd=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,ep=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,tp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,np=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ip=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,rp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,op=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ap=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,lp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,cp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,fp=`#if defined( USE_POINTS_UV )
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
#endif`,up=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,hp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,dp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,pp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,mp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gp=`#ifdef USE_MORPHTARGETS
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
#endif`,vp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_p=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,xp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Mp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,bp=`#ifdef USE_NORMALMAP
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
#endif`,Ep=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,wp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Tp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ap=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Rp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Cp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Pp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Lp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Dp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Up=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ip=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Np=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Fp=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Op=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,zp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,Bp=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,kp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Vp=`#ifdef USE_SKINNING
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
#endif`,Hp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Gp=`#ifdef USE_SKINNING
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
#endif`,Wp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Xp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,qp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Yp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Zp=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,jp=`#ifdef USE_TRANSMISSION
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
#endif`,Jp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$p=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const em=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,tm=`uniform sampler2D t2D;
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
}`,nm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,im=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,om=`#include <common>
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
}`,am=`#if DEPTH_PACKING == 3200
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
}`,lm=`#define DISTANCE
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
}`,cm=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,fm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,um=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hm=`uniform float scale;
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
}`,dm=`uniform vec3 diffuse;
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
}`,pm=`#include <common>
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
}`,mm=`uniform vec3 diffuse;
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
}`,gm=`#define LAMBERT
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
}`,vm=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,_m=`#define MATCAP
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
}`,xm=`#define MATCAP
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
}`,Mm=`#define NORMAL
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
}`,ym=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Sm=`#define PHONG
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
}`,bm=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Em=`#define STANDARD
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
}`,wm=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,Tm=`#define TOON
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
}`,Am=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Rm=`uniform float size;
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
}`,Cm=`uniform vec3 diffuse;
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
}`,Pm=`#include <common>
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
}`,Lm=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Dm=`uniform float rotation;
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
}`,Um=`uniform vec3 diffuse;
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
}`,je={alphahash_fragment:td,alphahash_pars_fragment:nd,alphamap_fragment:id,alphamap_pars_fragment:rd,alphatest_fragment:sd,alphatest_pars_fragment:od,aomap_fragment:ad,aomap_pars_fragment:ld,batching_pars_vertex:cd,batching_vertex:fd,begin_vertex:ud,beginnormal_vertex:hd,bsdfs:dd,iridescence_fragment:pd,bumpmap_pars_fragment:md,clipping_planes_fragment:gd,clipping_planes_pars_fragment:vd,clipping_planes_pars_vertex:_d,clipping_planes_vertex:xd,color_fragment:Md,color_pars_fragment:yd,color_pars_vertex:Sd,color_vertex:bd,common:Ed,cube_uv_reflection_fragment:wd,defaultnormal_vertex:Td,displacementmap_pars_vertex:Ad,displacementmap_vertex:Rd,emissivemap_fragment:Cd,emissivemap_pars_fragment:Pd,colorspace_fragment:Ld,colorspace_pars_fragment:Dd,envmap_fragment:Ud,envmap_common_pars_fragment:Id,envmap_pars_fragment:Nd,envmap_pars_vertex:Fd,envmap_physical_pars_fragment:Yd,envmap_vertex:Od,fog_vertex:zd,fog_pars_vertex:Bd,fog_fragment:kd,fog_pars_fragment:Vd,gradientmap_pars_fragment:Hd,lightmap_pars_fragment:Gd,lights_lambert_fragment:Wd,lights_lambert_pars_fragment:Xd,lights_pars_begin:qd,lights_toon_fragment:Zd,lights_toon_pars_fragment:jd,lights_phong_fragment:Jd,lights_phong_pars_fragment:Kd,lights_physical_fragment:$d,lights_physical_pars_fragment:Qd,lights_fragment_begin:ep,lights_fragment_maps:tp,lights_fragment_end:np,logdepthbuf_fragment:ip,logdepthbuf_pars_fragment:rp,logdepthbuf_pars_vertex:sp,logdepthbuf_vertex:op,map_fragment:ap,map_pars_fragment:lp,map_particle_fragment:cp,map_particle_pars_fragment:fp,metalnessmap_fragment:up,metalnessmap_pars_fragment:hp,morphinstance_vertex:dp,morphcolor_vertex:pp,morphnormal_vertex:mp,morphtarget_pars_vertex:gp,morphtarget_vertex:vp,normal_fragment_begin:_p,normal_fragment_maps:xp,normal_pars_fragment:Mp,normal_pars_vertex:yp,normal_vertex:Sp,normalmap_pars_fragment:bp,clearcoat_normal_fragment_begin:Ep,clearcoat_normal_fragment_maps:wp,clearcoat_pars_fragment:Tp,iridescence_pars_fragment:Ap,opaque_fragment:Rp,packing:Cp,premultiplied_alpha_fragment:Pp,project_vertex:Lp,dithering_fragment:Dp,dithering_pars_fragment:Up,roughnessmap_fragment:Ip,roughnessmap_pars_fragment:Np,shadowmap_pars_fragment:Fp,shadowmap_pars_vertex:Op,shadowmap_vertex:zp,shadowmask_pars_fragment:Bp,skinbase_vertex:kp,skinning_pars_vertex:Vp,skinning_vertex:Hp,skinnormal_vertex:Gp,specularmap_fragment:Wp,specularmap_pars_fragment:Xp,tonemapping_fragment:qp,tonemapping_pars_fragment:Yp,transmission_fragment:Zp,transmission_pars_fragment:jp,uv_pars_fragment:Jp,uv_pars_vertex:Kp,uv_vertex:$p,worldpos_vertex:Qp,background_vert:em,background_frag:tm,backgroundCube_vert:nm,backgroundCube_frag:im,cube_vert:rm,cube_frag:sm,depth_vert:om,depth_frag:am,distanceRGBA_vert:lm,distanceRGBA_frag:cm,equirect_vert:fm,equirect_frag:um,linedashed_vert:hm,linedashed_frag:dm,meshbasic_vert:pm,meshbasic_frag:mm,meshlambert_vert:gm,meshlambert_frag:vm,meshmatcap_vert:_m,meshmatcap_frag:xm,meshnormal_vert:Mm,meshnormal_frag:ym,meshphong_vert:Sm,meshphong_frag:bm,meshphysical_vert:Em,meshphysical_frag:wm,meshtoon_vert:Tm,meshtoon_frag:Am,points_vert:Rm,points_frag:Cm,shadow_vert:Pm,shadow_frag:Lm,sprite_vert:Dm,sprite_frag:Um},Ee={common:{diffuse:{value:new lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new lt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new lt(16777215)},opacity:{value:1},center:{value:new ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},Pn={basic:{uniforms:Kt([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:Kt([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new lt(0)}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:Kt([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new lt(0)},specular:{value:new lt(1118481)},shininess:{value:30}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:Kt([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:Kt([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new lt(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:Kt([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:Kt([Ee.points,Ee.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:Kt([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:Kt([Ee.common,Ee.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:Kt([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:Kt([Ee.sprite,Ee.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distanceRGBA:{uniforms:Kt([Ee.common,Ee.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distanceRGBA_vert,fragmentShader:je.distanceRGBA_frag},shadow:{uniforms:Kt([Ee.lights,Ee.fog,{color:{value:new lt(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};Pn.physical={uniforms:Kt([Pn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new lt(0)},specularColor:{value:new lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};const Gs={r:0,b:0,g:0},wi=new ei,Im=new St;function Nm(i,e,t,n,r,s,o){const a=new lt(0);let c=s===!0?0:1,l,f,u=null,h=0,d=null;function g(b){let M=b.isScene===!0?b.background:null;return M&&M.isTexture&&(M=(b.backgroundBlurriness>0?t:e).get(M)),M}function _(b){let M=!1;const P=g(b);P===null?p(a,c):P&&P.isColor&&(p(P,1),M=!0);const T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(b,M){const P=g(M);P&&(P.isCubeTexture||P.mapping===fo)?(f===void 0&&(f=new Qt(new Zi(1,1,1),new Dt({name:"BackgroundCubeMaterial",uniforms:Rr(Pn.backgroundCube.uniforms),vertexShader:Pn.backgroundCube.vertexShader,fragmentShader:Pn.backgroundCube.fragmentShader,side:sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(T,S,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(f)),wi.copy(M.backgroundRotation),wi.x*=-1,wi.y*=-1,wi.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(wi.y*=-1,wi.z*=-1),f.material.uniforms.envMap.value=P,f.material.uniforms.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(Im.makeRotationFromEuler(wi)),f.material.toneMapped=ot.getTransfer(P.colorSpace)!==pt,(u!==P||h!==P.version||d!==i.toneMapping)&&(f.material.needsUpdate=!0,u=P,h=P.version,d=i.toneMapping),f.layers.enableAll(),b.unshift(f,f.geometry,f.material,0,0,null)):P&&P.isTexture&&(l===void 0&&(l=new Qt(new Hi(2,2),new Dt({name:"BackgroundMaterial",uniforms:Rr(Pn.background.uniforms),vertexShader:Pn.background.vertexShader,fragmentShader:Pn.background.fragmentShader,side:pi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=P,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=ot.getTransfer(P.colorSpace)!==pt,P.matrixAutoUpdate===!0&&P.updateMatrix(),l.material.uniforms.uvTransform.value.copy(P.matrix),(u!==P||h!==P.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=P,h=P.version,d=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function p(b,M){b.getRGB(Gs,$c(i)),n.buffers.color.setClear(Gs.r,Gs.g,Gs.b,M,o)}function w(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,M=1){a.set(b),c=M,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(b){c=b,p(a,c)},render:_,addToRenderList:m,dispose:w}}function Fm(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=h(null);let s=r,o=!1;function a(v,A,L,I,N){let k=!1;const G=u(I,L,A);s!==G&&(s=G,l(s.object)),k=d(v,I,L,N),k&&g(v,I,L,N),N!==null&&e.update(N,i.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,M(v,A,L,I),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function c(){return i.createVertexArray()}function l(v){return i.bindVertexArray(v)}function f(v){return i.deleteVertexArray(v)}function u(v,A,L){const I=L.wireframe===!0;let N=n[v.id];N===void 0&&(N={},n[v.id]=N);let k=N[A.id];k===void 0&&(k={},N[A.id]=k);let G=k[I];return G===void 0&&(G=h(c()),k[I]=G),G}function h(v){const A=[],L=[],I=[];for(let N=0;N<t;N++)A[N]=0,L[N]=0,I[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:L,attributeDivisors:I,object:v,attributes:{},index:null}}function d(v,A,L,I){const N=s.attributes,k=A.attributes;let G=0;const B=L.getAttributes();for(const U in B)if(B[U].location>=0){const $=N[U];let te=k[U];if(te===void 0&&(U==="instanceMatrix"&&v.instanceMatrix&&(te=v.instanceMatrix),U==="instanceColor"&&v.instanceColor&&(te=v.instanceColor)),$===void 0||$.attribute!==te||te&&$.data!==te.data)return!0;G++}return s.attributesNum!==G||s.index!==I}function g(v,A,L,I){const N={},k=A.attributes;let G=0;const B=L.getAttributes();for(const U in B)if(B[U].location>=0){let $=k[U];$===void 0&&(U==="instanceMatrix"&&v.instanceMatrix&&($=v.instanceMatrix),U==="instanceColor"&&v.instanceColor&&($=v.instanceColor));const te={};te.attribute=$,$&&$.data&&(te.data=$.data),N[U]=te,G++}s.attributes=N,s.attributesNum=G,s.index=I}function _(){const v=s.newAttributes;for(let A=0,L=v.length;A<L;A++)v[A]=0}function m(v){p(v,0)}function p(v,A){const L=s.newAttributes,I=s.enabledAttributes,N=s.attributeDivisors;L[v]=1,I[v]===0&&(i.enableVertexAttribArray(v),I[v]=1),N[v]!==A&&(i.vertexAttribDivisor(v,A),N[v]=A)}function w(){const v=s.newAttributes,A=s.enabledAttributes;for(let L=0,I=A.length;L<I;L++)A[L]!==v[L]&&(i.disableVertexAttribArray(L),A[L]=0)}function b(v,A,L,I,N,k,G){G===!0?i.vertexAttribIPointer(v,A,L,N,k):i.vertexAttribPointer(v,A,L,I,N,k)}function M(v,A,L,I){_();const N=I.attributes,k=L.getAttributes(),G=A.defaultAttributeValues;for(const B in k){const U=k[B];if(U.location>=0){let X=N[B];if(X===void 0&&(B==="instanceMatrix"&&v.instanceMatrix&&(X=v.instanceMatrix),B==="instanceColor"&&v.instanceColor&&(X=v.instanceColor)),X!==void 0){const $=X.normalized,te=X.itemSize,fe=e.get(X);if(fe===void 0)continue;const ce=fe.buffer,K=fe.type,_e=fe.bytesPerElement,z=K===i.INT||K===i.UNSIGNED_INT||X.gpuType===nl;if(X.isInterleavedBufferAttribute){const ne=X.data,Se=ne.stride,Ae=X.offset;if(ne.isInstancedInterleavedBuffer){for(let be=0;be<U.locationSize;be++)p(U.location+be,ne.meshPerAttribute);v.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let be=0;be<U.locationSize;be++)m(U.location+be);i.bindBuffer(i.ARRAY_BUFFER,ce);for(let be=0;be<U.locationSize;be++)b(U.location+be,te/U.locationSize,K,$,Se*_e,(Ae+te/U.locationSize*be)*_e,z)}else{if(X.isInstancedBufferAttribute){for(let ne=0;ne<U.locationSize;ne++)p(U.location+ne,X.meshPerAttribute);v.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let ne=0;ne<U.locationSize;ne++)m(U.location+ne);i.bindBuffer(i.ARRAY_BUFFER,ce);for(let ne=0;ne<U.locationSize;ne++)b(U.location+ne,te/U.locationSize,K,$,te*_e,te/U.locationSize*ne*_e,z)}}else if(G!==void 0){const $=G[B];if($!==void 0)switch($.length){case 2:i.vertexAttrib2fv(U.location,$);break;case 3:i.vertexAttrib3fv(U.location,$);break;case 4:i.vertexAttrib4fv(U.location,$);break;default:i.vertexAttrib1fv(U.location,$)}}}}w()}function P(){C();for(const v in n){const A=n[v];for(const L in A){const I=A[L];for(const N in I)f(I[N].object),delete I[N];delete A[L]}delete n[v]}}function T(v){if(n[v.id]===void 0)return;const A=n[v.id];for(const L in A){const I=A[L];for(const N in I)f(I[N].object),delete I[N];delete A[L]}delete n[v.id]}function S(v){for(const A in n){const L=n[A];if(L[v.id]===void 0)continue;const I=L[v.id];for(const N in I)f(I[N].object),delete I[N];delete L[v.id]}}function C(){x(),o=!0,s!==r&&(s=r,l(s.object))}function x(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:C,resetDefaultState:x,dispose:P,releaseStatesOfGeometry:T,releaseStatesOfProgram:S,initAttributes:_,enableAttribute:m,disableUnusedAttributes:w}}function Om(i,e,t){let n;function r(l){n=l}function s(l,f){i.drawArrays(n,l,f),t.update(f,n,1)}function o(l,f,u){u!==0&&(i.drawArraysInstanced(n,l,f,u),t.update(f,n,u))}function a(l,f,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,f,0,u);let d=0;for(let g=0;g<u;g++)d+=f[g];t.update(d,n,1)}function c(l,f,u,h){if(u===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],f[g],h[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,f,0,h,0,u);let g=0;for(let _=0;_<u;_++)g+=f[_]*h[_];t.update(g,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function zm(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const S=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(S){return!(S!==wn&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(S){const C=S===hs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(S!==$n&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==Un&&!C)}function c(S){if(S==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const f=c(l);f!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",f,"instead."),l=f);const u=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:w,maxVaryings:b,maxFragmentUniforms:M,vertexTextures:P,maxSamples:T}}function Bm(i){const e=this;let t=null,n=0,r=!1,s=!1;const o=new Ai,a=new Ye,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){const d=u.length!==0||h||n!==0||r;return r=h,n=u.length,d},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,h){t=f(u,h,0)},this.setState=function(u,h,d){const g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!r||g===null||g.length===0||s&&!m)s?f(null):l();else{const w=s?0:n,b=w*4;let M=p.clippingState||null;c.value=M,M=f(g,h,b,d);for(let P=0;P!==b;++P)M[P]=t[P];p.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=w}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function f(u,h,d,g){const _=u!==null?u.length:0;let m=null;if(_!==0){if(m=c.value,g!==!0||m===null){const p=d+_*4,w=h.matrixWorldInverse;a.getNormalMatrix(w),(m===null||m.length<p)&&(m=new Float32Array(p));for(let b=0,M=d;b!==_;++b,M+=4)o.copy(u[b]).applyMatrix4(w,a),o.normal.toArray(m,M),m[M+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function km(i){let e=new WeakMap;function t(o,a){return a===ua?o.mapping=wr:a===ha&&(o.mapping=Tr),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===ua||a===ha)if(e.has(o)){const c=e.get(o).texture;return t(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new ch(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",r),t(l.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}const mr=4,oc=[.125,.215,.35,.446,.526,.582],Pi=20,qo=new gf,ac=new lt;let Yo=null,Zo=0,jo=0,Jo=!1;const Ri=(1+Math.sqrt(5))/2,ur=1/Ri,lc=[new F(-Ri,ur,0),new F(Ri,ur,0),new F(-ur,0,Ri),new F(ur,0,Ri),new F(0,Ri,-ur),new F(0,Ri,ur),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],Vm=new F;class cc{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,s={}){const{size:o=256,position:a=Vm}=s;Yo=this._renderer.getRenderTarget(),Zo=this._renderer.getActiveCubeFace(),jo=this._renderer.getActiveMipmapLevel(),Jo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,r,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=uc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Yo,Zo,jo),this._renderer.xr.enabled=Jo,e.scissorTest=!1,Ws(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===wr||e.mapping===Tr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Yo=this._renderer.getRenderTarget(),Zo=this._renderer.getActiveCubeFace(),jo=this._renderer.getActiveMipmapLevel(),Jo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Dn,minFilter:Dn,generateMipmaps:!1,type:hs,format:wn,colorSpace:Ar,depthBuffer:!1},r=fc(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=fc(e,t,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Hm(s)),this._blurMaterial=Gm(s,e,t)}return r}_compileMaterial(e){const t=new Qt(this._lodPlanes[0],e);this._renderer.compile(t,qo)}_sceneToCubeUV(e,t,n,r,s){const c=new vn(90,1,t,n),l=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,d=u.toneMapping;u.getClearColor(ac),u.toneMapping=di,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null));const _=new ro({name:"PMREM.Background",side:sn,depthWrite:!1,depthTest:!1}),m=new Qt(new Zi,_);let p=!1;const w=e.background;w?w.isColor&&(_.color.copy(w),e.background=null,p=!0):(_.color.copy(ac),p=!0);for(let b=0;b<6;b++){const M=b%3;M===0?(c.up.set(0,l[b],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+f[b],s.y,s.z)):M===1?(c.up.set(0,0,l[b]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+f[b],s.z)):(c.up.set(0,l[b],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+f[b]));const P=this._cubeSize;Ws(r,M*P,b>2?P:0,P,P),u.setRenderTarget(r),p&&u.render(m,c),u.render(e,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=h,e.background=w}_textureToCubeUV(e,t){const n=this._renderer,r=e.mapping===wr||e.mapping===Tr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=hc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=uc());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new Qt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;const c=this._cubeSize;Ws(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,qo)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=lc[(r-s-1)%lc.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,r,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,r,"latitudinal",s),this._halfBlur(o,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const f=3,u=new Qt(this._lodPlanes[r],l),h=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*Pi-1),_=s/g,m=isFinite(s)?1+Math.floor(f*_):Pi;m>Pi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Pi}`);const p=[];let w=0;for(let S=0;S<Pi;++S){const C=S/_,x=Math.exp(-C*C/2);p.push(x),S===0?w+=x:S<m&&(w+=2*x)}for(let S=0;S<p.length;S++)p[S]=p[S]/w;h.envMap.value=e.texture,h.samples.value=m,h.weights.value=p,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);const{_lodMax:b}=this;h.dTheta.value=g,h.mipInt.value=b-n;const M=this._sizeLods[r],P=3*M*(r>b-mr?r-b+mr:0),T=4*(this._cubeSize-M);Ws(t,P,T,3*M,2*M),c.setRenderTarget(t),c.render(u,qo)}}function Hm(i){const e=[],t=[],n=[];let r=i;const s=i-mr+1+oc.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);t.push(a);let c=1/a;o>i-mr?c=oc[o-i+mr-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),f=-l,u=1+l,h=[f,f,u,f,u,u,f,f,u,u,f,u],d=6,g=6,_=3,m=2,p=1,w=new Float32Array(_*g*d),b=new Float32Array(m*g*d),M=new Float32Array(p*g*d);for(let T=0;T<d;T++){const S=T%3*2/3-1,C=T>2?0:-1,x=[S,C,0,S+2/3,C,0,S+2/3,C+1,0,S,C,0,S+2/3,C+1,0,S,C+1,0];w.set(x,_*g*T),b.set(h,m*g*T);const v=[T,T,T,T,T,T];M.set(v,p*g*T)}const P=new ht;P.setAttribute("position",new Zt(w,_)),P.setAttribute("uv",new Zt(b,m)),P.setAttribute("faceIndex",new Zt(M,p)),e.push(P),r>mr&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function fc(i,e,t){const n=new Qn(i,e,t);return n.texture.mapping=fo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ws(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function Gm(i,e,t){const n=new Float32Array(Pi),r=new F(0,1,0);return new Dt({name:"SphericalGaussianBlur",defines:{n:Pi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:vl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:hi,depthTest:!1,depthWrite:!1})}function uc(){return new Dt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:vl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:hi,depthTest:!1,depthWrite:!1})}function hc(){return new Dt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:vl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:hi,depthTest:!1,depthWrite:!1})}function vl(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Wm(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===ua||c===ha,f=c===wr||c===Tr;if(l||f){let u=e.get(a);const h=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return t===null&&(t=new cc(i)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{const d=a.image;return l&&d&&d.height>0||f&&d&&r(d)?(t===null&&(t=new cc(i)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function r(a){let c=0;const l=6;for(let f=0;f<l;f++)a[f]!==void 0&&c++;return c===l}function s(a){const c=a.target;c.removeEventListener("dispose",s);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Xm(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const r=t(n);return r===null&&is("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function qm(i,e,t,n){const r={},s=new WeakMap;function o(u){const h=u.target;h.index!==null&&e.remove(h.index);for(const g in h.attributes)e.remove(h.attributes[g]);h.removeEventListener("dispose",o),delete r[h.id];const d=s.get(h);d&&(e.remove(d),s.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function a(u,h){return r[h.id]===!0||(h.addEventListener("dispose",o),r[h.id]=!0,t.memory.geometries++),h}function c(u){const h=u.attributes;for(const d in h)e.update(h[d],i.ARRAY_BUFFER)}function l(u){const h=[],d=u.index,g=u.attributes.position;let _=0;if(d!==null){const w=d.array;_=d.version;for(let b=0,M=w.length;b<M;b+=3){const P=w[b+0],T=w[b+1],S=w[b+2];h.push(P,T,T,S,S,P)}}else if(g!==void 0){const w=g.array;_=g.version;for(let b=0,M=w.length/3-1;b<M;b+=3){const P=b+0,T=b+1,S=b+2;h.push(P,T,T,S,S,P)}}else return;const m=new(qc(h)?ul:Kc)(h,1);m.version=_;const p=s.get(u);p&&e.remove(p),s.set(u,m)}function f(u){const h=s.get(u);if(h){const d=u.index;d!==null&&h.version<d.version&&l(u)}else l(u);return s.get(u)}return{get:a,update:c,getWireframeAttribute:f}}function Ym(i,e,t){let n;function r(h){n=h}let s,o;function a(h){s=h.type,o=h.bytesPerElement}function c(h,d){i.drawElements(n,d,s,h*o),t.update(d,n,1)}function l(h,d,g){g!==0&&(i.drawElementsInstanced(n,d,s,h*o,g),t.update(d,n,g))}function f(h,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,h,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,n,1)}function u(h,d,g,_){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<h.length;p++)l(h[p]/o,d[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,s,h,0,_,0,g);let p=0;for(let w=0;w<g;w++)p+=d[w]*_[w];t.update(p,n,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=f,this.renderMultiDrawInstances=u}function Zm(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function jm(i,e,t){const n=new WeakMap,r=new Ct;function s(o,a,c){const l=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=f!==void 0?f.length:0;let h=n.get(a);if(h===void 0||h.count!==u){let x=function(){S.dispose(),n.delete(a),a.removeEventListener("dispose",x)};h!==void 0&&h.texture.dispose();const d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],w=a.morphAttributes.color||[];let b=0;d===!0&&(b=1),g===!0&&(b=2),_===!0&&(b=3);let M=a.attributes.position.count*b,P=1;M>e.maxTextureSize&&(P=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);const T=new Float32Array(M*P*4*u),S=new Yc(T,M,P,u);S.type=Un,S.needsUpdate=!0;const C=b*4;for(let v=0;v<u;v++){const A=m[v],L=p[v],I=w[v],N=M*P*4*v;for(let k=0;k<A.count;k++){const G=k*C;d===!0&&(r.fromBufferAttribute(A,k),T[N+G+0]=r.x,T[N+G+1]=r.y,T[N+G+2]=r.z,T[N+G+3]=0),g===!0&&(r.fromBufferAttribute(L,k),T[N+G+4]=r.x,T[N+G+5]=r.y,T[N+G+6]=r.z,T[N+G+7]=0),_===!0&&(r.fromBufferAttribute(I,k),T[N+G+8]=r.x,T[N+G+9]=r.y,T[N+G+10]=r.z,T[N+G+11]=I.itemSize===4?r.w:1)}}h={count:u,texture:S,size:new ye(M,P)},n.set(a,h),a.addEventListener("dispose",x)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let _=0;_<l.length;_++)d+=l[_];const g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:s}}function Jm(i,e,t,n){let r=new WeakMap;function s(c){const l=n.render.frame,f=c.geometry,u=e.get(c,f);if(r.get(u)!==l&&(e.update(u),r.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){const h=c.skeleton;r.get(h)!==l&&(h.update(),r.set(h,l))}return u}function o(){r=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:o}}const _f=new Xt,dc=new rf(1,1),xf=new Yc,Mf=new qu,yf=new ef,pc=[],mc=[],gc=new Float32Array(16),vc=new Float32Array(9),_c=new Float32Array(4);function Ur(i,e,t){const n=i[0];if(n<=0||n>0)return i;const r=e*t;let s=pc[r];if(s===void 0&&(s=new Float32Array(r),pc[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function zt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Bt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function uo(i,e){let t=mc[e];t===void 0&&(t=new Int32Array(e),mc[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Km(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function $m(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;i.uniform2fv(this.addr,e),Bt(t,e)}}function Qm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(zt(t,e))return;i.uniform3fv(this.addr,e),Bt(t,e)}}function e0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;i.uniform4fv(this.addr,e),Bt(t,e)}}function t0(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Bt(t,e)}else{if(zt(t,n))return;_c.set(n),i.uniformMatrix2fv(this.addr,!1,_c),Bt(t,n)}}function n0(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Bt(t,e)}else{if(zt(t,n))return;vc.set(n),i.uniformMatrix3fv(this.addr,!1,vc),Bt(t,n)}}function i0(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Bt(t,e)}else{if(zt(t,n))return;gc.set(n),i.uniformMatrix4fv(this.addr,!1,gc),Bt(t,n)}}function r0(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function s0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;i.uniform2iv(this.addr,e),Bt(t,e)}}function o0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;i.uniform3iv(this.addr,e),Bt(t,e)}}function a0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;i.uniform4iv(this.addr,e),Bt(t,e)}}function l0(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function c0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;i.uniform2uiv(this.addr,e),Bt(t,e)}}function f0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;i.uniform3uiv(this.addr,e),Bt(t,e)}}function u0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;i.uniform4uiv(this.addr,e),Bt(t,e)}}function h0(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(dc.compareFunction=Xc,s=dc):s=_f,t.setTexture2D(e||s,r)}function d0(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Mf,r)}function p0(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||yf,r)}function m0(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||xf,r)}function g0(i){switch(i){case 5126:return Km;case 35664:return $m;case 35665:return Qm;case 35666:return e0;case 35674:return t0;case 35675:return n0;case 35676:return i0;case 5124:case 35670:return r0;case 35667:case 35671:return s0;case 35668:case 35672:return o0;case 35669:case 35673:return a0;case 5125:return l0;case 36294:return c0;case 36295:return f0;case 36296:return u0;case 35678:case 36198:case 36298:case 36306:case 35682:return h0;case 35679:case 36299:case 36307:return d0;case 35680:case 36300:case 36308:case 36293:return p0;case 36289:case 36303:case 36311:case 36292:return m0}}function v0(i,e){i.uniform1fv(this.addr,e)}function _0(i,e){const t=Ur(e,this.size,2);i.uniform2fv(this.addr,t)}function x0(i,e){const t=Ur(e,this.size,3);i.uniform3fv(this.addr,t)}function M0(i,e){const t=Ur(e,this.size,4);i.uniform4fv(this.addr,t)}function y0(i,e){const t=Ur(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function S0(i,e){const t=Ur(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function b0(i,e){const t=Ur(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function E0(i,e){i.uniform1iv(this.addr,e)}function w0(i,e){i.uniform2iv(this.addr,e)}function T0(i,e){i.uniform3iv(this.addr,e)}function A0(i,e){i.uniform4iv(this.addr,e)}function R0(i,e){i.uniform1uiv(this.addr,e)}function C0(i,e){i.uniform2uiv(this.addr,e)}function P0(i,e){i.uniform3uiv(this.addr,e)}function L0(i,e){i.uniform4uiv(this.addr,e)}function D0(i,e,t){const n=this.cache,r=e.length,s=uo(t,r);zt(n,s)||(i.uniform1iv(this.addr,s),Bt(n,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||_f,s[o])}function U0(i,e,t){const n=this.cache,r=e.length,s=uo(t,r);zt(n,s)||(i.uniform1iv(this.addr,s),Bt(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Mf,s[o])}function I0(i,e,t){const n=this.cache,r=e.length,s=uo(t,r);zt(n,s)||(i.uniform1iv(this.addr,s),Bt(n,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||yf,s[o])}function N0(i,e,t){const n=this.cache,r=e.length,s=uo(t,r);zt(n,s)||(i.uniform1iv(this.addr,s),Bt(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||xf,s[o])}function F0(i){switch(i){case 5126:return v0;case 35664:return _0;case 35665:return x0;case 35666:return M0;case 35674:return y0;case 35675:return S0;case 35676:return b0;case 5124:case 35670:return E0;case 35667:case 35671:return w0;case 35668:case 35672:return T0;case 35669:case 35673:return A0;case 5125:return R0;case 36294:return C0;case 36295:return P0;case 36296:return L0;case 35678:case 36198:case 36298:case 36306:case 35682:return D0;case 35679:case 36299:case 36307:return U0;case 35680:case 36300:case 36308:case 36293:return I0;case 36289:case 36303:case 36311:case 36292:return N0}}class O0{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=g0(t.type)}}class z0{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=F0(t.type)}}class B0{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],n)}}}const Ko=/(\w+)(\])?(\[|\.)?/g;function xc(i,e){i.seq.push(e),i.map[e.id]=e}function k0(i,e,t){const n=i.name,r=n.length;for(Ko.lastIndex=0;;){const s=Ko.exec(n),o=Ko.lastIndex;let a=s[1];const c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){xc(t,l===void 0?new O0(a,i,e):new z0(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new B0(a),xc(t,u)),t=u}}}class Ks{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);k0(s,o,this)}}setValue(e,t,n,r){const s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){const r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,t){const n=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&n.push(o)}return n}}function Mc(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const V0=37297;let H0=0;function G0(i,e){const t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const yc=new Ye;function W0(i){ot._getMatrix(yc,ot.workingColorSpace,i);const e=`mat3( ${yc.elements.map(t=>t.toFixed(4))} )`;switch(ot.getTransfer(i)){case to:return[e,"LinearTransferOETF"];case pt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Sc(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+G0(i.getShaderSource(e),a)}else return s}function X0(i,e){const t=W0(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function q0(i,e){let t;switch(e){case ru:t="Linear";break;case su:t="Reinhard";break;case ou:t="Cineon";break;case au:t="ACESFilmic";break;case cu:t="AgX";break;case fu:t="Neutral";break;case lu:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Xs=new F;function Y0(){ot.getLuminanceCoefficients(Xs);const i=Xs.x.toFixed(4),e=Xs.y.toFixed(4),t=Xs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Z0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Wr).join(`
`)}function j0(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function J0(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(e,r),o=s.name;let a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Wr(i){return i!==""}function bc(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ec(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const K0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xa(i){return i.replace(K0,Q0)}const $0=new Map;function Q0(i,e){let t=je[e];if(t===void 0){const n=$0.get(e);if(n!==void 0)t=je[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Xa(t)}const eg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wc(i){return i.replace(eg,tg)}function tg(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Tc(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function ng(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Nc?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===kf?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Xn&&(e="SHADOWMAP_TYPE_VSM"),e}function ig(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case wr:case Tr:e="ENVMAP_TYPE_CUBE";break;case fo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function rg(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Tr&&(e="ENVMAP_MODE_REFRACTION"),e}function sg(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Fc:e="ENVMAP_BLENDING_MULTIPLY";break;case nu:e="ENVMAP_BLENDING_MIX";break;case iu:e="ENVMAP_BLENDING_ADD";break}return e}function og(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function ag(i,e,t,n){const r=i.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const c=ng(t),l=ig(t),f=rg(t),u=sg(t),h=og(t),d=Z0(t),g=j0(s),_=r.createProgram();let m,p,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Wr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Wr).join(`
`),p.length>0&&(p+=`
`)):(m=[Tc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Wr).join(`
`),p=[Tc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+f:"",t.envMap?"#define "+u:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==di?"#define TONE_MAPPING":"",t.toneMapping!==di?je.tonemapping_pars_fragment:"",t.toneMapping!==di?q0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,X0("linearToOutputTexel",t.outputColorSpace),Y0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Wr).join(`
`)),o=Xa(o),o=bc(o,t),o=Ec(o,t),a=Xa(a),a=bc(a,t),a=Ec(a,t),o=wc(o),a=wc(a),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Pl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Pl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const b=w+m+o,M=w+p+a,P=Mc(r,r.VERTEX_SHADER,b),T=Mc(r,r.FRAGMENT_SHADER,M);r.attachShader(_,P),r.attachShader(_,T),t.index0AttributeName!==void 0?r.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function S(A){if(i.debug.checkShaderErrors){const L=r.getProgramInfoLog(_)||"",I=r.getShaderInfoLog(P)||"",N=r.getShaderInfoLog(T)||"",k=L.trim(),G=I.trim(),B=N.trim();let U=!0,X=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,_,P,T);else{const $=Sc(r,P,"vertex"),te=Sc(r,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+k+`
`+$+`
`+te)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(G===""||B==="")&&(X=!1);X&&(A.diagnostics={runnable:U,programLog:k,vertexShader:{log:G,prefix:m},fragmentShader:{log:B,prefix:p}})}r.deleteShader(P),r.deleteShader(T),C=new Ks(r,_),x=J0(r,_)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let x;this.getAttributes=function(){return x===void 0&&S(this),x};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=r.getProgramParameter(_,V0)),v},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=H0++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=P,this.fragmentShader=T,this}let lg=0;class cg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new fg(e),t.set(e,n)),n}}class fg{constructor(e){this.id=lg++,this.code=e,this.usedTimes=0}}function ug(i,e,t,n,r,s,o){const a=new jc,c=new cg,l=new Set,f=[],u=r.logarithmicDepthBuffer,h=r.vertexTextures;let d=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,v,A,L,I){const N=L.fog,k=I.geometry,G=x.isMeshStandardMaterial?L.environment:null,B=(x.isMeshStandardMaterial?t:e).get(x.envMap||G),U=B&&B.mapping===fo?B.image.height:null,X=g[x.type];x.precision!==null&&(d=r.getMaxPrecision(x.precision),d!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",d,"instead."));const $=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,te=$!==void 0?$.length:0;let fe=0;k.morphAttributes.position!==void 0&&(fe=1),k.morphAttributes.normal!==void 0&&(fe=2),k.morphAttributes.color!==void 0&&(fe=3);let ce,K,_e,z;if(X){const ct=Pn[X];ce=ct.vertexShader,K=ct.fragmentShader}else ce=x.vertexShader,K=x.fragmentShader,c.update(x),_e=c.getVertexShaderID(x),z=c.getFragmentShaderID(x);const ne=i.getRenderTarget(),Se=i.state.buffers.depth.getReversed(),Ae=I.isInstancedMesh===!0,be=I.isBatchedMesh===!0,We=!!x.map,it=!!x.matcap,D=!!B,se=!!x.aoMap,ie=!!x.lightMap,Q=!!x.bumpMap,ee=!!x.normalMap,he=!!x.displacementMap,le=!!x.emissiveMap,ge=!!x.metalnessMap,He=!!x.roughnessMap,ke=x.anisotropy>0,R=x.clearcoat>0,y=x.dispersion>0,W=x.iridescence>0,q=x.sheen>0,ae=x.transmission>0,J=ke&&!!x.anisotropyMap,Ue=R&&!!x.clearcoatMap,de=R&&!!x.clearcoatNormalMap,Pe=R&&!!x.clearcoatRoughnessMap,Le=W&&!!x.iridescenceMap,ue=W&&!!x.iridescenceThicknessMap,we=q&&!!x.sheenColorMap,ze=q&&!!x.sheenRoughnessMap,Re=!!x.specularMap,Me=!!x.specularColorMap,Xe=!!x.specularIntensityMap,O=ae&&!!x.transmissionMap,ve=ae&&!!x.thicknessMap,xe=!!x.gradientMap,De=!!x.alphaMap,pe=x.alphaTest>0,oe=!!x.alphaHash,Ne=!!x.extensions;let qe=di;x.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(qe=i.toneMapping);const vt={shaderID:X,shaderType:x.type,shaderName:x.name,vertexShader:ce,fragmentShader:K,defines:x.defines,customVertexShaderID:_e,customFragmentShaderID:z,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:d,batching:be,batchingColor:be&&I._colorsTexture!==null,instancing:Ae,instancingColor:Ae&&I.instanceColor!==null,instancingMorph:Ae&&I.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:ne===null?i.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:Ar,alphaToCoverage:!!x.alphaToCoverage,map:We,matcap:it,envMap:D,envMapMode:D&&B.mapping,envMapCubeUVHeight:U,aoMap:se,lightMap:ie,bumpMap:Q,normalMap:ee,displacementMap:h&&he,emissiveMap:le,normalMapObjectSpace:ee&&x.normalMapType===mu,normalMapTangentSpace:ee&&x.normalMapType===pu,metalnessMap:ge,roughnessMap:He,anisotropy:ke,anisotropyMap:J,clearcoat:R,clearcoatMap:Ue,clearcoatNormalMap:de,clearcoatRoughnessMap:Pe,dispersion:y,iridescence:W,iridescenceMap:Le,iridescenceThicknessMap:ue,sheen:q,sheenColorMap:we,sheenRoughnessMap:ze,specularMap:Re,specularColorMap:Me,specularIntensityMap:Xe,transmission:ae,transmissionMap:O,thicknessMap:ve,gradientMap:xe,opaque:x.transparent===!1&&x.blending===xr&&x.alphaToCoverage===!1,alphaMap:De,alphaTest:pe,alphaHash:oe,combine:x.combine,mapUv:We&&_(x.map.channel),aoMapUv:se&&_(x.aoMap.channel),lightMapUv:ie&&_(x.lightMap.channel),bumpMapUv:Q&&_(x.bumpMap.channel),normalMapUv:ee&&_(x.normalMap.channel),displacementMapUv:he&&_(x.displacementMap.channel),emissiveMapUv:le&&_(x.emissiveMap.channel),metalnessMapUv:ge&&_(x.metalnessMap.channel),roughnessMapUv:He&&_(x.roughnessMap.channel),anisotropyMapUv:J&&_(x.anisotropyMap.channel),clearcoatMapUv:Ue&&_(x.clearcoatMap.channel),clearcoatNormalMapUv:de&&_(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Pe&&_(x.clearcoatRoughnessMap.channel),iridescenceMapUv:Le&&_(x.iridescenceMap.channel),iridescenceThicknessMapUv:ue&&_(x.iridescenceThicknessMap.channel),sheenColorMapUv:we&&_(x.sheenColorMap.channel),sheenRoughnessMapUv:ze&&_(x.sheenRoughnessMap.channel),specularMapUv:Re&&_(x.specularMap.channel),specularColorMapUv:Me&&_(x.specularColorMap.channel),specularIntensityMapUv:Xe&&_(x.specularIntensityMap.channel),transmissionMapUv:O&&_(x.transmissionMap.channel),thicknessMapUv:ve&&_(x.thicknessMap.channel),alphaMapUv:De&&_(x.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(ee||ke),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!k.attributes.uv&&(We||De),fog:!!N,useFog:x.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:x.flatShading===!0&&x.wireframe===!1,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Se,skinning:I.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:te,morphTextureStride:fe,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:qe,decodeVideoTexture:We&&x.map.isVideoTexture===!0&&ot.getTransfer(x.map.colorSpace)===pt,decodeVideoTextureEmissive:le&&x.emissiveMap.isVideoTexture===!0&&ot.getTransfer(x.emissiveMap.colorSpace)===pt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===rn,flipSided:x.side===sn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Ne&&x.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ne&&x.extensions.multiDraw===!0||be)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return vt.vertexUv1s=l.has(1),vt.vertexUv2s=l.has(2),vt.vertexUv3s=l.has(3),l.clear(),vt}function p(x){const v=[];if(x.shaderID?v.push(x.shaderID):(v.push(x.customVertexShaderID),v.push(x.customFragmentShaderID)),x.defines!==void 0)for(const A in x.defines)v.push(A),v.push(x.defines[A]);return x.isRawShaderMaterial===!1&&(w(v,x),b(v,x),v.push(i.outputColorSpace)),v.push(x.customProgramCacheKey),v.join()}function w(x,v){x.push(v.precision),x.push(v.outputColorSpace),x.push(v.envMapMode),x.push(v.envMapCubeUVHeight),x.push(v.mapUv),x.push(v.alphaMapUv),x.push(v.lightMapUv),x.push(v.aoMapUv),x.push(v.bumpMapUv),x.push(v.normalMapUv),x.push(v.displacementMapUv),x.push(v.emissiveMapUv),x.push(v.metalnessMapUv),x.push(v.roughnessMapUv),x.push(v.anisotropyMapUv),x.push(v.clearcoatMapUv),x.push(v.clearcoatNormalMapUv),x.push(v.clearcoatRoughnessMapUv),x.push(v.iridescenceMapUv),x.push(v.iridescenceThicknessMapUv),x.push(v.sheenColorMapUv),x.push(v.sheenRoughnessMapUv),x.push(v.specularMapUv),x.push(v.specularColorMapUv),x.push(v.specularIntensityMapUv),x.push(v.transmissionMapUv),x.push(v.thicknessMapUv),x.push(v.combine),x.push(v.fogExp2),x.push(v.sizeAttenuation),x.push(v.morphTargetsCount),x.push(v.morphAttributeCount),x.push(v.numDirLights),x.push(v.numPointLights),x.push(v.numSpotLights),x.push(v.numSpotLightMaps),x.push(v.numHemiLights),x.push(v.numRectAreaLights),x.push(v.numDirLightShadows),x.push(v.numPointLightShadows),x.push(v.numSpotLightShadows),x.push(v.numSpotLightShadowsWithMaps),x.push(v.numLightProbes),x.push(v.shadowMapType),x.push(v.toneMapping),x.push(v.numClippingPlanes),x.push(v.numClipIntersection),x.push(v.depthPacking)}function b(x,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),v.gradientMap&&a.enable(22),x.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),x.push(a.mask)}function M(x){const v=g[x.type];let A;if(v){const L=Pn[v];A=sh.clone(L.uniforms)}else A=x.uniforms;return A}function P(x,v){let A;for(let L=0,I=f.length;L<I;L++){const N=f[L];if(N.cacheKey===v){A=N,++A.usedTimes;break}}return A===void 0&&(A=new ag(i,v,x,s),f.push(A)),A}function T(x){if(--x.usedTimes===0){const v=f.indexOf(x);f[v]=f[f.length-1],f.pop(),x.destroy()}}function S(x){c.remove(x)}function C(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:M,acquireProgram:P,releaseProgram:T,releaseShaderCache:S,programs:f,dispose:C}}function hg(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,c){i.get(o)[a]=c}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function dg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Ac(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Rc(){const i=[];let e=0;const t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(u,h,d,g,_,m){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:h,material:d,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},i[e]=p):(p.id=u.id,p.object=u,p.geometry=h,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=_,p.group=m),e++,p}function a(u,h,d,g,_,m){const p=o(u,h,d,g,_,m);d.transmission>0?n.push(p):d.transparent===!0?r.push(p):t.push(p)}function c(u,h,d,g,_,m){const p=o(u,h,d,g,_,m);d.transmission>0?n.unshift(p):d.transparent===!0?r.unshift(p):t.unshift(p)}function l(u,h){t.length>1&&t.sort(u||dg),n.length>1&&n.sort(h||Ac),r.length>1&&r.sort(h||Ac)}function f(){for(let u=e,h=i.length;u<h;u++){const d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:a,unshift:c,finish:f,sort:l}}function pg(){let i=new WeakMap;function e(n,r){const s=i.get(n);let o;return s===void 0?(o=new Rc,i.set(n,[o])):r>=s.length?(o=new Rc,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function mg(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new F,color:new lt};break;case"SpotLight":t={position:new F,direction:new F,color:new lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new lt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new lt,groundColor:new lt};break;case"RectAreaLight":t={color:new lt,position:new F,halfWidth:new F,halfHeight:new F};break}return i[e.id]=t,t}}}function gg(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let vg=0;function _g(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function xg(i){const e=new mg,t=gg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new F);const r=new F,s=new St,o=new St;function a(l){let f=0,u=0,h=0;for(let x=0;x<9;x++)n.probe[x].set(0,0,0);let d=0,g=0,_=0,m=0,p=0,w=0,b=0,M=0,P=0,T=0,S=0;l.sort(_g);for(let x=0,v=l.length;x<v;x++){const A=l[x],L=A.color,I=A.intensity,N=A.distance,k=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)f+=L.r*I,u+=L.g*I,h+=L.b*I;else if(A.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(A.sh.coefficients[G],I);S++}else if(A.isDirectionalLight){const G=e.get(A);if(G.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){const B=A.shadow,U=t.get(A);U.shadowIntensity=B.intensity,U.shadowBias=B.bias,U.shadowNormalBias=B.normalBias,U.shadowRadius=B.radius,U.shadowMapSize=B.mapSize,n.directionalShadow[d]=U,n.directionalShadowMap[d]=k,n.directionalShadowMatrix[d]=A.shadow.matrix,w++}n.directional[d]=G,d++}else if(A.isSpotLight){const G=e.get(A);G.position.setFromMatrixPosition(A.matrixWorld),G.color.copy(L).multiplyScalar(I),G.distance=N,G.coneCos=Math.cos(A.angle),G.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),G.decay=A.decay,n.spot[_]=G;const B=A.shadow;if(A.map&&(n.spotLightMap[P]=A.map,P++,B.updateMatrices(A),A.castShadow&&T++),n.spotLightMatrix[_]=B.matrix,A.castShadow){const U=t.get(A);U.shadowIntensity=B.intensity,U.shadowBias=B.bias,U.shadowNormalBias=B.normalBias,U.shadowRadius=B.radius,U.shadowMapSize=B.mapSize,n.spotShadow[_]=U,n.spotShadowMap[_]=k,M++}_++}else if(A.isRectAreaLight){const G=e.get(A);G.color.copy(L).multiplyScalar(I),G.halfWidth.set(A.width*.5,0,0),G.halfHeight.set(0,A.height*.5,0),n.rectArea[m]=G,m++}else if(A.isPointLight){const G=e.get(A);if(G.color.copy(A.color).multiplyScalar(A.intensity),G.distance=A.distance,G.decay=A.decay,A.castShadow){const B=A.shadow,U=t.get(A);U.shadowIntensity=B.intensity,U.shadowBias=B.bias,U.shadowNormalBias=B.normalBias,U.shadowRadius=B.radius,U.shadowMapSize=B.mapSize,U.shadowCameraNear=B.camera.near,U.shadowCameraFar=B.camera.far,n.pointShadow[g]=U,n.pointShadowMap[g]=k,n.pointShadowMatrix[g]=A.shadow.matrix,b++}n.point[g]=G,g++}else if(A.isHemisphereLight){const G=e.get(A);G.skyColor.copy(A.color).multiplyScalar(I),G.groundColor.copy(A.groundColor).multiplyScalar(I),n.hemi[p]=G,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ee.LTC_FLOAT_1,n.rectAreaLTC2=Ee.LTC_FLOAT_2):(n.rectAreaLTC1=Ee.LTC_HALF_1,n.rectAreaLTC2=Ee.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=u,n.ambient[2]=h;const C=n.hash;(C.directionalLength!==d||C.pointLength!==g||C.spotLength!==_||C.rectAreaLength!==m||C.hemiLength!==p||C.numDirectionalShadows!==w||C.numPointShadows!==b||C.numSpotShadows!==M||C.numSpotMaps!==P||C.numLightProbes!==S)&&(n.directional.length=d,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=M+P-T,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=S,C.directionalLength=d,C.pointLength=g,C.spotLength=_,C.rectAreaLength=m,C.hemiLength=p,C.numDirectionalShadows=w,C.numPointShadows=b,C.numSpotShadows=M,C.numSpotMaps=P,C.numLightProbes=S,n.version=vg++)}function c(l,f){let u=0,h=0,d=0,g=0,_=0;const m=f.matrixWorldInverse;for(let p=0,w=l.length;p<w;p++){const b=l[p];if(b.isDirectionalLight){const M=n.directional[u];M.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(m),u++}else if(b.isSpotLight){const M=n.spot[d];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(m),d++}else if(b.isRectAreaLight){const M=n.rectArea[g];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(m),o.identity(),s.copy(b.matrixWorld),s.premultiply(m),o.extractRotation(s),M.halfWidth.set(b.width*.5,0,0),M.halfHeight.set(0,b.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),g++}else if(b.isPointLight){const M=n.point[h];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(m),h++}else if(b.isHemisphereLight){const M=n.hemi[_];M.direction.setFromMatrixPosition(b.matrixWorld),M.direction.transformDirection(m),_++}}}return{setup:a,setupView:c,state:n}}function Cc(i){const e=new xg(i),t=[],n=[];function r(f){l.camera=f,t.length=0,n.length=0}function s(f){t.push(f)}function o(f){n.push(f)}function a(){e.setup(t)}function c(f){e.setupView(t,f)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function Mg(i){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new Cc(i),e.set(r,[a])):s>=o.length?(a=new Cc(i),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const yg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Sg=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function bg(i,e,t){let n=new tf;const r=new ye,s=new ye,o=new Ct,a=new Jh({depthPacking:du}),c=new Kh,l={},f=t.maxTextureSize,u={[pi]:sn,[sn]:pi,[rn]:rn},h=new Dt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ye},radius:{value:4}},vertexShader:yg,fragmentShader:Sg}),d=h.clone();d.defines.HORIZONTAL_PASS=1;const g=new ht;g.setAttribute("position",new Zt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Qt(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Nc;let p=this.type;this.render=function(T,S,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;const x=i.getRenderTarget(),v=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),L=i.state;L.setBlending(hi),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const I=p!==Xn&&this.type===Xn,N=p===Xn&&this.type!==Xn;for(let k=0,G=T.length;k<G;k++){const B=T[k],U=B.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",B,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;r.copy(U.mapSize);const X=U.getFrameExtents();if(r.multiply(X),s.copy(U.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(s.x=Math.floor(f/X.x),r.x=s.x*X.x,U.mapSize.x=s.x),r.y>f&&(s.y=Math.floor(f/X.y),r.y=s.y*X.y,U.mapSize.y=s.y)),U.map===null||I===!0||N===!0){const te=this.type!==Xn?{minFilter:un,magFilter:un}:{};U.map!==null&&U.map.dispose(),U.map=new Qn(r.x,r.y,te),U.map.texture.name=B.name+".shadowMap",U.camera.updateProjectionMatrix()}i.setRenderTarget(U.map),i.clear();const $=U.getViewportCount();for(let te=0;te<$;te++){const fe=U.getViewport(te);o.set(s.x*fe.x,s.y*fe.y,s.x*fe.z,s.y*fe.w),L.viewport(o),U.updateMatrices(B,te),n=U.getFrustum(),M(S,C,U.camera,B,this.type)}U.isPointLightShadow!==!0&&this.type===Xn&&w(U,C),U.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(x,v,A)};function w(T,S){const C=e.update(_);h.defines.VSM_SAMPLES!==T.blurSamples&&(h.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Qn(r.x,r.y)),h.uniforms.shadow_pass.value=T.map.texture,h.uniforms.resolution.value=T.mapSize,h.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(S,null,C,h,_,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(S,null,C,d,_,null)}function b(T,S,C,x){let v=null;const A=C.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(A!==void 0)v=A;else if(v=C.isPointLight===!0?c:a,i.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){const L=v.uuid,I=S.uuid;let N=l[L];N===void 0&&(N={},l[L]=N);let k=N[I];k===void 0&&(k=v.clone(),N[I]=k,S.addEventListener("dispose",P)),v=k}if(v.visible=S.visible,v.wireframe=S.wireframe,x===Xn?v.side=S.shadowSide!==null?S.shadowSide:S.side:v.side=S.shadowSide!==null?S.shadowSide:u[S.side],v.alphaMap=S.alphaMap,v.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,v.map=S.map,v.clipShadows=S.clipShadows,v.clippingPlanes=S.clippingPlanes,v.clipIntersection=S.clipIntersection,v.displacementMap=S.displacementMap,v.displacementScale=S.displacementScale,v.displacementBias=S.displacementBias,v.wireframeLinewidth=S.wireframeLinewidth,v.linewidth=S.linewidth,C.isPointLight===!0&&v.isMeshDistanceMaterial===!0){const L=i.properties.get(v);L.light=C}return v}function M(T,S,C,x,v){if(T.visible===!1)return;if(T.layers.test(S.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&v===Xn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,T.matrixWorld);const I=e.update(T),N=T.material;if(Array.isArray(N)){const k=I.groups;for(let G=0,B=k.length;G<B;G++){const U=k[G],X=N[U.materialIndex];if(X&&X.visible){const $=b(T,X,x,v);T.onBeforeShadow(i,T,S,C,I,$,U),i.renderBufferDirect(C,null,I,$,T,U),T.onAfterShadow(i,T,S,C,I,$,U)}}}else if(N.visible){const k=b(T,N,x,v);T.onBeforeShadow(i,T,S,C,I,k,null),i.renderBufferDirect(C,null,I,k,T,null),T.onAfterShadow(i,T,S,C,I,k,null)}}const L=T.children;for(let I=0,N=L.length;I<N;I++)M(L[I],S,C,x,v)}function P(T){T.target.removeEventListener("dispose",P);for(const C in l){const x=l[C],v=T.target.uuid;v in x&&(x[v].dispose(),delete x[v])}}}const Eg={[ra]:sa,[oa]:ca,[aa]:fa,[Er]:la,[sa]:ra,[ca]:oa,[fa]:aa,[la]:Er};function wg(i,e){function t(){let O=!1;const ve=new Ct;let xe=null;const De=new Ct(0,0,0,0);return{setMask:function(pe){xe!==pe&&!O&&(i.colorMask(pe,pe,pe,pe),xe=pe)},setLocked:function(pe){O=pe},setClear:function(pe,oe,Ne,qe,vt){vt===!0&&(pe*=qe,oe*=qe,Ne*=qe),ve.set(pe,oe,Ne,qe),De.equals(ve)===!1&&(i.clearColor(pe,oe,Ne,qe),De.copy(ve))},reset:function(){O=!1,xe=null,De.set(-1,0,0,0)}}}function n(){let O=!1,ve=!1,xe=null,De=null,pe=null;return{setReversed:function(oe){if(ve!==oe){const Ne=e.get("EXT_clip_control");oe?Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.ZERO_TO_ONE_EXT):Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.NEGATIVE_ONE_TO_ONE_EXT),ve=oe;const qe=pe;pe=null,this.setClear(qe)}},getReversed:function(){return ve},setTest:function(oe){oe?ne(i.DEPTH_TEST):Se(i.DEPTH_TEST)},setMask:function(oe){xe!==oe&&!O&&(i.depthMask(oe),xe=oe)},setFunc:function(oe){if(ve&&(oe=Eg[oe]),De!==oe){switch(oe){case ra:i.depthFunc(i.NEVER);break;case sa:i.depthFunc(i.ALWAYS);break;case oa:i.depthFunc(i.LESS);break;case Er:i.depthFunc(i.LEQUAL);break;case aa:i.depthFunc(i.EQUAL);break;case la:i.depthFunc(i.GEQUAL);break;case ca:i.depthFunc(i.GREATER);break;case fa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}De=oe}},setLocked:function(oe){O=oe},setClear:function(oe){pe!==oe&&(ve&&(oe=1-oe),i.clearDepth(oe),pe=oe)},reset:function(){O=!1,xe=null,De=null,pe=null,ve=!1}}}function r(){let O=!1,ve=null,xe=null,De=null,pe=null,oe=null,Ne=null,qe=null,vt=null;return{setTest:function(ct){O||(ct?ne(i.STENCIL_TEST):Se(i.STENCIL_TEST))},setMask:function(ct){ve!==ct&&!O&&(i.stencilMask(ct),ve=ct)},setFunc:function(ct,zn,Rn){(xe!==ct||De!==zn||pe!==Rn)&&(i.stencilFunc(ct,zn,Rn),xe=ct,De=zn,pe=Rn)},setOp:function(ct,zn,Rn){(oe!==ct||Ne!==zn||qe!==Rn)&&(i.stencilOp(ct,zn,Rn),oe=ct,Ne=zn,qe=Rn)},setLocked:function(ct){O=ct},setClear:function(ct){vt!==ct&&(i.clearStencil(ct),vt=ct)},reset:function(){O=!1,ve=null,xe=null,De=null,pe=null,oe=null,Ne=null,qe=null,vt=null}}}const s=new t,o=new n,a=new r,c=new WeakMap,l=new WeakMap;let f={},u={},h=new WeakMap,d=[],g=null,_=!1,m=null,p=null,w=null,b=null,M=null,P=null,T=null,S=new lt(0,0,0),C=0,x=!1,v=null,A=null,L=null,I=null,N=null;const k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,B=0;const U=i.getParameter(i.VERSION);U.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(U)[1]),G=B>=1):U.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),G=B>=2);let X=null,$={};const te=i.getParameter(i.SCISSOR_BOX),fe=i.getParameter(i.VIEWPORT),ce=new Ct().fromArray(te),K=new Ct().fromArray(fe);function _e(O,ve,xe,De){const pe=new Uint8Array(4),oe=i.createTexture();i.bindTexture(O,oe),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ne=0;Ne<xe;Ne++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(ve,0,i.RGBA,1,1,De,0,i.RGBA,i.UNSIGNED_BYTE,pe):i.texImage2D(ve+Ne,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,pe);return oe}const z={};z[i.TEXTURE_2D]=_e(i.TEXTURE_2D,i.TEXTURE_2D,1),z[i.TEXTURE_CUBE_MAP]=_e(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),z[i.TEXTURE_2D_ARRAY]=_e(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),z[i.TEXTURE_3D]=_e(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ne(i.DEPTH_TEST),o.setFunc(Er),Q(!1),ee(wl),ne(i.CULL_FACE),se(hi);function ne(O){f[O]!==!0&&(i.enable(O),f[O]=!0)}function Se(O){f[O]!==!1&&(i.disable(O),f[O]=!1)}function Ae(O,ve){return u[O]!==ve?(i.bindFramebuffer(O,ve),u[O]=ve,O===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ve),O===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ve),!0):!1}function be(O,ve){let xe=d,De=!1;if(O){xe=h.get(ve),xe===void 0&&(xe=[],h.set(ve,xe));const pe=O.textures;if(xe.length!==pe.length||xe[0]!==i.COLOR_ATTACHMENT0){for(let oe=0,Ne=pe.length;oe<Ne;oe++)xe[oe]=i.COLOR_ATTACHMENT0+oe;xe.length=pe.length,De=!0}}else xe[0]!==i.BACK&&(xe[0]=i.BACK,De=!0);De&&i.drawBuffers(xe)}function We(O){return g!==O?(i.useProgram(O),g=O,!0):!1}const it={[Ci]:i.FUNC_ADD,[Vf]:i.FUNC_SUBTRACT,[Hf]:i.FUNC_REVERSE_SUBTRACT};it[Gf]=i.MIN,it[Wf]=i.MAX;const D={[Kn]:i.ZERO,[Wt]:i.ONE,[Xf]:i.SRC_COLOR,[Tn]:i.SRC_ALPHA,[Kf]:i.SRC_ALPHA_SATURATE,[jf]:i.DST_COLOR,[Yf]:i.DST_ALPHA,[qf]:i.ONE_MINUS_SRC_COLOR,[ia]:i.ONE_MINUS_SRC_ALPHA,[Jf]:i.ONE_MINUS_DST_COLOR,[Zf]:i.ONE_MINUS_DST_ALPHA,[$f]:i.CONSTANT_COLOR,[Qf]:i.ONE_MINUS_CONSTANT_COLOR,[eu]:i.CONSTANT_ALPHA,[tu]:i.ONE_MINUS_CONSTANT_ALPHA};function se(O,ve,xe,De,pe,oe,Ne,qe,vt,ct){if(O===hi){_===!0&&(Se(i.BLEND),_=!1);return}if(_===!1&&(ne(i.BLEND),_=!0),O!==Jn){if(O!==m||ct!==x){if((p!==Ci||M!==Ci)&&(i.blendEquation(i.FUNC_ADD),p=Ci,M=Ci),ct)switch(O){case xr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case na:i.blendFunc(i.ONE,i.ONE);break;case Tl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Al:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case xr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case na:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Tl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Al:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}w=null,b=null,P=null,T=null,S.set(0,0,0),C=0,m=O,x=ct}return}pe=pe||ve,oe=oe||xe,Ne=Ne||De,(ve!==p||pe!==M)&&(i.blendEquationSeparate(it[ve],it[pe]),p=ve,M=pe),(xe!==w||De!==b||oe!==P||Ne!==T)&&(i.blendFuncSeparate(D[xe],D[De],D[oe],D[Ne]),w=xe,b=De,P=oe,T=Ne),(qe.equals(S)===!1||vt!==C)&&(i.blendColor(qe.r,qe.g,qe.b,vt),S.copy(qe),C=vt),m=O,x=!1}function ie(O,ve){O.side===rn?Se(i.CULL_FACE):ne(i.CULL_FACE);let xe=O.side===sn;ve&&(xe=!xe),Q(xe),O.blending===xr&&O.transparent===!1?se(hi):se(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),s.setMask(O.colorWrite);const De=O.stencilWrite;a.setTest(De),De&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),le(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?ne(i.SAMPLE_ALPHA_TO_COVERAGE):Se(i.SAMPLE_ALPHA_TO_COVERAGE)}function Q(O){v!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),v=O)}function ee(O){O!==zf?(ne(i.CULL_FACE),O!==A&&(O===wl?i.cullFace(i.BACK):O===Bf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Se(i.CULL_FACE),A=O}function he(O){O!==L&&(G&&i.lineWidth(O),L=O)}function le(O,ve,xe){O?(ne(i.POLYGON_OFFSET_FILL),(I!==ve||N!==xe)&&(i.polygonOffset(ve,xe),I=ve,N=xe)):Se(i.POLYGON_OFFSET_FILL)}function ge(O){O?ne(i.SCISSOR_TEST):Se(i.SCISSOR_TEST)}function He(O){O===void 0&&(O=i.TEXTURE0+k-1),X!==O&&(i.activeTexture(O),X=O)}function ke(O,ve,xe){xe===void 0&&(X===null?xe=i.TEXTURE0+k-1:xe=X);let De=$[xe];De===void 0&&(De={type:void 0,texture:void 0},$[xe]=De),(De.type!==O||De.texture!==ve)&&(X!==xe&&(i.activeTexture(xe),X=xe),i.bindTexture(O,ve||z[O]),De.type=O,De.texture=ve)}function R(){const O=$[X];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function y(){try{i.compressedTexImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function W(){try{i.compressedTexImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function q(){try{i.texSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ae(){try{i.texSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function J(){try{i.compressedTexSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ue(){try{i.compressedTexSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function de(){try{i.texStorage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Pe(){try{i.texStorage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Le(){try{i.texImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ue(){try{i.texImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function we(O){ce.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),ce.copy(O))}function ze(O){K.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),K.copy(O))}function Re(O,ve){let xe=l.get(ve);xe===void 0&&(xe=new WeakMap,l.set(ve,xe));let De=xe.get(O);De===void 0&&(De=i.getUniformBlockIndex(ve,O.name),xe.set(O,De))}function Me(O,ve){const De=l.get(ve).get(O);c.get(ve)!==De&&(i.uniformBlockBinding(ve,De,O.__bindingPointIndex),c.set(ve,De))}function Xe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},X=null,$={},u={},h=new WeakMap,d=[],g=null,_=!1,m=null,p=null,w=null,b=null,M=null,P=null,T=null,S=new lt(0,0,0),C=0,x=!1,v=null,A=null,L=null,I=null,N=null,ce.set(0,0,i.canvas.width,i.canvas.height),K.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ne,disable:Se,bindFramebuffer:Ae,drawBuffers:be,useProgram:We,setBlending:se,setMaterial:ie,setFlipSided:Q,setCullFace:ee,setLineWidth:he,setPolygonOffset:le,setScissorTest:ge,activeTexture:He,bindTexture:ke,unbindTexture:R,compressedTexImage2D:y,compressedTexImage3D:W,texImage2D:Le,texImage3D:ue,updateUBOMapping:Re,uniformBlockBinding:Me,texStorage2D:de,texStorage3D:Pe,texSubImage2D:q,texSubImage3D:ae,compressedTexSubImage2D:J,compressedTexSubImage3D:Ue,scissor:we,viewport:ze,reset:Xe}}function Tg(i,e,t,n,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ye,f=new WeakMap;let u;const h=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,y){return d?new OffscreenCanvas(R,y):io("canvas")}function _(R,y,W){let q=1;const ae=ke(R);if((ae.width>W||ae.height>W)&&(q=W/Math.max(ae.width,ae.height)),q<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const J=Math.floor(q*ae.width),Ue=Math.floor(q*ae.height);u===void 0&&(u=g(J,Ue));const de=y?g(J,Ue):u;return de.width=J,de.height=Ue,de.getContext("2d").drawImage(R,0,0,J,Ue),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+J+"x"+Ue+")."),de}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+")."),R;return R}function m(R){return R.generateMipmaps}function p(R){i.generateMipmap(R)}function w(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(R,y,W,q,ae=!1){if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let J=y;if(y===i.RED&&(W===i.FLOAT&&(J=i.R32F),W===i.HALF_FLOAT&&(J=i.R16F),W===i.UNSIGNED_BYTE&&(J=i.R8)),y===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(J=i.R8UI),W===i.UNSIGNED_SHORT&&(J=i.R16UI),W===i.UNSIGNED_INT&&(J=i.R32UI),W===i.BYTE&&(J=i.R8I),W===i.SHORT&&(J=i.R16I),W===i.INT&&(J=i.R32I)),y===i.RG&&(W===i.FLOAT&&(J=i.RG32F),W===i.HALF_FLOAT&&(J=i.RG16F),W===i.UNSIGNED_BYTE&&(J=i.RG8)),y===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(J=i.RG8UI),W===i.UNSIGNED_SHORT&&(J=i.RG16UI),W===i.UNSIGNED_INT&&(J=i.RG32UI),W===i.BYTE&&(J=i.RG8I),W===i.SHORT&&(J=i.RG16I),W===i.INT&&(J=i.RG32I)),y===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(J=i.RGB8UI),W===i.UNSIGNED_SHORT&&(J=i.RGB16UI),W===i.UNSIGNED_INT&&(J=i.RGB32UI),W===i.BYTE&&(J=i.RGB8I),W===i.SHORT&&(J=i.RGB16I),W===i.INT&&(J=i.RGB32I)),y===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),W===i.UNSIGNED_INT&&(J=i.RGBA32UI),W===i.BYTE&&(J=i.RGBA8I),W===i.SHORT&&(J=i.RGBA16I),W===i.INT&&(J=i.RGBA32I)),y===i.RGB&&(W===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),y===i.RGBA){const Ue=ae?to:ot.getTransfer(q);W===i.FLOAT&&(J=i.RGBA32F),W===i.HALF_FLOAT&&(J=i.RGBA16F),W===i.UNSIGNED_BYTE&&(J=Ue===pt?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function M(R,y){let W;return R?y===null||y===Bi||y===Qr?W=i.DEPTH24_STENCIL8:y===Un?W=i.DEPTH32F_STENCIL8:y===$r&&(W=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Bi||y===Qr?W=i.DEPTH_COMPONENT24:y===Un?W=i.DEPTH_COMPONENT32F:y===$r&&(W=i.DEPTH_COMPONENT16),W}function P(R,y){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==un&&R.minFilter!==Dn?Math.log2(Math.max(y.width,y.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?y.mipmaps.length:1}function T(R){const y=R.target;y.removeEventListener("dispose",T),C(y),y.isVideoTexture&&f.delete(y)}function S(R){const y=R.target;y.removeEventListener("dispose",S),v(y)}function C(R){const y=n.get(R);if(y.__webglInit===void 0)return;const W=R.source,q=h.get(W);if(q){const ae=q[y.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&x(R),Object.keys(q).length===0&&h.delete(W)}n.remove(R)}function x(R){const y=n.get(R);i.deleteTexture(y.__webglTexture);const W=R.source,q=h.get(W);delete q[y.__cacheKey],o.memory.textures--}function v(R){const y=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(y.__webglFramebuffer[q]))for(let ae=0;ae<y.__webglFramebuffer[q].length;ae++)i.deleteFramebuffer(y.__webglFramebuffer[q][ae]);else i.deleteFramebuffer(y.__webglFramebuffer[q]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[q])}else{if(Array.isArray(y.__webglFramebuffer))for(let q=0;q<y.__webglFramebuffer.length;q++)i.deleteFramebuffer(y.__webglFramebuffer[q]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let q=0;q<y.__webglColorRenderbuffer.length;q++)y.__webglColorRenderbuffer[q]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[q]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const W=R.textures;for(let q=0,ae=W.length;q<ae;q++){const J=n.get(W[q]);J.__webglTexture&&(i.deleteTexture(J.__webglTexture),o.memory.textures--),n.remove(W[q])}n.remove(R)}let A=0;function L(){A=0}function I(){const R=A;return R>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+r.maxTextures),A+=1,R}function N(R){const y=[];return y.push(R.wrapS),y.push(R.wrapT),y.push(R.wrapR||0),y.push(R.magFilter),y.push(R.minFilter),y.push(R.anisotropy),y.push(R.internalFormat),y.push(R.format),y.push(R.type),y.push(R.generateMipmaps),y.push(R.premultiplyAlpha),y.push(R.flipY),y.push(R.unpackAlignment),y.push(R.colorSpace),y.join()}function k(R,y){const W=n.get(R);if(R.isVideoTexture&&ge(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&W.__version!==R.version){const q=R.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{z(W,R,y);return}}else R.isExternalTexture&&(W.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+y)}function G(R,y){const W=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){z(W,R,y);return}t.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+y)}function B(R,y){const W=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){z(W,R,y);return}t.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+y)}function U(R,y){const W=n.get(R);if(R.version>0&&W.__version!==R.version){ne(W,R,y);return}t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+y)}const X={[eo]:i.REPEAT,[Li]:i.CLAMP_TO_EDGE,[da]:i.MIRRORED_REPEAT},$={[un]:i.NEAREST,[uu]:i.NEAREST_MIPMAP_NEAREST,[xs]:i.NEAREST_MIPMAP_LINEAR,[Dn]:i.LINEAR,[Mo]:i.LINEAR_MIPMAP_NEAREST,[fi]:i.LINEAR_MIPMAP_LINEAR},te={[gu]:i.NEVER,[Su]:i.ALWAYS,[vu]:i.LESS,[Xc]:i.LEQUAL,[_u]:i.EQUAL,[yu]:i.GEQUAL,[xu]:i.GREATER,[Mu]:i.NOTEQUAL};function fe(R,y){if(y.type===Un&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===Dn||y.magFilter===Mo||y.magFilter===xs||y.magFilter===fi||y.minFilter===Dn||y.minFilter===Mo||y.minFilter===xs||y.minFilter===fi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,X[y.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,X[y.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,X[y.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,$[y.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,$[y.minFilter]),y.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,te[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===un||y.minFilter!==xs&&y.minFilter!==fi||y.type===Un&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){const W=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,r.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function ce(R,y){let W=!1;R.__webglInit===void 0&&(R.__webglInit=!0,y.addEventListener("dispose",T));const q=y.source;let ae=h.get(q);ae===void 0&&(ae={},h.set(q,ae));const J=N(y);if(J!==R.__cacheKey){ae[J]===void 0&&(ae[J]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,W=!0),ae[J].usedTimes++;const Ue=ae[R.__cacheKey];Ue!==void 0&&(ae[R.__cacheKey].usedTimes--,Ue.usedTimes===0&&x(y)),R.__cacheKey=J,R.__webglTexture=ae[J].texture}return W}function K(R,y,W){return Math.floor(Math.floor(R/W)/y)}function _e(R,y,W,q){const J=R.updateRanges;if(J.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,W,q,y.data);else{J.sort((ue,we)=>ue.start-we.start);let Ue=0;for(let ue=1;ue<J.length;ue++){const we=J[Ue],ze=J[ue],Re=we.start+we.count,Me=K(ze.start,y.width,4),Xe=K(we.start,y.width,4);ze.start<=Re+1&&Me===Xe&&K(ze.start+ze.count-1,y.width,4)===Me?we.count=Math.max(we.count,ze.start+ze.count-we.start):(++Ue,J[Ue]=ze)}J.length=Ue+1;const de=i.getParameter(i.UNPACK_ROW_LENGTH),Pe=i.getParameter(i.UNPACK_SKIP_PIXELS),Le=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let ue=0,we=J.length;ue<we;ue++){const ze=J[ue],Re=Math.floor(ze.start/4),Me=Math.ceil(ze.count/4),Xe=Re%y.width,O=Math.floor(Re/y.width),ve=Me,xe=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Xe),i.pixelStorei(i.UNPACK_SKIP_ROWS,O),t.texSubImage2D(i.TEXTURE_2D,0,Xe,O,ve,xe,W,q,y.data)}R.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,de),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Pe),i.pixelStorei(i.UNPACK_SKIP_ROWS,Le)}}function z(R,y,W){let q=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(q=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(q=i.TEXTURE_3D);const ae=ce(R,y),J=y.source;t.bindTexture(q,R.__webglTexture,i.TEXTURE0+W);const Ue=n.get(J);if(J.version!==Ue.__version||ae===!0){t.activeTexture(i.TEXTURE0+W);const de=ot.getPrimaries(ot.workingColorSpace),Pe=y.colorSpace===ci?null:ot.getPrimaries(y.colorSpace),Le=y.colorSpace===ci||de===Pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le);let ue=_(y.image,!1,r.maxTextureSize);ue=He(y,ue);const we=s.convert(y.format,y.colorSpace),ze=s.convert(y.type);let Re=b(y.internalFormat,we,ze,y.colorSpace,y.isVideoTexture);fe(q,y);let Me;const Xe=y.mipmaps,O=y.isVideoTexture!==!0,ve=Ue.__version===void 0||ae===!0,xe=J.dataReady,De=P(y,ue);if(y.isDepthTexture)Re=M(y.format===ts,y.type),ve&&(O?t.texStorage2D(i.TEXTURE_2D,1,Re,ue.width,ue.height):t.texImage2D(i.TEXTURE_2D,0,Re,ue.width,ue.height,0,we,ze,null));else if(y.isDataTexture)if(Xe.length>0){O&&ve&&t.texStorage2D(i.TEXTURE_2D,De,Re,Xe[0].width,Xe[0].height);for(let pe=0,oe=Xe.length;pe<oe;pe++)Me=Xe[pe],O?xe&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,Me.width,Me.height,we,ze,Me.data):t.texImage2D(i.TEXTURE_2D,pe,Re,Me.width,Me.height,0,we,ze,Me.data);y.generateMipmaps=!1}else O?(ve&&t.texStorage2D(i.TEXTURE_2D,De,Re,ue.width,ue.height),xe&&_e(y,ue,we,ze)):t.texImage2D(i.TEXTURE_2D,0,Re,ue.width,ue.height,0,we,ze,ue.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){O&&ve&&t.texStorage3D(i.TEXTURE_2D_ARRAY,De,Re,Xe[0].width,Xe[0].height,ue.depth);for(let pe=0,oe=Xe.length;pe<oe;pe++)if(Me=Xe[pe],y.format!==wn)if(we!==null)if(O){if(xe)if(y.layerUpdates.size>0){const Ne=sc(Me.width,Me.height,y.format,y.type);for(const qe of y.layerUpdates){const vt=Me.data.subarray(qe*Ne/Me.data.BYTES_PER_ELEMENT,(qe+1)*Ne/Me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,qe,Me.width,Me.height,1,we,vt)}y.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,0,Me.width,Me.height,ue.depth,we,Me.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,pe,Re,Me.width,Me.height,ue.depth,0,Me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else O?xe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,0,Me.width,Me.height,ue.depth,we,ze,Me.data):t.texImage3D(i.TEXTURE_2D_ARRAY,pe,Re,Me.width,Me.height,ue.depth,0,we,ze,Me.data)}else{O&&ve&&t.texStorage2D(i.TEXTURE_2D,De,Re,Xe[0].width,Xe[0].height);for(let pe=0,oe=Xe.length;pe<oe;pe++)Me=Xe[pe],y.format!==wn?we!==null?O?xe&&t.compressedTexSubImage2D(i.TEXTURE_2D,pe,0,0,Me.width,Me.height,we,Me.data):t.compressedTexImage2D(i.TEXTURE_2D,pe,Re,Me.width,Me.height,0,Me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):O?xe&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,Me.width,Me.height,we,ze,Me.data):t.texImage2D(i.TEXTURE_2D,pe,Re,Me.width,Me.height,0,we,ze,Me.data)}else if(y.isDataArrayTexture)if(O){if(ve&&t.texStorage3D(i.TEXTURE_2D_ARRAY,De,Re,ue.width,ue.height,ue.depth),xe)if(y.layerUpdates.size>0){const pe=sc(ue.width,ue.height,y.format,y.type);for(const oe of y.layerUpdates){const Ne=ue.data.subarray(oe*pe/ue.data.BYTES_PER_ELEMENT,(oe+1)*pe/ue.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,oe,ue.width,ue.height,1,we,ze,Ne)}y.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ue.width,ue.height,ue.depth,we,ze,ue.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Re,ue.width,ue.height,ue.depth,0,we,ze,ue.data);else if(y.isData3DTexture)O?(ve&&t.texStorage3D(i.TEXTURE_3D,De,Re,ue.width,ue.height,ue.depth),xe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ue.width,ue.height,ue.depth,we,ze,ue.data)):t.texImage3D(i.TEXTURE_3D,0,Re,ue.width,ue.height,ue.depth,0,we,ze,ue.data);else if(y.isFramebufferTexture){if(ve)if(O)t.texStorage2D(i.TEXTURE_2D,De,Re,ue.width,ue.height);else{let pe=ue.width,oe=ue.height;for(let Ne=0;Ne<De;Ne++)t.texImage2D(i.TEXTURE_2D,Ne,Re,pe,oe,0,we,ze,null),pe>>=1,oe>>=1}}else if(Xe.length>0){if(O&&ve){const pe=ke(Xe[0]);t.texStorage2D(i.TEXTURE_2D,De,Re,pe.width,pe.height)}for(let pe=0,oe=Xe.length;pe<oe;pe++)Me=Xe[pe],O?xe&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,we,ze,Me):t.texImage2D(i.TEXTURE_2D,pe,Re,we,ze,Me);y.generateMipmaps=!1}else if(O){if(ve){const pe=ke(ue);t.texStorage2D(i.TEXTURE_2D,De,Re,pe.width,pe.height)}xe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,we,ze,ue)}else t.texImage2D(i.TEXTURE_2D,0,Re,we,ze,ue);m(y)&&p(q),Ue.__version=J.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function ne(R,y,W){if(y.image.length!==6)return;const q=ce(R,y),ae=y.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+W);const J=n.get(ae);if(ae.version!==J.__version||q===!0){t.activeTexture(i.TEXTURE0+W);const Ue=ot.getPrimaries(ot.workingColorSpace),de=y.colorSpace===ci?null:ot.getPrimaries(y.colorSpace),Pe=y.colorSpace===ci||Ue===de?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe);const Le=y.isCompressedTexture||y.image[0].isCompressedTexture,ue=y.image[0]&&y.image[0].isDataTexture,we=[];for(let oe=0;oe<6;oe++)!Le&&!ue?we[oe]=_(y.image[oe],!0,r.maxCubemapSize):we[oe]=ue?y.image[oe].image:y.image[oe],we[oe]=He(y,we[oe]);const ze=we[0],Re=s.convert(y.format,y.colorSpace),Me=s.convert(y.type),Xe=b(y.internalFormat,Re,Me,y.colorSpace),O=y.isVideoTexture!==!0,ve=J.__version===void 0||q===!0,xe=ae.dataReady;let De=P(y,ze);fe(i.TEXTURE_CUBE_MAP,y);let pe;if(Le){O&&ve&&t.texStorage2D(i.TEXTURE_CUBE_MAP,De,Xe,ze.width,ze.height);for(let oe=0;oe<6;oe++){pe=we[oe].mipmaps;for(let Ne=0;Ne<pe.length;Ne++){const qe=pe[Ne];y.format!==wn?Re!==null?O?xe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ne,0,0,qe.width,qe.height,Re,qe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ne,Xe,qe.width,qe.height,0,qe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ne,0,0,qe.width,qe.height,Re,Me,qe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ne,Xe,qe.width,qe.height,0,Re,Me,qe.data)}}}else{if(pe=y.mipmaps,O&&ve){pe.length>0&&De++;const oe=ke(we[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,De,Xe,oe.width,oe.height)}for(let oe=0;oe<6;oe++)if(ue){O?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,we[oe].width,we[oe].height,Re,Me,we[oe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,Xe,we[oe].width,we[oe].height,0,Re,Me,we[oe].data);for(let Ne=0;Ne<pe.length;Ne++){const vt=pe[Ne].image[oe].image;O?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ne+1,0,0,vt.width,vt.height,Re,Me,vt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ne+1,Xe,vt.width,vt.height,0,Re,Me,vt.data)}}else{O?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,Re,Me,we[oe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,Xe,Re,Me,we[oe]);for(let Ne=0;Ne<pe.length;Ne++){const qe=pe[Ne];O?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ne+1,0,0,Re,Me,qe.image[oe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ne+1,Xe,Re,Me,qe.image[oe])}}}m(y)&&p(i.TEXTURE_CUBE_MAP),J.__version=ae.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function Se(R,y,W,q,ae,J){const Ue=s.convert(W.format,W.colorSpace),de=s.convert(W.type),Pe=b(W.internalFormat,Ue,de,W.colorSpace),Le=n.get(y),ue=n.get(W);if(ue.__renderTarget=y,!Le.__hasExternalTextures){const we=Math.max(1,y.width>>J),ze=Math.max(1,y.height>>J);ae===i.TEXTURE_3D||ae===i.TEXTURE_2D_ARRAY?t.texImage3D(ae,J,Pe,we,ze,y.depth,0,Ue,de,null):t.texImage2D(ae,J,Pe,we,ze,0,Ue,de,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),le(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,q,ae,ue.__webglTexture,0,he(y)):(ae===i.TEXTURE_2D||ae>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,q,ae,ue.__webglTexture,J),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ae(R,y,W){if(i.bindRenderbuffer(i.RENDERBUFFER,R),y.depthBuffer){const q=y.depthTexture,ae=q&&q.isDepthTexture?q.type:null,J=M(y.stencilBuffer,ae),Ue=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=he(y);le(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,de,J,y.width,y.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,de,J,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,J,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ue,i.RENDERBUFFER,R)}else{const q=y.textures;for(let ae=0;ae<q.length;ae++){const J=q[ae],Ue=s.convert(J.format,J.colorSpace),de=s.convert(J.type),Pe=b(J.internalFormat,Ue,de,J.colorSpace),Le=he(y);W&&le(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Le,Pe,y.width,y.height):le(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Le,Pe,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,Pe,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function be(R,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const q=n.get(y.depthTexture);q.__renderTarget=y,(!q.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),k(y.depthTexture,0);const ae=q.__webglTexture,J=he(y);if(y.depthTexture.format===es)le(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ae,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ae,0);else if(y.depthTexture.format===ts)le(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ae,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ae,0);else throw new Error("Unknown depthTexture format")}function We(R){const y=n.get(R),W=R.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==R.depthTexture){const q=R.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),q){const ae=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,q.removeEventListener("dispose",ae)};q.addEventListener("dispose",ae),y.__depthDisposeCallback=ae}y.__boundDepthTexture=q}if(R.depthTexture&&!y.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");const q=R.texture.mipmaps;q&&q.length>0?be(y.__webglFramebuffer[0],R):be(y.__webglFramebuffer,R)}else if(W){y.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[q]),y.__webglDepthbuffer[q]===void 0)y.__webglDepthbuffer[q]=i.createRenderbuffer(),Ae(y.__webglDepthbuffer[q],R,!1);else{const ae=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=y.__webglDepthbuffer[q];i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,J)}}else{const q=R.texture.mipmaps;if(q&&q.length>0?t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),Ae(y.__webglDepthbuffer,R,!1);else{const ae=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,J)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function it(R,y,W){const q=n.get(R);y!==void 0&&Se(q.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&We(R)}function D(R){const y=R.texture,W=n.get(R),q=n.get(y);R.addEventListener("dispose",S);const ae=R.textures,J=R.isWebGLCubeRenderTarget===!0,Ue=ae.length>1;if(Ue||(q.__webglTexture===void 0&&(q.__webglTexture=i.createTexture()),q.__version=y.version,o.memory.textures++),J){W.__webglFramebuffer=[];for(let de=0;de<6;de++)if(y.mipmaps&&y.mipmaps.length>0){W.__webglFramebuffer[de]=[];for(let Pe=0;Pe<y.mipmaps.length;Pe++)W.__webglFramebuffer[de][Pe]=i.createFramebuffer()}else W.__webglFramebuffer[de]=i.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){W.__webglFramebuffer=[];for(let de=0;de<y.mipmaps.length;de++)W.__webglFramebuffer[de]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(Ue)for(let de=0,Pe=ae.length;de<Pe;de++){const Le=n.get(ae[de]);Le.__webglTexture===void 0&&(Le.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&le(R)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let de=0;de<ae.length;de++){const Pe=ae[de];W.__webglColorRenderbuffer[de]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[de]);const Le=s.convert(Pe.format,Pe.colorSpace),ue=s.convert(Pe.type),we=b(Pe.internalFormat,Le,ue,Pe.colorSpace,R.isXRRenderTarget===!0),ze=he(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,ze,we,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.RENDERBUFFER,W.__webglColorRenderbuffer[de])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),Ae(W.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(J){t.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture),fe(i.TEXTURE_CUBE_MAP,y);for(let de=0;de<6;de++)if(y.mipmaps&&y.mipmaps.length>0)for(let Pe=0;Pe<y.mipmaps.length;Pe++)Se(W.__webglFramebuffer[de][Pe],R,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Pe);else Se(W.__webglFramebuffer[de],R,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);m(y)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ue){for(let de=0,Pe=ae.length;de<Pe;de++){const Le=ae[de],ue=n.get(Le);let we=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(we=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(we,ue.__webglTexture),fe(we,Le),Se(W.__webglFramebuffer,R,Le,i.COLOR_ATTACHMENT0+de,we,0),m(Le)&&p(we)}t.unbindTexture()}else{let de=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(de=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(de,q.__webglTexture),fe(de,y),y.mipmaps&&y.mipmaps.length>0)for(let Pe=0;Pe<y.mipmaps.length;Pe++)Se(W.__webglFramebuffer[Pe],R,y,i.COLOR_ATTACHMENT0,de,Pe);else Se(W.__webglFramebuffer,R,y,i.COLOR_ATTACHMENT0,de,0);m(y)&&p(de),t.unbindTexture()}R.depthBuffer&&We(R)}function se(R){const y=R.textures;for(let W=0,q=y.length;W<q;W++){const ae=y[W];if(m(ae)){const J=w(R),Ue=n.get(ae).__webglTexture;t.bindTexture(J,Ue),p(J),t.unbindTexture()}}}const ie=[],Q=[];function ee(R){if(R.samples>0){if(le(R)===!1){const y=R.textures,W=R.width,q=R.height;let ae=i.COLOR_BUFFER_BIT;const J=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ue=n.get(R),de=y.length>1;if(de)for(let Le=0;Le<y.length;Le++)t.bindFramebuffer(i.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer);const Pe=R.texture.mipmaps;Pe&&Pe.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let Le=0;Le<y.length;Le++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ae|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ae|=i.STENCIL_BUFFER_BIT)),de){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ue.__webglColorRenderbuffer[Le]);const ue=n.get(y[Le]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ue,0)}i.blitFramebuffer(0,0,W,q,0,0,W,q,ae,i.NEAREST),c===!0&&(ie.length=0,Q.length=0,ie.push(i.COLOR_ATTACHMENT0+Le),R.depthBuffer&&R.resolveDepthBuffer===!1&&(ie.push(J),Q.push(J),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Q)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ie))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),de)for(let Le=0;Le<y.length;Le++){t.bindFramebuffer(i.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.RENDERBUFFER,Ue.__webglColorRenderbuffer[Le]);const ue=n.get(y[Le]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.TEXTURE_2D,ue,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&c){const y=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function he(R){return Math.min(r.maxSamples,R.samples)}function le(R){const y=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function ge(R){const y=o.render.frame;f.get(R)!==y&&(f.set(R,y),R.update())}function He(R,y){const W=R.colorSpace,q=R.format,ae=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||W!==Ar&&W!==ci&&(ot.getTransfer(W)===pt?(q!==wn||ae!==$n)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),y}function ke(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=I,this.resetTextureUnits=L,this.setTexture2D=k,this.setTexture2DArray=G,this.setTexture3D=B,this.setTextureCube=U,this.rebindTextures=it,this.setupRenderTarget=D,this.updateRenderTargetMipmap=se,this.updateMultisampleRenderTarget=ee,this.setupDepthRenderbuffer=We,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=le}function Ag(i,e){function t(n,r=ci){let s;const o=ot.getTransfer(r);if(n===$n)return i.UNSIGNED_BYTE;if(n===il)return i.UNSIGNED_SHORT_4_4_4_4;if(n===rl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===kc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Vc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===zc)return i.BYTE;if(n===Bc)return i.SHORT;if(n===$r)return i.UNSIGNED_SHORT;if(n===nl)return i.INT;if(n===Bi)return i.UNSIGNED_INT;if(n===Un)return i.FLOAT;if(n===hs)return i.HALF_FLOAT;if(n===Hc)return i.ALPHA;if(n===Gc)return i.RGB;if(n===wn)return i.RGBA;if(n===es)return i.DEPTH_COMPONENT;if(n===ts)return i.DEPTH_STENCIL;if(n===sl)return i.RED;if(n===ol)return i.RED_INTEGER;if(n===Wc)return i.RG;if(n===al)return i.RG_INTEGER;if(n===ll)return i.RGBA_INTEGER;if(n===Ys||n===Zs||n===js||n===Js)if(o===pt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Ys)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Zs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===js)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Js)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Ys)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Zs)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===js)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Js)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===pa||n===ma||n===ga||n===va)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===pa)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ma)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ga)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===va)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===_a||n===xa||n===Ma)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===_a||n===xa)return o===pt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Ma)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ya||n===Sa||n===ba||n===Ea||n===wa||n===Ta||n===Aa||n===Ra||n===Ca||n===Pa||n===La||n===Da||n===Ua||n===Ia)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===ya)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Sa)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ba)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ea)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===wa)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ta)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Aa)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ra)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ca)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Pa)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===La)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Da)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ua)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ia)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Na||n===Fa||n===Oa)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Na)return o===pt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Fa)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Oa)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===za||n===Ba||n===ka||n===Va)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===za)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Ba)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ka)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Va)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Qr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const Rg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Cg=`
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

}`;class Pg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new sf(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Dt({vertexShader:Rg,fragmentShader:Cg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Qt(new Hi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Lg extends Lr{constructor(e,t){super();const n=this;let r=null,s=1,o=null,a="local-floor",c=1,l=null,f=null,u=null,h=null,d=null,g=null;const _=typeof XRWebGLBinding<"u",m=new Pg,p={},w=t.getContextAttributes();let b=null,M=null;const P=[],T=[],S=new ye;let C=null;const x=new vn;x.viewport=new Ct;const v=new vn;v.viewport=new Ct;const A=[x,v],L=new $h;let I=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let ne=P[z];return ne===void 0&&(ne=new Vo,P[z]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(z){let ne=P[z];return ne===void 0&&(ne=new Vo,P[z]=ne),ne.getGripSpace()},this.getHand=function(z){let ne=P[z];return ne===void 0&&(ne=new Vo,P[z]=ne),ne.getHandSpace()};function k(z){const ne=T.indexOf(z.inputSource);if(ne===-1)return;const Se=P[ne];Se!==void 0&&(Se.update(z.inputSource,z.frame,l||o),Se.dispatchEvent({type:z.type,data:z.inputSource}))}function G(){r.removeEventListener("select",k),r.removeEventListener("selectstart",k),r.removeEventListener("selectend",k),r.removeEventListener("squeeze",k),r.removeEventListener("squeezestart",k),r.removeEventListener("squeezeend",k),r.removeEventListener("end",G),r.removeEventListener("inputsourceschange",B);for(let z=0;z<P.length;z++){const ne=T[z];ne!==null&&(T[z]=null,P[z].disconnect(ne))}I=null,N=null,m.reset();for(const z in p)delete p[z];e.setRenderTarget(b),d=null,h=null,u=null,r=null,M=null,_e.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){s=z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){a=z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(z){l=z},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(z){if(r=z,r!==null){if(b=e.getRenderTarget(),r.addEventListener("select",k),r.addEventListener("selectstart",k),r.addEventListener("selectend",k),r.addEventListener("squeeze",k),r.addEventListener("squeezestart",k),r.addEventListener("squeezeend",k),r.addEventListener("end",G),r.addEventListener("inputsourceschange",B),w.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Se=null,Ae=null,be=null;w.depth&&(be=w.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Se=w.stencil?ts:es,Ae=w.stencil?Qr:Bi);const We={colorFormat:t.RGBA8,depthFormat:be,scaleFactor:s};u=this.getBinding(),h=u.createProjectionLayer(We),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),M=new Qn(h.textureWidth,h.textureHeight,{format:wn,type:$n,depthTexture:new rf(h.textureWidth,h.textureHeight,Ae,void 0,void 0,void 0,void 0,void 0,void 0,Se),stencilBuffer:w.stencil,colorSpace:e.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{const Se={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,Se),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new Qn(d.framebufferWidth,d.framebufferHeight,{format:wn,type:$n,colorSpace:e.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),_e.setContext(r),_e.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function B(z){for(let ne=0;ne<z.removed.length;ne++){const Se=z.removed[ne],Ae=T.indexOf(Se);Ae>=0&&(T[Ae]=null,P[Ae].disconnect(Se))}for(let ne=0;ne<z.added.length;ne++){const Se=z.added[ne];let Ae=T.indexOf(Se);if(Ae===-1){for(let We=0;We<P.length;We++)if(We>=T.length){T.push(Se),Ae=We;break}else if(T[We]===null){T[We]=Se,Ae=We;break}if(Ae===-1)break}const be=P[Ae];be&&be.connect(Se)}}const U=new F,X=new F;function $(z,ne,Se){U.setFromMatrixPosition(ne.matrixWorld),X.setFromMatrixPosition(Se.matrixWorld);const Ae=U.distanceTo(X),be=ne.projectionMatrix.elements,We=Se.projectionMatrix.elements,it=be[14]/(be[10]-1),D=be[14]/(be[10]+1),se=(be[9]+1)/be[5],ie=(be[9]-1)/be[5],Q=(be[8]-1)/be[0],ee=(We[8]+1)/We[0],he=it*Q,le=it*ee,ge=Ae/(-Q+ee),He=ge*-Q;if(ne.matrixWorld.decompose(z.position,z.quaternion,z.scale),z.translateX(He),z.translateZ(ge),z.matrixWorld.compose(z.position,z.quaternion,z.scale),z.matrixWorldInverse.copy(z.matrixWorld).invert(),be[10]===-1)z.projectionMatrix.copy(ne.projectionMatrix),z.projectionMatrixInverse.copy(ne.projectionMatrixInverse);else{const ke=it+ge,R=D+ge,y=he-He,W=le+(Ae-He),q=se*D/R*ke,ae=ie*D/R*ke;z.projectionMatrix.makePerspective(y,W,q,ae,ke,R),z.projectionMatrixInverse.copy(z.projectionMatrix).invert()}}function te(z,ne){ne===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(ne.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(r===null)return;let ne=z.near,Se=z.far;m.texture!==null&&(m.depthNear>0&&(ne=m.depthNear),m.depthFar>0&&(Se=m.depthFar)),L.near=v.near=x.near=ne,L.far=v.far=x.far=Se,(I!==L.near||N!==L.far)&&(r.updateRenderState({depthNear:L.near,depthFar:L.far}),I=L.near,N=L.far),L.layers.mask=z.layers.mask|6,x.layers.mask=L.layers.mask&3,v.layers.mask=L.layers.mask&5;const Ae=z.parent,be=L.cameras;te(L,Ae);for(let We=0;We<be.length;We++)te(be[We],Ae);be.length===2?$(L,x,v):L.projectionMatrix.copy(x.projectionMatrix),fe(z,L,Ae)};function fe(z,ne,Se){Se===null?z.matrix.copy(ne.matrixWorld):(z.matrix.copy(Se.matrixWorld),z.matrix.invert(),z.matrix.multiply(ne.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(ne.projectionMatrix),z.projectionMatrixInverse.copy(ne.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=ns*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(h===null&&d===null))return c},this.setFoveation=function(z){c=z,h!==null&&(h.fixedFoveation=z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(z){return p[z]};let ce=null;function K(z,ne){if(f=ne.getViewerPose(l||o),g=ne,f!==null){const Se=f.views;d!==null&&(e.setRenderTargetFramebuffer(M,d.framebuffer),e.setRenderTarget(M));let Ae=!1;Se.length!==L.cameras.length&&(L.cameras.length=0,Ae=!0);for(let D=0;D<Se.length;D++){const se=Se[D];let ie=null;if(d!==null)ie=d.getViewport(se);else{const ee=u.getViewSubImage(h,se);ie=ee.viewport,D===0&&(e.setRenderTargetTextures(M,ee.colorTexture,ee.depthStencilTexture),e.setRenderTarget(M))}let Q=A[D];Q===void 0&&(Q=new vn,Q.layers.enable(D),Q.viewport=new Ct,A[D]=Q),Q.matrix.fromArray(se.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(se.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(ie.x,ie.y,ie.width,ie.height),D===0&&(L.matrix.copy(Q.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Ae===!0&&L.cameras.push(Q)}const be=r.enabledFeatures;if(be&&be.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&_){u=n.getBinding();const D=u.getDepthInformation(Se[0]);D&&D.isValid&&D.texture&&m.init(D,r.renderState)}if(be&&be.includes("camera-access")&&_){e.state.unbindTexture(),u=n.getBinding();for(let D=0;D<Se.length;D++){const se=Se[D].camera;if(se){let ie=p[se];ie||(ie=new sf,p[se]=ie);const Q=u.getCameraImage(se);ie.sourceTexture=Q}}}}for(let Se=0;Se<P.length;Se++){const Ae=T[Se],be=P[Se];Ae!==null&&be!==void 0&&be.update(Ae,ne,l||o)}ce&&ce(z,ne),ne.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ne}),g=null}const _e=new vf;_e.setAnimationLoop(K),this.setAnimationLoop=function(z){ce=z},this.dispose=function(){}}}const Ti=new ei,Dg=new St;function Ug(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,$c(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,w,b,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),u(m,p)):p.isMeshPhongMaterial?(s(m,p),f(m,p)):p.isMeshStandardMaterial?(s(m,p),h(m,p),p.isMeshPhysicalMaterial&&d(m,p,M)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),_(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,w,b):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===sn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===sn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const w=e.get(p),b=w.envMap,M=w.envMapRotation;b&&(m.envMap.value=b,Ti.copy(M),Ti.x*=-1,Ti.y*=-1,Ti.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Ti.y*=-1,Ti.z*=-1),m.envMapRotation.value.setFromMatrix4(Dg.makeRotationFromEuler(Ti)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,w,b){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*w,m.scale.value=b*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function f(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function h(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,w){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===sn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const w=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function Ig(i,e,t,n){let r={},s={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(w,b){const M=b.program;n.uniformBlockBinding(w,M)}function l(w,b){let M=r[w.id];M===void 0&&(g(w),M=f(w),r[w.id]=M,w.addEventListener("dispose",m));const P=b.program;n.updateUBOMapping(w,P);const T=e.render.frame;s[w.id]!==T&&(h(w),s[w.id]=T)}function f(w){const b=u();w.__bindingPointIndex=b;const M=i.createBuffer(),P=w.__size,T=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,P,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,M),M}function u(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(w){const b=r[w.id],M=w.uniforms,P=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let T=0,S=M.length;T<S;T++){const C=Array.isArray(M[T])?M[T]:[M[T]];for(let x=0,v=C.length;x<v;x++){const A=C[x];if(d(A,T,x,P)===!0){const L=A.__offset,I=Array.isArray(A.value)?A.value:[A.value];let N=0;for(let k=0;k<I.length;k++){const G=I[k],B=_(G);typeof G=="number"||typeof G=="boolean"?(A.__data[0]=G,i.bufferSubData(i.UNIFORM_BUFFER,L+N,A.__data)):G.isMatrix3?(A.__data[0]=G.elements[0],A.__data[1]=G.elements[1],A.__data[2]=G.elements[2],A.__data[3]=0,A.__data[4]=G.elements[3],A.__data[5]=G.elements[4],A.__data[6]=G.elements[5],A.__data[7]=0,A.__data[8]=G.elements[6],A.__data[9]=G.elements[7],A.__data[10]=G.elements[8],A.__data[11]=0):(G.toArray(A.__data,N),N+=B.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,L,A.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(w,b,M,P){const T=w.value,S=b+"_"+M;if(P[S]===void 0)return typeof T=="number"||typeof T=="boolean"?P[S]=T:P[S]=T.clone(),!0;{const C=P[S];if(typeof T=="number"||typeof T=="boolean"){if(C!==T)return P[S]=T,!0}else if(C.equals(T)===!1)return C.copy(T),!0}return!1}function g(w){const b=w.uniforms;let M=0;const P=16;for(let S=0,C=b.length;S<C;S++){const x=Array.isArray(b[S])?b[S]:[b[S]];for(let v=0,A=x.length;v<A;v++){const L=x[v],I=Array.isArray(L.value)?L.value:[L.value];for(let N=0,k=I.length;N<k;N++){const G=I[N],B=_(G),U=M%P,X=U%B.boundary,$=U+X;M+=X,$!==0&&P-$<B.storage&&(M+=P-$),L.__data=new Float32Array(B.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=M,M+=B.storage}}}const T=M%P;return T>0&&(M+=P-T),w.__size=M,w.__cache={},this}function _(w){const b={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(b.boundary=4,b.storage=4):w.isVector2?(b.boundary=8,b.storage=8):w.isVector3||w.isColor?(b.boundary=16,b.storage=12):w.isVector4?(b.boundary=16,b.storage=16):w.isMatrix3?(b.boundary=48,b.storage=48):w.isMatrix4?(b.boundary=64,b.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),b}function m(w){const b=w.target;b.removeEventListener("dispose",m);const M=o.indexOf(b.__bindingPointIndex);o.splice(M,1),i.deleteBuffer(r[b.id]),delete r[b.id],delete s[b.id]}function p(){for(const w in r)i.deleteBuffer(r[w]);o=[],r={},s={}}return{bind:c,update:l,dispose:p}}class Ng{constructor(e={}){const{canvas:t=Bu(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,p=null;const w=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const M=this;let P=!1;this._outputColorSpace=gn;let T=0,S=0,C=null,x=-1,v=null;const A=new Ct,L=new Ct;let I=null;const N=new lt(0);let k=0,G=t.width,B=t.height,U=1,X=null,$=null;const te=new Ct(0,0,G,B),fe=new Ct(0,0,G,B);let ce=!1;const K=new tf;let _e=!1,z=!1;const ne=new St,Se=new F,Ae=new Ct,be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let We=!1;function it(){return C===null?U:1}let D=n;function se(E,V){return t.getContext(E,V)}try{const E={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:f,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${tl}`),t.addEventListener("webglcontextlost",xe,!1),t.addEventListener("webglcontextrestored",De,!1),t.addEventListener("webglcontextcreationerror",pe,!1),D===null){const V="webgl2";if(D=se(V,E),D===null)throw se(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let ie,Q,ee,he,le,ge,He,ke,R,y,W,q,ae,J,Ue,de,Pe,Le,ue,we,ze,Re,Me,Xe;function O(){ie=new Xm(D),ie.init(),Re=new Ag(D,ie),Q=new zm(D,ie,e,Re),ee=new wg(D,ie),Q.reversedDepthBuffer&&h&&ee.buffers.depth.setReversed(!0),he=new Zm(D),le=new hg,ge=new Tg(D,ie,ee,le,Q,Re,he),He=new km(M),ke=new Wm(M),R=new ed(D),Me=new Fm(D,R),y=new qm(D,R,he,Me),W=new Jm(D,y,R,he),ue=new jm(D,Q,ge),de=new Bm(le),q=new ug(M,He,ke,ie,Q,Me,de),ae=new Ug(M,le),J=new pg,Ue=new Mg(ie),Le=new Nm(M,He,ke,ee,W,d,c),Pe=new bg(M,W,Q),Xe=new Ig(D,he,Q,ee),we=new Om(D,ie,he),ze=new Ym(D,ie,he),he.programs=q.programs,M.capabilities=Q,M.extensions=ie,M.properties=le,M.renderLists=J,M.shadowMap=Pe,M.state=ee,M.info=he}O();const ve=new Lg(M,D);this.xr=ve,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const E=ie.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=ie.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(E){E!==void 0&&(U=E,this.setSize(G,B,!1))},this.getSize=function(E){return E.set(G,B)},this.setSize=function(E,V,Y=!0){if(ve.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=E,B=V,t.width=Math.floor(E*U),t.height=Math.floor(V*U),Y===!0&&(t.style.width=E+"px",t.style.height=V+"px"),this.setViewport(0,0,E,V)},this.getDrawingBufferSize=function(E){return E.set(G*U,B*U).floor()},this.setDrawingBufferSize=function(E,V,Y){G=E,B=V,U=Y,t.width=Math.floor(E*Y),t.height=Math.floor(V*Y),this.setViewport(0,0,E,V)},this.getCurrentViewport=function(E){return E.copy(A)},this.getViewport=function(E){return E.copy(te)},this.setViewport=function(E,V,Y,Z){E.isVector4?te.set(E.x,E.y,E.z,E.w):te.set(E,V,Y,Z),ee.viewport(A.copy(te).multiplyScalar(U).round())},this.getScissor=function(E){return E.copy(fe)},this.setScissor=function(E,V,Y,Z){E.isVector4?fe.set(E.x,E.y,E.z,E.w):fe.set(E,V,Y,Z),ee.scissor(L.copy(fe).multiplyScalar(U).round())},this.getScissorTest=function(){return ce},this.setScissorTest=function(E){ee.setScissorTest(ce=E)},this.setOpaqueSort=function(E){X=E},this.setTransparentSort=function(E){$=E},this.getClearColor=function(E){return E.copy(Le.getClearColor())},this.setClearColor=function(){Le.setClearColor(...arguments)},this.getClearAlpha=function(){return Le.getClearAlpha()},this.setClearAlpha=function(){Le.setClearAlpha(...arguments)},this.clear=function(E=!0,V=!0,Y=!0){let Z=0;if(E){let H=!1;if(C!==null){const me=C.texture.format;H=me===ll||me===al||me===ol}if(H){const me=C.texture.type,Te=me===$n||me===Bi||me===$r||me===Qr||me===il||me===rl,Ie=Le.getClearColor(),Ce=Le.getClearAlpha(),Ve=Ie.r,Ge=Ie.g,Oe=Ie.b;Te?(g[0]=Ve,g[1]=Ge,g[2]=Oe,g[3]=Ce,D.clearBufferuiv(D.COLOR,0,g)):(_[0]=Ve,_[1]=Ge,_[2]=Oe,_[3]=Ce,D.clearBufferiv(D.COLOR,0,_))}else Z|=D.COLOR_BUFFER_BIT}V&&(Z|=D.DEPTH_BUFFER_BIT),Y&&(Z|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",xe,!1),t.removeEventListener("webglcontextrestored",De,!1),t.removeEventListener("webglcontextcreationerror",pe,!1),Le.dispose(),J.dispose(),Ue.dispose(),le.dispose(),He.dispose(),ke.dispose(),W.dispose(),Me.dispose(),Xe.dispose(),q.dispose(),ve.dispose(),ve.removeEventListener("sessionstart",Rn),ve.removeEventListener("sessionend",xl),xi.stop()};function xe(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function De(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;const E=he.autoReset,V=Pe.enabled,Y=Pe.autoUpdate,Z=Pe.needsUpdate,H=Pe.type;O(),he.autoReset=E,Pe.enabled=V,Pe.autoUpdate=Y,Pe.needsUpdate=Z,Pe.type=H}function pe(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function oe(E){const V=E.target;V.removeEventListener("dispose",oe),Ne(V)}function Ne(E){qe(E),le.remove(E)}function qe(E){const V=le.get(E).programs;V!==void 0&&(V.forEach(function(Y){q.releaseProgram(Y)}),E.isShaderMaterial&&q.releaseShaderCache(E))}this.renderBufferDirect=function(E,V,Y,Z,H,me){V===null&&(V=be);const Te=H.isMesh&&H.matrixWorld.determinant()<0,Ie=Df(E,V,Y,Z,H);ee.setMaterial(Z,Te);let Ce=Y.index,Ve=1;if(Z.wireframe===!0){if(Ce=y.getWireframeAttribute(Y),Ce===void 0)return;Ve=2}const Ge=Y.drawRange,Oe=Y.attributes.position;let et=Ge.start*Ve,dt=(Ge.start+Ge.count)*Ve;me!==null&&(et=Math.max(et,me.start*Ve),dt=Math.min(dt,(me.start+me.count)*Ve)),Ce!==null?(et=Math.max(et,0),dt=Math.min(dt,Ce.count)):Oe!=null&&(et=Math.max(et,0),dt=Math.min(dt,Oe.count));const Rt=dt-et;if(Rt<0||Rt===1/0)return;Me.setup(H,Z,Ie,Y,Ce);let Mt,gt=we;if(Ce!==null&&(Mt=R.get(Ce),gt=ze,gt.setIndex(Mt)),H.isMesh)Z.wireframe===!0?(ee.setLineWidth(Z.wireframeLinewidth*it()),gt.setMode(D.LINES)):gt.setMode(D.TRIANGLES);else if(H.isLine){let Be=Z.linewidth;Be===void 0&&(Be=1),ee.setLineWidth(Be*it()),H.isLineSegments?gt.setMode(D.LINES):H.isLineLoop?gt.setMode(D.LINE_LOOP):gt.setMode(D.LINE_STRIP)}else H.isPoints?gt.setMode(D.POINTS):H.isSprite&&gt.setMode(D.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)is("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),gt.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(ie.get("WEBGL_multi_draw"))gt.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{const Be=H._multiDrawStarts,bt=H._multiDrawCounts,st=H._multiDrawCount,on=Ce?R.get(Ce).bytesPerElement:1,Ji=le.get(Z).currentProgram.getUniforms();for(let an=0;an<st;an++)Ji.setValue(D,"_gl_DrawID",an),gt.render(Be[an]/on,bt[an])}else if(H.isInstancedMesh)gt.renderInstances(et,Rt,H.count);else if(Y.isInstancedBufferGeometry){const Be=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,bt=Math.min(Y.instanceCount,Be);gt.renderInstances(et,Rt,bt)}else gt.render(et,Rt)};function vt(E,V,Y){E.transparent===!0&&E.side===rn&&E.forceSinglePass===!1?(E.side=sn,E.needsUpdate=!0,_s(E,V,Y),E.side=pi,E.needsUpdate=!0,_s(E,V,Y),E.side=rn):_s(E,V,Y)}this.compile=function(E,V,Y=null){Y===null&&(Y=E),p=Ue.get(Y),p.init(V),b.push(p),Y.traverseVisible(function(H){H.isLight&&H.layers.test(V.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),E!==Y&&E.traverseVisible(function(H){H.isLight&&H.layers.test(V.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),p.setupLights();const Z=new Set;return E.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;const me=H.material;if(me)if(Array.isArray(me))for(let Te=0;Te<me.length;Te++){const Ie=me[Te];vt(Ie,Y,H),Z.add(Ie)}else vt(me,Y,H),Z.add(me)}),p=b.pop(),Z},this.compileAsync=function(E,V,Y=null){const Z=this.compile(E,V,Y);return new Promise(H=>{function me(){if(Z.forEach(function(Te){le.get(Te).currentProgram.isReady()&&Z.delete(Te)}),Z.size===0){H(E);return}setTimeout(me,10)}ie.get("KHR_parallel_shader_compile")!==null?me():setTimeout(me,10)})};let ct=null;function zn(E){ct&&ct(E)}function Rn(){xi.stop()}function xl(){xi.start()}const xi=new vf;xi.setAnimationLoop(zn),typeof self<"u"&&xi.setContext(self),this.setAnimationLoop=function(E){ct=E,ve.setAnimationLoop(E),E===null?xi.stop():xi.start()},ve.addEventListener("sessionstart",Rn),ve.addEventListener("sessionend",xl),this.render=function(E,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),ve.enabled===!0&&ve.isPresenting===!0&&(ve.cameraAutoUpdate===!0&&ve.updateCamera(V),V=ve.getCamera()),E.isScene===!0&&E.onBeforeRender(M,E,V,C),p=Ue.get(E,b.length),p.init(V),b.push(p),ne.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),K.setFromProjectionMatrix(ne,In,V.reversedDepth),z=this.localClippingEnabled,_e=de.init(this.clippingPlanes,z),m=J.get(E,w.length),m.init(),w.push(m),ve.enabled===!0&&ve.isPresenting===!0){const me=M.xr.getDepthSensingMesh();me!==null&&_o(me,V,-1/0,M.sortObjects)}_o(E,V,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(X,$),We=ve.enabled===!1||ve.isPresenting===!1||ve.hasDepthSensing()===!1,We&&Le.addToRenderList(m,E),this.info.render.frame++,_e===!0&&de.beginShadows();const Y=p.state.shadowsArray;Pe.render(Y,E,V),_e===!0&&de.endShadows(),this.info.autoReset===!0&&this.info.reset();const Z=m.opaque,H=m.transmissive;if(p.setupLights(),V.isArrayCamera){const me=V.cameras;if(H.length>0)for(let Te=0,Ie=me.length;Te<Ie;Te++){const Ce=me[Te];yl(Z,H,E,Ce)}We&&Le.render(E);for(let Te=0,Ie=me.length;Te<Ie;Te++){const Ce=me[Te];Ml(m,E,Ce,Ce.viewport)}}else H.length>0&&yl(Z,H,E,V),We&&Le.render(E),Ml(m,E,V);C!==null&&S===0&&(ge.updateMultisampleRenderTarget(C),ge.updateRenderTargetMipmap(C)),E.isScene===!0&&E.onAfterRender(M,E,V),Me.resetDefaultState(),x=-1,v=null,b.pop(),b.length>0?(p=b[b.length-1],_e===!0&&de.setGlobalState(M.clippingPlanes,p.state.camera)):p=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function _o(E,V,Y,Z){if(E.visible===!1)return;if(E.layers.test(V.layers)){if(E.isGroup)Y=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(V);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||K.intersectsSprite(E)){Z&&Ae.setFromMatrixPosition(E.matrixWorld).applyMatrix4(ne);const Te=W.update(E),Ie=E.material;Ie.visible&&m.push(E,Te,Ie,Y,Ae.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||K.intersectsObject(E))){const Te=W.update(E),Ie=E.material;if(Z&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ae.copy(E.boundingSphere.center)):(Te.boundingSphere===null&&Te.computeBoundingSphere(),Ae.copy(Te.boundingSphere.center)),Ae.applyMatrix4(E.matrixWorld).applyMatrix4(ne)),Array.isArray(Ie)){const Ce=Te.groups;for(let Ve=0,Ge=Ce.length;Ve<Ge;Ve++){const Oe=Ce[Ve],et=Ie[Oe.materialIndex];et&&et.visible&&m.push(E,Te,et,Y,Ae.z,Oe)}}else Ie.visible&&m.push(E,Te,Ie,Y,Ae.z,null)}}const me=E.children;for(let Te=0,Ie=me.length;Te<Ie;Te++)_o(me[Te],V,Y,Z)}function Ml(E,V,Y,Z){const H=E.opaque,me=E.transmissive,Te=E.transparent;p.setupLightsView(Y),_e===!0&&de.setGlobalState(M.clippingPlanes,Y),Z&&ee.viewport(A.copy(Z)),H.length>0&&vs(H,V,Y),me.length>0&&vs(me,V,Y),Te.length>0&&vs(Te,V,Y),ee.buffers.depth.setTest(!0),ee.buffers.depth.setMask(!0),ee.buffers.color.setMask(!0),ee.setPolygonOffset(!1)}function yl(E,V,Y,Z){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Z.id]===void 0&&(p.state.transmissionRenderTarget[Z.id]=new Qn(1,1,{generateMipmaps:!0,type:ie.has("EXT_color_buffer_half_float")||ie.has("EXT_color_buffer_float")?hs:$n,minFilter:fi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ot.workingColorSpace}));const me=p.state.transmissionRenderTarget[Z.id],Te=Z.viewport||A;me.setSize(Te.z*M.transmissionResolutionScale,Te.w*M.transmissionResolutionScale);const Ie=M.getRenderTarget(),Ce=M.getActiveCubeFace(),Ve=M.getActiveMipmapLevel();M.setRenderTarget(me),M.getClearColor(N),k=M.getClearAlpha(),k<1&&M.setClearColor(16777215,.5),M.clear(),We&&Le.render(Y);const Ge=M.toneMapping;M.toneMapping=di;const Oe=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),p.setupLightsView(Z),_e===!0&&de.setGlobalState(M.clippingPlanes,Z),vs(E,Y,Z),ge.updateMultisampleRenderTarget(me),ge.updateRenderTargetMipmap(me),ie.has("WEBGL_multisampled_render_to_texture")===!1){let et=!1;for(let dt=0,Rt=V.length;dt<Rt;dt++){const Mt=V[dt],gt=Mt.object,Be=Mt.geometry,bt=Mt.material,st=Mt.group;if(bt.side===rn&&gt.layers.test(Z.layers)){const on=bt.side;bt.side=sn,bt.needsUpdate=!0,Sl(gt,Y,Z,Be,bt,st),bt.side=on,bt.needsUpdate=!0,et=!0}}et===!0&&(ge.updateMultisampleRenderTarget(me),ge.updateRenderTargetMipmap(me))}M.setRenderTarget(Ie,Ce,Ve),M.setClearColor(N,k),Oe!==void 0&&(Z.viewport=Oe),M.toneMapping=Ge}function vs(E,V,Y){const Z=V.isScene===!0?V.overrideMaterial:null;for(let H=0,me=E.length;H<me;H++){const Te=E[H],Ie=Te.object,Ce=Te.geometry,Ve=Te.group;let Ge=Te.material;Ge.allowOverride===!0&&Z!==null&&(Ge=Z),Ie.layers.test(Y.layers)&&Sl(Ie,V,Y,Ce,Ge,Ve)}}function Sl(E,V,Y,Z,H,me){E.onBeforeRender(M,V,Y,Z,H,me),E.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),H.onBeforeRender(M,V,Y,Z,E,me),H.transparent===!0&&H.side===rn&&H.forceSinglePass===!1?(H.side=sn,H.needsUpdate=!0,M.renderBufferDirect(Y,V,Z,H,E,me),H.side=pi,H.needsUpdate=!0,M.renderBufferDirect(Y,V,Z,H,E,me),H.side=rn):M.renderBufferDirect(Y,V,Z,H,E,me),E.onAfterRender(M,V,Y,Z,H,me)}function _s(E,V,Y){V.isScene!==!0&&(V=be);const Z=le.get(E),H=p.state.lights,me=p.state.shadowsArray,Te=H.state.version,Ie=q.getParameters(E,H.state,me,V,Y),Ce=q.getProgramCacheKey(Ie);let Ve=Z.programs;Z.environment=E.isMeshStandardMaterial?V.environment:null,Z.fog=V.fog,Z.envMap=(E.isMeshStandardMaterial?ke:He).get(E.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&E.envMap===null?V.environmentRotation:E.envMapRotation,Ve===void 0&&(E.addEventListener("dispose",oe),Ve=new Map,Z.programs=Ve);let Ge=Ve.get(Ce);if(Ge!==void 0){if(Z.currentProgram===Ge&&Z.lightsStateVersion===Te)return El(E,Ie),Ge}else Ie.uniforms=q.getUniforms(E),E.onBeforeCompile(Ie,M),Ge=q.acquireProgram(Ie,Ce),Ve.set(Ce,Ge),Z.uniforms=Ie.uniforms;const Oe=Z.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Oe.clippingPlanes=de.uniform),El(E,Ie),Z.needsLights=If(E),Z.lightsStateVersion=Te,Z.needsLights&&(Oe.ambientLightColor.value=H.state.ambient,Oe.lightProbe.value=H.state.probe,Oe.directionalLights.value=H.state.directional,Oe.directionalLightShadows.value=H.state.directionalShadow,Oe.spotLights.value=H.state.spot,Oe.spotLightShadows.value=H.state.spotShadow,Oe.rectAreaLights.value=H.state.rectArea,Oe.ltc_1.value=H.state.rectAreaLTC1,Oe.ltc_2.value=H.state.rectAreaLTC2,Oe.pointLights.value=H.state.point,Oe.pointLightShadows.value=H.state.pointShadow,Oe.hemisphereLights.value=H.state.hemi,Oe.directionalShadowMap.value=H.state.directionalShadowMap,Oe.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Oe.spotShadowMap.value=H.state.spotShadowMap,Oe.spotLightMatrix.value=H.state.spotLightMatrix,Oe.spotLightMap.value=H.state.spotLightMap,Oe.pointShadowMap.value=H.state.pointShadowMap,Oe.pointShadowMatrix.value=H.state.pointShadowMatrix),Z.currentProgram=Ge,Z.uniformsList=null,Ge}function bl(E){if(E.uniformsList===null){const V=E.currentProgram.getUniforms();E.uniformsList=Ks.seqWithValue(V.seq,E.uniforms)}return E.uniformsList}function El(E,V){const Y=le.get(E);Y.outputColorSpace=V.outputColorSpace,Y.batching=V.batching,Y.batchingColor=V.batchingColor,Y.instancing=V.instancing,Y.instancingColor=V.instancingColor,Y.instancingMorph=V.instancingMorph,Y.skinning=V.skinning,Y.morphTargets=V.morphTargets,Y.morphNormals=V.morphNormals,Y.morphColors=V.morphColors,Y.morphTargetsCount=V.morphTargetsCount,Y.numClippingPlanes=V.numClippingPlanes,Y.numIntersection=V.numClipIntersection,Y.vertexAlphas=V.vertexAlphas,Y.vertexTangents=V.vertexTangents,Y.toneMapping=V.toneMapping}function Df(E,V,Y,Z,H){V.isScene!==!0&&(V=be),ge.resetTextureUnits();const me=V.fog,Te=Z.isMeshStandardMaterial?V.environment:null,Ie=C===null?M.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Ar,Ce=(Z.isMeshStandardMaterial?ke:He).get(Z.envMap||Te),Ve=Z.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,Ge=!!Y.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Oe=!!Y.morphAttributes.position,et=!!Y.morphAttributes.normal,dt=!!Y.morphAttributes.color;let Rt=di;Z.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Rt=M.toneMapping);const Mt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,gt=Mt!==void 0?Mt.length:0,Be=le.get(Z),bt=p.state.lights;if(_e===!0&&(z===!0||E!==v)){const jt=E===v&&Z.id===x;de.setState(Z,E,jt)}let st=!1;Z.version===Be.__version?(Be.needsLights&&Be.lightsStateVersion!==bt.state.version||Be.outputColorSpace!==Ie||H.isBatchedMesh&&Be.batching===!1||!H.isBatchedMesh&&Be.batching===!0||H.isBatchedMesh&&Be.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&Be.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&Be.instancing===!1||!H.isInstancedMesh&&Be.instancing===!0||H.isSkinnedMesh&&Be.skinning===!1||!H.isSkinnedMesh&&Be.skinning===!0||H.isInstancedMesh&&Be.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Be.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Be.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Be.instancingMorph===!1&&H.morphTexture!==null||Be.envMap!==Ce||Z.fog===!0&&Be.fog!==me||Be.numClippingPlanes!==void 0&&(Be.numClippingPlanes!==de.numPlanes||Be.numIntersection!==de.numIntersection)||Be.vertexAlphas!==Ve||Be.vertexTangents!==Ge||Be.morphTargets!==Oe||Be.morphNormals!==et||Be.morphColors!==dt||Be.toneMapping!==Rt||Be.morphTargetsCount!==gt)&&(st=!0):(st=!0,Be.__version=Z.version);let on=Be.currentProgram;st===!0&&(on=_s(Z,V,H));let Ji=!1,an=!1,Ir=!1;const Et=on.getUniforms(),hn=Be.uniforms;if(ee.useProgram(on.program)&&(Ji=!0,an=!0,Ir=!0),Z.id!==x&&(x=Z.id,an=!0),Ji||v!==E){ee.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Et.setValue(D,"projectionMatrix",E.projectionMatrix),Et.setValue(D,"viewMatrix",E.matrixWorldInverse);const tn=Et.map.cameraPosition;tn!==void 0&&tn.setValue(D,Se.setFromMatrixPosition(E.matrixWorld)),Q.logarithmicDepthBuffer&&Et.setValue(D,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&Et.setValue(D,"isOrthographic",E.isOrthographicCamera===!0),v!==E&&(v=E,an=!0,Ir=!0)}if(H.isSkinnedMesh){Et.setOptional(D,H,"bindMatrix"),Et.setOptional(D,H,"bindMatrixInverse");const jt=H.skeleton;jt&&(jt.boneTexture===null&&jt.computeBoneTexture(),Et.setValue(D,"boneTexture",jt.boneTexture,ge))}H.isBatchedMesh&&(Et.setOptional(D,H,"batchingTexture"),Et.setValue(D,"batchingTexture",H._matricesTexture,ge),Et.setOptional(D,H,"batchingIdTexture"),Et.setValue(D,"batchingIdTexture",H._indirectTexture,ge),Et.setOptional(D,H,"batchingColorTexture"),H._colorsTexture!==null&&Et.setValue(D,"batchingColorTexture",H._colorsTexture,ge));const dn=Y.morphAttributes;if((dn.position!==void 0||dn.normal!==void 0||dn.color!==void 0)&&ue.update(H,Y,on),(an||Be.receiveShadow!==H.receiveShadow)&&(Be.receiveShadow=H.receiveShadow,Et.setValue(D,"receiveShadow",H.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(hn.envMap.value=Ce,hn.flipEnvMap.value=Ce.isCubeTexture&&Ce.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&V.environment!==null&&(hn.envMapIntensity.value=V.environmentIntensity),an&&(Et.setValue(D,"toneMappingExposure",M.toneMappingExposure),Be.needsLights&&Uf(hn,Ir),me&&Z.fog===!0&&ae.refreshFogUniforms(hn,me),ae.refreshMaterialUniforms(hn,Z,U,B,p.state.transmissionRenderTarget[E.id]),Ks.upload(D,bl(Be),hn,ge)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(Ks.upload(D,bl(Be),hn,ge),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&Et.setValue(D,"center",H.center),Et.setValue(D,"modelViewMatrix",H.modelViewMatrix),Et.setValue(D,"normalMatrix",H.normalMatrix),Et.setValue(D,"modelMatrix",H.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){const jt=Z.uniformsGroups;for(let tn=0,xo=jt.length;tn<xo;tn++){const Mi=jt[tn];Xe.update(Mi,on),Xe.bind(Mi,on)}}return on}function Uf(E,V){E.ambientLightColor.needsUpdate=V,E.lightProbe.needsUpdate=V,E.directionalLights.needsUpdate=V,E.directionalLightShadows.needsUpdate=V,E.pointLights.needsUpdate=V,E.pointLightShadows.needsUpdate=V,E.spotLights.needsUpdate=V,E.spotLightShadows.needsUpdate=V,E.rectAreaLights.needsUpdate=V,E.hemisphereLights.needsUpdate=V}function If(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(E,V,Y){const Z=le.get(E);Z.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),le.get(E.texture).__webglTexture=V,le.get(E.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:Y,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,V){const Y=le.get(E);Y.__webglFramebuffer=V,Y.__useDefaultFramebuffer=V===void 0};const Nf=D.createFramebuffer();this.setRenderTarget=function(E,V=0,Y=0){C=E,T=V,S=Y;let Z=!0,H=null,me=!1,Te=!1;if(E){const Ce=le.get(E);if(Ce.__useDefaultFramebuffer!==void 0)ee.bindFramebuffer(D.FRAMEBUFFER,null),Z=!1;else if(Ce.__webglFramebuffer===void 0)ge.setupRenderTarget(E);else if(Ce.__hasExternalTextures)ge.rebindTextures(E,le.get(E.texture).__webglTexture,le.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Oe=E.depthTexture;if(Ce.__boundDepthTexture!==Oe){if(Oe!==null&&le.has(Oe)&&(E.width!==Oe.image.width||E.height!==Oe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ge.setupDepthRenderbuffer(E)}}const Ve=E.texture;(Ve.isData3DTexture||Ve.isDataArrayTexture||Ve.isCompressedArrayTexture)&&(Te=!0);const Ge=le.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ge[V])?H=Ge[V][Y]:H=Ge[V],me=!0):E.samples>0&&ge.useMultisampledRTT(E)===!1?H=le.get(E).__webglMultisampledFramebuffer:Array.isArray(Ge)?H=Ge[Y]:H=Ge,A.copy(E.viewport),L.copy(E.scissor),I=E.scissorTest}else A.copy(te).multiplyScalar(U).floor(),L.copy(fe).multiplyScalar(U).floor(),I=ce;if(Y!==0&&(H=Nf),ee.bindFramebuffer(D.FRAMEBUFFER,H)&&Z&&ee.drawBuffers(E,H),ee.viewport(A),ee.scissor(L),ee.setScissorTest(I),me){const Ce=le.get(E.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+V,Ce.__webglTexture,Y)}else if(Te){const Ce=V;for(let Ve=0;Ve<E.textures.length;Ve++){const Ge=le.get(E.textures[Ve]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Ve,Ge.__webglTexture,Y,Ce)}}else if(E!==null&&Y!==0){const Ce=le.get(E.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Ce.__webglTexture,Y)}x=-1},this.readRenderTargetPixels=function(E,V,Y,Z,H,me,Te,Ie=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ce=le.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Te!==void 0&&(Ce=Ce[Te]),Ce){ee.bindFramebuffer(D.FRAMEBUFFER,Ce);try{const Ve=E.textures[Ie],Ge=Ve.format,Oe=Ve.type;if(!Q.textureFormatReadable(Ge)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Q.textureTypeReadable(Oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=E.width-Z&&Y>=0&&Y<=E.height-H&&(E.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Ie),D.readPixels(V,Y,Z,H,Re.convert(Ge),Re.convert(Oe),me))}finally{const Ve=C!==null?le.get(C).__webglFramebuffer:null;ee.bindFramebuffer(D.FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(E,V,Y,Z,H,me,Te,Ie=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=le.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Te!==void 0&&(Ce=Ce[Te]),Ce)if(V>=0&&V<=E.width-Z&&Y>=0&&Y<=E.height-H){ee.bindFramebuffer(D.FRAMEBUFFER,Ce);const Ve=E.textures[Ie],Ge=Ve.format,Oe=Ve.type;if(!Q.textureFormatReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Q.textureTypeReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const et=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,et),D.bufferData(D.PIXEL_PACK_BUFFER,me.byteLength,D.STREAM_READ),E.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Ie),D.readPixels(V,Y,Z,H,Re.convert(Ge),Re.convert(Oe),0);const dt=C!==null?le.get(C).__webglFramebuffer:null;ee.bindFramebuffer(D.FRAMEBUFFER,dt);const Rt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await ku(D,Rt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,et),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,me),D.deleteBuffer(et),D.deleteSync(Rt),me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,V=null,Y=0){const Z=Math.pow(2,-Y),H=Math.floor(E.image.width*Z),me=Math.floor(E.image.height*Z),Te=V!==null?V.x:0,Ie=V!==null?V.y:0;ge.setTexture2D(E,0),D.copyTexSubImage2D(D.TEXTURE_2D,Y,0,0,Te,Ie,H,me),ee.unbindTexture()};const Ff=D.createFramebuffer(),Of=D.createFramebuffer();this.copyTextureToTexture=function(E,V,Y=null,Z=null,H=0,me=null){me===null&&(H!==0?(is("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),me=H,H=0):me=0);let Te,Ie,Ce,Ve,Ge,Oe,et,dt,Rt;const Mt=E.isCompressedTexture?E.mipmaps[me]:E.image;if(Y!==null)Te=Y.max.x-Y.min.x,Ie=Y.max.y-Y.min.y,Ce=Y.isBox3?Y.max.z-Y.min.z:1,Ve=Y.min.x,Ge=Y.min.y,Oe=Y.isBox3?Y.min.z:0;else{const dn=Math.pow(2,-H);Te=Math.floor(Mt.width*dn),Ie=Math.floor(Mt.height*dn),E.isDataArrayTexture?Ce=Mt.depth:E.isData3DTexture?Ce=Math.floor(Mt.depth*dn):Ce=1,Ve=0,Ge=0,Oe=0}Z!==null?(et=Z.x,dt=Z.y,Rt=Z.z):(et=0,dt=0,Rt=0);const gt=Re.convert(V.format),Be=Re.convert(V.type);let bt;V.isData3DTexture?(ge.setTexture3D(V,0),bt=D.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(ge.setTexture2DArray(V,0),bt=D.TEXTURE_2D_ARRAY):(ge.setTexture2D(V,0),bt=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,V.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,V.unpackAlignment);const st=D.getParameter(D.UNPACK_ROW_LENGTH),on=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Ji=D.getParameter(D.UNPACK_SKIP_PIXELS),an=D.getParameter(D.UNPACK_SKIP_ROWS),Ir=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,Mt.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Mt.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Ve),D.pixelStorei(D.UNPACK_SKIP_ROWS,Ge),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Oe);const Et=E.isDataArrayTexture||E.isData3DTexture,hn=V.isDataArrayTexture||V.isData3DTexture;if(E.isDepthTexture){const dn=le.get(E),jt=le.get(V),tn=le.get(dn.__renderTarget),xo=le.get(jt.__renderTarget);ee.bindFramebuffer(D.READ_FRAMEBUFFER,tn.__webglFramebuffer),ee.bindFramebuffer(D.DRAW_FRAMEBUFFER,xo.__webglFramebuffer);for(let Mi=0;Mi<Ce;Mi++)Et&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,le.get(E).__webglTexture,H,Oe+Mi),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,le.get(V).__webglTexture,me,Rt+Mi)),D.blitFramebuffer(Ve,Ge,Te,Ie,et,dt,Te,Ie,D.DEPTH_BUFFER_BIT,D.NEAREST);ee.bindFramebuffer(D.READ_FRAMEBUFFER,null),ee.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(H!==0||E.isRenderTargetTexture||le.has(E)){const dn=le.get(E),jt=le.get(V);ee.bindFramebuffer(D.READ_FRAMEBUFFER,Ff),ee.bindFramebuffer(D.DRAW_FRAMEBUFFER,Of);for(let tn=0;tn<Ce;tn++)Et?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,dn.__webglTexture,H,Oe+tn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,dn.__webglTexture,H),hn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,jt.__webglTexture,me,Rt+tn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,jt.__webglTexture,me),H!==0?D.blitFramebuffer(Ve,Ge,Te,Ie,et,dt,Te,Ie,D.COLOR_BUFFER_BIT,D.NEAREST):hn?D.copyTexSubImage3D(bt,me,et,dt,Rt+tn,Ve,Ge,Te,Ie):D.copyTexSubImage2D(bt,me,et,dt,Ve,Ge,Te,Ie);ee.bindFramebuffer(D.READ_FRAMEBUFFER,null),ee.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else hn?E.isDataTexture||E.isData3DTexture?D.texSubImage3D(bt,me,et,dt,Rt,Te,Ie,Ce,gt,Be,Mt.data):V.isCompressedArrayTexture?D.compressedTexSubImage3D(bt,me,et,dt,Rt,Te,Ie,Ce,gt,Mt.data):D.texSubImage3D(bt,me,et,dt,Rt,Te,Ie,Ce,gt,Be,Mt):E.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,me,et,dt,Te,Ie,gt,Be,Mt.data):E.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,me,et,dt,Mt.width,Mt.height,gt,Mt.data):D.texSubImage2D(D.TEXTURE_2D,me,et,dt,Te,Ie,gt,Be,Mt);D.pixelStorei(D.UNPACK_ROW_LENGTH,st),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,on),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Ji),D.pixelStorei(D.UNPACK_SKIP_ROWS,an),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Ir),me===0&&V.generateMipmaps&&D.generateMipmap(bt),ee.unbindTexture()},this.initRenderTarget=function(E){le.get(E).__webglFramebuffer===void 0&&ge.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?ge.setTextureCube(E,0):E.isData3DTexture?ge.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?ge.setTexture2DArray(E,0):ge.setTexture2D(E,0),ee.unbindTexture()},this.resetState=function(){T=0,S=0,C=null,ee.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return In}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=ot._getUnpackColorSpace()}}const Vr=new F;function mn(i,e,t,n,r,s){const o=2*Math.PI*r/4,a=Math.max(s-2*r,0),c=Math.PI/4;Vr.copy(e),Vr[n]=0,Vr.normalize();const l=.5*o/(o+a),f=1-Vr.angleTo(i)/c;return Math.sign(Vr[t])===1?f*l:a/(o+a)+l+l*(1-f)}class ms extends Zi{constructor(e=1,t=1,n=1,r=2,s=.1){const o=r*2+1;if(s=Math.min(e/2,t/2,n/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:r,radius:s},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const c=new F,l=new F,f=new F(e,t,n).divideScalar(2).subScalar(s),u=this.attributes.position.array,h=this.attributes.normal.array,d=this.attributes.uv.array,g=u.length/6,_=new F,m=.5/o;for(let p=0,w=0;p<u.length;p+=3,w+=2)switch(c.fromArray(u,p),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),u[p+0]=f.x*Math.sign(c.x)+l.x*s,u[p+1]=f.y*Math.sign(c.y)+l.y*s,u[p+2]=f.z*Math.sign(c.z)+l.z*s,h[p+0]=l.x,h[p+1]=l.y,h[p+2]=l.z,Math.floor(p/g)){case 0:_.set(1,0,0),d[w+0]=mn(_,l,"z","y",s,n),d[w+1]=1-mn(_,l,"y","z",s,t);break;case 1:_.set(-1,0,0),d[w+0]=1-mn(_,l,"z","y",s,n),d[w+1]=1-mn(_,l,"y","z",s,t);break;case 2:_.set(0,1,0),d[w+0]=1-mn(_,l,"x","z",s,e),d[w+1]=mn(_,l,"z","x",s,n);break;case 3:_.set(0,-1,0),d[w+0]=1-mn(_,l,"x","z",s,e),d[w+1]=1-mn(_,l,"z","x",s,n);break;case 4:_.set(0,0,1),d[w+0]=1-mn(_,l,"x","y",s,e),d[w+1]=1-mn(_,l,"y","x",s,t);break;case 5:_.set(0,0,-1),d[w+0]=mn(_,l,"x","y",s,e),d[w+1]=1-mn(_,l,"y","x",s,t);break}}static fromJSON(e){return new ms(e.width,e.height,e.depth,e.segments,e.radius)}}function Fg(i,e=!1){const t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},o={},a=i[0].morphTargetsRelative,c=new ht;let l=0;for(let f=0;f<i.length;++f){const u=i[f];let h=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(u.attributes[d]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in u.morphAttributes){if(!r.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,f),l+=d}}if(t){let f=0;const u=[];for(let h=0;h<i.length;++h){const d=i[h].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+f);f+=i[h].attributes.position.count}c.setIndex(u)}for(const f in s){const u=Pc(s[f]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;c.setAttribute(f,u)}for(const f in o){const u=o[f][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[f]=[];for(let h=0;h<u;++h){const d=[];for(let _=0;_<o[f].length;++_)d.push(o[f][_][h]);const g=Pc(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;c.morphAttributes[f].push(g)}}return c}function Pc(i){let e,t,n,r=-1,s=0;for(let l=0;l<i.length;++l){const f=i[l];if(e===void 0&&(e=f.array.constructor),e!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=f.itemSize),t!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=f.normalized),n!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=f.gpuType),r!==f.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=f.count*t}const o=new e(s),a=new Zt(o,t,n);let c=0;for(let l=0;l<i.length;++l){const f=i[l];if(f.isInterleavedBufferAttribute){const u=c/t;for(let h=0,d=f.count;h<d;h++)for(let g=0;g<t;g++){const _=f.getComponent(h,g);a.setComponent(h+u,g,_)}}else o.set(f.array,c);c+=f.count*t}return r!==void 0&&(a.gpuType=r),a}const Fe=(...i)=>new F(...i),$t=Math.PI*2,{sin:Qe,cos:mt}=Math;let Lc=723;const $e=()=>(Lc=Lc*16807%2147483647)/2147483647,It=(i,e=0,t=0,n=0)=>{let r=new Di;return i.add(r),r.position.set(e,t,n),r},An={value:0},as={value:1},Sr={value:12},Og=`
varying vec3 n,v,p;
uniform float time;
void main(){
p=position;
vec3 q=position;
#ifdef STRIP
q.y+=.02*sin(q.y*7.+time*1.3);
#endif
vec3 norm=normal;
#ifdef USE_INSTANCING
q=(instanceMatrix*vec4(q,1.)).xyz;
norm=mat3(instanceMatrix)*norm;
#endif
vec4 mv=modelViewMatrix*vec4(q,1.);
n=normalize(normalMatrix*norm);v=-mv.xyz;gl_Position=projectionMatrix*mv;
}`,zg=`
varying vec3 n,v,p;
uniform vec3 base;
uniform float kind,alpha,time,bloom;
float beam(float x,float k){return exp(-abs(x)*k);}
void main(){
vec3 N=normalize(n)*(gl_FrontFacing?1.:-1.),V=normalize(v),R=reflect(-V,N);
float f=pow(1.-abs(dot(N,V)),2.);
float l=dot(N,normalize(vec3(-.55,.9,.55)));
float h=R.y+.16*R.x;
float sky=.16+.36*smoothstep(-.2,.45,h)+.32*beam(h+.48,4.);
float soft=beam(h-.57,7.)+.6*beam(h+.31,19.);
float edge=beam(h+.64,65.)+.9*beam(R.x+.73,28.);
float spot=pow(max(0.,dot(R,normalize(vec3(-.6,.58,.6)))),32.);
float shine=pow(max(0.,dot(R,normalize(vec3(.84,.26,-.45)))),48.);
float env=sky+soft+.45*edge+.8*spot+shine;
vec3 warm=vec3(1.,.79,.57), ice=vec3(.66,.79,1.);
vec3 col=base*(.66+.34*l)+.13*f*ice+.24*soft+.46*spot;
if(kind==1.||kind==3.){
float tree=sin(R.x*18.+R.z*7.)*.05+.043*cos(31.*R.z)+.024*sin(R.x*83.);
float horizon=smoothstep(-.12,.1,h+tree);
float probe=.075+.21*beam(h+.47,7.)+horizon*(.19+.24*h)+.38*beam(h-.34,19.);
float strip=beam(R.x+.61-.2*R.y,24.)*smoothstep(-.8,.3,R.y);
float bulbs=pow(.5+.5*sin(R.x*26.+sin(R.y*20.)*2.),10.)*pow(.5+.5*cos(R.y*31.-R.z*4.),6.);
col=base*(probe+spot*1.52+strip+.4*soft+.24*shine)+warm*(bulbs*1.54+spot*.97+strip*.48)+ice*(f*.5+.7*shine)+.18*edge;
}
if(kind==2.)col=base*(.49+.31*l+.23*soft)+f*.42*ice+.68*spot+.23*shine+.06*sin(R.y*9.)*warm;
if(kind==3.)col+=base*(.19+.35*beam(h+.58,4.))+f*.21;
if(kind==4.)col=base*(.66+.37*l+.4*soft)+.24*f*warm+.24*edge+.8*spot+.18*shine;
if(kind==5.)col=base*(.65+.32*l+.11*p.y-.06*p.x)+.055*soft+vec3(.11,.06,.035)*beam(p.y-.51,14.)+.12*f+.1*shine+.023*fract(sin(dot(floor(p.xy*480.+p.z*398.),vec2(7.6,87.2)))*1433.);
if(kind==6.)col=base*(.82+.21*sin(time*2.+p.y*5.)+.4*bloom)+warm*.4*soft+.35*f+spot;
gl_FragColor=vec4(col*min(1.,.83+.17*bloom),alpha);
}`;let $o=new Map;function xt(i,e=1,t=1,n=!1){let r=[i,e,t,n].join("-");return $o.has(r)||$o.set(r,new Dt({defines:n?{STRIP:1}:{},uniforms:{base:{value:new lt(i).convertLinearToSRGB()},kind:{value:e},time:An,bloom:as,alpha:{value:t}},vertexShader:Og,fragmentShader:zg,side:rn,transparent:t<1,depthWrite:t===1})),$o.get(r)}const ft=xt("#ffd891"),oo=xt("#dd8c47"),Ln=xt("#b27433",4),Bg=xt("#05363a",5),ui=xt("#fff0d8",2),ho=xt("#ffca7e",6),po=xt("#cc1f41",3);function ut(i,e,t,n=0,r=0,s=0){const o=new Qt(e,t);return o.position.set(n,r,s),i.add(o),o}const kg=new mi(1,16,11),Vg=new mi(1,7,5);function fn(i,e,t,n=0,r=0,s=0){const o=ut(i,t<.09?Vg:kg,e,n,r,s);return o.scale.setScalar(t),o}function Ft(i,e,t,n,r,s=0,o=0,a=0,c=.012){return ut(i,c===0||Math.min(t,n,r)<.026?new Zi(t,n,r):new ms(t,n,r,1,c),e,s,o,a)}function Fn(i,e,t,n,r=24,s=6){return ut(i,new gl(new ki(t),r,n,s,!1),e)}function jn(i){i.updateWorldMatrix(!0,!0);const e=i.matrixWorld.clone().invert(),t=new Map;i.traverse(n=>{if(!n.isMesh)return;let r=n.geometry.index?n.geometry.toNonIndexed():n.geometry.clone();r.applyMatrix4(new St().multiplyMatrices(e,n.matrixWorld)),r.deleteAttribute("uv"),t.has(n.material)||t.set(n.material,[]),t.get(n.material).push(r)}),i.clear(),t.forEach((n,r)=>ut(i,Fg(n),r))}function Gi(i,e,t,n=0,r=0,s=0){let o=new uf;for(let c=0;c<=64;c++){let l=$t*c/64,f=Qe(l)**3,u=(13*mt(l)-5*mt(2*l)-2*mt(3*l)-mt(4*l)+2)/16;c?o.lineTo(f,u):o.moveTo(f,u)}const a=ut(i,new pl(o,{depth:.22,bevelSegments:3,bevelSize:.13,bevelThickness:.19,steps:1}),e,n,r,s);return a.scale.setScalar(t),a}function Dc(i,e,t=ho){const n=[],r=[];for(let a=0;a<10;a++){let c=a*Math.PI/5,l=a%2?.46:1;r.push(Fe(l*Qe(c),l*mt(c),0))}for(let a=0;a<10;a++){let c=r[a],l=r[(a+1)%10];for(let f of[-1,1]){let u=Fe(0,0,.36*f),h=c.clone().lerp(u,.45),d=l.clone().lerp(u,.45);h.z+=.08*f,d.z+=.08*f;for(let g of[c,l,h,l,d,h,h,d,u])n.push(...g.toArray())}}let s=new ht;s.setAttribute("position",new Ze(n,3)),s.computeVertexNormals();const o=It(i);return ut(o,s,t),Fn(o,ft,r.concat(r[0]),.021,100),o.scale.setScalar(e),o}function qa(i,e,t,n,r,s=ft,o=48,a=.06){let c=new ki(t),l=[],f=[],u=[[],[]],h=10;for(let g=0;g<=o;g++){let _=g/o,m=c.getPoint(_),p=c.getTangent(_),w=r(_,m,p).normalize(),b=p.clone().cross(w).normalize(),M=n(_);for(let P=0;P<=h;P++){let T=P/h*2-1,S=m.clone().addScaledVector(w,T*M).addScaledVector(b,M*a*(.75*mt(5*T+_*4)+1-T*T));if(l.push(...S.toArray()),(!P||P===h)&&u[+!!P].push(S),g&&P){let C=g*(h+1)+P;f.push(C-h-2,C-1,C,C,C-h-1,C-h-2)}}}let d=new ht;if(d.setAttribute("position",new Ze(l,3)),o>100){let g=l.length/3;for(let m=0;m<g;m++){const[p,w,b]=l.slice(m*3,m*3+3),M=.006/Math.max(.1,Math.hypot(p,b));l.push(p*(1-M),w,b*(1-M))}let _=f.length;for(let m=0;m<_;m+=3)f.push(f[m]+g,f[m+2]+g,f[m+1]+g);for(let m=0;m<o;m++)for(let p of[0,h]){let w=m*(h+1)+p,b=w+h+1;f.push(w,b,w+g,b,b+g,w+g)}d.setAttribute("position",new Ze(l,3))}if(d.setIndex(f),d.computeVertexNormals(),ut(i,d,e),s)for(let g of u)Fn(i,s,g,n(.5)*.045,o,5)}function Ya(i,e,t=Ln,n=!0){const r=It(i);r.scale.setScalar(e);for(let o of[-1,1]){let a=[[0,.04,0],[.37,.33,-.1],[.8,.47,-.19],[.97,.35,-.09],[.91,.17,.13],[.58,.1,.21],[.24,.09,.12],[0,0,.04]].map(([l,f,u])=>Fe(o*l,f,u));qa(r,t,a,l=>.092+.144*Qe(Math.PI*l)**.7,(l,f,u)=>Fe(.1*o,.64*Qe(l*6-.4)+.19,1).applyAxisAngle(u,o*(l-.5)*1.75),n?ft:null,n?56:18,.18);let c=[[0,0,.01],[.34,-.01,.23],[.61,.04,.85],[.69,-.11,1.14],[.74,-.46,1.24],[.81,-.81,1.17]].map(([l,f,u])=>Fe(l*o,f,u));qa(r,t,c,l=>.15+.04*l,(l,f,u)=>Fe(1,0,0).applyAxisAngle(u,o*Qe(l*7)*.63),n?ft:null,n?42:12,.13)}fn(r,t,.21,0,.075,.12).scale.set(.19,.186,.22);for(let o of[-1,1])ut(r,new gi(.188,.009,6,24),ft,.09*o,.08,.12).rotation.y=1.57;return r}function $s(i,e=Bg,t=Ln,n=!1){let r=It(i),s=It(r),o=It(r,0,.68,0);if(n){for(let c of[-1,1])Ft(s,e,2,1.38,.07,0,-.11,.965*c),Ft(s,e,.07,1.38,1.93,.965*c,-.11,0);Ft(s,ho,1.96,.05,1.96,0,.49)}else Ft(s,e,2,1.38,2,0,-.11);Ft(o,e,2.12,.4,2.12);for(let[c,l,f,u]of[[s,2,-.11,1.38],[o,2.12,0,.4]])for(let h of[-1,1])if(Ft(c,ft,l+.015,.021,l+.015,0,f+h*(u/2-.048)),Ft(c,t,.36,u,.025,0,f,h*l/2),Ft(c,t,.025,u,.36,h*l/2,f,0),n)for(let d of[-1,1])Ft(c,ft,.008,u,.009,.157*d,f,h*(l/2+.014)),Ft(c,ft,.009,u,.008,h*(l/2+.014),f,.157*d);if(Ft(o,t,.36,.022,2.12,0,.206),Ft(o,t,2.12,.024,.36,0,.207),n){Ft(o,xt("#b47b36",4),2.1,.022,2.1,0,-.202);for(let l=0;l<4;l++){let f=It(s);f.rotation.y=l*Math.PI/2;for(let u=0;u<6;u++)for(let h=0;h<8;h++){let d=(h-3.5)*.234+u%2*.082,g=u*.196-.609;if(Math.abs(d)<.22)continue;let _=(h+u)%3===0?.032:.011;Ft(f,ft,_,_,.004,d,g,1.004,0).rotation.z=.785,_>.02&&Ft(f,ft,.006,.096,.004,d,g,1.004,0)}}let c=[Fe(.01,.22,.12),Fe(.34,.23,.74),Fe(.37,.2,1.09),Fe(.35,-.32,1.128),Fe(.34,-.53,1.139)];Fn(o,ft,c,.011);for(let l=0;l<11;l++)fn(o,ui,.022,.36,.14-l*.064,1.124);ut(o,new gi(.058,.016,8,20),ft,.34,-.52,1.146),Gi(o,ft,.217,.34,-.717,1.15),Gi(o,po,.181,.34,-.71,1.206)}jn(s),jn(o);let a=Ya(o,1,t,n);return a.position.y=.237,jn(a),{root:r,base:s,lid:o,knot:a}}function Hg(){const i=document.createElement("canvas");i.width=1536,i.height=1024;const e=i.getContext("2d");e.scale(1.5,1.5),e.strokeStyle=e.fillStyle="#fff",e.lineCap="round";let t=1783;const n=()=>(t=t*16807%2147483647)/2147483647;function r(l,f,u,h,d){e.beginPath(),e.moveTo(l,f),e.lineTo(u,h),e.lineWidth=d,e.stroke()}function s(l,f,u){e.beginPath(),e.arc(l,f,u,0,$t),e.fill()}function o(l,f,u){e.beginPath(),e.moveTo(l,f-u);for(let h=0;h<4;h++)e.quadraticCurveTo(l,f,l+mt(h*$t/4)*u*.72,f+Qe(h*$t/4)*u);e.fill()}function a(l,f,u,h){e.save(),e.translate(l,f),e.rotate(u);for(let d=0;d<h;d+=5){let g=-.11*d*d/h;d&&r(d-5,g+1,d,g,2);for(let _ of[-1,1]){const m=(8+n()*20)*(1-d/h)**.42;r(d,g,d+m*.89,g+_*m*.74,1.8)}}e.restore()}for(let l of[0,1]){e.save(),l&&(e.translate(1024,0),e.scale(-1,1));for(let f=0;f<92;f++){let u=51+n()*340,h=109+n()*494;f%8===0?o(u,h,7+n()*12):s(u,h,1.28+n()*1.7)}for(let f=0;f<3;f++){let u=614-f*17;e.beginPath(),e.moveTo(38,u-272),e.bezierCurveTo(81,565,198,u,398,599-f*34),e.lineWidth=1.6,e.stroke()}for(let f=0;f<6;f++){let u=f/5,h=52+188*u*u,d=416+177*Qe(u*1.49);if(a(h,d,-1.25+u*.95,93+n()*42),f%2===0)for(let g=0;g<4;g++)s(h+13+n()*24,d+n()*6,4+n()*4)}for(let f=0;f<5;f++){let u=81+69*f,h=91+n()*103;r(u,0,u,h,1.15),s(u,h-19,3.8),o(u,h,15+n()*11)}e.restore()}for(let l of[27,36])e.lineWidth=l===27?3:1.3,e.strokeRect(l,22,1024-2*l,659-l);let c=new nf(i);return c.anisotropy=4,c}const Gg=`
varying vec3 p,n,v;
void main(){
 p=position;
 n=normalMatrix*normal;
 vec4 q=modelViewMatrix*vec4(position,1.);
 v=-q.xyz;
 gl_Position=projectionMatrix*q;
}`,Wg=`
varying vec3 p,n,v;
uniform float time,bloom,kind,charge;
uniform sampler2D foil;
float sq(float x){return x*x;}
float bell(float q,float r){return exp(-sq(q/r));}
float hash(vec2 uv){return fract(52.982*fract(dot(uv,vec2(.06711,.005837))));}
void main(){
 vec3 N=normalize(n),V=normalize(v);
 if(dot(N,V)<0.)N=-N;
 vec3 R=reflect(-V,N);
 float F=pow(1.-clamp(dot(N,V),0.,1.),2.);
 float light=dot(N,normalize(vec3(-.44,.87,.54)));
 float h=R.y+.14*R.z+.12*R.x;
 float panel=bell(h-.62,.195)+.63*bell(h+.43,.127);
 float sharp=bell(h-.41,.041)+.86*bell(h+.35,.048);
 float slash=bell(R.x-.69+.08*R.y,.13)+.63*bell(R.x+.64,.091);
 float soft=bell(R.x+.53+.18*R.y,.27)+.65*bell(R.x-.31,.19);
 float shine=pow(max(0.,dot(R,normalize(vec3(-.56,.58,.64)))),17.);
 float fleck=hash(floor(gl_FragCoord.xy))-.5;
 vec3 pearl=vec3(1.,.92,.72);
 vec3 gilt=vec3(1.,.665,.258);
 float line=abs(p.x)>abs(p.z)?p.z:p.x;
 float dist=max(abs(p.x),abs(p.z));
 float sweep=bell(p.x+.35*p.y-.97*sin(time*.85),.24);
 vec3 metal=mix(vec3(.274,.111,.023),gilt,.26+.22*light+.17*soft)
        +gilt*(panel*.44+.24*F)+pearl*(.55*sharp+.34*slash+.32*shine+.26*sweep);
 vec3 col=metal;
 if(kind<1.5){
    float cover=step(.5,kind);
    vec2 uv=vec2(.5+line*.5,(p.y+.80)/1.31);
    float pattern=texture2D(foil,uv).a*(1.-cover)*smoothstep(.95,1.,dist);
    float fold=1.-smoothstep(.19,.235,abs(line));
    float seam=exp(-max(0.,.485-p.y)*8.)*(1.-cover);
    float shadow=1.-.42*fold-.51*seam;
    if(cover>.5)shadow=(1.-.55*exp(-length(vec2(p.x*1.75,p.z*2.5))))*(1.-.38*fold);
    float rim=pow(1.-clamp(abs(dot(V,N)),0.,1.),3.);
    float nap=pow(.5+.5*sin(.76*p.x+1.67*p.y+.28*p.z),2.);
    vec3 velour=vec3(.008,.126,.123)+vec3(.007,.192,.143)*(.36+.44*light+.29*nap);
    col=velour*(.86+.53*light+.22*soft)*max(.13,shadow);
    col+=vec3(.073,.183,.19)*rim+.043*panel+.019*soft+fleck*.047;
    col+=vec3(.31,.55,.47)*F*.24;
    col=mix(col,metal*(.89+.18*sweep),min(1.,pattern*1.19));
    if(p.z>.96){
      float dy=p.y+cover*.68;
      float tailShadow=bell(abs(p.x-.036)-.65,.19)*smoothstep(.084,.4,dy);
      float chainShadow=bell(p.x-.054,.214)*bell(dy+.087,.185);
      col*=1.-.52*tailShadow-.33*chainShadow;
    }
    col+=gilt*seam*(.17+.75*charge);
    if(cover>.5)col+=gilt*bell(p.y+.17,.048)*charge*.88;
 }
 if(kind==3.||kind==4.){
    // Warm silk has a broad lobe from the fibres and narrow edge highlights.
    float key=.5+.5*light;
    float sheen=.51*panel+.27*soft+.18*F+.31*shine+.086*sharp;
    float ridge=sin(line*32.)*.31+.5;
    if(kind==4.)sheen+=.23*bell(abs(line)-.146,.012)+.21*ridge+.13*sweep;
    vec3 shadow=vec3(.25,.088,.023),mid=vec3(.94,.581,.185);
    col=mix(shadow,mid,clamp(.17+.32*key+.37*light+.17*soft,0.,1.));
    col=col*(.78+.17*light+.11*panel)+vec3(1.,.83,.54)*sheen;
    col+=vec3(.09,.097,.088)*smoothstep(.43,.88,sheen)+.029*fleck;
    if(kind==4.)col*=1.-.28*bell(p.y-.43,.083);
    if(kind==4.){
       float hem=bell(abs(line)-.156,.008);
       col*=.66+hem*.21-.13*bell(line+.082,.064);
       if(p.z>.98)col*=1.-.51*bell(p.y+.044,.199)*bell(p.x-.025,.286);
    }else col*=.847;
    col+=gilt*charge*.103;
 }
 if(kind==5.){
    vec3 gem=vec3(.39,.012,.064);
    float fire=.5+.5*cos(R.x*16.+R.y*8.3+R.z*4.);
    float depth=.5+.5*cos(R.x*13.-R.y*9.);
    col=gem*(.47+.9*soft)+vec3(.59,.016,.11)*fire*depth
       +vec3(.57,.052,.105)*panel+.13*vec3(.83,.16,.16)*F;
    col+=vec3(1.,.72,.59)*(.9*shine+sharp*.25+.42*pow(fire,10.)*depth);
 }
 if(kind==6.)col=mix(vec3(.57,.46,.33),vec3(.995,.955,.883),.37+.54*light+.27*F)+vec3(.21,.19,.17)*panel;
 if(kind==7.)col=mix(vec3(.35,.15,.032),vec3(1.,.85,.43),.16+.94*charge)*(.73+.32*light+.38*panel);
 if(kind==7. && p.y>.488){
    vec2 st=p.xz-vec2(.0,.26);
    float r=length(st);
    float angle=atan(st.y,st.x);
    float dust=sin(5.*angle+12.*r+time*4.3+sin(2.*angle+time*2.7));
    float mist=.5+.5*sin(34.*r-2.*time+2.6*dust);
    float arm=.5+.5*sin(3.*angle+8.*r+time*2.9+.54*dust);
    float fine=pow(mist,8.)*arm;
    float heat=exp(-r*3.4);
    float edge=max(abs(p.x),abs(p.z));
    float rim=smoothstep(.832,.966,edge);
    col=vec3(.019,.096,.149)+vec3(.08,.19,.35)*arm*mist;
    col+=mix(vec3(.35,.73,1.),vec3(1.,.52,.12),arm)*(.64*fine+.47*pow(arm,5.))*exp(-r);
    col+=vec3(1.,.63,.24)*heat*(3.42+mist*1.4)+vec3(.72,.32,.051)*rim;
    col=mix(col,gilt,step(.948,edge));
 }
 if(kind==8.)col=vec3(1.,.67,.26)*(.73+.21*sin(time*2.1)+charge*.81);
 gl_FragColor=vec4(col*1.,1.);
}`;function Uc(i,e,t,n,r,s,o,a=!1){const c=new ki(n,!1,"centripetal"),l=108,f=24,u=[],h=[],d=[[],[]],g=[[],[]];for(let m=0;m<=l;m++){let p=m/l,w=c.getPoint(p),b=c.getTangent(p),M=r(p,b);M.addScaledVector(b,-M.dot(b)).normalize();const P=b.clone().cross(M).normalize();for(let T=0;T<=f;T++){const S=T/f*2-1,C=w.clone().addScaledVector(M,s(p)*S).addScaledVector(P,o(p,S));if(a&&C.addScaledVector(b,-.134*(1-Math.abs(S))*p**12),u.push(C.x,C.y,C.z),(T===0||T===f)&&d[T?1:0].push(C),(T===2||T===f-2)&&g[T===2?0:1].push(C.clone().addScaledVector(P,.001)),m&&T){let x=m*(f+1)+T;h.push(x-f-2,x-1,x,x,x-f-1,x-f-2)}}}const _=new ht;_.setAttribute("position",new Ze(u,3)),_.setIndex(h),_.computeVertexNormals(),ut(i,_,e);for(let m of d)Fn(i,t,m,.007,108,7);for(let m of g)Fn(i,t,m,.0033,108,5);a||i.userData.hems.push(...d)}function Xg(i,e,t,n){i.userData.hems=[];for(let s of[-1,1]){const o=(l,f,u)=>Fe(l*s,f+(s>0?l*.058:0),u),a=[o(0,.128,-.018),o(.27,.29,-.066),o(.62,.509,-.148),o(.89,.525,-.125),o(1.02,.377,.017),o(.91,.184,.186),o(.62,.112,.261),o(.28,.112,.206),o(.006,.146,.157)];Uc(i,e,t,a,(l,f)=>Fe(0,.52*Qe(l*6.28)+.2,1).applyAxisAngle(f,s*(.78-.88*l)),l=>.119+.173*Math.pow(Math.max(0,Qe(l*Math.PI)),.77),(l,f)=>s*(.026*(1-f*f)+.026*mt(4.82*f+.9*l)*(1-.68*Qe(l*Math.PI))));const c=s<0?[Fe(-.08,.121,.123),Fe(-.38,.07,.42),Fe(-.58,.052,.78),Fe(-.621,.022,.963),Fe(-.65,-.066,1.114),Fe(-.665,-.271,1.171),Fe(-.59,-.51,1.203),Fe(-.62,-.792,1.292)]:[Fe(.083,.099,.131),Fe(.31,.089,.42),Fe(.56,.054,.79),Fe(.615,.041,.962),Fe(.638,-.062,1.12),Fe(.625,-.232,1.168),Fe(.711,-.46,1.201),Fe(.824,-.64,1.166)];Uc(i,e,t,c,(l,f)=>Fe(1,0,0).applyAxisAngle(f,s*(.38*Qe(5.7*l)-.24*l)),l=>.104+.086*Qe(l*1.91),(l,f)=>.025*mt(4.83*f+l*2.75)+.022*(1-f*f),!0)}const r=ut(i,new ms(.347,.363,.406,6,.117),e,0,.168,.103);r.rotation.z=-.131;for(let s of[-1,1]){const o=[];for(let a=0;a<=48;a++){let c=$t*a/48;o.push(Fe(.13*s+.022*mt(c),.172+.172*mt(c),.11+.198*Qe(c)))}Fn(i,t,o,.008,48)}for(let s=0;s<12;s++){let o=$t*s/12;ut(i,new mi(.022,10,8),t,Qe(o)*.095,.177+mt(o)*.095,.325)}ut(i,new mi(.084,24,18),n,0,.177,.335)}function qg(i,e,t,n){for(let f of[-1,1]){const u=[Fe(0,.297,.19),Fe(f*.236,.244,.72),Fe(f*.174,.221,1.054),Fe(f*.145,.116,1.107),Fe(f*.062,-.26,1.126),Fe(0,-.429,1.135)];Fn(i,e,u,.009,64,8);const h=new ki(u);for(let d=0;d<15;d++){const g=h.getPointAt(.18+.79*d/14);ut(i,new mi(d%3?.014:.02,10,8),d%3?e:n,g.x,g.y,g.z)}}for(let f=0;f<2;f++)ut(i,new gi(.048,.012,8,24),e,0,-.432-f*.061,1.139+f*.013).rotation.y=f*.74;const r=(f,u,h)=>Fe(.214*u*Qe(f)**3,-.673+.211*u*(13*mt(f)-5*mt(2*f)-2*mt(3*f)-mt(4*f)+2)/16,1.157+h),s=(f,u)=>Array.from({length:65},(h,d)=>r(d*$t/64,f,u));Fn(i,e,s(1.064,.028),.023,96,9),Fn(i,e,s(.994,.059),.009,96,7);const o=new ki(s(1.092,.046));for(let f=0;f<34;f++){let u=o.getPointAt(f/34);ut(i,new mi(.0123,8,6),n,u.x,u.y,u.z)}let a=[];const c=(...f)=>f.forEach(u=>a.push(...u.toArray()));for(let f=0;f<24;f++){let u=f*$t/24,h=(f+1)*$t/24;const d=r(u,.985,.045),g=r(h,.985,.045),_=r(u+.04,.76,.109),m=r(h+.04,.76,.109),p=r(u,.49,.141),w=r(h,.49,.141);c(d,g,_),c(_,g,m),c(_,m,p),c(m,w,p),c(p,w,Fe(0,-.685,1.301))}const l=new ht;l.setAttribute("position",new Ze(a,3)),l.computeVertexNormals(),ut(i,l,t)}function Yg(i){const e=It(i),t=It(e),n=It(e,0,.68,0),r=Hg(),s={value:0},o=Array.from({length:9},(w,b)=>new Dt({uniforms:{time:An,bloom:as,kind:{value:b},foil:{value:r},charge:s},side:rn,vertexShader:Gg,fragmentShader:Wg})),[a,c,l,f,u,h,d,g,_]=o,m=(w,b,M,P,T,S,C,x,v=.016)=>ut(w,new ms(M,P,T,3,v),b,S,C,x);m(t,a,2,1.285,2,0,-.16,0,.057),m(t,g,1.965,.039,1.965,0,.481,0,.018),m(t,l,1.995,.04,1.995,0,-.773,0,.019),m(t,_,2.003,.022,2.003,0,.473,0,.01),m(n,c,2.092,.385,2.092,0,.004,0,.046),m(n,l,2.095,.038,2.095,0,-.161,0,.016),m(n,l,2.096,.013,2.096,0,-.111,0,.006),m(n,l,2.098,.015,2.098,0,.158,0,.007),m(n,g,2.027,.022,2.027,0,-.189,0,.009);for(const[w,b,M,P]of[[t,1,1.29,-.162],[n,1.046,.39,.004]])for(let T of[-1,1]){m(w,u,.366,M,.035,0,P,T*(b+.011)),m(w,u,.035,M,.366,T*(b+.011),P,0);for(let S of[-1,1])m(w,l,.009,M,.011,S*.158,P,T*(b+.029),.004),m(w,l,.011,M,.009,T*(b+.029),P,S*.158,.004)}m(n,u,.365,.032,2.125,0,.205,0),m(n,u,2.125,.034,.365,0,.202,0),qg(n,l,h,d),jn(t),jn(n);const p=It(n,0,.24,0);return Xg(p,f,l,d),jn(p),{root:e,base:t,lid:n,knot:p,charge:s,foil:r}}const Ic=`
float edgeAt(vec3 pt) {
  float weave=.067*sin(9.*pt.x+4.*pt.z)*cos(7.*pt.y-3.*pt.x)+.041*sin(21.*pt.z+6.*pt.y);
  return .36*pt.y + .21*pt.x -.08*pt.z + weave;
}`;function Zg(i){let e=2102;const t=()=>(e=e*16807%2147483647)/2147483647,n={value:800},r=[];for(const[s,o]of[i.base,i.lid,i.knot].entries()){const a={value:0},c=[],l=[];for(const d of o.children){if(!d.isMesh)continue;const g=d.material.clone();g.uniforms.foil=d.material.uniforms.foil,g.uniforms.charge=d.material.uniforms.charge,g.uniforms.time=d.material.uniforms.time,g.uniforms.bloom=d.material.uniforms.bloom,g.uniforms.dissolve=a,g.fragmentShader=`uniform float dissolve;
`+Ic+g.fragmentShader.replace("gl_FragColor=vec4(col*",`
        float band=edgeAt(p)-dissolve;
        float grain=fract(sin(dot(floor(p*88.),vec3(3.657,7.918,35.14)))*562.21);
        if(band<grain*.083)discard;
        col=mix(col,vec3(1.,.61,.18),.54*(1.-smoothstep(.02,.17,band)));
        col+=vec3(1.,.47,.076)*1.14*(1.-smoothstep(.0,.095,band-grain*.05));
        gl_FragColor=vec4(col*`),d.material=g;const _=d.geometry.attributes.position;let m=new F,p=m.clone(),w=m.clone(),b=m.clone();for(let M=0;M<_.count;M+=3){m.fromBufferAttribute(_,M),p.fromBufferAttribute(_,M+1).sub(m),w.fromBufferAttribute(_,M+2).sub(m);let P=Math.floor(b.crossVectors(p,w).length()*(s===2?414:205)+t());for(;P-- >0;){let T=Math.sqrt(t()),S=t();b.copy(m).addScaledVector(p,T*(1-S)).addScaledVector(w,T*S),c.push(b.x,b.y,b.z),l.push(t(),t(),t())}}}const f=new ht;f.setAttribute("position",new Ze(c,3)),f.setAttribute("seed",new Ze(l,3));const u=new Dt({uniforms:{res:n,clock:a},transparent:!0,depthWrite:!1,blending:Jn,blendSrc:Tn,blendDst:Wt,blendSrcAlpha:Kn,blendDstAlpha:Wt,vertexShader:Ic+`
      attribute vec3 seed;
      uniform float res,clock;
      varying vec4 tint;
      void main(){
        float d=clock-edgeAt(position)+.045;
        float t=max(0.,d);
        vec3 p=position;
        float phi=seed.x*6.28+1.3*t;
        vec4 mv=modelViewMatrix*vec4(p,1.);
        float spread=t*(.57+seed.z*.88);
        mv.x+=spread*sin(phi);
        mv.z+=spread*cos(phi);
        float swirl=smoothstep(.0,1.49,t);
        mv.x+=sin(4.*t+p.y*1.55)*swirl*1.01;
        mv.x*=1.-.62*swirl;
        mv.y+=t*(.36+seed.y*1.24)+t*t*1.66;
        gl_Position=projectionMatrix*mv;
        gl_PointSize=clamp(res*(.023+.065*pow(seed.y,5.))/(-mv.z),1.,20.);
        float light=smoothstep(-.029,.091,d)*(1.-smoothstep(.19,.79+seed.x*.59,d));
        tint=vec4(mix(vec3(1.,.39,.06),vec3(1.,.93,.6),seed.y),light*(.15+.32*seed.z));
        if(light<.002)gl_Position=vec4(2.,2.,2.,1.);
      }`,fragmentShader:`varying vec4 tint;void main(){
        float r=length(gl_PointCoord*2.-1.);
        gl_FragColor=vec4(tint.rgb,tint.a*(1.12*exp(-r*4.)+.67*(1.-smoothstep(.08,.43,r))));
      }`}),h=new ji(f,u);h.frustumCulled=!1,h.renderOrder=3,o.add(h),r.push({layer:s,obj:h,clock:a})}return(s,o)=>{n.value=o;for(const{layer:a,clock:c,obj:l}of r)c.value=a===0?(s-2.16)*1.48:(s-1.49)*1.47,l.visible=c.value>-.89&&c.value<2.34}}function jg(i,e){const t=document.createElement("canvas");t.width=720,t.height=820;const n=t.getContext("2d",{willReadFrequently:!0});n.scale(2,2),n.fillStyle=n.strokeStyle="#fff",n.lineCap=n.lineJoin="round";let r=[];function s(h,d){const g=n.getImageData(0,0,720,820).data;for(let _=0;_<820;_++)for(let m=0;m<720;m++){let p=g[(720*_+m)*4+3];p&&e()<h*p/255&&r.push([m*.5,_*.5,d,e(),e()])}n.clearRect(0,0,360,410)}const o=i?["M87 236 Q117 240 119 259 Q104 282 100 290 L109 314 Q101 344 105 372 L114 387 L99 387 Q96 381 97 375 L93 320 Q82 299 78 273Z","M186 240 C205 244 237 253 254 267 Q257 270 253 277 L222 323 L212 332 L207 319 L218 313 L239 275 Q220 272 198 270 L186 281Z"]:["M88 238 L129 252 L103 290 L124 320 L132 376 L142 389 L127 389 L124 379 L112 325 Q87 302 80 276Z","M184 251 L221 248 L226 303 L220 322 L222 375 L233 389 L217 389 L214 381 L211 321 L205 306Z"],a=i?"M177 245 C177 265 189 282 194 302 Q200 311 199 319 L207 372 L205 380 L209 390 L225 390 L215 375 L209 321 Q214 312 209 301 Q216 273 222 247 Z":"M167 247 C171 263 178 282 178 307 L183 316 L174 376 L175 387 L190 389 L182 375 L194 319 L199 312 L207 245Z",c=i?"M58 223 Q47 241 62 268 L47 310 Q40 322 39 331 L27 375 L26 385 L29 390 L42 390 L35 377 L55 330 Q68 307 95 286 Q127 262 117 227Z":"M60 221 Q49 232 64 276 Q65 295 47 313 L45 324 L20 378 L20 390 L35 390 L29 379 L58 327 Q76 302 95 291 C118 273 123 243 109 229Z",f=[...o,a,c,"M60 240 Q52 209 88 203 C109 196 139 211 172 199 C190 193 200 172 215 154 Q232 133 237 119 Q233 107 244 98 Q249 88 266 90 L290 86 Q300 83 306 78 Q312 76 315 84 L311 94 L295 104 L277 119 Q269 131 255 128 C242 159 249 208 227 246 Q216 265 199 271 C171 281 135 259 111 270 L91 278 Q66 280 60 240Z","M246 105 Q211 109 199 78 Q229 80 246 105Z","M252 97 Q232 85 235 60 Q256 74 252 97Z","M66 230 Q36 223 29 195 Q48 201 54 207 L71 219Z"];for(const h of f)n.fill(new Path2D(h));n.globalCompositeOperation="destination-out",n.fill(new Path2D("M259 104 Q266 98 272 102 Q266 110 259 104Z")),n.globalCompositeOperation="source-over",s(.128,0);for(const h of f)n.stroke(new Path2D(h));s(.42,1);const u=["M60 217 C129 187 172 261 230 166 Q246 139 249 122 M75 212 Q110 223 117 260 M69 243 Q78 258 65 287 M221 251 Q190 234 223 174 M252 126 Q263 122 267 111 M276 110 L298 99 M298 87 Q306 91 312 85","M69 222 C115 221 137 278 201 253 Q221 241 235 208 M99 238 Q86 260 78 266 M175 203 Q140 232 150 252 M210 81 L235 101 M238 112 Q251 100 259 99 M245 161 Q224 171 205 157","M209 161 Q218 184 244 178 M207 164 Q218 187 243 182 M235 182 l3 9 l-6 6 l-3 -10 Z"];n.lineWidth=.85;for(const h of u)n.stroke(new Path2D(h));for(let h=0;h<28;h++)n.beginPath(),n.arc(81+e()*88,210+e()*27,.45+e()*1.45,0,Math.PI*2),n.fill();if(s(.51,2),i){const h=[[3.4,"M244 98 C238 68 194 70 158 57 Q124 45 119 15 M249 94 Q231 62 210 50 Q188 37 186 9"],[2.1,"M181 64 Q140 35 147 12 M157 55 Q119 54 100 33 M205 69 Q175 51 177 27 M231 82 Q207 68 208 32 M213 51 Q213 22 230 7 M237 76 Q226 45 244 27 M246 90 Q244 62 272 47"],[1.6,"M153 37 Q131 27 132 13 M123 50 L103 48 M166 53 Q155 24 166 16 M184 46 Q176 44 169 31 M201 43 Q187 39 189 28 M213 34 Q206 23 211 11 M228 67 Q211 54 220 38 M235 52 Q228 37 233 24 M250 71 Q250 53 259 40 M261 56 L279 50"]];for(const[d,g]of h)n.lineWidth=d,n.stroke(new Path2D(g));s(.61,3)}for(let[h,d]of[[265,103],[310,81],[233,192],[200,80],[178,201],[71,212],[111,238],[219,234],...i?[[119,15],[147,12],[181,64],[210,51],[259,40],[230,8],[166,16]]:[]])r.push([h,d,4,e(),e()]);return r}function Jg(i){let e=14147;const t=()=>(e=e*16807%2147483647)/2147483647,n={time:An,ratio:{value:1},pixels:{value:1},wave:{value:0},power:{value:0},sky:{value:-10},dim:{value:1},pan:{value:0},base:{value:0},glide:{value:0},halo:{value:0}};function r(f,u,h=-4){const d=new ht;d.setAttribute("position",new Ze(f.flatMap(m=>m.slice(0,3)),3)),d.setAttribute("other",new Ze(f.flatMap(m=>m.slice(3)),3));const g=new Dt({uniforms:n,transparent:!0,depthWrite:!1,blending:Jn,blendSrc:Tn,blendDst:Wt,blendSrcAlpha:Kn,blendDstAlpha:Wt,vertexShader:`uniform float ratio,pixels,time,wave,power,sky,dim,pan,base,glide,halo;
      attribute vec3 other;
      varying vec4 dye;
      varying float spike;
      const vec3 honey=vec3(1.,.5,.115), pearl=vec3(1.,.88,.62), sapphire=vec3(.22,.51,1.);
      const float pi=3.14159265;
      float sq(float x){return x*x;}
      float rnd(float a){return fract(sin(a*54.392)*9274.52);}
      void main(){
        float a=position.x,b=position.y,c=position.z,d=other.x,e=other.y,f=other.z;
        float alpha=1.,size=2.;
        vec2 p=vec2(0.);
        vec3 color=pearl;
        spike=0.;
        ${u}
        gl_Position=vec4(2.*p.x/ratio,1.-p.y*2.,.998,1.);
        gl_PointSize=clamp(size*pixels*.0011,1.,94.);
        dye=vec4(color,alpha);
        if(alpha<.002)gl_Position=vec4(3.,3.,3.,1.);
      }`,fragmentShader:`varying vec4 dye;varying float spike;
      void main(){
        vec2 q=abs(gl_PointCoord*2.-1.);
        float r=length(q);
        float light=.94*exp(-4.1*r)+.61*(1.-smoothstep(.05,.42,r));
        if(spike>.5)light=exp(-r*5.2)+exp(-r*21.)+exp(-min(q.x,q.y)*47.)*(1.-r);
        if(spike>1.5)light=exp(-5.*r*r);
        gl_FragColor=vec4(dye.rgb,min(1.,light*dye.a*(1.-smoothstep(.8,1.,r))));
      }`}),_=new ji(d,g);return _.frustumCulled=!1,_.renderOrder=h,i.add(_),_}const s=r([1,-1].flatMap(f=>jg(f===1,t).map(u=>[...u,f])),`
    float stag=step(0.,f);
    float width=smoothstep(1.02,1.92,ratio);
    float sc=mix(.00051,.000924,width)*mix(.88,1.,stag);
    float x=(a-165.)*sc;
    float y=(b-390.)*sc;
    float phi=2.3*stag+time*.83;
    float head=1.-smoothstep(120.,216.,b);
    float look=head*(.042*sin(phi)+.065*sin(phi*.49)+(.5-stag)*.29);
    vec2 neck=vec2(231.-165.,159.-390.)*sc;
    vec2 pt=mat2(cos(look),sin(look),-sin(look),cos(look))*(vec2(x,y)-neck)+neck;
    float sweep=smoothstep(-.51,.72,wave-1.+b*.0025-.17*d);
    float drift=(1.-sweep);
    float shore=base+.026*stag-.019;
    float offset=.275*ratio+.029+.008*sin(pan*2.+stag);
    p=vec2(f*(pt.x-offset),shore+pt.y);
    p.y+=sin(time*1.74+x*11.+stag)*.0019*(1.-smoothstep(260.,390.,b));
    p.x+=drift*(d-.67)*.47*f;
    p.y+=drift*(.15*e+.18);
    float blink=.5+.5*cos(time*(1.4+2.3*e)+d*764.);
    float beam=exp(-sq((fract(time*.12+stag*.39)*1.6-.26-b*.0022-a*.0006)*12.));
    color=mix(honey,pearl,e*.75+.21*beam);
    color=mix(color,vec3(.54,.77,1.),(1.-stag)*.38*(1.-d));
    alpha=(.38+.68*blink+.67*beam)*sweep*power;
    size=1.55+pow(e,4.)*3.63;
    if(c<.5){alpha*=.52;size*=1.06;}
    if(c>2.5){alpha*=1.1;size+=.38;}
    alpha*=mix(.82,1.,stag);
    if(c>3.5){spike=1.;size=12.+15.*blink;alpha*=1.42;}
    if(c<.5&&d>.96){size=16.;alpha*=.072;spike=2.;}
  `),o=f=>Array.from({length:f},()=>[t(),t(),t(),t(),t(),t()]),a=r(o(47400),`
    float side=step(.5,a)*2.-1.;
    float u=fract(2.*a);
    float x=u*ratio*.57;
    float lane=floor(b*4.);
    float loose=pow(abs(fract(b*4.)*2.-1.),3.);
    float v=fract(c+.046*time);
    
    
    float lift=.015+.14*pow(u,3.)*(1.3+.75*sin(8.*u+lane+time*.21+side));
    float height=base+.032*sin(7.*u+time*.23+lane*.54)-lift*(.53+.26*lane);
    float stage=1.-smoothstep(.079,.248,abs(u-.523));
    float pad=base+(.5-.5*side)*.026-.018;
    height=mix(height,pad+.004*sin(u*28.+time*.53+side)+.004*lane,stage*.94);
    float ribbon=pow(.5+.5*sin(18.*u+lane+.47*time+side),3.);
    if (lane==3.) height=base-.012+.046*sin(10.*u+side+time*.19)-.28*pow(u,3.);
    if (lane==2.) height=base+.017+.036*cos(9.*u+.3*time+side)-.159*pow(u,4.);
    height+=loose*(e-.5)*(.031+u*.083)+.003*sin(30.*u+e*4.);
    height-=pow(v,7.)*.18*loose;
    p=vec2(side*x,height);
    float glint=pow(.5+.5*sin(31.*u+time*1.56+lane),5.);
    float flick=.5+.5*sin(time*(1.31+2.*f)+e*217.);
    size=1.78+3.94*pow(f,6.)+glint*1.35;
    color=mix(honey,pearl,d*.88);
    if(lane==0.||lane==3.)color=mix(sapphire,vec3(.59,.91,1.),e);
    alpha=(.32+.64*flick+.26*glint)*(.59+.39*loose)*smoothstep(.063,.394,u)*sin(v*pi)*glide*(1.62+1.23*ribbon);
    if(f>.996){spike=1.;size=15.;}
  `),c=r(o(52600),`
    float wide=smoothstep(.64,1.47,ratio);
    float slot=floor(a*6.);
    float side=mod(slot,2.)*2.-1.;
    float local=sky-slot*.891-.24*mod(slot,2.);
    float run=floor(local/5.346);
    float age=local-run*5.346;
    float key=slot+run*6.+27.;
    float style=mod(key,5.);
    float orb=rnd(key);
    float xx=mix(.372+.045*orb,.175+.194*orb,wide);
    float yy=mix(.224,.174,wide)+.113*rnd(key+9.);
    float scale=mix(.067,.109,wide)+(.044+.025*wide)*rnd(key+28.);
    vec2 o=vec2(side*ratio*xx,yy);
    float ray=floor(b*81.);
    float theta=(ray+.39*rnd(ray+key))*6.2831853/81.+key;
    float q=rnd(ray*3.91+key);
    float r=.32+.73*sqrt(q);
    float delay=pow(c,1.37)*(.71+.56*rnd(ray+14.));
    float t=max(0.,age-.74-delay);
    float k=1.-exp(-t*(2.48-.67*q));
    float z=.5+.5*sin(12.*t+88.*d);
    float gravity=style==1.?.251:.106;
    float fall=gravity*t*t;
    vec2 dir=vec2(cos(theta),sin(theta));
    if(style==2.)r=mix(.42,1.,step(.27,q));
    if(style==3.)r=.18+.95*q;
    if(style==4.)dir.x*=.8;
    p=o+(dir*r*k+vec2(.056*t*t,fall)+vec2(e-.5,d-.5)*(.014+.069*t)*c)*scale;
    float end=1.46+1.19*q;
    float hot=pow(1.-c,5.);
    float light=smoothstep(.012,.24,t)*(1.-smoothstep(end-.72,end,t));
    color=mix(honey,pearl,q*.88+hot*.11);
    if(style==0.||style==2.)color=mix(sapphire,vec3(.65,.92,1.),q);
    if(style==3.)color=mix(vec3(1.,.29,.19),pearl,q);
    if(style==4.)color=mix(vec3(.65,.44,1.),pearl,q);
    size=2.59+3.82*pow(f,5.)+hot*1.91;
    alpha=light*(.44+.76*z)*(.42+1.21*hot+.42*q)*(1.-c*.69);
    if(f>.986){size=10.;spike=1.;}
    if(f<.052){size=12.;spike=2.;alpha*=.079;}
    if(e<.007){
       p=o;size=80.;spike=2.;
       alpha=.016*exp(-abs(age-.789)*10.);
    }
    if(age<.74){
      float path=age/.74-.42*c;
      p=o+vec2(.035*side*sin(path*pi),(.69-yy)*sq(1.-path));
      p+=vec2(e-.5,d-.5)*.008;
      size=2.66+4.94*hot;
      alpha=step(.956,b)*smoothstep(0.,.27,path)*(.18+.82*hot)*(.36+.39*z);
      color=mix(honey,pearl,c);
    }
    alpha*=dim*mix(.25,1.02,wide)*smoothstep(0.,.15,local)*(1.-smoothstep(3.27,3.85,age));
  `,-6),l=r(o(16800),`
    float side=step(.5,a)*2.-1.;
    float wide=smoothstep(.47,1.42,ratio);
    float strand=floor(c*4.);
    float theta=6.2831853*b+.082*time+strand*.785;
    float flow=fract(d+.035*time);
    float noise=(fract(c*4.)-.5);
    float scatter=.009+.068*pow(abs(noise*2.),4.);
    float flick=.42+.58*pow(.5+.5*sin(4.*time+f*224.),3.);
    float spread=.019*sin(theta*4.+time*.18+strand*.64);
    float radius=.217+.039*wide+strand*.009+noise*scatter+spread;
    p=vec2(cos(theta)*radius,.438+sin(theta)*radius*1.22);
    float tail=.5+.5*sin(theta*4.+time*.49+strand*.55);
    size=1.98+pow(e,6.)*3.1;
    color=mix(honey,pearl,e);
    alpha=(.24+.79*tail)*flick*halo;
    if(fract(a*2.)>.42){
      float x=fract(b+.014*time);
      float v=.54+.136*sin(x*5.71+strand*.4+time*.3)+.029*cos(9.*x+time*.27+side);
      p=vec2((.102+ratio*x*.46)*side,v+scatter*noise*1.64);
      size+=1.62*e;
      alpha*=smoothstep(.0,.31,x)*(.75+wide*.98);
      if(strand==1.) color=mix(sapphire,pearl,e);
    }
    if(f>.991){size=17.;spike=1.;alpha*=1.6;}
  `,7);return l.material.depthTest=!1,(f,u,h,d)=>{var p,w,b,M;const g=(P,T,S)=>Ni.smoothstep(S,P,T),_=g(1.07,1.42,h),m=(1-g(0,1.62,((p=f.depart)==null?void 0:p.start)??f.letter)*(1-g(.46,.98,((w=f.depart)==null?void 0:w.k)||0)))*(1-.68*g(1,3,f.show)*(1-g(19,22,f.show)))*(1-g(1.12,1.55,f.zoom));n.halo.value=g(2.88,5.19,((b=f.depart)==null?void 0:b.start)??f.letter)*(1-g(.12,.72,((M=f.depart)==null?void 0:M.k)||0)),l.visible=n.halo.value>.003,n.ratio.value=h,n.pixels.value=u,n.pan.value=f.turn,n.wave.value=f.a-7.3,n.base.value=d-.05,n.power.value=_*m*(1-.68*f.wings),n.glide.value=m*(.16+.84*g(.54,1.51,h))*(1-.53*f.wings)*(.76-.37*g(1,3,f.a)+.36*g(4.8,8,f.a)),n.sky.value=f.festival??-1,n.dim.value=m*(1-.66*f.wings)*(1-g(0,1.3,f.show)*(1-g(19,22,f.show))),s.visible=f.a>7&&n.power.value>.01,c.visible=n.sky.value>0&&n.dim.value>.01,a.visible=n.glide.value>.02;for(const P of[a,c])P.geometry.setDrawRange(0,Math.floor(P.geometry.attributes.position.count*(f.low?.58:1)))}}function Kg(i){const e=new Di;i.add(e);const t={time:An,clock:{value:0},power:{value:1},rush:{value:0},spin:{value:0},res:{value:0},on:{value:0},aspect:{value:1},age:{value:0},yaw:{value:0},fest:{value:0}},n=[];function r(c,l,f=2){const u=new ht,h=new Float32Array(c*3);for(let _=0;_<h.length;_++)h[_]=$e();u.setAttribute("position",new Zt(h,3));const d=new Dt({uniforms:t,transparent:!0,depthWrite:!1,blending:Jn,blendSrc:Tn,blendDst:Wt,blendSrcAlpha:Kn,blendDstAlpha:Wt,vertexShader:`
    uniform float clock,time,power,rush,spin,res,on,aspect,age,yaw,fest;
    const float TAU=6.2831853;
    const vec3 amber=vec3(1.,.54,.146),frost=vec3(.13,.81,1.),pearl=vec3(1.,.918,.68);
    varying vec4 dye;
    varying float spark;
    vec3 polar(float theta,float r,float y){return vec3(sin(theta)*r,y,cos(theta)*r);}
    float sq(float x){return x*x;}
    float gaussian(float x){return exp(-x*x);}
    void main(){
     float a=position.x,b=position.y,c=position.z;
     float d=fract(413.8*c+b*213.),e=fract(113.2*b+a*73.);
     float flick=.56+.43*sin(54.*a+time*(1.8+3.*c));
     float intensity=1.,size=2.;vec3 p=vec3(0.),color=pearl;
     spark=0.;
     ${l}
     vec4 mv=modelViewMatrix*vec4(p,1.);
     gl_Position=projectionMatrix*mv;
     gl_PointSize=clamp(size*res*.014/max(1.,-mv.z),1.,48.);
     dye=vec4(color,intensity*power);
     if(dye.a<.008)gl_Position.w=-1.;
    }`,fragmentShader:`varying vec4 dye;varying float spark;
    void main(){
      vec2 d=abs(gl_PointCoord*2.-1.);float r=length(d);
      float light=.82*exp(-r*3.8)+.61*(1.-smoothstep(.05,.42,r));
      if(spark>.1)light+=spark*(1.-smoothstep(.04,.095,min(d.x,d.y)))*(1.-r);
      gl_FragColor=vec4(dye.rgb,dye.a*light*(1.-smoothstep(.72,1.,r)));
    }`}),g=new ji(u,d);return g.renderOrder=f,g.frustumCulled=!1,e.add(g),n.push([g,c]),g}r(6900,`
 float r=3.3+12.*b;
 float phi=a*TAU+.019*time+.017*sin(c*78.+time*.23);
 float life=fract(c+time*(.008+.033*d));float ht=life*9.;
 p=polar(phi,r,ht);
 size=.88+3.7*pow(e,5.);
 intensity=.74*(.26+.74*flick)*sin(life*3.14);
 color=mix(frost,pearl,smoothstep(.17,.63,d));
 if(e>.984){size=13.;spark=.85;intensity*=flick;}
 `),r(21200,`
 float arm=floor(a*5.);
 float off=fract(a*5.)-.5;
 float distance=pow(b,.74);
 float rad=1.62+distance*4.94;
 float theta=arm*1.2566+3.86*distance+.114*time+.31*spin;
 float ripple=sin(3.*theta+rad*2.1+time*.9);
 float t=fract(c+time*.065);
 float swell=pow(t,6.)*(1.09+.42*rush);
 float glow=gaussian((distance-fract(time*.123))/.074);
 float wave=gaussian((rad-.75-3.9*age)*4.)*step(0.,age);
 float edge=pow(abs(off)*2.,3.);
 theta+=off*(.083+edge*.52+distance*.15);
 float h=.027+.043*ripple+.13*edge*d+.11*abs(off)+swell*(.18+edge)*(.17+1.6*rush);
 p=polar(theta,rad+.16*ripple+.19*wave,h+.22*wave);
 color=mix(frost,amber,step(.52,fract(arm*.38+.34*d)));
 if(wave>.03)color=mix(color,pearl,wave);
 size=2.1+3.48*pow(e,3.)+wave*3.;
 intensity=(.38+flick*.96+.84*wave+glow*.89)*(1.-smoothstep(.12,1.,distance))*(.8+.45*rush);
 intensity*=1.-smoothstep(-.2,1.54,dot(p.xz,vec2(-sin(yaw),cos(yaw)))-1.7);
 `,2);const s=r(45800,`
 float side=step(.5,a)*2.-1.;
 float f=fract(2.*a),row=floor(f*20.)/19.;
 float along=pow(b,.71);
 float sweep=smoothstep(.0,1.28,age);
 float breakUp=smoothstep(3.92,6.74,age);
 float arc=fract(f*20.)-.5;
 float plume=sin(3.14159*along);
 float flutter=.23*sin(time*2.-along*2.2+row*1.42);
 float len=mix(2.82,5.63,smoothstep(.49,1.5,aspect));
 float fx=.08+along*(.53+.47*pow(row,.69));
 float fy=2.68+along*(-1.37+5.22*row)+sin(along*5.64)*(.36+.81*row)+flutter*along-.28*sin(row*3.14)*along;
 float depth=-.28-1.64*plume+.68*row+.28*sin(row*12.+along*4.);
 float width=(.02+.072*plume)*arc;
 fx+=width*.32;fy+=width*.82;
 float envelope=sin(along*2.9+.06);
 float advance=fract(c+time*(.22+d*.05));
 float stream=pow(1.-abs(advance-.5)*2.,4.);
 float edge=pow(abs(arc*2.),3.);
 float thin=smoothstep(.72,.99,c);
 fx+=.11*thin*(d-.5);fy+=thin*(e-.5)*.61;
 vec3 q=vec3(fx*len*side,fy,depth+width+thin*(e-.5));
 q.x*=.05+.95*sweep;
 q.y=mix(4.03,q.y,sweep);
 q+=breakUp*vec3((.61+e*2.2)*side,d*5.8-2.,(b-.5)*4.);
 q.z-=.76;
 p=vec3(cos(yaw)*q.x-sin(yaw)*q.z,q.y,sin(yaw)*q.x+cos(yaw)*q.z);
 color=mix(vec3(.19,.36,1.),vec3(.27,.95,1.),row);
 color=mix(color,amber,.99*smoothstep(.66,.99,along)+.125*sin(24.*row));
 color+=pearl*(.54*stream+.32*(1.-edge));
 float spine=exp(-abs(arc)*10.);
 float sparkWave=pow(.5+.5*cos(along*12.-age*5.-row*3.),7.);
 color+=pearl*(spine*.46+sparkWave*.3);
 size=2.11+3.3*pow(d,4.)+1.64*stream+spine*1.4+sparkWave*1.13;
 size*=mix(.73,1.1,smoothstep(.5,1.39,aspect));
 intensity=mix(.73,1.,smoothstep(.52,1.1,aspect))*(.6+.41*flick+.86*stream)*(.8+.46*edge)*sweep*(1.-breakUp)*smoothstep(-.13,.12,age*.89-along);
 if(e>.995){spark=.82;size=12.;}
 `,3);r(8400,`
 float u=fract(b+.092*time);
 float rad=1.69+3.7*pow(u,1.7)+.026*(c-.5);
 float theta=a*TAU;
 float point=pow(.5+.5*sin(theta*6.+time*1.7-u*9.),5.);
 float ring=exp(-abs(sin(u*3.14159265*3.))*11.);
 p=polar(theta,rad,.021+abs(sin(theta*12.+time))*.011);
 size=2.34+2.68*d;
 intensity=(.082+.67*ring+.24*point)*flick*(1.-smoothstep(.39,1.,u));
 color=mix(frost,pearl,point+.22);
 `,2);const o=r(12580,`
 float phase=max(0.,age-.47*d);
 float k=1.-exp(-phase*1.64);
 float az=floor(a*151.)/151.*TAU+(e-.5)*.024*k;
 float lat=sin(floor(151.*a)*13.)*.92+.047*(b-.5);
 float r=(.91+4.5*pow(c,.85))*k;
 p=polar(az,r*cos(lat),5.91+r*sin(lat)-.64*phase*phase);
 color=mix(amber,frost,step(.62,e));size=1.63+4.63*pow(e,6.);
 intensity=smoothstep(0.,.14,phase)*(1.-smoothstep(.82,2.8,phase))*(.43+.64*flick);
 `,4),a=r(14800,`
 float n=step(.5,c),u=fract(c*2.);
 float phase=fract(a+time*.142);
 float angle=phase*8.65+3.14159*n+.89*spin+time*.64;
 float w=pow(abs(b-.5)*2.,3.);
 float r=2.08+phase*.94+.3*sin(angle*2.)+w*(e-.5)*.93;
 float y=.24+4.86*phase+.66*sin(angle+.3)+w*(d-.5);
 p=polar(angle,r,y);
 intensity=rush*(.86+.56*flick)*sin(phase*3.14159);
 size=2.61+pow(u,6.)*5.;
 color=mix(vec3(.12,.57,1.),vec3(.55,1.,.995),u);
 `,3);return(c,l,f,u)=>{let h=c.t-c.surge;c.show>0&&(h=c.show-1),c.demo!==void 0&&c.demo>=0&&(h=c.demo),t.age.value=h,t.power.value=u,t.rush.value=c.rush,t.spin.value=c.twirl,t.yaw.value=c.turn,t.res.value=l,t.aspect.value=f.aspect,e.visible=c.a>4.6&&u>.01,t.power.value*=Math.min(1,Math.max(0,(c.a-4.6)/2.1)),s.visible=h>=0&&h<6.75,o.visible=h>=0&&h<3.36,a.visible=c.rush>.006;for(let[d,g]of n)d.geometry.setDrawRange(0,Math.floor(g*(c.low?.52:1)))}}const Sf=`
float ease5(float u){
  u=clamp(u,0.,1.);
  return u*u*u*(10.+u*(-15.+6.*u));
}
float front(float t){return 1.-smoothstep(.88,2.84,t);}
float unfoldAt(float t,float x){
  return ease5((t-3.95-.31*(1.-x))/2.12);
}
float phaseAt(float t,float x,float arm){
  float disc=smoothstep(1.72,3.46,t);
  float lift=unfoldAt(t,x);
  return arm*PI+.74+1.6*(t-3.1)-mix(6.12,10.21,disc)*x
        +4.46*(1.-x)*lift+.36*sin(1.61*t-.9);
}
// Return angle, radius and height. Keep the two strands separated as
// the torus unfolds. Taking the short Cartesian path would cut the core.
vec3 pathAt(float t,float x,float arm,float wide){
  float disc=ease5((t-1.7)/1.89);
  float lift=unfoldAt(t,x);
  float th=phaseAt(t,x,arm);
  float bellows=1.-.095*bell((t-4.03)*4.)+.074*bell((t-4.55)*3.6);
  float rJet=.17+(.89+wide*.91)*sin(PI*pow(max(0.,1.-x),.93))+.27*(1.-x);
  float rDisc=(.19+pow(x,1.09)*(1.94+wide*2.17))*bellows;
  float rCone=.117+2.066*pow(x,.87);
  float r=mix(mix(rJet,rDisc,disc),rCone,lift)+.18*sin(PI*lift);
  float yJet=mix(origin.y,6.47,1.-x)+.42*sin(x*PI);
  float yDisc=4.56+r*(.235*sin(th)-.57*cos(th));
  float yCone=.42+5.33*(1.-x)+.046*sin(th*2.);
  return vec3(th,r,mix(mix(yJet,yDisc,disc),yCone,lift));
}
vec3 worldPath(vec3 polarPos,float t,float x){
  float disc=ease5((t-1.7)/1.89);
  float lift=unfoldAt(t,x);
  vec3 p=polar(polarPos.x,polarPos.y,polarPos.z);
  p.z*=1.-.28*disc*(1.-lift);
  p.xz+=origin.xz*(1.-disc);
  return p;
}
float cometProgress(float t){
   // A short ease at the top lets the head slow into the star.
   float k=clamp((t-5.4)/4.68,0.,1.);
   return k+.072*sin(PI*k)*k;
}
vec3 crownPath(float u,float lane,float jitter,float t){
   float phi=1.62+u*TAU*3.68+.083*lane;
   float r=.067+2.215*pow(max(0.,1.-u),.89)+.049*lane+jitter;
   float y=.33+u*5.48+.085*sin(phi*2.)+.069*lane*cos(phi*1.8+t)+jitter;
   return polar(phi+.38*jitter,r,y);
}
`,$g=`
uniform float a, time, pixel, aspect, gain;
uniform vec3 origin;
const float PI=3.14159265,TAU=6.2831853;
float bell(float x){return exp(-x*x);}
vec3 polar(float phi,float r,float y){return vec3(r*sin(phi),y,r*cos(phi));}
${Sf}
vec4 project(vec3 p){return projectionMatrix*viewMatrix*vec4(p,1.);}
vec2 metric(vec4 v){return vec2(aspect,1.)*v.xy/max(.01,v.w);}
float hash(float t){return fract(sin(t*45.8162+.27)*3943.53);}
`;function Qg(i,e){function t(o,a,c,l,f=5){const u=new ht,h=[],d=[];for(let m=0;m<o;m++)for(let p=0;p<=a;p++){const w=h.length/3;h.push(p/a,-1,m,p/a,1,m),p&&d.push(w-2,w-1,w,w,w-1,w+1)}u.setAttribute("position",new Ze(h,3)),u.setIndex(d);const g="varying vec3 tint;varying vec3 local;",_=new Qt(u,new Dt({uniforms:e,transparent:!0,depthWrite:!1,side:rn,forceSinglePass:!0,blending:Jn,blendSrc:Tn,blendDst:Wt,blendSrcAlpha:Kn,blendDstAlpha:Wt,vertexShader:g+$g+c,fragmentShader:g+l}));return _.frustumCulled=!1,_.renderOrder=f,i.add(_),_}const n=t(17,320,`
  vec3 curve(float s,float k,float w){
     if(k>=12.){
        float j=k-12.;
        float u=max(0.,cometProgress(a)-s*(.205+j*.031));
        return crownPath(u,j*.49,.035*sin(33.*s+2.*j)*s,a);
     }
     float h=front(a),x=mix(h,1.,s);
     float j=floor(k*.5);
     vec3 p=pathAt(a,x,mod(k,2.),w);
     float phase=x*(13.+j)+j*1.63+2.*a;
     float fan=(.021+.033*j)*smoothstep(.95,2.6,a);
     p.x+=fan*sin(phase)*.57;
     p.y+=fan*cos(phase);
     p.z+=fan*sin(phase);
     return worldPath(p,a,x);
  }
  void main(){
     float s=position.x,k=position.z,side=position.y;
     float w=smoothstep(.46,1.28,aspect);
     float j=floor(k*.5);
     bool rising=k>=12.;
     vec3 pos=curve(s,k,w);
     vec4 p=project(pos);
     vec2 slope=metric(project(curve(min(1.,s+.002),k,w)))-metric(project(curve(max(0.,s-.002),k,w)));
     vec2 normal=normalize(vec2(-slope.y,slope.x)+vec2(.0000001));
     float flare=pow(.5+.5*cos(18.*s+3.8*a+.79*k),4.);
     float width=rising?(.009+.016*(1.-s)):(.008+.005*flare+.002*j);
     width=max(width,6.4/pixel);
     p.xy+=side*width*normal*p.w/vec2(aspect,1.);
     gl_Position=p;
     float fade=smoothstep(1.,1.75,a)*(1.-smoothstep(5.37+.3*s,7.58+.41*(1.-s),a));
     float opacity=(.14+.14*flare)*(1.-j*.115)*fade;
     opacity*=smoothstep(.0,.08,s)*(1.-smoothstep(.8,1.,s));
     tint=mod(k,2.)<.5?vec3(1.,.62,.18):vec3(.12,.68,1.);
     if(rising){
       float x=cometProgress(a)-s*(.205+(k-12.)*.031);
       opacity=smoothstep(.001,.075,x)*(1.-smoothstep(9.65,10.32,a))*(1.-s)*(.24+.18*flare);
       tint=k<15.?vec3(1.,.69,.21):vec3(.25,.79,1.);
     }
     local=vec3(side,s,opacity);
     if(opacity<.001)gl_Position=vec4(3.,3.,3.,1.);
  }`,`
  void main(){
    float d=abs(local.x);
    float core=exp(-d*d*124.);
    float f=1.4*core+.37*exp(-d*4.)+.066*exp(-d*1.71);
    gl_FragColor=vec4(tint+vec3(.15,.17,.12)*core,local.z*f);
  }`),r=t(1780,1,`
  void main(){
    float i=position.z, k=position.x;
    float phi=i*2.39996323;
    float m=hash(i+12.), b=hash(i*3.77), c=hash(i+.78),d=hash(i*.23);
    float z=.94-1.6*m;
    vec3 dir=vec3(sin(phi)*sqrt(1.-z*z),cos(phi)*sqrt(1.-z*z),z);
    vec3 o=vec3(0.,4.56,0.);
    float age=a-4.028-.32*c*c;
    float t=max(0.,age);
    float speed=2.6+9.7*pow(b,2.);
    float nearT=max(0.,t-.03-.099*d*d);
    float r=t*speed*(1.33-.24*t);
    float tail=nearT*speed*(1.33-.24*nearT);
    vec4 start=project(o+dir*tail);
    vec4 end=project(o+dir*r);
    vec2 v=metric(end)-metric(start);
    vec2 n=normalize(vec2(-v.y,v.x)+vec2(.000001));
    vec4 p=mix(start,end,k);
    float width=(.71+1.66*pow(d,3.))*(.44+.56*k)*max(1.,pixel*.00086);
    p.xy+=n*position.y*width*2.*p.w/(pixel*vec2(aspect,1.));
    gl_Position=p;
    float strength=smoothstep(.06,.39,age)*(1.-smoothstep(.42,.84+.63*b,t))*(.21+.82*d*d+.19*b);
    strength*=smoothstep(.58,2.,r);
    if(end.w<1.||strength<.001)gl_Position=vec4(2.,2.,2.,1.);
    tint=c>.49?vec3(.33,.71,1.):vec3(1.,.61,.21);
    local=vec3(position.y,k,strength);
  }`,`
  void main(){
    float d=abs(local.x), u=local.y;
    float v=exp(-d*d*7.)*pow(max(u,0.),1.67);
    gl_FragColor=vec4(tint+.19*u,local.z*v);
  }`,4),s=t(5,1,`
  void main(){
    float i=position.z;
    vec3 src=vec3(0.,4.56,0.);
    float radius=.82;
    float pulse=bell((a-4.14)*5.3);
    float intensity=pulse*.87+.13*bell((a-3.96)*1.65);
    tint=vec3(1.,.68,.32);
    if(i<.5){
       src=origin;
       intensity=.63*bell((a-1.235)*4.44);
       radius=.56;
    }else if(i<2.5){
       float x=front(a)+(1.-front(a))*smoothstep(4.03,5.58,a);
       src=worldPath(pathAt(a,x,i-1.,smoothstep(.46,1.28,aspect)),a,x);
       radius=.31;
       intensity=(.57+.12*cos(a*9.))*smoothstep(1.06,1.79,a)*(1.-smoothstep(2.8,3.47,a))
            +.52*smoothstep(4.12,4.45,a)*(1.-smoothstep(5.15,5.87,a));
       if(i>1.5)tint=vec3(.26,.73,1.);
    }else if(i>3.5){
       src=crownPath(cometProgress(a),0.,0.,a);
       radius=.43;
       intensity=(.57+.24*sin(a*6.14))*smoothstep(5.46,5.97,a)*(1.-smoothstep(9.83,10.25,a));
    }
    vec4 p=project(src);
    vec2 q=vec2(position.x*2.-1.,position.y);
    p.xy+=q*vec2(radius,.53*radius)*p.w/vec2(aspect,1.);
    gl_Position=p;
    if(intensity<.001)gl_Position=vec4(2.,2.,2.,1.);
    local=vec3(q.x,q.y*.53,intensity);
  }`,`
   void main(){
     vec2 q=abs(local.xy);
     float r=length(q);
     float w=pow(max(0.,1.-q.x),2.);
     float core=exp(-r*83.)*2.12;
     float halo=.37*exp(-r*13.)+.125*exp(-r*6.);
     float spike=exp(-q.y*314.)*w*.86+.21*exp(-q.x*243.)*exp(-q.y*7.);
     float ray=exp(-abs(q.x-q.y)*168.)*exp(-r*12.)*.62;
     float streak=exp(-q.y*94.)*w*.33;
     vec3 hue=tint+vec3(.37,.46,.6)*core;
     gl_FragColor=vec4(hue,local.z*(core+halo+spike+ray+streak));
   }`,7);return(o,a)=>{n.visible=o>1&&o<10.33,r.visible=o>4.02&&o<5.86,r.geometry.setDrawRange(0,(a?870:1780)*6),s.visible=o>.58&&o<10.26}}function e1(i,e,t){let n=190703;const r=()=>(n=n*16807%2147483647)/2147483647,s={time:An,growth:Sr,a:{value:0},pixel:{value:0},aspect:{value:1},bow:{value:t.knot.matrixWorld},origin:{value:new F},spin:{value:0},gain:{value:1}},o=[],a=Qg(i,s);function c(v,A,L,I=!1){const N=new ht,k=Float32Array.from({length:v*4},r);N.setAttribute("seed",new Zt(k,4));const G=new Float32Array(v*3);if(I){const X=e.geometry.attributes.position.array;for(let $=0;$<v;$++){let te=0,fe=0;for(let ce=0;ce<3;ce++){const K=Math.floor(r()*(X.length/9))*9+6,_e=X[K+1],z=(X[K]*X[K]+X[K+2]*X[K+2])/Math.max(.015,(6.04-_e)**1.79);z>te&&(te=z,fe=K)}G.set(X.subarray(fe,fe+3),$*3)}}N.setAttribute("position",new Zt(G,3));const B=new Dt({uniforms:s,transparent:!0,depthWrite:!1,blending:Jn,blendSrc:Tn,blendDst:Wt,blendSrcAlpha:Kn,blendDstAlpha:Wt,vertexShader:`
      uniform float time,a,aspect,pixel,spin,gain,growth;
      uniform vec3 origin;uniform mat4 bow;
      attribute vec4 seed;
      varying vec4 dye;
      varying float kind;
      const float TAU=6.2831853,PI=3.1415926;
      const vec3 blue=vec3(.16,.42,1.), gold=vec3(1.,.445,.095), cream=vec3(1.,.84,.52);
      float bell(float x){return exp(-x*x);}
      vec3 polar(float th,float rad,float h){return vec3(rad*sin(th),h,rad*cos(th));}
      ${A.includes("pathAt(")||A.includes("crownPath(")?Sf:""}
      void main(){
        float b=seed.x,c=seed.y,d=seed.z,e=seed.w;
        float f=fract(913.*c+128.*d);
        float flick=.5+.5*cos(time*(2.+c*3.)+b*619.);
        float wide=smoothstep(.46,1.28,aspect);
        vec3 p=vec3(0.),color=gold;
        float alpha=1.,size=1.;
        kind=0.;
        ${A}
        vec4 mv=modelViewMatrix*vec4(p,1.);
        gl_Position=projectionMatrix*mv;
        gl_PointSize=clamp(size*pixel*.014/max(1.,-mv.z),1.2,104.);
        dye=vec4(color,alpha*gain);
        if(alpha<.002)gl_Position=vec4(2.,2.,2.,1.);
      }`,fragmentShader:`
      varying vec4 dye;
      varying float kind;
      void main(){
        vec2 p=abs(gl_PointCoord*2.-1.);float r=length(p);
        float f=.89*exp(-r*4.8)+.79*(1.-smoothstep(.065,.39,r));
        if(kind>.5)f=exp(-r*4.)+1.2*exp(-r*18.)+exp(-min(p.x,p.y)*47.)*max(0.,1.-r);
        if(kind>1.5)f=exp(-r*r*4.);
        if(kind>2.5)f=.7*(1.-smoothstep(.51,.95,r))+.29*exp(-abs(r-.68)*17.);
        gl_FragColor=vec4(dye.rgb,min(1.,dye.a*f*(1.-smoothstep(.8,1.,r))));
      }`}),U=new ji(N,B);return U.frustumCulled=!1,U.renderOrder=L,i.add(U),o.push([U,v]),U}const l=c(64800,`
    float h=position.y;
    float v=clamp((h-.33)/5.4,0.,1.);
    float arm=floor(b*2.);
    float t=clamp(1.-v+.048*(d-.5),.002,.998);
    float grain=fract(b*2.);
    float trail=pow(abs(grain*2.-1.),2.32);
    float loose=(.052+.77*trail)*(d-.5);
    float delay=(c-.5)*(.05+.42*trail)*(1.-smoothstep(2.8,4.,a));
    float streamTime=a-delay;
    float x=mix(t,1.,front(streamTime));
    float disc=ease5((a-1.7)/1.89);
    float cone=unfoldAt(a,t);
    vec3 path=pathAt(streamTime,x,arm,wide);
    float span=mix(.47,1.,smoothstep(1.,2.92,a));
    float ribbon=.068*sin(x*28.+c*5.+a*2.22)+.046*sin(x*38.+a*2.);
    path.x+=span*(loose*(.72+.52*cone)+ribbon*.53);
    path.y+=span*(loose*(.55+.76*x)+ribbon);
    path.z+=span*((.093+.89*trail)*(e-.5)+.047*cos(x*34.+a*2.+d*2.));
    float stop=5.82+.625*h+.33*e;
    // The first shower outlines the branches. The rest land at the
    // advancing line of green needles, taking a forward turn into place.
    float early=step(.45,f);
    float arrive=mix(stop,min(stop,5.81+.52*c+.39*v),early);
    float lock=ease5((a-arrive+1.13)/1.37);
    float spinAtRest=-1.21*(1.-smoothstep(5.44,10.24,arrive));
    float dest=atan(position.x,position.z)+spinAtRest;
    float mid=phaseAt(arrive-.17,t,arm);
    float winding=mid+mod(dest-mid+2.43,TAU)-2.43+spin-spinAtRest;
    path=mix(path,vec3(winding,length(position.xz),h),lock);
    p=worldPath(path,a,t);
    p.x+=.01*sin(time*1.5+3.*h+2.*position.z)*lock;
    float light=bell((a-stop+.13)*3.42);
    float wave=pow(.5+.5*cos(27.*x-5.2*a+arm),5.);
    float shine=pow(e,10.);
    color=mix(arm<.5?vec3(1.,.355,.055):vec3(.068,.355,1.),
       arm<.5?vec3(1.,.85,.47):vec3(.47,.97,1.),f*.91);
    color=mix(color,mix(gold,cream,c),lock*.79);
    color+=vec3(.3,.2,.16)*light;
    float fade=1.-smoothstep(stop+.05,stop+.71+f*.32,a);
    float start=1.04+.68*c+.7*t+.2*e;
    alpha=smoothstep(start,start+.47,a)*fade*(.43+.66*flick+.59*wave+light*.49);
    alpha*=mix(.253,.52,disc)*(.61+.65*trail);
    alpha*=mix(.61,1.,smoothstep(.02,.31,x));
    alpha*=(1.-.21*lock)*(1.+.59*cone);
    float crowd=bell((a-2.86)*3.64)+bell((a-4.77)*3.48);
    alpha*=(1.-.39*crowd*(1.-wide))*(1.+.39*wide*(1.-cone));
    size=(1.82+1.07*d+4.27*shine+1.12*wave+light*.82);
    size*=mix(.98,1.16,cone)*(1.-.18*lock);
    if(f>.995){kind=1.;size=(14.+flick*15.);alpha*=flick;}
    if(f<.029){kind=2.;size=12.+21.*d;alpha*=.056;}
    if(h>5.31)alpha*=.75;
    `,3,!0),f=c(23800,`
    float arm=floor(b*2.);
    float head=front(a);
    float x=head+c*(1.-head);
    float lane=floor(fract(2.*b)*5.);
    float stray=pow(e,3.);
    float feather=(d-.5)*(.022+.35*stray);
    float sweep=abs(c-smoothstep(3.92,5.71,a));
    float leading=bell(sweep*19.);
    float tilt=sin(19.*x+lane*1.48+a*2.);
    vec3 path=pathAt(a,x,arm,wide);
    float braid=tilt*(.049+.008*lane);
    path.x+=braid*.46+feather*.48;
    path.y+=braid+feather;
    path.z+=(f-.5)*stray*.31+.057*cos(19.*x+lane*1.48+a*2.);
    p=worldPath(path,a,x);
    float phase=smoothstep(1.,1.85,a)*(1.-smoothstep(5.32+.66*(1.-x),7.49+.81*(1.-x),a));
    float energy=pow(.5+.5*sin(24.*x+4.*a+lane*.67),4.);
    float rise=smoothstep(1.23,2.97,a);
    alpha=phase*(.21+.62*flick+leading*.48)*(.29+.4*stray+.26*energy);
    alpha*=mix(.22,.68,rise)*(.44+.56*smoothstep(.0,.25,x));
    color=arm<.5?mix(vec3(1.,.46,.072),cream,d):mix(vec3(.14,.5,1.),vec3(.44,.98,1.),d);
    alpha*=(1.-.45*(1.-wide)*(bell((a-2.86)*3.64)+bell((a-4.77)*3.48)))*(1.+.47*wide);
    size=1.98+2.84*pow(f,7.)+1.45*energy+1.5*leading;
    if(d>.975){kind=2.;size=18.+18.*f;alpha*=.087;}
    if(d<.011){kind=1.;size=13.+21.*leading+9.*flick;}
  `,4),u=c(9500,`
    float head=cometProgress(a);
    float lane=floor(3.*b);
    float lag=pow(c,.91)*(.14+.16*e);
    float t=head-lag;
    float width=.017+.36*pow(e,3.)*(.3+c);
    float dev=width*(fract(b*3.)-.5);
    p=crownPath(t,lane,dev,a);
    float spark=pow(1.-c,11.);
    color=mix(gold,cream,spark+d*.48);
    if(lane>1.5) color=mix(blue,vec3(.57,.91,1.),d);
    alpha=smoothstep(.0,.08,t)*(.31+.68*flick+.72*spark)*(.17+.83*(1.-c))*(1.-smoothstep(9.68,10.34,a));
    size=2.17+3.72*pow(f,7.)+spark*1.36;
    alpha*=.38-.16*head;
    if(d>.972){kind=2.;size=18.+spark*39.;alpha*=.085;}
    if(d<.012){kind=1.;size=12.+16.*spark;}
  `,4),h=c(11900,`
    float start=1.21+.81*d;
    float age=max(0.,a-start);
    float k=1.-exp(-1.38*age);
    float angle=b*TAU+.98*age;
    float rad=(.17+pow(c,1.64)*(3.85+2.67*wide))*k;
    float rise=age*(3.1+e*3.9)-1.21*age*age;
    vec3 jet=origin+polar(angle,rad,rise);
    float r=(.46+pow(c,1.2)*(2.68+2.16*wide))*(1.-.67*smoothstep(4.33,8.9,a));
    float th=angle+1.24*r-.092*a;
    vec3 dust=polar(th,r,4.58+r*.56*cos(th)+(e-.5)*1.94);
    dust.y=mix(dust.y,e*6.29,smoothstep(4.,6.39,a));
    p=mix(jet,dust,smoothstep(2.42,3.97,a));
    size=2.42+6.62*pow(f,7.);
    float fade=1.-smoothstep(5.91+3.39*e,7.37+3.41*e,a);
    alpha=smoothstep(0.,.42,age)*fade*(.26+.78*flick)*(.49+.48*c);
    color=mix(gold,vec3(.84,.91,1.),smoothstep(.34,.97,d));
    if(f>.991){kind=1.;size=18.+11.*flick;}
  `,3),d=c(18900,`
    float id=floor(b*7.), wing=mod(id,2.)*2.-1.;
    float lap=(a-2.37-id*.819)*.485;
    float k=lap-c*(.36+.23*e);
    float u=clamp(k,0.,1.);
    float wave=sin(PI*u);
    float group=fract(7.*b);
    float taper=.018+.26*c*pow(e,3.);
    float jitter=(group-.5)*taper;
    float radius=(3.75+wide*5.1)*(1.-u)*(1.-.34*u)+.38+.88*(1.-id/7.);
    float az=wing*1.57+u*(2.14+id*.11)+2.75*u*u;
    float arrival=(id<1.5?4.56:.71+(id-1.)*.89);
    float arc=1.36+.36*sin(id*4.73);
    float y=mix(4.25+1.71*sin(id*1.82),arrival,u)-wave*arc*wing;
    y+=jitter*1.36+.053*sin(20.*u+floor(group*4.)*.85)*c;
    p=polar(az+jitter*.42,radius+jitter,y);
    float head=pow(1.-c,18.);
    color=mix(wing>.0?vec3(.2,.47,1.):gold,cream,.13+.6*d);
    size=2.21+4.7*pow(f,8.)+2.52*head;
    alpha=smoothstep(.0,.09,k)*(1.-smoothstep(.79,1.,k))*(.16+.68*(1.-c))*(.57+.56*flick);
    if(f>.955){kind=2.;size=9.+head*51.;alpha*=.132;}
    if(c<.004){kind=1.;size=26.;}
  `,3),g=c(6200,`
    float phi=TAU*b+time*(.008+.012*c);
    float y=fract(e+.014*time*(.41+c));
    float r=6.+12.*d;
    p=polar(phi,r,y*14.-2.);
    color=mix(cream,vec3(.36,.56,1.),step(.58,c));
    alpha=(.17+.54*flick)*sin(PI*y)*smoothstep(1.,5.,14.-p.z);
    size=1.6+5.5*pow(f,7.);
    if(f>.987){kind=1.;size=19.;}
    if(f<.031){kind=3.;size=22.+22.*c;alpha*=.155;}
  `,2),_=c(3400,`
    float age=a-.015-.48*c;
    float q=max(0.,age);
    float width=.008+q*(.19+.63*e);
    vec3 trail=position+vec3((b-.5)*width, q*q*.83+(d-.5)*width, width*f);
    p=(bow*vec4(trail,1.)).xyz;
    color=mix(cream,gold,e);
    alpha=smoothstep(0.,.052,age)*(1.-smoothstep(.04,.44,age))*(.35+.46*flick);
    size=1.7+3.1*pow(e,6.);
    if(f>.965){kind=1.;size=13.+17.*flick;}
    if(d<.06){kind=2.;size=29.;alpha*=.105;}
  `,5),m=_.geometry.attributes.position,p=_.geometry.attributes.seed,w=t.knot.userData.hems;for(let v=0;v<m.count;v++){const A=w[v%w.length],L=p.getY(v)*(A.length-1),I=Math.min(Math.floor(L),A.length-2),N=A[I].clone().lerp(A[I+1],L-I);m.setXYZ(v,N.x,N.y,N.z+.012)}const b=c(10200,`
    float lane=step(.56,d);
    float age=a-.205-.46*lane-.18*e*e;
    float h=max(0.,age);
    float k=1.-exp(-1.59*h);
    float phi=TAU*b+h*(1.+lane);
    float scatter=pow(e,3.)*(.08+1.22*k);
    float rad=.96+(.32+wide*1.44+1.83)*k+scatter*(c-.5);
    float wave=.16*sin(phi*2.+lane*PI+h*1.87)+.07*sin(phi*3.-h);
    p=origin+polar(phi,rad,wave*(.3+k)+scatter*(f-.5)+(.16-.41*lane)*sin(phi)*rad);
    p.y-=.18*p.z+k*.17;
    p.z*=.84;
    color=mix(lane>.5?vec3(.21,.64,1.):gold,cream,c*.68);
    size=1.64+3.2*pow(f,5.);
    alpha=smoothstep(.0,.17,age)*(1.-smoothstep(.25,1.31+.41*e,h))*(.22+.76*flick);
    if(f>.987){kind=1.;size=16.+19.*flick;}
    if(f<.052){kind=2.;size=14.+16.*c;alpha*=.13;}
  `,4),M=c(21800,`
    float track=floor(b*12.), side=2.*mod(track,2.)-1.;
    float lane=floor(track*.5);
    float wave=mod(lane,3.);
    float frost=step(2.5,lane);
    float delay=.52+lane*.147+.048*side;
    float tail=c*(.56+.44*e);
    float age=a-delay-tail;
    float t=clamp(age/(1.77+.13*wave),0.,1.);
    float q=1.-pow(1.-t,1.38);
    float arc=sin(q*PI);
    float az=q*(2.24+.22*wave)+.24*wave+frost*.6;
    float rad=(1.48+.29*wave+wide*(2.29+.45*wave))*arc;
    float width=.021+.46*pow(e,3.)*(.08+c)+.055*c;
    float dx=(fract(b*12.)-.5)*width;
    float dy=(d-.5)*width;
    float curl=.092*sin(16.*q+lane)*c;
    float y=(2.35+.83*wave+.49*frost)*sin(2.55*q)+q*.96;
    vec3 o=mix(origin,vec3(0.,3.06,0.),q);
    p=o+vec3(side*(.24*(1.-q)+rad*sin(az+1.01)+dx+curl),y+dy,
             rad*.58*cos(az-.44)+dx);
    float hot=pow(1.-c,19.);
    color=mix(frost>.5?vec3(.12,.47,1.):vec3(1.,.39,.073),frost>.5?vec3(.67,1.,1.):cream,d*.68+hot*.32);
    alpha=smoothstep(.0,.12,age)*(1.-smoothstep(.54,1.,q))*(.47+.61*flick)*(.14+.69*(1.-c));
    size=1.52+3.13*pow(f,6.)+hot*1.56;
    if(f>.984){kind=1.;size=12.+28.*hot+5.*flick;}
    if(f<.052){kind=2.;size=14.+hot*47.;alpha*=.081;}
  `,5),P=c(5900,`
    float id=floor(b*140.);
    float alpha0=fract(id*.618034);
    float phase=TAU*alpha0;
    float j=fract(id*.42783);
    float age=a-.48-.82*fract(id*.7361)-.275*c;
    float t=max(0.,age);
    float r=(1.-exp(-t*1.64))*(1.28+fract(id*.12562)*(2.31+wide*3.33));
    float height=t*(1.91+4.31*j)-2.25*t*t;
    p=origin+polar(phase+.19*t+.026*(e-.5)*c,r,height+.117*(d-.5)*c);
    alpha=smoothstep(0.,.13,age)*(1.-smoothstep(.35,1.36+j*.41,t))*(.89-.73*c)*(.53+.68*flick);
    color=mix(gold,cream,j);
    if(mod(id,4.)<1.)color=vec3(.26,.68,1.);
    size=1.92+3.23*pow(1.-c,4.);
    if(c<.033){kind=1.;size=13.+14.*flick;}
  `,4),T=c(13200,`
    float age=a-4.05-.39*e*e;
    float t=max(0.,age);
    float phi=b*TAU+.35*t;
    float z=1.82*d-.86;
    float speed=1.51+pow(c,.85)*(5.61+2.29*wide);
    float r=speed*(1.-exp(-1.89*t));
    vec2 ray=r*sqrt(1.-z*z)*vec2(sin(phi),cos(phi));
    p=vec3(ray.x,4.56+ray.y-.67*t*t,r*z*1.38);
    float light=pow(f,7.);
    alpha=smoothstep(.12,.39,age)*(1.-smoothstep(.56,1.69+.66*e,t))*(.16+.8*flick)*(.52+.26*c);
    alpha*=smoothstep(.47,1.76,r);
    color=mix(vec3(.16,.52,1.),cream,d*.75);
    if(e>.53)color=mix(gold,cream,c);
    size=2.14+5.68*light;
    if(f>.982){kind=1.;size=12.+17.*flick;}
    if(f<.04){kind=3.;size=14.+24.*c;alpha*=.155;}
  `,4),S=c(12900,`
    float u=clamp(b,0.,1.);
    float age=a-(5.76+3.51*u)-.33*d;
    float t=max(0.,age);
    float r=.121+2.01*pow(1.-u,.91);
    float drift=1.-exp(-1.8*t);
    float phi=c*TAU+.81*t;
    float y=.4+5.43*u+t*(.48+1.95*f)-1.11*t*t;
    p=polar(phi,r+drift*(.34+1.31*e),y);
    alpha=smoothstep(.0,.24,age)*(1.-smoothstep(.28,1.26+.37*e,t))*(.28+.68*flick);
    color=d>.82?vec3(.24,.73,1.):mix(gold,cream,d);
    size=1.99+4.51*pow(f,5.);
    if(f>.989){kind=1.;size=13.+13.*flick;}
  `,4),C=c(18300,`
    float arm=floor(2.*b);
    float g=fract(b*2.);
    float lane=floor(g*3.);
    float k=c;
    float reach=smoothstep(1.91,3.56,a);
    float lower=ease5((a-4.39)/3.18);
    vec3 link=pathAt(a,1.,arm,wide);
    float dphi=(1.51+2.18*reach+.87*lower)*k;
    float phi=link.x-dphi+.046*lane;
    float edge=pow(k,.77);
    float falloff=pow(e,3.);
    float scatter=(.045+.67*falloff)*(.36+.81*k);
    float noise=(d-.5)*scatter+.08*sin(21.*k+lane*2.+a*.93)*k;
    float extent=reach*(1.-lower);
    float r=link.y+(.44+1.31*wide+extent*(1.38+4.21*wide))*edge+noise+.069*lane;
    float yPlane=4.56+r*(.235*sin(phi)-.57*cos(phi));
    float yLaunch=mix(link.z,yPlane,smoothstep(2.23,3.53,a));
    float y=mix(yLaunch,.18+.17*sin(2.*phi)+.41*k,lower);
    y+=noise+.108*lane*sin(13.*k+lane+a)+scatter*(f-.5);
    p=polar(phi,r,y);
    p.z*=.64;
    float shortTail=1.-smoothstep(.35,.95,k);
    float glimmer=bell((k-.82+.29*(a-3.28))*16.);
    float power=smoothstep(2.06+.74*k,3.06+.74*k,a)*(1.-smoothstep(6.12,8.15,a));
    alpha=power*smoothstep(.0,.145,k)*(.18+.82*shortTail)*(.19+.77*flick+.47*glimmer)*(.45+.45*wide);
    color=arm>.5?mix(vec3(.09,.31,1.),vec3(.54,.97,1.),d):mix(gold,cream,d);
    size=1.99+3.66*pow(f,9.)+1.4*glimmer;
    if(f>.994){kind=1.;size=19.+10.*flick;}
    if(f<.048){kind=2.;size=15.+12.*k;alpha*=.092;}
  `,3),x=c(9700,`
    float lane=step(.67,b);
    float age=a-4.09-.146*lane;
    float t=max(0.,age);
    float phi=TAU*c+.52*t;
    float noise=pow(e,3.)*(d-.5);
    float radius=(.17+8.68*(1.-exp(-1.56*t)))*(1.+noise*.13)+.034*sin(23.*phi+time);
    p=vec3(radius*cos(phi),4.56+radius*sin(phi)*(.81-.18*lane)+noise*.39,
        radius*(.295*sin(phi)+.17*cos(phi+lane))+.31*t);
    color=mix(lane>.5?vec3(.17,.51,1.):gold,cream,d*.66);
    float holes=pow(.5+.5*cos(4.*phi-.35+lane*1.35),2.);
    alpha=smoothstep(.064,.235,t)*(1.-smoothstep(.33,.96+.16*e,t))*(.24+.68*flick)*(.18+.82*holes);
    size=1.93+3.9*pow(f,6.);
    if(f>.99){kind=1.;size=16.+9.*e;}
    if(f<.055){kind=2.;size=23.+17.*flick;alpha*=.104;}
  `,6);return(v,A,L,I,N)=>{s.origin.value.copy(I),s.pixel.value=A,s.aspect.value=L.aspect,s.spin.value=N,s.a.value=v.a;const k=1-Ni.smoothstep(L.aspect,.47,1.37),G=Ni.smoothstep(v.a,1.1,1.95)*(1-Ni.smoothstep(v.a,8.18,10.2));s.gain.value=(v.low?1.23:1)*(1-k*G*(v.low?.075:.226)),a(v.a,v.low),C.visible=v.a>2.06&&v.a<8.15,x.visible=v.a>4.08&&v.a<5.37,T.visible=v.a>4.05&&v.a<6.81,S.visible=v.a>5.76&&v.a<11.36,f.visible=v.a>1&&v.a<7.16,l.visible=v.a>1&&v.a<10.75,h.visible=v.a>1.2&&v.a<10.81,u.visible=v.a>5.26&&v.a<10.34,d.visible=v.a>2.37&&v.a<10.74,g.visible=!0,_.visible=v.a>0&&v.a<.98,b.visible=v.a>.18&&v.a<2.63,M.visible=v.a>.45&&v.a<4.48,P.visible=v.a>.46&&v.a<3.39;for(const[B,U]of o)B.geometry.setDrawRange(0,Math.floor(U*(v.low?.61:1)))}}function t1(i,e){const t=new Qn(1,1,{samples:Math.min(4,i.capabilities.maxSamples)}),n=new Qn(1,1,{depthBuffer:!1,generateMipmaps:!0,minFilter:fi}),r=e.map(u=>{let h=new Xt(u);return h.wrapS=eo,h.needsUpdate=!0,h}),s={atlas:{value:r[0]},birth:{value:0},note:{value:0},orbit:{value:new Ct},time:An,image:{value:t.texture},glow:{value:n.texture},pixel:{value:new ye},detail:{value:0},level:{value:0},life:{value:0},ratio:{value:1},intro:{value:0},flare:{value:0}},o=new gf(-1,1,1,-1,0,1);let a=new Hi(2,2);function c(u){let h=new Qt(a,new Dt({uniforms:s,vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:u,depthWrite:!1,depthTest:!1}));return h.frustumCulled=!1,h}const l=c(`varying vec2 st;uniform sampler2D image;uniform vec2 pixel;
 vec3 hi(vec2 p){vec3 c=texture2D(image,p).rgb;float l=dot(c,vec3(.34,.53,.13));return c*smoothstep(.48,.93,l);}
 void main(){vec2 k=pixel*.5;gl_FragColor=vec4(.25*(hi(st+k)+hi(st-k)+hi(st+vec2(k.x,-k.y))+hi(st+vec2(-k.x,k.y))),1.);}`),f=c(`varying vec2 st;uniform sampler2D image,glow,atlas;uniform vec4 orbit;uniform float ratio;
 uniform float level,life,time,intro,flare,birth,note,detail;uniform vec2 pixel;
 vec3 skyWindow(vec2 st){
    vec2 p=(st-.5)*vec2(ratio,1.);
    float az=atan(p.x*1.3/orbit.z);
    float lon=.191+(orbit.x+az+.004*time)/6.2831853;
    float y=.47+p.y*.79/orbit.z-.35*orbit.y;
    vec3 gas=texture2D(atlas,vec2(lon,y)).rgb;
    vec3 dust=texture2D(atlas,vec2(lon*2.+.47-.00087*time,.31+y*.49)).rgb;
    float ground=level-st.y;
    float floorMix=smoothstep(-.11,.065,ground)*life;
    float vignette=1.-.65*smoothstep(.3,.72,length((st-.5)*vec2(1.,1.2)));
    vec3 c=gas*1.04+dust*.23+vec3(.001,.004,.016);
    c+=vec3(.046,.076,.185)*exp(-length(vec2(2.6*p.x,4.*(p.y+.05))));
    c+=vec3(.31,.135,.038)*exp(-length(vec2(3.*p.x,14.*(p.y+.217))))*.64;
    c*=1.-floorMix*.84;
    c+=life*vec3(.055,.09,.135)*exp(-abs(ground)*14.);
    return c*vignette*(1.-birth*.48);
 }
  float hash(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711,.005837))));}
 vec3 bloomAt(vec2 q){
 return .36*textureLod(glow,q,1.4).rgb+.61*textureLod(glow,q,3.15).rgb+.79*textureLod(glow,q,4.8).rgb+1.16*textureLod(glow,q,6.).rgb;}
 void main(){
 vec4 obj=texture2D(image,st);
 // Recover fine local contrast on opaque materials. Limit overshoot,
 // and leave the snow, star trails and transparent sky untouched.
 if(detail>.01 && obj.a>.7){
    vec2 xoff=vec2(pixel.x,0.),yoff=vec2(0.,pixel.y);
    vec3 avg=(texture2D(image,st+xoff).rgb+texture2D(image,st-xoff).rgb+
              texture2D(image,st+yoff).rgb+texture2D(image,st-yoff).rgb)*.25;
    float edge=dot(obj.rgb-avg,vec3(.2126,.7152,.0722));
    obj.rgb=clamp(obj.rgb+detail*clamp(.34*edge,-.052,.058),0.,1.);
 }
 vec3 shine=bloomAt(st);
 // Retain a halo around lights while keeping the dark needles dark.
 shine*=1.-detail*(.15+.21*obj.a)*(1.-.50*birth);
 vec2 p=(st-.5)*vec2(ratio,1.);
 float d=level-st.y;
 float jitter=hash(floor(gl_FragCoord.xy*vec2(.133,.87)));
 float fade=life*(1.-smoothstep(.015,.263,d))*smoothstep(-.018,.031,d);
 vec3 mirror=vec3(0.);
 if(fade>0.){
 vec2 uv=vec2(st.x+(.0018+max(0.,d)*.14)*(jitter-.5)/ratio,level+d*.92+.013*(jitter-.5));
 mirror=texture2D(image,uv).rgb*.36+bloomAt(uv)*.68;
 mirror*=vec3(.78,.79,.83)*fade*(.53+.45*jitter);
 }
 float x=p.x;
 vec3 aura=vec3(.11,.17,.49)*exp(-length(p*vec2(5.,5.)))*(.24+.16*birth);
 float floorLight=exp(-length(vec2(x*4.,d*24.)));
 aura+=vec3(1.,.55,.17)*floorLight*.38*life;
 aura+=vec3(.86,.61,.45)*exp(-abs(d+.043)*86.-abs(x)*3.)*.083*life;
  vec3 exposed=obj.rgb+(mirror+aura)*(1.-obj.a)+shine*(.436+.24*flare+.185*birth);
 float dark=exp(-length(vec2(x*6.,d*70.)))*(.64+.17*life);
 exposed=max(vec3(0.),1.08*exposed-.023*obj.a);exposed=exposed/(1.+.67*max(vec3(0.),exposed-.76));float mask=obj.a+(1.-obj.a)*dark;
 vec3 bg=skyWindow(st)*(1.-mask)*(.88-.56*intro);
 vec3 night=skyWindow(st);
 float glowNote=exp(-length((p-vec2(0.,.123))*vec2(5.9,5.6)));
 float haze=exp(-length((p+vec2(0.,.15))*vec2(6.,10.)));
 vec3 warmth=vec3(.23,.073,.041)*glowNote+vec3(.165,.093,.045)*haze;
 gl_FragColor=vec4(exposed+(bg+note*(night*.47+warmth))*(1.-orbit.w),mask);
 }`);return{resize(u,h,d){let g=Math.floor(u*d),_=Math.floor(h*d);t.setSize(g,_),n.setSize(Math.max(1,g>>1),Math.max(1,_>>1)),s.pixel.value.set(1/g,1/_),s.ratio.value=u/h,s.detail.value=Math.min(u,h)<=600||navigator.maxTouchPoints>0?1:0},draw(u,h,d,g,_,m){s.orbit.value.set(m.turn,m.tilt,1+(h.zoom-1)*.32,m.isolate?1:0),s.level.value=d,s.intro.value=m.wings*.72,s.note.value=Ni.smoothstep(m.letter,1.8,5.3),s.birth.value=Math.min(1,Math.max(0,m.a-1),Math.max(0,(10.9-m.a)*.51)),s.life.value=g,s.flare.value=_,i.setRenderTarget(t),i.clear(),i.render(u,h),i.setRenderTarget(n),i.render(l,o),i.setRenderTarget(null),i.clear(),i.render(f,o)},dispose(){r.forEach(u=>u.dispose()),t.dispose(),n.dispose(),a.dispose(),l.material.dispose(),f.material.dispose()}}}function n1(i){const t=new Float32Array(53760);for(let u=0;u<17920;u++)t[3*u]=$e(),t[3*u+1]=$e(),t[3*u+2]=$e();const n=new ht;n.setAttribute("position",new Ze(t,3));const r={time:An,pixels:{value:1},charge:{value:0},power:{value:0},end:{value:0}},s=new Dt({uniforms:r,transparent:!0,blending:Jn,blendSrc:Tn,blendDst:Wt,blendSrcAlpha:Kn,blendDstAlpha:Wt,depthWrite:!1,vertexShader:`uniform float time,pixels,charge,power,end;varying vec4 tint;
 void main(){
 float a=position.x,b=position.y,c=position.z;
 float t=time*.36;
 float phase=fract(a+t*.076);
 float angle=phase*14.-t*.84+1.2;
 float stream=floor(b*11.);
 float q=fract(b*11.)-.5;
 float loose=step(.24,c);
 float w=.023+.42*loose*pow(abs(q*2.),3.);
 float r=(2.95-2.19*phase)+.115*cos(2.*angle)+w*sin(b*619.)+.32*charge;
 float y=.24+5.59*phase+.26*sin(angle+.73)+.09*cos(angle*2.+time*.44);
 y+=w*q*3.+.044*sin(stream+angle*1.7+time*.45)+loose*.098*cos(a*83.+c*52.);
 float pulse=pow(.5+.5*cos(phase*19.-time*2.24),5.);
 float heat=smoothstep(0.,.043,phase)*(1.-smoothstep(.84,1.,phase));
 vec3 p=vec3(r*sin(angle),y,r*cos(angle));
 float size=2.02+pow(fract(c*2.8),8.)*4.6;
 float intensity=mix(.68,.87,loose)*(.47+.56*pulse+.24*charge)*heat;
 vec3 col=mix(vec3(1.,.57,.19),vec3(1.,.91,.53),b);
 if(c>.925)col=vec3(.52,.9,1.);
 if(c>.68){
 float k=fract(a+time*.026);
 float rad=.68+3.85*pow(b,1.9)+k*.55;
 float theta=c*1224.+t*1.12;
 p=vec3(rad*sin(theta),.01+k*k*(1.4+3.*b),rad*cos(theta));
 intensity=(.63+.48*sin(t*6.+c*80.))*sin(3.14*k)*(.33+.57*b);
 size=2.2+5.1*pow(fract(b*37.),7.);
 }
 vec4 mv=modelViewMatrix*vec4(p,1.);
 gl_Position=projectionMatrix*mv;
 gl_PointSize=clamp(size*pixels*.015/(-mv.z),1.,21.);
 tint=vec4(col,intensity*power*smoothstep(0.,.55,end-p.y));
 }`,fragmentShader:`varying vec4 tint;void main(){
 float d=length(gl_PointCoord-.5)*2.;
 gl_FragColor=vec4(tint.rgb,tint.a*(1.-smoothstep(.03,.95,d)));}`}),o=new ji(n,s);o.frustumCulled=!1,o.renderOrder=3,i.add(o);const a=[],c=[];for(let u=0;u<6;u++){const h=a.length/3;for(let d=0;d<=640;d++){a.push(d/640,u,-1,d/640,u,1);const g=h+d*2;d&&c.push(g-2,g-1,g,g,g-1,g+1)}}const l=new ht;l.setAttribute("position",new Ze(a,3)),l.setIndex(c);const f=new Qt(l,new Dt({uniforms:r,depthWrite:!1,side:rn,transparent:!0,blending:Jn,blendSrc:Tn,blendDst:Wt,blendSrcAlpha:Kn,blendDstAlpha:Wt,vertexShader:`uniform float time,charge,power,end;varying vec3 ink;varying float side;
 void main(){
 float phase=position.x,t=time*.36,j=position.y;
 float angle=phase*14.-t*.84+1.2;
 float r=(2.95-2.19*phase)+.115*cos(2.*angle)+.32*charge;
 float y=.24+5.59*phase+.26*sin(angle+.73)+.09*cos(angle*2.+time*.44);
 float pulse=pow(.5+.5*cos(phase*19.-time*2.24),5.);
 float heat=smoothstep(0.,.09,phase)*(1.-smoothstep(.84,1.,phase));
 float a=floor(j*.5);
 float w=mod(j,2.)<.5?.011:.112;
 float off=a*(.029+.041*sin(angle*1.77-.24*time+a*.4));
 y+=off+w*position.z;
 r+=a*.032;
 side=position.z;
 float bright=(.61+1.31*pulse+charge*.3)*power*(1.-a*.3)*heat*smoothstep(0.,.63,end-y);
 ink=mix(vec3(1.,.77,.34),vec3(1.,.48,.085)*.245,mod(j,2.))*bright;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(r*sin(angle),y,r*cos(angle),1.);
 }`,fragmentShader:"varying vec3 ink;varying float side;void main(){gl_FragColor=vec4(ink,pow(1.-abs(side),1.55));}"}));return f.frustumCulled=!1,f.renderOrder=3,i.add(f),(u,h,d,g,_)=>{f.visible=o.visible=h>0,r.power.value=h,r.charge.value=d,r.pixels.value=u,r.end.value=g,n.setDrawRange(0,_?9400:17920)}}function i1(i){let e=24e3,t=new ht,n=new Float32Array(e*3);for(let o=0;o<n.length;o++)n[o]=$e();t.setAttribute("position",new Zt(n,3));let r={time:An,a:{value:0},release:{value:0},cover:{value:0},letter:{value:0},height:{value:1}};const s=new ji(t,new Dt({uniforms:r,depthWrite:!1,transparent:!0,blending:na,vertexShader:`uniform float a,letter,time,height,release,cover;varying vec4 tint;
void main(){
float u=position.x,v=position.y,w=position.z,phi=6.283185*u;
float angle=floor(u*3.)*2.094+v*8.2+w*.25+1.85*a;
float b=phi+3.7*a+v*19.;
float rad=(1.83-1.6*v)*(.56+w*.66);
vec3 target=vec3(sin(b)*rad,.55+v*5.,cos(b)*rad);
vec3 p,col;
float opacity;
float q=smoothstep(1.59+v*.91,4.1+v*1.29,letter);
float t=phi+time*.09;
float x=pow(abs(sin(t)),3.)*sign(sin(t));
float y=(13.*cos(t)-5.*cos(t*2.)-2.*cos(t*3.)-cos(4.*t)+2.)/16.;
float sc=(1.31+.044*sin(time*3.8))*(.21+.79*pow(w,.33));
vec3 core=vec3(x*sc,y*sc,(v-.5)*sqrt(1.-w)*1.75+.07*sin(phi*7.+time));
float rot=.38*sin(time*.88);
core.xz=mat2(cos(rot),sin(rot),-sin(rot),cos(rot))*core.xz;
core.y+=4.38;
p=mix(w<.7?vec3(0.,.65,1.76):target,core,q);
p.xz+=sin(q*3.14159)*vec2(sin(angle),cos(angle))*1.39;
opacity=smoothstep(.0,.25,q)*(.44+.56*w)*(.7+.3*sin(time*3.+u*48.));
col=mix(vec3(1.,.16,.21),vec3(1.,.64,.42),v*v);
if(w>.86)col=mix(vec3(1.,.52,.16), vec3(1.,.94,.67),u);

// Gold dust peels off the heart in two currents, one from each lobe.
float f=fract(41.5*u+59.*w);
float lose=smoothstep(.0,.72,release-.255*v);
float side=sign(sin(t));
float curve=sin(lose*3.14159);
vec3 crown=vec3(0.,5.92,0.);
vec3 landing=mix(crown,target,smoothstep(.12,.66,f));
vec3 arc=vec3(side*(.66+.84*w)+.24*sin(lose*8.+u*15.),.24+v*1.21,cos(phi)*1.53);
p=mix(p,landing,lose)+curve*arc;
col=mix(col,mix(vec3(1.,.48,.12),vec3(1.,.96,.69),w),smoothstep(.0,.42,release));
opacity*=(1.-cover)*(1.-smoothstep(.49,.998,lose))*(1.+.42*curve);
vec4 mv=modelViewMatrix*vec4(p,1.);
gl_Position=projectionMatrix*mv;
gl_PointSize=clamp(height*(.034+.093*pow(w,4.))/(-mv.z),1.,16.);
tint=vec4(col,opacity*(.39+.78*u));}`,fragmentShader:"varying vec4 tint;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(tint.rgb,tint.a*(exp(-d*3.7)+.66*(1.-smoothstep(.02,.28,d))));}"}));return i.add(s),s.frustumCulled=!1,s.renderOrder=6,(o,a)=>{var f,u;const c=((f=o.depart)==null?void 0:f.release)||0,l=((u=o.depart)==null?void 0:u.start)??o.letter;s.material.depthTest=!1,s.visible=l>1.55&&c<1,r.release.value=c,r.cover.value=o.cover||0,r.a.value=o.a,r.height.value=a,r.letter.value=l,t.setDrawRange(0,o.low?12500:e)}}const Sn=(i,e,t)=>Fe(Qe(i)*e,t,mt(i)*e),Hr=i=>1.83*Math.max(.015,(5.59-i)/5)**.87;function r1(i){const e=It(i),t=[],n=[],r=[],s=(S,C,x="#ffb55d",v=0)=>t.push([S,C,new lt(x).convertLinearToSRGB(),v]);let o=[],a=[];for(let S=0;S<17;S++){let C=S/17,x=.48+5.23*C,v=Math.floor(24-16*C),A=$e()*$t;for(let L=0;L<v;L++){const I=A+$t*(L+$e()*.36)/v,N=.38+.62*(1-C),k=Hr(x)*(.83+$e()*.16),G=.45+$e()*.41,B=$e()*.36-.18,U=$e()*.21-.1,X=$e(),$=.54+.42*$e(),te=Sn(I+1.571,1,0),fe=K=>Sn(I+B*K,k*K,x+U+N*(G*(1-K)**1.39+.035*K**8)),ce=fe(.68+.31*$e());ce.y+=$e()*.16,ce.addScaledVector(Sn(I,1,0),.12),s(ce,.15+$e()*.225,L%7?"#ffad48":"#fff1b2",3);for(let K=0;K<26;K++){let _e=.08+K*.0357,z=K%2?1:-1,ne=fe(_e),Se=$e(),Ae=Sn(I+B*_e,1,0),be=N*(.9+.18*$e()),We=Ae.clone().multiplyScalar(be*(.19+$e()*.104)).addScaledVector(te,z*be*(.41-.31*_e)*(.69+$e()*.57));We.y=be*(Se*.218-.157);const it=$*(.53+Se*.46),D=Math.max(0,X*.54+Se*.53+_e*.35-.76)*1.43;for(let se=0;se<26;se++){let ie=se/26,Q=ne.clone().addScaledVector(We,ie);Q.y+=.089*be*ie*ie;let ee=se*2.4+$e()*.42,he=be*(.094+.096*$e())*(1-.38*ie),le=Q.clone().addScaledVector(We,.25).addScaledVector(te,he*Qe(ee)*.59).addScaledVector(Ae,he*.3);le.y+=he*(mt(ee)*.64+.21+ie*.35);let ge=(.007+.013*$e())*be,He=ge*mt(ee),ke=ge*Qe(ee);o.push(Q.x-He,Q.y+ke,Q.z-ge*.51,Q.x+He,Q.y-ke,Q.z+ge*.51,le.x,le.y,le.z);let R=(.08+.78*_e*_e+.24*ie)*it*(.78+.33*$e()),y=D*Math.max(0,mt(ee)*.53+.26+ie*.54),W=Math.exp(-Q.distanceToSquared(ce)*24)*(.64+.32*$e());for(let q=0;q<3;q++){let ae=R*(q===2?1.31:.59),J=y*(q===2?1.11:.46);a.push(.006+ae*.069+J*.61,.039+ae*.423+J*.84,.036+.313*ae+J*.95,W*(q===2?.62:.27))}}}}}const c=new ht;c.setAttribute("position",new Ze(o,3)),c.setAttribute("pine",new Ze(a,4));const l=ut(e,c,new Dt({uniforms:{time:An,bloom:as,growth:Sr},side:rn,vertexShader:`uniform float time,bloom,growth;attribute vec4 pine;varying vec3 shade;
    void main(){
      vec3 p=position;float sweep=.12*sin(4.*position.x+2.*position.z)+.09*cos(5.*position.z-1.7*position.y);
      float g=smoothstep(-.28,.6,growth-p.y+sweep);
      p.xz*=.53+.47*g;p.y-=.28*(1.-g);
      p.x+=.01*sin(time*1.5+3.*p.y+2.*p.z);
      vec3 world=(modelMatrix*vec4(p,1.)).xyz;
      float edge=pow(abs(normalize(world.xz).x),4.);
      float light=.82+.19*edge-.11*world.x+.06*cos(p.y*17.+p.z*5.);
      float lum=.71+.24*sin(time*1.6+p.y*5.+p.z*6.);
      float wave=exp(-pow(abs(p.y+growth*3.2-32.),2.));
      shade=pine.rgb*light*(.72+.28*bloom)+vec3(1.,.446,.074)*pine.a*(lum+.37*wave)*bloom;
      shade+=vec3(.015,.09,.14)*edge*pine.g;
      shade+=vec3(.74,.33,.088)*pow(1.-g,1.23)*(.31+pine.g);
      gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);if(g<.005)gl_Position.z=5.*gl_Position.w;
    }`,fragmentShader:"varying vec3 shade;void main(){gl_FragColor=vec4(shade,1.);}"})),f=[];for(let S=0;S<o.length/3;S+=6)f.push(S,S+1,S+2);const u=new ul(f,1),h=[],d=It(e);for(let S=0;S<=480;S++){let C=S/480,x=C*$t*4.34+1.18,v=.57+C*4.84+.134*Qe(2*x+1.1),A=Hr(v)+.093+.069*Qe(x*3),L=Sn(x,A,v);h.push(L),S%3===0&&s(L.clone().add(Sn(x,.05,-.068)),.111,S%9?"#ffbd61":"#ffebbb",1)}qa(d,xt("#f5b85a",4,.41,!0),h,S=>.037-.024*S,(S,C,x)=>Fe(0,1,0).applyAxisAngle(x,.88*Qe(S*45)-.2),xt("#ffce7a",6,1,!0),560,.13);const g=It(e);for(let S=0;S<9;S++){let C=S*2.4,x=.99+S%4*.86;for(let v=0;v<29;v++){let A=C+v*.033,L=x-.27*Qe(v*Math.PI/28);fn(g,ui,v%4?.019:.032,...Sn(A,Hr(L)+.133,L).toArray())}}jn(g);const _=[];function m(S){let C=new Di;S(C),jn(C),_.push(C)}for(let[S,C]of[oo,ui,xt("#086c6c"),xt("#d5e5ff"),xt("#8fdcd7",3,.76),ft].entries())m(x=>{if(fn(x,C,1),ut(x,new yr(.23,.29,.26,10),ft,0,1.045),ut(x,new gi(.16,.037,5,10),ft,0,1.24),S===4)for(let v=0;v<23;v++)fn(x,ho,.043,$e()-.5,$e()*1.36-.68,$e()*.9-.35);if(!S)for(let v=-1;v<=1;v++)ut(x,new gi(1-v*v*.018,.022,4,28),ft,0,v*.18).rotation.x=1.571});m(S=>Ya(S,1.62,Ln,!1)),m(S=>{Gi(S,ft,1),Gi(S,po,.89,0,0,.22)}),m(S=>Dc(S,1.18)),m(S=>{for(let C=0;C<6;C++){let x=It(S);x.rotation.z=C*$t/6;let v=xt("#edfcff",3,.91);Ft(x,v,.11,1.33,.115,0,.63);for(let A of[-1,1])Ft(x,v,.08,.56,.098,.18*A,.85).rotation.z=-.72*A}fn(S,ui,.25)}),m(S=>{ut(S,new ml([[.02,.86],[.45,.79],[.62,.55],[.71,-.18],[.95,-.54],[1,-.68],[.91,-.74],[.82,-.58],[.2,.44]].map(C=>new ye(...C)),16),ft),fn(S,oo,.26,0,-.69),Ya(S,.63,Ln,!1).position.y=.81}),m(S=>{let C=new ki([Fe(0,-1.33,0),Fe(0,.73,0),Fe(.23,1.08,0),Fe(.72,1,0),Fe(.84,.57,0)]);for(let x=0;x<16;x++)Fn(S,x%2?ui:Ln,[0,.5,1].map(v=>C.getPointAt((x+v)/16)),.2,3)}),m(S=>$s(S,xt("#143938",5),ft));for(let S=0;S<11;S++){let C=.77+.415*S,x=Math.floor(14-S*.86);for(let v=0;v<x;v++){let A=v*$t/x+S*2.4,L=C+$e()*.23-.1,I=(v+S*3)%4===0?[6,7,9,6,11,8,10,12][(S*5+Math.floor(v/4))%8]:Math.floor($e()*6),N=(.082+$e()*.065)*(1-S*.033)*(I===6?1.14:1),k=Sn(A,Hr(L)+.074,L),G=new en;G.position.copy(k),G.rotation.set(0,A,($e()-.5)*.65,"YXZ"),n.push({obj:G,type:I,scale:N,at:k,z:G.rotation.z,hit:-9}),s(k.clone().add(Sn(A-.035,N,.052)),.18,"#fff5e2",2)}}_.forEach((S,C)=>{let x=n.filter(v=>v.type===C);for(let v of S.children){let A=new ph(v.geometry,v.material,x.length);A.frustumCulled=!1,e.add(A),r.push([A,x])}});for(let S=0;S<960;S++){let C=.62+4.79*$e();s(Sn($t*$e(),Hr(C)+$e()*.244,C),.048+.102*$e(),S%3?"#ffb543":"#fbeacf",S%4?0:2)}const p=Dc(e,.37,xt("#ffcb7b",3,.93));p.position.y=5.92;const w=new ht;w.setAttribute("position",new Ze(t.flatMap(S=>S[0].toArray()),3)),w.setAttribute("data",new Ze(t.flatMap(S=>[S[1],S[3]]),2)),w.setAttribute("color",new Ze(t.flatMap(S=>S[2].toArray()),3));const b={value:800},M=new Dt({uniforms:{time:An,bloom:as,growth:Sr,res:b},transparent:!0,blending:Jn,blendSrc:Tn,blendDst:Wt,blendSrcAlpha:Kn,blendDstAlpha:Wt,vertexColors:!0,depthWrite:!1,vertexShader:`uniform float time,bloom,growth,res;attribute vec2 data;varying vec4 tint;varying float mode;
void main(){float seed=position.x*42.+position.y*31.;mode=data.y;vec3 p=position;
float f=.74+.31*sin(time*(1.7+sin(seed))+seed);
if(mode==1.)f+=.56*pow(.5+.5*cos(p.y*6.-time*4.),6.);
if(mode==2.)f=pow(.5+.5*sin(time*2.+seed),16.);
vec4 mv=modelViewMatrix*vec4(p,1.);mv.z+=mode==3.?.069:.019;gl_Position=projectionMatrix*mv;
gl_PointSize=data.x*res*1.45/(-mv.z)*(1.+f*.38);
tint=vec4(color,.94*f*bloom*smoothstep(.48,.91,growth-p.y));}`,fragmentShader:`varying vec4 tint;varying float mode;
void main(){vec2 a=abs(gl_PointCoord-.5)*2.;float r=length(a);float f=exp(-r*5.2)*1.26+1.-smoothstep(.043,.16,r);if(mode>2.5)f=.75*exp(-r*3.7)+.82*(1.-smoothstep(.025,.06,r));
if(mode>1.5&&mode<2.5)f+=2.*exp(-min(a.x,a.y)*49.)*max(0.,1.-r);
gl_FragColor=vec4(tint.rgb+vec3(.12,.27,.37)*(1.-smoothstep(.05,.13,r)),min(1.,f)*tint.a*(1.-smoothstep(.7,1.,r)));}`}),P=new ji(w,M);P.renderOrder=4,e.add(P);function T(S,C,x){!!c.index!==x&&c.setIndex(x?u:null),b.value=C;let v=Sr.value;for(let[L,I]of d.children.entries()){let N=Math.min(1,Math.max(0,(v-1.14)/4.9)),k=I.geometry.index.count;I.geometry.setDrawRange(0,N===1?k:Math.floor(N*(L?k:560*10*6)/6)*6)}g.visible=v>4.62;const A=.68+.32*Ni.smoothstep(v,4.62,6.15);g.scale.set(A,1,A);for(let L of n){let{obj:I,at:N,scale:k,z:G}=L,B=S-L.hit,U=B>2?0:Math.exp(-3*B);I.rotation.z=G+.035*Qe(S+N.x*7)+U*(L.type===10?1:.6)*Qe(15*B),I.scale.setScalar(k*Math.max(1e-5,Ni.smoothstep(v-N.y,.12,.82))*(1+U*.4)),I.updateMatrix()}for(let[L,I]of r)I.forEach((N,k)=>L.setMatrixAt(k,N.obj.matrix)),L.instanceMatrix.needsUpdate=!0;p.rotation.y=.4*Qe(.83*S)}return{tree:e,top:p,items:n,update:T,needles:l}}function s1(i){let e=It(i),t=It(e);for(let[s,o,a,c,l]of[[-1.44,.53,.31,xt("#113739",5),ft],[-1.13,1,.214,xt("#652526",5),ft],[1.15,.65,.32,xt("#062433",5),ft],[1.48,.9,.202,xt("#15433a",5),Ln],[.75,1.13,.221,xt("#640f18",4),ft],[-.55,1.35,.18,ft,Ln]]){let f=$s(t,c,l);f.root.position.set(s,a*.8,o),f.root.rotation.y=s*.55,f.root.scale.setScalar(a)}ut(t,new yr(.119,.23,1.58,16),xt("#573a29",5),0,.79);for(let s=0;s<10;s++){let o=1.47+.37*s,a=.16+.123*(.5+.5*Qe(s*7.48)),c=$s(t,xt(["#113846","#142c31","#6a1a21","#976327"][s%4],5),s%2?ft:Ln);c.root.position.copy(Sn(o,1.63+.14*mt(s*4),a*.8)),c.root.rotation.y=o+.17*mt(s),c.root.scale.setScalar(a)}for(let s of[-1,1])for(let o of[-1,1]){let a=It(t,s*1.02,0,o*1.45);Ft(a,ho,.178,.245,.18,0,.155);for(let c of[-.09,.09])for(let l of[-.09,.09])Ft(a,ft,.02,.29,.02,c,.155,l);if(ut(a,new yr(.056,.18,.145,4),oo,0,.35).rotation.y=.785,o>0)for(let c=0;c<3;c++){let l=It(t,s*(.44+.12*c),.07,1.56+$e()*.2);for(let f=0;f<16;f++)fn(l,xt("#985349"),.032,.046*Qe(f*2.4),f*.009,.046*mt(f*2.4)).scale.y=.047}}let n=It(t,-.71,.165,1.7);fn(n,ui,.167),fn(n,ui,.124,0,.215);for(let s of[-1,1])fn(n,xt("#2d1727"),.016,s*.045,.228,.111);fn(n,oo,.024,0,.19,.12),ut(n,new gi(.113,.033,7,22),Ln,0,.124).rotation.x=1.57,ut(n,new yr(.077,.1,.118),Ln,0,.362),fn(n,ui,.039,0,.44),jn(t);let r=$s(e,xt("#641021",4),ft);return r.root.position.set(0,.232,1.75),r.root.rotation.y=-.16,r.root.scale.setScalar(.3),Gi(r.base,ft,.465,0,-.11,1.04),Gi(r.base,po,.38,0,-.105,1.17),{base:e,secret:r}}const Nn=i=>Math.max(0,Math.min(i,1)),re=(i,e,t)=>{let n=Nn((t-i)/(e-i));return n*n*(3-2*n)};function o1(i,e){let t=new Ng({canvas:i,alpha:!0,antialias:!1,powerPreference:"high-performance"}),n=new uh,r=new vn(39.31,1,.1,60),s=It(n),o=Yg(n),{tree:a,top:c,items:l,update:f,needles:u}=r1(s),{base:h,secret:d}=s1(s);const g=Zg(o),_=e1(n,u,o),m=Fe(),p=i1(n),w=n1(s),b=Kg(n);let M=ut(n,new Hi(40,40),new ro({color:198172,transparent:!0,depthTest:!1,depthWrite:!1}));M.frustumCulled=!1,M.renderOrder=5;let P=document.createElement("canvas");P.width=P.height=128;let T=P.getContext("2d"),S=T.createRadialGradient(64,64,0,64,64,64);S.addColorStop(0,"#190925ef"),S.addColorStop(1,"#180e3200"),T.fillStyle=S,T.fillRect(0,0,128,128);const C=new ro({map:new nf(P),transparent:!0,depthWrite:!1});for(let[K,_e,z]of[[0,1.9,.72],[.9,1.35,1.03],[-1.19,1.32,1.23],[-.56,1.67,.69],[1.5,.91,.8],[0,.45,3.9]]){let ne=ut(h,new Hi(z,.19+z*.086),C,K,0,_e);ne.renderOrder=-2,ne.rotation.x=-Math.PI/2,ne.scale.y=3.9}let x=Gi(n,po,1);const v=t1(t,e),A=Jg(n);t.autoClear=!1;let L,I,N;const k=Fe(),G=Fe(),B=Fe();function U(K,_e,z){L=K,I=_e,N=z,r.aspect=K/_e,v.resize(K,_e,z),t.setDrawingBufferSize(K,_e,z)}const X=(K,_e)=>{let z=K.clone();return _e&&z.applyMatrix4(_e.matrixWorld),z.project(r),[(z.x+1)*L/2,(1-z.y)*I/2,z.z]},$=Fe();function te(K){var Le,ue,we,ze;let{t:_e,a:z,turn:ne,zoom:Se,letter:Ae,show:be,hold:We,fly:it}=K;An.value=_e;let D=re(.24,1.62,z),se=re(.71,2.41,z),ie=re(1.51,3.41,z),Q=re(9.9,14,z),ee=re(0,2,((Le=K.depart)==null?void 0:Le.start)??Ae)*(1-(((ue=K.depart)==null?void 0:ue.pull)||0)),he=re(1.7,4.5,((we=K.depart)==null?void 0:we.start)??Ae)*(1-(((ze=K.depart)==null?void 0:ze.pull)||0));const le=K.depart?re(0,4,K.depart.start)*Math.sin(Math.PI*K.depart.pull)**2:0;let ge=re(0,2,be)*(1-re(19,22,be)),He=re(9.85,10.32,z),ke=Math.min(1,r.aspect/.446),R=Se*(1+((.18-.175*(1-re(.52,1.19,r.aspect)))*re(2.5,6.94,z)-.081*re(1.1,2.87,z)*(1-re(4,6,z)))*(1-Q)+ee*.65+le*.042-he*.59-ge*.28)*ke;const y=K.demo>=0?K.demo:K.show>0?K.show-1:K.t-K.surge;K.wings=re(.05,1.52,y)*(1-re(4.03,6.7,y))*(1-ee),R*=1-K.wings*(.028+.292*(1-re(.42,1.32,r.aspect)));const W=re(1.83,3.98,z)*(1-re(4.03,5.99,z)),q=re(1.2,3.85,z)*(1-re(4.02,6.68,z)),ae=re(4.03,4.65,z)*(1-re(4.65,6.4,z));R*=1+.079*W-.088*ae,r.zoom=R,r.updateProjectionMatrix(),r.position.set(0,2.95+1.61*re(1.11,3.38,z)*(1-re(4.15,6.35,z))-.02*re(5.18,6.38,z)*(1-re(6.6,8,z))-.96*ee+.92*he+le*.11+1.08*ge,14);const J=(K.tilt||0)+.226*q,Ue=-ne-.204*q+.064*re(4.26,6.4,z)*(1-re(6.4,9.66,z));k.set(0,r.position.y,0),r.position.set(14*Qe(Ue)*mt(J),k.y+14*Qe(J),14*mt(Ue)*mt(J)),r.lookAt(k),r.updateMatrixWorld(),r.getWorldDirection(G),M.position.copy(r.position).addScaledVector(G,2),M.quaternion.copy(r.quaternion),B.set(-1.19*Qe(ne),0,1.19*mt(ne));let de=o.root;if(de.visible=z<3.6,de.rotation.set(.282+.031*Qe(_e*.78),-.324+.13*Qe(.61*_e),-.04+.026*Qe(_e*1.27)+.009*Qe(z*18)*Qe(Math.min(1,z)*Math.PI)),de.position.set(0,2.727+.074*Qe(_e*1.66)-ie*1.84,0),de.scale.setScalar(1.155*(1-.205*ie)*Math.min(1,r.aspect/.41)),o.lid.position.set(-se*1.94,.68+D*1.96-.71*re(1.61,2.62,z),-se*1.48),o.charge.value=re(.07,.83,z),g(z,I*N),o.lid.rotation.set(-se*.47,se*.64,se*.65),o.knot.scale.set(1+.046*D,1-.06*D,1+.064*D),o.knot.rotation.y=.073*D,Sr.value=(z-5.77)*1.6,as.value=(.56+.44*He+.72*Math.exp(-Math.abs(z-10.24)*2)+K.flare)*(1-.58*ee)*(1-.19*K.wings*(1-re(.55,1.12,r.aspect))),a.visible=z>5.72,a.rotation.y=(1-re(5.44,10.24,z))*-1.21,h.visible=z>5.84,h.position.y=-.1*(1-re(5.84,7.38,z)),h.scale.setScalar(Math.max(.001,re(5.84,7.38,z))),d.lid.position.y=.68+re(1.58,2.57,Ae)*1.62,d.lid.rotation.z=re(1.58,2.57,Ae)*-.78,c.visible=z>8.96,c.scale.setScalar(.37*re(8.96,10.22,z)),a.visible&&f(_e,I*N,!!K.thinBranches),c.rotation.y-=ne,d.root.rotation.y=-.16,b(K,I*N,r,1-he),x.visible=!!(We||it),x.visible){let[Re,Me,Xe]=it||We;x.position.set((Re-L/2)*8.54/I/R,r.position.y-(Me-I/2)*8.54/I/R,2),x.scale.setScalar(.255*Xe/R),x.position.set((Re-L/2)*8.55/I/R,-(Me-I/2)*8.55/I/R,-12).applyMatrix4(r.matrixWorld),x.quaternion.copy(r.quaternion),x.rotateY(Qe(_e*3)*.74)}M.material.opacity=he*.86,M.visible=he>0,p(K,I*N),de.updateMatrixWorld(),_(K,I*N,r,m.set(0,.53,.3).applyMatrix4(de.matrixWorld),a.rotation.y),w(I*N,re(8.35,10.68,z)*(1-he),K.flare*1.8+Math.exp(-Math.abs(z-10.27)*1.9),Sr.value,K.low);const Pe=X(B)[1]/I;A(K,I*N,r.aspect,.805+.43*(Pe-.82)*re(4.2,6.5,z)),v.draw(n,r,1-Pe,re(5,7,z)*(1-he),K.flare,K),K.star=X($,c),K.gift=X(Fe(0,0,1.24),d.root),K.giftVisible=mt(ne)>.12,K.giftVisible||(K.gift=[-1e4,-1e4]),K.seam=X(Fe(0,.53,.3),de),K.lamps=[-1,1].flatMap(Re=>[1,-1].map(Me=>X(Fe(Re*1.02,.16,Me*1.45)))).filter(Re=>Re[2]<.9892),K.charm=X(Fe(0,-.677,1.268),o.lid),K.center=X(Fe(0,3,0)),K.base=X($),K.obj=l,K.tree=a;for(let Re of l)Re.screen=X(Re.at,a)}function fe(){for(let K of[n])K.traverse(_e=>{var z,ne;(z=_e.geometry)==null||z.dispose(),(ne=_e.material)==null||ne.dispose(),_e.isInstancedMesh&&_e.dispose()});o.foil.dispose(),v.dispose(),t.dispose()}return{render:te,resize:U,dispose:fe,renderer:t,prepare:async()=>{t.compileAsync&&await t.compileAsync(n,r)}}}const{sin:_t,cos:Pt,random:Lt,PI:br,pow:Qo}=Math,Wn=2*br,Za="#ff78ad",ao="#ffd089",ls="#fff4ef",bf="#6becff";function Ef(i,e=!1){let t=document.createElement("canvas");t.width=t.height=128;let n=t.getContext("2d"),r=n.createRadialGradient(64,64,0,64,64,64);for(let[s,o]of[[0,ls],[.045,i],[.23,i+"66"],[.6,i+"1a"],[1,i+"00"]])r.addColorStop(s,o);if(n.fillStyle=r,n.fillRect(0,0,128,128),e){n.translate(64,64),n.fillStyle="#fffadc";for(let s=0;s<4;s++)n.rotate(br/2),n.beginPath(),n.moveTo(-3,0),n.lineTo(0,s%2?64:46),n.lineTo(3,0),n.fill()}return t}let qs=[ao,Za,ls,bf].map(i=>Ef(i)),a1=Ef(ao,!0),lo=document.createElement("canvas");lo.width=lo.height=64;let bn=lo.getContext("2d");bn.translate(32,32);bn.strokeStyle=ls;bn.lineWidth=2;for(let i=0;i<6;i++)bn.rotate(br/3),bn.beginPath(),bn.moveTo(0,0),bn.lineTo(0,30),bn.moveTo(-8,23),bn.lineTo(0,14),bn.lineTo(8,23),bn.stroke();function l1(i,e,t,n){let r=e.getContext("2d"),s=t.getContext("2d"),o=r,a,c,l,f=0;const u=Array.from({length:1100},(v,A)=>[Lt(),Lt(),Lt(),Lt(),A]),h=[],d=[],g=[],_=[],m=[];function p(v,A,L,I=0,N=1){N<=.005||L<.25||(o.globalAlpha=Nn(N),o.drawImage(I===4?a1:qs[I],v-L,A-L,2*L,2*L))}function w(v,A,L){a=v,c=A,l=Math.min(c,a*2.12);for(let I of[e,t])I.width=v*L,I.height=A*L,I.getContext("2d").setTransform(L,0,0,L,0,0)}function b(v,A,L=3){for(let I=0;I<L;I++){let N=Lt()*Wn,k=(L>5?31:7)+Lt()*(L>5?93:26);h.push({x:v,y:A,vx:Pt(N)*k,vy:_t(N)*k,life:Lt()*.85+.29,t:i.t,j:Lt()})}h.length>440&&h.splice(0,h.length-440)}function M(v,A){d.push({x:v,y:A,t:i.t}),b(v,A,40)}function P(v){for(let A=0;A<v;A++)_.push([i.t+Lt()*v*.09,a*(.28+.99*Lt()),c*Lt()*.33,.48+Lt()*.78])}function T(v,A,L,I=0,N=.14){const k=[];for(let G=0;G<146;G++){let B=Wn*G/146,U=.54+Lt()*.55,X=(v===1?1.09:1)*U,$=0,te=Lt()-.5;(v===0||v===5)&&(X=v===5&&G%2?.68:.99,$=G%9?1:2),v===2&&(X*=.35+.7*Lt(),$=G%3?0:2),v===3&&(X*=.38+.32*(G%3),$=G%3?0:1),v===4&&(X*=.3+Lt()*.9,$=G%2?3:2);let fe=_t(B)*X,ce=Pt(B)*X;(v===0||v===5)&&(fe=_t(B)**3*X,ce=-(13*Pt(B)-5*Pt(2*B)-2*Pt(3*B)-Pt(4*B)+2)*X/16),k.push([fe,ce,$,Lt(),te])}g.push({kind:v,x:A,y:L,size:N,start:i.t+I,dots:k,phase:0})}function S(v){const A=i.t-v.start,L=A-.74,I=v.size*l,N=a*v.x,k=c*v.y;if(A<0)return;if(v.phase||(n.fx("launch"),v.phase=1),L<0){for(let U=0;U<18;U++){let X=Nn(A/.74-U*.012);p(N+10*_t(X*br),k+c*.55*(1-X)**2,6-U*.21,0,1-U/18)}return}v.phase===1&&(v.phase=2,n.fx("boom",v.kind));const G=v.kind===4?3:v.kind===5||v.kind===0?1:0;if(p(N,k,I*1.7,G,Math.exp(-L*3.85)),p(N,k,I*.43,4,Math.exp(-L*7.2)),L<1.9)for(let U=0;U<52;U++){let X=U/52,$=u[U][0],te=I*(.06+.75*$)*(.51+X*.86);o.globalAlpha=(.045+.18*$)*(1-X)*(1-re(.14,1.9,L)),o.drawImage(qs[G],N-te*.5,c*(.705+X*.272),te,c*.023)}let B=i.low?2:i.a<14?4:6;for(let[U,X,$,te,fe]of v.dots){let ce=1-re(.53+te*.34,1.53+te*.97,L);if(ce){if(v.kind!==5&&v.kind!==0){o.lineWidth=(.43+.66*te)*Math.min(1.5,l/760),o.strokeStyle=[ao,Za,ls,bf][$];let K=(.21+.36*te)*(v.kind===1?1.45:1),_e=v.kind===1?.27:.108,z=i.low?3:i.a<14?4:6,ne,Se;for(let Ae=0;Ae<=z;Ae++){let be=Math.max(0,L-K*Ae/z),We=I*(1-Math.exp(-3*be))*(1+.26*fe),it=N+We*U,D=k+We*X+I*_e*be*be;Ae>0&&be>0&&(o.globalAlpha=ce*(.39+.44*te)*(1-(Ae-.7)/z),o.beginPath(),o.moveTo(ne,Se),o.lineTo(it,D),o.stroke()),ne=it,Se=D}}for(let K=0;K<B;K++){let _e=Math.max(0,L-K*.126/B),z=(1-Math.exp(-3*_e))*I*(1+.26*fe),ne=N+z*U,Se=k+z*X+I*_e*_e*(v.kind===1?.27:.108);p(ne,Se,(K===0?5.5:2.5)*(.76+te*.6),$,(1-K/B)*ce*(.72+.26*Pt(12*_e+56*te))),!K&&te>.949&&p(ne,Se,10,4,ce)}}}}function C(v){let A=document.createElement("canvas");A.width=650,A.height=175;let L=A.getContext("2d");L.font="130px Vibes,serif",L.textAlign="center",L.fillText(v,325,126,603);let I=L.getImageData(0,0,650,175).data;m.length=0;for(let N=0;N<175;N+=2)for(let k=0;k<650;k+=2)I[(N*650+k)*4+3]>60&&m.push([k/650-.5,N/650-.13,Lt()-.5,Lt(),Lt()])}function x(v){let{a:A,t:L,letter:I,show:N,hold:k}=i;f+=v*(1-.81*re(0,2,I)),o=s,o.clearRect(0,0,a,c),o.globalCompositeOperation="lighter";for(let[B,U,X,$,te]of u){if(te>(i.low?185:730))break;let fe=X**5*2+.68;p(B*a,U*c*.73,te%43?fe*1.7:fe*6,te%43?2:4,.29+.28*_t($*35+L*(1+X)))}for(let B of g)S(B);for(;g.length&&L-g[0].start>3.4;)g.shift();(A===0||A>10)&&Lt()<v*.19&&P(1);for(let[B,U,X,$]of _){let te=(L-B)*$;if(!(te<0||te>1.35))for(let fe=0;fe<45;fe++){let ce=te-fe*.006;p(U-ce*l*.59,X+ce*.24*l,fe?3:11,fe?2:4,(1-fe/45)*re(0,.15,te)*(1-re(.53,1.2,te)))}}for(;_.length&&L-_[0][0]>5;)_.shift();o=r,o.clearRect(0,0,a,c),o.globalCompositeOperation="lighter";for(let[B,U,X,$,te]of u){if(te>(i.low?151:440))break;let fe=f*(.014+.064*X)+U,ce=c*(fe%1.07-.035),K=(B*a+l*(.027*_t(1.7*fe+12*$)+.024*_t(f*.71+$*7))+a)%a,_e=(.13+.41*$)*(.64+.36*_t(15*U+L));if(te%83===1){o.save(),o.translate(K,ce),o.rotate(L*.43+X*4),o.globalAlpha=_e*.72;let z=4+9*$;o.drawImage(lo,-z,-z,2*z,2*z),o.restore()}else te%11===0?p(K,ce,7+16*X,te%2?0:3,_e*.38):(o.fillStyle=te%4?ls:ao,o.globalAlpha=_e,o.beginPath(),o.arc(K,ce,.27+X*1.02,0,Wn),o.fill())}for(let B=0;B<(i.low?85:175);B++){let[U,X,$,te]=u[B],fe=U*Wn+.12*L,ce=(X+L*(.032+te*.024))%1,K=l*(.045+.203*$);p(a/2+K*_t(fe+ce*4),c*.79-ce*l*.57,(B%8?3.8:11)*(.54+$),B%8?2*(B%2):4,_t(br*ce)*(.45+.4*_t(L*2+U*88)))}if(i.flat&&A>2.85&&A<5.6){let B=re(2.85,3.92,A)*(1-re(4.66,5.6,A));for(let U=0;U<3;U++)for(let X=0;X<168;X++){let $=X/168,te=U*Wn/3+$*8.2+1.85*A,fe=l*(.01+.293*$);p(a*.5+Pt(te)*fe,c*.5-_t(te)*fe*.63,(U===1?7:5)*(.59+$),U,B*.36*(.65+.35*Pt($*27-A*6)))}p(a*.5,c*.5,l*.171,3,B)}if(A<3.8){let B=1-re(1.49,2.69,A),[U,X]=i.seam;p(U,X,l*(.19+.24*re(.3,1.8,A)),0,B*(.018+.36*re(.17,1.33,A))),p(U,X,l*.49,3,B*(.037+.028*_t(L*2))),p(i.charm[0]-l*.011,i.charm[1]-l*.009,18,4,B*(.25+.66*Qo(.5+.5*Pt(L*2.17),5)));for(let $=0;$<140;$++){let te=($/140+.15*L)%1,fe=Wn*te;p(a/2+.204*l*Pt(fe),c*.514+l*(.065*_t(fe)-.08*Pt(fe))+_t($*18)*4,2+$%4,$%6?0:2,B*(.39+.3*_t(6*fe))*re(.12,.52,_t(fe)))}}if(A>8.9&&I<3.4){let[B,U]=i.star,X=re(8.91,10.17,A)*(1-re(.4,2.86,I)),$=Math.exp(-Math.abs(A-10.19)*4);if(A<10.5)for(let ce=0;ce<52;ce++){let K=re(8.91,10.17,A-ce*.01);p(B+l*.42*(1-K),U-c*.36*(1-K)+.12*c*_t(K*br),ce?6:33,ce?0:4,(1-ce/52)*(1-X))}p(B,U,l*(.143+.23*$),0,X*(.66+.29*_t(L*2))),p(B,U,l*.048,4,X*.94);let te=X*(.34+.19*Pt(L*2)+.26*i.flare);if(o.globalAlpha=te,o.drawImage(qs[0],B-l*.215,U-l*.0035,l*.43,l*.007),o.globalAlpha=te*.75,o.drawImage(qs[0],B-l*.13,U-l*.009,l*.26,l*.018),A<12.9&&A>10.17){let ce=(A-10.17)/2.73;o.save(),o.translate(a/2,i.base[1]),o.scale(1,.117),G(0,0,l*.59*ce,.79*(1-ce)),G(0,0,l*.56*ce,.43*(1-ce)),o.restore()}for(let ce=0;ce<16;ce++)p(B+Pt(ce*4+L)*l*.055,U+_t(ce*4+L)*l*.019,2.8,0,X);if(A>10.16&&A<11.82){let ce=(A-10.16)/1.66;G(B,U,l*.44*ce,1-ce);for(let K=0;K<170;K++){let[_e,z,ne]=u[K];p(B+l*.4*ce*_e*Pt(K),U+l*.4*ce*_e*_t(K)+ce*ce*60,3+6*z,K%2,1-ce)}}A>10&&A<11.43&&p(B,U+l*(A-10)*.49,l*.25,0,_t((A-10)*2.19)*.76);let fe=re(9,11,A)*(1-re(.4,2.86,I));p(i.gift[0],i.gift[1],l*.067,1,fe*(.53+.28*_t(L*3))),p(i.gift[0]-7,i.gift[1]-7,12,4,fe*Qo(.5+.5*_t(L*3),4));for(let[ce,K]of i.lamps)p(ce,K,38,0,fe*.82)}function G(B,U,X,$){o.strokeStyle="#ffd9b7",o.lineWidth=1.25,o.globalAlpha=Nn($),o.beginPath(),o.arc(B,U,X,0,Wn),o.stroke()}if(!i.tree&&I>1.6){let B=re(1.6,4.6,I);for(let U=0;U<820;U++){let[X,$,te]=u[U],fe=Wn*X,ce=(.5+.5*Qo($,.31))*l*.155;p(a*.5+_t(fe)**3*ce*B,c*.82*(1-B)+B*(c*.33-ce*(13*Pt(fe)-5*Pt(2*fe)-2*Pt(3*fe)-Pt(4*fe)+2)/16),2+te*4,1,B*.68)}}if(k){let[B,U,X]=k;G(B,U,30*X,.64*X);for(let $=0;$<95;$++){let[te,fe,ce]=u[$],K=(1-X)*l*.23*fe+24,_e=te*Wn+4*L;p(B+K*Pt(_e),U+K*_t(_e),4+ce*4,$%2,X)}}i.fly&&p(i.fly[0],i.fly[1],57,1,.85);for(let B of d){let U=L-B.t;U<1&&G(B.x,B.y,75*U,1-U)}for(;d.length&&L-d[0].t>1;)d.shift();for(let B of h){let U=L-B.t,X=1-U/B.life;if(X<0)continue;let $=B.x+U*B.vx,te=B.y+B.vy*U+54*U*U;p($,te,12*X,B.j>.8?4:B.j<.5?3:0,X),B.j<.042&&i.hold&&(o.fillStyle=Za,o.font="14px serif",o.fillText("♥",$,te))}for(;h.length&&L-h[0].t>1.2;)h.shift();if(N>13&&N<21){let B=1-re(18.7,21,N),U=Math.min(.95*a,c*.69);for(let[X,$,te,fe,ce]of m){let K=re(13+fe,16.17+fe*.77,N),_e=a/2+U*X+te*a*(1-K),z=.181*c+$*U+c*(1-K)*(ce-.18)*.73;p(_e,z,(1.6+ce*2.62)*U/425,ce>.987?4:fe>.2?0:2,B*(.54+.32*Pt(9*L+te*6))*K)}}}return{render:x,resize:w,trace:b,meteor:P,shell:T,wave:M,words:C,reset(){g.length=_.length=d.length=h.length=0}}}function c1(i){if(!window.AudioContext&&!window.webkitAudioContext){let C=function(){S=!0,T.play().catch(()=>{S=!1})},T=new Audio(i||"./miracle.mp3"),S=!1;return T.loop=!0,{unlock:C,get on(){return S},fx(){},restart(){T.currentTime=0},soft(x){T.volume=x},mute(){T.pause(),S=!1},pause(){T.pause()},resume(){S&&C()},dispose(){T.pause()}}}let e,t,n,r,s,o,a=!1,c=0,l=0,f,u=i?new Audio(i):null;const h=[[50,57,62,66,69],[47,54,59,62,66],[43,50,55,59,62],[45,52,57,61,64],[42,49,54,57,61],[40,47,52,55,59]],d=[0,1,2,3,0,4,2,3,1,4,2,0,5,1,2,3,0,2,1,3,4,1,5,3,2,3,0,1,5,3,0,0],g=[[74,0,76,78,0,81],[83,0,81,78,0,74],[79,0,78,76,74,71],[73,0,0,69,0,0],[74,0,76,78,81,86],[85,0,81,78,0,76],[74,0,71,67,0,74],[76,0,0,0,0,81],[83,81,78,74,0,78],[81,0,76,73,0,69],[71,74,79,83,0,81],[78,0,0,74,0,69],[71,0,74,76,0,79],[78,0,74,71,69,66],[67,71,74,79,0,78],[76,0,0,0,69,73]];function _(T,S,C,x,v=.009){let A=e.createGain();return A.connect(T),A.gain.setValueAtTime(1e-5,S),A.gain.linearRampToValueAtTime(x,S+v),A.gain.exponentialRampToValueAtTime(1e-5,S+C),A}function m(T,S,C=.09,x=2.9,v="bell",A=n){let L=440*2**((T-69)/12),I=v==="bow"?[[1,1],[1.003,.39],[2,.11],[3,.046]]:v==="bell"?[[1,1],[2.002,.22],[3.01,.057],[4.16,.025]]:[[1,1],[2,.25],[3.002,.11]];for(let[N,k]of I){let G=e.createOscillator(),B=v==="bow"?x:x/N**.69;G.frequency.value=L*N,G.connect(_(A,S,B,C*k,v==="bow"?.72:.012)),G.start(S),G.stop(S+B+.05)}}function p(T,S,C,x,v=T,A=.01,L=.7,I=t){let N=e.createBufferSource(),k=e.createBiquadFilter();N.buffer=s,N.loop=!0,k.type="bandpass",k.Q.value=L,k.frequency.setValueAtTime(T,S),k.frequency.exponentialRampToValueAtTime(v,S+C),N.connect(k),k.connect(_(I,S,C,x,A)),N.start(S),N.stop(S+C+.05)}function w(){if(!(!a||e.state!=="running"||u))for(l<e.currentTime&&(l=e.currentTime+.035);l<e.currentTime+.36;){let T=Math.floor(c/6)%32,S=c%6,C=h[d[T]],x=g[T%16][S];if(x&&m(x+(T>=16&&S===3?12:0),l,.085,3.95),m(C[[0,1,3,2,4,1][S]],l+.019,S?.045:.08,3.7,"piano"),!S){for(let v=1;v<4;v++)m(C[v],l,.022,5.4,"bow");T%4===0&&(p(560,l,10,.034,184,2,1,n),m(C[2]+24,l,.026,5))}T>15&&S%3===0&&p(7600,l,.53,.016,5100,.04,1,n),l+=.42,c++}}function b(){e=new(window.AudioContext||window.webkitAudioContext),t=e.createGain(),t.gain.value=.68,t.connect(e.destination),n=e.createGain(),n.connect(t),r=e.createConvolver();let T=e.createBuffer(2,Math.floor(e.sampleRate*2.1),e.sampleRate);for(let x=0;x<2;x++){let v=T.getChannelData(x);for(let A=0;A<v.length;A++)v[A]=(Math.random()*2-1)*(1-A/v.length)**3}r.buffer=T;let S=e.createGain();S.gain.value=.28,n.connect(r),r.connect(S),S.connect(t),s=e.createBuffer(1,e.sampleRate,e.sampleRate);let C=s.getChannelData(0);for(let x=0;x<C.length;x++)C[x]=Math.random()*2-1;u&&(u.loop=!0,o=e.createMediaElementSource(u),o.connect(n),u.onerror=()=>{u=null}),f=setInterval(w,110)}function M(){try{e||b(),a=!0,e.resume().then(w),u&&u.play().catch(()=>{u=null,w()}),t.gain.setTargetAtTime(.68,e.currentTime,.03)}catch{a=!1}}function P(T,S=0){if(!a)return;let C=e.currentTime+.007;if(T==="launch")p(470,C,.82,.056,2740,.28,2);else if(T==="boom")p(132,C,1.41,.47,52,.02),p(2800,C+.11,1.4,.044,840,.06),m([86,81,78,83,74,90][S],C,.042);else if(T==="paper")for(let x=0;x<4;x++)p(3600-x*460,C+x*.11,.44,.069,790,.066);else if(T==="open")p(1800,C,.9,.09,450,.11),p(274,C+.48,2,.14,2100,.83),[62,69,74,78,81,86,90].forEach((x,v)=>m(x,C+.66+v*.17,.075));else if(T==="gather")p(360,C,1.47,.093,3520,.89,1.12),m(69,C+.025,.046,2.84,"bow"),m(81,C+.32,.034,2.39,"bow");else if(T==="pulse")p(164,C,1.83,.34,47,.052,.91),p(2900,C+.038,1.49,.058,480,.152),[50,62,69,81,86].forEach((x,v)=>m(x,C+v*.054,.061,3.84,"piano"));else if(T==="shine")[62,69,74,78,81,86,93].forEach((x,v)=>m(x,C+v*.052,.066,4.3));else{let x=[78,81,83,86,90,74][S%6];m(x,C,.089),m(x+(S%2?7:12),C+.124,.04)}}return{unlock:M,fx:P,get on(){return a},soft(T,S=.58){e&&n.gain.setTargetAtTime(T,e.currentTime,S)},restart(){c=0,e&&(l=e.currentTime+.03),u&&(u.currentTime=0)},mute(){a=!1,e==null||e.suspend(),u==null||u.pause()},pause(){e==null||e.suspend(),u==null||u.pause()},resume(){a&&M()},dispose(){clearInterval(f),u==null||u.pause(),e==null||e.close()}}}const at=i=>document.getElementById(i),Tt=window.gift,Ht=at("gl"),rt=c1(Tt.music),cs=i=>i.split("{她}").join(Tt.her).split("{我}").join(Tt.me);function Xr(i,e){at(i).textContent!==e&&(at(i).textContent=e)}document.title=Tt.title;for(let i of["title","description","image"])document.querySelector('meta[property="og:'+i+'"]').content=i==="image"?new URL(Tt.cover,document.baseURI).href:Tt[i];document.querySelector("meta[name=description]").content=Tt.description;for(let[i,e]of Object.entries({first:Tt.invitation[0],second:Tt.invitation[1],tease:Tt.secret,happy:Tt.greeting,love:Tt.dedication,paper:Tt.letter.trim(),last:Tt.last}))Xr(i,cs(e));if(Tt.photoEnabled&&Tt.photo){let i=new Image;i.alt="♡",i.onerror=()=>i.hidden=!0,i.src=Tt.photo,at("paper").append(i)}const f1=document.querySelector("article"),j={a:0,t:0,turn:0,tilt:0,rush:0,surge:-10,twirl:0,isolate:new URLSearchParams(location.search).has("isolated"),zoom:1,letter:0,show:0,hold:null,fly:null,flare:0,low:!1},wt=l1(j,at("fx"),at("sky"),rt);let mo=0,co=-20,qr=0,Vt,nt,Ke,Nt,Cn,Ui=!1,Qs=0,Wi,gs=!1,ja=!1,tt="invite",vi=0,_i=0,dr=0,gr=0,Ja=0,ti=1,Pr=0,wf,Ii,vr=0,Tf="",ea=0,Kr=0,_r=0,qn=0,fs=!1,_n=new Map,nn,Fi,Xi=!1,Ka=0,yt=null,Oi=!1,Ot=null,Yn=0,zi=-20,$a=0;function Gt(i,e,t=!1){let n=at(i),r=Nn(e).toFixed(3);n._last===r&&n._interactive===t||(n._last=r,n._interactive=t,n.style.opacity=r,(n.tagName==="BUTTON"||i==="letter")&&(n.style.pointerEvents=t?"auto":"none",n.inert=!t))}function u1(){j.flat=!0,Ht.style.background="center / contain no-repeat url(./gift.webp)";let i="";return{resize(){},render(e){let t=e.a>4.6?"pine":"gift";i!==t&&(i=t,Ht.style.backgroundImage="url("+(t==="gift"?"./gift.webp":"./pine.webp")+")"),Ht.style.opacity=e.a<4.6?1-re(1,3.8,e.a):re(4.6,8,e.a),Ht.style.backgroundSize="auto 100%",Ht.style.transform="scale("+e.zoom+") translateY("+(t==="gift"?1.1*Math.sin(e.t):0)+"%)",e.star=[nt*.5,Ke*.203],e.gift=[nt*.5,Ke*.82],e.seam=[nt*.5,Ke*.45],e.charm=[nt*.55,Ke*.54],e.base=[nt*.5,Ke*.795],e.lamps=[],e.obj=[]},dispose(){}}}function go(i=!0){if(nt=at("world").clientWidth,Ke=at("world").clientHeight,!(!nt||!Ke)){if(i){const e=window.devicePixelRatio||1;Ui=Math.min(nt,Ke)<=600||navigator.maxTouchPoints>0&&e>=2,Cn=Math.min(Math.max(e,1.32),Ui?3:2.15,Math.sqrt((Ui?362e4:24e5)/(nt*Ke))),Nt=Cn,qn=Qs=Kr=_r=0,j.low=!1,j.thinBranches=!1}Vt.resize(nt,Ke,Nt),wt.resize(nt,Ke,Math.min(Ui?2.35:1.65,Nt))}}function h1(){yt=null,j.depart=null,Ot=null,Yn=j.tilt=j.rush=j.twirl=0,j.surge=-10,zi=-20,co=-20,Oi=!1,_n.clear(),Fi=null,tt="invite",j.a=j.letter=j.show=j.turn=_i=gr=vr=0,j.zoom=ti=1,vi=j.t,wt.reset(),j.hold=j.fly=null,Ii=null}function Af(){tt!=="invite"||!gs||(rt.restart(),ja||rt.unlock(),rt.fx("open"),tt="rise",vi=j.t)}function ta(){tt="tree",yt=null,j.depart=null,j.letter=0,vi=j.t,j.a=14,_i=0,Oi=!1}function Rf(i){Tf=cs(i),vr=j.t+3.62}function ni(i,e){at(i).addEventListener("click",e)}ni("open",Af);ni("hint",Af);ni("music",()=>{rt.on?(rt.mute(),ja=!0):(ja=!1,rt.unlock())});ni("back",()=>{tt==="rise"?(gr=j.t,Ja=j.a):tt==="tree"?h1():(tt==="secret"||tt==="read")&&_l()});const d1=4.8;function Cf(i){if(!["read","secret"].includes(tt))return;const e=j.t-vi,t=tt==="read";yt={letter:j.letter,paper:t?re(.48,2.24,e):0,dim:t?re(.21,1.86,e):0,flap:t?re(0,1.36,e):0,envelope:re(4.53,5.67,j.letter)*(t?1-re(.43,1.83,e):1),duration:t||j.letter>3?d1:1.25+.93*j.letter,resumed:!1},tt=i?"final":"return",vi=j.t,rt.fx("paper")}function _l(){Cf(!1)}ni("close",_l);ni("envelope",()=>{tt==="secret"&&(tt="read",vi=j.t,f1.scrollTop=0,rt.fx("paper"))});ni("finale",()=>{Cf(!0)});function p1(){rt.fx("shine");for(let i=0;i<200;i++)wt.trace(nt*(.13+.74*Math.random()),Ke*(.15+.7*Math.random()),2);for(let i=0;i<19;i++){let e=[2,2,4,4,3,3,3,0,5,0,4,2,1,1,1,1,5,0,1][i];wt.shell(e,i===16?.5:i%2?.73:.27,.18+.12*Math.random(),.84*i,e===5?.192:nt>Ke?.195:.134)}}function Pf(){tt==="tree"&&($a=Math.atan2(Math.sin(j.turn),Math.cos(j.turn)),j.turn=$a,Yn=0,Ot&&(j.surge=j.t-j.demo),Ot=null,Oi=!1,tt="secret",vi=j.t,j.letter=.001,Ii=j.fly=null,rt.soft(.36),ti=1,rt.fx("open"))}ni("mail",Pf);ni("tour",()=>{if(tt==="tree"){if(Ot){j.surge=j.t-j.demo,Ot=null,zi=j.t;return}Ot={time:j.t,start:j.turn,angle:j.tilt},_i=0,ti=1,rt.fx("ding",3)}});function m1(i,e){if(tt!=="tree")return;let t=([r,s])=>Math.hypot(i-r,e-s);if(wt.wave(i,e),t(j.gift)<Math.max(29,Ke*.05)){Pf();return}if(t(j.star)<Math.max(31,Ke*.053)){j.surge=j.t,Ot=null,wt.meteor(22);for(let r=0;r<9;r++)wt.shell((r+2)%6,r%2?.22:.79,.23+Math.random()*.111,r*.5,nt>Ke?.194:.128);rt.fx("shine"),Ka=j.t,Oi=!0;return}if(nt/Ke>1.1&&Math.abs(i-nt*.5)>Ke*.315||nt/Ke<=1.1&&e<Ke*.39&&Math.abs(i-nt*.5)>nt*.255&&!Qa(i,e)){const r=nt/Ke>1.1?.172:.086;wt.shell(i<nt*.5?1:4,i/nt,Math.min(.54,Math.max(.138,e/Ke)),0,r),wt.shell(2,i/nt+(i<nt*.5?.067:-.067),Math.min(.45,Math.max(.154,e/Ke-.08)),.37,r*.58),rt.fx("ding",2);return}let n=Qa(i,e);n||!Vt.renderer&&Math.abs(i-nt*.5)<nt*.32&&e>Ke*.31&&e<Ke*.74?(n&&(n.hit=j.t),rt.fx("ding",(n==null?void 0:n.type)||0),ea=(ea+1+Math.floor(Math.random()*(Tt.whispers.length-1)))%Tt.whispers.length,Rf(Tt.whispers[ea])):rt.fx("ding",2)}function Qa(i,e){let t=null,n=Math.max(20,Ke*.027);for(let r of j.obj||[]){let[s,o,a]=r.screen,c=Math.hypot(i-s,e-o);c<n&&a<.98916&&(t=r,n=c)}return t}function Lf(){const[i,e]=_n.values();return Math.hypot(i.x-e.x,i.y-e.y)}Ht.onpointerdown=i=>{if(fs&&(rt.resume(),fs=!1),tt!=="tree")return;Ot&&(j.surge=j.t-j.demo),Ot=null,Yn=j.tilt,Ht.setPointerCapture(i.pointerId);let e=i.clientX,t=i.clientY;_n.set(i.pointerId,{x:e,y:t}),j.hold=null,Pr=0,mo=j.t+6,_n.size===1?(nn={x:e,y:t,prev:e,prevY:t,start:j.t,time:i.timeStamp},_i=0,Xi=!1):(Fi={d:Lf()||1,z:ti},Xi=!0)};Ht.onpointermove=i=>{if(tt!=="tree")return;let e=i.clientX,t=i.clientY;if(!_n.has(i.pointerId)){if(i.pointerType==="mouse"){let n=Qa(e,t);n&&j.t-n.hit>1.22&&(n.hit=j.t-.17),Ht.style.cursor=n||nt/Ke>1.1&&Math.abs(e-nt*.5)>Ke*.315?"pointer":"grab",wt.trace(e,t,1)}return}if(_n.set(i.pointerId,{x:e,y:t}),_n.size>=2){mo=j.t+6,ti=Math.min(1.52,Math.max(.85,Fi.z*Lf()/Fi.d));return}if(!Fi&&(Math.hypot(e-nn.x,t-nn.y)>10&&!Pr&&(Xi=!0,j.hold=null),Xi)){let n=e-nn.prev;_i=Nn(.5+n*2.7/Math.max(16,i.timeStamp-nn.time))*6-3;const r=n*6.283185/Math.min(.89*nt,.88*Ke);j.turn+=r,j.twirl+=r*.6,Yn=Math.min(.39,Math.max(-.115,Yn+(t-nn.prevY)*1.24/Ke)),nn.prevY=t,zi=j.t,j.rush=Math.min(1,j.rush+Math.abs(r)*.91),Ht.style.cursor="grabbing",nn.prev=e,nn.time=i.timeStamp,wt.trace(e,t,6)}};function g1(i){_n.delete(i.pointerId)&&(_n.size||(!Xi&&i.type==="pointerup"&&tt==="tree"&&(Pr||j.t-nn.start>=2?(co=wf=j.t,Ii=[i.clientX,i.clientY],rt.fx("shine")):m1(i.clientX,i.clientY)),Xi&&(zi=j.t,i.timeStamp-nn.time>90&&(_i=0)),Fi=null,j.hold=null,Pr=0))}Ht.onpointerup=Ht.onpointercancel=g1;Ht.onwheel=i=>{mo=j.t+6,tt==="tree"&&(ti=Math.min(1.52,Math.max(.85,ti-i.deltaY*.001)))};document.addEventListener("pointerdown",()=>{fs&&(rt.resume(),fs=!1)},{capture:!0});document.addEventListener("contextmenu",i=>i.preventDefault());document.addEventListener("keydown",i=>{i.key==="Escape"&&["read","secret"].includes(tt)&&_l()});function us(i){let e=j.t+=i,t=e-vi,n=j.a,r=tt==="tree",s=tt==="read",o=tt==="final";if(tt==="rise"&&(j.a=gr?Ja+(14-Ja)*re(0,.94,e-gr):t,j.a>=14&&(ta(),t=0),n<9.25&&j.a>=9.25&&(wt.shell(4,nt>Ke?.126:.24,.335,0,.11),wt.shell(1,nt>Ke?.856:.76,.26,.47,.136),wt.shell(2,.32,.25,1.34,.104),wt.shell(2,.66,.35,1.94,.089)),!gr&&n<3.15&&j.a>=3.15&&rt.fx("gather"),!gr&&n<4.12&&j.a>=4.12&&rt.fx("pulse"),n<10.14&&j.a>=10.14&&(rt.fx("shine"),wt.meteor(5))),r){if(Oi&&e-Ka>6&&(Oi=!1),!Vt.renderer&&t>2&&Math.floor((t-2)/3.8)>Math.floor((t-2-i)/3.8)&&(wt.shell(1,.18,.34,0,.12),wt.shell(4,.82,.28,.77,.09)),Ot){let x=Nn((j.t-Ot.time)/10);j.turn=Ot.start+Math.PI*2*(x-Math.sin(x*2*Math.PI)/(2*Math.PI)),Yn=Ot.angle*(1-re(0,.18,x))+.26*Math.sin(Math.PI*x)**2,j.rush=.45+.25*Math.sin(Math.PI*x),x>=1&&(Ot=null,zi=j.t)}else if(!_n.size)j.turn+=i*(_i+.029*re(4,6,e-zi)),_i*=Math.exp(-i*3.87),e-zi>8&&(Yn*=Math.exp(-i*.9));else if(!Xi){let x=e-nn.start;x>.22&&(j.hold=[nn.x,nn.y,Nn((x-.22)/1.78)],x>=2&&!Pr&&(Pr=1,rt.fx("ding",3)))}if(Ii){let x=Nn((e-wf)/1.1);j.fly=[Ii[0]*(1-x)+nt*.5*x,Ii[1]*(1-x)+Ke*.19*x*x+Ke*.19*x*(1-x),1-x*.7],x>=1&&(wt.shell(5,.5,.19,0,.183),Ii=j.fly=null,Rf("愿望交给星星，你的手交给我。"))}}!_n.size&&e>mo&&(ti=1),j.zoom+=(ti-j.zoom)*(1-Math.exp(-i*9)),j.flare=Oi?(1-re(4.5,6,e-Ka))*(.32+.23*Math.sin(e*13)):0,tt==="secret"&&(j.letter=Math.min(5.85,t),j.turn=$a*(1-re(0,1.62,t))),s&&(j.letter=Math.min(5.85,j.letter+i)),r||(Yn=0),j.demo=Ot?(j.t-Ot.time)*.93:-1,j.tilt+=(Yn-j.tilt)*(1-Math.exp(-i*8)),j.rush*=Math.exp(-i*1.9),j.flare+=j.rush*.18,j.a>9&&j.a<10.3&&(j.surge=j.t+10.17-j.a);const a=r?re(0,.62,t):0;Gt("tour",Vt.renderer?a:0,!!(r&&Vt.renderer)),Xr("tour",Ot?"Ⅱ":"360°"),at("tour").ariaLabel=Ot?"暂停环绕":"环绕圣诞树一周",Gt("mail",a,r);let c=0;if(yt){c=Nn(t/yt.duration);const x=c,v=re(.18,.968,x);j.letter=yt.letter*(1-v),j.depart={start:yt.letter,k:x,release:re(.2,.87,x),pull:re(.09,.985,x)},x>.28&&!yt.resumed&&(yt.resumed=!0,rt.soft(1,1.04)),o?(x>=1&&!yt.started&&(yt.started=!0,p1()),t=Math.max(0,t-yt.duration),j.show=t,t>22&&(j.show=0,ta())):x>=1&&ta()}let l=j.a,f=1-re(0,.86,l),u=j.letter;const h=s?re(.48,2.24,t):yt?yt.paper*(1-re(0,.345,c)):0;j.cover=re(.015,.46,h),tt==="rise"||tt==="invite"?j.festival=l-7.89:j.festival=(j.festival??6.11)+i,Vt.render(j),wt.render(i),Gt("music",1,!0),Gt("mute",+!rt.on),Gt("invite",f),Gt("tease",f),Gt("open",f,tt==="invite"),Gt("hint",f*(.77+.225*Math.sin(e*2)),tt==="invite");let d=["tree","secret","read","rise"].includes(tt);Gt("back",d?.77*(1-re(.3,.52,h))*(r?a:1):0,d&&h<.48),Xr("back",tt==="rise"?"››":r?"↻":"×"),at("back").ariaLabel=tt==="rise"?"跳过开场":r?"重新播放":"返回圣诞树";let g=re(11.72,12.45,l)*(yt?1-re(0,1.2,yt.letter)*(1-re(.71,1,c)):1-re(0,1.2,u))*(o?re(20,22,t):1)*(1-re(1,1.22,j.zoom));Gt("title",g*(1-re(0,.6,e-co)+re(3.64,4.46,e-co)));let _=re(11.68,13.58,l);at("happy").style.clipPath="inset(0 "+(100-_*100)+"% 0 0)",_>0&&_<1&&wt.trace(nt*(.14+.72*_),Ke*(.085+.014*Math.sin(_*31))),Gt("love",re(13.14,14,l));let m=t%5.8,p=vr>e?Tf:Tt.wishes[Math.floor(t/5.8)%Tt.wishes.length];r&&Xr("wish",nt/Ke>=1.2?cs(p).split(`
`).join(""):cs(p));let w=vr>e?re(0,.46,vr-e):re(0,.68,m)*(1-re(4.78,5.8,m)),b=1-re(1.015,1.115,j.zoom);Gt("wish",r?w*b:0),at("wish").style.filter=Ui||w>.996?"none":"blur("+(1-w)*4+"px)",r&&m>4.97&&m<5.63&&vr<=e&&wt.trace(nt*(.19+.62*Math.random()),Ke*(.875+.04*Math.random()),2),Xr("help",Ot?"轻滑可自由转动　·　再次轻触暂停":Vt.renderer?["左右环绕　·　上下俯仰","轻点两侧夜空，放一朵烟花","点亮树顶，等一场星雨","长按许愿　·　轻触信封读信"][Math.floor(t/7)%4]:"长按许愿　·　轻触爱心拆信"),Gt("help",r?.81*b*re(0,.8,t%7)*(1-re(6.21,7,t%7)):0);const M=re(4.53,5.67,yt?yt.letter:u),P=s?re(0,1.36,t):(yt==null?void 0:yt.flap)||0,T=s?M*(1-re(.43,1.83,t)):yt?yt.envelope*(1-re(0,.34,c)):tt==="secret"?M:0,S=s?re(.21,1.86,t):yt?yt.dim*(1-re(0,.42,c)):0;Gt("veil",re(0,3.9,u)*.09+S*.33),Gt("envelope",T,tt==="secret"&&M>.65);const C=42-42*M+P*20+26*re(0,.39,c);at("envelope").style.transform="translate(-50%,"+C+"%) scale("+(.65+.35*M-.14*re(0,.38,c))+")",at("envelope").querySelector("i").style.transform="rotateX("+P*171+"deg)",at("envelope").querySelector("b").style.opacity=1-re(.02,.45,P),at("envelope").querySelector("span").style.opacity=1-re(0,.35,P),Gt("letter",re(.01,.86,h),s&&h>.48),at("letter").style.transform=h>=.9999?"translate(-50%, -50%)":"perspective(1200px) translate(-50%,-"+(25+25*h)+"%) rotateX("+(1-h)*9+"deg) scale("+(.71+.29*h)+")",at("letter").style.filter=Ui||h>.994||h===0?"none":"blur("+(1-h)*3.3+"px)",Gt("last",o?re(16.52,17.6,t)*(1-re(19.44,20.92,t)):0),Vt.renderer||(at("night").style.transform="scale("+(1+.19*re(1,3.4,l)*(1-re(4,9,l))+.114*re(0,2.3,u))+")")}function el(i){if(dr&&i-dr<15.1&&i<qr-.8){Wi=requestAnimationFrame(el);return}qr=i-qr>14?i+16.6667:qr+16.6667;let e=dr?(i-dr)/1e3:0;if(dr=i,us(Math.min(.25,e)),e>0&&e<.5&&(Kr++,_r+=e,_r>2.3)){let t=Kr/_r;const n=Nt;if(Ui){const r=Math.min(2,Cn);t<25?(Qs++,qn=0,j.low=!0,Qs>=2&&(Nt=Math.max(r,Nt*(t<17?.79:.88)),j.thinBranches=t<18&&Nt<=r+.01)):(Qs=0,t>=28?(qn++,qn>=2&&(Nt<Cn||j.low)&&(j.thinBranches=!1,Nt=Math.min(Cn,Nt*(t>42?1.22:1.12)),Nt>=Cn&&t>=35&&(j.low=!1),qn=0)):qn=0)}else t<29&&(Nt>1||!j.low)?(Nt=Math.min(Cn,Math.max(1,Nt*(t<20?.63:.81))),j.thinBranches=j.low=!0,qn=0):t>53&&Nt<Cn&&++qn>3&&(Nt=Math.min(Cn,Nt*1.12),j.thinBranches=j.low=Nt<Cn*.8,qn=0);Nt!==n&&(go(!1),us(0)),_r=Kr=0}Wi=requestAnimationFrame(el)}function vo(){!gs||document.hidden||(cancelAnimationFrame(Wi),dr=qr=Kr=_r=0,Vt&&(nt!==at("world").clientWidth||Ke!==at("world").clientHeight)&&go(),fs=rt.on,rt.resume(),Wi=requestAnimationFrame(el))}document.addEventListener("visibilitychange",()=>{document.hidden?(cancelAnimationFrame(Wi),rt.pause(),_n.clear(),j.hold=null,Fi=null):vo()});window.addEventListener("pageshow",vo);document.addEventListener("WeixinJSBridgeReady",()=>{!document.hidden&&gs&&rt.on&&rt.resume()});window.addEventListener("pagehide",i=>{cancelAnimationFrame(Wi),rt.pause(),i.persisted||(Vt==null||Vt.dispose(),rt.dispose())});Ht.addEventListener("webglcontextlost",i=>{i.preventDefault(),cancelAnimationFrame(Wi),rt.pause(),Ht.style.visibility="hidden",at("load").style.opacity=1,at("load").querySelector("small").textContent="星光重聚中"});Ht.addEventListener("webglcontextrestored",()=>{Ht.style.visibility="visible",at("load").style.opacity=0,vo()});window.addEventListener("resize",()=>{Vt&&(go(),gs&&us(0))});async function v1(){let i=0;function e(){document.querySelector("#load small").textContent=Math.round(++i/4*100)+"%"}let t=new Image;t.src=new URL(""+new URL("cosmos-D7wycERY.webp",import.meta.url).href,import.meta.url).href;const n=(r,s)=>Promise.race([r,new Promise(o=>setTimeout(o,s))]);await Promise.allSettled([n(t.decode(),1e4).finally(e),n(Promise.all([document.fonts.load("40px Vibes"),document.fonts.load("25px Cang","星光")]),4500).finally(e)]),wt.words(cs(Tt.end));try{if(!t.naturalWidth)throw Error("sky");Vt=o1(Ht,[t]),at("night").style.visibility="hidden"}catch(r){console.warn("WebGL unavailable",r),Vt=u1()}go(),e(),us(0),Vt.prepare&&(await n(Vt.prepare(),5500),Vt.render({...j,a:7.2,surge:-20}),us(0)),await new Promise(r=>requestAnimationFrame(r)),e(),gs=!0,at("retry").hidden=!0,at("load").style.pointerEvents="none",at("load").style.opacity=0,vo()}v1().catch(i=>{console.error(i),at("load").querySelector("small").textContent="星光加载遇到了问题",at("retry").hidden=!1});

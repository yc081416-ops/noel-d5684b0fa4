(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))n(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();const il="180",Hf=0,Al=1,Gf=2,Oc=1,Wf=2,jn=3,vi=0,sn=1,rn=2,pi=0,Mr=1,ra=2,Rl=3,Cl=4,Qn=5,Di=100,Xf=101,qf=102,Yf=103,Zf=104,ei=200,Wt=201,jf=202,Jf=203,Cn=204,sa=205,$f=206,Kf=207,Qf=208,eu=209,tu=210,nu=211,iu=212,ru=213,su=214,oa=0,aa=1,la=2,Tr=3,ca=4,fa=5,ua=6,ha=7,zc=0,ou=1,au=2,mi=0,lu=1,cu=2,fu=3,uu=4,hu=5,du=6,pu=7,Bc=300,Ar=301,Rr=302,da=303,pa=304,ho=306,no=1e3,Ii=1001,ma=1002,hn=1003,mu=1004,Ms=1005,Fn=1006,So=1007,hi=1008,ti=1009,kc=1010,Vc=1011,es=1012,rl=1013,Vi=1014,On=1015,ps=1016,sl=1017,ol=1018,ts=1020,Hc=35902,Gc=35899,Wc=1021,Xc=1022,An=1023,ns=1026,is=1027,al=1028,ll=1029,qc=1030,cl=1031,fl=1033,js=33776,Js=33777,$s=33778,Ks=33779,ga=35840,va=35841,_a=35842,xa=35843,ya=36196,Ma=37492,Sa=37496,ba=37808,Ea=37809,wa=37810,Ta=37811,Aa=37812,Ra=37813,Ca=37814,Pa=37815,La=37816,Da=37817,Ua=37818,Ia=37819,Na=37820,Fa=37821,Oa=36492,za=36494,Ba=36495,ka=36283,Va=36284,Ha=36285,Ga=36286,gu=3200,vu=3201,_u=0,xu=1,ui="",vn="srgb",Cr="srgb-linear",io="linear",pt="srgb",Qi=7680,Pl=519,yu=512,Mu=513,Su=514,Yc=515,bu=516,Eu=517,wu=518,Tu=519,Ll=35044,Au=35048,Dl="300 es",zn=2e3,ro=2001;class Ur{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const r=n[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const Yt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Ul=1234567;const jr=Math.PI/180,rs=180/Math.PI;function Zi(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Yt[i&255]+Yt[i>>8&255]+Yt[i>>16&255]+Yt[i>>24&255]+"-"+Yt[e&255]+Yt[e>>8&255]+"-"+Yt[e>>16&15|64]+Yt[e>>24&255]+"-"+Yt[t&63|128]+Yt[t>>8&255]+"-"+Yt[t>>16&255]+Yt[t>>24&255]+Yt[n&255]+Yt[n>>8&255]+Yt[n>>16&255]+Yt[n>>24&255]).toLowerCase()}function Ke(i,e,t){return Math.max(e,Math.min(t,i))}function ul(i,e){return(i%e+e)%e}function Ru(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function Cu(i,e,t){return i!==e?(t-i)/(e-i):0}function Jr(i,e,t){return(1-t)*i+t*e}function Pu(i,e,t,n){return Jr(i,e,1-Math.exp(-t*n))}function Lu(i,e=1){return e-Math.abs(ul(i,e*2)-e)}function Du(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Uu(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Iu(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Nu(i,e){return i+Math.random()*(e-i)}function Fu(i){return i*(.5-Math.random())}function Ou(i){i!==void 0&&(Ul=i);let e=Ul+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function zu(i){return i*jr}function Bu(i){return i*rs}function ku(i){return(i&i-1)===0&&i!==0}function Vu(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Hu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Gu(i,e,t,n,r){const s=Math.cos,o=Math.sin,a=s(t/2),c=o(t/2),l=s((e+n)/2),f=o((e+n)/2),u=s((e-n)/2),h=o((e-n)/2),d=s((n-e)/2),g=o((n-e)/2);switch(r){case"XYX":i.set(a*f,c*u,c*h,a*l);break;case"YZY":i.set(c*h,a*f,c*u,a*l);break;case"ZXZ":i.set(c*u,c*h,a*f,a*l);break;case"XZX":i.set(a*f,c*g,c*d,a*l);break;case"YXY":i.set(c*d,a*f,c*g,a*l);break;case"ZYZ":i.set(c*g,c*d,a*f,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function pr(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Jt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Oi={DEG2RAD:jr,RAD2DEG:rs,generateUUID:Zi,clamp:Ke,euclideanModulo:ul,mapLinear:Ru,inverseLerp:Cu,lerp:Jr,damp:Pu,pingpong:Lu,smoothstep:Du,smootherstep:Uu,randInt:Iu,randFloat:Nu,randFloatSpread:Fu,seededRandom:Ou,degToRad:zu,radToDeg:Bu,isPowerOfTwo:ku,ceilPowerOfTwo:Vu,floorPowerOfTwo:Hu,setQuaternionFromProperEuler:Gu,normalize:Jt,denormalize:pr};class be{constructor(e=0,t=0){be.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ke(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ms{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let c=n[r+0],l=n[r+1],f=n[r+2],u=n[r+3];const h=s[o+0],d=s[o+1],g=s[o+2],v=s[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=f,e[t+3]=u;return}if(a===1){e[t+0]=h,e[t+1]=d,e[t+2]=g,e[t+3]=v;return}if(u!==v||c!==h||l!==d||f!==g){let m=1-a;const p=c*h+l*d+f*g+u*v,A=p>=0?1:-1,S=1-p*p;if(S>Number.EPSILON){const P=Math.sqrt(S),T=Math.atan2(P,p*A);m=Math.sin(m*T)/P,a=Math.sin(a*T)/P}const y=a*A;if(c=c*m+h*y,l=l*m+d*y,f=f*m+g*y,u=u*m+v*y,m===1-a){const P=1/Math.sqrt(c*c+l*l+f*f+u*u);c*=P,l*=P,f*=P,u*=P}}e[t]=c,e[t+1]=l,e[t+2]=f,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,s,o){const a=n[r],c=n[r+1],l=n[r+2],f=n[r+3],u=s[o],h=s[o+1],d=s[o+2],g=s[o+3];return e[t]=a*g+f*u+c*d-l*h,e[t+1]=c*g+f*h+l*u-a*d,e[t+2]=l*g+f*d+a*h-c*u,e[t+3]=f*g-a*u-c*h-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),f=a(r/2),u=a(s/2),h=c(n/2),d=c(r/2),g=c(s/2);switch(o){case"XYZ":this._x=h*f*u+l*d*g,this._y=l*d*u-h*f*g,this._z=l*f*g+h*d*u,this._w=l*f*u-h*d*g;break;case"YXZ":this._x=h*f*u+l*d*g,this._y=l*d*u-h*f*g,this._z=l*f*g-h*d*u,this._w=l*f*u+h*d*g;break;case"ZXY":this._x=h*f*u-l*d*g,this._y=l*d*u+h*f*g,this._z=l*f*g+h*d*u,this._w=l*f*u-h*d*g;break;case"ZYX":this._x=h*f*u-l*d*g,this._y=l*d*u+h*f*g,this._z=l*f*g-h*d*u,this._w=l*f*u+h*d*g;break;case"YZX":this._x=h*f*u+l*d*g,this._y=l*d*u+h*f*g,this._z=l*f*g-h*d*u,this._w=l*f*u-h*d*g;break;case"XZY":this._x=h*f*u-l*d*g,this._y=l*d*u-h*f*g,this._z=l*f*g+h*d*u,this._w=l*f*u+h*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],f=t[6],u=t[10],h=n+a+u;if(h>0){const d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(f-c)*d,this._y=(s-l)*d,this._z=(o-r)*d}else if(n>a&&n>u){const d=2*Math.sqrt(1+n-a-u);this._w=(f-c)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+l)/d}else if(a>u){const d=2*Math.sqrt(1+a-n-u);this._w=(s-l)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(c+f)/d}else{const d=2*Math.sqrt(1+u-n-a);this._w=(o-r)/d,this._x=(s+l)/d,this._y=(c+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ke(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,f=t._w;return this._x=n*f+o*a+r*l-s*c,this._y=r*f+o*c+s*a-n*l,this._z=s*f+o*l+n*c-r*a,this._w=o*f-n*a-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,r=this._y,s=this._z,o=this._w;let a=o*e._w+n*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;const c=1-a*a;if(c<=Number.EPSILON){const d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*r+t*this._y,this._z=d*s+t*this._z,this.normalize(),this}const l=Math.sqrt(c),f=Math.atan2(l,a),u=Math.sin((1-t)*f)/l,h=Math.sin(t*f)/l;return this._w=o*u+this._w*h,this._x=n*u+this._x*h,this._y=r*u+this._y*h,this._z=s*u+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class O{constructor(e=0,t=0,n=0){O.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Il.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Il.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*r-a*n),f=2*(a*t-s*r),u=2*(s*n-o*t);return this.x=t+c*l+o*u-a*f,this.y=n+c*f+a*l-s*u,this.z=r+c*u+s*f-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=r*c-s*a,this.y=s*o-n*c,this.z=n*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return bo.copy(this).projectOnVector(e),this.sub(bo)}reflect(e){return this.sub(bo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ke(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const bo=new O,Il=new ms;class Ye{constructor(e,t,n,r,s,o,a,c,l){Ye.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,c,l)}set(e,t,n,r,s,o,a,c,l){const f=this.elements;return f[0]=e,f[1]=r,f[2]=a,f[3]=t,f[4]=s,f[5]=c,f[6]=n,f[7]=o,f[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],f=n[4],u=n[7],h=n[2],d=n[5],g=n[8],v=r[0],m=r[3],p=r[6],A=r[1],S=r[4],y=r[7],P=r[2],T=r[5],C=r[8];return s[0]=o*v+a*A+c*P,s[3]=o*m+a*S+c*T,s[6]=o*p+a*y+c*C,s[1]=l*v+f*A+u*P,s[4]=l*m+f*S+u*T,s[7]=l*p+f*y+u*C,s[2]=h*v+d*A+g*P,s[5]=h*m+d*S+g*T,s[8]=h*p+d*y+g*C,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],f=e[8];return t*o*f-t*a*l-n*s*f+n*a*c+r*s*l-r*o*c}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],f=e[8],u=f*o-a*l,h=a*c-f*s,d=l*s-o*c,g=t*u+n*h+r*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return e[0]=u*v,e[1]=(r*l-f*n)*v,e[2]=(a*n-r*o)*v,e[3]=h*v,e[4]=(f*t-r*c)*v,e[5]=(r*s-a*t)*v,e[6]=d*v,e[7]=(n*c-l*t)*v,e[8]=(o*t-n*s)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){const c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-r*l,r*c,-r*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Eo.makeScale(e,t)),this}rotate(e){return this.premultiply(Eo.makeRotation(-e)),this}translate(e,t){return this.premultiply(Eo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Eo=new Ye;function Zc(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function so(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Wu(){const i=so("canvas");return i.style.display="block",i}const Nl={};function ss(i){i in Nl||(Nl[i]=!0,console.warn(i))}function Xu(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}const Fl=new Ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ol=new Ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function qu(){const i={enabled:!0,workingColorSpace:Cr,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===pt&&(r.r=Kn(r.r),r.g=Kn(r.g),r.b=Kn(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===pt&&(r.r=Sr(r.r),r.g=Sr(r.g),r.b=Sr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===ui?io:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return ss("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return ss("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Cr]:{primaries:e,whitePoint:n,transfer:io,toXYZ:Fl,fromXYZ:Ol,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:vn},outputColorSpaceConfig:{drawingBufferColorSpace:vn}},[vn]:{primaries:e,whitePoint:n,transfer:pt,toXYZ:Fl,fromXYZ:Ol,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:vn}}}),i}const at=qu();function Kn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Sr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let er;class Yu{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{er===void 0&&(er=so("canvas")),er.width=e.width,er.height=e.height;const r=er.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=er}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=so("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Kn(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Kn(t[n]/255)*255):t[n]=Kn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Zu=0;class hl{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Zu++}),this.uuid=Zi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(wo(r[o].image)):s.push(wo(r[o]))}else s=wo(r);n.url=s}return t||(e.images[this.uuid]=n),n}}function wo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Yu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let ju=0;const To=new O;class Xt extends Ur{constructor(e=Xt.DEFAULT_IMAGE,t=Xt.DEFAULT_MAPPING,n=Ii,r=Ii,s=Fn,o=hi,a=An,c=ti,l=Xt.DEFAULT_ANISOTROPY,f=ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ju++}),this.uuid=Zi(),this.name="",this.source=new hl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new be(0,0),this.repeat=new be(1,1),this.center=new be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(To).x}get height(){return this.source.getSize(To).y}get depth(){return this.source.getSize(To).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Bc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case no:e.x=e.x-Math.floor(e.x);break;case Ii:e.x=e.x<0?0:1;break;case ma:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case no:e.y=e.y-Math.floor(e.y);break;case Ii:e.y=e.y<0?0:1;break;case ma:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Xt.DEFAULT_IMAGE=null;Xt.DEFAULT_MAPPING=Bc;Xt.DEFAULT_ANISOTROPY=1;class Ct{constructor(e=0,t=0,n=0,r=1){Ct.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s;const c=e.elements,l=c[0],f=c[4],u=c[8],h=c[1],d=c[5],g=c[9],v=c[2],m=c[6],p=c[10];if(Math.abs(f-h)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(f+h)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const S=(l+1)/2,y=(d+1)/2,P=(p+1)/2,T=(f+h)/4,C=(u+v)/4,E=(g+m)/4;return S>y&&S>P?S<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(S),r=T/n,s=C/n):y>P?y<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),n=T/r,s=E/r):P<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(P),n=C/s,r=E/s),this.set(n,r,s,t),this}let A=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(h-f)*(h-f));return Math.abs(A)<.001&&(A=1),this.x=(m-g)/A,this.y=(u-v)/A,this.z=(h-f)/A,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this.w=Ke(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this.w=Ke(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Ju extends Ur{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Fn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ct(0,0,e,t),this.scissorTest=!1,this.viewport=new Ct(0,0,e,t);const r={width:e,height:t,depth:n.depth},s=new Xt(r);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:Fn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new hl(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Pn extends Ju{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class jc extends Xt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=hn,this.minFilter=hn,this.wrapR=Ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class $u extends Xt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=hn,this.minFilter=hn,this.wrapR=Ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ji{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Mn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Mn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Mn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Mn):Mn.fromBufferAttribute(s,o),Mn.applyMatrix4(e.matrixWorld),this.expandByPoint(Mn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ss.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ss.copy(n.boundingBox)),Ss.applyMatrix4(e.matrixWorld),this.union(Ss)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Mn),Mn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Or),bs.subVectors(this.max,Or),tr.subVectors(e.a,Or),nr.subVectors(e.b,Or),ir.subVectors(e.c,Or),si.subVectors(nr,tr),oi.subVectors(ir,nr),Ei.subVectors(tr,ir);let t=[0,-si.z,si.y,0,-oi.z,oi.y,0,-Ei.z,Ei.y,si.z,0,-si.x,oi.z,0,-oi.x,Ei.z,0,-Ei.x,-si.y,si.x,0,-oi.y,oi.x,0,-Ei.y,Ei.x,0];return!Ao(t,tr,nr,ir,bs)||(t=[1,0,0,0,1,0,0,0,1],!Ao(t,tr,nr,ir,bs))?!1:(Es.crossVectors(si,oi),t=[Es.x,Es.y,Es.z],Ao(t,tr,nr,ir,bs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Mn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Mn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Gn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Gn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Gn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Gn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Gn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Gn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Gn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Gn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Gn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Gn=[new O,new O,new O,new O,new O,new O,new O,new O],Mn=new O,Ss=new ji,tr=new O,nr=new O,ir=new O,si=new O,oi=new O,Ei=new O,Or=new O,bs=new O,Es=new O,wi=new O;function Ao(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){wi.fromArray(i,s);const a=r.x*Math.abs(wi.x)+r.y*Math.abs(wi.y)+r.z*Math.abs(wi.z),c=e.dot(wi),l=t.dot(wi),f=n.dot(wi);if(Math.max(-Math.max(c,l,f),Math.min(c,l,f))>a)return!1}return!0}const Ku=new ji,zr=new O,Ro=new O;class Ir{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Ku.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;zr.subVectors(e,this.center);const t=zr.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(zr,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ro.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(zr.copy(e.center).add(Ro)),this.expandByPoint(zr.copy(e.center).sub(Ro))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const Wn=new O,Co=new O,ws=new O,ai=new O,Po=new O,Ts=new O,Lo=new O;class Jc{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Wn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Wn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Wn.copy(this.origin).addScaledVector(this.direction,t),Wn.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Co.copy(e).add(t).multiplyScalar(.5),ws.copy(t).sub(e).normalize(),ai.copy(this.origin).sub(Co);const s=e.distanceTo(t)*.5,o=-this.direction.dot(ws),a=ai.dot(this.direction),c=-ai.dot(ws),l=ai.lengthSq(),f=Math.abs(1-o*o);let u,h,d,g;if(f>0)if(u=o*c-a,h=o*a-c,g=s*f,u>=0)if(h>=-g)if(h<=g){const v=1/f;u*=v,h*=v,d=u*(u+o*h+2*a)+h*(o*u+h+2*c)+l}else h=s,u=Math.max(0,-(o*h+a)),d=-u*u+h*(h+2*c)+l;else h=-s,u=Math.max(0,-(o*h+a)),d=-u*u+h*(h+2*c)+l;else h<=-g?(u=Math.max(0,-(-o*s+a)),h=u>0?-s:Math.min(Math.max(-s,-c),s),d=-u*u+h*(h+2*c)+l):h<=g?(u=0,h=Math.min(Math.max(-s,-c),s),d=h*(h+2*c)+l):(u=Math.max(0,-(o*s+a)),h=u>0?s:Math.min(Math.max(-s,-c),s),d=-u*u+h*(h+2*c)+l);else h=o>0?-s:s,u=Math.max(0,-(o*h+a)),d=-u*u+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Co).addScaledVector(ws,h),d}intersectSphere(e,t){Wn.subVectors(e.center,this.origin);const n=Wn.dot(this.direction),r=Wn.dot(Wn)-n*n,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,c;const l=1/this.direction.x,f=1/this.direction.y,u=1/this.direction.z,h=this.origin;return l>=0?(n=(e.min.x-h.x)*l,r=(e.max.x-h.x)*l):(n=(e.max.x-h.x)*l,r=(e.min.x-h.x)*l),f>=0?(s=(e.min.y-h.y)*f,o=(e.max.y-h.y)*f):(s=(e.max.y-h.y)*f,o=(e.min.y-h.y)*f),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),u>=0?(a=(e.min.z-h.z)*u,c=(e.max.z-h.z)*u):(a=(e.max.z-h.z)*u,c=(e.min.z-h.z)*u),n>c||a>r)||((a>n||n!==n)&&(n=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Wn)!==null}intersectTriangle(e,t,n,r,s){Po.subVectors(t,e),Ts.subVectors(n,e),Lo.crossVectors(Po,Ts);let o=this.direction.dot(Lo),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ai.subVectors(this.origin,e);const c=a*this.direction.dot(Ts.crossVectors(ai,Ts));if(c<0)return null;const l=a*this.direction.dot(Po.cross(ai));if(l<0||c+l>o)return null;const f=-a*ai.dot(Lo);return f<0?null:this.at(f/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class St{constructor(e,t,n,r,s,o,a,c,l,f,u,h,d,g,v,m){St.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,c,l,f,u,h,d,g,v,m)}set(e,t,n,r,s,o,a,c,l,f,u,h,d,g,v,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=f,p[10]=u,p[14]=h,p[3]=d,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new St().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,r=1/rr.setFromMatrixColumn(e,0).length(),s=1/rr.setFromMatrixColumn(e,1).length(),o=1/rr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(r),l=Math.sin(r),f=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){const h=o*f,d=o*u,g=a*f,v=a*u;t[0]=c*f,t[4]=-c*u,t[8]=l,t[1]=d+g*l,t[5]=h-v*l,t[9]=-a*c,t[2]=v-h*l,t[6]=g+d*l,t[10]=o*c}else if(e.order==="YXZ"){const h=c*f,d=c*u,g=l*f,v=l*u;t[0]=h+v*a,t[4]=g*a-d,t[8]=o*l,t[1]=o*u,t[5]=o*f,t[9]=-a,t[2]=d*a-g,t[6]=v+h*a,t[10]=o*c}else if(e.order==="ZXY"){const h=c*f,d=c*u,g=l*f,v=l*u;t[0]=h-v*a,t[4]=-o*u,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*f,t[9]=v-h*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){const h=o*f,d=o*u,g=a*f,v=a*u;t[0]=c*f,t[4]=g*l-d,t[8]=h*l+v,t[1]=c*u,t[5]=v*l+h,t[9]=d*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){const h=o*c,d=o*l,g=a*c,v=a*l;t[0]=c*f,t[4]=v-h*u,t[8]=g*u+d,t[1]=u,t[5]=o*f,t[9]=-a*f,t[2]=-l*f,t[6]=d*u+g,t[10]=h-v*u}else if(e.order==="XZY"){const h=o*c,d=o*l,g=a*c,v=a*l;t[0]=c*f,t[4]=-u,t[8]=l*f,t[1]=h*u+v,t[5]=o*f,t[9]=d*u-g,t[2]=g*u-d,t[6]=a*f,t[10]=v*u+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Qu,e,eh)}lookAt(e,t,n){const r=this.elements;return ln.subVectors(e,t),ln.lengthSq()===0&&(ln.z=1),ln.normalize(),li.crossVectors(n,ln),li.lengthSq()===0&&(Math.abs(n.z)===1?ln.x+=1e-4:ln.z+=1e-4,ln.normalize(),li.crossVectors(n,ln)),li.normalize(),As.crossVectors(ln,li),r[0]=li.x,r[4]=As.x,r[8]=ln.x,r[1]=li.y,r[5]=As.y,r[9]=ln.y,r[2]=li.z,r[6]=As.z,r[10]=ln.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],f=n[1],u=n[5],h=n[9],d=n[13],g=n[2],v=n[6],m=n[10],p=n[14],A=n[3],S=n[7],y=n[11],P=n[15],T=r[0],C=r[4],E=r[8],x=r[12],_=r[1],b=r[5],L=r[9],I=r[13],N=r[2],z=r[6],B=r[10],W=r[14],U=r[3],G=r[7],X=r[11],ee=r[15];return s[0]=o*T+a*_+c*N+l*U,s[4]=o*C+a*b+c*z+l*G,s[8]=o*E+a*L+c*B+l*X,s[12]=o*x+a*I+c*W+l*ee,s[1]=f*T+u*_+h*N+d*U,s[5]=f*C+u*b+h*z+d*G,s[9]=f*E+u*L+h*B+d*X,s[13]=f*x+u*I+h*W+d*ee,s[2]=g*T+v*_+m*N+p*U,s[6]=g*C+v*b+m*z+p*G,s[10]=g*E+v*L+m*B+p*X,s[14]=g*x+v*I+m*W+p*ee,s[3]=A*T+S*_+y*N+P*U,s[7]=A*C+S*b+y*z+P*G,s[11]=A*E+S*L+y*B+P*X,s[15]=A*x+S*I+y*W+P*ee,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],f=e[2],u=e[6],h=e[10],d=e[14],g=e[3],v=e[7],m=e[11],p=e[15];return g*(+s*c*u-r*l*u-s*a*h+n*l*h+r*a*d-n*c*d)+v*(+t*c*d-t*l*h+s*o*h-r*o*d+r*l*f-s*c*f)+m*(+t*l*u-t*a*d-s*o*u+n*o*d+s*a*f-n*l*f)+p*(-r*a*f-t*c*u+t*a*h+r*o*u-n*o*h+n*c*f)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],f=e[8],u=e[9],h=e[10],d=e[11],g=e[12],v=e[13],m=e[14],p=e[15],A=u*m*l-v*h*l+v*c*d-a*m*d-u*c*p+a*h*p,S=g*h*l-f*m*l-g*c*d+o*m*d+f*c*p-o*h*p,y=f*v*l-g*u*l+g*a*d-o*v*d-f*a*p+o*u*p,P=g*u*c-f*v*c-g*a*h+o*v*h+f*a*m-o*u*m,T=t*A+n*S+r*y+s*P;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/T;return e[0]=A*C,e[1]=(v*h*s-u*m*s-v*r*d+n*m*d+u*r*p-n*h*p)*C,e[2]=(a*m*s-v*c*s+v*r*l-n*m*l-a*r*p+n*c*p)*C,e[3]=(u*c*s-a*h*s-u*r*l+n*h*l+a*r*d-n*c*d)*C,e[4]=S*C,e[5]=(f*m*s-g*h*s+g*r*d-t*m*d-f*r*p+t*h*p)*C,e[6]=(g*c*s-o*m*s-g*r*l+t*m*l+o*r*p-t*c*p)*C,e[7]=(o*h*s-f*c*s+f*r*l-t*h*l-o*r*d+t*c*d)*C,e[8]=y*C,e[9]=(g*u*s-f*v*s-g*n*d+t*v*d+f*n*p-t*u*p)*C,e[10]=(o*v*s-g*a*s+g*n*l-t*v*l-o*n*p+t*a*p)*C,e[11]=(f*a*s-o*u*s-f*n*l+t*u*l+o*n*d-t*a*d)*C,e[12]=P*C,e[13]=(f*v*r-g*u*r+g*n*h-t*v*h-f*n*m+t*u*m)*C,e[14]=(g*a*r-o*v*r-g*n*c+t*v*c+o*n*m-t*a*m)*C,e[15]=(o*u*r-f*a*r+f*n*c-t*u*c-o*n*h+t*a*h)*C,this}scale(e){const t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,c=e.z,l=s*o,f=s*a;return this.set(l*o+n,l*a-r*c,l*c+r*a,0,l*a+r*c,f*a+n,f*c-r*o,0,l*c-r*a,f*c+r*o,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){const r=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,f=o+o,u=a+a,h=s*l,d=s*f,g=s*u,v=o*f,m=o*u,p=a*u,A=c*l,S=c*f,y=c*u,P=n.x,T=n.y,C=n.z;return r[0]=(1-(v+p))*P,r[1]=(d+y)*P,r[2]=(g-S)*P,r[3]=0,r[4]=(d-y)*T,r[5]=(1-(h+p))*T,r[6]=(m+A)*T,r[7]=0,r[8]=(g+S)*C,r[9]=(m-A)*C,r[10]=(1-(h+v))*C,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){const r=this.elements;let s=rr.set(r[0],r[1],r[2]).length();const o=rr.set(r[4],r[5],r[6]).length(),a=rr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Sn.copy(this);const l=1/s,f=1/o,u=1/a;return Sn.elements[0]*=l,Sn.elements[1]*=l,Sn.elements[2]*=l,Sn.elements[4]*=f,Sn.elements[5]*=f,Sn.elements[6]*=f,Sn.elements[8]*=u,Sn.elements[9]*=u,Sn.elements[10]*=u,t.setFromRotationMatrix(Sn),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,r,s,o,a=zn,c=!1){const l=this.elements,f=2*s/(t-e),u=2*s/(n-r),h=(t+e)/(t-e),d=(n+r)/(n-r);let g,v;if(c)g=s/(o-s),v=o*s/(o-s);else if(a===zn)g=-(o+s)/(o-s),v=-2*o*s/(o-s);else if(a===ro)g=-o/(o-s),v=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=f,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=zn,c=!1){const l=this.elements,f=2/(t-e),u=2/(n-r),h=-(t+e)/(t-e),d=-(n+r)/(n-r);let g,v;if(c)g=1/(o-s),v=o/(o-s);else if(a===zn)g=-2/(o-s),v=-(o+s)/(o-s);else if(a===ro)g=-1/(o-s),v=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=f,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const rr=new O,Sn=new St,Qu=new O(0,0,0),eh=new O(1,1,1),li=new O,As=new O,ln=new O,zl=new St,Bl=new ms;class ni{constructor(e=0,t=0,n=0,r=ni.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],f=r[9],u=r[2],h=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(Ke(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ke(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ke(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Ke(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Ke(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-f,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return zl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(zl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Bl.setFromEuler(this),this.setFromQuaternion(Bl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ni.DEFAULT_ORDER="XYZ";class $c{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let th=0;const kl=new O,sr=new ms,Xn=new St,Rs=new O,Br=new O,nh=new O,ih=new ms,Vl=new O(1,0,0),Hl=new O(0,1,0),Gl=new O(0,0,1),Wl={type:"added"},rh={type:"removed"},or={type:"childadded",child:null},Do={type:"childremoved",child:null};class en extends Ur{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:th++}),this.uuid=Zi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=en.DEFAULT_UP.clone();const e=new O,t=new ni,n=new ms,r=new O(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new St},normalMatrix:{value:new Ye}}),this.matrix=new St,this.matrixWorld=new St,this.matrixAutoUpdate=en.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=en.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new $c,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return sr.setFromAxisAngle(e,t),this.quaternion.multiply(sr),this}rotateOnWorldAxis(e,t){return sr.setFromAxisAngle(e,t),this.quaternion.premultiply(sr),this}rotateX(e){return this.rotateOnAxis(Vl,e)}rotateY(e){return this.rotateOnAxis(Hl,e)}rotateZ(e){return this.rotateOnAxis(Gl,e)}translateOnAxis(e,t){return kl.copy(e).applyQuaternion(this.quaternion),this.position.add(kl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Vl,e)}translateY(e){return this.translateOnAxis(Hl,e)}translateZ(e){return this.translateOnAxis(Gl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Xn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Rs.copy(e):Rs.set(e,t,n);const r=this.parent;this.updateWorldMatrix(!0,!1),Br.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xn.lookAt(Br,Rs,this.up):Xn.lookAt(Rs,Br,this.up),this.quaternion.setFromRotationMatrix(Xn),r&&(Xn.extractRotation(r.matrixWorld),sr.setFromRotationMatrix(Xn),this.quaternion.premultiply(sr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Wl),or.child=e,this.dispatchEvent(or),or.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(rh),Do.child=e,this.dispatchEvent(Do),Do.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Xn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Xn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Xn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Wl),or.child=e,this.dispatchEvent(or),or.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Br,e,nh),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Br,ih,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,f=c.length;l<f;l++){const u=c[l];s(e.shapes,u)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];r.animations.push(s(e.animations,c))}}if(t){const a=o(e.geometries),c=o(e.materials),l=o(e.textures),f=o(e.images),u=o(e.shapes),h=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),f.length>0&&(n.images=f),u.length>0&&(n.shapes=u),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=r,n;function o(a){const c=[];for(const l in a){const f=a[l];delete f.metadata,c.push(f)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const r=e.children[n];this.add(r.clone())}return this}}en.DEFAULT_UP=new O(0,1,0);en.DEFAULT_MATRIX_AUTO_UPDATE=!0;en.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const bn=new O,qn=new O,Uo=new O,Yn=new O,ar=new O,lr=new O,Xl=new O,Io=new O,No=new O,Fo=new O,Oo=new Ct,zo=new Ct,Bo=new Ct;class Tn{constructor(e=new O,t=new O,n=new O){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),bn.subVectors(e,t),r.cross(bn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){bn.subVectors(r,t),qn.subVectors(n,t),Uo.subVectors(e,t);const o=bn.dot(bn),a=bn.dot(qn),c=bn.dot(Uo),l=qn.dot(qn),f=qn.dot(Uo),u=o*l-a*a;if(u===0)return s.set(0,0,0),null;const h=1/u,d=(l*c-a*f)*h,g=(o*f-a*c)*h;return s.set(1-d-g,g,d)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Yn)===null?!1:Yn.x>=0&&Yn.y>=0&&Yn.x+Yn.y<=1}static getInterpolation(e,t,n,r,s,o,a,c){return this.getBarycoord(e,t,n,r,Yn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Yn.x),c.addScaledVector(o,Yn.y),c.addScaledVector(a,Yn.z),c)}static getInterpolatedAttribute(e,t,n,r,s,o){return Oo.setScalar(0),zo.setScalar(0),Bo.setScalar(0),Oo.fromBufferAttribute(e,t),zo.fromBufferAttribute(e,n),Bo.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Oo,s.x),o.addScaledVector(zo,s.y),o.addScaledVector(Bo,s.z),o}static isFrontFacing(e,t,n,r){return bn.subVectors(n,t),qn.subVectors(e,t),bn.cross(qn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return bn.subVectors(this.c,this.b),qn.subVectors(this.a,this.b),bn.cross(qn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Tn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Tn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return Tn.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return Tn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Tn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,r=this.b,s=this.c;let o,a;ar.subVectors(r,n),lr.subVectors(s,n),Io.subVectors(e,n);const c=ar.dot(Io),l=lr.dot(Io);if(c<=0&&l<=0)return t.copy(n);No.subVectors(e,r);const f=ar.dot(No),u=lr.dot(No);if(f>=0&&u<=f)return t.copy(r);const h=c*u-f*l;if(h<=0&&c>=0&&f<=0)return o=c/(c-f),t.copy(n).addScaledVector(ar,o);Fo.subVectors(e,s);const d=ar.dot(Fo),g=lr.dot(Fo);if(g>=0&&d<=g)return t.copy(s);const v=d*l-c*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(lr,a);const m=f*g-d*u;if(m<=0&&u-f>=0&&d-g>=0)return Xl.subVectors(s,r),a=(u-f)/(u-f+(d-g)),t.copy(r).addScaledVector(Xl,a);const p=1/(m+v+h);return o=v*p,a=h*p,t.copy(n).addScaledVector(ar,o).addScaledVector(lr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Kc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ci={h:0,s:0,l:0},Cs={h:0,s:0,l:0};function ko(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class lt{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=vn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,at.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=at.workingColorSpace){return this.r=e,this.g=t,this.b=n,at.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=at.workingColorSpace){if(e=ul(e,1),t=Ke(t,0,1),n=Ke(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=ko(o,s,e+1/3),this.g=ko(o,s,e),this.b=ko(o,s,e-1/3)}return at.colorSpaceToWorking(this,r),this}setStyle(e,t=vn){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=vn){const n=Kc[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Kn(e.r),this.g=Kn(e.g),this.b=Kn(e.b),this}copyLinearToSRGB(e){return this.r=Sr(e.r),this.g=Sr(e.g),this.b=Sr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=vn){return at.workingToColorSpace(Zt.copy(this),e),Math.round(Ke(Zt.r*255,0,255))*65536+Math.round(Ke(Zt.g*255,0,255))*256+Math.round(Ke(Zt.b*255,0,255))}getHexString(e=vn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=at.workingColorSpace){at.workingToColorSpace(Zt.copy(this),t);const n=Zt.r,r=Zt.g,s=Zt.b,o=Math.max(n,r,s),a=Math.min(n,r,s);let c,l;const f=(a+o)/2;if(a===o)c=0,l=0;else{const u=o-a;switch(l=f<=.5?u/(o+a):u/(2-o-a),o){case n:c=(r-s)/u+(r<s?6:0);break;case r:c=(s-n)/u+2;break;case s:c=(n-r)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=f,e}getRGB(e,t=at.workingColorSpace){return at.workingToColorSpace(Zt.copy(this),t),e.r=Zt.r,e.g=Zt.g,e.b=Zt.b,e}getStyle(e=vn){at.workingToColorSpace(Zt.copy(this),e);const t=Zt.r,n=Zt.g,r=Zt.b;return e!==vn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(ci),this.setHSL(ci.h+e,ci.s+t,ci.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ci),e.getHSL(Cs);const n=Jr(ci.h,Cs.h,t),r=Jr(ci.s,Cs.s,t),s=Jr(ci.l,Cs.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Zt=new lt;lt.NAMES=Kc;let sh=0;class gs extends Ur{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:sh++}),this.uuid=Zi(),this.name="",this.type="Material",this.blending=Mr,this.side=vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Cn,this.blendDst=sa,this.blendEquation=Di,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new lt(0,0,0),this.blendAlpha=0,this.depthFunc=Tr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Pl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qi,this.stencilZFail=Qi,this.stencilZPass=Qi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Mr&&(n.blending=this.blending),this.side!==vi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Cn&&(n.blendSrc=this.blendSrc),this.blendDst!==sa&&(n.blendDst=this.blendDst),this.blendEquation!==Di&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Tr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Pl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Qi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Qi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Qi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const o=[];for(const a in s){const c=s[a];delete c.metadata,o.push(c)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class oo extends gs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.combine=zc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Ut=new O,Ps=new be;let oh=0;class qt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:oh++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ll,this.updateRanges=[],this.gpuType=On,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ps.fromBufferAttribute(this,t),Ps.applyMatrix3(e),this.setXY(t,Ps.x,Ps.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix3(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix4(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyNormalMatrix(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.transformDirection(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=pr(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Jt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=pr(t,this.array)),t}setX(e,t){return this.normalized&&(t=Jt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=pr(t,this.array)),t}setY(e,t){return this.normalized&&(t=Jt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=pr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Jt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=pr(t,this.array)),t}setW(e,t){return this.normalized&&(t=Jt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Jt(t,this.array),n=Jt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=Jt(t,this.array),n=Jt(n,this.array),r=Jt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=Jt(t,this.array),n=Jt(n,this.array),r=Jt(r,this.array),s=Jt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ll&&(e.usage=this.usage),e}}class Qc extends qt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class dl extends qt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Ze extends qt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let ah=0;const mn=new St,Vo=new en,cr=new O,cn=new ji,kr=new ji,Vt=new O;class ht extends Ur{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ah++}),this.uuid=Zi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Zc(e)?dl:Qc)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Ye().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return mn.makeRotationFromQuaternion(e),this.applyMatrix4(mn),this}rotateX(e){return mn.makeRotationX(e),this.applyMatrix4(mn),this}rotateY(e){return mn.makeRotationY(e),this.applyMatrix4(mn),this}rotateZ(e){return mn.makeRotationZ(e),this.applyMatrix4(mn),this}translate(e,t,n){return mn.makeTranslation(e,t,n),this.applyMatrix4(mn),this}scale(e,t,n){return mn.makeScale(e,t,n),this.applyMatrix4(mn),this}lookAt(e){return Vo.lookAt(e),Vo.updateMatrix(),this.applyMatrix4(Vo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(cr).negate(),this.translate(cr.x,cr.y,cr.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ze(n,3))}else{const n=Math.min(e.length,t.count);for(let r=0;r<n;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ji);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){const s=t[n];cn.setFromBufferAttribute(s),this.morphTargetsRelative?(Vt.addVectors(this.boundingBox.min,cn.min),this.boundingBox.expandByPoint(Vt),Vt.addVectors(this.boundingBox.max,cn.max),this.boundingBox.expandByPoint(Vt)):(this.boundingBox.expandByPoint(cn.min),this.boundingBox.expandByPoint(cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ir);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){const n=this.boundingSphere.center;if(cn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];kr.setFromBufferAttribute(a),this.morphTargetsRelative?(Vt.addVectors(cn.min,kr.min),cn.expandByPoint(Vt),Vt.addVectors(cn.max,kr.max),cn.expandByPoint(Vt)):(cn.expandByPoint(kr.min),cn.expandByPoint(kr.max))}cn.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)Vt.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Vt));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],c=this.morphTargetsRelative;for(let l=0,f=a.count;l<f;l++)Vt.fromBufferAttribute(a,l),c&&(cr.fromBufferAttribute(e,l),Vt.add(cr)),r=Math.max(r,n.distanceToSquared(Vt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new qt(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let E=0;E<n.count;E++)a[E]=new O,c[E]=new O;const l=new O,f=new O,u=new O,h=new be,d=new be,g=new be,v=new O,m=new O;function p(E,x,_){l.fromBufferAttribute(n,E),f.fromBufferAttribute(n,x),u.fromBufferAttribute(n,_),h.fromBufferAttribute(s,E),d.fromBufferAttribute(s,x),g.fromBufferAttribute(s,_),f.sub(l),u.sub(l),d.sub(h),g.sub(h);const b=1/(d.x*g.y-g.x*d.y);isFinite(b)&&(v.copy(f).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(b),m.copy(u).multiplyScalar(d.x).addScaledVector(f,-g.x).multiplyScalar(b),a[E].add(v),a[x].add(v),a[_].add(v),c[E].add(m),c[x].add(m),c[_].add(m))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let E=0,x=A.length;E<x;++E){const _=A[E],b=_.start,L=_.count;for(let I=b,N=b+L;I<N;I+=3)p(e.getX(I+0),e.getX(I+1),e.getX(I+2))}const S=new O,y=new O,P=new O,T=new O;function C(E){P.fromBufferAttribute(r,E),T.copy(P);const x=a[E];S.copy(x),S.sub(P.multiplyScalar(P.dot(x))).normalize(),y.crossVectors(T,x);const b=y.dot(c[E])<0?-1:1;o.setXYZW(E,S.x,S.y,S.z,b)}for(let E=0,x=A.length;E<x;++E){const _=A[E],b=_.start,L=_.count;for(let I=b,N=b+L;I<N;I+=3)C(e.getX(I+0)),C(e.getX(I+1)),C(e.getX(I+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new qt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);const r=new O,s=new O,o=new O,a=new O,c=new O,l=new O,f=new O,u=new O;if(e)for(let h=0,d=e.count;h<d;h+=3){const g=e.getX(h+0),v=e.getX(h+1),m=e.getX(h+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),f.subVectors(o,s),u.subVectors(r,s),f.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),a.add(f),c.add(f),l.add(f),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let h=0,d=t.count;h<d;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),f.subVectors(o,s),u.subVectors(r,s),f.cross(u),n.setXYZ(h+0,f.x,f.y,f.z),n.setXYZ(h+1,f.x,f.y,f.z),n.setXYZ(h+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Vt.fromBufferAttribute(e,t),Vt.normalize(),e.setXYZ(t,Vt.x,Vt.y,Vt.z)}toNonIndexed(){function e(a,c){const l=a.array,f=a.itemSize,u=a.normalized,h=new l.constructor(c.length*f);let d=0,g=0;for(let v=0,m=c.length;v<m;v++){a.isInterleavedBufferAttribute?d=c[v]*a.data.stride+a.offset:d=c[v]*f;for(let p=0;p<f;p++)h[g++]=l[d++]}return new qt(h,f,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new ht,n=this.index.array,r=this.attributes;for(const a in r){const c=r[a],l=e(c,n);t.setAttribute(a,l)}const s=this.morphAttributes;for(const a in s){const c=[],l=s[a];for(let f=0,u=l.length;f<u;f++){const h=l[f],d=e(h,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const r={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],f=[];for(let u=0,h=l.length;u<h;u++){const d=l[u];f.push(d.toJSON(e.data))}f.length>0&&(r[c]=f,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const r=e.attributes;for(const l in r){const f=r[l];this.setAttribute(l,f.clone(t))}const s=e.morphAttributes;for(const l in s){const f=[],u=s[l];for(let h=0,d=u.length;h<d;h++)f.push(u[h].clone(t));this.morphAttributes[l]=f}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let l=0,f=o.length;l<f;l++){const u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ql=new St,Ti=new Jc,Ls=new Ir,Yl=new O,Ds=new O,Us=new O,Is=new O,Ho=new O,Ns=new O,Zl=new O,Fs=new O;class Qt extends en{constructor(e=new ht,t=new oo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){Ns.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const f=a[c],u=s[c];f!==0&&(Ho.fromBufferAttribute(u,e),o?Ns.addScaledVector(Ho,f):Ns.addScaledVector(Ho.sub(t),f))}t.add(Ns)}return t}raycast(e,t){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ls.copy(n.boundingSphere),Ls.applyMatrix4(s),Ti.copy(e.ray).recast(e.near),!(Ls.containsPoint(Ti.origin)===!1&&(Ti.intersectSphere(Ls,Yl)===null||Ti.origin.distanceToSquared(Yl)>(e.far-e.near)**2))&&(ql.copy(s).invert(),Ti.copy(e.ray).applyMatrix4(ql),!(n.boundingBox!==null&&Ti.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ti)))}_computeIntersections(e,t,n){let r;const s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,f=s.attributes.uv1,u=s.attributes.normal,h=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=h.length;g<v;g++){const m=h[g],p=o[m.materialIndex],A=Math.max(m.start,d.start),S=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let y=A,P=S;y<P;y+=3){const T=a.getX(y),C=a.getX(y+1),E=a.getX(y+2);r=Os(this,p,e,n,l,f,u,T,C,E),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const g=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){const A=a.getX(m),S=a.getX(m+1),y=a.getX(m+2);r=Os(this,o,e,n,l,f,u,A,S,y),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,v=h.length;g<v;g++){const m=h[g],p=o[m.materialIndex],A=Math.max(m.start,d.start),S=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let y=A,P=S;y<P;y+=3){const T=y,C=y+1,E=y+2;r=Os(this,p,e,n,l,f,u,T,C,E),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const g=Math.max(0,d.start),v=Math.min(c.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){const A=m,S=m+1,y=m+2;r=Os(this,o,e,n,l,f,u,A,S,y),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}}function lh(i,e,t,n,r,s,o,a){let c;if(e.side===sn?c=n.intersectTriangle(o,s,r,!0,a):c=n.intersectTriangle(r,s,o,e.side===vi,a),c===null)return null;Fs.copy(a),Fs.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(Fs);return l<t.near||l>t.far?null:{distance:l,point:Fs.clone(),object:i}}function Os(i,e,t,n,r,s,o,a,c,l){i.getVertexPosition(a,Ds),i.getVertexPosition(c,Us),i.getVertexPosition(l,Is);const f=lh(i,e,t,n,Ds,Us,Is,Zl);if(f){const u=new O;Tn.getBarycoord(Zl,Ds,Us,Is,u),r&&(f.uv=Tn.getInterpolatedAttribute(r,a,c,l,u,new be)),s&&(f.uv1=Tn.getInterpolatedAttribute(s,a,c,l,u,new be)),o&&(f.normal=Tn.getInterpolatedAttribute(o,a,c,l,u,new O),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));const h={a,b:c,c:l,normal:new O,materialIndex:0};Tn.getNormal(Ds,Us,Is,h.normal),f.face=h,f.barycoord=u}return f}class Ji extends ht{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const c=[],l=[],f=[],u=[];let h=0,d=0;g("z","y","x",-1,-1,n,t,e,o,s,0),g("z","y","x",1,-1,n,t,-e,o,s,1),g("x","z","y",1,1,e,n,t,r,o,2),g("x","z","y",1,-1,e,n,-t,r,o,3),g("x","y","z",1,-1,e,t,n,r,s,4),g("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new Ze(l,3)),this.setAttribute("normal",new Ze(f,3)),this.setAttribute("uv",new Ze(u,2));function g(v,m,p,A,S,y,P,T,C,E,x){const _=y/C,b=P/E,L=y/2,I=P/2,N=T/2,z=C+1,B=E+1;let W=0,U=0;const G=new O;for(let X=0;X<B;X++){const ee=X*b-I;for(let ce=0;ce<z;ce++){const pe=ce*_-L;G[v]=pe*A,G[m]=ee*S,G[p]=N,l.push(G.x,G.y,G.z),G[v]=0,G[m]=0,G[p]=T>0?1:-1,f.push(G.x,G.y,G.z),u.push(ce/C),u.push(1-X/E),W+=1}}for(let X=0;X<E;X++)for(let ee=0;ee<C;ee++){const ce=h+ee+z*X,pe=h+ee+z*(X+1),fe=h+(ee+1)+z*(X+1),Ee=h+(ee+1)+z*X;c.push(ce,pe,Ee),c.push(pe,fe,Ee),U+=6}a.addGroup(d,U,x),d+=U,h+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ji(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Pr(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function $t(i){const e={};for(let t=0;t<i.length;t++){const n=Pr(i[t]);for(const r in n)e[r]=n[r]}return e}function ch(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function ef(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:at.workingColorSpace}const fh={clone:Pr,merge:$t};var uh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Pt extends gs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=uh,this.fragmentShader=hh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Pr(e.uniforms),this.uniformsGroups=ch(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class tf extends en{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new St,this.projectionMatrix=new St,this.projectionMatrixInverse=new St,this.coordinateSystem=zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const fi=new O,jl=new be,Jl=new be;class _n extends tf{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=rs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(jr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return rs*2*Math.atan(Math.tan(jr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){fi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(fi.x,fi.y).multiplyScalar(-e/fi.z),fi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(fi.x,fi.y).multiplyScalar(-e/fi.z)}getViewSize(e,t){return this.getViewBounds(e,jl,Jl),t.subVectors(Jl,jl)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(jr*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*n/l,r*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const fr=-90,ur=1;class dh extends en{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new _n(fr,ur,e,t);r.layers=this.layers,this.add(r);const s=new _n(fr,ur,e,t);s.layers=this.layers,this.add(s);const o=new _n(fr,ur,e,t);o.layers=this.layers,this.add(o);const a=new _n(fr,ur,e,t);a.layers=this.layers,this.add(a);const c=new _n(fr,ur,e,t);c.layers=this.layers,this.add(c);const l=new _n(fr,ur,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,c]=t;for(const l of t)this.remove(l);if(e===zn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ro)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,c,l,f]=this.children,u=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,o),e.setRenderTarget(n,2,r),e.render(t,a),e.setRenderTarget(n,3,r),e.render(t,c),e.setRenderTarget(n,4,r),e.render(t,l),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,r),e.render(t,f),e.setRenderTarget(u,h,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class nf extends Xt{constructor(e=[],t=Ar,n,r,s,o,a,c,l,f){super(e,t,n,r,s,o,a,c,l,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class ph extends Pn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new nf(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ji(5,5,5),s=new Pt({name:"CubemapFromEquirect",uniforms:Pr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:sn,blending:pi});s.uniforms.tEquirect.value=t;const o=new Qt(r,s),a=t.minFilter;return t.minFilter===hi&&(t.minFilter=Fn),new dh(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}}class Ni extends en{constructor(){super(),this.isGroup=!0,this.type="Group"}}const mh={type:"move"};class Go{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ni,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ni,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ni,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(const v of e.hand.values()){const m=t.getJointPose(v,n),p=this._getHandJoint(l,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const f=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],h=f.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&h>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(mh)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Ni;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class gh extends en{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ni,this.environmentIntensity=1,this.environmentRotation=new ni,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class vh extends Xt{constructor(e=null,t=1,n=1,r,s,o,a,c,l=hn,f=hn,u,h){super(null,o,a,c,l,f,r,s,u,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class $l extends qt{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const hr=new St,Kl=new St,zs=[],Ql=new ji,_h=new St,Vr=new Qt,Hr=new Ir;class xh extends Qt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new $l(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,_h)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ji),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,hr),Ql.copy(e.boundingBox).applyMatrix4(hr),this.boundingBox.union(Ql)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ir),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,hr),Hr.copy(e.boundingSphere).applyMatrix4(hr),this.boundingSphere.union(Hr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(e,t){const n=this.matrixWorld,r=this.count;if(Vr.geometry=this.geometry,Vr.material=this.material,Vr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Hr.copy(this.boundingSphere),Hr.applyMatrix4(n),e.ray.intersectsSphere(Hr)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,hr),Kl.multiplyMatrices(n,hr),Vr.matrixWorld=Kl,Vr.raycast(e,zs);for(let o=0,a=zs.length;o<a;o++){const c=zs[o];c.instanceId=s,c.object=this,t.push(c)}zs.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new $l(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new vh(new Float32Array(r*this.count),r,this.count,al,On));const s=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=r*e;s[c]=a,s.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Wo=new O,yh=new O,Mh=new Ye;class Pi{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const r=Wo.subVectors(n,t).cross(yh.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Wo),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Mh.getNormalMatrix(e),r=this.coplanarPoint(Wo).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ai=new Ir,Sh=new be(.5,.5),Bs=new O;class rf{constructor(e=new Pi,t=new Pi,n=new Pi,r=new Pi,s=new Pi,o=new Pi){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=zn,n=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],c=s[2],l=s[3],f=s[4],u=s[5],h=s[6],d=s[7],g=s[8],v=s[9],m=s[10],p=s[11],A=s[12],S=s[13],y=s[14],P=s[15];if(r[0].setComponents(l-o,d-f,p-g,P-A).normalize(),r[1].setComponents(l+o,d+f,p+g,P+A).normalize(),r[2].setComponents(l+a,d+u,p+v,P+S).normalize(),r[3].setComponents(l-a,d-u,p-v,P-S).normalize(),n)r[4].setComponents(c,h,m,y).normalize(),r[5].setComponents(l-c,d-h,p-m,P-y).normalize();else if(r[4].setComponents(l-c,d-h,p-m,P-y).normalize(),t===zn)r[5].setComponents(l+c,d+h,p+m,P+y).normalize();else if(t===ro)r[5].setComponents(c,h,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ai.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ai.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ai)}intersectsSprite(e){Ai.center.set(0,0,0);const t=Sh.distanceTo(e.center);return Ai.radius=.7071067811865476+t,Ai.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ai)}intersectsSphere(e){const t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const r=t[n];if(Bs.x=r.normal.x>0?e.max.x:e.min.x,Bs.y=r.normal.y>0?e.max.y:e.min.y,Bs.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Bs)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class bh extends gs{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new lt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const ec=new St,Wa=new Jc,ks=new Ir,Vs=new O;class $i extends en{constructor(e=new ht,t=new bh){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ks.copy(n.boundingSphere),ks.applyMatrix4(r),ks.radius+=s,e.ray.intersectsSphere(ks)===!1)return;ec.copy(r).invert(),Wa.copy(e.ray).applyMatrix4(ec);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){const h=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let g=h,v=d;g<v;g++){const m=l.getX(g);Vs.fromBufferAttribute(u,m),tc(Vs,m,c,r,e,t,this)}}else{const h=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=h,v=d;g<v;g++)Vs.fromBufferAttribute(u,g),tc(Vs,g,c,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function tc(i,e,t,n,r,s,o){const a=Wa.distanceSqToPoint(i);if(a<t){const c=new O;Wa.closestPointToPoint(i,c),c.applyMatrix4(n);const l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class sf extends Xt{constructor(e,t,n,r,s,o,a,c,l){super(e,t,n,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class of extends Xt{constructor(e,t,n=Vi,r,s,o,a=hn,c=hn,l,f=ns,u=1){if(f!==ns&&f!==is)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:t,depth:u};super(h,r,s,o,a,c,f,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new hl(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class af extends Xt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class br extends ht{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};const l=this;r=Math.floor(r),s=Math.floor(s);const f=[],u=[],h=[],d=[];let g=0;const v=[],m=n/2;let p=0;A(),o===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(f),this.setAttribute("position",new Ze(u,3)),this.setAttribute("normal",new Ze(h,3)),this.setAttribute("uv",new Ze(d,2));function A(){const y=new O,P=new O;let T=0;const C=(t-e)/n;for(let E=0;E<=s;E++){const x=[],_=E/s,b=_*(t-e)+e;for(let L=0;L<=r;L++){const I=L/r,N=I*c+a,z=Math.sin(N),B=Math.cos(N);P.x=b*z,P.y=-_*n+m,P.z=b*B,u.push(P.x,P.y,P.z),y.set(z,C,B).normalize(),h.push(y.x,y.y,y.z),d.push(I,1-_),x.push(g++)}v.push(x)}for(let E=0;E<r;E++)for(let x=0;x<s;x++){const _=v[x][E],b=v[x+1][E],L=v[x+1][E+1],I=v[x][E+1];(e>0||x!==0)&&(f.push(_,b,I),T+=3),(t>0||x!==s-1)&&(f.push(b,L,I),T+=3)}l.addGroup(p,T,0),p+=T}function S(y){const P=g,T=new be,C=new O;let E=0;const x=y===!0?e:t,_=y===!0?1:-1;for(let L=1;L<=r;L++)u.push(0,m*_,0),h.push(0,_,0),d.push(.5,.5),g++;const b=g;for(let L=0;L<=r;L++){const N=L/r*c+a,z=Math.cos(N),B=Math.sin(N);C.x=x*B,C.y=m*_,C.z=x*z,u.push(C.x,C.y,C.z),h.push(0,_,0),T.x=z*.5+.5,T.y=B*.5*_+.5,d.push(T.x,T.y),g++}for(let L=0;L<r;L++){const I=P+L,N=b+L;y===!0?f.push(N,N+1,I):f.push(N+1,N,I),E+=3}l.addGroup(p,E,y===!0?1:2),p+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new br(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Vn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let r=0;const s=n.length;let o;t?o=t:o=e*n[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=n[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,n[r]===o)return r/(s-1);const f=n[r],h=n[r+1]-f,d=(o-f)/h;return(r+d)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),c=t||(o.isVector2?new be:new O);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new O,r=[],s=[],o=[],a=new O,c=new St;for(let d=0;d<=e;d++){const g=d/e;r[d]=this.getTangentAt(g,new O)}s[0]=new O,o[0]=new O;let l=Number.MAX_VALUE;const f=Math.abs(r[0].x),u=Math.abs(r[0].y),h=Math.abs(r[0].z);f<=l&&(l=f,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),h<=l&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(r[d-1],r[d]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(Ke(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(r[d],s[d])}if(t===!0){let d=Math.acos(Ke(s[0].dot(s[e]),-1,1));d/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(d=-d);for(let g=1;g<=e;g++)s[g].applyMatrix4(c.makeRotationAxis(r[g],d*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class pl extends Vn{constructor(e=0,t=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new be){const n=t,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+e*s;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const f=Math.cos(this.aRotation),u=Math.sin(this.aRotation),h=c-this.aX,d=l-this.aY;c=h*f-d*u+this.aX,l=h*u+d*f+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Eh extends pl{constructor(e,t,n,r,s,o){super(e,t,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function ml(){let i=0,e=0,t=0,n=0;function r(s,o,a,c){i=s,e=a,t=-3*s+3*o-2*a-c,n=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){r(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,f,u){let h=(o-s)/l-(a-s)/(l+f)+(a-o)/f,d=(a-o)/f-(c-o)/(f+u)+(c-a)/u;h*=f,d*=f,r(o,a,h,d)},calc:function(s){const o=s*s,a=o*s;return i+e*s+t*o+n*a}}}const Hs=new O,Xo=new ml,qo=new ml,Yo=new ml;class Hi extends Vn{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new O){const n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,f;this.closed||a>0?l=r[(a-1)%s]:(Hs.subVectors(r[0],r[1]).add(r[0]),l=Hs);const u=r[a%s],h=r[(a+1)%s];if(this.closed||a+2<s?f=r[(a+2)%s]:(Hs.subVectors(r[s-1],r[s-2]).add(r[s-1]),f=Hs),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(h),d),m=Math.pow(h.distanceToSquared(f),d);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),Xo.initNonuniformCatmullRom(l.x,u.x,h.x,f.x,g,v,m),qo.initNonuniformCatmullRom(l.y,u.y,h.y,f.y,g,v,m),Yo.initNonuniformCatmullRom(l.z,u.z,h.z,f.z,g,v,m)}else this.curveType==="catmullrom"&&(Xo.initCatmullRom(l.x,u.x,h.x,f.x,this.tension),qo.initCatmullRom(l.y,u.y,h.y,f.y,this.tension),Yo.initCatmullRom(l.z,u.z,h.z,f.z,this.tension));return n.set(Xo.calc(c),qo.calc(c),Yo.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(new O().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function nc(i,e,t,n,r){const s=(n-e)*.5,o=(r-t)*.5,a=i*i,c=i*a;return(2*t-2*n+s+o)*c+(-3*t+3*n-2*s-o)*a+s*i+t}function wh(i,e){const t=1-i;return t*t*e}function Th(i,e){return 2*(1-i)*i*e}function Ah(i,e){return i*i*e}function $r(i,e,t,n){return wh(i,e)+Th(i,t)+Ah(i,n)}function Rh(i,e){const t=1-i;return t*t*t*e}function Ch(i,e){const t=1-i;return 3*t*t*i*e}function Ph(i,e){return 3*(1-i)*i*i*e}function Lh(i,e){return i*i*i*e}function Kr(i,e,t,n,r){return Rh(i,e)+Ch(i,t)+Ph(i,n)+Lh(i,r)}class lf extends Vn{constructor(e=new be,t=new be,n=new be,r=new be){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new be){const n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Kr(e,r.x,s.x,o.x,a.x),Kr(e,r.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Dh extends Vn{constructor(e=new O,t=new O,n=new O,r=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new O){const n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Kr(e,r.x,s.x,o.x,a.x),Kr(e,r.y,s.y,o.y,a.y),Kr(e,r.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class cf extends Vn{constructor(e=new be,t=new be){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new be){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new be){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Uh extends Vn{constructor(e=new O,t=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new O){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new O){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ff extends Vn{constructor(e=new be,t=new be,n=new be){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new be){const n=t,r=this.v0,s=this.v1,o=this.v2;return n.set($r(e,r.x,s.x,o.x),$r(e,r.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class uf extends Vn{constructor(e=new O,t=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new O){const n=t,r=this.v0,s=this.v1,o=this.v2;return n.set($r(e,r.x,s.x,o.x),$r(e,r.y,s.y,o.y),$r(e,r.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class hf extends Vn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new be){const n=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,c=r[o===0?o:o-1],l=r[o],f=r[o>r.length-2?r.length-1:o+1],u=r[o>r.length-3?r.length-1:o+2];return n.set(nc(a,c.x,l.x,f.x,u.x),nc(a,c.y,l.y,f.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(new be().fromArray(r))}return this}}var ao=Object.freeze({__proto__:null,ArcCurve:Eh,CatmullRomCurve3:Hi,CubicBezierCurve:lf,CubicBezierCurve3:Dh,EllipseCurve:pl,LineCurve:cf,LineCurve3:Uh,QuadraticBezierCurve:ff,QuadraticBezierCurve3:uf,SplineCurve:hf});class Ih extends Vn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ao[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=n){const o=r[s]-n,a=this.curves[s],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let r=0,s=this.curves;r<s.length;r++){const o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){const f=c[l];n&&n.equals(f)||(t.push(f),n=f)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const r=e.curves[t];this.curves.push(new ao[r.type]().fromJSON(r))}return this}}class ic extends Ih{constructor(e){super(),this.type="Path",this.currentPoint=new be,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new cf(this.currentPoint.clone(),new be(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){const s=new ff(this.currentPoint.clone(),new be(e,t),new be(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,o){const a=new lf(this.currentPoint.clone(),new be(e,t),new be(n,r),new be(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new hf(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,r,s,o),this}absarc(e,t,n,r,s,o){return this.absellipse(e,t,n,n,r,s,o),this}ellipse(e,t,n,r,s,o,a,c){const l=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(e+l,t+f,n,r,s,o,a,c),this}absellipse(e,t,n,r,s,o,a,c){const l=new pl(e,t,n,r,s,o,a,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const f=l.getPoint(1);return this.currentPoint.copy(f),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class df extends ic{constructor(e){super(e),this.uuid=Zi(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const r=e.holes[t];this.holes.push(new ic().fromJSON(r))}return this}}function Nh(i,e,t=2){const n=e&&e.length,r=n?e[0]*t:i.length;let s=pf(i,0,r,t,!0);const o=[];if(!s||s.next===s.prev)return o;let a,c,l;if(n&&(s=kh(i,e,s,t)),i.length>80*t){a=1/0,c=1/0;let f=-1/0,u=-1/0;for(let h=t;h<r;h+=t){const d=i[h],g=i[h+1];d<a&&(a=d),g<c&&(c=g),d>f&&(f=d),g>u&&(u=g)}l=Math.max(f-a,u-c),l=l!==0?32767/l:0}return os(s,o,t,a,c,l,0),o}function pf(i,e,t,n,r){let s;if(r===$h(i,e,t,n)>0)for(let o=e;o<t;o+=n)s=rc(o/n|0,i[o],i[o+1],s);else for(let o=t-n;o>=e;o-=n)s=rc(o/n|0,i[o],i[o+1],s);return s&&Lr(s,s.next)&&(ls(s),s=s.next),s}function Gi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Lr(t,t.next)||At(t.prev,t,t.next)===0)){if(ls(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function os(i,e,t,n,r,s,o){if(!i)return;!o&&s&&Xh(i,n,r,s);let a=i;for(;i.prev!==i.next;){const c=i.prev,l=i.next;if(s?Oh(i,n,r,s):Fh(i)){e.push(c.i,i.i,l.i),ls(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=zh(Gi(i),e),os(i,e,t,n,r,s,2)):o===2&&Bh(i,e,t,n,r,s):os(Gi(i),e,t,n,r,s,1);break}}}function Fh(i){const e=i.prev,t=i,n=i.next;if(At(e,t,n)>=0)return!1;const r=e.x,s=t.x,o=n.x,a=e.y,c=t.y,l=n.y,f=Math.min(r,s,o),u=Math.min(a,c,l),h=Math.max(r,s,o),d=Math.max(a,c,l);let g=n.next;for(;g!==e;){if(g.x>=f&&g.x<=h&&g.y>=u&&g.y<=d&&Xr(r,a,s,c,o,l,g.x,g.y)&&At(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Oh(i,e,t,n){const r=i.prev,s=i,o=i.next;if(At(r,s,o)>=0)return!1;const a=r.x,c=s.x,l=o.x,f=r.y,u=s.y,h=o.y,d=Math.min(a,c,l),g=Math.min(f,u,h),v=Math.max(a,c,l),m=Math.max(f,u,h),p=Xa(d,g,e,t,n),A=Xa(v,m,e,t,n);let S=i.prevZ,y=i.nextZ;for(;S&&S.z>=p&&y&&y.z<=A;){if(S.x>=d&&S.x<=v&&S.y>=g&&S.y<=m&&S!==r&&S!==o&&Xr(a,f,c,u,l,h,S.x,S.y)&&At(S.prev,S,S.next)>=0||(S=S.prevZ,y.x>=d&&y.x<=v&&y.y>=g&&y.y<=m&&y!==r&&y!==o&&Xr(a,f,c,u,l,h,y.x,y.y)&&At(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;S&&S.z>=p;){if(S.x>=d&&S.x<=v&&S.y>=g&&S.y<=m&&S!==r&&S!==o&&Xr(a,f,c,u,l,h,S.x,S.y)&&At(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;y&&y.z<=A;){if(y.x>=d&&y.x<=v&&y.y>=g&&y.y<=m&&y!==r&&y!==o&&Xr(a,f,c,u,l,h,y.x,y.y)&&At(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function zh(i,e){let t=i;do{const n=t.prev,r=t.next.next;!Lr(n,r)&&gf(n,t,t.next,r)&&as(n,r)&&as(r,n)&&(e.push(n.i,t.i,r.i),ls(t),ls(t.next),t=i=r),t=t.next}while(t!==i);return Gi(t)}function Bh(i,e,t,n,r,s){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Zh(o,a)){let c=vf(o,a);o=Gi(o,o.next),c=Gi(c,c.next),os(o,e,t,n,r,s,0),os(c,e,t,n,r,s,0);return}a=a.next}o=o.next}while(o!==i)}function kh(i,e,t,n){const r=[];for(let s=0,o=e.length;s<o;s++){const a=e[s]*n,c=s<o-1?e[s+1]*n:i.length,l=pf(i,a,c,n,!1);l===l.next&&(l.steiner=!0),r.push(Yh(l))}r.sort(Vh);for(let s=0;s<r.length;s++)t=Hh(r[s],t);return t}function Vh(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=n-r}return t}function Hh(i,e){const t=Gh(i,e);if(!t)return e;const n=vf(t,i);return Gi(n,n.next),Gi(t,t.next)}function Gh(i,e){let t=e;const n=i.x,r=i.y;let s=-1/0,o;if(Lr(i,t))return t;do{if(Lr(i,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){const u=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>s&&(s=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,c=o.x,l=o.y;let f=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&mf(r<l?n:s,r,c,l,r<l?s:n,r,t.x,t.y)){const u=Math.abs(r-t.y)/(n-t.x);as(t,i)&&(u<f||u===f&&(t.x>o.x||t.x===o.x&&Wh(o,t)))&&(o=t,f=u)}t=t.next}while(t!==a);return o}function Wh(i,e){return At(i.prev,i,e.prev)<0&&At(e.next,i,i.next)<0}function Xh(i,e,t,n){let r=i;do r.z===0&&(r.z=Xa(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,qh(r)}function qh(i){let e,t=1;do{let n=i,r;i=null;let s=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(r=n,n=n.nextZ,a--):(r=o,o=o.nextZ,c--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=o}s.nextZ=null,t*=2}while(e>1);return i}function Xa(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Yh(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function mf(i,e,t,n,r,s,o,a){return(r-o)*(e-a)>=(i-o)*(s-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(n-a)}function Xr(i,e,t,n,r,s,o,a){return!(i===o&&e===a)&&mf(i,e,t,n,r,s,o,a)}function Zh(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!jh(i,e)&&(as(i,e)&&as(e,i)&&Jh(i,e)&&(At(i.prev,i,e.prev)||At(i,e.prev,e))||Lr(i,e)&&At(i.prev,i,i.next)>0&&At(e.prev,e,e.next)>0)}function At(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Lr(i,e){return i.x===e.x&&i.y===e.y}function gf(i,e,t,n){const r=Ws(At(i,e,t)),s=Ws(At(i,e,n)),o=Ws(At(t,n,i)),a=Ws(At(t,n,e));return!!(r!==s&&o!==a||r===0&&Gs(i,t,e)||s===0&&Gs(i,n,e)||o===0&&Gs(t,i,n)||a===0&&Gs(t,e,n))}function Gs(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Ws(i){return i>0?1:i<0?-1:0}function jh(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&gf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function as(i,e){return At(i.prev,i,i.next)<0?At(i,e,i.next)>=0&&At(i,i.prev,e)>=0:At(i,e,i.prev)<0||At(i,i.next,e)<0}function Jh(i,e){let t=i,n=!1;const r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function vf(i,e){const t=qa(i.i,i.x,i.y),n=qa(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function rc(i,e,t,n){const r=qa(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function ls(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function qa(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function $h(i,e,t,n){let r=0;for(let s=e,o=t-n;s<t;s+=n)r+=(i[o]-i[s])*(i[s+1]+i[o+1]),o=s;return r}class Kh{static triangulate(e,t,n=2){return Nh(e,t,n)}}class gr{static area(e){const t=e.length;let n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return gr.area(e)<0}static triangulateShape(e,t){const n=[],r=[],s=[];sc(e),oc(n,e);let o=e.length;t.forEach(sc);for(let c=0;c<t.length;c++)r.push(o),o+=t[c].length,oc(n,t[c]);const a=Kh.triangulate(n,r);for(let c=0;c<a.length;c+=3)s.push(a.slice(c,c+3));return s}}function sc(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function oc(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class gl extends ht{constructor(e=new df([new be(.5,.5),new be(-.5,.5),new be(-.5,-.5),new be(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,r=[],s=[];for(let a=0,c=e.length;a<c;a++){const l=e[a];o(l)}this.setAttribute("position",new Ze(r,3)),this.setAttribute("uv",new Ze(s,2)),this.computeVertexNormals();function o(a){const c=[],l=t.curveSegments!==void 0?t.curveSegments:12,f=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1;let h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3;const p=t.extrudePath,A=t.UVGenerator!==void 0?t.UVGenerator:Qh;let S,y=!1,P,T,C,E;p&&(S=p.getSpacedPoints(f),y=!0,h=!1,P=p.computeFrenetFrames(f,!1),T=new O,C=new O,E=new O),h||(m=0,d=0,g=0,v=0);const x=a.extractPoints(l);let _=x.shape;const b=x.holes;if(!gr.isClockWise(_)){_=_.reverse();for(let re=0,se=b.length;re<se;re++){const ie=b[re];gr.isClockWise(ie)&&(b[re]=ie.reverse())}}function I(re){const ie=10000000000000001e-36;let te=re[0];for(let ge=1;ge<=re.length;ge++){const ae=ge%re.length,ye=re[ae],He=ye.x-te.x,Be=ye.y-te.y,R=He*He+Be*Be,M=Math.max(Math.abs(ye.x),Math.abs(ye.y),Math.abs(te.x),Math.abs(te.y)),V=ie*M*M;if(R<=V){re.splice(ae,1),ge--;continue}te=ye}}I(_),b.forEach(I);const N=b.length,z=_;for(let re=0;re<N;re++){const se=b[re];_=_.concat(se)}function B(re,se,ie){return se||console.error("THREE.ExtrudeGeometry: vec does not exist"),re.clone().addScaledVector(se,ie)}const W=_.length;function U(re,se,ie){let te,ge,ae;const ye=re.x-se.x,He=re.y-se.y,Be=ie.x-re.x,R=ie.y-re.y,M=ye*ye+He*He,V=ye*R-He*Be;if(Math.abs(V)>Number.EPSILON){const $=Math.sqrt(M),le=Math.sqrt(Be*Be+R*R),J=se.x-He/$,Pe=se.y+ye/$,_e=ie.x-R/le,Le=ie.y+Be/le,Ue=((_e-J)*R-(Le-Pe)*Be)/(ye*R-He*Be);te=J+ye*Ue-re.x,ge=Pe+He*Ue-re.y;const me=te*te+ge*ge;if(me<=2)return new be(te,ge);ae=Math.sqrt(me/2)}else{let $=!1;ye>Number.EPSILON?Be>Number.EPSILON&&($=!0):ye<-Number.EPSILON?Be<-Number.EPSILON&&($=!0):Math.sign(He)===Math.sign(R)&&($=!0),$?(te=-He,ge=ye,ae=Math.sqrt(M)):(te=ye,ge=He,ae=Math.sqrt(M/2))}return new be(te/ae,ge/ae)}const G=[];for(let re=0,se=z.length,ie=se-1,te=re+1;re<se;re++,ie++,te++)ie===se&&(ie=0),te===se&&(te=0),G[re]=U(z[re],z[ie],z[te]);const X=[];let ee,ce=G.concat();for(let re=0,se=N;re<se;re++){const ie=b[re];ee=[];for(let te=0,ge=ie.length,ae=ge-1,ye=te+1;te<ge;te++,ae++,ye++)ae===ge&&(ae=0),ye===ge&&(ye=0),ee[te]=U(ie[te],ie[ae],ie[ye]);X.push(ee),ce=ce.concat(ee)}let pe;if(m===0)pe=gr.triangulateShape(z,b);else{const re=[],se=[];for(let ie=0;ie<m;ie++){const te=ie/m,ge=d*Math.cos(te*Math.PI/2),ae=g*Math.sin(te*Math.PI/2)+v;for(let ye=0,He=z.length;ye<He;ye++){const Be=B(z[ye],G[ye],ae);Me(Be.x,Be.y,-ge),te===0&&re.push(Be)}for(let ye=0,He=N;ye<He;ye++){const Be=b[ye];ee=X[ye];const R=[];for(let M=0,V=Be.length;M<V;M++){const $=B(Be[M],ee[M],ae);Me($.x,$.y,-ge),te===0&&R.push($)}te===0&&se.push(R)}}pe=gr.triangulateShape(re,se)}const fe=pe.length,Ee=g+v;for(let re=0;re<W;re++){const se=h?B(_[re],ce[re],Ee):_[re];y?(C.copy(P.normals[0]).multiplyScalar(se.x),T.copy(P.binormals[0]).multiplyScalar(se.y),E.copy(S[0]).add(C).add(T),Me(E.x,E.y,E.z)):Me(se.x,se.y,0)}for(let re=1;re<=f;re++)for(let se=0;se<W;se++){const ie=h?B(_[se],ce[se],Ee):_[se];y?(C.copy(P.normals[re]).multiplyScalar(ie.x),T.copy(P.binormals[re]).multiplyScalar(ie.y),E.copy(S[re]).add(C).add(T),Me(E.x,E.y,E.z)):Me(ie.x,ie.y,u/f*re)}for(let re=m-1;re>=0;re--){const se=re/m,ie=d*Math.cos(se*Math.PI/2),te=g*Math.sin(se*Math.PI/2)+v;for(let ge=0,ae=z.length;ge<ae;ge++){const ye=B(z[ge],G[ge],te);Me(ye.x,ye.y,u+ie)}for(let ge=0,ae=b.length;ge<ae;ge++){const ye=b[ge];ee=X[ge];for(let He=0,Be=ye.length;He<Be;He++){const R=B(ye[He],ee[He],te);y?Me(R.x,R.y+S[f-1].y,S[f-1].x+ie):Me(R.x,R.y,u+ie)}}}q(),Q();function q(){const re=r.length/3;if(h){let se=0,ie=W*se;for(let te=0;te<fe;te++){const ge=pe[te];he(ge[2]+ie,ge[1]+ie,ge[0]+ie)}se=f+m*2,ie=W*se;for(let te=0;te<fe;te++){const ge=pe[te];he(ge[0]+ie,ge[1]+ie,ge[2]+ie)}}else{for(let se=0;se<fe;se++){const ie=pe[se];he(ie[2],ie[1],ie[0])}for(let se=0;se<fe;se++){const ie=pe[se];he(ie[0]+W*f,ie[1]+W*f,ie[2]+W*f)}}n.addGroup(re,r.length/3-re,0)}function Q(){const re=r.length/3;let se=0;K(z,se),se+=z.length;for(let ie=0,te=b.length;ie<te;ie++){const ge=b[ie];K(ge,se),se+=ge.length}n.addGroup(re,r.length/3-re,1)}function K(re,se){let ie=re.length;for(;--ie>=0;){const te=ie;let ge=ie-1;ge<0&&(ge=re.length-1);for(let ae=0,ye=f+m*2;ae<ye;ae++){const He=W*ae,Be=W*(ae+1),R=se+te+He,M=se+ge+He,V=se+ge+Be,$=se+te+Be;ue(R,M,V,$)}}}function Me(re,se,ie){c.push(re),c.push(se),c.push(ie)}function he(re,se,ie){je(re),je(se),je(ie);const te=r.length/3,ge=A.generateTopUV(n,r,te-3,te-2,te-1);D(ge[0]),D(ge[1]),D(ge[2])}function ue(re,se,ie,te){je(re),je(se),je(te),je(se),je(ie),je(te);const ge=r.length/3,ae=A.generateSideWallUV(n,r,ge-6,ge-3,ge-2,ge-1);D(ae[0]),D(ae[1]),D(ae[3]),D(ae[1]),D(ae[2]),D(ae[3])}function je(re){r.push(c[re*3+0]),r.push(c[re*3+1]),r.push(c[re*3+2])}function D(re){s.push(re.x),s.push(re.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return ed(t,n,e)}static fromJSON(e,t){const n=[];for(let s=0,o=e.shapes.length;s<o;s++){const a=t[e.shapes[s]];n.push(a)}const r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new ao[r.type]().fromJSON(r)),new gl(n,e.options)}}const Qh={generateTopUV:function(i,e,t,n,r){const s=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[r*3],f=e[r*3+1];return[new be(s,o),new be(a,c),new be(l,f)]},generateSideWallUV:function(i,e,t,n,r,s){const o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],f=e[n*3+1],u=e[n*3+2],h=e[r*3],d=e[r*3+1],g=e[r*3+2],v=e[s*3],m=e[s*3+1],p=e[s*3+2];return Math.abs(a-f)<Math.abs(o-l)?[new be(o,1-c),new be(l,1-u),new be(h,1-g),new be(v,1-p)]:[new be(a,1-c),new be(f,1-u),new be(d,1-g),new be(m,1-p)]}};function ed(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){const s=i[n];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class vl extends ht{constructor(e=[new be(0,-.5),new be(.5,0),new be(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=Ke(r,0,Math.PI*2);const s=[],o=[],a=[],c=[],l=[],f=1/t,u=new O,h=new be,d=new O,g=new O,v=new O;let m=0,p=0;for(let A=0;A<=e.length-1;A++)switch(A){case 0:m=e[A+1].x-e[A].x,p=e[A+1].y-e[A].y,d.x=p*1,d.y=-m,d.z=p*0,v.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:c.push(v.x,v.y,v.z);break;default:m=e[A+1].x-e[A].x,p=e[A+1].y-e[A].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),c.push(d.x,d.y,d.z),v.copy(g)}for(let A=0;A<=t;A++){const S=n+A*f*r,y=Math.sin(S),P=Math.cos(S);for(let T=0;T<=e.length-1;T++){u.x=e[T].x*y,u.y=e[T].y,u.z=e[T].x*P,o.push(u.x,u.y,u.z),h.x=A/t,h.y=T/(e.length-1),a.push(h.x,h.y);const C=c[3*T+0]*y,E=c[3*T+1],x=c[3*T+0]*P;l.push(C,E,x)}}for(let A=0;A<t;A++)for(let S=0;S<e.length-1;S++){const y=S+A*e.length,P=y,T=y+e.length,C=y+e.length+1,E=y+1;s.push(P,T,E),s.push(C,E,T)}this.setIndex(s),this.setAttribute("position",new Ze(o,3)),this.setAttribute("uv",new Ze(a,2)),this.setAttribute("normal",new Ze(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vl(e.points,e.segments,e.phiStart,e.phiLength)}}class gi extends ht{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(n),c=Math.floor(r),l=a+1,f=c+1,u=e/a,h=t/c,d=[],g=[],v=[],m=[];for(let p=0;p<f;p++){const A=p*h-o;for(let S=0;S<l;S++){const y=S*u-s;g.push(y,-A,0),v.push(0,0,1),m.push(S/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let A=0;A<a;A++){const S=A+l*p,y=A+l*(p+1),P=A+1+l*(p+1),T=A+1+l*p;d.push(S,y,T),d.push(y,P,T)}this.setIndex(d),this.setAttribute("position",new Ze(g,3)),this.setAttribute("normal",new Ze(v,3)),this.setAttribute("uv",new Ze(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new gi(e.width,e.height,e.widthSegments,e.heightSegments)}}class _i extends ht{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const f=[],u=new O,h=new O,d=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){const A=[],S=p/n;let y=0;p===0&&o===0?y=.5/t:p===n&&c===Math.PI&&(y=-.5/t);for(let P=0;P<=t;P++){const T=P/t;u.x=-e*Math.cos(r+T*s)*Math.sin(o+S*a),u.y=e*Math.cos(o+S*a),u.z=e*Math.sin(r+T*s)*Math.sin(o+S*a),g.push(u.x,u.y,u.z),h.copy(u).normalize(),v.push(h.x,h.y,h.z),m.push(T+y,1-S),A.push(l++)}f.push(A)}for(let p=0;p<n;p++)for(let A=0;A<t;A++){const S=f[p][A+1],y=f[p][A],P=f[p+1][A],T=f[p+1][A+1];(p!==0||o>0)&&d.push(S,y,T),(p!==n-1||c<Math.PI)&&d.push(y,P,T)}this.setIndex(d),this.setAttribute("position",new Ze(g,3)),this.setAttribute("normal",new Ze(v,3)),this.setAttribute("uv",new Ze(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class xi extends ht{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);const o=[],a=[],c=[],l=[],f=new O,u=new O,h=new O;for(let d=0;d<=n;d++)for(let g=0;g<=r;g++){const v=g/r*s,m=d/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(v),u.y=(e+t*Math.cos(m))*Math.sin(v),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),f.x=e*Math.cos(v),f.y=e*Math.sin(v),h.subVectors(u,f).normalize(),c.push(h.x,h.y,h.z),l.push(g/r),l.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=r;g++){const v=(r+1)*d+g-1,m=(r+1)*(d-1)+g-1,p=(r+1)*(d-1)+g,A=(r+1)*d+g;o.push(v,m,A),o.push(m,p,A)}this.setIndex(o),this.setAttribute("position",new Ze(a,3)),this.setAttribute("normal",new Ze(c,3)),this.setAttribute("uv",new Ze(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xi(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class _l extends ht{constructor(e=new uf(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};const o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new O,c=new O,l=new be;let f=new O;const u=[],h=[],d=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new Ze(u,3)),this.setAttribute("normal",new Ze(h,3)),this.setAttribute("uv",new Ze(d,2));function v(){for(let S=0;S<t;S++)m(S);m(s===!1?t:0),A(),p()}function m(S){f=e.getPointAt(S/t,f);const y=o.normals[S],P=o.binormals[S];for(let T=0;T<=r;T++){const C=T/r*Math.PI*2,E=Math.sin(C),x=-Math.cos(C);c.x=x*y.x+E*P.x,c.y=x*y.y+E*P.y,c.z=x*y.z+E*P.z,c.normalize(),h.push(c.x,c.y,c.z),a.x=f.x+n*c.x,a.y=f.y+n*c.y,a.z=f.z+n*c.z,u.push(a.x,a.y,a.z)}}function p(){for(let S=1;S<=t;S++)for(let y=1;y<=r;y++){const P=(r+1)*(S-1)+(y-1),T=(r+1)*S+(y-1),C=(r+1)*S+y,E=(r+1)*(S-1)+y;g.push(P,T,E),g.push(T,C,E)}}function A(){for(let S=0;S<=t;S++)for(let y=0;y<=r;y++)l.x=S/t,l.y=y/r,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new _l(new ao[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class td extends gs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=gu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class nd extends gs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class _f extends tf{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-e,o=n+e,a=r+t,c=r-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=f*this.view.offsetY,c=a-f*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class id extends _n{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}function ac(i,e,t,n){const r=rd(n);switch(t){case Wc:return i*e;case al:return i*e/r.components*r.byteLength;case ll:return i*e/r.components*r.byteLength;case qc:return i*e*2/r.components*r.byteLength;case cl:return i*e*2/r.components*r.byteLength;case Xc:return i*e*3/r.components*r.byteLength;case An:return i*e*4/r.components*r.byteLength;case fl:return i*e*4/r.components*r.byteLength;case js:case Js:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case $s:case Ks:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case va:case xa:return Math.max(i,16)*Math.max(e,8)/4;case ga:case _a:return Math.max(i,8)*Math.max(e,8)/2;case ya:case Ma:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Sa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ba:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ea:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case wa:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ta:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Aa:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ra:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ca:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Pa:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case La:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Da:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ua:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ia:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Na:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Fa:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Oa:case za:case Ba:return Math.ceil(i/4)*Math.ceil(e/4)*16;case ka:case Va:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ha:case Ga:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function rd(i){switch(i){case ti:case kc:return{byteLength:1,components:1};case es:case Vc:case ps:return{byteLength:2,components:1};case sl:case ol:return{byteLength:2,components:4};case Vi:case rl:case On:return{byteLength:4,components:1};case Hc:case Gc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:il}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=il);function xf(){let i=null,e=!1,t=null,n=null;function r(s,o){t(s,o),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function sd(i){const e=new WeakMap;function t(a,c){const l=a.array,f=a.usage,u=l.byteLength,h=i.createBuffer();i.bindBuffer(c,h),i.bufferData(c,l,f),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){const f=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,f);else{u.sort((d,g)=>d.start-g.start);let h=0;for(let d=1;d<u.length;d++){const g=u[h],v=u[d];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++h,u[h]=v)}u.length=h+1;for(let d=0,g=u.length;d<g;d++){const v=u[d];i.bufferSubData(l,v.start*f.BYTES_PER_ELEMENT,f,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const f=e.get(a);(!f||f.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var od=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ad=`#ifdef USE_ALPHAHASH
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
#endif`,ld=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,cd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,fd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ud=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,hd=`#ifdef USE_AOMAP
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
#endif`,dd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,pd=`#ifdef USE_BATCHING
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
#endif`,md=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,gd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,vd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_d=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,xd=`#ifdef USE_IRIDESCENCE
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
#endif`,yd=`#ifdef USE_BUMPMAP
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
#endif`,Md=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Sd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,bd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ed=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,wd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Td=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ad=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Rd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Cd=`#define PI 3.141592653589793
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
} // validated`,Pd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ld=`vec3 transformedNormal = objectNormal;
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
#endif`,Dd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ud=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Id=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Nd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Fd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Od=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,zd=`#ifdef USE_ENVMAP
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
#endif`,Bd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,kd=`#ifdef USE_ENVMAP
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
#endif`,Vd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Hd=`#ifdef USE_ENVMAP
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
#endif`,Gd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Wd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Xd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,qd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Yd=`#ifdef USE_GRADIENTMAP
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
}`,Zd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,jd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Jd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$d=`uniform bool receiveShadow;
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
#endif`,Kd=`#ifdef USE_ENVMAP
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
#endif`,Qd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ep=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,tp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,np=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ip=`PhysicalMaterial material;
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
#endif`,rp=`struct PhysicalMaterial {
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
}`,sp=`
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
#endif`,op=`#if defined( RE_IndirectDiffuse )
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
#endif`,ap=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,cp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,up=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,hp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,dp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,pp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,mp=`#if defined( USE_POINTS_UV )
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
#endif`,gp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,vp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_p=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,xp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,yp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mp=`#ifdef USE_MORPHTARGETS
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
#endif`,Sp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ep=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,wp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ap=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Rp=`#ifdef USE_NORMALMAP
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
#endif`,Cp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Pp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Lp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Dp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Up=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ip=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Np=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Fp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Op=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,zp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Bp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,kp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Vp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Wp=`float getShadowMask() {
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
}`,Xp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,qp=`#ifdef USE_SKINNING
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
#endif`,Yp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Zp=`#ifdef USE_SKINNING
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
#endif`,jp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Jp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$p=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Kp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Qp=`#ifdef USE_TRANSMISSION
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
#endif`,em=`#ifdef USE_TRANSMISSION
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
#endif`,tm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,im=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const sm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,om=`uniform sampler2D t2D;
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
}`,am=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,cm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,um=`#include <common>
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
}`,hm=`#if DEPTH_PACKING == 3200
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
}`,dm=`#define DISTANCE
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
}`,pm=`#define DISTANCE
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
}`,mm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,gm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vm=`uniform float scale;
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
}`,_m=`uniform vec3 diffuse;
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
}`,xm=`#include <common>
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
}`,ym=`uniform vec3 diffuse;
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
}`,Mm=`#define LAMBERT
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
}`,Sm=`#define LAMBERT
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
}`,bm=`#define MATCAP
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
}`,Em=`#define MATCAP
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
}`,wm=`#define NORMAL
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
}`,Tm=`#define NORMAL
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
}`,Am=`#define PHONG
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
}`,Rm=`#define PHONG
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
}`,Cm=`#define STANDARD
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
}`,Pm=`#define STANDARD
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
}`,Lm=`#define TOON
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
}`,Dm=`#define TOON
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
}`,Um=`uniform float size;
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
}`,Im=`uniform vec3 diffuse;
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
}`,Nm=`#include <common>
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
}`,Fm=`uniform vec3 color;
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
}`,Om=`uniform float rotation;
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
}`,zm=`uniform vec3 diffuse;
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
}`,Je={alphahash_fragment:od,alphahash_pars_fragment:ad,alphamap_fragment:ld,alphamap_pars_fragment:cd,alphatest_fragment:fd,alphatest_pars_fragment:ud,aomap_fragment:hd,aomap_pars_fragment:dd,batching_pars_vertex:pd,batching_vertex:md,begin_vertex:gd,beginnormal_vertex:vd,bsdfs:_d,iridescence_fragment:xd,bumpmap_pars_fragment:yd,clipping_planes_fragment:Md,clipping_planes_pars_fragment:Sd,clipping_planes_pars_vertex:bd,clipping_planes_vertex:Ed,color_fragment:wd,color_pars_fragment:Td,color_pars_vertex:Ad,color_vertex:Rd,common:Cd,cube_uv_reflection_fragment:Pd,defaultnormal_vertex:Ld,displacementmap_pars_vertex:Dd,displacementmap_vertex:Ud,emissivemap_fragment:Id,emissivemap_pars_fragment:Nd,colorspace_fragment:Fd,colorspace_pars_fragment:Od,envmap_fragment:zd,envmap_common_pars_fragment:Bd,envmap_pars_fragment:kd,envmap_pars_vertex:Vd,envmap_physical_pars_fragment:Kd,envmap_vertex:Hd,fog_vertex:Gd,fog_pars_vertex:Wd,fog_fragment:Xd,fog_pars_fragment:qd,gradientmap_pars_fragment:Yd,lightmap_pars_fragment:Zd,lights_lambert_fragment:jd,lights_lambert_pars_fragment:Jd,lights_pars_begin:$d,lights_toon_fragment:Qd,lights_toon_pars_fragment:ep,lights_phong_fragment:tp,lights_phong_pars_fragment:np,lights_physical_fragment:ip,lights_physical_pars_fragment:rp,lights_fragment_begin:sp,lights_fragment_maps:op,lights_fragment_end:ap,logdepthbuf_fragment:lp,logdepthbuf_pars_fragment:cp,logdepthbuf_pars_vertex:fp,logdepthbuf_vertex:up,map_fragment:hp,map_pars_fragment:dp,map_particle_fragment:pp,map_particle_pars_fragment:mp,metalnessmap_fragment:gp,metalnessmap_pars_fragment:vp,morphinstance_vertex:_p,morphcolor_vertex:xp,morphnormal_vertex:yp,morphtarget_pars_vertex:Mp,morphtarget_vertex:Sp,normal_fragment_begin:bp,normal_fragment_maps:Ep,normal_pars_fragment:wp,normal_pars_vertex:Tp,normal_vertex:Ap,normalmap_pars_fragment:Rp,clearcoat_normal_fragment_begin:Cp,clearcoat_normal_fragment_maps:Pp,clearcoat_pars_fragment:Lp,iridescence_pars_fragment:Dp,opaque_fragment:Up,packing:Ip,premultiplied_alpha_fragment:Np,project_vertex:Fp,dithering_fragment:Op,dithering_pars_fragment:zp,roughnessmap_fragment:Bp,roughnessmap_pars_fragment:kp,shadowmap_pars_fragment:Vp,shadowmap_pars_vertex:Hp,shadowmap_vertex:Gp,shadowmask_pars_fragment:Wp,skinbase_vertex:Xp,skinning_pars_vertex:qp,skinning_vertex:Yp,skinnormal_vertex:Zp,specularmap_fragment:jp,specularmap_pars_fragment:Jp,tonemapping_fragment:$p,tonemapping_pars_fragment:Kp,transmission_fragment:Qp,transmission_pars_fragment:em,uv_pars_fragment:tm,uv_pars_vertex:nm,uv_vertex:im,worldpos_vertex:rm,background_vert:sm,background_frag:om,backgroundCube_vert:am,backgroundCube_frag:lm,cube_vert:cm,cube_frag:fm,depth_vert:um,depth_frag:hm,distanceRGBA_vert:dm,distanceRGBA_frag:pm,equirect_vert:mm,equirect_frag:gm,linedashed_vert:vm,linedashed_frag:_m,meshbasic_vert:xm,meshbasic_frag:ym,meshlambert_vert:Mm,meshlambert_frag:Sm,meshmatcap_vert:bm,meshmatcap_frag:Em,meshnormal_vert:wm,meshnormal_frag:Tm,meshphong_vert:Am,meshphong_frag:Rm,meshphysical_vert:Cm,meshphysical_frag:Pm,meshtoon_vert:Lm,meshtoon_frag:Dm,points_vert:Um,points_frag:Im,shadow_vert:Nm,shadow_frag:Fm,sprite_vert:Om,sprite_frag:zm},Te={common:{diffuse:{value:new lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new lt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new lt(16777215)},opacity:{value:1},center:{value:new be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},In={basic:{uniforms:$t([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:$t([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new lt(0)}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:$t([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new lt(0)},specular:{value:new lt(1118481)},shininess:{value:30}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:$t([Te.common,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.roughnessmap,Te.metalnessmap,Te.fog,Te.lights,{emissive:{value:new lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:$t([Te.common,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.gradientmap,Te.fog,Te.lights,{emissive:{value:new lt(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:$t([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:$t([Te.points,Te.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:$t([Te.common,Te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:$t([Te.common,Te.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:$t([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:$t([Te.sprite,Te.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distanceRGBA:{uniforms:$t([Te.common,Te.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distanceRGBA_vert,fragmentShader:Je.distanceRGBA_frag},shadow:{uniforms:$t([Te.lights,Te.fog,{color:{value:new lt(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};In.physical={uniforms:$t([In.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new lt(0)},specularColor:{value:new lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};const Xs={r:0,b:0,g:0},Ri=new ni,Bm=new St;function km(i,e,t,n,r,s,o){const a=new lt(0);let c=s===!0?0:1,l,f,u=null,h=0,d=null;function g(S){let y=S.isScene===!0?S.background:null;return y&&y.isTexture&&(y=(S.backgroundBlurriness>0?t:e).get(y)),y}function v(S){let y=!1;const P=g(S);P===null?p(a,c):P&&P.isColor&&(p(P,1),y=!0);const T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(S,y){const P=g(y);P&&(P.isCubeTexture||P.mapping===ho)?(f===void 0&&(f=new Qt(new Ji(1,1,1),new Pt({name:"BackgroundCubeMaterial",uniforms:Pr(In.backgroundCube.uniforms),vertexShader:In.backgroundCube.vertexShader,fragmentShader:In.backgroundCube.fragmentShader,side:sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(T,C,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(f)),Ri.copy(y.backgroundRotation),Ri.x*=-1,Ri.y*=-1,Ri.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(Ri.y*=-1,Ri.z*=-1),f.material.uniforms.envMap.value=P,f.material.uniforms.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(Bm.makeRotationFromEuler(Ri)),f.material.toneMapped=at.getTransfer(P.colorSpace)!==pt,(u!==P||h!==P.version||d!==i.toneMapping)&&(f.material.needsUpdate=!0,u=P,h=P.version,d=i.toneMapping),f.layers.enableAll(),S.unshift(f,f.geometry,f.material,0,0,null)):P&&P.isTexture&&(l===void 0&&(l=new Qt(new gi(2,2),new Pt({name:"BackgroundMaterial",uniforms:Pr(In.background.uniforms),vertexShader:In.background.vertexShader,fragmentShader:In.background.fragmentShader,side:vi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=P,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=at.getTransfer(P.colorSpace)!==pt,P.matrixAutoUpdate===!0&&P.updateMatrix(),l.material.uniforms.uvTransform.value.copy(P.matrix),(u!==P||h!==P.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=P,h=P.version,d=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function p(S,y){S.getRGB(Xs,ef(i)),n.buffers.color.setClear(Xs.r,Xs.g,Xs.b,y,o)}function A(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,y=1){a.set(S),c=y,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(S){c=S,p(a,c)},render:v,addToRenderList:m,dispose:A}}function Vm(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=h(null);let s=r,o=!1;function a(_,b,L,I,N){let z=!1;const B=u(I,L,b);s!==B&&(s=B,l(s.object)),z=d(_,I,L,N),z&&g(_,I,L,N),N!==null&&e.update(N,i.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,y(_,b,L,I),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function c(){return i.createVertexArray()}function l(_){return i.bindVertexArray(_)}function f(_){return i.deleteVertexArray(_)}function u(_,b,L){const I=L.wireframe===!0;let N=n[_.id];N===void 0&&(N={},n[_.id]=N);let z=N[b.id];z===void 0&&(z={},N[b.id]=z);let B=z[I];return B===void 0&&(B=h(c()),z[I]=B),B}function h(_){const b=[],L=[],I=[];for(let N=0;N<t;N++)b[N]=0,L[N]=0,I[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:L,attributeDivisors:I,object:_,attributes:{},index:null}}function d(_,b,L,I){const N=s.attributes,z=b.attributes;let B=0;const W=L.getAttributes();for(const U in W)if(W[U].location>=0){const X=N[U];let ee=z[U];if(ee===void 0&&(U==="instanceMatrix"&&_.instanceMatrix&&(ee=_.instanceMatrix),U==="instanceColor"&&_.instanceColor&&(ee=_.instanceColor)),X===void 0||X.attribute!==ee||ee&&X.data!==ee.data)return!0;B++}return s.attributesNum!==B||s.index!==I}function g(_,b,L,I){const N={},z=b.attributes;let B=0;const W=L.getAttributes();for(const U in W)if(W[U].location>=0){let X=z[U];X===void 0&&(U==="instanceMatrix"&&_.instanceMatrix&&(X=_.instanceMatrix),U==="instanceColor"&&_.instanceColor&&(X=_.instanceColor));const ee={};ee.attribute=X,X&&X.data&&(ee.data=X.data),N[U]=ee,B++}s.attributes=N,s.attributesNum=B,s.index=I}function v(){const _=s.newAttributes;for(let b=0,L=_.length;b<L;b++)_[b]=0}function m(_){p(_,0)}function p(_,b){const L=s.newAttributes,I=s.enabledAttributes,N=s.attributeDivisors;L[_]=1,I[_]===0&&(i.enableVertexAttribArray(_),I[_]=1),N[_]!==b&&(i.vertexAttribDivisor(_,b),N[_]=b)}function A(){const _=s.newAttributes,b=s.enabledAttributes;for(let L=0,I=b.length;L<I;L++)b[L]!==_[L]&&(i.disableVertexAttribArray(L),b[L]=0)}function S(_,b,L,I,N,z,B){B===!0?i.vertexAttribIPointer(_,b,L,N,z):i.vertexAttribPointer(_,b,L,I,N,z)}function y(_,b,L,I){v();const N=I.attributes,z=L.getAttributes(),B=b.defaultAttributeValues;for(const W in z){const U=z[W];if(U.location>=0){let G=N[W];if(G===void 0&&(W==="instanceMatrix"&&_.instanceMatrix&&(G=_.instanceMatrix),W==="instanceColor"&&_.instanceColor&&(G=_.instanceColor)),G!==void 0){const X=G.normalized,ee=G.itemSize,ce=e.get(G);if(ce===void 0)continue;const pe=ce.buffer,fe=ce.type,Ee=ce.bytesPerElement,q=fe===i.INT||fe===i.UNSIGNED_INT||G.gpuType===rl;if(G.isInterleavedBufferAttribute){const Q=G.data,K=Q.stride,Me=G.offset;if(Q.isInstancedInterleavedBuffer){for(let he=0;he<U.locationSize;he++)p(U.location+he,Q.meshPerAttribute);_.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let he=0;he<U.locationSize;he++)m(U.location+he);i.bindBuffer(i.ARRAY_BUFFER,pe);for(let he=0;he<U.locationSize;he++)S(U.location+he,ee/U.locationSize,fe,X,K*Ee,(Me+ee/U.locationSize*he)*Ee,q)}else{if(G.isInstancedBufferAttribute){for(let Q=0;Q<U.locationSize;Q++)p(U.location+Q,G.meshPerAttribute);_.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let Q=0;Q<U.locationSize;Q++)m(U.location+Q);i.bindBuffer(i.ARRAY_BUFFER,pe);for(let Q=0;Q<U.locationSize;Q++)S(U.location+Q,ee/U.locationSize,fe,X,ee*Ee,ee/U.locationSize*Q*Ee,q)}}else if(B!==void 0){const X=B[W];if(X!==void 0)switch(X.length){case 2:i.vertexAttrib2fv(U.location,X);break;case 3:i.vertexAttrib3fv(U.location,X);break;case 4:i.vertexAttrib4fv(U.location,X);break;default:i.vertexAttrib1fv(U.location,X)}}}}A()}function P(){E();for(const _ in n){const b=n[_];for(const L in b){const I=b[L];for(const N in I)f(I[N].object),delete I[N];delete b[L]}delete n[_]}}function T(_){if(n[_.id]===void 0)return;const b=n[_.id];for(const L in b){const I=b[L];for(const N in I)f(I[N].object),delete I[N];delete b[L]}delete n[_.id]}function C(_){for(const b in n){const L=n[b];if(L[_.id]===void 0)continue;const I=L[_.id];for(const N in I)f(I[N].object),delete I[N];delete L[_.id]}}function E(){x(),o=!0,s!==r&&(s=r,l(s.object))}function x(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:E,resetDefaultState:x,dispose:P,releaseStatesOfGeometry:T,releaseStatesOfProgram:C,initAttributes:v,enableAttribute:m,disableUnusedAttributes:A}}function Hm(i,e,t){let n;function r(l){n=l}function s(l,f){i.drawArrays(n,l,f),t.update(f,n,1)}function o(l,f,u){u!==0&&(i.drawArraysInstanced(n,l,f,u),t.update(f,n,u))}function a(l,f,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,f,0,u);let d=0;for(let g=0;g<u;g++)d+=f[g];t.update(d,n,1)}function c(l,f,u,h){if(u===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],f[g],h[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,f,0,h,0,u);let g=0;for(let v=0;v<u;v++)g+=f[v]*h[v];t.update(g,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Gm(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const C=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(C){return!(C!==An&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){const E=C===ps&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==ti&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==On&&!E)}function c(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const f=c(l);f!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",f,"instead."),l=f);const u=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),A=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:A,maxVaryings:S,maxFragmentUniforms:y,vertexTextures:P,maxSamples:T}}function Wm(i){const e=this;let t=null,n=0,r=!1,s=!1;const o=new Pi,a=new Ye,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){const d=u.length!==0||h||n!==0||r;return r=h,n=u.length,d},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,h){t=f(u,h,0)},this.setState=function(u,h,d){const g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!r||g===null||g.length===0||s&&!m)s?f(null):l();else{const A=s?0:n,S=A*4;let y=p.clippingState||null;c.value=y,y=f(g,h,S,d);for(let P=0;P!==S;++P)y[P]=t[P];p.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=A}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function f(u,h,d,g){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=c.value,g!==!0||m===null){const p=d+v*4,A=h.matrixWorldInverse;a.getNormalMatrix(A),(m===null||m.length<p)&&(m=new Float32Array(p));for(let S=0,y=d;S!==v;++S,y+=4)o.copy(u[S]).applyMatrix4(A,a),o.normal.toArray(m,y),m[y+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function Xm(i){let e=new WeakMap;function t(o,a){return a===da?o.mapping=Ar:a===pa&&(o.mapping=Rr),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===da||a===pa)if(e.has(o)){const c=e.get(o).texture;return t(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new ph(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",r),t(l.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}const vr=4,lc=[.125,.215,.35,.446,.526,.582],Ui=20,Zo=new _f,cc=new lt;let jo=null,Jo=0,$o=0,Ko=!1;const Li=(1+Math.sqrt(5))/2,dr=1/Li,fc=[new O(-Li,dr,0),new O(Li,dr,0),new O(-dr,0,Li),new O(dr,0,Li),new O(0,Li,-dr),new O(0,Li,dr),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],qm=new O;class uc{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,s={}){const{size:o=256,position:a=qm}=s;jo=this._renderer.getRenderTarget(),Jo=this._renderer.getActiveCubeFace(),$o=this._renderer.getActiveMipmapLevel(),Ko=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,r,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=pc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=dc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(jo,Jo,$o),this._renderer.xr.enabled=Ko,e.scissorTest=!1,qs(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ar||e.mapping===Rr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),jo=this._renderer.getRenderTarget(),Jo=this._renderer.getActiveCubeFace(),$o=this._renderer.getActiveMipmapLevel(),Ko=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Fn,minFilter:Fn,generateMipmaps:!1,type:ps,format:An,colorSpace:Cr,depthBuffer:!1},r=hc(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=hc(e,t,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ym(s)),this._blurMaterial=Zm(s,e,t)}return r}_compileMaterial(e){const t=new Qt(this._lodPlanes[0],e);this._renderer.compile(t,Zo)}_sceneToCubeUV(e,t,n,r,s){const c=new _n(90,1,t,n),l=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,d=u.toneMapping;u.getClearColor(cc),u.toneMapping=mi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null));const v=new oo({name:"PMREM.Background",side:sn,depthWrite:!1,depthTest:!1}),m=new Qt(new Ji,v);let p=!1;const A=e.background;A?A.isColor&&(v.color.copy(A),e.background=null,p=!0):(v.color.copy(cc),p=!0);for(let S=0;S<6;S++){const y=S%3;y===0?(c.up.set(0,l[S],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+f[S],s.y,s.z)):y===1?(c.up.set(0,0,l[S]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+f[S],s.z)):(c.up.set(0,l[S],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+f[S]));const P=this._cubeSize;qs(r,y*P,S>2?P:0,P,P),u.setRenderTarget(r),p&&u.render(m,c),u.render(e,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=h,e.background=A}_textureToCubeUV(e,t){const n=this._renderer,r=e.mapping===Ar||e.mapping===Rr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=pc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=dc());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new Qt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;const c=this._cubeSize;qs(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Zo)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=fc[(r-s-1)%fc.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,r,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,r,"latitudinal",s),this._halfBlur(o,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const f=3,u=new Qt(this._lodPlanes[r],l),h=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*Ui-1),v=s/g,m=isFinite(s)?1+Math.floor(f*v):Ui;m>Ui&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ui}`);const p=[];let A=0;for(let C=0;C<Ui;++C){const E=C/v,x=Math.exp(-E*E/2);p.push(x),C===0?A+=x:C<m&&(A+=2*x)}for(let C=0;C<p.length;C++)p[C]=p[C]/A;h.envMap.value=e.texture,h.samples.value=m,h.weights.value=p,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);const{_lodMax:S}=this;h.dTheta.value=g,h.mipInt.value=S-n;const y=this._sizeLods[r],P=3*y*(r>S-vr?r-S+vr:0),T=4*(this._cubeSize-y);qs(t,P,T,3*y,2*y),c.setRenderTarget(t),c.render(u,Zo)}}function Ym(i){const e=[],t=[],n=[];let r=i;const s=i-vr+1+lc.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);t.push(a);let c=1/a;o>i-vr?c=lc[o-i+vr-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),f=-l,u=1+l,h=[f,f,u,f,u,u,f,f,u,u,f,u],d=6,g=6,v=3,m=2,p=1,A=new Float32Array(v*g*d),S=new Float32Array(m*g*d),y=new Float32Array(p*g*d);for(let T=0;T<d;T++){const C=T%3*2/3-1,E=T>2?0:-1,x=[C,E,0,C+2/3,E,0,C+2/3,E+1,0,C,E,0,C+2/3,E+1,0,C,E+1,0];A.set(x,v*g*T),S.set(h,m*g*T);const _=[T,T,T,T,T,T];y.set(_,p*g*T)}const P=new ht;P.setAttribute("position",new qt(A,v)),P.setAttribute("uv",new qt(S,m)),P.setAttribute("faceIndex",new qt(y,p)),e.push(P),r>vr&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function hc(i,e,t){const n=new Pn(i,e,t);return n.texture.mapping=ho,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function qs(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function Zm(i,e,t){const n=new Float32Array(Ui),r=new O(0,1,0);return new Pt({name:"SphericalGaussianBlur",defines:{n:Ui,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:xl(),fragmentShader:`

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
		`,blending:pi,depthTest:!1,depthWrite:!1})}function dc(){return new Pt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:xl(),fragmentShader:`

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
		`,blending:pi,depthTest:!1,depthWrite:!1})}function pc(){return new Pt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:xl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:pi,depthTest:!1,depthWrite:!1})}function xl(){return`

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
	`}function jm(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===da||c===pa,f=c===Ar||c===Rr;if(l||f){let u=e.get(a);const h=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return t===null&&(t=new uc(i)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{const d=a.image;return l&&d&&d.height>0||f&&d&&r(d)?(t===null&&(t=new uc(i)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function r(a){let c=0;const l=6;for(let f=0;f<l;f++)a[f]!==void 0&&c++;return c===l}function s(a){const c=a.target;c.removeEventListener("dispose",s);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Jm(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const r=t(n);return r===null&&ss("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function $m(i,e,t,n){const r={},s=new WeakMap;function o(u){const h=u.target;h.index!==null&&e.remove(h.index);for(const g in h.attributes)e.remove(h.attributes[g]);h.removeEventListener("dispose",o),delete r[h.id];const d=s.get(h);d&&(e.remove(d),s.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function a(u,h){return r[h.id]===!0||(h.addEventListener("dispose",o),r[h.id]=!0,t.memory.geometries++),h}function c(u){const h=u.attributes;for(const d in h)e.update(h[d],i.ARRAY_BUFFER)}function l(u){const h=[],d=u.index,g=u.attributes.position;let v=0;if(d!==null){const A=d.array;v=d.version;for(let S=0,y=A.length;S<y;S+=3){const P=A[S+0],T=A[S+1],C=A[S+2];h.push(P,T,T,C,C,P)}}else if(g!==void 0){const A=g.array;v=g.version;for(let S=0,y=A.length/3-1;S<y;S+=3){const P=S+0,T=S+1,C=S+2;h.push(P,T,T,C,C,P)}}else return;const m=new(Zc(h)?dl:Qc)(h,1);m.version=v;const p=s.get(u);p&&e.remove(p),s.set(u,m)}function f(u){const h=s.get(u);if(h){const d=u.index;d!==null&&h.version<d.version&&l(u)}else l(u);return s.get(u)}return{get:a,update:c,getWireframeAttribute:f}}function Km(i,e,t){let n;function r(h){n=h}let s,o;function a(h){s=h.type,o=h.bytesPerElement}function c(h,d){i.drawElements(n,d,s,h*o),t.update(d,n,1)}function l(h,d,g){g!==0&&(i.drawElementsInstanced(n,d,s,h*o,g),t.update(d,n,g))}function f(h,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,h,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,n,1)}function u(h,d,g,v){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<h.length;p++)l(h[p]/o,d[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,s,h,0,v,0,g);let p=0;for(let A=0;A<g;A++)p+=d[A]*v[A];t.update(p,n,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=f,this.renderMultiDrawInstances=u}function Qm(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function e0(i,e,t){const n=new WeakMap,r=new Ct;function s(o,a,c){const l=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=f!==void 0?f.length:0;let h=n.get(a);if(h===void 0||h.count!==u){let x=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",x)};h!==void 0&&h.texture.dispose();const d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],A=a.morphAttributes.color||[];let S=0;d===!0&&(S=1),g===!0&&(S=2),v===!0&&(S=3);let y=a.attributes.position.count*S,P=1;y>e.maxTextureSize&&(P=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);const T=new Float32Array(y*P*4*u),C=new jc(T,y,P,u);C.type=On,C.needsUpdate=!0;const E=S*4;for(let _=0;_<u;_++){const b=m[_],L=p[_],I=A[_],N=y*P*4*_;for(let z=0;z<b.count;z++){const B=z*E;d===!0&&(r.fromBufferAttribute(b,z),T[N+B+0]=r.x,T[N+B+1]=r.y,T[N+B+2]=r.z,T[N+B+3]=0),g===!0&&(r.fromBufferAttribute(L,z),T[N+B+4]=r.x,T[N+B+5]=r.y,T[N+B+6]=r.z,T[N+B+7]=0),v===!0&&(r.fromBufferAttribute(I,z),T[N+B+8]=r.x,T[N+B+9]=r.y,T[N+B+10]=r.z,T[N+B+11]=I.itemSize===4?r.w:1)}}h={count:u,texture:C,size:new be(y,P)},n.set(a,h),a.addEventListener("dispose",x)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let v=0;v<l.length;v++)d+=l[v];const g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:s}}function t0(i,e,t,n){let r=new WeakMap;function s(c){const l=n.render.frame,f=c.geometry,u=e.get(c,f);if(r.get(u)!==l&&(e.update(u),r.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){const h=c.skeleton;r.get(h)!==l&&(h.update(),r.set(h,l))}return u}function o(){r=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:o}}const yf=new Xt,mc=new of(1,1),Mf=new jc,Sf=new $u,bf=new nf,gc=[],vc=[],_c=new Float32Array(16),xc=new Float32Array(9),yc=new Float32Array(4);function Nr(i,e,t){const n=i[0];if(n<=0||n>0)return i;const r=e*t;let s=gc[r];if(s===void 0&&(s=new Float32Array(r),gc[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function Bt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function kt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function po(i,e){let t=vc[e];t===void 0&&(t=new Int32Array(e),vc[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function n0(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function i0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;i.uniform2fv(this.addr,e),kt(t,e)}}function r0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Bt(t,e))return;i.uniform3fv(this.addr,e),kt(t,e)}}function s0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;i.uniform4fv(this.addr,e),kt(t,e)}}function o0(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Bt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),kt(t,e)}else{if(Bt(t,n))return;yc.set(n),i.uniformMatrix2fv(this.addr,!1,yc),kt(t,n)}}function a0(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Bt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),kt(t,e)}else{if(Bt(t,n))return;xc.set(n),i.uniformMatrix3fv(this.addr,!1,xc),kt(t,n)}}function l0(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Bt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),kt(t,e)}else{if(Bt(t,n))return;_c.set(n),i.uniformMatrix4fv(this.addr,!1,_c),kt(t,n)}}function c0(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function f0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;i.uniform2iv(this.addr,e),kt(t,e)}}function u0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;i.uniform3iv(this.addr,e),kt(t,e)}}function h0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;i.uniform4iv(this.addr,e),kt(t,e)}}function d0(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function p0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;i.uniform2uiv(this.addr,e),kt(t,e)}}function m0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;i.uniform3uiv(this.addr,e),kt(t,e)}}function g0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;i.uniform4uiv(this.addr,e),kt(t,e)}}function v0(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(mc.compareFunction=Yc,s=mc):s=yf,t.setTexture2D(e||s,r)}function _0(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Sf,r)}function x0(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||bf,r)}function y0(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Mf,r)}function M0(i){switch(i){case 5126:return n0;case 35664:return i0;case 35665:return r0;case 35666:return s0;case 35674:return o0;case 35675:return a0;case 35676:return l0;case 5124:case 35670:return c0;case 35667:case 35671:return f0;case 35668:case 35672:return u0;case 35669:case 35673:return h0;case 5125:return d0;case 36294:return p0;case 36295:return m0;case 36296:return g0;case 35678:case 36198:case 36298:case 36306:case 35682:return v0;case 35679:case 36299:case 36307:return _0;case 35680:case 36300:case 36308:case 36293:return x0;case 36289:case 36303:case 36311:case 36292:return y0}}function S0(i,e){i.uniform1fv(this.addr,e)}function b0(i,e){const t=Nr(e,this.size,2);i.uniform2fv(this.addr,t)}function E0(i,e){const t=Nr(e,this.size,3);i.uniform3fv(this.addr,t)}function w0(i,e){const t=Nr(e,this.size,4);i.uniform4fv(this.addr,t)}function T0(i,e){const t=Nr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function A0(i,e){const t=Nr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function R0(i,e){const t=Nr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function C0(i,e){i.uniform1iv(this.addr,e)}function P0(i,e){i.uniform2iv(this.addr,e)}function L0(i,e){i.uniform3iv(this.addr,e)}function D0(i,e){i.uniform4iv(this.addr,e)}function U0(i,e){i.uniform1uiv(this.addr,e)}function I0(i,e){i.uniform2uiv(this.addr,e)}function N0(i,e){i.uniform3uiv(this.addr,e)}function F0(i,e){i.uniform4uiv(this.addr,e)}function O0(i,e,t){const n=this.cache,r=e.length,s=po(t,r);Bt(n,s)||(i.uniform1iv(this.addr,s),kt(n,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||yf,s[o])}function z0(i,e,t){const n=this.cache,r=e.length,s=po(t,r);Bt(n,s)||(i.uniform1iv(this.addr,s),kt(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Sf,s[o])}function B0(i,e,t){const n=this.cache,r=e.length,s=po(t,r);Bt(n,s)||(i.uniform1iv(this.addr,s),kt(n,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||bf,s[o])}function k0(i,e,t){const n=this.cache,r=e.length,s=po(t,r);Bt(n,s)||(i.uniform1iv(this.addr,s),kt(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Mf,s[o])}function V0(i){switch(i){case 5126:return S0;case 35664:return b0;case 35665:return E0;case 35666:return w0;case 35674:return T0;case 35675:return A0;case 35676:return R0;case 5124:case 35670:return C0;case 35667:case 35671:return P0;case 35668:case 35672:return L0;case 35669:case 35673:return D0;case 5125:return U0;case 36294:return I0;case 36295:return N0;case 36296:return F0;case 35678:case 36198:case 36298:case 36306:case 35682:return O0;case 35679:case 36299:case 36307:return z0;case 35680:case 36300:case 36308:case 36293:return B0;case 36289:case 36303:case 36311:case 36292:return k0}}class H0{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=M0(t.type)}}class G0{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=V0(t.type)}}class W0{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],n)}}}const Qo=/(\w+)(\])?(\[|\.)?/g;function Mc(i,e){i.seq.push(e),i.map[e.id]=e}function X0(i,e,t){const n=i.name,r=n.length;for(Qo.lastIndex=0;;){const s=Qo.exec(n),o=Qo.lastIndex;let a=s[1];const c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){Mc(t,l===void 0?new H0(a,i,e):new G0(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new W0(a),Mc(t,u)),t=u}}}class Qs{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);X0(s,o,this)}}setValue(e,t,n,r){const s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){const r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,t){const n=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&n.push(o)}return n}}function Sc(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const q0=37297;let Y0=0;function Z0(i,e){const t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const bc=new Ye;function j0(i){at._getMatrix(bc,at.workingColorSpace,i);const e=`mat3( ${bc.elements.map(t=>t.toFixed(4))} )`;switch(at.getTransfer(i)){case io:return[e,"LinearTransferOETF"];case pt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Ec(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+Z0(i.getShaderSource(e),a)}else return s}function J0(i,e){const t=j0(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function $0(i,e){let t;switch(e){case lu:t="Linear";break;case cu:t="Reinhard";break;case fu:t="Cineon";break;case uu:t="ACESFilmic";break;case du:t="AgX";break;case pu:t="Neutral";break;case hu:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ys=new O;function K0(){at.getLuminanceCoefficients(Ys);const i=Ys.x.toFixed(4),e=Ys.y.toFixed(4),t=Ys.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Q0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qr).join(`
`)}function eg(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function tg(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(e,r),o=s.name;let a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function qr(i){return i!==""}function wc(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Tc(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const ng=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ya(i){return i.replace(ng,rg)}const ig=new Map;function rg(i,e){let t=Je[e];if(t===void 0){const n=ig.get(e);if(n!==void 0)t=Je[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Ya(t)}const sg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ac(i){return i.replace(sg,og)}function og(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Rc(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function ag(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Oc?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Wf?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===jn&&(e="SHADOWMAP_TYPE_VSM"),e}function lg(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ar:case Rr:e="ENVMAP_TYPE_CUBE";break;case ho:e="ENVMAP_TYPE_CUBE_UV";break}return e}function cg(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Rr&&(e="ENVMAP_MODE_REFRACTION"),e}function fg(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case zc:e="ENVMAP_BLENDING_MULTIPLY";break;case ou:e="ENVMAP_BLENDING_MIX";break;case au:e="ENVMAP_BLENDING_ADD";break}return e}function ug(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function hg(i,e,t,n){const r=i.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const c=ag(t),l=lg(t),f=cg(t),u=fg(t),h=ug(t),d=Q0(t),g=eg(s),v=r.createProgram();let m,p,A=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(qr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(qr).join(`
`),p.length>0&&(p+=`
`)):(m=[Rc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qr).join(`
`),p=[Rc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+f:"",t.envMap?"#define "+u:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==mi?"#define TONE_MAPPING":"",t.toneMapping!==mi?Je.tonemapping_pars_fragment:"",t.toneMapping!==mi?$0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,J0("linearToOutputTexel",t.outputColorSpace),K0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(qr).join(`
`)),o=Ya(o),o=wc(o,t),o=Tc(o,t),a=Ya(a),a=wc(a,t),a=Tc(a,t),o=Ac(o),a=Ac(a),t.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Dl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Dl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const S=A+m+o,y=A+p+a,P=Sc(r,r.VERTEX_SHADER,S),T=Sc(r,r.FRAGMENT_SHADER,y);r.attachShader(v,P),r.attachShader(v,T),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function C(b){if(i.debug.checkShaderErrors){const L=r.getProgramInfoLog(v)||"",I=r.getShaderInfoLog(P)||"",N=r.getShaderInfoLog(T)||"",z=L.trim(),B=I.trim(),W=N.trim();let U=!0,G=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,v,P,T);else{const X=Ec(r,P,"vertex"),ee=Ec(r,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+z+`
`+X+`
`+ee)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(B===""||W==="")&&(G=!1);G&&(b.diagnostics={runnable:U,programLog:z,vertexShader:{log:B,prefix:m},fragmentShader:{log:W,prefix:p}})}r.deleteShader(P),r.deleteShader(T),E=new Qs(r,v),x=tg(r,v)}let E;this.getUniforms=function(){return E===void 0&&C(this),E};let x;this.getAttributes=function(){return x===void 0&&C(this),x};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=r.getProgramParameter(v,q0)),_},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Y0++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=P,this.fragmentShader=T,this}let dg=0;class pg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new mg(e),t.set(e,n)),n}}class mg{constructor(e){this.id=dg++,this.code=e,this.usedTimes=0}}function gg(i,e,t,n,r,s,o){const a=new $c,c=new pg,l=new Set,f=[],u=r.logarithmicDepthBuffer,h=r.vertexTextures;let d=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,_,b,L,I){const N=L.fog,z=I.geometry,B=x.isMeshStandardMaterial?L.environment:null,W=(x.isMeshStandardMaterial?t:e).get(x.envMap||B),U=W&&W.mapping===ho?W.image.height:null,G=g[x.type];x.precision!==null&&(d=r.getMaxPrecision(x.precision),d!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",d,"instead."));const X=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,ee=X!==void 0?X.length:0;let ce=0;z.morphAttributes.position!==void 0&&(ce=1),z.morphAttributes.normal!==void 0&&(ce=2),z.morphAttributes.color!==void 0&&(ce=3);let pe,fe,Ee,q;if(G){const ct=In[G];pe=ct.vertexShader,fe=ct.fragmentShader}else pe=x.vertexShader,fe=x.fragmentShader,c.update(x),Ee=c.getVertexShaderID(x),q=c.getFragmentShaderID(x);const Q=i.getRenderTarget(),K=i.state.buffers.depth.getReversed(),Me=I.isInstancedMesh===!0,he=I.isBatchedMesh===!0,ue=!!x.map,je=!!x.matcap,D=!!W,re=!!x.aoMap,se=!!x.lightMap,ie=!!x.bumpMap,te=!!x.normalMap,ge=!!x.displacementMap,ae=!!x.emissiveMap,ye=!!x.metalnessMap,He=!!x.roughnessMap,Be=x.anisotropy>0,R=x.clearcoat>0,M=x.dispersion>0,V=x.iridescence>0,$=x.sheen>0,le=x.transmission>0,J=Be&&!!x.anisotropyMap,Pe=R&&!!x.clearcoatMap,_e=R&&!!x.clearcoatNormalMap,Le=R&&!!x.clearcoatRoughnessMap,Ue=V&&!!x.iridescenceMap,me=V&&!!x.iridescenceThicknessMap,Ae=$&&!!x.sheenColorMap,Oe=$&&!!x.sheenRoughnessMap,Ie=!!x.specularMap,we=!!x.specularColorMap,Xe=!!x.specularIntensityMap,F=le&&!!x.transmissionMap,ve=le&&!!x.thicknessMap,Se=!!x.gradientMap,Re=!!x.alphaMap,de=x.alphaTest>0,oe=!!x.alphaHash,Fe=!!x.extensions;let qe=mi;x.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(qe=i.toneMapping);const vt={shaderID:G,shaderType:x.type,shaderName:x.name,vertexShader:pe,fragmentShader:fe,defines:x.defines,customVertexShaderID:Ee,customFragmentShaderID:q,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:d,batching:he,batchingColor:he&&I._colorsTexture!==null,instancing:Me,instancingColor:Me&&I.instanceColor!==null,instancingMorph:Me&&I.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:Q===null?i.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:Cr,alphaToCoverage:!!x.alphaToCoverage,map:ue,matcap:je,envMap:D,envMapMode:D&&W.mapping,envMapCubeUVHeight:U,aoMap:re,lightMap:se,bumpMap:ie,normalMap:te,displacementMap:h&&ge,emissiveMap:ae,normalMapObjectSpace:te&&x.normalMapType===xu,normalMapTangentSpace:te&&x.normalMapType===_u,metalnessMap:ye,roughnessMap:He,anisotropy:Be,anisotropyMap:J,clearcoat:R,clearcoatMap:Pe,clearcoatNormalMap:_e,clearcoatRoughnessMap:Le,dispersion:M,iridescence:V,iridescenceMap:Ue,iridescenceThicknessMap:me,sheen:$,sheenColorMap:Ae,sheenRoughnessMap:Oe,specularMap:Ie,specularColorMap:we,specularIntensityMap:Xe,transmission:le,transmissionMap:F,thicknessMap:ve,gradientMap:Se,opaque:x.transparent===!1&&x.blending===Mr&&x.alphaToCoverage===!1,alphaMap:Re,alphaTest:de,alphaHash:oe,combine:x.combine,mapUv:ue&&v(x.map.channel),aoMapUv:re&&v(x.aoMap.channel),lightMapUv:se&&v(x.lightMap.channel),bumpMapUv:ie&&v(x.bumpMap.channel),normalMapUv:te&&v(x.normalMap.channel),displacementMapUv:ge&&v(x.displacementMap.channel),emissiveMapUv:ae&&v(x.emissiveMap.channel),metalnessMapUv:ye&&v(x.metalnessMap.channel),roughnessMapUv:He&&v(x.roughnessMap.channel),anisotropyMapUv:J&&v(x.anisotropyMap.channel),clearcoatMapUv:Pe&&v(x.clearcoatMap.channel),clearcoatNormalMapUv:_e&&v(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Le&&v(x.clearcoatRoughnessMap.channel),iridescenceMapUv:Ue&&v(x.iridescenceMap.channel),iridescenceThicknessMapUv:me&&v(x.iridescenceThicknessMap.channel),sheenColorMapUv:Ae&&v(x.sheenColorMap.channel),sheenRoughnessMapUv:Oe&&v(x.sheenRoughnessMap.channel),specularMapUv:Ie&&v(x.specularMap.channel),specularColorMapUv:we&&v(x.specularColorMap.channel),specularIntensityMapUv:Xe&&v(x.specularIntensityMap.channel),transmissionMapUv:F&&v(x.transmissionMap.channel),thicknessMapUv:ve&&v(x.thicknessMap.channel),alphaMapUv:Re&&v(x.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(te||Be),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!z.attributes.uv&&(ue||Re),fog:!!N,useFog:x.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:x.flatShading===!0&&x.wireframe===!1,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:K,skinning:I.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:ce,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&b.length>0,shadowMapType:i.shadowMap.type,toneMapping:qe,decodeVideoTexture:ue&&x.map.isVideoTexture===!0&&at.getTransfer(x.map.colorSpace)===pt,decodeVideoTextureEmissive:ae&&x.emissiveMap.isVideoTexture===!0&&at.getTransfer(x.emissiveMap.colorSpace)===pt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===rn,flipSided:x.side===sn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Fe&&x.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Fe&&x.extensions.multiDraw===!0||he)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return vt.vertexUv1s=l.has(1),vt.vertexUv2s=l.has(2),vt.vertexUv3s=l.has(3),l.clear(),vt}function p(x){const _=[];if(x.shaderID?_.push(x.shaderID):(_.push(x.customVertexShaderID),_.push(x.customFragmentShaderID)),x.defines!==void 0)for(const b in x.defines)_.push(b),_.push(x.defines[b]);return x.isRawShaderMaterial===!1&&(A(_,x),S(_,x),_.push(i.outputColorSpace)),_.push(x.customProgramCacheKey),_.join()}function A(x,_){x.push(_.precision),x.push(_.outputColorSpace),x.push(_.envMapMode),x.push(_.envMapCubeUVHeight),x.push(_.mapUv),x.push(_.alphaMapUv),x.push(_.lightMapUv),x.push(_.aoMapUv),x.push(_.bumpMapUv),x.push(_.normalMapUv),x.push(_.displacementMapUv),x.push(_.emissiveMapUv),x.push(_.metalnessMapUv),x.push(_.roughnessMapUv),x.push(_.anisotropyMapUv),x.push(_.clearcoatMapUv),x.push(_.clearcoatNormalMapUv),x.push(_.clearcoatRoughnessMapUv),x.push(_.iridescenceMapUv),x.push(_.iridescenceThicknessMapUv),x.push(_.sheenColorMapUv),x.push(_.sheenRoughnessMapUv),x.push(_.specularMapUv),x.push(_.specularColorMapUv),x.push(_.specularIntensityMapUv),x.push(_.transmissionMapUv),x.push(_.thicknessMapUv),x.push(_.combine),x.push(_.fogExp2),x.push(_.sizeAttenuation),x.push(_.morphTargetsCount),x.push(_.morphAttributeCount),x.push(_.numDirLights),x.push(_.numPointLights),x.push(_.numSpotLights),x.push(_.numSpotLightMaps),x.push(_.numHemiLights),x.push(_.numRectAreaLights),x.push(_.numDirLightShadows),x.push(_.numPointLightShadows),x.push(_.numSpotLightShadows),x.push(_.numSpotLightShadowsWithMaps),x.push(_.numLightProbes),x.push(_.shadowMapType),x.push(_.toneMapping),x.push(_.numClippingPlanes),x.push(_.numClipIntersection),x.push(_.depthPacking)}function S(x,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),_.gradientMap&&a.enable(22),x.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),x.push(a.mask)}function y(x){const _=g[x.type];let b;if(_){const L=In[_];b=fh.clone(L.uniforms)}else b=x.uniforms;return b}function P(x,_){let b;for(let L=0,I=f.length;L<I;L++){const N=f[L];if(N.cacheKey===_){b=N,++b.usedTimes;break}}return b===void 0&&(b=new hg(i,_,x,s),f.push(b)),b}function T(x){if(--x.usedTimes===0){const _=f.indexOf(x);f[_]=f[f.length-1],f.pop(),x.destroy()}}function C(x){c.remove(x)}function E(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:P,releaseProgram:T,releaseShaderCache:C,programs:f,dispose:E}}function vg(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,c){i.get(o)[a]=c}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function _g(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Cc(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Pc(){const i=[];let e=0;const t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(u,h,d,g,v,m){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:h,material:d,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},i[e]=p):(p.id=u.id,p.object=u,p.geometry=h,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),e++,p}function a(u,h,d,g,v,m){const p=o(u,h,d,g,v,m);d.transmission>0?n.push(p):d.transparent===!0?r.push(p):t.push(p)}function c(u,h,d,g,v,m){const p=o(u,h,d,g,v,m);d.transmission>0?n.unshift(p):d.transparent===!0?r.unshift(p):t.unshift(p)}function l(u,h){t.length>1&&t.sort(u||_g),n.length>1&&n.sort(h||Cc),r.length>1&&r.sort(h||Cc)}function f(){for(let u=e,h=i.length;u<h;u++){const d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:a,unshift:c,finish:f,sort:l}}function xg(){let i=new WeakMap;function e(n,r){const s=i.get(n);let o;return s===void 0?(o=new Pc,i.set(n,[o])):r>=s.length?(o=new Pc,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function yg(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new O,color:new lt};break;case"SpotLight":t={position:new O,direction:new O,color:new lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new lt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new lt,groundColor:new lt};break;case"RectAreaLight":t={color:new lt,position:new O,halfWidth:new O,halfHeight:new O};break}return i[e.id]=t,t}}}function Mg(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Sg=0;function bg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Eg(i){const e=new yg,t=Mg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new O);const r=new O,s=new St,o=new St;function a(l){let f=0,u=0,h=0;for(let x=0;x<9;x++)n.probe[x].set(0,0,0);let d=0,g=0,v=0,m=0,p=0,A=0,S=0,y=0,P=0,T=0,C=0;l.sort(bg);for(let x=0,_=l.length;x<_;x++){const b=l[x],L=b.color,I=b.intensity,N=b.distance,z=b.shadow&&b.shadow.map?b.shadow.map.texture:null;if(b.isAmbientLight)f+=L.r*I,u+=L.g*I,h+=L.b*I;else if(b.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(b.sh.coefficients[B],I);C++}else if(b.isDirectionalLight){const B=e.get(b);if(B.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){const W=b.shadow,U=t.get(b);U.shadowIntensity=W.intensity,U.shadowBias=W.bias,U.shadowNormalBias=W.normalBias,U.shadowRadius=W.radius,U.shadowMapSize=W.mapSize,n.directionalShadow[d]=U,n.directionalShadowMap[d]=z,n.directionalShadowMatrix[d]=b.shadow.matrix,A++}n.directional[d]=B,d++}else if(b.isSpotLight){const B=e.get(b);B.position.setFromMatrixPosition(b.matrixWorld),B.color.copy(L).multiplyScalar(I),B.distance=N,B.coneCos=Math.cos(b.angle),B.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),B.decay=b.decay,n.spot[v]=B;const W=b.shadow;if(b.map&&(n.spotLightMap[P]=b.map,P++,W.updateMatrices(b),b.castShadow&&T++),n.spotLightMatrix[v]=W.matrix,b.castShadow){const U=t.get(b);U.shadowIntensity=W.intensity,U.shadowBias=W.bias,U.shadowNormalBias=W.normalBias,U.shadowRadius=W.radius,U.shadowMapSize=W.mapSize,n.spotShadow[v]=U,n.spotShadowMap[v]=z,y++}v++}else if(b.isRectAreaLight){const B=e.get(b);B.color.copy(L).multiplyScalar(I),B.halfWidth.set(b.width*.5,0,0),B.halfHeight.set(0,b.height*.5,0),n.rectArea[m]=B,m++}else if(b.isPointLight){const B=e.get(b);if(B.color.copy(b.color).multiplyScalar(b.intensity),B.distance=b.distance,B.decay=b.decay,b.castShadow){const W=b.shadow,U=t.get(b);U.shadowIntensity=W.intensity,U.shadowBias=W.bias,U.shadowNormalBias=W.normalBias,U.shadowRadius=W.radius,U.shadowMapSize=W.mapSize,U.shadowCameraNear=W.camera.near,U.shadowCameraFar=W.camera.far,n.pointShadow[g]=U,n.pointShadowMap[g]=z,n.pointShadowMatrix[g]=b.shadow.matrix,S++}n.point[g]=B,g++}else if(b.isHemisphereLight){const B=e.get(b);B.skyColor.copy(b.color).multiplyScalar(I),B.groundColor.copy(b.groundColor).multiplyScalar(I),n.hemi[p]=B,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Te.LTC_FLOAT_1,n.rectAreaLTC2=Te.LTC_FLOAT_2):(n.rectAreaLTC1=Te.LTC_HALF_1,n.rectAreaLTC2=Te.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=u,n.ambient[2]=h;const E=n.hash;(E.directionalLength!==d||E.pointLength!==g||E.spotLength!==v||E.rectAreaLength!==m||E.hemiLength!==p||E.numDirectionalShadows!==A||E.numPointShadows!==S||E.numSpotShadows!==y||E.numSpotMaps!==P||E.numLightProbes!==C)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=A,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=y+P-T,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=C,E.directionalLength=d,E.pointLength=g,E.spotLength=v,E.rectAreaLength=m,E.hemiLength=p,E.numDirectionalShadows=A,E.numPointShadows=S,E.numSpotShadows=y,E.numSpotMaps=P,E.numLightProbes=C,n.version=Sg++)}function c(l,f){let u=0,h=0,d=0,g=0,v=0;const m=f.matrixWorldInverse;for(let p=0,A=l.length;p<A;p++){const S=l[p];if(S.isDirectionalLight){const y=n.directional[u];y.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),u++}else if(S.isSpotLight){const y=n.spot[d];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),d++}else if(S.isRectAreaLight){const y=n.rectArea[g];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(m),o.identity(),s.copy(S.matrixWorld),s.premultiply(m),o.extractRotation(s),y.halfWidth.set(S.width*.5,0,0),y.halfHeight.set(0,S.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(S.isPointLight){const y=n.point[h];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(m),h++}else if(S.isHemisphereLight){const y=n.hemi[v];y.direction.setFromMatrixPosition(S.matrixWorld),y.direction.transformDirection(m),v++}}}return{setup:a,setupView:c,state:n}}function Lc(i){const e=new Eg(i),t=[],n=[];function r(f){l.camera=f,t.length=0,n.length=0}function s(f){t.push(f)}function o(f){n.push(f)}function a(){e.setup(t)}function c(f){e.setupView(t,f)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function wg(i){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new Lc(i),e.set(r,[a])):s>=o.length?(a=new Lc(i),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const Tg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ag=`uniform sampler2D shadow_pass;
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
}`;function Rg(i,e,t){let n=new rf;const r=new be,s=new be,o=new Ct,a=new td({depthPacking:vu}),c=new nd,l={},f=t.maxTextureSize,u={[vi]:sn,[sn]:vi,[rn]:rn},h=new Pt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new be},radius:{value:4}},vertexShader:Tg,fragmentShader:Ag}),d=h.clone();d.defines.HORIZONTAL_PASS=1;const g=new ht;g.setAttribute("position",new qt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Qt(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Oc;let p=this.type;this.render=function(T,C,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;const x=i.getRenderTarget(),_=i.getActiveCubeFace(),b=i.getActiveMipmapLevel(),L=i.state;L.setBlending(pi),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const I=p!==jn&&this.type===jn,N=p===jn&&this.type!==jn;for(let z=0,B=T.length;z<B;z++){const W=T[z],U=W.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",W,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;r.copy(U.mapSize);const G=U.getFrameExtents();if(r.multiply(G),s.copy(U.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(s.x=Math.floor(f/G.x),r.x=s.x*G.x,U.mapSize.x=s.x),r.y>f&&(s.y=Math.floor(f/G.y),r.y=s.y*G.y,U.mapSize.y=s.y)),U.map===null||I===!0||N===!0){const ee=this.type!==jn?{minFilter:hn,magFilter:hn}:{};U.map!==null&&U.map.dispose(),U.map=new Pn(r.x,r.y,ee),U.map.texture.name=W.name+".shadowMap",U.camera.updateProjectionMatrix()}i.setRenderTarget(U.map),i.clear();const X=U.getViewportCount();for(let ee=0;ee<X;ee++){const ce=U.getViewport(ee);o.set(s.x*ce.x,s.y*ce.y,s.x*ce.z,s.y*ce.w),L.viewport(o),U.updateMatrices(W,ee),n=U.getFrustum(),y(C,E,U.camera,W,this.type)}U.isPointLightShadow!==!0&&this.type===jn&&A(U,E),U.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(x,_,b)};function A(T,C){const E=e.update(v);h.defines.VSM_SAMPLES!==T.blurSamples&&(h.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Pn(r.x,r.y)),h.uniforms.shadow_pass.value=T.map.texture,h.uniforms.resolution.value=T.mapSize,h.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(C,null,E,h,v,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(C,null,E,d,v,null)}function S(T,C,E,x){let _=null;const b=E.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(b!==void 0)_=b;else if(_=E.isPointLight===!0?c:a,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){const L=_.uuid,I=C.uuid;let N=l[L];N===void 0&&(N={},l[L]=N);let z=N[I];z===void 0&&(z=_.clone(),N[I]=z,C.addEventListener("dispose",P)),_=z}if(_.visible=C.visible,_.wireframe=C.wireframe,x===jn?_.side=C.shadowSide!==null?C.shadowSide:C.side:_.side=C.shadowSide!==null?C.shadowSide:u[C.side],_.alphaMap=C.alphaMap,_.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,_.map=C.map,_.clipShadows=C.clipShadows,_.clippingPlanes=C.clippingPlanes,_.clipIntersection=C.clipIntersection,_.displacementMap=C.displacementMap,_.displacementScale=C.displacementScale,_.displacementBias=C.displacementBias,_.wireframeLinewidth=C.wireframeLinewidth,_.linewidth=C.linewidth,E.isPointLight===!0&&_.isMeshDistanceMaterial===!0){const L=i.properties.get(_);L.light=E}return _}function y(T,C,E,x,_){if(T.visible===!1)return;if(T.layers.test(C.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&_===jn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,T.matrixWorld);const I=e.update(T),N=T.material;if(Array.isArray(N)){const z=I.groups;for(let B=0,W=z.length;B<W;B++){const U=z[B],G=N[U.materialIndex];if(G&&G.visible){const X=S(T,G,x,_);T.onBeforeShadow(i,T,C,E,I,X,U),i.renderBufferDirect(E,null,I,X,T,U),T.onAfterShadow(i,T,C,E,I,X,U)}}}else if(N.visible){const z=S(T,N,x,_);T.onBeforeShadow(i,T,C,E,I,z,null),i.renderBufferDirect(E,null,I,z,T,null),T.onAfterShadow(i,T,C,E,I,z,null)}}const L=T.children;for(let I=0,N=L.length;I<N;I++)y(L[I],C,E,x,_)}function P(T){T.target.removeEventListener("dispose",P);for(const E in l){const x=l[E],_=T.target.uuid;_ in x&&(x[_].dispose(),delete x[_])}}}const Cg={[oa]:aa,[la]:ua,[ca]:ha,[Tr]:fa,[aa]:oa,[ua]:la,[ha]:ca,[fa]:Tr};function Pg(i,e){function t(){let F=!1;const ve=new Ct;let Se=null;const Re=new Ct(0,0,0,0);return{setMask:function(de){Se!==de&&!F&&(i.colorMask(de,de,de,de),Se=de)},setLocked:function(de){F=de},setClear:function(de,oe,Fe,qe,vt){vt===!0&&(de*=qe,oe*=qe,Fe*=qe),ve.set(de,oe,Fe,qe),Re.equals(ve)===!1&&(i.clearColor(de,oe,Fe,qe),Re.copy(ve))},reset:function(){F=!1,Se=null,Re.set(-1,0,0,0)}}}function n(){let F=!1,ve=!1,Se=null,Re=null,de=null;return{setReversed:function(oe){if(ve!==oe){const Fe=e.get("EXT_clip_control");oe?Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.ZERO_TO_ONE_EXT):Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.NEGATIVE_ONE_TO_ONE_EXT),ve=oe;const qe=de;de=null,this.setClear(qe)}},getReversed:function(){return ve},setTest:function(oe){oe?Q(i.DEPTH_TEST):K(i.DEPTH_TEST)},setMask:function(oe){Se!==oe&&!F&&(i.depthMask(oe),Se=oe)},setFunc:function(oe){if(ve&&(oe=Cg[oe]),Re!==oe){switch(oe){case oa:i.depthFunc(i.NEVER);break;case aa:i.depthFunc(i.ALWAYS);break;case la:i.depthFunc(i.LESS);break;case Tr:i.depthFunc(i.LEQUAL);break;case ca:i.depthFunc(i.EQUAL);break;case fa:i.depthFunc(i.GEQUAL);break;case ua:i.depthFunc(i.GREATER);break;case ha:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Re=oe}},setLocked:function(oe){F=oe},setClear:function(oe){de!==oe&&(ve&&(oe=1-oe),i.clearDepth(oe),de=oe)},reset:function(){F=!1,Se=null,Re=null,de=null,ve=!1}}}function r(){let F=!1,ve=null,Se=null,Re=null,de=null,oe=null,Fe=null,qe=null,vt=null;return{setTest:function(ct){F||(ct?Q(i.STENCIL_TEST):K(i.STENCIL_TEST))},setMask:function(ct){ve!==ct&&!F&&(i.stencilMask(ct),ve=ct)},setFunc:function(ct,Hn,Dn){(Se!==ct||Re!==Hn||de!==Dn)&&(i.stencilFunc(ct,Hn,Dn),Se=ct,Re=Hn,de=Dn)},setOp:function(ct,Hn,Dn){(oe!==ct||Fe!==Hn||qe!==Dn)&&(i.stencilOp(ct,Hn,Dn),oe=ct,Fe=Hn,qe=Dn)},setLocked:function(ct){F=ct},setClear:function(ct){vt!==ct&&(i.clearStencil(ct),vt=ct)},reset:function(){F=!1,ve=null,Se=null,Re=null,de=null,oe=null,Fe=null,qe=null,vt=null}}}const s=new t,o=new n,a=new r,c=new WeakMap,l=new WeakMap;let f={},u={},h=new WeakMap,d=[],g=null,v=!1,m=null,p=null,A=null,S=null,y=null,P=null,T=null,C=new lt(0,0,0),E=0,x=!1,_=null,b=null,L=null,I=null,N=null;const z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,W=0;const U=i.getParameter(i.VERSION);U.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(U)[1]),B=W>=1):U.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),B=W>=2);let G=null,X={};const ee=i.getParameter(i.SCISSOR_BOX),ce=i.getParameter(i.VIEWPORT),pe=new Ct().fromArray(ee),fe=new Ct().fromArray(ce);function Ee(F,ve,Se,Re){const de=new Uint8Array(4),oe=i.createTexture();i.bindTexture(F,oe),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Fe=0;Fe<Se;Fe++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(ve,0,i.RGBA,1,1,Re,0,i.RGBA,i.UNSIGNED_BYTE,de):i.texImage2D(ve+Fe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,de);return oe}const q={};q[i.TEXTURE_2D]=Ee(i.TEXTURE_2D,i.TEXTURE_2D,1),q[i.TEXTURE_CUBE_MAP]=Ee(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[i.TEXTURE_2D_ARRAY]=Ee(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),q[i.TEXTURE_3D]=Ee(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Q(i.DEPTH_TEST),o.setFunc(Tr),ie(!1),te(Al),Q(i.CULL_FACE),re(pi);function Q(F){f[F]!==!0&&(i.enable(F),f[F]=!0)}function K(F){f[F]!==!1&&(i.disable(F),f[F]=!1)}function Me(F,ve){return u[F]!==ve?(i.bindFramebuffer(F,ve),u[F]=ve,F===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ve),F===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ve),!0):!1}function he(F,ve){let Se=d,Re=!1;if(F){Se=h.get(ve),Se===void 0&&(Se=[],h.set(ve,Se));const de=F.textures;if(Se.length!==de.length||Se[0]!==i.COLOR_ATTACHMENT0){for(let oe=0,Fe=de.length;oe<Fe;oe++)Se[oe]=i.COLOR_ATTACHMENT0+oe;Se.length=de.length,Re=!0}}else Se[0]!==i.BACK&&(Se[0]=i.BACK,Re=!0);Re&&i.drawBuffers(Se)}function ue(F){return g!==F?(i.useProgram(F),g=F,!0):!1}const je={[Di]:i.FUNC_ADD,[Xf]:i.FUNC_SUBTRACT,[qf]:i.FUNC_REVERSE_SUBTRACT};je[Yf]=i.MIN,je[Zf]=i.MAX;const D={[ei]:i.ZERO,[Wt]:i.ONE,[jf]:i.SRC_COLOR,[Cn]:i.SRC_ALPHA,[tu]:i.SRC_ALPHA_SATURATE,[Qf]:i.DST_COLOR,[$f]:i.DST_ALPHA,[Jf]:i.ONE_MINUS_SRC_COLOR,[sa]:i.ONE_MINUS_SRC_ALPHA,[eu]:i.ONE_MINUS_DST_COLOR,[Kf]:i.ONE_MINUS_DST_ALPHA,[nu]:i.CONSTANT_COLOR,[iu]:i.ONE_MINUS_CONSTANT_COLOR,[ru]:i.CONSTANT_ALPHA,[su]:i.ONE_MINUS_CONSTANT_ALPHA};function re(F,ve,Se,Re,de,oe,Fe,qe,vt,ct){if(F===pi){v===!0&&(K(i.BLEND),v=!1);return}if(v===!1&&(Q(i.BLEND),v=!0),F!==Qn){if(F!==m||ct!==x){if((p!==Di||y!==Di)&&(i.blendEquation(i.FUNC_ADD),p=Di,y=Di),ct)switch(F){case Mr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ra:i.blendFunc(i.ONE,i.ONE);break;case Rl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Cl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case Mr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ra:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Rl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Cl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}A=null,S=null,P=null,T=null,C.set(0,0,0),E=0,m=F,x=ct}return}de=de||ve,oe=oe||Se,Fe=Fe||Re,(ve!==p||de!==y)&&(i.blendEquationSeparate(je[ve],je[de]),p=ve,y=de),(Se!==A||Re!==S||oe!==P||Fe!==T)&&(i.blendFuncSeparate(D[Se],D[Re],D[oe],D[Fe]),A=Se,S=Re,P=oe,T=Fe),(qe.equals(C)===!1||vt!==E)&&(i.blendColor(qe.r,qe.g,qe.b,vt),C.copy(qe),E=vt),m=F,x=!1}function se(F,ve){F.side===rn?K(i.CULL_FACE):Q(i.CULL_FACE);let Se=F.side===sn;ve&&(Se=!Se),ie(Se),F.blending===Mr&&F.transparent===!1?re(pi):re(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),s.setMask(F.colorWrite);const Re=F.stencilWrite;a.setTest(Re),Re&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),ae(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?Q(i.SAMPLE_ALPHA_TO_COVERAGE):K(i.SAMPLE_ALPHA_TO_COVERAGE)}function ie(F){_!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),_=F)}function te(F){F!==Hf?(Q(i.CULL_FACE),F!==b&&(F===Al?i.cullFace(i.BACK):F===Gf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):K(i.CULL_FACE),b=F}function ge(F){F!==L&&(B&&i.lineWidth(F),L=F)}function ae(F,ve,Se){F?(Q(i.POLYGON_OFFSET_FILL),(I!==ve||N!==Se)&&(i.polygonOffset(ve,Se),I=ve,N=Se)):K(i.POLYGON_OFFSET_FILL)}function ye(F){F?Q(i.SCISSOR_TEST):K(i.SCISSOR_TEST)}function He(F){F===void 0&&(F=i.TEXTURE0+z-1),G!==F&&(i.activeTexture(F),G=F)}function Be(F,ve,Se){Se===void 0&&(G===null?Se=i.TEXTURE0+z-1:Se=G);let Re=X[Se];Re===void 0&&(Re={type:void 0,texture:void 0},X[Se]=Re),(Re.type!==F||Re.texture!==ve)&&(G!==Se&&(i.activeTexture(Se),G=Se),i.bindTexture(F,ve||q[F]),Re.type=F,Re.texture=ve)}function R(){const F=X[G];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function M(){try{i.compressedTexImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function V(){try{i.compressedTexImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function $(){try{i.texSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function le(){try{i.texSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function J(){try{i.compressedTexSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Pe(){try{i.compressedTexSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function _e(){try{i.texStorage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Le(){try{i.texStorage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ue(){try{i.texImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function me(){try{i.texImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ae(F){pe.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),pe.copy(F))}function Oe(F){fe.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),fe.copy(F))}function Ie(F,ve){let Se=l.get(ve);Se===void 0&&(Se=new WeakMap,l.set(ve,Se));let Re=Se.get(F);Re===void 0&&(Re=i.getUniformBlockIndex(ve,F.name),Se.set(F,Re))}function we(F,ve){const Re=l.get(ve).get(F);c.get(ve)!==Re&&(i.uniformBlockBinding(ve,Re,F.__bindingPointIndex),c.set(ve,Re))}function Xe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},G=null,X={},u={},h=new WeakMap,d=[],g=null,v=!1,m=null,p=null,A=null,S=null,y=null,P=null,T=null,C=new lt(0,0,0),E=0,x=!1,_=null,b=null,L=null,I=null,N=null,pe.set(0,0,i.canvas.width,i.canvas.height),fe.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:Q,disable:K,bindFramebuffer:Me,drawBuffers:he,useProgram:ue,setBlending:re,setMaterial:se,setFlipSided:ie,setCullFace:te,setLineWidth:ge,setPolygonOffset:ae,setScissorTest:ye,activeTexture:He,bindTexture:Be,unbindTexture:R,compressedTexImage2D:M,compressedTexImage3D:V,texImage2D:Ue,texImage3D:me,updateUBOMapping:Ie,uniformBlockBinding:we,texStorage2D:_e,texStorage3D:Le,texSubImage2D:$,texSubImage3D:le,compressedTexSubImage2D:J,compressedTexSubImage3D:Pe,scissor:Ae,viewport:Oe,reset:Xe}}function Lg(i,e,t,n,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new be,f=new WeakMap;let u;const h=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,M){return d?new OffscreenCanvas(R,M):so("canvas")}function v(R,M,V){let $=1;const le=Be(R);if((le.width>V||le.height>V)&&($=V/Math.max(le.width,le.height)),$<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const J=Math.floor($*le.width),Pe=Math.floor($*le.height);u===void 0&&(u=g(J,Pe));const _e=M?g(J,Pe):u;return _e.width=J,_e.height=Pe,_e.getContext("2d").drawImage(R,0,0,J,Pe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+J+"x"+Pe+")."),_e}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),R;return R}function m(R){return R.generateMipmaps}function p(R){i.generateMipmap(R)}function A(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(R,M,V,$,le=!1){if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let J=M;if(M===i.RED&&(V===i.FLOAT&&(J=i.R32F),V===i.HALF_FLOAT&&(J=i.R16F),V===i.UNSIGNED_BYTE&&(J=i.R8)),M===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.R8UI),V===i.UNSIGNED_SHORT&&(J=i.R16UI),V===i.UNSIGNED_INT&&(J=i.R32UI),V===i.BYTE&&(J=i.R8I),V===i.SHORT&&(J=i.R16I),V===i.INT&&(J=i.R32I)),M===i.RG&&(V===i.FLOAT&&(J=i.RG32F),V===i.HALF_FLOAT&&(J=i.RG16F),V===i.UNSIGNED_BYTE&&(J=i.RG8)),M===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.RG8UI),V===i.UNSIGNED_SHORT&&(J=i.RG16UI),V===i.UNSIGNED_INT&&(J=i.RG32UI),V===i.BYTE&&(J=i.RG8I),V===i.SHORT&&(J=i.RG16I),V===i.INT&&(J=i.RG32I)),M===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.RGB8UI),V===i.UNSIGNED_SHORT&&(J=i.RGB16UI),V===i.UNSIGNED_INT&&(J=i.RGB32UI),V===i.BYTE&&(J=i.RGB8I),V===i.SHORT&&(J=i.RGB16I),V===i.INT&&(J=i.RGB32I)),M===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),V===i.UNSIGNED_INT&&(J=i.RGBA32UI),V===i.BYTE&&(J=i.RGBA8I),V===i.SHORT&&(J=i.RGBA16I),V===i.INT&&(J=i.RGBA32I)),M===i.RGB&&(V===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),M===i.RGBA){const Pe=le?io:at.getTransfer($);V===i.FLOAT&&(J=i.RGBA32F),V===i.HALF_FLOAT&&(J=i.RGBA16F),V===i.UNSIGNED_BYTE&&(J=Pe===pt?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function y(R,M){let V;return R?M===null||M===Vi||M===ts?V=i.DEPTH24_STENCIL8:M===On?V=i.DEPTH32F_STENCIL8:M===es&&(V=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Vi||M===ts?V=i.DEPTH_COMPONENT24:M===On?V=i.DEPTH_COMPONENT32F:M===es&&(V=i.DEPTH_COMPONENT16),V}function P(R,M){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==hn&&R.minFilter!==Fn?Math.log2(Math.max(M.width,M.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?M.mipmaps.length:1}function T(R){const M=R.target;M.removeEventListener("dispose",T),E(M),M.isVideoTexture&&f.delete(M)}function C(R){const M=R.target;M.removeEventListener("dispose",C),_(M)}function E(R){const M=n.get(R);if(M.__webglInit===void 0)return;const V=R.source,$=h.get(V);if($){const le=$[M.__cacheKey];le.usedTimes--,le.usedTimes===0&&x(R),Object.keys($).length===0&&h.delete(V)}n.remove(R)}function x(R){const M=n.get(R);i.deleteTexture(M.__webglTexture);const V=R.source,$=h.get(V);delete $[M.__cacheKey],o.memory.textures--}function _(R){const M=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(M.__webglFramebuffer[$]))for(let le=0;le<M.__webglFramebuffer[$].length;le++)i.deleteFramebuffer(M.__webglFramebuffer[$][le]);else i.deleteFramebuffer(M.__webglFramebuffer[$]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[$])}else{if(Array.isArray(M.__webglFramebuffer))for(let $=0;$<M.__webglFramebuffer.length;$++)i.deleteFramebuffer(M.__webglFramebuffer[$]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let $=0;$<M.__webglColorRenderbuffer.length;$++)M.__webglColorRenderbuffer[$]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[$]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const V=R.textures;for(let $=0,le=V.length;$<le;$++){const J=n.get(V[$]);J.__webglTexture&&(i.deleteTexture(J.__webglTexture),o.memory.textures--),n.remove(V[$])}n.remove(R)}let b=0;function L(){b=0}function I(){const R=b;return R>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+r.maxTextures),b+=1,R}function N(R){const M=[];return M.push(R.wrapS),M.push(R.wrapT),M.push(R.wrapR||0),M.push(R.magFilter),M.push(R.minFilter),M.push(R.anisotropy),M.push(R.internalFormat),M.push(R.format),M.push(R.type),M.push(R.generateMipmaps),M.push(R.premultiplyAlpha),M.push(R.flipY),M.push(R.unpackAlignment),M.push(R.colorSpace),M.join()}function z(R,M){const V=n.get(R);if(R.isVideoTexture&&ye(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&V.__version!==R.version){const $=R.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(V,R,M);return}}else R.isExternalTexture&&(V.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+M)}function B(R,M){const V=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&V.__version!==R.version){q(V,R,M);return}t.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+M)}function W(R,M){const V=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&V.__version!==R.version){q(V,R,M);return}t.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+M)}function U(R,M){const V=n.get(R);if(R.version>0&&V.__version!==R.version){Q(V,R,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+M)}const G={[no]:i.REPEAT,[Ii]:i.CLAMP_TO_EDGE,[ma]:i.MIRRORED_REPEAT},X={[hn]:i.NEAREST,[mu]:i.NEAREST_MIPMAP_NEAREST,[Ms]:i.NEAREST_MIPMAP_LINEAR,[Fn]:i.LINEAR,[So]:i.LINEAR_MIPMAP_NEAREST,[hi]:i.LINEAR_MIPMAP_LINEAR},ee={[yu]:i.NEVER,[Tu]:i.ALWAYS,[Mu]:i.LESS,[Yc]:i.LEQUAL,[Su]:i.EQUAL,[wu]:i.GEQUAL,[bu]:i.GREATER,[Eu]:i.NOTEQUAL};function ce(R,M){if(M.type===On&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===Fn||M.magFilter===So||M.magFilter===Ms||M.magFilter===hi||M.minFilter===Fn||M.minFilter===So||M.minFilter===Ms||M.minFilter===hi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,G[M.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,G[M.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,G[M.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,X[M.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,X[M.minFilter]),M.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,ee[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===hn||M.minFilter!==Ms&&M.minFilter!==hi||M.type===On&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){const V=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,r.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function pe(R,M){let V=!1;R.__webglInit===void 0&&(R.__webglInit=!0,M.addEventListener("dispose",T));const $=M.source;let le=h.get($);le===void 0&&(le={},h.set($,le));const J=N(M);if(J!==R.__cacheKey){le[J]===void 0&&(le[J]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,V=!0),le[J].usedTimes++;const Pe=le[R.__cacheKey];Pe!==void 0&&(le[R.__cacheKey].usedTimes--,Pe.usedTimes===0&&x(M)),R.__cacheKey=J,R.__webglTexture=le[J].texture}return V}function fe(R,M,V){return Math.floor(Math.floor(R/V)/M)}function Ee(R,M,V,$){const J=R.updateRanges;if(J.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,V,$,M.data);else{J.sort((me,Ae)=>me.start-Ae.start);let Pe=0;for(let me=1;me<J.length;me++){const Ae=J[Pe],Oe=J[me],Ie=Ae.start+Ae.count,we=fe(Oe.start,M.width,4),Xe=fe(Ae.start,M.width,4);Oe.start<=Ie+1&&we===Xe&&fe(Oe.start+Oe.count-1,M.width,4)===we?Ae.count=Math.max(Ae.count,Oe.start+Oe.count-Ae.start):(++Pe,J[Pe]=Oe)}J.length=Pe+1;const _e=i.getParameter(i.UNPACK_ROW_LENGTH),Le=i.getParameter(i.UNPACK_SKIP_PIXELS),Ue=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let me=0,Ae=J.length;me<Ae;me++){const Oe=J[me],Ie=Math.floor(Oe.start/4),we=Math.ceil(Oe.count/4),Xe=Ie%M.width,F=Math.floor(Ie/M.width),ve=we,Se=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Xe),i.pixelStorei(i.UNPACK_SKIP_ROWS,F),t.texSubImage2D(i.TEXTURE_2D,0,Xe,F,ve,Se,V,$,M.data)}R.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,_e),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Le),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ue)}}function q(R,M,V){let $=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&($=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&($=i.TEXTURE_3D);const le=pe(R,M),J=M.source;t.bindTexture($,R.__webglTexture,i.TEXTURE0+V);const Pe=n.get(J);if(J.version!==Pe.__version||le===!0){t.activeTexture(i.TEXTURE0+V);const _e=at.getPrimaries(at.workingColorSpace),Le=M.colorSpace===ui?null:at.getPrimaries(M.colorSpace),Ue=M.colorSpace===ui||_e===Le?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue);let me=v(M.image,!1,r.maxTextureSize);me=He(M,me);const Ae=s.convert(M.format,M.colorSpace),Oe=s.convert(M.type);let Ie=S(M.internalFormat,Ae,Oe,M.colorSpace,M.isVideoTexture);ce($,M);let we;const Xe=M.mipmaps,F=M.isVideoTexture!==!0,ve=Pe.__version===void 0||le===!0,Se=J.dataReady,Re=P(M,me);if(M.isDepthTexture)Ie=y(M.format===is,M.type),ve&&(F?t.texStorage2D(i.TEXTURE_2D,1,Ie,me.width,me.height):t.texImage2D(i.TEXTURE_2D,0,Ie,me.width,me.height,0,Ae,Oe,null));else if(M.isDataTexture)if(Xe.length>0){F&&ve&&t.texStorage2D(i.TEXTURE_2D,Re,Ie,Xe[0].width,Xe[0].height);for(let de=0,oe=Xe.length;de<oe;de++)we=Xe[de],F?Se&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,we.width,we.height,Ae,Oe,we.data):t.texImage2D(i.TEXTURE_2D,de,Ie,we.width,we.height,0,Ae,Oe,we.data);M.generateMipmaps=!1}else F?(ve&&t.texStorage2D(i.TEXTURE_2D,Re,Ie,me.width,me.height),Se&&Ee(M,me,Ae,Oe)):t.texImage2D(i.TEXTURE_2D,0,Ie,me.width,me.height,0,Ae,Oe,me.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){F&&ve&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Re,Ie,Xe[0].width,Xe[0].height,me.depth);for(let de=0,oe=Xe.length;de<oe;de++)if(we=Xe[de],M.format!==An)if(Ae!==null)if(F){if(Se)if(M.layerUpdates.size>0){const Fe=ac(we.width,we.height,M.format,M.type);for(const qe of M.layerUpdates){const vt=we.data.subarray(qe*Fe/we.data.BYTES_PER_ELEMENT,(qe+1)*Fe/we.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,qe,we.width,we.height,1,Ae,vt)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,0,we.width,we.height,me.depth,Ae,we.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,de,Ie,we.width,we.height,me.depth,0,we.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else F?Se&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,0,we.width,we.height,me.depth,Ae,Oe,we.data):t.texImage3D(i.TEXTURE_2D_ARRAY,de,Ie,we.width,we.height,me.depth,0,Ae,Oe,we.data)}else{F&&ve&&t.texStorage2D(i.TEXTURE_2D,Re,Ie,Xe[0].width,Xe[0].height);for(let de=0,oe=Xe.length;de<oe;de++)we=Xe[de],M.format!==An?Ae!==null?F?Se&&t.compressedTexSubImage2D(i.TEXTURE_2D,de,0,0,we.width,we.height,Ae,we.data):t.compressedTexImage2D(i.TEXTURE_2D,de,Ie,we.width,we.height,0,we.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):F?Se&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,we.width,we.height,Ae,Oe,we.data):t.texImage2D(i.TEXTURE_2D,de,Ie,we.width,we.height,0,Ae,Oe,we.data)}else if(M.isDataArrayTexture)if(F){if(ve&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Re,Ie,me.width,me.height,me.depth),Se)if(M.layerUpdates.size>0){const de=ac(me.width,me.height,M.format,M.type);for(const oe of M.layerUpdates){const Fe=me.data.subarray(oe*de/me.data.BYTES_PER_ELEMENT,(oe+1)*de/me.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,oe,me.width,me.height,1,Ae,Oe,Fe)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,me.width,me.height,me.depth,Ae,Oe,me.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ie,me.width,me.height,me.depth,0,Ae,Oe,me.data);else if(M.isData3DTexture)F?(ve&&t.texStorage3D(i.TEXTURE_3D,Re,Ie,me.width,me.height,me.depth),Se&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,me.width,me.height,me.depth,Ae,Oe,me.data)):t.texImage3D(i.TEXTURE_3D,0,Ie,me.width,me.height,me.depth,0,Ae,Oe,me.data);else if(M.isFramebufferTexture){if(ve)if(F)t.texStorage2D(i.TEXTURE_2D,Re,Ie,me.width,me.height);else{let de=me.width,oe=me.height;for(let Fe=0;Fe<Re;Fe++)t.texImage2D(i.TEXTURE_2D,Fe,Ie,de,oe,0,Ae,Oe,null),de>>=1,oe>>=1}}else if(Xe.length>0){if(F&&ve){const de=Be(Xe[0]);t.texStorage2D(i.TEXTURE_2D,Re,Ie,de.width,de.height)}for(let de=0,oe=Xe.length;de<oe;de++)we=Xe[de],F?Se&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,Ae,Oe,we):t.texImage2D(i.TEXTURE_2D,de,Ie,Ae,Oe,we);M.generateMipmaps=!1}else if(F){if(ve){const de=Be(me);t.texStorage2D(i.TEXTURE_2D,Re,Ie,de.width,de.height)}Se&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ae,Oe,me)}else t.texImage2D(i.TEXTURE_2D,0,Ie,Ae,Oe,me);m(M)&&p($),Pe.__version=J.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function Q(R,M,V){if(M.image.length!==6)return;const $=pe(R,M),le=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+V);const J=n.get(le);if(le.version!==J.__version||$===!0){t.activeTexture(i.TEXTURE0+V);const Pe=at.getPrimaries(at.workingColorSpace),_e=M.colorSpace===ui?null:at.getPrimaries(M.colorSpace),Le=M.colorSpace===ui||Pe===_e?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le);const Ue=M.isCompressedTexture||M.image[0].isCompressedTexture,me=M.image[0]&&M.image[0].isDataTexture,Ae=[];for(let oe=0;oe<6;oe++)!Ue&&!me?Ae[oe]=v(M.image[oe],!0,r.maxCubemapSize):Ae[oe]=me?M.image[oe].image:M.image[oe],Ae[oe]=He(M,Ae[oe]);const Oe=Ae[0],Ie=s.convert(M.format,M.colorSpace),we=s.convert(M.type),Xe=S(M.internalFormat,Ie,we,M.colorSpace),F=M.isVideoTexture!==!0,ve=J.__version===void 0||$===!0,Se=le.dataReady;let Re=P(M,Oe);ce(i.TEXTURE_CUBE_MAP,M);let de;if(Ue){F&&ve&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Re,Xe,Oe.width,Oe.height);for(let oe=0;oe<6;oe++){de=Ae[oe].mipmaps;for(let Fe=0;Fe<de.length;Fe++){const qe=de[Fe];M.format!==An?Ie!==null?F?Se&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Fe,0,0,qe.width,qe.height,Ie,qe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Fe,Xe,qe.width,qe.height,0,qe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Fe,0,0,qe.width,qe.height,Ie,we,qe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Fe,Xe,qe.width,qe.height,0,Ie,we,qe.data)}}}else{if(de=M.mipmaps,F&&ve){de.length>0&&Re++;const oe=Be(Ae[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Re,Xe,oe.width,oe.height)}for(let oe=0;oe<6;oe++)if(me){F?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,Ae[oe].width,Ae[oe].height,Ie,we,Ae[oe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,Xe,Ae[oe].width,Ae[oe].height,0,Ie,we,Ae[oe].data);for(let Fe=0;Fe<de.length;Fe++){const vt=de[Fe].image[oe].image;F?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Fe+1,0,0,vt.width,vt.height,Ie,we,vt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Fe+1,Xe,vt.width,vt.height,0,Ie,we,vt.data)}}else{F?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,Ie,we,Ae[oe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,Xe,Ie,we,Ae[oe]);for(let Fe=0;Fe<de.length;Fe++){const qe=de[Fe];F?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Fe+1,0,0,Ie,we,qe.image[oe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Fe+1,Xe,Ie,we,qe.image[oe])}}}m(M)&&p(i.TEXTURE_CUBE_MAP),J.__version=le.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function K(R,M,V,$,le,J){const Pe=s.convert(V.format,V.colorSpace),_e=s.convert(V.type),Le=S(V.internalFormat,Pe,_e,V.colorSpace),Ue=n.get(M),me=n.get(V);if(me.__renderTarget=M,!Ue.__hasExternalTextures){const Ae=Math.max(1,M.width>>J),Oe=Math.max(1,M.height>>J);le===i.TEXTURE_3D||le===i.TEXTURE_2D_ARRAY?t.texImage3D(le,J,Le,Ae,Oe,M.depth,0,Pe,_e,null):t.texImage2D(le,J,Le,Ae,Oe,0,Pe,_e,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),ae(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,$,le,me.__webglTexture,0,ge(M)):(le===i.TEXTURE_2D||le>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,$,le,me.__webglTexture,J),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Me(R,M,V){if(i.bindRenderbuffer(i.RENDERBUFFER,R),M.depthBuffer){const $=M.depthTexture,le=$&&$.isDepthTexture?$.type:null,J=y(M.stencilBuffer,le),Pe=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=ge(M);ae(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_e,J,M.width,M.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,_e,J,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,J,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Pe,i.RENDERBUFFER,R)}else{const $=M.textures;for(let le=0;le<$.length;le++){const J=$[le],Pe=s.convert(J.format,J.colorSpace),_e=s.convert(J.type),Le=S(J.internalFormat,Pe,_e,J.colorSpace),Ue=ge(M);V&&ae(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ue,Le,M.width,M.height):ae(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ue,Le,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Le,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function he(R,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const $=n.get(M.depthTexture);$.__renderTarget=M,(!$.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),z(M.depthTexture,0);const le=$.__webglTexture,J=ge(M);if(M.depthTexture.format===ns)ae(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,le,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,le,0);else if(M.depthTexture.format===is)ae(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,le,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,le,0);else throw new Error("Unknown depthTexture format")}function ue(R){const M=n.get(R),V=R.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==R.depthTexture){const $=R.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),$){const le=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,$.removeEventListener("dispose",le)};$.addEventListener("dispose",le),M.__depthDisposeCallback=le}M.__boundDepthTexture=$}if(R.depthTexture&&!M.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");const $=R.texture.mipmaps;$&&$.length>0?he(M.__webglFramebuffer[0],R):he(M.__webglFramebuffer,R)}else if(V){M.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[$]),M.__webglDepthbuffer[$]===void 0)M.__webglDepthbuffer[$]=i.createRenderbuffer(),Me(M.__webglDepthbuffer[$],R,!1);else{const le=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=M.__webglDepthbuffer[$];i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,J)}}else{const $=R.texture.mipmaps;if($&&$.length>0?t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),Me(M.__webglDepthbuffer,R,!1);else{const le=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,J)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function je(R,M,V){const $=n.get(R);M!==void 0&&K($.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&ue(R)}function D(R){const M=R.texture,V=n.get(R),$=n.get(M);R.addEventListener("dispose",C);const le=R.textures,J=R.isWebGLCubeRenderTarget===!0,Pe=le.length>1;if(Pe||($.__webglTexture===void 0&&($.__webglTexture=i.createTexture()),$.__version=M.version,o.memory.textures++),J){V.__webglFramebuffer=[];for(let _e=0;_e<6;_e++)if(M.mipmaps&&M.mipmaps.length>0){V.__webglFramebuffer[_e]=[];for(let Le=0;Le<M.mipmaps.length;Le++)V.__webglFramebuffer[_e][Le]=i.createFramebuffer()}else V.__webglFramebuffer[_e]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){V.__webglFramebuffer=[];for(let _e=0;_e<M.mipmaps.length;_e++)V.__webglFramebuffer[_e]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(Pe)for(let _e=0,Le=le.length;_e<Le;_e++){const Ue=n.get(le[_e]);Ue.__webglTexture===void 0&&(Ue.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&ae(R)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let _e=0;_e<le.length;_e++){const Le=le[_e];V.__webglColorRenderbuffer[_e]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[_e]);const Ue=s.convert(Le.format,Le.colorSpace),me=s.convert(Le.type),Ae=S(Le.internalFormat,Ue,me,Le.colorSpace,R.isXRRenderTarget===!0),Oe=ge(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Oe,Ae,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.RENDERBUFFER,V.__webglColorRenderbuffer[_e])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),Me(V.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(J){t.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture),ce(i.TEXTURE_CUBE_MAP,M);for(let _e=0;_e<6;_e++)if(M.mipmaps&&M.mipmaps.length>0)for(let Le=0;Le<M.mipmaps.length;Le++)K(V.__webglFramebuffer[_e][Le],R,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Le);else K(V.__webglFramebuffer[_e],R,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0);m(M)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Pe){for(let _e=0,Le=le.length;_e<Le;_e++){const Ue=le[_e],me=n.get(Ue);let Ae=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Ae=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Ae,me.__webglTexture),ce(Ae,Ue),K(V.__webglFramebuffer,R,Ue,i.COLOR_ATTACHMENT0+_e,Ae,0),m(Ue)&&p(Ae)}t.unbindTexture()}else{let _e=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(_e=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(_e,$.__webglTexture),ce(_e,M),M.mipmaps&&M.mipmaps.length>0)for(let Le=0;Le<M.mipmaps.length;Le++)K(V.__webglFramebuffer[Le],R,M,i.COLOR_ATTACHMENT0,_e,Le);else K(V.__webglFramebuffer,R,M,i.COLOR_ATTACHMENT0,_e,0);m(M)&&p(_e),t.unbindTexture()}R.depthBuffer&&ue(R)}function re(R){const M=R.textures;for(let V=0,$=M.length;V<$;V++){const le=M[V];if(m(le)){const J=A(R),Pe=n.get(le).__webglTexture;t.bindTexture(J,Pe),p(J),t.unbindTexture()}}}const se=[],ie=[];function te(R){if(R.samples>0){if(ae(R)===!1){const M=R.textures,V=R.width,$=R.height;let le=i.COLOR_BUFFER_BIT;const J=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pe=n.get(R),_e=M.length>1;if(_e)for(let Ue=0;Ue<M.length;Ue++)t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ue,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ue,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer);const Le=R.texture.mipmaps;Le&&Le.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let Ue=0;Ue<M.length;Ue++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(le|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(le|=i.STENCIL_BUFFER_BIT)),_e){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Pe.__webglColorRenderbuffer[Ue]);const me=n.get(M[Ue]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,me,0)}i.blitFramebuffer(0,0,V,$,0,0,V,$,le,i.NEAREST),c===!0&&(se.length=0,ie.length=0,se.push(i.COLOR_ATTACHMENT0+Ue),R.depthBuffer&&R.resolveDepthBuffer===!1&&(se.push(J),ie.push(J),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ie)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,se))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),_e)for(let Ue=0;Ue<M.length;Ue++){t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ue,i.RENDERBUFFER,Pe.__webglColorRenderbuffer[Ue]);const me=n.get(M[Ue]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ue,i.TEXTURE_2D,me,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&c){const M=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function ge(R){return Math.min(r.maxSamples,R.samples)}function ae(R){const M=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function ye(R){const M=o.render.frame;f.get(R)!==M&&(f.set(R,M),R.update())}function He(R,M){const V=R.colorSpace,$=R.format,le=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||V!==Cr&&V!==ui&&(at.getTransfer(V)===pt?($!==An||le!==ti)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),M}function Be(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=I,this.resetTextureUnits=L,this.setTexture2D=z,this.setTexture2DArray=B,this.setTexture3D=W,this.setTextureCube=U,this.rebindTextures=je,this.setupRenderTarget=D,this.updateRenderTargetMipmap=re,this.updateMultisampleRenderTarget=te,this.setupDepthRenderbuffer=ue,this.setupFrameBufferTexture=K,this.useMultisampledRTT=ae}function Dg(i,e){function t(n,r=ui){let s;const o=at.getTransfer(r);if(n===ti)return i.UNSIGNED_BYTE;if(n===sl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ol)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Hc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Gc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===kc)return i.BYTE;if(n===Vc)return i.SHORT;if(n===es)return i.UNSIGNED_SHORT;if(n===rl)return i.INT;if(n===Vi)return i.UNSIGNED_INT;if(n===On)return i.FLOAT;if(n===ps)return i.HALF_FLOAT;if(n===Wc)return i.ALPHA;if(n===Xc)return i.RGB;if(n===An)return i.RGBA;if(n===ns)return i.DEPTH_COMPONENT;if(n===is)return i.DEPTH_STENCIL;if(n===al)return i.RED;if(n===ll)return i.RED_INTEGER;if(n===qc)return i.RG;if(n===cl)return i.RG_INTEGER;if(n===fl)return i.RGBA_INTEGER;if(n===js||n===Js||n===$s||n===Ks)if(o===pt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===js)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Js)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===$s)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ks)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===js)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Js)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===$s)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ks)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ga||n===va||n===_a||n===xa)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===ga)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===va)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===_a)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===xa)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ya||n===Ma||n===Sa)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===ya||n===Ma)return o===pt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Sa)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ba||n===Ea||n===wa||n===Ta||n===Aa||n===Ra||n===Ca||n===Pa||n===La||n===Da||n===Ua||n===Ia||n===Na||n===Fa)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===ba)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ea)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===wa)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ta)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Aa)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ra)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ca)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Pa)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===La)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Da)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ua)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ia)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Na)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Fa)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Oa||n===za||n===Ba)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Oa)return o===pt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===za)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ba)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ka||n===Va||n===Ha||n===Ga)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===ka)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Va)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ha)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ga)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ts?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const Ug=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ig=`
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

}`;class Ng{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new af(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Pt({vertexShader:Ug,fragmentShader:Ig,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Qt(new gi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Fg extends Ur{constructor(e,t){super();const n=this;let r=null,s=1,o=null,a="local-floor",c=1,l=null,f=null,u=null,h=null,d=null,g=null;const v=typeof XRWebGLBinding<"u",m=new Ng,p={},A=t.getContextAttributes();let S=null,y=null;const P=[],T=[],C=new be;let E=null;const x=new _n;x.viewport=new Ct;const _=new _n;_.viewport=new Ct;const b=[x,_],L=new id;let I=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let Q=P[q];return Q===void 0&&(Q=new Go,P[q]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(q){let Q=P[q];return Q===void 0&&(Q=new Go,P[q]=Q),Q.getGripSpace()},this.getHand=function(q){let Q=P[q];return Q===void 0&&(Q=new Go,P[q]=Q),Q.getHandSpace()};function z(q){const Q=T.indexOf(q.inputSource);if(Q===-1)return;const K=P[Q];K!==void 0&&(K.update(q.inputSource,q.frame,l||o),K.dispatchEvent({type:q.type,data:q.inputSource}))}function B(){r.removeEventListener("select",z),r.removeEventListener("selectstart",z),r.removeEventListener("selectend",z),r.removeEventListener("squeeze",z),r.removeEventListener("squeezestart",z),r.removeEventListener("squeezeend",z),r.removeEventListener("end",B),r.removeEventListener("inputsourceschange",W);for(let q=0;q<P.length;q++){const Q=T[q];Q!==null&&(T[q]=null,P[q].disconnect(Q))}I=null,N=null,m.reset();for(const q in p)delete p[q];e.setRenderTarget(S),d=null,h=null,u=null,r=null,y=null,Ee.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){s=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(q){if(r=q,r!==null){if(S=e.getRenderTarget(),r.addEventListener("select",z),r.addEventListener("selectstart",z),r.addEventListener("selectend",z),r.addEventListener("squeeze",z),r.addEventListener("squeezestart",z),r.addEventListener("squeezeend",z),r.addEventListener("end",B),r.addEventListener("inputsourceschange",W),A.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(C),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let K=null,Me=null,he=null;A.depth&&(he=A.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,K=A.stencil?is:ns,Me=A.stencil?ts:Vi);const ue={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:s};u=this.getBinding(),h=u.createProjectionLayer(ue),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),y=new Pn(h.textureWidth,h.textureHeight,{format:An,type:ti,depthTexture:new of(h.textureWidth,h.textureHeight,Me,void 0,void 0,void 0,void 0,void 0,void 0,K),stencilBuffer:A.stencil,colorSpace:e.outputColorSpace,samples:A.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{const K={antialias:A.antialias,alpha:!0,depth:A.depth,stencil:A.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,K),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Pn(d.framebufferWidth,d.framebufferHeight,{format:An,type:ti,colorSpace:e.outputColorSpace,stencilBuffer:A.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),Ee.setContext(r),Ee.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function W(q){for(let Q=0;Q<q.removed.length;Q++){const K=q.removed[Q],Me=T.indexOf(K);Me>=0&&(T[Me]=null,P[Me].disconnect(K))}for(let Q=0;Q<q.added.length;Q++){const K=q.added[Q];let Me=T.indexOf(K);if(Me===-1){for(let ue=0;ue<P.length;ue++)if(ue>=T.length){T.push(K),Me=ue;break}else if(T[ue]===null){T[ue]=K,Me=ue;break}if(Me===-1)break}const he=P[Me];he&&he.connect(K)}}const U=new O,G=new O;function X(q,Q,K){U.setFromMatrixPosition(Q.matrixWorld),G.setFromMatrixPosition(K.matrixWorld);const Me=U.distanceTo(G),he=Q.projectionMatrix.elements,ue=K.projectionMatrix.elements,je=he[14]/(he[10]-1),D=he[14]/(he[10]+1),re=(he[9]+1)/he[5],se=(he[9]-1)/he[5],ie=(he[8]-1)/he[0],te=(ue[8]+1)/ue[0],ge=je*ie,ae=je*te,ye=Me/(-ie+te),He=ye*-ie;if(Q.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(He),q.translateZ(ye),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),he[10]===-1)q.projectionMatrix.copy(Q.projectionMatrix),q.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{const Be=je+ye,R=D+ye,M=ge-He,V=ae+(Me-He),$=re*D/R*Be,le=se*D/R*Be;q.projectionMatrix.makePerspective(M,V,$,le,Be,R),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function ee(q,Q){Q===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(Q.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(r===null)return;let Q=q.near,K=q.far;m.texture!==null&&(m.depthNear>0&&(Q=m.depthNear),m.depthFar>0&&(K=m.depthFar)),L.near=_.near=x.near=Q,L.far=_.far=x.far=K,(I!==L.near||N!==L.far)&&(r.updateRenderState({depthNear:L.near,depthFar:L.far}),I=L.near,N=L.far),L.layers.mask=q.layers.mask|6,x.layers.mask=L.layers.mask&3,_.layers.mask=L.layers.mask&5;const Me=q.parent,he=L.cameras;ee(L,Me);for(let ue=0;ue<he.length;ue++)ee(he[ue],Me);he.length===2?X(L,x,_):L.projectionMatrix.copy(x.projectionMatrix),ce(q,L,Me)};function ce(q,Q,K){K===null?q.matrix.copy(Q.matrixWorld):(q.matrix.copy(K.matrixWorld),q.matrix.invert(),q.matrix.multiply(Q.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(Q.projectionMatrix),q.projectionMatrixInverse.copy(Q.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=rs*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(h===null&&d===null))return c},this.setFoveation=function(q){c=q,h!==null&&(h.fixedFoveation=q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(q){return p[q]};let pe=null;function fe(q,Q){if(f=Q.getViewerPose(l||o),g=Q,f!==null){const K=f.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let Me=!1;K.length!==L.cameras.length&&(L.cameras.length=0,Me=!0);for(let D=0;D<K.length;D++){const re=K[D];let se=null;if(d!==null)se=d.getViewport(re);else{const te=u.getViewSubImage(h,re);se=te.viewport,D===0&&(e.setRenderTargetTextures(y,te.colorTexture,te.depthStencilTexture),e.setRenderTarget(y))}let ie=b[D];ie===void 0&&(ie=new _n,ie.layers.enable(D),ie.viewport=new Ct,b[D]=ie),ie.matrix.fromArray(re.transform.matrix),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.projectionMatrix.fromArray(re.projectionMatrix),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert(),ie.viewport.set(se.x,se.y,se.width,se.height),D===0&&(L.matrix.copy(ie.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Me===!0&&L.cameras.push(ie)}const he=r.enabledFeatures;if(he&&he.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){u=n.getBinding();const D=u.getDepthInformation(K[0]);D&&D.isValid&&D.texture&&m.init(D,r.renderState)}if(he&&he.includes("camera-access")&&v){e.state.unbindTexture(),u=n.getBinding();for(let D=0;D<K.length;D++){const re=K[D].camera;if(re){let se=p[re];se||(se=new af,p[re]=se);const ie=u.getCameraImage(re);se.sourceTexture=ie}}}}for(let K=0;K<P.length;K++){const Me=T[K],he=P[K];Me!==null&&he!==void 0&&he.update(Me,Q,l||o)}pe&&pe(q,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),g=null}const Ee=new xf;Ee.setAnimationLoop(fe),this.setAnimationLoop=function(q){pe=q},this.dispose=function(){}}}const Ci=new ni,Og=new St;function zg(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,ef(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,A,S,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),u(m,p)):p.isMeshPhongMaterial?(s(m,p),f(m,p)):p.isMeshStandardMaterial?(s(m,p),h(m,p),p.isMeshPhysicalMaterial&&d(m,p,y)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),v(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,A,S):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===sn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===sn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const A=e.get(p),S=A.envMap,y=A.envMapRotation;S&&(m.envMap.value=S,Ci.copy(y),Ci.x*=-1,Ci.y*=-1,Ci.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Ci.y*=-1,Ci.z*=-1),m.envMapRotation.value.setFromMatrix4(Og.makeRotationFromEuler(Ci)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,A,S){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*A,m.scale.value=S*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function f(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function h(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,A){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===sn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=A.texture,m.transmissionSamplerSize.value.set(A.width,A.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const A=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(A.matrixWorld),m.nearDistance.value=A.shadow.camera.near,m.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function Bg(i,e,t,n){let r={},s={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(A,S){const y=S.program;n.uniformBlockBinding(A,y)}function l(A,S){let y=r[A.id];y===void 0&&(g(A),y=f(A),r[A.id]=y,A.addEventListener("dispose",m));const P=S.program;n.updateUBOMapping(A,P);const T=e.render.frame;s[A.id]!==T&&(h(A),s[A.id]=T)}function f(A){const S=u();A.__bindingPointIndex=S;const y=i.createBuffer(),P=A.__size,T=A.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,P,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,y),y}function u(){for(let A=0;A<a;A++)if(o.indexOf(A)===-1)return o.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(A){const S=r[A.id],y=A.uniforms,P=A.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let T=0,C=y.length;T<C;T++){const E=Array.isArray(y[T])?y[T]:[y[T]];for(let x=0,_=E.length;x<_;x++){const b=E[x];if(d(b,T,x,P)===!0){const L=b.__offset,I=Array.isArray(b.value)?b.value:[b.value];let N=0;for(let z=0;z<I.length;z++){const B=I[z],W=v(B);typeof B=="number"||typeof B=="boolean"?(b.__data[0]=B,i.bufferSubData(i.UNIFORM_BUFFER,L+N,b.__data)):B.isMatrix3?(b.__data[0]=B.elements[0],b.__data[1]=B.elements[1],b.__data[2]=B.elements[2],b.__data[3]=0,b.__data[4]=B.elements[3],b.__data[5]=B.elements[4],b.__data[6]=B.elements[5],b.__data[7]=0,b.__data[8]=B.elements[6],b.__data[9]=B.elements[7],b.__data[10]=B.elements[8],b.__data[11]=0):(B.toArray(b.__data,N),N+=W.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,L,b.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(A,S,y,P){const T=A.value,C=S+"_"+y;if(P[C]===void 0)return typeof T=="number"||typeof T=="boolean"?P[C]=T:P[C]=T.clone(),!0;{const E=P[C];if(typeof T=="number"||typeof T=="boolean"){if(E!==T)return P[C]=T,!0}else if(E.equals(T)===!1)return E.copy(T),!0}return!1}function g(A){const S=A.uniforms;let y=0;const P=16;for(let C=0,E=S.length;C<E;C++){const x=Array.isArray(S[C])?S[C]:[S[C]];for(let _=0,b=x.length;_<b;_++){const L=x[_],I=Array.isArray(L.value)?L.value:[L.value];for(let N=0,z=I.length;N<z;N++){const B=I[N],W=v(B),U=y%P,G=U%W.boundary,X=U+G;y+=G,X!==0&&P-X<W.storage&&(y+=P-X),L.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=y,y+=W.storage}}}const T=y%P;return T>0&&(y+=P-T),A.__size=y,A.__cache={},this}function v(A){const S={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(S.boundary=4,S.storage=4):A.isVector2?(S.boundary=8,S.storage=8):A.isVector3||A.isColor?(S.boundary=16,S.storage=12):A.isVector4?(S.boundary=16,S.storage=16):A.isMatrix3?(S.boundary=48,S.storage=48):A.isMatrix4?(S.boundary=64,S.storage=64):A.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",A),S}function m(A){const S=A.target;S.removeEventListener("dispose",m);const y=o.indexOf(S.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(r[S.id]),delete r[S.id],delete s[S.id]}function p(){for(const A in r)i.deleteBuffer(r[A]);o=[],r={},s={}}return{bind:c,update:l,dispose:p}}class kg{constructor(e={}){const{canvas:t=Wu(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const A=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=mi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const y=this;let P=!1;this._outputColorSpace=vn;let T=0,C=0,E=null,x=-1,_=null;const b=new Ct,L=new Ct;let I=null;const N=new lt(0);let z=0,B=t.width,W=t.height,U=1,G=null,X=null;const ee=new Ct(0,0,B,W),ce=new Ct(0,0,B,W);let pe=!1;const fe=new rf;let Ee=!1,q=!1;const Q=new St,K=new O,Me=new Ct,he={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ue=!1;function je(){return E===null?U:1}let D=n;function re(w,k){return t.getContext(w,k)}try{const w={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:f,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${il}`),t.addEventListener("webglcontextlost",Se,!1),t.addEventListener("webglcontextrestored",Re,!1),t.addEventListener("webglcontextcreationerror",de,!1),D===null){const k="webgl2";if(D=re(k,w),D===null)throw re(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let se,ie,te,ge,ae,ye,He,Be,R,M,V,$,le,J,Pe,_e,Le,Ue,me,Ae,Oe,Ie,we,Xe;function F(){se=new Jm(D),se.init(),Ie=new Dg(D,se),ie=new Gm(D,se,e,Ie),te=new Pg(D,se),ie.reversedDepthBuffer&&h&&te.buffers.depth.setReversed(!0),ge=new Qm(D),ae=new vg,ye=new Lg(D,se,te,ae,ie,Ie,ge),He=new Xm(y),Be=new jm(y),R=new sd(D),we=new Vm(D,R),M=new $m(D,R,ge,we),V=new t0(D,M,R,ge),me=new e0(D,ie,ye),_e=new Wm(ae),$=new gg(y,He,Be,se,ie,we,_e),le=new zg(y,ae),J=new xg,Pe=new wg(se),Ue=new km(y,He,Be,te,V,d,c),Le=new Rg(y,V,ie),Xe=new Bg(D,ge,ie,te),Ae=new Hm(D,se,ge),Oe=new Km(D,se,ge),ge.programs=$.programs,y.capabilities=ie,y.extensions=se,y.properties=ae,y.renderLists=J,y.shadowMap=Le,y.state=te,y.info=ge}F();const ve=new Fg(y,D);this.xr=ve,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const w=se.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=se.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(w){w!==void 0&&(U=w,this.setSize(B,W,!1))},this.getSize=function(w){return w.set(B,W)},this.setSize=function(w,k,Y=!0){if(ve.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=w,W=k,t.width=Math.floor(w*U),t.height=Math.floor(k*U),Y===!0&&(t.style.width=w+"px",t.style.height=k+"px"),this.setViewport(0,0,w,k)},this.getDrawingBufferSize=function(w){return w.set(B*U,W*U).floor()},this.setDrawingBufferSize=function(w,k,Y){B=w,W=k,U=Y,t.width=Math.floor(w*Y),t.height=Math.floor(k*Y),this.setViewport(0,0,w,k)},this.getCurrentViewport=function(w){return w.copy(b)},this.getViewport=function(w){return w.copy(ee)},this.setViewport=function(w,k,Y,j){w.isVector4?ee.set(w.x,w.y,w.z,w.w):ee.set(w,k,Y,j),te.viewport(b.copy(ee).multiplyScalar(U).round())},this.getScissor=function(w){return w.copy(ce)},this.setScissor=function(w,k,Y,j){w.isVector4?ce.set(w.x,w.y,w.z,w.w):ce.set(w,k,Y,j),te.scissor(L.copy(ce).multiplyScalar(U).round())},this.getScissorTest=function(){return pe},this.setScissorTest=function(w){te.setScissorTest(pe=w)},this.setOpaqueSort=function(w){G=w},this.setTransparentSort=function(w){X=w},this.getClearColor=function(w){return w.copy(Ue.getClearColor())},this.setClearColor=function(){Ue.setClearColor(...arguments)},this.getClearAlpha=function(){return Ue.getClearAlpha()},this.setClearAlpha=function(){Ue.setClearAlpha(...arguments)},this.clear=function(w=!0,k=!0,Y=!0){let j=0;if(w){let H=!1;if(E!==null){const xe=E.texture.format;H=xe===fl||xe===cl||xe===ll}if(H){const xe=E.texture.type,Ce=xe===ti||xe===Vi||xe===es||xe===ts||xe===sl||xe===ol,Ne=Ue.getClearColor(),De=Ue.getClearAlpha(),Ge=Ne.r,We=Ne.g,ke=Ne.b;Ce?(g[0]=Ge,g[1]=We,g[2]=ke,g[3]=De,D.clearBufferuiv(D.COLOR,0,g)):(v[0]=Ge,v[1]=We,v[2]=ke,v[3]=De,D.clearBufferiv(D.COLOR,0,v))}else j|=D.COLOR_BUFFER_BIT}k&&(j|=D.DEPTH_BUFFER_BIT),Y&&(j|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Se,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",de,!1),Ue.dispose(),J.dispose(),Pe.dispose(),ae.dispose(),He.dispose(),Be.dispose(),V.dispose(),we.dispose(),Xe.dispose(),$.dispose(),ve.dispose(),ve.removeEventListener("sessionstart",Dn),ve.removeEventListener("sessionend",Ml),Si.stop()};function Se(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function Re(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;const w=ge.autoReset,k=Le.enabled,Y=Le.autoUpdate,j=Le.needsUpdate,H=Le.type;F(),ge.autoReset=w,Le.enabled=k,Le.autoUpdate=Y,Le.needsUpdate=j,Le.type=H}function de(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function oe(w){const k=w.target;k.removeEventListener("dispose",oe),Fe(k)}function Fe(w){qe(w),ae.remove(w)}function qe(w){const k=ae.get(w).programs;k!==void 0&&(k.forEach(function(Y){$.releaseProgram(Y)}),w.isShaderMaterial&&$.releaseShaderCache(w))}this.renderBufferDirect=function(w,k,Y,j,H,xe){k===null&&(k=he);const Ce=H.isMesh&&H.matrixWorld.determinant()<0,Ne=Ff(w,k,Y,j,H);te.setMaterial(j,Ce);let De=Y.index,Ge=1;if(j.wireframe===!0){if(De=M.getWireframeAttribute(Y),De===void 0)return;Ge=2}const We=Y.drawRange,ke=Y.attributes.position;let it=We.start*Ge,dt=(We.start+We.count)*Ge;xe!==null&&(it=Math.max(it,xe.start*Ge),dt=Math.min(dt,(xe.start+xe.count)*Ge)),De!==null?(it=Math.max(it,0),dt=Math.min(dt,De.count)):ke!=null&&(it=Math.max(it,0),dt=Math.min(dt,ke.count));const Rt=dt-it;if(Rt<0||Rt===1/0)return;we.setup(H,j,Ne,Y,De);let yt,gt=Ae;if(De!==null&&(yt=R.get(De),gt=Oe,gt.setIndex(yt)),H.isMesh)j.wireframe===!0?(te.setLineWidth(j.wireframeLinewidth*je()),gt.setMode(D.LINES)):gt.setMode(D.TRIANGLES);else if(H.isLine){let Ve=j.linewidth;Ve===void 0&&(Ve=1),te.setLineWidth(Ve*je()),H.isLineSegments?gt.setMode(D.LINES):H.isLineLoop?gt.setMode(D.LINE_LOOP):gt.setMode(D.LINE_STRIP)}else H.isPoints?gt.setMode(D.POINTS):H.isSprite&&gt.setMode(D.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)ss("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),gt.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(se.get("WEBGL_multi_draw"))gt.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{const Ve=H._multiDrawStarts,bt=H._multiDrawCounts,ot=H._multiDrawCount,on=De?R.get(De).bytesPerElement:1,Ki=ae.get(j).currentProgram.getUniforms();for(let an=0;an<ot;an++)Ki.setValue(D,"_gl_DrawID",an),gt.render(Ve[an]/on,bt[an])}else if(H.isInstancedMesh)gt.renderInstances(it,Rt,H.count);else if(Y.isInstancedBufferGeometry){const Ve=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,bt=Math.min(Y.instanceCount,Ve);gt.renderInstances(it,Rt,bt)}else gt.render(it,Rt)};function vt(w,k,Y){w.transparent===!0&&w.side===rn&&w.forceSinglePass===!1?(w.side=sn,w.needsUpdate=!0,ys(w,k,Y),w.side=vi,w.needsUpdate=!0,ys(w,k,Y),w.side=rn):ys(w,k,Y)}this.compile=function(w,k,Y=null){Y===null&&(Y=w),p=Pe.get(Y),p.init(k),S.push(p),Y.traverseVisible(function(H){H.isLight&&H.layers.test(k.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),w!==Y&&w.traverseVisible(function(H){H.isLight&&H.layers.test(k.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),p.setupLights();const j=new Set;return w.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;const xe=H.material;if(xe)if(Array.isArray(xe))for(let Ce=0;Ce<xe.length;Ce++){const Ne=xe[Ce];vt(Ne,Y,H),j.add(Ne)}else vt(xe,Y,H),j.add(xe)}),p=S.pop(),j},this.compileAsync=function(w,k,Y=null){const j=this.compile(w,k,Y);return new Promise(H=>{function xe(){if(j.forEach(function(Ce){ae.get(Ce).currentProgram.isReady()&&j.delete(Ce)}),j.size===0){H(w);return}setTimeout(xe,10)}se.get("KHR_parallel_shader_compile")!==null?xe():setTimeout(xe,10)})};let ct=null;function Hn(w){ct&&ct(w)}function Dn(){Si.stop()}function Ml(){Si.start()}const Si=new xf;Si.setAnimationLoop(Hn),typeof self<"u"&&Si.setContext(self),this.setAnimationLoop=function(w){ct=w,ve.setAnimationLoop(w),w===null?Si.stop():Si.start()},ve.addEventListener("sessionstart",Dn),ve.addEventListener("sessionend",Ml),this.render=function(w,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),ve.enabled===!0&&ve.isPresenting===!0&&(ve.cameraAutoUpdate===!0&&ve.updateCamera(k),k=ve.getCamera()),w.isScene===!0&&w.onBeforeRender(y,w,k,E),p=Pe.get(w,S.length),p.init(k),S.push(p),Q.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),fe.setFromProjectionMatrix(Q,zn,k.reversedDepth),q=this.localClippingEnabled,Ee=_e.init(this.clippingPlanes,q),m=J.get(w,A.length),m.init(),A.push(m),ve.enabled===!0&&ve.isPresenting===!0){const xe=y.xr.getDepthSensingMesh();xe!==null&&yo(xe,k,-1/0,y.sortObjects)}yo(w,k,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(G,X),ue=ve.enabled===!1||ve.isPresenting===!1||ve.hasDepthSensing()===!1,ue&&Ue.addToRenderList(m,w),this.info.render.frame++,Ee===!0&&_e.beginShadows();const Y=p.state.shadowsArray;Le.render(Y,w,k),Ee===!0&&_e.endShadows(),this.info.autoReset===!0&&this.info.reset();const j=m.opaque,H=m.transmissive;if(p.setupLights(),k.isArrayCamera){const xe=k.cameras;if(H.length>0)for(let Ce=0,Ne=xe.length;Ce<Ne;Ce++){const De=xe[Ce];bl(j,H,w,De)}ue&&Ue.render(w);for(let Ce=0,Ne=xe.length;Ce<Ne;Ce++){const De=xe[Ce];Sl(m,w,De,De.viewport)}}else H.length>0&&bl(j,H,w,k),ue&&Ue.render(w),Sl(m,w,k);E!==null&&C===0&&(ye.updateMultisampleRenderTarget(E),ye.updateRenderTargetMipmap(E)),w.isScene===!0&&w.onAfterRender(y,w,k),we.resetDefaultState(),x=-1,_=null,S.pop(),S.length>0?(p=S[S.length-1],Ee===!0&&_e.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,A.pop(),A.length>0?m=A[A.length-1]:m=null};function yo(w,k,Y,j){if(w.visible===!1)return;if(w.layers.test(k.layers)){if(w.isGroup)Y=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(k);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||fe.intersectsSprite(w)){j&&Me.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Q);const Ce=V.update(w),Ne=w.material;Ne.visible&&m.push(w,Ce,Ne,Y,Me.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||fe.intersectsObject(w))){const Ce=V.update(w),Ne=w.material;if(j&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Me.copy(w.boundingSphere.center)):(Ce.boundingSphere===null&&Ce.computeBoundingSphere(),Me.copy(Ce.boundingSphere.center)),Me.applyMatrix4(w.matrixWorld).applyMatrix4(Q)),Array.isArray(Ne)){const De=Ce.groups;for(let Ge=0,We=De.length;Ge<We;Ge++){const ke=De[Ge],it=Ne[ke.materialIndex];it&&it.visible&&m.push(w,Ce,it,Y,Me.z,ke)}}else Ne.visible&&m.push(w,Ce,Ne,Y,Me.z,null)}}const xe=w.children;for(let Ce=0,Ne=xe.length;Ce<Ne;Ce++)yo(xe[Ce],k,Y,j)}function Sl(w,k,Y,j){const H=w.opaque,xe=w.transmissive,Ce=w.transparent;p.setupLightsView(Y),Ee===!0&&_e.setGlobalState(y.clippingPlanes,Y),j&&te.viewport(b.copy(j)),H.length>0&&xs(H,k,Y),xe.length>0&&xs(xe,k,Y),Ce.length>0&&xs(Ce,k,Y),te.buffers.depth.setTest(!0),te.buffers.depth.setMask(!0),te.buffers.color.setMask(!0),te.setPolygonOffset(!1)}function bl(w,k,Y,j){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[j.id]===void 0&&(p.state.transmissionRenderTarget[j.id]=new Pn(1,1,{generateMipmaps:!0,type:se.has("EXT_color_buffer_half_float")||se.has("EXT_color_buffer_float")?ps:ti,minFilter:hi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:at.workingColorSpace}));const xe=p.state.transmissionRenderTarget[j.id],Ce=j.viewport||b;xe.setSize(Ce.z*y.transmissionResolutionScale,Ce.w*y.transmissionResolutionScale);const Ne=y.getRenderTarget(),De=y.getActiveCubeFace(),Ge=y.getActiveMipmapLevel();y.setRenderTarget(xe),y.getClearColor(N),z=y.getClearAlpha(),z<1&&y.setClearColor(16777215,.5),y.clear(),ue&&Ue.render(Y);const We=y.toneMapping;y.toneMapping=mi;const ke=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),p.setupLightsView(j),Ee===!0&&_e.setGlobalState(y.clippingPlanes,j),xs(w,Y,j),ye.updateMultisampleRenderTarget(xe),ye.updateRenderTargetMipmap(xe),se.has("WEBGL_multisampled_render_to_texture")===!1){let it=!1;for(let dt=0,Rt=k.length;dt<Rt;dt++){const yt=k[dt],gt=yt.object,Ve=yt.geometry,bt=yt.material,ot=yt.group;if(bt.side===rn&&gt.layers.test(j.layers)){const on=bt.side;bt.side=sn,bt.needsUpdate=!0,El(gt,Y,j,Ve,bt,ot),bt.side=on,bt.needsUpdate=!0,it=!0}}it===!0&&(ye.updateMultisampleRenderTarget(xe),ye.updateRenderTargetMipmap(xe))}y.setRenderTarget(Ne,De,Ge),y.setClearColor(N,z),ke!==void 0&&(j.viewport=ke),y.toneMapping=We}function xs(w,k,Y){const j=k.isScene===!0?k.overrideMaterial:null;for(let H=0,xe=w.length;H<xe;H++){const Ce=w[H],Ne=Ce.object,De=Ce.geometry,Ge=Ce.group;let We=Ce.material;We.allowOverride===!0&&j!==null&&(We=j),Ne.layers.test(Y.layers)&&El(Ne,k,Y,De,We,Ge)}}function El(w,k,Y,j,H,xe){w.onBeforeRender(y,k,Y,j,H,xe),w.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),H.onBeforeRender(y,k,Y,j,w,xe),H.transparent===!0&&H.side===rn&&H.forceSinglePass===!1?(H.side=sn,H.needsUpdate=!0,y.renderBufferDirect(Y,k,j,H,w,xe),H.side=vi,H.needsUpdate=!0,y.renderBufferDirect(Y,k,j,H,w,xe),H.side=rn):y.renderBufferDirect(Y,k,j,H,w,xe),w.onAfterRender(y,k,Y,j,H,xe)}function ys(w,k,Y){k.isScene!==!0&&(k=he);const j=ae.get(w),H=p.state.lights,xe=p.state.shadowsArray,Ce=H.state.version,Ne=$.getParameters(w,H.state,xe,k,Y),De=$.getProgramCacheKey(Ne);let Ge=j.programs;j.environment=w.isMeshStandardMaterial?k.environment:null,j.fog=k.fog,j.envMap=(w.isMeshStandardMaterial?Be:He).get(w.envMap||j.environment),j.envMapRotation=j.environment!==null&&w.envMap===null?k.environmentRotation:w.envMapRotation,Ge===void 0&&(w.addEventListener("dispose",oe),Ge=new Map,j.programs=Ge);let We=Ge.get(De);if(We!==void 0){if(j.currentProgram===We&&j.lightsStateVersion===Ce)return Tl(w,Ne),We}else Ne.uniforms=$.getUniforms(w),w.onBeforeCompile(Ne,y),We=$.acquireProgram(Ne,De),Ge.set(De,We),j.uniforms=Ne.uniforms;const ke=j.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(ke.clippingPlanes=_e.uniform),Tl(w,Ne),j.needsLights=zf(w),j.lightsStateVersion=Ce,j.needsLights&&(ke.ambientLightColor.value=H.state.ambient,ke.lightProbe.value=H.state.probe,ke.directionalLights.value=H.state.directional,ke.directionalLightShadows.value=H.state.directionalShadow,ke.spotLights.value=H.state.spot,ke.spotLightShadows.value=H.state.spotShadow,ke.rectAreaLights.value=H.state.rectArea,ke.ltc_1.value=H.state.rectAreaLTC1,ke.ltc_2.value=H.state.rectAreaLTC2,ke.pointLights.value=H.state.point,ke.pointLightShadows.value=H.state.pointShadow,ke.hemisphereLights.value=H.state.hemi,ke.directionalShadowMap.value=H.state.directionalShadowMap,ke.directionalShadowMatrix.value=H.state.directionalShadowMatrix,ke.spotShadowMap.value=H.state.spotShadowMap,ke.spotLightMatrix.value=H.state.spotLightMatrix,ke.spotLightMap.value=H.state.spotLightMap,ke.pointShadowMap.value=H.state.pointShadowMap,ke.pointShadowMatrix.value=H.state.pointShadowMatrix),j.currentProgram=We,j.uniformsList=null,We}function wl(w){if(w.uniformsList===null){const k=w.currentProgram.getUniforms();w.uniformsList=Qs.seqWithValue(k.seq,w.uniforms)}return w.uniformsList}function Tl(w,k){const Y=ae.get(w);Y.outputColorSpace=k.outputColorSpace,Y.batching=k.batching,Y.batchingColor=k.batchingColor,Y.instancing=k.instancing,Y.instancingColor=k.instancingColor,Y.instancingMorph=k.instancingMorph,Y.skinning=k.skinning,Y.morphTargets=k.morphTargets,Y.morphNormals=k.morphNormals,Y.morphColors=k.morphColors,Y.morphTargetsCount=k.morphTargetsCount,Y.numClippingPlanes=k.numClippingPlanes,Y.numIntersection=k.numClipIntersection,Y.vertexAlphas=k.vertexAlphas,Y.vertexTangents=k.vertexTangents,Y.toneMapping=k.toneMapping}function Ff(w,k,Y,j,H){k.isScene!==!0&&(k=he),ye.resetTextureUnits();const xe=k.fog,Ce=j.isMeshStandardMaterial?k.environment:null,Ne=E===null?y.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:Cr,De=(j.isMeshStandardMaterial?Be:He).get(j.envMap||Ce),Ge=j.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,We=!!Y.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),ke=!!Y.morphAttributes.position,it=!!Y.morphAttributes.normal,dt=!!Y.morphAttributes.color;let Rt=mi;j.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(Rt=y.toneMapping);const yt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,gt=yt!==void 0?yt.length:0,Ve=ae.get(j),bt=p.state.lights;if(Ee===!0&&(q===!0||w!==_)){const jt=w===_&&j.id===x;_e.setState(j,w,jt)}let ot=!1;j.version===Ve.__version?(Ve.needsLights&&Ve.lightsStateVersion!==bt.state.version||Ve.outputColorSpace!==Ne||H.isBatchedMesh&&Ve.batching===!1||!H.isBatchedMesh&&Ve.batching===!0||H.isBatchedMesh&&Ve.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&Ve.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&Ve.instancing===!1||!H.isInstancedMesh&&Ve.instancing===!0||H.isSkinnedMesh&&Ve.skinning===!1||!H.isSkinnedMesh&&Ve.skinning===!0||H.isInstancedMesh&&Ve.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Ve.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Ve.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Ve.instancingMorph===!1&&H.morphTexture!==null||Ve.envMap!==De||j.fog===!0&&Ve.fog!==xe||Ve.numClippingPlanes!==void 0&&(Ve.numClippingPlanes!==_e.numPlanes||Ve.numIntersection!==_e.numIntersection)||Ve.vertexAlphas!==Ge||Ve.vertexTangents!==We||Ve.morphTargets!==ke||Ve.morphNormals!==it||Ve.morphColors!==dt||Ve.toneMapping!==Rt||Ve.morphTargetsCount!==gt)&&(ot=!0):(ot=!0,Ve.__version=j.version);let on=Ve.currentProgram;ot===!0&&(on=ys(j,k,H));let Ki=!1,an=!1,Fr=!1;const Et=on.getUniforms(),dn=Ve.uniforms;if(te.useProgram(on.program)&&(Ki=!0,an=!0,Fr=!0),j.id!==x&&(x=j.id,an=!0),Ki||_!==w){te.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Et.setValue(D,"projectionMatrix",w.projectionMatrix),Et.setValue(D,"viewMatrix",w.matrixWorldInverse);const tn=Et.map.cameraPosition;tn!==void 0&&tn.setValue(D,K.setFromMatrixPosition(w.matrixWorld)),ie.logarithmicDepthBuffer&&Et.setValue(D,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Et.setValue(D,"isOrthographic",w.isOrthographicCamera===!0),_!==w&&(_=w,an=!0,Fr=!0)}if(H.isSkinnedMesh){Et.setOptional(D,H,"bindMatrix"),Et.setOptional(D,H,"bindMatrixInverse");const jt=H.skeleton;jt&&(jt.boneTexture===null&&jt.computeBoneTexture(),Et.setValue(D,"boneTexture",jt.boneTexture,ye))}H.isBatchedMesh&&(Et.setOptional(D,H,"batchingTexture"),Et.setValue(D,"batchingTexture",H._matricesTexture,ye),Et.setOptional(D,H,"batchingIdTexture"),Et.setValue(D,"batchingIdTexture",H._indirectTexture,ye),Et.setOptional(D,H,"batchingColorTexture"),H._colorsTexture!==null&&Et.setValue(D,"batchingColorTexture",H._colorsTexture,ye));const pn=Y.morphAttributes;if((pn.position!==void 0||pn.normal!==void 0||pn.color!==void 0)&&me.update(H,Y,on),(an||Ve.receiveShadow!==H.receiveShadow)&&(Ve.receiveShadow=H.receiveShadow,Et.setValue(D,"receiveShadow",H.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(dn.envMap.value=De,dn.flipEnvMap.value=De.isCubeTexture&&De.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&k.environment!==null&&(dn.envMapIntensity.value=k.environmentIntensity),an&&(Et.setValue(D,"toneMappingExposure",y.toneMappingExposure),Ve.needsLights&&Of(dn,Fr),xe&&j.fog===!0&&le.refreshFogUniforms(dn,xe),le.refreshMaterialUniforms(dn,j,U,W,p.state.transmissionRenderTarget[w.id]),Qs.upload(D,wl(Ve),dn,ye)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Qs.upload(D,wl(Ve),dn,ye),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Et.setValue(D,"center",H.center),Et.setValue(D,"modelViewMatrix",H.modelViewMatrix),Et.setValue(D,"normalMatrix",H.normalMatrix),Et.setValue(D,"modelMatrix",H.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){const jt=j.uniformsGroups;for(let tn=0,Mo=jt.length;tn<Mo;tn++){const bi=jt[tn];Xe.update(bi,on),Xe.bind(bi,on)}}return on}function Of(w,k){w.ambientLightColor.needsUpdate=k,w.lightProbe.needsUpdate=k,w.directionalLights.needsUpdate=k,w.directionalLightShadows.needsUpdate=k,w.pointLights.needsUpdate=k,w.pointLightShadows.needsUpdate=k,w.spotLights.needsUpdate=k,w.spotLightShadows.needsUpdate=k,w.rectAreaLights.needsUpdate=k,w.hemisphereLights.needsUpdate=k}function zf(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(w,k,Y){const j=ae.get(w);j.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),ae.get(w.texture).__webglTexture=k,ae.get(w.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:Y,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,k){const Y=ae.get(w);Y.__webglFramebuffer=k,Y.__useDefaultFramebuffer=k===void 0};const Bf=D.createFramebuffer();this.setRenderTarget=function(w,k=0,Y=0){E=w,T=k,C=Y;let j=!0,H=null,xe=!1,Ce=!1;if(w){const De=ae.get(w);if(De.__useDefaultFramebuffer!==void 0)te.bindFramebuffer(D.FRAMEBUFFER,null),j=!1;else if(De.__webglFramebuffer===void 0)ye.setupRenderTarget(w);else if(De.__hasExternalTextures)ye.rebindTextures(w,ae.get(w.texture).__webglTexture,ae.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const ke=w.depthTexture;if(De.__boundDepthTexture!==ke){if(ke!==null&&ae.has(ke)&&(w.width!==ke.image.width||w.height!==ke.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ye.setupDepthRenderbuffer(w)}}const Ge=w.texture;(Ge.isData3DTexture||Ge.isDataArrayTexture||Ge.isCompressedArrayTexture)&&(Ce=!0);const We=ae.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(We[k])?H=We[k][Y]:H=We[k],xe=!0):w.samples>0&&ye.useMultisampledRTT(w)===!1?H=ae.get(w).__webglMultisampledFramebuffer:Array.isArray(We)?H=We[Y]:H=We,b.copy(w.viewport),L.copy(w.scissor),I=w.scissorTest}else b.copy(ee).multiplyScalar(U).floor(),L.copy(ce).multiplyScalar(U).floor(),I=pe;if(Y!==0&&(H=Bf),te.bindFramebuffer(D.FRAMEBUFFER,H)&&j&&te.drawBuffers(w,H),te.viewport(b),te.scissor(L),te.setScissorTest(I),xe){const De=ae.get(w.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+k,De.__webglTexture,Y)}else if(Ce){const De=k;for(let Ge=0;Ge<w.textures.length;Ge++){const We=ae.get(w.textures[Ge]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Ge,We.__webglTexture,Y,De)}}else if(w!==null&&Y!==0){const De=ae.get(w.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,De.__webglTexture,Y)}x=-1},this.readRenderTargetPixels=function(w,k,Y,j,H,xe,Ce,Ne=0){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=ae.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ce!==void 0&&(De=De[Ce]),De){te.bindFramebuffer(D.FRAMEBUFFER,De);try{const Ge=w.textures[Ne],We=Ge.format,ke=Ge.type;if(!ie.textureFormatReadable(We)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ie.textureTypeReadable(ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=w.width-j&&Y>=0&&Y<=w.height-H&&(w.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Ne),D.readPixels(k,Y,j,H,Ie.convert(We),Ie.convert(ke),xe))}finally{const Ge=E!==null?ae.get(E).__webglFramebuffer:null;te.bindFramebuffer(D.FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(w,k,Y,j,H,xe,Ce,Ne=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=ae.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ce!==void 0&&(De=De[Ce]),De)if(k>=0&&k<=w.width-j&&Y>=0&&Y<=w.height-H){te.bindFramebuffer(D.FRAMEBUFFER,De);const Ge=w.textures[Ne],We=Ge.format,ke=Ge.type;if(!ie.textureFormatReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ie.textureTypeReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const it=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,it),D.bufferData(D.PIXEL_PACK_BUFFER,xe.byteLength,D.STREAM_READ),w.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Ne),D.readPixels(k,Y,j,H,Ie.convert(We),Ie.convert(ke),0);const dt=E!==null?ae.get(E).__webglFramebuffer:null;te.bindFramebuffer(D.FRAMEBUFFER,dt);const Rt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Xu(D,Rt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,it),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,xe),D.deleteBuffer(it),D.deleteSync(Rt),xe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,k=null,Y=0){const j=Math.pow(2,-Y),H=Math.floor(w.image.width*j),xe=Math.floor(w.image.height*j),Ce=k!==null?k.x:0,Ne=k!==null?k.y:0;ye.setTexture2D(w,0),D.copyTexSubImage2D(D.TEXTURE_2D,Y,0,0,Ce,Ne,H,xe),te.unbindTexture()};const kf=D.createFramebuffer(),Vf=D.createFramebuffer();this.copyTextureToTexture=function(w,k,Y=null,j=null,H=0,xe=null){xe===null&&(H!==0?(ss("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),xe=H,H=0):xe=0);let Ce,Ne,De,Ge,We,ke,it,dt,Rt;const yt=w.isCompressedTexture?w.mipmaps[xe]:w.image;if(Y!==null)Ce=Y.max.x-Y.min.x,Ne=Y.max.y-Y.min.y,De=Y.isBox3?Y.max.z-Y.min.z:1,Ge=Y.min.x,We=Y.min.y,ke=Y.isBox3?Y.min.z:0;else{const pn=Math.pow(2,-H);Ce=Math.floor(yt.width*pn),Ne=Math.floor(yt.height*pn),w.isDataArrayTexture?De=yt.depth:w.isData3DTexture?De=Math.floor(yt.depth*pn):De=1,Ge=0,We=0,ke=0}j!==null?(it=j.x,dt=j.y,Rt=j.z):(it=0,dt=0,Rt=0);const gt=Ie.convert(k.format),Ve=Ie.convert(k.type);let bt;k.isData3DTexture?(ye.setTexture3D(k,0),bt=D.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(ye.setTexture2DArray(k,0),bt=D.TEXTURE_2D_ARRAY):(ye.setTexture2D(k,0),bt=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,k.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,k.unpackAlignment);const ot=D.getParameter(D.UNPACK_ROW_LENGTH),on=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Ki=D.getParameter(D.UNPACK_SKIP_PIXELS),an=D.getParameter(D.UNPACK_SKIP_ROWS),Fr=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,yt.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,yt.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Ge),D.pixelStorei(D.UNPACK_SKIP_ROWS,We),D.pixelStorei(D.UNPACK_SKIP_IMAGES,ke);const Et=w.isDataArrayTexture||w.isData3DTexture,dn=k.isDataArrayTexture||k.isData3DTexture;if(w.isDepthTexture){const pn=ae.get(w),jt=ae.get(k),tn=ae.get(pn.__renderTarget),Mo=ae.get(jt.__renderTarget);te.bindFramebuffer(D.READ_FRAMEBUFFER,tn.__webglFramebuffer),te.bindFramebuffer(D.DRAW_FRAMEBUFFER,Mo.__webglFramebuffer);for(let bi=0;bi<De;bi++)Et&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ae.get(w).__webglTexture,H,ke+bi),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ae.get(k).__webglTexture,xe,Rt+bi)),D.blitFramebuffer(Ge,We,Ce,Ne,it,dt,Ce,Ne,D.DEPTH_BUFFER_BIT,D.NEAREST);te.bindFramebuffer(D.READ_FRAMEBUFFER,null),te.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(H!==0||w.isRenderTargetTexture||ae.has(w)){const pn=ae.get(w),jt=ae.get(k);te.bindFramebuffer(D.READ_FRAMEBUFFER,kf),te.bindFramebuffer(D.DRAW_FRAMEBUFFER,Vf);for(let tn=0;tn<De;tn++)Et?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,pn.__webglTexture,H,ke+tn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,pn.__webglTexture,H),dn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,jt.__webglTexture,xe,Rt+tn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,jt.__webglTexture,xe),H!==0?D.blitFramebuffer(Ge,We,Ce,Ne,it,dt,Ce,Ne,D.COLOR_BUFFER_BIT,D.NEAREST):dn?D.copyTexSubImage3D(bt,xe,it,dt,Rt+tn,Ge,We,Ce,Ne):D.copyTexSubImage2D(bt,xe,it,dt,Ge,We,Ce,Ne);te.bindFramebuffer(D.READ_FRAMEBUFFER,null),te.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else dn?w.isDataTexture||w.isData3DTexture?D.texSubImage3D(bt,xe,it,dt,Rt,Ce,Ne,De,gt,Ve,yt.data):k.isCompressedArrayTexture?D.compressedTexSubImage3D(bt,xe,it,dt,Rt,Ce,Ne,De,gt,yt.data):D.texSubImage3D(bt,xe,it,dt,Rt,Ce,Ne,De,gt,Ve,yt):w.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,xe,it,dt,Ce,Ne,gt,Ve,yt.data):w.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,xe,it,dt,yt.width,yt.height,gt,yt.data):D.texSubImage2D(D.TEXTURE_2D,xe,it,dt,Ce,Ne,gt,Ve,yt);D.pixelStorei(D.UNPACK_ROW_LENGTH,ot),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,on),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Ki),D.pixelStorei(D.UNPACK_SKIP_ROWS,an),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Fr),xe===0&&k.generateMipmaps&&D.generateMipmap(bt),te.unbindTexture()},this.initRenderTarget=function(w){ae.get(w).__webglFramebuffer===void 0&&ye.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?ye.setTextureCube(w,0):w.isData3DTexture?ye.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?ye.setTexture2DArray(w,0):ye.setTexture2D(w,0),te.unbindTexture()},this.resetState=function(){T=0,C=0,E=null,te.reset(),we.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=at._getDrawingBufferColorSpace(e),t.unpackColorSpace=at._getUnpackColorSpace()}}const Gr=new O;function gn(i,e,t,n,r,s){const o=2*Math.PI*r/4,a=Math.max(s-2*r,0),c=Math.PI/4;Gr.copy(e),Gr[n]=0,Gr.normalize();const l=.5*o/(o+a),f=1-Gr.angleTo(i)/c;return Math.sign(Gr[t])===1?f*l:a/(o+a)+l+l*(1-f)}class vs extends Ji{constructor(e=1,t=1,n=1,r=2,s=.1){const o=r*2+1;if(s=Math.min(e/2,t/2,n/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:r,radius:s},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const c=new O,l=new O,f=new O(e,t,n).divideScalar(2).subScalar(s),u=this.attributes.position.array,h=this.attributes.normal.array,d=this.attributes.uv.array,g=u.length/6,v=new O,m=.5/o;for(let p=0,A=0;p<u.length;p+=3,A+=2)switch(c.fromArray(u,p),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),u[p+0]=f.x*Math.sign(c.x)+l.x*s,u[p+1]=f.y*Math.sign(c.y)+l.y*s,u[p+2]=f.z*Math.sign(c.z)+l.z*s,h[p+0]=l.x,h[p+1]=l.y,h[p+2]=l.z,Math.floor(p/g)){case 0:v.set(1,0,0),d[A+0]=gn(v,l,"z","y",s,n),d[A+1]=1-gn(v,l,"y","z",s,t);break;case 1:v.set(-1,0,0),d[A+0]=1-gn(v,l,"z","y",s,n),d[A+1]=1-gn(v,l,"y","z",s,t);break;case 2:v.set(0,1,0),d[A+0]=1-gn(v,l,"x","z",s,e),d[A+1]=gn(v,l,"z","x",s,n);break;case 3:v.set(0,-1,0),d[A+0]=1-gn(v,l,"x","z",s,e),d[A+1]=1-gn(v,l,"z","x",s,n);break;case 4:v.set(0,0,1),d[A+0]=1-gn(v,l,"x","y",s,e),d[A+1]=1-gn(v,l,"y","x",s,t);break;case 5:v.set(0,0,-1),d[A+0]=gn(v,l,"x","y",s,e),d[A+1]=1-gn(v,l,"y","x",s,t);break}}static fromJSON(e){return new vs(e.width,e.height,e.depth,e.segments,e.radius)}}function Vg(i,e=!1){const t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},o={},a=i[0].morphTargetsRelative,c=new ht;let l=0;for(let f=0;f<i.length;++f){const u=i[f];let h=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(u.attributes[d]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in u.morphAttributes){if(!r.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,f),l+=d}}if(t){let f=0;const u=[];for(let h=0;h<i.length;++h){const d=i[h].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+f);f+=i[h].attributes.position.count}c.setIndex(u)}for(const f in s){const u=Dc(s[f]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;c.setAttribute(f,u)}for(const f in o){const u=o[f][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[f]=[];for(let h=0;h<u;++h){const d=[];for(let v=0;v<o[f].length;++v)d.push(o[f][v][h]);const g=Dc(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;c.morphAttributes[f].push(g)}}return c}function Dc(i){let e,t,n,r=-1,s=0;for(let l=0;l<i.length;++l){const f=i[l];if(e===void 0&&(e=f.array.constructor),e!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=f.itemSize),t!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=f.normalized),n!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=f.gpuType),r!==f.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=f.count*t}const o=new e(s),a=new qt(o,t,n);let c=0;for(let l=0;l<i.length;++l){const f=i[l];if(f.isInterleavedBufferAttribute){const u=c/t;for(let h=0,d=f.count;h<d;h++)for(let g=0;g<t;g++){const v=f.getComponent(h,g);a.setComponent(h+u,g,v)}}else o.set(f.array,c);c+=f.count*t}return r!==void 0&&(a.gpuType=r),a}const ze=(...i)=>new O(...i),Kt=Math.PI*2,{sin:nt,cos:mt}=Math;let Uc=723;const tt=()=>(Uc=Uc*16807%2147483647)/2147483647,It=(i,e=0,t=0,n=0)=>{let r=new Ni;return i.add(r),r.position.set(e,t,n),r},Ln={value:0},cs={value:1},Er={value:12},Hg=`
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
}`,Gg=`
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
}`;let ea=new Map;function xt(i,e=1,t=1,n=!1){let r=[i,e,t,n].join("-");return ea.has(r)||ea.set(r,new Pt({defines:n?{STRIP:1}:{},uniforms:{base:{value:new lt(i).convertLinearToSRGB()},kind:{value:e},time:Ln,bloom:cs,alpha:{value:t}},vertexShader:Hg,fragmentShader:Gg,side:rn,transparent:t<1,depthWrite:t===1})),ea.get(r)}const ut=xt("#ffd891"),lo=xt("#dd8c47"),Nn=xt("#b27433",4),Wg=xt("#05363a",5),di=xt("#fff0d8",2),mo=xt("#ffca7e",6),go=xt("#cc1f41",3);function ft(i,e,t,n=0,r=0,s=0){const o=new Qt(e,t);return o.position.set(n,r,s),i.add(o),o}const Xg=new _i(1,16,11),qg=new _i(1,7,5);function fn(i,e,t,n=0,r=0,s=0){const o=ft(i,t<.09?qg:Xg,e,n,r,s);return o.scale.setScalar(t),o}function Ot(i,e,t,n,r,s=0,o=0,a=0,c=.012){return ft(i,c===0||Math.min(t,n,r)<.026?new Ji(t,n,r):new vs(t,n,r,1,c),e,s,o,a)}function kn(i,e,t,n,r=24,s=6){return ft(i,new _l(new Hi(t),r,n,s,!1),e)}function Rn(i,e=!1){i.updateWorldMatrix(!0,!0);const t=i.matrixWorld.clone().invert(),n=new Map;i.traverse(r=>{if(!r.isMesh)return;let s=!e&&r.geometry.index?r.geometry.toNonIndexed():r.geometry.clone();if(e&&!s.index){const o=s.attributes.position.count;s.setIndex(new qt(Uint32Array.from({length:o},(a,c)=>c),1))}s.applyMatrix4(new St().multiplyMatrices(t,r.matrixWorld)),s.deleteAttribute("uv"),n.has(r.material)||n.set(r.material,[]),n.get(r.material).push(s)}),i.clear(),n.forEach((r,s)=>ft(i,Vg(r),s))}function Wi(i,e,t,n=0,r=0,s=0){let o=new df;for(let c=0;c<=64;c++){let l=Kt*c/64,f=nt(l)**3,u=(13*mt(l)-5*mt(2*l)-2*mt(3*l)-mt(4*l)+2)/16;c?o.lineTo(f,u):o.moveTo(f,u)}const a=ft(i,new gl(o,{depth:.22,bevelSegments:3,bevelSize:.13,bevelThickness:.19,steps:1}),e,n,r,s);return a.scale.setScalar(t),a}function Ic(i,e,t=mo){const n=[],r=[];for(let a=0;a<10;a++){let c=a*Math.PI/5,l=a%2?.46:1;r.push(ze(l*nt(c),l*mt(c),0))}for(let a=0;a<10;a++){let c=r[a],l=r[(a+1)%10];for(let f of[-1,1]){let u=ze(0,0,.36*f),h=c.clone().lerp(u,.45),d=l.clone().lerp(u,.45);h.z+=.08*f,d.z+=.08*f;for(let g of[c,l,h,l,d,h,h,d,u])n.push(...g.toArray())}}let s=new ht;s.setAttribute("position",new Ze(n,3)),s.computeVertexNormals();const o=It(i);return ft(o,s,t),kn(o,ut,r.concat(r[0]),.021,100),o.scale.setScalar(e),o}function Za(i,e,t,n,r,s=ut,o=48,a=.06){let c=new Hi(t),l=[],f=[],u=[[],[]],h=10;for(let g=0;g<=o;g++){let v=g/o,m=c.getPoint(v),p=c.getTangent(v),A=r(v,m,p).normalize(),S=p.clone().cross(A).normalize(),y=n(v);for(let P=0;P<=h;P++){let T=P/h*2-1,C=m.clone().addScaledVector(A,T*y).addScaledVector(S,y*a*(.75*mt(5*T+v*4)+1-T*T));if(l.push(...C.toArray()),(!P||P===h)&&u[+!!P].push(C),g&&P){let E=g*(h+1)+P;f.push(E-h-2,E-1,E,E,E-h-1,E-h-2)}}}let d=new ht;if(d.setAttribute("position",new Ze(l,3)),o>100){let g=l.length/3;for(let m=0;m<g;m++){const[p,A,S]=l.slice(m*3,m*3+3),y=.006/Math.max(.1,Math.hypot(p,S));l.push(p*(1-y),A,S*(1-y))}let v=f.length;for(let m=0;m<v;m+=3)f.push(f[m]+g,f[m+2]+g,f[m+1]+g);for(let m=0;m<o;m++)for(let p of[0,h]){let A=m*(h+1)+p,S=A+h+1;f.push(A,S,A+g,S,S+g,A+g)}d.setAttribute("position",new Ze(l,3))}if(d.setIndex(f),d.computeVertexNormals(),ft(i,d,e),s)for(let g of u)kn(i,s,g,n(.5)*.045,o,5)}function ja(i,e,t=Nn,n=!0){const r=It(i);r.scale.setScalar(e);for(let o of[-1,1]){let a=[[0,.04,0],[.37,.33,-.1],[.8,.47,-.19],[.97,.35,-.09],[.91,.17,.13],[.58,.1,.21],[.24,.09,.12],[0,0,.04]].map(([l,f,u])=>ze(o*l,f,u));Za(r,t,a,l=>.092+.144*nt(Math.PI*l)**.7,(l,f,u)=>ze(.1*o,.64*nt(l*6-.4)+.19,1).applyAxisAngle(u,o*(l-.5)*1.75),n?ut:null,n?56:18,.18);let c=[[0,0,.01],[.34,-.01,.23],[.61,.04,.85],[.69,-.11,1.14],[.74,-.46,1.24],[.81,-.81,1.17]].map(([l,f,u])=>ze(l*o,f,u));Za(r,t,c,l=>.15+.04*l,(l,f,u)=>ze(1,0,0).applyAxisAngle(u,o*nt(l*7)*.63),n?ut:null,n?42:12,.13)}fn(r,t,.21,0,.075,.12).scale.set(.19,.186,.22);for(let o of[-1,1])ft(r,new xi(.188,.009,6,24),ut,.09*o,.08,.12).rotation.y=1.57;return r}function eo(i,e=Wg,t=Nn,n=!1){let r=It(i),s=It(r),o=It(r,0,.68,0);if(n){for(let c of[-1,1])Ot(s,e,2,1.38,.07,0,-.11,.965*c),Ot(s,e,.07,1.38,1.93,.965*c,-.11,0);Ot(s,mo,1.96,.05,1.96,0,.49)}else Ot(s,e,2,1.38,2,0,-.11);Ot(o,e,2.12,.4,2.12);for(let[c,l,f,u]of[[s,2,-.11,1.38],[o,2.12,0,.4]])for(let h of[-1,1])if(Ot(c,ut,l+.015,.021,l+.015,0,f+h*(u/2-.048)),Ot(c,t,.36,u,.025,0,f,h*l/2),Ot(c,t,.025,u,.36,h*l/2,f,0),n)for(let d of[-1,1])Ot(c,ut,.008,u,.009,.157*d,f,h*(l/2+.014)),Ot(c,ut,.009,u,.008,h*(l/2+.014),f,.157*d);if(Ot(o,t,.36,.022,2.12,0,.206),Ot(o,t,2.12,.024,.36,0,.207),n){Ot(o,xt("#b47b36",4),2.1,.022,2.1,0,-.202);for(let l=0;l<4;l++){let f=It(s);f.rotation.y=l*Math.PI/2;for(let u=0;u<6;u++)for(let h=0;h<8;h++){let d=(h-3.5)*.234+u%2*.082,g=u*.196-.609;if(Math.abs(d)<.22)continue;let v=(h+u)%3===0?.032:.011;Ot(f,ut,v,v,.004,d,g,1.004,0).rotation.z=.785,v>.02&&Ot(f,ut,.006,.096,.004,d,g,1.004,0)}}let c=[ze(.01,.22,.12),ze(.34,.23,.74),ze(.37,.2,1.09),ze(.35,-.32,1.128),ze(.34,-.53,1.139)];kn(o,ut,c,.011);for(let l=0;l<11;l++)fn(o,di,.022,.36,.14-l*.064,1.124);ft(o,new xi(.058,.016,8,20),ut,.34,-.52,1.146),Wi(o,ut,.217,.34,-.717,1.15),Wi(o,go,.181,.34,-.71,1.206)}Rn(s),Rn(o);let a=ja(o,1,t,n);return a.position.y=.237,Rn(a),{root:r,base:s,lid:o,knot:a}}function Yg(){const i=document.createElement("canvas");i.width=1536,i.height=1024;const e=i.getContext("2d");e.scale(1.5,1.5),e.strokeStyle=e.fillStyle="#fff",e.lineCap="round";let t=1783;const n=()=>(t=t*16807%2147483647)/2147483647;function r(l,f,u,h,d){e.beginPath(),e.moveTo(l,f),e.lineTo(u,h),e.lineWidth=d,e.stroke()}function s(l,f,u){e.beginPath(),e.arc(l,f,u,0,Kt),e.fill()}function o(l,f,u){e.beginPath(),e.moveTo(l,f-u);for(let h=0;h<4;h++)e.quadraticCurveTo(l,f,l+mt(h*Kt/4)*u*.72,f+nt(h*Kt/4)*u);e.fill()}function a(l,f,u,h){e.save(),e.translate(l,f),e.rotate(u);for(let d=0;d<h;d+=5){let g=-.11*d*d/h;d&&r(d-5,g+1,d,g,2);for(let v of[-1,1]){const m=(8+n()*20)*(1-d/h)**.42;r(d,g,d+m*.89,g+v*m*.74,1.8)}}e.restore()}for(let l of[0,1]){e.save(),l&&(e.translate(1024,0),e.scale(-1,1));for(let f=0;f<92;f++){let u=51+n()*340,h=109+n()*494;f%8===0?o(u,h,7+n()*12):s(u,h,1.28+n()*1.7)}for(let f=0;f<3;f++){let u=614-f*17;e.beginPath(),e.moveTo(38,u-272),e.bezierCurveTo(81,565,198,u,398,599-f*34),e.lineWidth=1.6,e.stroke()}for(let f=0;f<6;f++){let u=f/5,h=52+188*u*u,d=416+177*nt(u*1.49);if(a(h,d,-1.25+u*.95,93+n()*42),f%2===0)for(let g=0;g<4;g++)s(h+13+n()*24,d+n()*6,4+n()*4)}for(let f=0;f<5;f++){let u=81+69*f,h=91+n()*103;r(u,0,u,h,1.15),s(u,h-19,3.8),o(u,h,15+n()*11)}e.restore()}for(let l of[27,36])e.lineWidth=l===27?3:1.3,e.strokeRect(l,22,1024-2*l,659-l);let c=new sf(i);return c.anisotropy=4,c}const Zg=`
varying vec3 p,n,v;
void main(){
 p=position;
 n=normalMatrix*normal;
 vec4 q=modelViewMatrix*vec4(position,1.);
 v=-q.xyz;
 gl_Position=projectionMatrix*q;
}`,jg=`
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
}`;function Nc(i,e,t,n,r,s,o,a=!1){const c=new Hi(n,!1,"centripetal"),l=108,f=24,u=[],h=[],d=[[],[]],g=[[],[]];for(let m=0;m<=l;m++){let p=m/l,A=c.getPoint(p),S=c.getTangent(p),y=r(p,S);y.addScaledVector(S,-y.dot(S)).normalize();const P=S.clone().cross(y).normalize();for(let T=0;T<=f;T++){const C=T/f*2-1,E=A.clone().addScaledVector(y,s(p)*C).addScaledVector(P,o(p,C));if(a&&E.addScaledVector(S,-.134*(1-Math.abs(C))*p**12),u.push(E.x,E.y,E.z),(T===0||T===f)&&d[T?1:0].push(E),(T===2||T===f-2)&&g[T===2?0:1].push(E.clone().addScaledVector(P,.001)),m&&T){let x=m*(f+1)+T;h.push(x-f-2,x-1,x,x,x-f-1,x-f-2)}}}const v=new ht;v.setAttribute("position",new Ze(u,3)),v.setIndex(h),v.computeVertexNormals(),ft(i,v,e);for(let m of d)kn(i,t,m,.007,108,7);for(let m of g)kn(i,t,m,.0033,108,5);a||i.userData.hems.push(...d)}function Jg(i,e,t,n){i.userData.hems=[];for(let s of[-1,1]){const o=(l,f,u)=>ze(l*s,f+(s>0?l*.058:0),u),a=[o(0,.128,-.018),o(.27,.29,-.066),o(.62,.509,-.148),o(.89,.525,-.125),o(1.02,.377,.017),o(.91,.184,.186),o(.62,.112,.261),o(.28,.112,.206),o(.006,.146,.157)];Nc(i,e,t,a,(l,f)=>ze(0,.52*nt(l*6.28)+.2,1).applyAxisAngle(f,s*(.78-.88*l)),l=>.119+.173*Math.pow(Math.max(0,nt(l*Math.PI)),.77),(l,f)=>s*(.026*(1-f*f)+.026*mt(4.82*f+.9*l)*(1-.68*nt(l*Math.PI))));const c=s<0?[ze(-.08,.121,.123),ze(-.38,.07,.42),ze(-.58,.052,.78),ze(-.621,.022,.963),ze(-.65,-.066,1.114),ze(-.665,-.271,1.171),ze(-.59,-.51,1.203),ze(-.62,-.792,1.292)]:[ze(.083,.099,.131),ze(.31,.089,.42),ze(.56,.054,.79),ze(.615,.041,.962),ze(.638,-.062,1.12),ze(.625,-.232,1.168),ze(.711,-.46,1.201),ze(.824,-.64,1.166)];Nc(i,e,t,c,(l,f)=>ze(1,0,0).applyAxisAngle(f,s*(.38*nt(5.7*l)-.24*l)),l=>.104+.086*nt(l*1.91),(l,f)=>.025*mt(4.83*f+l*2.75)+.022*(1-f*f),!0)}const r=ft(i,new vs(.347,.363,.406,6,.117),e,0,.168,.103);r.rotation.z=-.131;for(let s of[-1,1]){const o=[];for(let a=0;a<=48;a++){let c=Kt*a/48;o.push(ze(.13*s+.022*mt(c),.172+.172*mt(c),.11+.198*nt(c)))}kn(i,t,o,.008,48)}for(let s=0;s<12;s++){let o=Kt*s/12;ft(i,new _i(.022,10,8),t,nt(o)*.095,.177+mt(o)*.095,.325)}ft(i,new _i(.084,24,18),n,0,.177,.335)}function $g(i,e,t,n){for(let f of[-1,1]){const u=[ze(0,.297,.19),ze(f*.236,.244,.72),ze(f*.174,.221,1.054),ze(f*.145,.116,1.107),ze(f*.062,-.26,1.126),ze(0,-.429,1.135)];kn(i,e,u,.009,64,8);const h=new Hi(u);for(let d=0;d<15;d++){const g=h.getPointAt(.18+.79*d/14);ft(i,new _i(d%3?.014:.02,10,8),d%3?e:n,g.x,g.y,g.z)}}for(let f=0;f<2;f++)ft(i,new xi(.048,.012,8,24),e,0,-.432-f*.061,1.139+f*.013).rotation.y=f*.74;const r=(f,u,h)=>ze(.214*u*nt(f)**3,-.673+.211*u*(13*mt(f)-5*mt(2*f)-2*mt(3*f)-mt(4*f)+2)/16,1.157+h),s=(f,u)=>Array.from({length:65},(h,d)=>r(d*Kt/64,f,u));kn(i,e,s(1.064,.028),.023,96,9),kn(i,e,s(.994,.059),.009,96,7);const o=new Hi(s(1.092,.046));for(let f=0;f<34;f++){let u=o.getPointAt(f/34);ft(i,new _i(.0123,8,6),n,u.x,u.y,u.z)}let a=[];const c=(...f)=>f.forEach(u=>a.push(...u.toArray()));for(let f=0;f<24;f++){let u=f*Kt/24,h=(f+1)*Kt/24;const d=r(u,.985,.045),g=r(h,.985,.045),v=r(u+.04,.76,.109),m=r(h+.04,.76,.109),p=r(u,.49,.141),A=r(h,.49,.141);c(d,g,v),c(v,g,m),c(v,m,p),c(m,A,p),c(p,A,ze(0,-.685,1.301))}const l=new ht;l.setAttribute("position",new Ze(a,3)),l.computeVertexNormals(),ft(i,l,t)}function Kg(i){const e=It(i),t=It(e),n=It(e,0,.68,0),r=Yg(),s={value:0},o=Array.from({length:9},(A,S)=>new Pt({uniforms:{time:Ln,bloom:cs,kind:{value:S},foil:{value:r},charge:s},side:rn,vertexShader:Zg,fragmentShader:jg})),[a,c,l,f,u,h,d,g,v]=o,m=(A,S,y,P,T,C,E,x,_=.016)=>ft(A,new vs(y,P,T,3,_),S,C,E,x);m(t,a,2,1.285,2,0,-.16,0,.057),m(t,g,1.965,.039,1.965,0,.481,0,.018),m(t,l,1.995,.04,1.995,0,-.773,0,.019),m(t,v,2.003,.022,2.003,0,.473,0,.01),m(n,c,2.092,.385,2.092,0,.004,0,.046),m(n,l,2.095,.038,2.095,0,-.161,0,.016),m(n,l,2.096,.013,2.096,0,-.111,0,.006),m(n,l,2.098,.015,2.098,0,.158,0,.007),m(n,g,2.027,.022,2.027,0,-.189,0,.009);for(const[A,S,y,P]of[[t,1,1.29,-.162],[n,1.046,.39,.004]])for(let T of[-1,1]){m(A,u,.366,y,.035,0,P,T*(S+.011)),m(A,u,.035,y,.366,T*(S+.011),P,0);for(let C of[-1,1])m(A,l,.009,y,.011,C*.158,P,T*(S+.029),.004),m(A,l,.011,y,.009,T*(S+.029),P,C*.158,.004)}m(n,u,.365,.032,2.125,0,.205,0),m(n,u,2.125,.034,.365,0,.202,0),$g(n,l,h,d),Rn(t),Rn(n);const p=It(n,0,.24,0);return Jg(p,f,l,d),Rn(p),{root:e,base:t,lid:n,knot:p,charge:s,foil:r}}const Fc=`
float edgeAt(vec3 pt) {
  float weave=.067*sin(9.*pt.x+4.*pt.z)*cos(7.*pt.y-3.*pt.x)+.041*sin(21.*pt.z+6.*pt.y);
  return .36*pt.y + .21*pt.x -.08*pt.z + weave;
}`;function Qg(i){let e=2102;const t=()=>(e=e*16807%2147483647)/2147483647,n={value:800},r=[];for(const[s,o]of[i.base,i.lid,i.knot].entries()){const a={value:0},c=[],l=[];for(const d of o.children){if(!d.isMesh)continue;const g=d.material.clone();g.uniforms.foil=d.material.uniforms.foil,g.uniforms.charge=d.material.uniforms.charge,g.uniforms.time=d.material.uniforms.time,g.uniforms.bloom=d.material.uniforms.bloom,g.uniforms.dissolve=a,g.fragmentShader=`uniform float dissolve;
`+Fc+g.fragmentShader.replace("gl_FragColor=vec4(col*",`
        float band=edgeAt(p)-dissolve;
        float grain=fract(sin(dot(floor(p*88.),vec3(3.657,7.918,35.14)))*562.21);
        if(band<grain*.083)discard;
        col=mix(col,vec3(1.,.61,.18),.54*(1.-smoothstep(.02,.17,band)));
        col+=vec3(1.,.47,.076)*1.14*(1.-smoothstep(.0,.095,band-grain*.05));
        gl_FragColor=vec4(col*`),d.material=g;const v=d.geometry.attributes.position;let m=new O,p=m.clone(),A=m.clone(),S=m.clone();for(let y=0;y<v.count;y+=3){m.fromBufferAttribute(v,y),p.fromBufferAttribute(v,y+1).sub(m),A.fromBufferAttribute(v,y+2).sub(m);let P=Math.floor(S.crossVectors(p,A).length()*(s===2?414:205)+t());for(;P-- >0;){let T=Math.sqrt(t()),C=t();S.copy(m).addScaledVector(p,T*(1-C)).addScaledVector(A,T*C),c.push(S.x,S.y,S.z),l.push(t(),t(),t())}}}const f=new ht;f.setAttribute("position",new Ze(c,3)),f.setAttribute("seed",new Ze(l,3));const u=new Pt({uniforms:{res:n,clock:a},transparent:!0,depthWrite:!1,blending:Qn,blendSrc:Cn,blendDst:Wt,blendSrcAlpha:ei,blendDstAlpha:Wt,vertexShader:Fc+`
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
      }`}),h=new $i(f,u);h.frustumCulled=!1,h.renderOrder=3,o.add(h),r.push({layer:s,obj:h,clock:a})}return(s,o)=>{n.value=o;for(const{layer:a,clock:c,obj:l}of r)c.value=a===0?(s-2.16)*1.48:(s-1.49)*1.47,l.visible=c.value>-.89&&c.value<2.34}}function e1(i,e){const t=document.createElement("canvas");t.width=720,t.height=820;const n=t.getContext("2d",{willReadFrequently:!0});n.scale(2,2),n.fillStyle=n.strokeStyle="#fff",n.lineCap=n.lineJoin="round";let r=[];function s(h,d){const g=n.getImageData(0,0,720,820).data;for(let v=0;v<820;v++)for(let m=0;m<720;m++){let p=g[(720*v+m)*4+3];p&&e()<h*p/255&&r.push([m*.5,v*.5,d,e(),e()])}n.clearRect(0,0,360,410)}const o=i?["M87 236 Q117 240 119 259 Q104 282 100 290 L109 314 Q101 344 105 372 L114 387 L99 387 Q96 381 97 375 L93 320 Q82 299 78 273Z","M186 240 C205 244 237 253 254 267 Q257 270 253 277 L222 323 L212 332 L207 319 L218 313 L239 275 Q220 272 198 270 L186 281Z"]:["M88 238 L129 252 L103 290 L124 320 L132 376 L142 389 L127 389 L124 379 L112 325 Q87 302 80 276Z","M184 251 L221 248 L226 303 L220 322 L222 375 L233 389 L217 389 L214 381 L211 321 L205 306Z"],a=i?"M177 245 C177 265 189 282 194 302 Q200 311 199 319 L207 372 L205 380 L209 390 L225 390 L215 375 L209 321 Q214 312 209 301 Q216 273 222 247 Z":"M167 247 C171 263 178 282 178 307 L183 316 L174 376 L175 387 L190 389 L182 375 L194 319 L199 312 L207 245Z",c=i?"M58 223 Q47 241 62 268 L47 310 Q40 322 39 331 L27 375 L26 385 L29 390 L42 390 L35 377 L55 330 Q68 307 95 286 Q127 262 117 227Z":"M60 221 Q49 232 64 276 Q65 295 47 313 L45 324 L20 378 L20 390 L35 390 L29 379 L58 327 Q76 302 95 291 C118 273 123 243 109 229Z",f=[...o,a,c,"M60 240 Q52 209 88 203 C109 196 139 211 172 199 C190 193 200 172 215 154 Q232 133 237 119 Q233 107 244 98 Q249 88 266 90 L290 86 Q300 83 306 78 Q312 76 315 84 L311 94 L295 104 L277 119 Q269 131 255 128 C242 159 249 208 227 246 Q216 265 199 271 C171 281 135 259 111 270 L91 278 Q66 280 60 240Z","M246 105 Q211 109 199 78 Q229 80 246 105Z","M252 97 Q232 85 235 60 Q256 74 252 97Z","M66 230 Q36 223 29 195 Q48 201 54 207 L71 219Z"];for(const h of f)n.fill(new Path2D(h));n.globalCompositeOperation="destination-out",n.fill(new Path2D("M259 104 Q266 98 272 102 Q266 110 259 104Z")),n.globalCompositeOperation="source-over",s(.128,0);for(const h of f)n.stroke(new Path2D(h));s(.42,1);const u=["M60 217 C129 187 172 261 230 166 Q246 139 249 122 M75 212 Q110 223 117 260 M69 243 Q78 258 65 287 M221 251 Q190 234 223 174 M252 126 Q263 122 267 111 M276 110 L298 99 M298 87 Q306 91 312 85","M69 222 C115 221 137 278 201 253 Q221 241 235 208 M99 238 Q86 260 78 266 M175 203 Q140 232 150 252 M210 81 L235 101 M238 112 Q251 100 259 99 M245 161 Q224 171 205 157","M209 161 Q218 184 244 178 M207 164 Q218 187 243 182 M235 182 l3 9 l-6 6 l-3 -10 Z"];n.lineWidth=.85;for(const h of u)n.stroke(new Path2D(h));for(let h=0;h<28;h++)n.beginPath(),n.arc(81+e()*88,210+e()*27,.45+e()*1.45,0,Math.PI*2),n.fill();if(s(.51,2),i){const h=[[3.4,"M244 98 C238 68 194 70 158 57 Q124 45 119 15 M249 94 Q231 62 210 50 Q188 37 186 9"],[2.1,"M181 64 Q140 35 147 12 M157 55 Q119 54 100 33 M205 69 Q175 51 177 27 M231 82 Q207 68 208 32 M213 51 Q213 22 230 7 M237 76 Q226 45 244 27 M246 90 Q244 62 272 47"],[1.6,"M153 37 Q131 27 132 13 M123 50 L103 48 M166 53 Q155 24 166 16 M184 46 Q176 44 169 31 M201 43 Q187 39 189 28 M213 34 Q206 23 211 11 M228 67 Q211 54 220 38 M235 52 Q228 37 233 24 M250 71 Q250 53 259 40 M261 56 L279 50"]];for(const[d,g]of h)n.lineWidth=d,n.stroke(new Path2D(g));s(.61,3)}for(let[h,d]of[[265,103],[310,81],[233,192],[200,80],[178,201],[71,212],[111,238],[219,234],...i?[[119,15],[147,12],[181,64],[210,51],[259,40],[230,8],[166,16]]:[]])r.push([h,d,4,e(),e()]);return r}function t1(i){let e=14147;const t=()=>(e=e*16807%2147483647)/2147483647,n={time:Ln,ratio:{value:1},pixels:{value:1},wave:{value:0},power:{value:0},sky:{value:-10},dim:{value:1},pan:{value:0},base:{value:0},glide:{value:0},halo:{value:0}};function r(f,u,h=-4){const d=new ht;d.setAttribute("position",new Ze(f.flatMap(m=>m.slice(0,3)),3)),d.setAttribute("other",new Ze(f.flatMap(m=>m.slice(3)),3));const g=new Pt({uniforms:n,transparent:!0,depthWrite:!1,blending:Qn,blendSrc:Cn,blendDst:Wt,blendSrcAlpha:ei,blendDstAlpha:Wt,vertexShader:`uniform float ratio,pixels,time,wave,power,sky,dim,pan,base,glide,halo;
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
      }`}),v=new $i(d,g);return v.frustumCulled=!1,v.renderOrder=h,i.add(v),v}const s=r([1,-1].flatMap(f=>e1(f===1,t).map(u=>[...u,f])),`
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
    if(local<=0. || age>=3.85){gl_Position=vec4(2.,2.,2.,1.);gl_PointSize=1.;return;}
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
  `,7);return l.material.depthTest=!1,(f,u,h,d)=>{var p,A,S,y;const g=(P,T,C)=>Oi.smoothstep(C,P,T),v=g(1.07,1.42,h),m=(1-g(0,1.62,((p=f.depart)==null?void 0:p.start)??f.letter)*(1-g(.46,.98,((A=f.depart)==null?void 0:A.k)||0)))*(1-.68*g(1,3,f.show)*(1-g(19,22,f.show)))*(1-g(1.12,1.55,f.zoom));n.halo.value=g(2.88,5.19,((S=f.depart)==null?void 0:S.start)??f.letter)*(1-g(.12,.72,((y=f.depart)==null?void 0:y.k)||0)),l.visible=n.halo.value>.003,n.ratio.value=h,n.pixels.value=u,n.pan.value=f.turn,n.wave.value=f.a-7.3,n.base.value=d-.05,n.power.value=v*m*(1-.68*f.wings),n.glide.value=m*(.16+.84*g(.54,1.51,h))*(1-.53*f.wings)*(.76-.37*g(1,3,f.a)+.36*g(4.8,8,f.a)),n.sky.value=f.festival??-1,n.dim.value=m*(1-.66*f.wings)*(1-g(0,1.3,f.show)*(1-g(19,22,f.show))),s.visible=f.a>7&&n.power.value>.01,c.visible=n.sky.value>0&&n.dim.value>.01,a.visible=n.glide.value>.02;for(const P of[a,c])P.geometry.setDrawRange(0,Math.floor(P.geometry.attributes.position.count*(f.low?.58:1)))}}function n1(i){const e=new Ni;i.add(e);const t={time:Ln,clock:{value:0},power:{value:1},rush:{value:0},spin:{value:0},res:{value:0},on:{value:0},aspect:{value:1},age:{value:0},yaw:{value:0},fest:{value:0}},n=[];function r(c,l,f=2){const u=new ht,h=new Float32Array(c*3);for(let v=0;v<h.length;v++)h[v]=tt();u.setAttribute("position",new qt(h,3));const d=new Pt({uniforms:t,transparent:!0,depthWrite:!1,blending:Qn,blendSrc:Cn,blendDst:Wt,blendSrcAlpha:ei,blendDstAlpha:Wt,vertexShader:`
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
    }`}),g=new $i(u,d);return g.renderOrder=f,g.frustumCulled=!1,e.add(g),n.push([g,c]),g}r(6900,`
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
 `,3);return(c,l,f,u)=>{let h=c.t-c.surge;c.show>0&&(h=c.show-1),c.demo!==void 0&&c.demo>=0&&(h=c.demo),t.age.value=h,t.power.value=u,t.rush.value=c.rush,t.spin.value=c.twirl,t.yaw.value=c.turn,t.res.value=l,t.aspect.value=f.aspect,e.visible=c.a>4.6&&u>.01,t.power.value*=Math.min(1,Math.max(0,(c.a-4.6)/2.1)),s.visible=h>=0&&h<6.75,o.visible=h>=0&&h<3.36,a.visible=c.rush>.006;for(let[d,g]of n)d.geometry.setDrawRange(0,Math.floor(g*(c.low?.52:1)))}}const Ef=`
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
`,i1=`
uniform float a, time, pixel, aspect, gain;
uniform vec3 origin;
const float PI=3.14159265,TAU=6.2831853;
float bell(float x){return exp(-x*x);}
vec3 polar(float phi,float r,float y){return vec3(r*sin(phi),y,r*cos(phi));}
${Ef}
vec4 project(vec3 p){return projectionMatrix*viewMatrix*vec4(p,1.);}
vec2 metric(vec4 v){return vec2(aspect,1.)*v.xy/max(.01,v.w);}
float hash(float t){return fract(sin(t*45.8162+.27)*3943.53);}
`;function r1(i,e){function t(o,a,c,l,f=5){const u=new ht,h=[],d=[];for(let m=0;m<o;m++)for(let p=0;p<=a;p++){const A=h.length/3;h.push(p/a,-1,m,p/a,1,m),p&&d.push(A-2,A-1,A,A,A-1,A+1)}u.setAttribute("position",new Ze(h,3)),u.setIndex(d);const g="varying vec3 tint;varying vec3 local;",v=new Qt(u,new Pt({uniforms:e,transparent:!0,depthWrite:!1,side:rn,forceSinglePass:!0,blending:Qn,blendSrc:Cn,blendDst:Wt,blendSrcAlpha:ei,blendDstAlpha:Wt,vertexShader:g+i1+c,fragmentShader:g+l}));return v.frustumCulled=!1,v.renderOrder=f,i.add(v),v}const n=t(17,320,`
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
   }`,7);return(o,a)=>{n.visible=o>1&&o<10.33,r.visible=o>4.02&&o<5.86,r.geometry.setDrawRange(0,(a?870:1780)*6),s.visible=o>.58&&o<10.26}}function s1(i,e,t){let n=190703;const r=()=>(n=n*16807%2147483647)/2147483647,s={time:Ln,growth:Er,a:{value:0},pixel:{value:0},aspect:{value:1},bow:{value:t.knot.matrixWorld},origin:{value:new O},spin:{value:0},gain:{value:1}},o=[],a=r1(i,s);function c(_,b,L,I=!1){const N=new ht,z=Float32Array.from({length:_*4},r);N.setAttribute("seed",new qt(z,4));const B=new Float32Array(_*3);if(I){const G=e.geometry.attributes.position.array;for(let X=0;X<_;X++){let ee=0,ce=0;for(let pe=0;pe<3;pe++){const fe=Math.floor(r()*(G.length/9))*9+6,Ee=G[fe+1],q=(G[fe]*G[fe]+G[fe+2]*G[fe+2])/Math.max(.015,(6.04-Ee)**1.79);q>ee&&(ee=q,ce=fe)}B.set(G.subarray(ce,ce+3),X*3)}}N.setAttribute("position",new qt(B,3));const W=new Pt({uniforms:s,transparent:!0,depthWrite:!1,blending:Qn,blendSrc:Cn,blendDst:Wt,blendSrcAlpha:ei,blendDstAlpha:Wt,vertexShader:`
      uniform float time,a,aspect,pixel,spin,gain,growth;
      uniform vec3 origin;uniform mat4 bow;
      attribute vec4 seed;
      varying vec4 dye;
      varying float kind;
      const float TAU=6.2831853,PI=3.1415926;
      const vec3 blue=vec3(.16,.42,1.), gold=vec3(1.,.445,.095), cream=vec3(1.,.84,.52);
      float bell(float x){return exp(-x*x);}
      vec3 polar(float th,float rad,float h){return vec3(rad*sin(th),h,rad*cos(th));}
      ${b.includes("pathAt(")||b.includes("crownPath(")?Ef:""}
      void main(){
        float b=seed.x,c=seed.y,d=seed.z,e=seed.w;
        float f=fract(913.*c+128.*d);
        float flick=.5+.5*cos(time*(2.+c*3.)+b*619.);
        float wide=smoothstep(.46,1.28,aspect);
        vec3 p=vec3(0.),color=gold;
        float alpha=1.,size=1.;
        kind=0.;
        ${b}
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
      }`}),U=new $i(N,W);return U.frustumCulled=!1,U.renderOrder=L,i.add(U),o.push([U,_]),U}const l=c(64800,`
    float h=position.y;
    float v=clamp((h-.33)/5.4,0.,1.);
    float arm=floor(b*2.);
    float t=clamp(1.-v+.048*(d-.5),.002,.998);
    if(a<1.04+.68*c+.7*t+.2*e || a>5.82+.625*h+.33*e+.71+f*.32){
      gl_Position=vec4(2.,2.,2.,1.);gl_PointSize=1.;return;
    }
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
  `,2),v=c(3400,`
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
  `,5),m=v.geometry.attributes.position,p=v.geometry.attributes.seed,A=t.knot.userData.hems;for(let _=0;_<m.count;_++){const b=A[_%A.length],L=p.getY(_)*(b.length-1),I=Math.min(Math.floor(L),b.length-2),N=b[I].clone().lerp(b[I+1],L-I);m.setXYZ(_,N.x,N.y,N.z+.012)}const S=c(10200,`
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
  `,4),y=c(21800,`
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
  `,4),C=c(12900,`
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
  `,4),E=c(18300,`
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
  `,6);return(_,b,L,I,N)=>{s.origin.value.copy(I),s.pixel.value=b,s.aspect.value=L.aspect,s.spin.value=N,s.a.value=_.a;const z=1-Oi.smoothstep(L.aspect,.47,1.37),B=Oi.smoothstep(_.a,1.1,1.95)*(1-Oi.smoothstep(_.a,8.18,10.2));s.gain.value=(_.low?1.23:1)*(1-z*B*(_.low?.075:.226)),a(_.a,_.low),E.visible=_.a>2.06&&_.a<8.15,x.visible=_.a>4.08&&_.a<5.37,T.visible=_.a>4.05&&_.a<6.81,C.visible=_.a>5.76&&_.a<11.36,f.visible=_.a>1&&_.a<7.16,l.visible=_.a>1&&_.a<10.75,h.visible=_.a>1.2&&_.a<10.81,u.visible=_.a>5.26&&_.a<10.34,d.visible=_.a>2.37&&_.a<10.74,g.visible=!0,v.visible=_.a>0&&_.a<.98,S.visible=_.a>.18&&_.a<2.63,y.visible=_.a>.45&&_.a<4.48,P.visible=_.a>.46&&_.a<3.39;for(const[W,U]of o)W.geometry.setDrawRange(0,Math.floor(U*(_.low?.61:1)))}}function o1(i,e){const t=new Pn(1,1,{resolveDepthBuffer:!1,samples:Math.min(4,i.capabilities.maxSamples)}),n=new Pn(1,1,{depthBuffer:!1,generateMipmaps:!0,minFilter:hi}),r=e.map(u=>{let h=new Xt(u);return h.wrapS=no,h.needsUpdate=!0,h}),s={atlas:{value:r[0]},birth:{value:0},note:{value:0},orbit:{value:new Ct},time:Ln,image:{value:t.texture},glow:{value:n.texture},pixel:{value:new be},detail:{value:0},level:{value:0},life:{value:0},ratio:{value:1},intro:{value:0},flare:{value:0}},o=new _f(-1,1,1,-1,0,1);let a=new gi(2,2);function c(u){let h=new Qt(a,new Pt({uniforms:s,vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:u,depthWrite:!1,depthTest:!1}));return h.frustumCulled=!1,h}const l=c(`varying vec2 st;uniform sampler2D image;uniform vec2 pixel;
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
 vec3 night=skyWindow(st);
 vec3 bg=night*(1.-mask)*(.88-.56*intro);
 if(note>0.){
 float glowNote=exp(-length((p-vec2(0.,.123))*vec2(5.9,5.6)));
 float haze=exp(-length((p+vec2(0.,.15))*vec2(6.,10.)));
 vec3 warmth=vec3(.23,.073,.041)*glowNote+vec3(.165,.093,.045)*haze;
 bg+=note*(night*.47+warmth);
 }
 gl_FragColor=vec4(exposed+bg*(1.-orbit.w),mask);
 }`);return{resize(u,h,d){let g=Math.floor(u*d),v=Math.floor(h*d);t.setSize(g,v),n.setSize(Math.max(1,g>>1),Math.max(1,v>>1)),s.pixel.value.set(1/g,1/v),s.ratio.value=u/h,s.detail.value=Math.min(u,h)<=600||navigator.maxTouchPoints>0?1:0},draw(u,h,d,g,v,m){s.orbit.value.set(m.turn,m.tilt,1+(h.zoom-1)*.32,m.isolate?1:0),s.level.value=d,s.intro.value=m.wings*.72,s.note.value=Oi.smoothstep(m.letter,1.8,5.3),s.birth.value=Math.min(1,Math.max(0,m.a-1),Math.max(0,(10.9-m.a)*.51)),s.life.value=g,s.flare.value=v,i.setRenderTarget(t),i.clear(),i.render(u,h),i.setRenderTarget(n),i.render(l,o),i.setRenderTarget(null),i.render(f,o)},dispose(){r.forEach(u=>u.dispose()),t.dispose(),n.dispose(),a.dispose(),l.material.dispose(),f.material.dispose()}}}function a1(i){const t=new Float32Array(53760);for(let u=0;u<17920;u++)t[3*u]=tt(),t[3*u+1]=tt(),t[3*u+2]=tt();const n=new ht;n.setAttribute("position",new Ze(t,3));const r={time:Ln,pixels:{value:1},charge:{value:0},power:{value:0},end:{value:0}},s=new Pt({uniforms:r,transparent:!0,blending:Qn,blendSrc:Cn,blendDst:Wt,blendSrcAlpha:ei,blendDstAlpha:Wt,depthWrite:!1,vertexShader:`uniform float time,pixels,charge,power,end;varying vec4 tint;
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
 gl_FragColor=vec4(tint.rgb,tint.a*(1.-smoothstep(.03,.95,d)));}`}),o=new $i(n,s);o.frustumCulled=!1,o.renderOrder=3,i.add(o);const a=[],c=[];for(let u=0;u<6;u++){const h=a.length/3;for(let d=0;d<=640;d++){a.push(d/640,u,-1,d/640,u,1);const g=h+d*2;d&&c.push(g-2,g-1,g,g,g-1,g+1)}}const l=new ht;l.setAttribute("position",new Ze(a,3)),l.setIndex(c);const f=new Qt(l,new Pt({uniforms:r,depthWrite:!1,side:rn,transparent:!0,blending:Qn,blendSrc:Cn,blendDst:Wt,blendSrcAlpha:ei,blendDstAlpha:Wt,vertexShader:`uniform float time,charge,power,end;varying vec3 ink;varying float side;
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
 }`,fragmentShader:"varying vec3 ink;varying float side;void main(){gl_FragColor=vec4(ink,pow(1.-abs(side),1.55));}"}));return f.frustumCulled=!1,f.renderOrder=3,i.add(f),(u,h,d,g,v)=>{f.visible=o.visible=h>0,r.power.value=h,r.charge.value=d,r.pixels.value=u,r.end.value=g,n.setDrawRange(0,v?9400:17920)}}function l1(i){let e=24e3,t=new ht,n=new Float32Array(e*3);for(let o=0;o<n.length;o++)n[o]=tt();t.setAttribute("position",new qt(n,3));let r={time:Ln,a:{value:0},release:{value:0},cover:{value:0},letter:{value:0},height:{value:1}};const s=new $i(t,new Pt({uniforms:r,depthWrite:!1,transparent:!0,blending:ra,vertexShader:`uniform float a,letter,time,height,release,cover;varying vec4 tint;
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
tint=vec4(col,opacity*(.39+.78*u));}`,fragmentShader:"varying vec4 tint;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(tint.rgb,tint.a*(exp(-d*3.7)+.66*(1.-smoothstep(.02,.28,d))));}"}));return i.add(s),s.frustumCulled=!1,s.renderOrder=6,(o,a)=>{var f,u;const c=((f=o.depart)==null?void 0:f.release)||0,l=((u=o.depart)==null?void 0:u.start)??o.letter;s.material.depthTest=!1,s.visible=l>1.55&&c<1&&o.cover<.9999,r.release.value=c,r.cover.value=o.cover||0,r.a.value=o.a,r.height.value=a,r.letter.value=l,t.setDrawRange(0,o.low?12500:e)}}const En=(i,e,t)=>ze(nt(i)*e,t,mt(i)*e),Wr=i=>1.83*Math.max(.015,(5.59-i)/5)**.87;function c1(i){const e=It(i),t=[],n=[],r=[],s=(E,x,_="#ffb55d",b=0)=>t.push([E,x,new lt(_).convertLinearToSRGB(),b]),o=[];let a=[],c=[];for(let E=0;E<17;E++){const x=a.length;let _=E/17,b=.48+5.23*_,L=Math.floor(24-16*_),I=tt()*Kt;for(let z=0;z<L;z++){const B=I+Kt*(z+tt()*.36)/L,W=.38+.62*(1-_),U=Wr(b)*(.83+tt()*.16),G=.45+tt()*.41,X=tt()*.36-.18,ee=tt()*.21-.1,ce=tt(),pe=.54+.42*tt(),fe=En(B+1.571,1,0),Ee=Q=>En(B+X*Q,U*Q,b+ee+W*(G*(1-Q)**1.39+.035*Q**8)),q=Ee(.68+.31*tt());q.y+=tt()*.16,q.addScaledVector(En(B,1,0),.12),s(q,.15+tt()*.225,z%7?"#ffad48":"#fff1b2",3);for(let Q=0;Q<26;Q++){let K=.08+Q*.0357,Me=Q%2?1:-1,he=Ee(K),ue=tt(),je=En(B+X*K,1,0),D=W*(.9+.18*tt()),re=je.clone().multiplyScalar(D*(.19+tt()*.104)).addScaledVector(fe,Me*D*(.41-.31*K)*(.69+tt()*.57));re.y=D*(ue*.218-.157);const se=pe*(.53+ue*.46),ie=Math.max(0,ce*.54+ue*.53+K*.35-.76)*1.43;for(let te=0;te<26;te++){let ge=te/26,ae=he.clone().addScaledVector(re,ge);ae.y+=.089*D*ge*ge;let ye=te*2.4+tt()*.42,He=D*(.094+.096*tt())*(1-.38*ge),Be=ae.clone().addScaledVector(re,.25).addScaledVector(fe,He*nt(ye)*.59).addScaledVector(je,He*.3);Be.y+=He*(mt(ye)*.64+.21+ge*.35);let R=(.007+.013*tt())*D,M=R*mt(ye),V=R*nt(ye);a.push(ae.x-M,ae.y+V,ae.z-R*.51,ae.x+M,ae.y-V,ae.z+R*.51,Be.x,Be.y,Be.z);let $=(.08+.78*K*K+.24*ge)*se*(.78+.33*tt()),le=ie*Math.max(0,mt(ye)*.53+.26+ge*.54),J=Math.exp(-ae.distanceToSquared(q)*24)*(.64+.32*tt());for(let Pe=0;Pe<3;Pe++){let _e=$*(Pe===2?1.31:.59),Le=le*(Pe===2?1.11:.46);c.push(.006+_e*.069+Le*.61,.039+_e*.423+Le*.84,.036+.313*_e+Le*.95,J*(Pe===2?.62:.27))}}}}let N=1/0;for(let z=x+1;z<a.length;z+=3)N=Math.min(N,a[z]);o.push({bottom:N-.5,end:a.length/3})}const l=new ht;l.setAttribute("position",new Ze(a,3)),l.setAttribute("pine",new Ze(c,4));const f=ft(e,l,new Pt({uniforms:{time:Ln,bloom:cs,growth:Er},side:rn,vertexShader:`uniform float time,bloom,growth;attribute vec4 pine;varying vec3 shade;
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
    }`,fragmentShader:"varying vec3 shade;void main(){gl_FragColor=vec4(shade,1.);}"})),u=[];for(let E=0;E<a.length/3;E+=6)u.push(E,E+1,E+2);const h=new dl(u,1),d=[],g=It(e);for(let E=0;E<=480;E++){let x=E/480,_=x*Kt*4.34+1.18,b=.57+x*4.84+.134*nt(2*_+1.1),L=Wr(b)+.093+.069*nt(_*3),I=En(_,L,b);d.push(I),E%3===0&&s(I.clone().add(En(_,.05,-.068)),.111,E%9?"#ffbd61":"#ffebbb",1)}Za(g,xt("#f5b85a",4,.41,!0),d,E=>.037-.024*E,(E,x,_)=>ze(0,1,0).applyAxisAngle(_,.88*nt(E*45)-.2),xt("#ffce7a",6,1,!0),560,.13);const v=It(e);for(let E=0;E<9;E++){let x=E*2.4,_=.99+E%4*.86;for(let b=0;b<29;b++){let L=x+b*.033,I=_-.27*nt(b*Math.PI/28);fn(v,di,b%4?.019:.032,...En(L,Wr(I)+.133,I).toArray())}}Rn(v,!0);const m=[];function p(E){let x=new Ni;E(x),Rn(x,!0),m.push(x)}for(let[E,x]of[lo,di,xt("#086c6c"),xt("#d5e5ff"),xt("#8fdcd7",3,.76),ut].entries())p(_=>{if(fn(_,x,1),ft(_,new br(.23,.29,.26,10),ut,0,1.045),ft(_,new xi(.16,.037,5,10),ut,0,1.24),E===4)for(let b=0;b<23;b++)fn(_,mo,.043,tt()-.5,tt()*1.36-.68,tt()*.9-.35);if(!E)for(let b=-1;b<=1;b++)ft(_,new xi(1-b*b*.018,.022,4,28),ut,0,b*.18).rotation.x=1.571});p(E=>ja(E,1.62,Nn,!1)),p(E=>{Wi(E,ut,1),Wi(E,go,.89,0,0,.22)}),p(E=>Ic(E,1.18)),p(E=>{for(let x=0;x<6;x++){let _=It(E);_.rotation.z=x*Kt/6;let b=xt("#edfcff",3,.91);Ot(_,b,.11,1.33,.115,0,.63);for(let L of[-1,1])Ot(_,b,.08,.56,.098,.18*L,.85).rotation.z=-.72*L}fn(E,di,.25)}),p(E=>{ft(E,new vl([[.02,.86],[.45,.79],[.62,.55],[.71,-.18],[.95,-.54],[1,-.68],[.91,-.74],[.82,-.58],[.2,.44]].map(x=>new be(...x)),16),ut),fn(E,lo,.26,0,-.69),ja(E,.63,Nn,!1).position.y=.81}),p(E=>{let x=new Hi([ze(0,-1.33,0),ze(0,.73,0),ze(.23,1.08,0),ze(.72,1,0),ze(.84,.57,0)]);for(let _=0;_<16;_++)kn(E,_%2?di:Nn,[0,.5,1].map(b=>x.getPointAt((_+b)/16)),.2,3)}),p(E=>eo(E,xt("#143938",5),ut));for(let E=0;E<11;E++){let x=.77+.415*E,_=Math.floor(14-E*.86);for(let b=0;b<_;b++){let L=b*Kt/_+E*2.4,I=x+tt()*.23-.1,N=(b+E*3)%4===0?[6,7,9,6,11,8,10,12][(E*5+Math.floor(b/4))%8]:Math.floor(tt()*6),z=(.082+tt()*.065)*(1-E*.033)*(N===6?1.14:1),B=En(L,Wr(I)+.074,I),W=new en;W.position.copy(B),W.rotation.set(0,L,(tt()-.5)*.65,"YXZ"),n.push({obj:W,type:N,scale:z,at:B,z:W.rotation.z,hit:-9}),s(B.clone().add(En(L-.035,z,.052)),.18,"#fff5e2",2)}}m.forEach((E,x)=>{let _=n.filter(b=>b.type===x).sort((b,L)=>b.at.y-L.at.y);for(let b of E.children){let L=new xh(b.geometry,b.material,_.length);L.instanceMatrix.setUsage(Au),L.frustumCulled=!1,e.add(L),r.push([L,_])}});for(let E=0;E<960;E++){let x=.62+4.79*tt();s(En(Kt*tt(),Wr(x)+tt()*.244,x),.048+.102*tt(),E%3?"#ffb543":"#fbeacf",E%4?0:2)}const A=Ic(e,.37,xt("#ffcb7b",3,.93));A.position.y=5.92;const S=new ht;S.setAttribute("position",new Ze(t.flatMap(E=>E[0].toArray()),3)),S.setAttribute("data",new Ze(t.flatMap(E=>[E[1],E[3]]),2)),S.setAttribute("color",new Ze(t.flatMap(E=>E[2].toArray()),3));const y={value:800},P=new Pt({uniforms:{time:Ln,bloom:cs,growth:Er,res:y},transparent:!0,blending:Qn,blendSrc:Cn,blendDst:Wt,blendSrcAlpha:ei,blendDstAlpha:Wt,vertexColors:!0,depthWrite:!1,vertexShader:`uniform float time,bloom,growth,res;attribute vec2 data;varying vec4 tint;varying float mode;
void main(){float seed=position.x*42.+position.y*31.;mode=data.y;vec3 p=position;
float f=.74+.31*sin(time*(1.7+sin(seed))+seed);
if(mode==1.)f+=.56*pow(.5+.5*cos(p.y*6.-time*4.),6.);
if(mode==2.)f=pow(.5+.5*sin(time*2.+seed),16.);
vec4 mv=modelViewMatrix*vec4(p,1.);mv.z+=mode==3.?.069:.019;gl_Position=projectionMatrix*mv;
gl_PointSize=data.x*res*1.45/(-mv.z)*(1.+f*.38);
tint=vec4(color,.94*f*bloom*smoothstep(.48,.91,growth-p.y));}`,fragmentShader:`varying vec4 tint;varying float mode;
void main(){vec2 a=abs(gl_PointCoord-.5)*2.;float r=length(a);float f=exp(-r*5.2)*1.26+1.-smoothstep(.043,.16,r);if(mode>2.5)f=.75*exp(-r*3.7)+.82*(1.-smoothstep(.025,.06,r));
if(mode>1.5&&mode<2.5)f+=2.*exp(-min(a.x,a.y)*49.)*max(0.,1.-r);
gl_FragColor=vec4(tint.rgb+vec3(.12,.27,.37)*(1.-smoothstep(.05,.13,r)),min(1.,f)*tint.a*(1.-smoothstep(.7,1.,r)));}`}),T=new $i(S,P);T.renderOrder=4,e.add(T);function C(E,x,_){!!l.index!==_&&l.setIndex(_?h:null),y.value=x;let b=Er.value,L=0;for(const N of o)b>N.bottom&&(L=N.end);l.setDrawRange(0,_?Math.ceil(L/6)*3:L),f.visible=L>0;for(let[N,z]of g.children.entries()){let B=Math.min(1,Math.max(0,(b-1.14)/4.9)),W=z.geometry.index.count;z.geometry.setDrawRange(0,B===1?W:Math.floor(B*(N?W:560*10*6)/6)*6)}v.visible=b>4.62;const I=.68+.32*Oi.smoothstep(b,4.62,6.15);v.scale.set(I,1,I);for(let N of n){if(b<=N.at.y+.12)continue;let{obj:z,at:B,scale:W,z:U}=N,G=E-N.hit,X=G>2?0:Math.exp(-3*G);z.rotation.z=U+.035*nt(E+B.x*7)+X*(N.type===10?1:.6)*nt(15*G),z.scale.setScalar(W*Math.max(1e-5,Oi.smoothstep(b-B.y,.12,.82))*(1+X*.4)),z.updateMatrix()}for(let[N,z]of r){let B=0;for(;B<z.length&&z[B].at.y+.12<b;)N.setMatrixAt(B,z[B].obj.matrix),B++;N.count=B,N.visible=B>0,B&&(N.instanceMatrix.needsUpdate=!0)}A.rotation.y=.4*nt(.83*E)}return{tree:e,top:A,items:n,update:C,needles:f}}function f1(i){let e=It(i),t=It(e);for(let[s,o,a,c,l]of[[-1.44,.53,.31,xt("#113739",5),ut],[-1.13,1,.214,xt("#652526",5),ut],[1.15,.65,.32,xt("#062433",5),ut],[1.48,.9,.202,xt("#15433a",5),Nn],[.75,1.13,.221,xt("#640f18",4),ut],[-.55,1.35,.18,ut,Nn]]){let f=eo(t,c,l);f.root.position.set(s,a*.8,o),f.root.rotation.y=s*.55,f.root.scale.setScalar(a)}ft(t,new br(.119,.23,1.58,16),xt("#573a29",5),0,.79);for(let s=0;s<10;s++){let o=1.47+.37*s,a=.16+.123*(.5+.5*nt(s*7.48)),c=eo(t,xt(["#113846","#142c31","#6a1a21","#976327"][s%4],5),s%2?ut:Nn);c.root.position.copy(En(o,1.63+.14*mt(s*4),a*.8)),c.root.rotation.y=o+.17*mt(s),c.root.scale.setScalar(a)}for(let s of[-1,1])for(let o of[-1,1]){let a=It(t,s*1.02,0,o*1.45);Ot(a,mo,.178,.245,.18,0,.155);for(let c of[-.09,.09])for(let l of[-.09,.09])Ot(a,ut,.02,.29,.02,c,.155,l);if(ft(a,new br(.056,.18,.145,4),lo,0,.35).rotation.y=.785,o>0)for(let c=0;c<3;c++){let l=It(t,s*(.44+.12*c),.07,1.56+tt()*.2);for(let f=0;f<16;f++)fn(l,xt("#985349"),.032,.046*nt(f*2.4),f*.009,.046*mt(f*2.4)).scale.y=.047}}let n=It(t,-.71,.165,1.7);fn(n,di,.167),fn(n,di,.124,0,.215);for(let s of[-1,1])fn(n,xt("#2d1727"),.016,s*.045,.228,.111);fn(n,lo,.024,0,.19,.12),ft(n,new xi(.113,.033,7,22),Nn,0,.124).rotation.x=1.57,ft(n,new br(.077,.1,.118),Nn,0,.362),fn(n,di,.039,0,.44),Rn(t,!0);let r=eo(e,xt("#641021",4),ut);return r.root.position.set(0,.232,1.75),r.root.rotation.y=-.16,r.root.scale.setScalar(.3),Wi(r.base,ut,.465,0,-.11,1.04),Wi(r.base,go,.38,0,-.105,1.17),Rn(r.base,!0),Rn(r.lid,!0),{base:e,secret:r}}const Bn=i=>Math.max(0,Math.min(i,1)),ne=(i,e,t)=>{let n=Bn((t-i)/(e-i));return n*n*(3-2*n)};function u1(i,e){let t=new kg({canvas:i,alpha:!0,antialias:!1,powerPreference:"high-performance"}),n=new gh,r=new _n(39.31,1,.1,60),s=It(n),o=Kg(n),{tree:a,top:c,items:l,update:f,needles:u}=c1(s),{base:h,secret:d}=f1(s);const g=Qg(o),v=s1(n,u,o),m=ze(),p=l1(n),A=a1(s),S=n1(n);let y=ft(n,new gi(40,40),new oo({color:198172,transparent:!0,depthTest:!1,depthWrite:!1}));y.frustumCulled=!1,y.renderOrder=5;let P=document.createElement("canvas");P.width=P.height=128;let T=P.getContext("2d"),C=T.createRadialGradient(64,64,0,64,64,64);C.addColorStop(0,"#190925ef"),C.addColorStop(1,"#180e3200"),T.fillStyle=C,T.fillRect(0,0,128,128);const E=new oo({map:new sf(P),transparent:!0,depthWrite:!1});for(let[K,Me,he]of[[0,1.9,.72],[.9,1.35,1.03],[-1.19,1.32,1.23],[-.56,1.67,.69],[1.5,.91,.8],[0,.45,3.9]]){let ue=ft(h,new gi(he,.19+he*.086),E,K,0,Me);ue.renderOrder=-2,ue.rotation.x=-Math.PI/2,ue.scale.y=3.9}let x=Wi(n,go,1);const _=o1(t,e),b=t1(n);t.autoClear=!1;const L=new Pn(1,1),I=ft(n,new gi(2,2),new Pt({uniforms:{picture:{value:L.texture}},vertexShader:"varying vec2 q;void main(){q=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"uniform sampler2D picture;varying vec2 q;void main(){gl_FragColor=texture2D(picture,q);}",depthTest:!1,depthWrite:!1}));I.visible=!1,I.frustumCulled=!1,I.renderOrder=-100;let N=!1;function z(){N=!1}i.addEventListener("webglcontextrestored",z);let B,W,U;const G=ze(),X=ze(),ee=ze();function ce(K,Me,he){B=K,W=Me,U=he,r.aspect=K/Me,_.resize(K,Me,he),z(),L.setSize(Math.floor(K*he),Math.floor(Me*he)),t.setDrawingBufferSize(K,Me,he)}const pe=(K,Me)=>{let he=K.clone();return Me&&he.applyMatrix4(Me.matrixWorld),he.project(r),[(he.x+1)*B/2,(1-he.y)*W/2,he.z]},fe=ze();function Ee(K,Me=null){var Xe,F,ve,Se;let{t:he,a:ue,turn:je,zoom:D,letter:re,show:se,hold:ie,fly:te}=K;Ln.value=he;let ge=ne(.24,1.62,ue),ae=ne(.71,2.41,ue),ye=ne(1.51,3.41,ue),He=ne(9.9,14,ue),Be=ne(0,2,((Xe=K.depart)==null?void 0:Xe.start)??re)*(1-(((F=K.depart)==null?void 0:F.pull)||0)),R=ne(1.7,4.5,((ve=K.depart)==null?void 0:ve.start)??re)*(1-(((Se=K.depart)==null?void 0:Se.pull)||0));const M=K.depart?ne(0,4,K.depart.start)*Math.sin(Math.PI*K.depart.pull)**2:0;let V=ne(0,2,se)*(1-ne(19,22,se)),$=ne(9.85,10.32,ue),le=Math.min(1,r.aspect/.446),J=D*(1+((.18-.175*(1-ne(.52,1.19,r.aspect)))*ne(2.5,6.94,ue)-.081*ne(1.1,2.87,ue)*(1-ne(4,6,ue)))*(1-He)+Be*.65+M*.042-R*.59-V*.28)*le;const Pe=K.demo>=0?K.demo:K.show>0?K.show-1:K.t-K.surge;K.wings=ne(.05,1.52,Pe)*(1-ne(4.03,6.7,Pe))*(1-Be),J*=1-K.wings*(.028+.292*(1-ne(.42,1.32,r.aspect)));const _e=ne(1.83,3.98,ue)*(1-ne(4.03,5.99,ue)),Le=ne(1.2,3.85,ue)*(1-ne(4.02,6.68,ue)),Ue=ne(4.03,4.65,ue)*(1-ne(4.65,6.4,ue));J*=1+.079*_e-.088*Ue,r.zoom=J,r.updateProjectionMatrix(),r.position.set(0,2.95+1.61*ne(1.11,3.38,ue)*(1-ne(4.15,6.35,ue))-.02*ne(5.18,6.38,ue)*(1-ne(6.6,8,ue))-.96*Be+.92*R+M*.11+1.08*V,14);const me=(K.tilt||0)+.226*Le,Ae=-je-.204*Le+.064*ne(4.26,6.4,ue)*(1-ne(6.4,9.66,ue));G.set(0,r.position.y,0),r.position.set(14*nt(Ae)*mt(me),G.y+14*nt(me),14*mt(Ae)*mt(me)),r.lookAt(G),r.updateMatrixWorld(),r.getWorldDirection(X),y.position.copy(r.position).addScaledVector(X,2),y.quaternion.copy(r.quaternion),ee.set(-1.19*nt(je),0,1.19*mt(je));let Oe=o.root;Oe.visible=ue<3.6,Oe.rotation.set(.282+.031*nt(he*.78),-.324+.13*nt(.61*he),-.04+.026*nt(he*1.27)+.009*nt(ue*18)*nt(Math.min(1,ue)*Math.PI)),Oe.position.set(0,2.727+.074*nt(he*1.66)-ye*1.84,0),Oe.scale.setScalar(1.155*(1-.205*ye)*Math.min(1,r.aspect/.41)),o.lid.position.set(-ae*1.94,.68+ge*1.96-.71*ne(1.61,2.62,ue),-ae*1.48),o.charge.value=ne(.07,.83,ue),g(ue,W*U),o.lid.rotation.set(-ae*.47,ae*.64,ae*.65),o.knot.scale.set(1+.046*ge,1-.06*ge,1+.064*ge),o.knot.rotation.y=.073*ge,Er.value=(ue-5.77)*1.6,cs.value=(.56+.44*$+.72*Math.exp(-Math.abs(ue-10.24)*2)+K.flare)*(1-.58*Be)*(1-.19*K.wings*(1-ne(.55,1.12,r.aspect))),a.visible=ue>5.72,a.rotation.y=(1-ne(5.44,10.24,ue))*-1.21,h.visible=ue>5.84,h.position.y=-.1*(1-ne(5.84,7.38,ue)),h.scale.setScalar(Math.max(.001,ne(5.84,7.38,ue))),d.lid.position.y=.68+ne(1.58,2.57,re)*1.62,d.lid.rotation.z=ne(1.58,2.57,re)*-.78,c.visible=ue>8.96,c.scale.setScalar(.37*ne(8.96,10.22,ue));const Ie=!Me&&R===1;if(Ie||(N=!1),!N&&a.visible&&f(he,W*U,!!K.thinBranches),c.rotation.y-=je,d.root.rotation.y=-.16,S(K,W*U,r,1-R),x.visible=!!(ie||te),x.visible){let[Re,de,oe]=te||ie;x.position.set((Re-B/2)*8.54/W/J,r.position.y-(de-W/2)*8.54/W/J,2),x.scale.setScalar(.255*oe/J),x.position.set((Re-B/2)*8.55/W/J,-(de-W/2)*8.55/W/J,-12).applyMatrix4(r.matrixWorld),x.quaternion.copy(r.quaternion),x.rotateY(nt(he*3)*.74)}y.material.opacity=R*.86,y.visible=R>0,p(K,W*U),Oe.updateMatrixWorld(),v(K,W*U,r,m.set(0,.53,.3).applyMatrix4(Oe.matrixWorld),a.rotation.y),A(W*U,ne(8.35,10.68,ue)*(1-R),K.flare*1.8+Math.exp(-Math.abs(ue-10.27)*1.9),Er.value,K.low);const we=pe(ee)[1]/W;if(b(K,W*U,r.aspect,.805+.43*(we-.82)*ne(4.2,6.5,ue)),Me){I.visible=re>0,s.visible=!0,t.setRenderTarget(Me),t.clear(),t.render(n,r);return}if(Ie&&!N&&(s.visible=!0,t.setRenderTarget(L),t.clear(),t.render(s,r),N=!0),s.visible=!Ie,I.visible=Ie,_.draw(n,r,1-we,ne(5,7,ue)*(1-R),K.flare,K),K.star=pe(fe,c),K.gift=pe(ze(0,0,1.24),d.root),K.giftVisible=mt(je)>.12,K.giftVisible||(K.gift=[-1e4,-1e4]),K.seam=pe(ze(0,.53,.3),Oe),K.lamps=[-1,1].flatMap(Re=>[1,-1].map(de=>pe(ze(Re*1.02,.16,de*1.45)))).filter(Re=>Re[2]<.9892),K.charm=pe(ze(0,-.677,1.268),o.lid),K.center=pe(ze(0,3,0)),K.base=pe(fe),K.obj=l,K.tree=a,ue>=13&&re<.02)for(let Re of l)Re.screen=pe(Re.at,a)}function q(){for(let K of[n])K.traverse(Me=>{var he,ue;(he=Me.geometry)==null||he.dispose(),(ue=Me.material)==null||ue.dispose(),Me.isInstancedMesh&&Me.dispose()});o.foil.dispose(),i.removeEventListener("webglcontextrestored",z),L.dispose(),_.dispose(),t.dispose()}function Q(K){const Me=new Pn(48,96,{samples:Math.min(4,t.capabilities.maxSamples),resolveDepthBuffer:!1}),he=U;try{U=96/W;for(const[ue,je=0]of[[1.8],[4.45],[7.4],[9.76],[10.85],[14,3.5]])Ee({...K,t:1,a:ue,letter:je,festival:ue-7.89,surge:ue>10?0:-20},Me)}finally{U=he,t.setRenderTarget(null),Me.dispose()}}return{render:Ee,resize:ce,dispose:q,renderer:t,prepare:Q}}const{sin:_t,cos:Lt,random:Dt,PI:wr,pow:ta}=Math,Zn=2*wr,Ja="#ff78ad",co="#ffd089",fs="#fff4ef",wf="#6becff";function Tf(i,e=!1){let t=document.createElement("canvas");t.width=t.height=128;let n=t.getContext("2d"),r=n.createRadialGradient(64,64,0,64,64,64);for(let[s,o]of[[0,fs],[.045,i],[.23,i+"66"],[.6,i+"1a"],[1,i+"00"]])r.addColorStop(s,o);if(n.fillStyle=r,n.fillRect(0,0,128,128),e){n.translate(64,64),n.fillStyle="#fffadc";for(let s=0;s<4;s++)n.rotate(wr/2),n.beginPath(),n.moveTo(-3,0),n.lineTo(0,s%2?64:46),n.lineTo(3,0),n.fill()}return t}let Zs=[co,Ja,fs,wf].map(i=>Tf(i)),h1=Tf(co,!0),fo=document.createElement("canvas");fo.width=fo.height=64;let wn=fo.getContext("2d");wn.translate(32,32);wn.strokeStyle=fs;wn.lineWidth=2;for(let i=0;i<6;i++)wn.rotate(wr/3),wn.beginPath(),wn.moveTo(0,0),wn.lineTo(0,30),wn.moveTo(-8,23),wn.lineTo(0,14),wn.lineTo(8,23),wn.stroke();function d1(i,e,t,n){let r=e.getContext("2d"),s=t.getContext("2d"),o=r,a,c,l,f=0;const u=Array.from({length:1100},(b,L)=>[Dt(),Dt(),Dt(),Dt(),L]),h=[],d=[],g=[],v=[],m=[];function p(b,L,I,N=0,z=1){z<=.005||I<.25||(o.globalAlpha=Bn(z),o.drawImage(N===4?h1:Zs[N],b-I,L-I,2*I,2*I))}function A(b,L,I){a=b,c=L,l=Math.min(c,a*2.12);for(let N of[e,t])N.width=b*I,N.height=L*I,N.getContext("2d").setTransform(I,0,0,I,0,0)}function S(b,L,I=3){for(let N=0;N<I;N++){let z=Dt()*Zn,B=(I>5?31:7)+Dt()*(I>5?93:26);h.push({x:b,y:L,vx:Lt(z)*B,vy:_t(z)*B,life:Dt()*.85+.29,t:i.t,j:Dt()})}h.length>440&&h.splice(0,h.length-440)}function y(b,L){d.push({x:b,y:L,t:i.t}),S(b,L,40)}function P(b){for(let L=0;L<b;L++)v.push([i.t+Dt()*b*.09,a*(.28+.99*Dt()),c*Dt()*.33,.48+Dt()*.78])}function T(b,L,I,N=0,z=.14){const B=[];for(let W=0;W<146;W++){let U=Zn*W/146,G=.54+Dt()*.55,X=(b===1?1.09:1)*G,ee=0,ce=Dt()-.5;(b===0||b===5)&&(X=b===5&&W%2?.68:.99,ee=W%9?1:2),b===2&&(X*=.35+.7*Dt(),ee=W%3?0:2),b===3&&(X*=.38+.32*(W%3),ee=W%3?0:1),b===4&&(X*=.3+Dt()*.9,ee=W%2?3:2);let pe=_t(U)*X,fe=Lt(U)*X;(b===0||b===5)&&(pe=_t(U)**3*X,fe=-(13*Lt(U)-5*Lt(2*U)-2*Lt(3*U)-Lt(4*U)+2)*X/16),B.push([pe,fe,ee,Dt(),ce])}g.push({kind:b,x:L,y:I,size:z,start:i.t+N,dots:B,phase:0})}function C(b){const L=i.t-b.start,I=L-.74,N=b.size*l,z=a*b.x,B=c*b.y;if(L<0)return;if(b.phase||(n.fx("launch"),b.phase=1),I<0){for(let G=0;G<18;G++){let X=Bn(L/.74-G*.012);p(z+10*_t(X*wr),B+c*.55*(1-X)**2,6-G*.21,0,1-G/18)}return}b.phase===1&&(b.phase=2,n.fx("boom",b.kind));const W=b.kind===4?3:b.kind===5||b.kind===0?1:0;if(p(z,B,N*1.7,W,Math.exp(-I*3.85)),p(z,B,N*.43,4,Math.exp(-I*7.2)),I<1.9)for(let G=0;G<52;G++){let X=G/52,ee=u[G][0],ce=N*(.06+.75*ee)*(.51+X*.86);o.globalAlpha=(.045+.18*ee)*(1-X)*(1-ne(.14,1.9,I)),o.drawImage(Zs[W],z-ce*.5,c*(.705+X*.272),ce,c*.023)}let U=i.low?2:i.a<14?4:6;for(let[G,X,ee,ce,pe]of b.dots){let fe=1-ne(.53+ce*.34,1.53+ce*.97,I);if(fe){if(b.kind!==5&&b.kind!==0){o.lineWidth=(.43+.66*ce)*Math.min(1.5,l/760),o.strokeStyle=[co,Ja,fs,wf][ee];let Ee=(.21+.36*ce)*(b.kind===1?1.45:1),q=b.kind===1?.27:.108,Q=i.low?3:i.a<14?4:6,K,Me;for(let he=0;he<=Q;he++){let ue=Math.max(0,I-Ee*he/Q),je=N*(1-Math.exp(-3*ue))*(1+.26*pe),D=z+je*G,re=B+je*X+N*q*ue*ue;he>0&&ue>0&&(o.globalAlpha=fe*(.39+.44*ce)*(1-(he-.7)/Q),o.beginPath(),o.moveTo(K,Me),o.lineTo(D,re),o.stroke()),K=D,Me=re}}for(let Ee=0;Ee<U;Ee++){let q=Math.max(0,I-Ee*.126/U),Q=(1-Math.exp(-3*q))*N*(1+.26*pe),K=z+Q*G,Me=B+Q*X+N*q*q*(b.kind===1?.27:.108);p(K,Me,(Ee===0?5.5:2.5)*(.76+ce*.6),ee,(1-Ee/U)*fe*(.72+.26*Lt(12*q+56*ce))),!Ee&&ce>.949&&p(K,Me,10,4,fe)}}}}function E(b){let L=document.createElement("canvas");L.width=650,L.height=175;let I=L.getContext("2d");I.font="130px Vibes,serif",I.textAlign="center",I.fillText(b,325,126,603);let N=I.getImageData(0,0,650,175).data;m.length=0;for(let z=0;z<175;z+=2)for(let B=0;B<650;B+=2)N[(z*650+B)*4+3]>60&&m.push([B/650-.5,z/650-.13,Dt()-.5,Dt(),Dt()])}let x=-10;function _(b){let{a:L,t:I,letter:N,show:z,hold:B}=i;if(f+=b*(1-.81*ne(0,2,N)),b===0||!i.mobile||I-x>1/20||v.length||g.length){x=I,o=s,o.clearRect(0,0,a,c),o.globalCompositeOperation="lighter";for(let[U,G,X,ee,ce]of u){if(ce>(i.low?185:730))break;let pe=X**5*2+.68;p(U*a,G*c*.73,ce%43?pe*1.7:pe*6,ce%43?2:4,.29+.28*_t(ee*35+I*(1+X)))}for(let U of g)C(U);for(;g.length&&I-g[0].start>3.4;)g.shift();(L===0||L>10)&&Dt()<b*.19&&P(1);for(let[U,G,X,ee]of v){let ce=(I-U)*ee;if(!(ce<0||ce>1.35))for(let pe=0;pe<45;pe++){let fe=ce-pe*.006;p(G-fe*l*.59,X+fe*.24*l,pe?3:11,pe?2:4,(1-pe/45)*ne(0,.15,ce)*(1-ne(.53,1.2,ce)))}}for(;v.length&&I-v[0][0]>5;)v.shift()}o=r,o.clearRect(0,0,a,c),o.globalCompositeOperation="lighter";for(let[U,G,X,ee,ce]of u){if(ce>(i.low?151:440))break;let pe=f*(.014+.064*X)+G,fe=c*(pe%1.07-.035),Ee=(U*a+l*(.027*_t(1.7*pe+12*ee)+.024*_t(f*.71+ee*7))+a)%a,q=(.13+.41*ee)*(.64+.36*_t(15*G+I));if(ce%83===1){o.save(),o.translate(Ee,fe),o.rotate(I*.43+X*4),o.globalAlpha=q*.72;let Q=4+9*ee;o.drawImage(fo,-Q,-Q,2*Q,2*Q),o.restore()}else ce%11===0?p(Ee,fe,7+16*X,ce%2?0:3,q*.38):(o.fillStyle=ce%4?fs:co,o.globalAlpha=q,o.beginPath(),o.arc(Ee,fe,.27+X*1.02,0,Zn),o.fill())}for(let U=0;U<(i.low?85:175);U++){let[G,X,ee,ce]=u[U],pe=G*Zn+.12*I,fe=(X+I*(.032+ce*.024))%1,Ee=l*(.045+.203*ee);p(a/2+Ee*_t(pe+fe*4),c*.79-fe*l*.57,(U%8?3.8:11)*(.54+ee),U%8?2*(U%2):4,_t(wr*fe)*(.45+.4*_t(I*2+G*88)))}if(i.flat&&L>2.85&&L<5.6){let U=ne(2.85,3.92,L)*(1-ne(4.66,5.6,L));for(let G=0;G<3;G++)for(let X=0;X<168;X++){let ee=X/168,ce=G*Zn/3+ee*8.2+1.85*L,pe=l*(.01+.293*ee);p(a*.5+Lt(ce)*pe,c*.5-_t(ce)*pe*.63,(G===1?7:5)*(.59+ee),G,U*.36*(.65+.35*Lt(ee*27-L*6)))}p(a*.5,c*.5,l*.171,3,U)}if(L<3.8){let U=1-ne(1.49,2.69,L),[G,X]=i.seam;p(G,X,l*(.19+.24*ne(.3,1.8,L)),0,U*(.018+.36*ne(.17,1.33,L))),p(G,X,l*.49,3,U*(.037+.028*_t(I*2))),p(i.charm[0]-l*.011,i.charm[1]-l*.009,18,4,U*(.25+.66*ta(.5+.5*Lt(I*2.17),5)));for(let ee=0;ee<140;ee++){let ce=(ee/140+.15*I)%1,pe=Zn*ce;p(a/2+.204*l*Lt(pe),c*.514+l*(.065*_t(pe)-.08*Lt(pe))+_t(ee*18)*4,2+ee%4,ee%6?0:2,U*(.39+.3*_t(6*pe))*ne(.12,.52,_t(pe)))}}if(L>8.9&&N<3.4){let[U,G]=i.star,X=ne(8.91,10.17,L)*(1-ne(.4,2.86,N)),ee=Math.exp(-Math.abs(L-10.19)*4);if(L<10.5)for(let fe=0;fe<52;fe++){let Ee=ne(8.91,10.17,L-fe*.01);p(U+l*.42*(1-Ee),G-c*.36*(1-Ee)+.12*c*_t(Ee*wr),fe?6:33,fe?0:4,(1-fe/52)*(1-X))}p(U,G,l*(.143+.23*ee),0,X*(.66+.29*_t(I*2))),p(U,G,l*.048,4,X*.94);let ce=X*(.34+.19*Lt(I*2)+.26*i.flare);if(o.globalAlpha=ce,o.drawImage(Zs[0],U-l*.215,G-l*.0035,l*.43,l*.007),o.globalAlpha=ce*.75,o.drawImage(Zs[0],U-l*.13,G-l*.009,l*.26,l*.018),L<12.9&&L>10.17){let fe=(L-10.17)/2.73;o.save(),o.translate(a/2,i.base[1]),o.scale(1,.117),W(0,0,l*.59*fe,.79*(1-fe)),W(0,0,l*.56*fe,.43*(1-fe)),o.restore()}for(let fe=0;fe<16;fe++)p(U+Lt(fe*4+I)*l*.055,G+_t(fe*4+I)*l*.019,2.8,0,X);if(L>10.16&&L<11.82){let fe=(L-10.16)/1.66;W(U,G,l*.44*fe,1-fe);for(let Ee=0;Ee<170;Ee++){let[q,Q,K]=u[Ee];p(U+l*.4*fe*q*Lt(Ee),G+l*.4*fe*q*_t(Ee)+fe*fe*60,3+6*Q,Ee%2,1-fe)}}L>10&&L<11.43&&p(U,G+l*(L-10)*.49,l*.25,0,_t((L-10)*2.19)*.76);let pe=ne(9,11,L)*(1-ne(.4,2.86,N));p(i.gift[0],i.gift[1],l*.067,1,pe*(.53+.28*_t(I*3))),p(i.gift[0]-7,i.gift[1]-7,12,4,pe*ta(.5+.5*_t(I*3),4));for(let[fe,Ee]of i.lamps)p(fe,Ee,38,0,pe*.82)}function W(U,G,X,ee){o.strokeStyle="#ffd9b7",o.lineWidth=1.25,o.globalAlpha=Bn(ee),o.beginPath(),o.arc(U,G,X,0,Zn),o.stroke()}if(!i.tree&&N>1.6){let U=ne(1.6,4.6,N);for(let G=0;G<820;G++){let[X,ee,ce]=u[G],pe=Zn*X,fe=(.5+.5*ta(ee,.31))*l*.155;p(a*.5+_t(pe)**3*fe*U,c*.82*(1-U)+U*(c*.33-fe*(13*Lt(pe)-5*Lt(2*pe)-2*Lt(3*pe)-Lt(4*pe)+2)/16),2+ce*4,1,U*.68)}}if(B){let[U,G,X]=B;W(U,G,30*X,.64*X);for(let ee=0;ee<95;ee++){let[ce,pe,fe]=u[ee],Ee=(1-X)*l*.23*pe+24,q=ce*Zn+4*I;p(U+Ee*Lt(q),G+Ee*_t(q),4+fe*4,ee%2,X)}}i.fly&&p(i.fly[0],i.fly[1],57,1,.85);for(let U of d){let G=I-U.t;G<1&&W(U.x,U.y,75*G,1-G)}for(;d.length&&I-d[0].t>1;)d.shift();for(let U of h){let G=I-U.t,X=1-G/U.life;if(X<0)continue;let ee=U.x+G*U.vx,ce=U.y+U.vy*G+54*G*G;p(ee,ce,12*X,U.j>.8?4:U.j<.5?3:0,X),U.j<.042&&i.hold&&(o.fillStyle=Ja,o.font="14px serif",o.fillText("♥",ee,ce))}for(;h.length&&I-h[0].t>1.2;)h.shift();if(z>13&&z<21){let U=1-ne(18.7,21,z),G=Math.min(.95*a,c*.69);for(let[X,ee,ce,pe,fe]of m){let Ee=ne(13+pe,16.17+pe*.77,z),q=a/2+G*X+ce*a*(1-Ee),Q=.181*c+ee*G+c*(1-Ee)*(fe-.18)*.73;p(q,Q,(1.6+fe*2.62)*G/425,fe>.987?4:pe>.2?0:2,U*(.54+.32*Lt(9*I+ce*6))*Ee)}}}return{render:_,resize:A,trace:S,meteor:P,shell:T,wave:y,words:E,reset(){g.length=v.length=d.length=h.length=0}}}function p1(i){if(!window.AudioContext&&!window.webkitAudioContext){let E=function(){C=!0,T.play().catch(()=>{C=!1})},T=new Audio(i||"./miracle.mp3"),C=!1;return T.loop=!0,{unlock:E,get on(){return C},fx(){},restart(){T.currentTime=0},soft(x){T.volume=x},mute(){T.pause(),C=!1},pause(){T.pause()},resume(){C&&E()},dispose(){T.pause()}}}let e,t,n,r,s,o,a=!1,c=0,l=0,f,u=i?new Audio(i):null;const h=[[50,57,62,66,69],[47,54,59,62,66],[43,50,55,59,62],[45,52,57,61,64],[42,49,54,57,61],[40,47,52,55,59]],d=[0,1,2,3,0,4,2,3,1,4,2,0,5,1,2,3,0,2,1,3,4,1,5,3,2,3,0,1,5,3,0,0],g=[[74,0,76,78,0,81],[83,0,81,78,0,74],[79,0,78,76,74,71],[73,0,0,69,0,0],[74,0,76,78,81,86],[85,0,81,78,0,76],[74,0,71,67,0,74],[76,0,0,0,0,81],[83,81,78,74,0,78],[81,0,76,73,0,69],[71,74,79,83,0,81],[78,0,0,74,0,69],[71,0,74,76,0,79],[78,0,74,71,69,66],[67,71,74,79,0,78],[76,0,0,0,69,73]];function v(T,C,E,x,_=.009){let b=e.createGain();return b.connect(T),b.gain.setValueAtTime(1e-5,C),b.gain.linearRampToValueAtTime(x,C+_),b.gain.exponentialRampToValueAtTime(1e-5,C+E),b}function m(T,C,E=.09,x=2.9,_="bell",b=n){let L=440*2**((T-69)/12),I=_==="bow"?[[1,1],[1.003,.39],[2,.11],[3,.046]]:_==="bell"?[[1,1],[2.002,.22],[3.01,.057],[4.16,.025]]:[[1,1],[2,.25],[3.002,.11]];for(let[N,z]of I){let B=e.createOscillator(),W=_==="bow"?x:x/N**.69;B.frequency.value=L*N,B.connect(v(b,C,W,E*z,_==="bow"?.72:.012)),B.start(C),B.stop(C+W+.05)}}function p(T,C,E,x,_=T,b=.01,L=.7,I=t){let N=e.createBufferSource(),z=e.createBiquadFilter();N.buffer=s,N.loop=!0,z.type="bandpass",z.Q.value=L,z.frequency.setValueAtTime(T,C),z.frequency.exponentialRampToValueAtTime(_,C+E),N.connect(z),z.connect(v(I,C,E,x,b)),N.start(C),N.stop(C+E+.05)}function A(){if(!(!a||e.state!=="running"||u))for(l<e.currentTime&&(l=e.currentTime+.035);l<e.currentTime+.36;){let T=Math.floor(c/6)%32,C=c%6,E=h[d[T]],x=g[T%16][C];if(x&&m(x+(T>=16&&C===3?12:0),l,.085,3.95),m(E[[0,1,3,2,4,1][C]],l+.019,C?.045:.08,3.7,"piano"),!C){for(let _=1;_<4;_++)m(E[_],l,.022,5.4,"bow");T%4===0&&(p(560,l,10,.034,184,2,1,n),m(E[2]+24,l,.026,5))}T>15&&C%3===0&&p(7600,l,.53,.016,5100,.04,1,n),l+=.42,c++}}function S(){e=new(window.AudioContext||window.webkitAudioContext),t=e.createGain(),t.gain.value=.68,t.connect(e.destination),n=e.createGain(),n.connect(t),r=e.createConvolver();let T=e.createBuffer(2,Math.floor(e.sampleRate*2.1),e.sampleRate);for(let x=0;x<2;x++){let _=T.getChannelData(x);for(let b=0;b<_.length;b++)_[b]=(Math.random()*2-1)*(1-b/_.length)**3}r.buffer=T;let C=e.createGain();C.gain.value=.28,n.connect(r),r.connect(C),C.connect(t),s=e.createBuffer(1,e.sampleRate,e.sampleRate);let E=s.getChannelData(0);for(let x=0;x<E.length;x++)E[x]=Math.random()*2-1;u&&(u.loop=!0,o=e.createMediaElementSource(u),o.connect(n),u.onerror=()=>{u=null}),f=setInterval(A,110)}function y(){try{e||S(),a=!0,e.resume().then(A),u&&u.play().catch(()=>{u=null,A()}),t.gain.setTargetAtTime(.68,e.currentTime,.03)}catch{a=!1}}function P(T,C=0){if(!a)return;let E=e.currentTime+.007;if(T==="launch")p(470,E,.82,.056,2740,.28,2);else if(T==="boom")p(132,E,1.41,.47,52,.02),p(2800,E+.11,1.4,.044,840,.06),m([86,81,78,83,74,90][C],E,.042);else if(T==="paper")for(let x=0;x<4;x++)p(3600-x*460,E+x*.11,.44,.069,790,.066);else if(T==="open")p(1800,E,.9,.09,450,.11),p(274,E+.48,2,.14,2100,.83),[62,69,74,78,81,86,90].forEach((x,_)=>m(x,E+.66+_*.17,.075));else if(T==="gather")p(360,E,1.47,.093,3520,.89,1.12),m(69,E+.025,.046,2.84,"bow"),m(81,E+.32,.034,2.39,"bow");else if(T==="pulse")p(164,E,1.83,.34,47,.052,.91),p(2900,E+.038,1.49,.058,480,.152),[50,62,69,81,86].forEach((x,_)=>m(x,E+_*.054,.061,3.84,"piano"));else if(T==="shine")[62,69,74,78,81,86,93].forEach((x,_)=>m(x,E+_*.052,.066,4.3));else{let x=[78,81,83,86,90,74][C%6];m(x,E,.089),m(x+(C%2?7:12),E+.124,.04)}}return{unlock:y,fx:P,get on(){return a},soft(T,C=.58){e&&n.gain.setTargetAtTime(T,e.currentTime,C)},restart(){c=0,e&&(l=e.currentTime+.03),u&&(u.currentTime=0)},mute(){a=!1,e==null||e.suspend(),u==null||u.pause()},pause(){e==null||e.suspend(),u==null||u.pause()},resume(){a&&y()},dispose(){clearInterval(f),u==null||u.pause(),e==null||e.close()}}}const $e=i=>document.getElementById(i),Tt=window.gift,Ht=$e("gl"),st=p1(Tt.music),us=i=>i.split("{她}").join(Tt.her).split("{我}").join(Tt.me);function Yr(i,e){$e(i).textContent!==e&&($e(i).textContent=e)}document.title=Tt.title;for(let i of["title","description","image"])document.querySelector('meta[property="og:'+i+'"]').content=i==="image"?new URL(Tt.cover,document.baseURI).href:Tt[i];document.querySelector("meta[name=description]").content=Tt.description;for(let[i,e]of Object.entries({first:Tt.invitation[0],second:Tt.invitation[1],tease:Tt.secret,happy:Tt.greeting,love:Tt.dedication,paper:Tt.letter.trim(),last:Tt.last}))Yr(i,us(e));if(Tt.photoEnabled&&Tt.photo){let i=new Image;i.alt="♡",i.onerror=()=>i.hidden=!0,i.src=Tt.photo,$e("paper").append(i)}const m1=document.querySelector("article"),Z={a:0,t:0,turn:0,tilt:0,rush:0,surge:-10,twirl:0,isolate:new URLSearchParams(location.search).has("isolated"),zoom:1,letter:0,show:0,hold:null,fly:null,flare:0,low:!1},wt=d1(Z,$e("fx"),$e("sky"),st);let vo=0,uo=-20,Zr=0,Gt,rt,et,Ft,Un,xn=!1,to=0,Xi,_s=!1,$a=!1,Qe="invite",yi=0,Mi=0,mr=0,_r=0,Ka=0,ii=1,Dr=0,Af,Fi,xr=0,Rf="",na=0,Qr=0,yr=0,Jn=0,hs=!1,yn=new Map,nn,zi,qi=!1,Qa=0,Mt=null,Bi=!1,zt=null,$n=0,ki=-20,el=0;function Nt(i,e,t=!1){let n=$e(i),r=Bn(e).toFixed(3);n._last===r&&n._interactive===t||(n._last=r,n._interactive=t,n.style.opacity=r,(n.tagName==="BUTTON"||i==="letter")&&(n.style.pointerEvents=t?"auto":"none",n.inert=!t))}function g1(){Z.flat=!0,Ht.style.background="center / contain no-repeat url(./gift.webp)";let i="";return{resize(){},render(e){let t=e.a>4.6?"pine":"gift";i!==t&&(i=t,Ht.style.backgroundImage="url("+(t==="gift"?"./gift.webp":"./pine.webp")+")"),Ht.style.opacity=e.a<4.6?1-ne(1,3.8,e.a):ne(4.6,8,e.a),Ht.style.backgroundSize="auto 100%",Ht.style.transform="scale("+e.zoom+") translateY("+(t==="gift"?1.1*Math.sin(e.t):0)+"%)",e.star=[rt*.5,et*.203],e.gift=[rt*.5,et*.82],e.seam=[rt*.5,et*.45],e.charm=[rt*.55,et*.54],e.base=[rt*.5,et*.795],e.lamps=[],e.obj=[]},dispose(){}}}function _o(i=!0){if(rt=$e("world").clientWidth,et=$e("world").clientHeight,!(!rt||!et)){if(i){const e=window.devicePixelRatio||1;xn=Math.min(rt,et)<=600||navigator.maxTouchPoints>0&&e>=2,Un=Math.min(Math.max(e,1.32),xn?3:2.15,Math.sqrt((xn?362e4:24e5)/(rt*et))),Ft=Un,Jn=to=Qr=yr=0,Z.low=!1,Z.thinBranches=!1}Z.mobile=xn,Gt.resize(rt,et,Ft),wt.resize(rt,et,Math.min(xn?2.35:1.65,Ft))}}function v1(){Mt=null,Z.depart=null,zt=null,$n=Z.tilt=Z.rush=Z.twirl=0,Z.surge=-10,ki=-20,uo=-20,Bi=!1,yn.clear(),zi=null,Qe="invite",Z.a=Z.letter=Z.show=Z.turn=Mi=_r=xr=0,Z.zoom=ii=1,yi=Z.t,wt.reset(),Z.hold=Z.fly=null,Fi=null}function Cf(){Qe!=="invite"||!_s||(st.restart(),$a||st.unlock(),st.fx("open"),Qe="rise",yi=Z.t)}function ia(){Qe="tree",Mt=null,Z.depart=null,Z.letter=0,yi=Z.t,Z.a=14,Mi=0,Bi=!1}function Pf(i){Rf=us(i),xr=Z.t+3.62}function ri(i,e){$e(i).addEventListener("click",e)}ri("open",Cf);ri("hint",Cf);ri("music",()=>{st.on?(st.mute(),$a=!0):($a=!1,st.unlock())});ri("back",()=>{Qe==="rise"?(_r=Z.t,Ka=Z.a):Qe==="tree"?v1():(Qe==="secret"||Qe==="read")&&yl()});const _1=4.8;function Lf(i){if(!["read","secret"].includes(Qe))return;const e=Z.t-yi,t=Qe==="read";Mt={letter:Z.letter,paper:t?ne(.48,2.24,e):0,dim:t?ne(.21,1.86,e):0,flap:t?ne(0,1.36,e):0,envelope:ne(4.53,5.67,Z.letter)*(t?1-ne(.43,1.83,e):1),duration:t||Z.letter>3?_1:1.25+.93*Z.letter,resumed:!1},Qe=i?"final":"return",yi=Z.t,st.fx("paper")}function yl(){Lf(!1)}ri("close",yl);let Yi=[],un=null;function Df(i){const e=$e("envelope");!xn||!e.animate||(Qe!=="secret"||i>=5.67?(un==null||un.cancel(),un=null):i>=4.53&&!un&&(un=e.animate([{opacity:0,transform:"translate(-50%,42%) scale(.65)"},{opacity:1,transform:"translate(-50%,0%) scale(1)"}],{duration:1140,delay:(4.53-i)*1e3,easing:"cubic-bezier(.333333,0,.666667,1)",fill:"both"})))}function Uf(){for(const i of Yi)i.cancel();Yi=[]}function x1(i){const e=$e("envelope"),t=$e("letter");if(!xn||!e.animate)return;const n=Array.from({length:57},(o,a)=>a*.04),r=(o,a)=>Yi.push(o.animate(n.map(a),{duration:2240,fill:"both"})),s=o=>ne(0,1.36,o);try{r(e,o=>{const a=ne(4.53,5.67,i+o);return{transform:`translate(-50%,${42-42*a+20*s(o)}%) scale(${.65+.35*a})`,opacity:a*(1-ne(.43,1.83,o))}}),r(e.querySelector("i"),o=>({transform:`rotateX(${s(o)*171}deg)`})),r(e.querySelector("b"),o=>({opacity:1-ne(.02,.45,s(o))})),r(e.querySelector("span"),o=>({opacity:1-ne(0,.35,s(o))})),r(t,o=>{const a=ne(.48,2.24,o);return{transform:`perspective(1200px) translate(-50%,-${25+25*a}%) rotateX(${(1-a)*9}deg) scale(${.71+.29*a})`,opacity:ne(.01,.86,a)}})}catch{Uf()}}ri("envelope",()=>{Qe==="secret"&&(Qe="read",yi=Z.t,m1.scrollTop=0,Df(Z.letter),x1(Z.letter),st.fx("paper"))});ri("finale",()=>{Lf(!0)});function y1(){st.fx("shine");for(let i=0;i<200;i++)wt.trace(rt*(.13+.74*Math.random()),et*(.15+.7*Math.random()),2);for(let i=0;i<19;i++){let e=[2,2,4,4,3,3,3,0,5,0,4,2,1,1,1,1,5,0,1][i];wt.shell(e,i===16?.5:i%2?.73:.27,.18+.12*Math.random(),.84*i,e===5?.192:rt>et?.195:.134)}}function If(){Qe==="tree"&&(el=Math.atan2(Math.sin(Z.turn),Math.cos(Z.turn)),Z.turn=el,$n=0,zt&&(Z.surge=Z.t-Z.demo),zt=null,Bi=!1,Qe="secret",yi=Z.t,Z.letter=.001,Fi=Z.fly=null,st.soft(.36),ii=1,st.fx("open"))}ri("mail",If);ri("tour",()=>{if(Qe==="tree"){if(zt){Z.surge=Z.t-Z.demo,zt=null,ki=Z.t;return}zt={time:Z.t,start:Z.turn,angle:Z.tilt},Mi=0,ii=1,st.fx("ding",3)}});function M1(i,e){if(Qe!=="tree")return;let t=([r,s])=>Math.hypot(i-r,e-s);if(wt.wave(i,e),t(Z.gift)<Math.max(29,et*.05)){If();return}if(t(Z.star)<Math.max(31,et*.053)){Z.surge=Z.t,zt=null,wt.meteor(22);for(let r=0;r<9;r++)wt.shell((r+2)%6,r%2?.22:.79,.23+Math.random()*.111,r*.5,rt>et?.194:.128);st.fx("shine"),Qa=Z.t,Bi=!0;return}if(rt/et>1.1&&Math.abs(i-rt*.5)>et*.315||rt/et<=1.1&&e<et*.39&&Math.abs(i-rt*.5)>rt*.255&&!tl(i,e)){const r=rt/et>1.1?.172:.086;wt.shell(i<rt*.5?1:4,i/rt,Math.min(.54,Math.max(.138,e/et)),0,r),wt.shell(2,i/rt+(i<rt*.5?.067:-.067),Math.min(.45,Math.max(.154,e/et-.08)),.37,r*.58),st.fx("ding",2);return}let n=tl(i,e);n||!Gt.renderer&&Math.abs(i-rt*.5)<rt*.32&&e>et*.31&&e<et*.74?(n&&(n.hit=Z.t),st.fx("ding",(n==null?void 0:n.type)||0),na=(na+1+Math.floor(Math.random()*(Tt.whispers.length-1)))%Tt.whispers.length,Pf(Tt.whispers[na])):st.fx("ding",2)}function tl(i,e){let t=null,n=Math.max(20,et*.027);for(let r of Z.obj||[]){let[s,o,a]=r.screen,c=Math.hypot(i-s,e-o);c<n&&a<.98916&&(t=r,n=c)}return t}function Nf(){const[i,e]=yn.values();return Math.hypot(i.x-e.x,i.y-e.y)}Ht.onpointerdown=i=>{if(hs&&(st.resume(),hs=!1),Qe!=="tree")return;zt&&(Z.surge=Z.t-Z.demo),zt=null,$n=Z.tilt,Ht.setPointerCapture(i.pointerId);let e=i.clientX,t=i.clientY;yn.set(i.pointerId,{x:e,y:t}),Z.hold=null,Dr=0,vo=Z.t+6,yn.size===1?(nn={x:e,y:t,prev:e,prevY:t,start:Z.t,time:i.timeStamp},Mi=0,qi=!1):(zi={d:Nf()||1,z:ii},qi=!0)};Ht.onpointermove=i=>{if(Qe!=="tree")return;let e=i.clientX,t=i.clientY;if(!yn.has(i.pointerId)){if(i.pointerType==="mouse"){let n=tl(e,t);n&&Z.t-n.hit>1.22&&(n.hit=Z.t-.17),Ht.style.cursor=n||rt/et>1.1&&Math.abs(e-rt*.5)>et*.315?"pointer":"grab",wt.trace(e,t,1)}return}if(yn.set(i.pointerId,{x:e,y:t}),yn.size>=2){vo=Z.t+6,ii=Math.min(1.52,Math.max(.85,zi.z*Nf()/zi.d));return}if(!zi&&(Math.hypot(e-nn.x,t-nn.y)>10&&!Dr&&(qi=!0,Z.hold=null),qi)){let n=e-nn.prev;Mi=Bn(.5+n*2.7/Math.max(16,i.timeStamp-nn.time))*6-3;const r=n*6.283185/Math.min(.89*rt,.88*et);Z.turn+=r,Z.twirl+=r*.6,$n=Math.min(.39,Math.max(-.115,$n+(t-nn.prevY)*1.24/et)),nn.prevY=t,ki=Z.t,Z.rush=Math.min(1,Z.rush+Math.abs(r)*.91),Ht.style.cursor="grabbing",nn.prev=e,nn.time=i.timeStamp,wt.trace(e,t,6)}};function S1(i){yn.delete(i.pointerId)&&(yn.size||(!qi&&i.type==="pointerup"&&Qe==="tree"&&(Dr||Z.t-nn.start>=2?(uo=Af=Z.t,Fi=[i.clientX,i.clientY],st.fx("shine")):M1(i.clientX,i.clientY)),qi&&(ki=Z.t,i.timeStamp-nn.time>90&&(Mi=0)),zi=null,Z.hold=null,Dr=0))}Ht.onpointerup=Ht.onpointercancel=S1;Ht.onwheel=i=>{vo=Z.t+6,Qe==="tree"&&(ii=Math.min(1.52,Math.max(.85,ii-i.deltaY*.001)))};document.addEventListener("pointerdown",()=>{hs&&(st.resume(),hs=!1)},{capture:!0});document.addEventListener("contextmenu",i=>i.preventDefault());document.addEventListener("keydown",i=>{i.key==="Escape"&&["read","secret"].includes(Qe)&&yl()});function ds(i){let e=Z.t+=i,t=e-yi,n=Z.a,r=Qe==="tree",s=Qe==="read",o=Qe==="final";if(Qe==="rise"&&(Z.a=_r?Ka+(14-Ka)*ne(0,.94,e-_r):t,Z.a>=14&&(ia(),t=0),n<9.25&&Z.a>=9.25&&(wt.shell(4,rt>et?.126:.24,.335,0,.11),wt.shell(1,rt>et?.856:.76,.26,.47,.136),wt.shell(2,.32,.25,1.34,.104),wt.shell(2,.66,.35,1.94,.089)),!_r&&n<3.15&&Z.a>=3.15&&st.fx("gather"),!_r&&n<4.12&&Z.a>=4.12&&st.fx("pulse"),n<10.14&&Z.a>=10.14&&(st.fx("shine"),wt.meteor(5))),r){if(Bi&&e-Qa>6&&(Bi=!1),!Gt.renderer&&t>2&&Math.floor((t-2)/3.8)>Math.floor((t-2-i)/3.8)&&(wt.shell(1,.18,.34,0,.12),wt.shell(4,.82,.28,.77,.09)),zt){let x=Bn((Z.t-zt.time)/10);Z.turn=zt.start+Math.PI*2*(x-Math.sin(x*2*Math.PI)/(2*Math.PI)),$n=zt.angle*(1-ne(0,.18,x))+.26*Math.sin(Math.PI*x)**2,Z.rush=.45+.25*Math.sin(Math.PI*x),x>=1&&(zt=null,ki=Z.t)}else if(!yn.size)Z.turn+=i*(Mi+.029*ne(4,6,e-ki)),Mi*=Math.exp(-i*3.87),e-ki>8&&($n*=Math.exp(-i*.9));else if(!qi){let x=e-nn.start;x>.22&&(Z.hold=[nn.x,nn.y,Bn((x-.22)/1.78)],x>=2&&!Dr&&(Dr=1,st.fx("ding",3)))}if(Fi){let x=Bn((e-Af)/1.1);Z.fly=[Fi[0]*(1-x)+rt*.5*x,Fi[1]*(1-x)+et*.19*x*x+et*.19*x*(1-x),1-x*.7],x>=1&&(wt.shell(5,.5,.19,0,.183),Fi=Z.fly=null,Pf("愿望交给星星，你的手交给我。"))}}!yn.size&&e>vo&&(ii=1),Z.zoom+=(ii-Z.zoom)*(1-Math.exp(-i*9)),Z.flare=Bi?(1-ne(4.5,6,e-Qa))*(.32+.23*Math.sin(e*13)):0,Qe==="secret"&&(Z.letter=Math.min(5.85,t),Z.turn=el*(1-ne(0,1.62,t))),s&&(Z.letter=Math.min(5.85,Z.letter+i)),r||($n=0),Z.demo=zt?(Z.t-zt.time)*.93:-1,Z.tilt+=($n-Z.tilt)*(1-Math.exp(-i*8)),Z.rush*=Math.exp(-i*1.9),Z.flare+=Z.rush*.18,Z.a>9&&Z.a<10.3&&(Z.surge=Z.t+10.17-Z.a);const a=r?ne(0,.62,t):0;Nt("tour",Gt.renderer?a:0,!!(r&&Gt.renderer)),Yr("tour",zt?"Ⅱ":"360°"),$e("tour").ariaLabel=zt?"暂停环绕":"环绕圣诞树一周",Nt("mail",a,r);let c=0;if(Mt){c=Bn(t/Mt.duration);const x=c,_=ne(.18,.968,x);Z.letter=Mt.letter*(1-_),Z.depart={start:Mt.letter,k:x,release:ne(.2,.87,x),pull:ne(.09,.985,x)},x>.28&&!Mt.resumed&&(Mt.resumed=!0,st.soft(1,1.04)),o?(x>=1&&!Mt.started&&(Mt.started=!0,y1()),t=Math.max(0,t-Mt.duration),Z.show=t,t>22&&(Z.show=0,ia())):x>=1&&ia()}let l=Z.a,f=1-ne(0,.86,l),u=Z.letter;const h=s?ne(.48,2.24,t):Mt?Mt.paper*(1-ne(0,.345,c)):0;Z.cover=ne(.015,.46,h),Qe==="rise"||Qe==="invite"?Z.festival=l-7.89:Z.festival=(Z.festival??6.11)+i,Gt.render(Z),wt.render(i),Nt("music",1,!0),Nt("mute",+!st.on),Nt("invite",f),Nt("tease",f),Nt("open",f,Qe==="invite"),Nt("hint",f*(.77+.225*Math.sin(e*2)),Qe==="invite");let d=["tree","secret","read","rise"].includes(Qe);Nt("back",d?.77*(1-ne(.3,.52,h))*(r?a:1):0,d&&h<.48),Yr("back",Qe==="rise"?"››":r?"↻":"×"),$e("back").ariaLabel=Qe==="rise"?"跳过开场":r?"重新播放":"返回圣诞树";let g=ne(11.72,12.45,l)*(Mt?1-ne(0,1.2,Mt.letter)*(1-ne(.71,1,c)):1-ne(0,1.2,u))*(o?ne(20,22,t):1)*(1-ne(1,1.22,Z.zoom));Nt("title",g*(1-ne(0,.6,e-uo)+ne(3.64,4.46,e-uo)));let v=ne(11.68,13.58,l);$e("happy").style.clipPath="inset(0 "+(100-v*100)+"% 0 0)",v>0&&v<1&&wt.trace(rt*(.14+.72*v),et*(.085+.014*Math.sin(v*31))),Nt("love",ne(13.14,14,l));let m=t%5.8,p=xr>e?Rf:Tt.wishes[Math.floor(t/5.8)%Tt.wishes.length];r&&Yr("wish",rt/et>=1.2?us(p).split(`
`).join(""):us(p));let A=xr>e?ne(0,.46,xr-e):ne(0,.68,m)*(1-ne(4.78,5.8,m)),S=1-ne(1.015,1.115,Z.zoom);Nt("wish",r?A*S:0),$e("wish").style.filter=xn||A>.996?"none":"blur("+(1-A)*4+"px)",r&&m>4.97&&m<5.63&&xr<=e&&wt.trace(rt*(.19+.62*Math.random()),et*(.875+.04*Math.random()),2),Yr("help",zt?"轻滑可自由转动　·　再次轻触暂停":Gt.renderer?["左右环绕　·　上下俯仰","轻点两侧夜空，放一朵烟花","点亮树顶，等一场星雨","长按许愿　·　轻触信封读信"][Math.floor(t/7)%4]:"长按许愿　·　轻触爱心拆信"),Nt("help",r?.81*S*ne(0,.8,t%7)*(1-ne(6.21,7,t%7)):0);const y=ne(4.53,5.67,Mt?Mt.letter:u),P=s?ne(0,1.36,t):(Mt==null?void 0:Mt.flap)||0,T=s?y*(1-ne(.43,1.83,t)):Mt?Mt.envelope*(1-ne(0,.34,c)):Qe==="secret"?y:0,C=s?ne(.21,1.86,t):Mt?Mt.dim*(1-ne(0,.42,c)):0;Nt("veil",ne(0,3.9,u)*.09+C*.33),Df(u);const E=xn&&(Qe==="secret"&&u>3.7||s&&t<2.24);if($e("envelope").classList.contains("opening")!==E&&($e("envelope").classList.toggle("opening",E),$e("letter").classList.toggle("opening",E)),Yi.length&&(!s||t>=2.24)&&Uf(),Yi.length)Nt("envelope",0),Nt("letter",1,h>.48);else{Nt("envelope",T,Qe==="secret"&&y>.65);const x=42-42*y+P*20+26*ne(0,.39,c);$e("envelope").style.transform="translate(-50%,"+x+"%) scale("+(.65+.35*y-.14*ne(0,.38,c))+")",$e("envelope").querySelector("i").style.transform="rotateX("+P*171+"deg)",$e("envelope").querySelector("b").style.opacity=1-ne(.02,.45,P),$e("envelope").querySelector("span").style.opacity=1-ne(0,.35,P),Nt("letter",ne(.01,.86,h),s&&h>.48),$e("letter").style.transform=h>=.9999?"translate(-50%, -50%)":"perspective(1200px) translate(-50%,-"+(25+25*h)+"%) rotateX("+(1-h)*9+"deg) scale("+(.71+.29*h)+")",$e("letter").style.filter=xn||h>.994||h===0?"none":"blur("+(1-h)*3.3+"px)"}Nt("last",o?ne(16.52,17.6,t)*(1-ne(19.44,20.92,t)):0),Gt.renderer||($e("night").style.transform="scale("+(1+.19*ne(1,3.4,l)*(1-ne(4,9,l))+.114*ne(0,2.3,u))+")")}function nl(i){if(mr&&i-mr<15.1&&i<Zr-.8){Xi=requestAnimationFrame(nl);return}Zr=i-Zr>14?i+16.6667:Zr+16.6667;let e=mr?(i-mr)/1e3:0;if(mr=i,ds(Math.min(.25,e)),e>0&&e<.5&&(Qr++,yr+=e,yr>2.3)){let t=Qr/yr;const n=Ft;if(xn){const r=Math.min(2,Un);t<25?(to++,Jn=0,Z.low=!0,to>=2&&(Ft=Math.max(r,Ft*(t<17?.79:.88)),Z.thinBranches=t<18&&Ft<=r+.01)):(to=0,t>=28?(Jn++,Jn>=2&&(Ft<Un||Z.low)&&(Z.thinBranches=!1,Ft=Math.min(Un,Ft*(t>42?1.22:1.12)),Ft>=Un&&t>=35&&(Z.low=!1),Jn=0)):Jn=0)}else t<29&&(Ft>1||!Z.low)?(Ft=Math.min(Un,Math.max(1,Ft*(t<20?.63:.81))),Z.thinBranches=Z.low=!0,Jn=0):t>53&&Ft<Un&&++Jn>3&&(Ft=Math.min(Un,Ft*1.12),Z.thinBranches=Z.low=Ft<Un*.8,Jn=0);Ft!==n&&(_o(!1),ds(0)),yr=Qr=0}Xi=requestAnimationFrame(nl)}function xo(){if(!(!_s||document.hidden)){cancelAnimationFrame(Xi),mr=Zr=Qr=yr=0,Gt&&(rt!==$e("world").clientWidth||et!==$e("world").clientHeight)&&_o(),(un==null?void 0:un.playState)==="paused"&&un.play();for(const i of Yi)i.playState==="paused"&&i.play();hs=st.on,st.resume(),Xi=requestAnimationFrame(nl)}}document.addEventListener("visibilitychange",()=>{if(document.hidden){un==null||un.pause();for(const i of Yi)i.pause();cancelAnimationFrame(Xi),st.pause(),yn.clear(),Z.hold=null,zi=null}else xo()});window.addEventListener("pageshow",xo);document.addEventListener("WeixinJSBridgeReady",()=>{!document.hidden&&_s&&st.on&&st.resume()});window.addEventListener("pagehide",i=>{cancelAnimationFrame(Xi),st.pause(),i.persisted||(Gt==null||Gt.dispose(),st.dispose())});Ht.addEventListener("webglcontextlost",i=>{i.preventDefault(),cancelAnimationFrame(Xi),st.pause(),Ht.style.visibility="hidden",$e("load").style.opacity=1,$e("load").querySelector("small").textContent="星光重聚中"});Ht.addEventListener("webglcontextrestored",()=>{Ht.style.visibility="visible",$e("load").style.opacity=0,xo()});window.addEventListener("resize",()=>{Gt&&(_o(),_s&&ds(0))});async function b1(){let i=0;function e(){document.querySelector("#load small").textContent=Math.round(++i/4*100)+"%"}let t=new Image;t.src=new URL(""+new URL("cosmos-D7wycERY.webp",import.meta.url).href,import.meta.url).href;const n=(r,s)=>Promise.race([r,new Promise(o=>setTimeout(o,s))]);await Promise.allSettled([n(t.decode(),1e4).finally(e),n(Promise.all([document.fonts.load("40px Vibes"),document.fonts.load("25px Cang","星光")]),4500).finally(e)]),wt.words(us(Tt.end));try{if(!t.naturalWidth)throw Error("sky");Gt=u1(Ht,[t]),$e("night").style.visibility="hidden"}catch(r){console.warn("WebGL unavailable",r),Gt=g1()}_o(),e(),ds(0),Gt.prepare&&(Gt.prepare(Z),ds(0)),xn&&($e("world").classList.add("prime-mail"),await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))),$e("world").classList.remove("prime-mail")),await new Promise(r=>requestAnimationFrame(r)),e(),_s=!0,$e("retry").hidden=!0,$e("load").style.pointerEvents="none",$e("load").style.opacity=0,xo()}b1().catch(i=>{console.error(i),$e("load").querySelector("small").textContent="星光加载遇到了问题",$e("retry").hidden=!1});

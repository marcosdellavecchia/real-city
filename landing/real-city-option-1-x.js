import {introRasterShader} from "./intro-raster-shader.js";
import {rasterElapsed,createResolutionMonitor} from "./intro-render-state.js";
import {createCityLightRig} from "./city-light-rig.js";
import {batchStaticMeshes} from "./city-batching.js";
import {COLOR_GRADE_DEFAULTS,validateColorGrade} from "./color-state.js";
import {typeface,screenAspect,rasterAmount,wrapDimensions,wrapMediaLayout,paintWrapMedia,gridPixelPitch} from "./billboard-layout.js";
import {syncToken,updateToken} from "./billboard-tokens.js";
import { syncBillboardVideo, updateBillboardVideo, disposeBillboardVideo, mediaURL } from "./billboard-video.js";
var gm=0,Jh=1,vm=2;var Tf=1,pu=2,li=3,On=0,ln=1,bt=2,Vt=0,Zn=1,en=2,Qh=3,ed=4,Ys=5,xn=100,bm=101,xm=102,ym=103,_m=104,Xi=200,mu=201,Sm=202,Mm=203,Rs=204,Ps=205,Uo=206,wm=207,Oo=208,Tm=209,Em=210,Am=211,Cm=212,Rm=213,Pm=214,Ql=0,ec=1,tc=2,Nr=3,nc=4,ic=5,rc=6,sc=7,Ef=0,Im=1,Dm=2,Li=0,gu=1,Ks=2,vu=3,Zs=4,Lm=5,bu=6,xu=7,td="attached",Um="detached",Af=300,Br=301,kr=302,Is=303,ac=304,Fo=306,Gt=1e3,ui=1001,Ds=1002,It=1003,yu=1004;var Pr=1005;var an=1006,Ms=1007;var Kn=1008;var Wt=1009,Cf=1010,Rf=1011,Ls=1012,_u=1013,fi=1014,En=1015,nn=1016,Su=1017,Mu=1018,Ui=1020,Pf=35902,If=1021,Df=1022,on=1023,Lf=1024,Uf=1025,Lr=1026,Oi=1027,$s=1028,wu=1029,Of=1030,Tu=1031;var Eu=1033,to=33776,no=33777,io=33778,ro=33779,oc=35840,lc=35841,cc=35842,uc=35843,hc=36196,dc=37492,fc=37496,pc=37808,mc=37809,gc=37810,vc=37811,bc=37812,xc=37813,yc=37814,_c=37815,Sc=37816,Mc=37817,wc=37818,Tc=37819,Ec=37820,Ac=37821,so=36492,Cc=36494,Rc=36495,Ff=36283,Pc=36284,Ic=36285,Dc=36286;var zr=2300,Hr=2301,vl=2302,nd=2400,id=2401,rd=2402,Om=2500;var Nf=0,No=1,Js=2,Fm=3200,Nm=3201;var Au=0,Bm=1,Pi="",wt="srgb",Jt="srgb-linear",Bo="linear",yt="srgb";var mr=7680;var sd=519,km=512,zm=513,Hm=514,Bf=515,Vm=516,Gm=517,Wm=518,qm=519,Lc=35044,rs=35048;var ad="300 es",hi=2e3,ao=2001,Fi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let r=this._listeners[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],od=1234567,Ur=Math.PI/180,Vr=180/Math.PI;function Un(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(rn[i&255]+rn[i>>8&255]+rn[i>>16&255]+rn[i>>24&255]+"-"+rn[e&255]+rn[e>>8&255]+"-"+rn[e>>16&15|64]+rn[e>>24&255]+"-"+rn[t&63|128]+rn[t>>8&255]+"-"+rn[t>>16&255]+rn[t>>24&255]+rn[n&255]+rn[n>>8&255]+rn[n>>16&255]+rn[n>>24&255]).toLowerCase()}function Kt(i,e,t){return Math.max(e,Math.min(t,i))}function Cu(i,e){return(i%e+e)%e}function Xm(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function jm(i,e,t){return i!==e?(t-i)/(e-i):0}function ws(i,e,t){return(1-t)*i+t*e}function Ym(i,e,t,n){return ws(i,e,1-Math.exp(-t*n))}function Km(i,e=1){return e-Math.abs(Cu(i,e*2)-e)}function Zm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function $m(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Jm(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Qm(i,e){return i+Math.random()*(e-i)}function eg(i){return i*(.5-Math.random())}function tg(i){i!==void 0&&(od=i);let e=od+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function ng(i){return i*Ur}function ig(i){return i*Vr}function rg(i){return(i&i-1)===0&&i!==0}function sg(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function ag(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function og(i,e,t,n,r){let s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),c=s((e+n)/2),u=a((e+n)/2),h=s((e-n)/2),f=a((e-n)/2),p=s((n-e)/2),v=a((n-e)/2);switch(r){case"XYX":i.set(o*u,l*h,l*f,o*c);break;case"YZY":i.set(l*f,o*u,l*h,o*c);break;case"ZXZ":i.set(l*h,l*f,o*u,o*c);break;case"XZX":i.set(o*u,l*v,l*p,o*c);break;case"YXY":i.set(l*p,o*u,l*v,o*c);break;case"ZYZ":i.set(l*v,l*p,o*u,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Vn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function _t(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var He={DEG2RAD:Ur,RAD2DEG:Vr,generateUUID:Un,clamp:Kt,euclideanModulo:Cu,mapLinear:Xm,inverseLerp:jm,lerp:ws,damp:Ym,pingpong:Km,smoothstep:Zm,smootherstep:$m,randInt:Jm,randFloat:Qm,randFloatSpread:eg,seededRandom:tg,degToRad:ng,radToDeg:ig,isPowerOfTwo:rg,ceilPowerOfTwo:sg,floorPowerOfTwo:ag,setQuaternionFromProperEuler:og,normalize:_t,denormalize:Vn},W=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Kt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},et=class i{constructor(e,t,n,r,s,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c)}set(e,t,n,r,s,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],p=n[5],v=n[8],b=r[0],m=r[3],d=r[6],y=r[1],g=r[4],x=r[7],M=r[2],_=r[5],E=r[8];return s[0]=a*b+o*y+l*M,s[3]=a*m+o*g+l*_,s[6]=a*d+o*x+l*E,s[1]=c*b+u*y+h*M,s[4]=c*m+u*g+h*_,s[7]=c*d+u*x+h*E,s[2]=f*b+p*y+v*M,s[5]=f*m+p*g+v*_,s[8]=f*d+p*x+v*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*s*u+n*o*l+r*s*c-r*a*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*a-o*c,f=o*l-u*s,p=c*s-a*l,v=t*h+n*f+r*p;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/v;return e[0]=h*b,e[1]=(r*c-u*n)*b,e[2]=(o*n-r*a)*b,e[3]=f*b,e[4]=(u*t-r*l)*b,e[5]=(r*s-o*t)*b,e[6]=p*b,e[7]=(n*l-c*t)*b,e[8]=(a*t-n*s)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(bl.makeScale(e,t)),this}rotate(e){return this.premultiply(bl.makeRotation(-e)),this}translate(e,t){return this.premultiply(bl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},bl=new et;function kf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Us(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function lg(){let i=Us("canvas");return i.style.display="block",i}var ld={};function _s(i){i in ld||(ld[i]=!0,console.warn(i))}function cg(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function ug(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function hg(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var ot={enabled:!0,workingColorSpace:Jt,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===yt&&(i.r=di(i.r),i.g=di(i.g),i.b=di(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===yt&&(i.r=Or(i.r),i.g=Or(i.g),i.b=Or(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Pi?Bo:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function di(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Or(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var cd=[.64,.33,.3,.6,.15,.06],ud=[.2126,.7152,.0722],hd=[.3127,.329],dd=new et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fd=new et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ot.define({[Jt]:{primaries:cd,whitePoint:hd,transfer:Bo,toXYZ:dd,fromXYZ:fd,luminanceCoefficients:ud,workingColorSpaceConfig:{unpackColorSpace:wt},outputColorSpaceConfig:{drawingBufferColorSpace:wt}},[wt]:{primaries:cd,whitePoint:hd,transfer:yt,toXYZ:dd,fromXYZ:fd,luminanceCoefficients:ud,outputColorSpaceConfig:{drawingBufferColorSpace:wt}}});var gr,Uc=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{gr===void 0&&(gr=Us("canvas")),gr.width=e.width,gr.height=e.height;let n=gr.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=gr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Us("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=di(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(di(t[n]/255)*255):t[n]=di(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},dg=0,oo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:dg++}),this.uuid=Un(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(xl(r[a].image)):s.push(xl(r[a]))}else s=xl(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function xl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Uc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var fg=0,Zt=class i extends Fi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ui,r=ui,s=an,a=Kn,o=on,l=Wt,c=i.DEFAULT_ANISOTROPY,u=Pi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:fg++}),this.uuid=Un(),this.name="",this.source=new oo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new W(0,0),this.repeat=new W(1,1),this.center=new W(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new et,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Af)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Gt:e.x=e.x-Math.floor(e.x);break;case ui:e.x=e.x<0?0:1;break;case Ds:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Gt:e.y=e.y-Math.floor(e.y);break;case ui:e.y=e.y<0?0:1;break;case Ds:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Zt.DEFAULT_IMAGE=null;Zt.DEFAULT_MAPPING=Af;Zt.DEFAULT_ANISOTROPY=1;var Xe=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],p=l[5],v=l[9],b=l[2],m=l[6],d=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-b)<.01&&Math.abs(v-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+b)<.1&&Math.abs(v+m)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let g=(c+1)/2,x=(p+1)/2,M=(d+1)/2,_=(u+f)/4,E=(h+b)/4,P=(v+m)/4;return g>x&&g>M?g<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(g),r=_/n,s=E/n):x>M?x<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(x),n=_/r,s=P/r):M<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(M),n=E/s,r=P/s),this.set(n,r,s,t),this}let y=Math.sqrt((m-v)*(m-v)+(h-b)*(h-b)+(f-u)*(f-u));return Math.abs(y)<.001&&(y=1),this.x=(m-v)/y,this.y=(h-b)/y,this.z=(f-u)/y,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Oc=class extends Fi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Xe(0,0,e,t),this.scissorTest=!1,this.viewport=new Xe(0,0,e,t);let r={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:an,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new Zt(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,r=e.textures.length;n<r;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new oo(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},At=class extends Oc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},lo=class extends Zt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=It,this.minFilter=It,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Fc=class extends Zt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=It,this.minFilter=It,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var $t=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let l=n[r+0],c=n[r+1],u=n[r+2],h=n[r+3],f=s[a+0],p=s[a+1],v=s[a+2],b=s[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(o===1){e[t+0]=f,e[t+1]=p,e[t+2]=v,e[t+3]=b;return}if(h!==b||l!==f||c!==p||u!==v){let m=1-o,d=l*f+c*p+u*v+h*b,y=d>=0?1:-1,g=1-d*d;if(g>Number.EPSILON){let M=Math.sqrt(g),_=Math.atan2(M,d*y);m=Math.sin(m*_)/M,o=Math.sin(o*_)/M}let x=o*y;if(l=l*m+f*x,c=c*m+p*x,u=u*m+v*x,h=h*m+b*x,m===1-o){let M=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=M,c*=M,u*=M,h*=M}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,r,s,a){let o=n[r],l=n[r+1],c=n[r+2],u=n[r+3],h=s[a],f=s[a+1],p=s[a+2],v=s[a+3];return e[t]=o*v+u*h+l*p-c*f,e[t+1]=l*v+u*f+c*h-o*p,e[t+2]=c*v+u*p+o*f-l*h,e[t+3]=u*v-o*h-l*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(r/2),h=o(s/2),f=l(n/2),p=l(r/2),v=l(s/2);switch(a){case"XYZ":this._x=f*u*h+c*p*v,this._y=c*p*h-f*u*v,this._z=c*u*v+f*p*h,this._w=c*u*h-f*p*v;break;case"YXZ":this._x=f*u*h+c*p*v,this._y=c*p*h-f*u*v,this._z=c*u*v-f*p*h,this._w=c*u*h+f*p*v;break;case"ZXY":this._x=f*u*h-c*p*v,this._y=c*p*h+f*u*v,this._z=c*u*v+f*p*h,this._w=c*u*h-f*p*v;break;case"ZYX":this._x=f*u*h-c*p*v,this._y=c*p*h+f*u*v,this._z=c*u*v-f*p*h,this._w=c*u*h+f*p*v;break;case"YZX":this._x=f*u*h+c*p*v,this._y=c*p*h+f*u*v,this._z=c*u*v-f*p*h,this._w=c*u*h-f*p*v;break;case"XZY":this._x=f*u*h-c*p*v,this._y=c*p*h-f*u*v,this._z=c*u*v+f*p*h,this._w=c*u*h+f*p*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=n+o+h;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-l)*p,this._y=(s-c)*p,this._z=(a-r)*p}else if(n>o&&n>h){let p=2*Math.sqrt(1+n-o-h);this._w=(u-l)/p,this._x=.25*p,this._y=(r+a)/p,this._z=(s+c)/p}else if(o>h){let p=2*Math.sqrt(1+o-n-h);this._w=(s-c)/p,this._x=(r+a)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+h-n-o);this._w=(a-r)/p,this._x=(s+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Kt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+r*c-s*l,this._y=r*u+a*l+s*o-n*c,this._z=s*u+a*c+n*l-r*o,this._w=a*u-n*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,a=this._w,o=a*e._w+n*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=s,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*r+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,o),h=Math.sin((1-t)*u)/c,f=Math.sin(t*u)/c;return this._w=a*h+this._w*f,this._x=n*h+this._x*f,this._y=r*h+this._y*f,this._z=s*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},A=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(pd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(pd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*n),u=2*(o*t-s*r),h=2*(s*n-a*t);return this.x=t+l*c+a*h-o*u,this.y=n+l*u+o*c-s*h,this.z=r+l*h+s*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-n*l,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return yl.copy(this).projectOnVector(e),this.sub(yl)}reflect(e){return this.sub(yl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Kt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},yl=new A,pd=new $t,Dt=class{constructor(e=new A(1/0,1/0,1/0),t=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(kn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(kn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=kn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,kn):kn.fromBufferAttribute(s,a),kn.applyMatrix4(e.matrixWorld),this.expandByPoint(kn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Sa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Sa.copy(n.boundingBox)),Sa.applyMatrix4(e.matrixWorld),this.union(Sa)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,kn),kn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(fs),Ma.subVectors(this.max,fs),vr.subVectors(e.a,fs),br.subVectors(e.b,fs),xr.subVectors(e.c,fs),wi.subVectors(br,vr),Ti.subVectors(xr,br),$i.subVectors(vr,xr);let t=[0,-wi.z,wi.y,0,-Ti.z,Ti.y,0,-$i.z,$i.y,wi.z,0,-wi.x,Ti.z,0,-Ti.x,$i.z,0,-$i.x,-wi.y,wi.x,0,-Ti.y,Ti.x,0,-$i.y,$i.x,0];return!_l(t,vr,br,xr,Ma)||(t=[1,0,0,0,1,0,0,0,1],!_l(t,vr,br,xr,Ma))?!1:(wa.crossVectors(wi,Ti),t=[wa.x,wa.y,wa.z],_l(t,vr,br,xr,Ma))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,kn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(kn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ni),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},ni=[new A,new A,new A,new A,new A,new A,new A,new A],kn=new A,Sa=new Dt,vr=new A,br=new A,xr=new A,wi=new A,Ti=new A,$i=new A,fs=new A,Ma=new A,wa=new A,Ji=new A;function _l(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){Ji.fromArray(i,s);let o=r.x*Math.abs(Ji.x)+r.y*Math.abs(Ji.y)+r.z*Math.abs(Ji.z),l=e.dot(Ji),c=t.dot(Ji),u=n.dot(Ji);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var pg=new Dt,ps=new A,Sl=new A,fn=class{constructor(e=new A,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):pg.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ps.subVectors(e,this.center);let t=ps.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(ps,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Sl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ps.copy(e.center).add(Sl)),this.expandByPoint(ps.copy(e.center).sub(Sl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},ii=new A,Ml=new A,Ta=new A,Ei=new A,wl=new A,Ea=new A,Tl=new A,pi=class{constructor(e=new A,t=new A(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ii)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ii.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ii.copy(this.origin).addScaledVector(this.direction,t),ii.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Ml.copy(e).add(t).multiplyScalar(.5),Ta.copy(t).sub(e).normalize(),Ei.copy(this.origin).sub(Ml);let s=e.distanceTo(t)*.5,a=-this.direction.dot(Ta),o=Ei.dot(this.direction),l=-Ei.dot(Ta),c=Ei.lengthSq(),u=Math.abs(1-a*a),h,f,p,v;if(u>0)if(h=a*l-o,f=a*o-l,v=s*u,h>=0)if(f>=-v)if(f<=v){let b=1/u;h*=b,f*=b,p=h*(h+a*f+2*o)+f*(a*h+f+2*l)+c}else f=s,h=Math.max(0,-(a*f+o)),p=-h*h+f*(f+2*l)+c;else f=-s,h=Math.max(0,-(a*f+o)),p=-h*h+f*(f+2*l)+c;else f<=-v?(h=Math.max(0,-(-a*s+o)),f=h>0?-s:Math.min(Math.max(-s,-l),s),p=-h*h+f*(f+2*l)+c):f<=v?(h=0,f=Math.min(Math.max(-s,-l),s),p=f*(f+2*l)+c):(h=Math.max(0,-(a*s+o)),f=h>0?s:Math.min(Math.max(-s,-l),s),p=-h*h+f*(f+2*l)+c);else f=a>0?-s:s,h=Math.max(0,-(a*f+o)),p=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Ml).addScaledVector(Ta,f),p}intersectSphere(e,t){ii.subVectors(e.center,this.origin);let n=ii.dot(this.direction),r=ii.dot(ii)-n*n,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,r=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,r=(e.min.x-f.x)*c),u>=0?(s=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),h>=0?(o=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(o=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),n>l||o>r)||((o>n||n!==n)&&(n=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ii)!==null}intersectTriangle(e,t,n,r,s){wl.subVectors(t,e),Ea.subVectors(n,e),Tl.crossVectors(wl,Ea);let a=this.direction.dot(Tl),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ei.subVectors(this.origin,e);let l=o*this.direction.dot(Ea.crossVectors(Ei,Ea));if(l<0)return null;let c=o*this.direction.dot(wl.cross(Ei));if(c<0||l+c>a)return null;let u=-o*Ei.dot(Tl);return u<0?null:this.at(u/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},je=class i{constructor(e,t,n,r,s,a,o,l,c,u,h,f,p,v,b,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c,u,h,f,p,v,b,m)}set(e,t,n,r,s,a,o,l,c,u,h,f,p,v,b,m){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=r,d[1]=s,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=u,d[10]=h,d[14]=f,d[3]=p,d[7]=v,d[11]=b,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/yr.setFromMatrixColumn(e,0).length(),s=1/yr.setFromMatrixColumn(e,1).length(),a=1/yr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let f=a*u,p=a*h,v=o*u,b=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=p+v*c,t[5]=f-b*c,t[9]=-o*l,t[2]=b-f*c,t[6]=v+p*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*u,p=l*h,v=c*u,b=c*h;t[0]=f+b*o,t[4]=v*o-p,t[8]=a*c,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=p*o-v,t[6]=b+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*u,p=l*h,v=c*u,b=c*h;t[0]=f-b*o,t[4]=-a*h,t[8]=v+p*o,t[1]=p+v*o,t[5]=a*u,t[9]=b-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*u,p=a*h,v=o*u,b=o*h;t[0]=l*u,t[4]=v*c-p,t[8]=f*c+b,t[1]=l*h,t[5]=b*c+f,t[9]=p*c-v,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,p=a*c,v=o*l,b=o*c;t[0]=l*u,t[4]=b-f*h,t[8]=v*h+p,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=p*h+v,t[10]=f-b*h}else if(e.order==="XZY"){let f=a*l,p=a*c,v=o*l,b=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+b,t[5]=a*u,t[9]=p*h-v,t[2]=v*h-p,t[6]=o*u,t[10]=b*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(mg,e,gg)}lookAt(e,t,n){let r=this.elements;return wn.subVectors(e,t),wn.lengthSq()===0&&(wn.z=1),wn.normalize(),Ai.crossVectors(n,wn),Ai.lengthSq()===0&&(Math.abs(n.z)===1?wn.x+=1e-4:wn.z+=1e-4,wn.normalize(),Ai.crossVectors(n,wn)),Ai.normalize(),Aa.crossVectors(wn,Ai),r[0]=Ai.x,r[4]=Aa.x,r[8]=wn.x,r[1]=Ai.y,r[5]=Aa.y,r[9]=wn.y,r[2]=Ai.z,r[6]=Aa.z,r[10]=wn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],p=n[13],v=n[2],b=n[6],m=n[10],d=n[14],y=n[3],g=n[7],x=n[11],M=n[15],_=r[0],E=r[4],P=r[8],w=r[12],S=r[1],I=r[5],O=r[9],U=r[13],k=r[2],Y=r[6],z=r[10],Z=r[14],V=r[3],ee=r[7],se=r[11],ce=r[15];return s[0]=a*_+o*S+l*k+c*V,s[4]=a*E+o*I+l*Y+c*ee,s[8]=a*P+o*O+l*z+c*se,s[12]=a*w+o*U+l*Z+c*ce,s[1]=u*_+h*S+f*k+p*V,s[5]=u*E+h*I+f*Y+p*ee,s[9]=u*P+h*O+f*z+p*se,s[13]=u*w+h*U+f*Z+p*ce,s[2]=v*_+b*S+m*k+d*V,s[6]=v*E+b*I+m*Y+d*ee,s[10]=v*P+b*O+m*z+d*se,s[14]=v*w+b*U+m*Z+d*ce,s[3]=y*_+g*S+x*k+M*V,s[7]=y*E+g*I+x*Y+M*ee,s[11]=y*P+g*O+x*z+M*se,s[15]=y*w+g*U+x*Z+M*ce,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],p=e[14],v=e[3],b=e[7],m=e[11],d=e[15];return v*(+s*l*h-r*c*h-s*o*f+n*c*f+r*o*p-n*l*p)+b*(+t*l*p-t*c*f+s*a*f-r*a*p+r*c*u-s*l*u)+m*(+t*c*h-t*o*p-s*a*h+n*a*p+s*o*u-n*c*u)+d*(-r*o*u-t*l*h+t*o*f+r*a*h-n*a*f+n*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],p=e[11],v=e[12],b=e[13],m=e[14],d=e[15],y=h*m*c-b*f*c+b*l*p-o*m*p-h*l*d+o*f*d,g=v*f*c-u*m*c-v*l*p+a*m*p+u*l*d-a*f*d,x=u*b*c-v*h*c+v*o*p-a*b*p-u*o*d+a*h*d,M=v*h*l-u*b*l-v*o*f+a*b*f+u*o*m-a*h*m,_=t*y+n*g+r*x+s*M;if(_===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/_;return e[0]=y*E,e[1]=(b*f*s-h*m*s-b*r*p+n*m*p+h*r*d-n*f*d)*E,e[2]=(o*m*s-b*l*s+b*r*c-n*m*c-o*r*d+n*l*d)*E,e[3]=(h*l*s-o*f*s-h*r*c+n*f*c+o*r*p-n*l*p)*E,e[4]=g*E,e[5]=(u*m*s-v*f*s+v*r*p-t*m*p-u*r*d+t*f*d)*E,e[6]=(v*l*s-a*m*s-v*r*c+t*m*c+a*r*d-t*l*d)*E,e[7]=(a*f*s-u*l*s+u*r*c-t*f*c-a*r*p+t*l*p)*E,e[8]=x*E,e[9]=(v*h*s-u*b*s-v*n*p+t*b*p+u*n*d-t*h*d)*E,e[10]=(a*b*s-v*o*s+v*n*c-t*b*c-a*n*d+t*o*d)*E,e[11]=(u*o*s-a*h*s-u*n*c+t*h*c+a*n*p-t*o*p)*E,e[12]=M*E,e[13]=(u*b*r-v*h*r+v*n*f-t*b*f-u*n*m+t*h*m)*E,e[14]=(v*o*r-a*b*r-v*n*l+t*b*l+a*n*m-t*o*m)*E,e[15]=(a*h*r-u*o*r+u*n*l-t*h*l-a*n*f+t*o*f)*E,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,c=s*a,u=s*o;return this.set(c*a+n,c*o-r*l,c*l+r*o,0,c*o+r*l,u*o+n,u*l-r*a,0,c*l-r*o,u*l+r*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,u=a+a,h=o+o,f=s*c,p=s*u,v=s*h,b=a*u,m=a*h,d=o*h,y=l*c,g=l*u,x=l*h,M=n.x,_=n.y,E=n.z;return r[0]=(1-(b+d))*M,r[1]=(p+x)*M,r[2]=(v-g)*M,r[3]=0,r[4]=(p-x)*_,r[5]=(1-(f+d))*_,r[6]=(m+y)*_,r[7]=0,r[8]=(v+g)*E,r[9]=(m-y)*E,r[10]=(1-(f+b))*E,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=yr.set(r[0],r[1],r[2]).length(),a=yr.set(r[4],r[5],r[6]).length(),o=yr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],zn.copy(this);let c=1/s,u=1/a,h=1/o;return zn.elements[0]*=c,zn.elements[1]*=c,zn.elements[2]*=c,zn.elements[4]*=u,zn.elements[5]*=u,zn.elements[6]*=u,zn.elements[8]*=h,zn.elements[9]*=h,zn.elements[10]*=h,t.setFromRotationMatrix(zn),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,r,s,a,o=hi){let l=this.elements,c=2*s/(t-e),u=2*s/(n-r),h=(t+e)/(t-e),f=(n+r)/(n-r),p,v;if(o===hi)p=-(a+s)/(a-s),v=-2*a*s/(a-s);else if(o===ao)p=-a/(a-s),v=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=hi){let l=this.elements,c=1/(t-e),u=1/(n-r),h=1/(a-s),f=(t+e)*c,p=(n+r)*u,v,b;if(o===hi)v=(a+s)*h,b=-2*h;else if(o===ao)v=s*h,b=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=b,l[14]=-v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},yr=new A,zn=new je,mg=new A(0,0,0),gg=new A(1,1,1),Ai=new A,Aa=new A,wn=new A,md=new je,gd=new $t,tn=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],u=r[9],h=r[2],f=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(Kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Kt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(Kt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Kt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Kt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Kt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return md.makeRotationFromQuaternion(e),this.setFromRotationMatrix(md,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return gd.setFromEuler(this),this.setFromQuaternion(gd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};tn.DEFAULT_ORDER="XYZ";var Os=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},vg=0,vd=new A,_r=new $t,ri=new je,Ca=new A,ms=new A,bg=new A,xg=new $t,bd=new A(1,0,0),xd=new A(0,1,0),yd=new A(0,0,1),_d={type:"added"},yg={type:"removed"},Sr={type:"childadded",child:null},El={type:"childremoved",child:null},St=class i extends Fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:vg++}),this.uuid=Un(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new A,t=new tn,n=new $t,r=new A(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new je},normalMatrix:{value:new et}}),this.matrix=new je,this.matrixWorld=new je,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Os,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return _r.setFromAxisAngle(e,t),this.quaternion.multiply(_r),this}rotateOnWorldAxis(e,t){return _r.setFromAxisAngle(e,t),this.quaternion.premultiply(_r),this}rotateX(e){return this.rotateOnAxis(bd,e)}rotateY(e){return this.rotateOnAxis(xd,e)}rotateZ(e){return this.rotateOnAxis(yd,e)}translateOnAxis(e,t){return vd.copy(e).applyQuaternion(this.quaternion),this.position.add(vd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(bd,e)}translateY(e){return this.translateOnAxis(xd,e)}translateZ(e){return this.translateOnAxis(yd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ri.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ca.copy(e):Ca.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ms.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ri.lookAt(ms,Ca,this.up):ri.lookAt(Ca,ms,this.up),this.quaternion.setFromRotationMatrix(ri),r&&(ri.extractRotation(r.matrixWorld),_r.setFromRotationMatrix(ri),this.quaternion.premultiply(_r.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(_d),Sr.child=e,this.dispatchEvent(Sr),Sr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(yg),El.child=e,this.dispatchEvent(El),El.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ri.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ri.multiply(e.parent.matrixWorld)),e.applyMatrix4(ri),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(_d),Sr.child=e,this.dispatchEvent(Sr),Sr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ms,e,bg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ms,xg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),f=a(e.skeletons),p=a(e.animations),v=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),v.length>0&&(n.nodes=v)}return n.object=r,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};St.DEFAULT_UP=new A(0,1,0);St.DEFAULT_MATRIX_AUTO_UPDATE=!0;St.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Hn=new A,si=new A,Al=new A,ai=new A,Mr=new A,wr=new A,Sd=new A,Cl=new A,Rl=new A,Pl=new A,Il=new Xe,Dl=new Xe,Ll=new Xe,Ii=class i{constructor(e=new A,t=new A,n=new A){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Hn.subVectors(e,t),r.cross(Hn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Hn.subVectors(r,t),si.subVectors(n,t),Al.subVectors(e,t);let a=Hn.dot(Hn),o=Hn.dot(si),l=Hn.dot(Al),c=si.dot(si),u=si.dot(Al),h=a*c-o*o;if(h===0)return s.set(0,0,0),null;let f=1/h,p=(c*l-o*u)*f,v=(a*u-o*l)*f;return s.set(1-p-v,v,p)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,ai)===null?!1:ai.x>=0&&ai.y>=0&&ai.x+ai.y<=1}static getInterpolation(e,t,n,r,s,a,o,l){return this.getBarycoord(e,t,n,r,ai)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,ai.x),l.addScaledVector(a,ai.y),l.addScaledVector(o,ai.z),l)}static getInterpolatedAttribute(e,t,n,r,s,a){return Il.setScalar(0),Dl.setScalar(0),Ll.setScalar(0),Il.fromBufferAttribute(e,t),Dl.fromBufferAttribute(e,n),Ll.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Il,s.x),a.addScaledVector(Dl,s.y),a.addScaledVector(Ll,s.z),a}static isFrontFacing(e,t,n,r){return Hn.subVectors(n,t),si.subVectors(e,t),Hn.cross(si).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Hn.subVectors(this.c,this.b),si.subVectors(this.a,this.b),Hn.cross(si).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,a,o;Mr.subVectors(r,n),wr.subVectors(s,n),Cl.subVectors(e,n);let l=Mr.dot(Cl),c=wr.dot(Cl);if(l<=0&&c<=0)return t.copy(n);Rl.subVectors(e,r);let u=Mr.dot(Rl),h=wr.dot(Rl);if(u>=0&&h<=u)return t.copy(r);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(n).addScaledVector(Mr,a);Pl.subVectors(e,s);let p=Mr.dot(Pl),v=wr.dot(Pl);if(v>=0&&p<=v)return t.copy(s);let b=p*c-l*v;if(b<=0&&c>=0&&v<=0)return o=c/(c-v),t.copy(n).addScaledVector(wr,o);let m=u*v-p*h;if(m<=0&&h-u>=0&&p-v>=0)return Sd.subVectors(s,r),o=(h-u)/(h-u+(p-v)),t.copy(r).addScaledVector(Sd,o);let d=1/(m+b+f);return a=b*d,o=f*d,t.copy(n).addScaledVector(Mr,a).addScaledVector(wr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},zf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ci={h:0,s:0,l:0},Ra={h:0,s:0,l:0};function Ul(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ae=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=wt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ot.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=ot.workingColorSpace){return this.r=e,this.g=t,this.b=n,ot.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=ot.workingColorSpace){if(e=Cu(e,1),t=Kt(t,0,1),n=Kt(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=Ul(a,s,e+1/3),this.g=Ul(a,s,e),this.b=Ul(a,s,e-1/3)}return ot.toWorkingColorSpace(this,r),this}setStyle(e,t=wt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=wt){let n=zf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=di(e.r),this.g=di(e.g),this.b=di(e.b),this}copyLinearToSRGB(e){return this.r=Or(e.r),this.g=Or(e.g),this.b=Or(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=wt){return ot.fromWorkingColorSpace(sn.copy(this),e),Math.round(Kt(sn.r*255,0,255))*65536+Math.round(Kt(sn.g*255,0,255))*256+Math.round(Kt(sn.b*255,0,255))}getHexString(e=wt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ot.workingColorSpace){ot.fromWorkingColorSpace(sn.copy(this),t);let n=sn.r,r=sn.g,s=sn.b,a=Math.max(n,r,s),o=Math.min(n,r,s),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case n:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-n)/h+2;break;case s:l=(n-r)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ot.workingColorSpace){return ot.fromWorkingColorSpace(sn.copy(this),t),e.r=sn.r,e.g=sn.g,e.b=sn.b,e}getStyle(e=wt){ot.fromWorkingColorSpace(sn.copy(this),e);let t=sn.r,n=sn.g,r=sn.b;return e!==wt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Ci),this.setHSL(Ci.h+e,Ci.s+t,Ci.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ci),e.getHSL(Ra);let n=ws(Ci.h,Ra.h,t),r=ws(Ci.s,Ra.s,t),s=ws(Ci.l,Ra.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},sn=new ae;ae.NAMES=zf;var _g=0,yn=class extends Fi{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_g++}),this.uuid=Un(),this.name="",this.blending=Zn,this.side=On,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Rs,this.blendDst=Ps,this.blendEquation=xn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ae(0,0,0),this.blendAlpha=0,this.depthFunc=Nr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=sd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=mr,this.stencilZFail=mr,this.stencilZPass=mr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Zn&&(n.blending=this.blending),this.side!==On&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Rs&&(n.blendSrc=this.blendSrc),this.blendDst!==Ps&&(n.blendDst=this.blendDst),this.blendEquation!==xn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Nr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==sd&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==mr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==mr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==mr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},zt=class extends yn{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new tn,this.combine=Ef,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var kt=new A,Pa=new W,Rt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Lc,this.updateRanges=[],this.gpuType=En,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Pa.fromBufferAttribute(this,t),Pa.applyMatrix3(e),this.setXY(t,Pa.x,Pa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix3(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix4(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyNormalMatrix(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.transformDirection(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Vn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=_t(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Vn(t,this.array)),t}setX(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Vn(t,this.array)),t}setY(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Vn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Vn(t,this.array)),t}setW(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array),r=_t(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array),r=_t(r,this.array),s=_t(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Lc&&(e.usage=this.usage),e}};var co=class extends Rt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var uo=class extends Rt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var st=class extends Rt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Sg=0,Ln=new je,Ol=new St,Tr=new A,Tn=new Dt,gs=new Dt,Yt=new A,mt=class i extends Fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Sg++}),this.uuid=Un(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(kf(e)?uo:co)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new et().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ln.makeRotationFromQuaternion(e),this.applyMatrix4(Ln),this}rotateX(e){return Ln.makeRotationX(e),this.applyMatrix4(Ln),this}rotateY(e){return Ln.makeRotationY(e),this.applyMatrix4(Ln),this}rotateZ(e){return Ln.makeRotationZ(e),this.applyMatrix4(Ln),this}translate(e,t,n){return Ln.makeTranslation(e,t,n),this.applyMatrix4(Ln),this}scale(e,t,n){return Ln.makeScale(e,t,n),this.applyMatrix4(Ln),this}lookAt(e){return Ol.lookAt(e),Ol.updateMatrix(),this.applyMatrix4(Ol.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Tr).negate(),this.translate(Tr.x,Tr.y,Tr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new st(n,3))}else{for(let n=0,r=t.count;n<r;n++){let s=e[n];t.setXYZ(n,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Dt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];Tn.setFromBufferAttribute(s),this.morphTargetsRelative?(Yt.addVectors(this.boundingBox.min,Tn.min),this.boundingBox.expandByPoint(Yt),Yt.addVectors(this.boundingBox.max,Tn.max),this.boundingBox.expandByPoint(Yt)):(this.boundingBox.expandByPoint(Tn.min),this.boundingBox.expandByPoint(Tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new A,1/0);return}if(e){let n=this.boundingSphere.center;if(Tn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];gs.setFromBufferAttribute(o),this.morphTargetsRelative?(Yt.addVectors(Tn.min,gs.min),Tn.expandByPoint(Yt),Yt.addVectors(Tn.max,gs.max),Tn.expandByPoint(Yt)):(Tn.expandByPoint(gs.min),Tn.expandByPoint(gs.max))}Tn.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)Yt.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Yt));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Yt.fromBufferAttribute(o,c),l&&(Tr.fromBufferAttribute(e,c),Yt.add(Tr)),r=Math.max(r,n.distanceToSquared(Yt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Rt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let P=0;P<n.count;P++)o[P]=new A,l[P]=new A;let c=new A,u=new A,h=new A,f=new W,p=new W,v=new W,b=new A,m=new A;function d(P,w,S){c.fromBufferAttribute(n,P),u.fromBufferAttribute(n,w),h.fromBufferAttribute(n,S),f.fromBufferAttribute(s,P),p.fromBufferAttribute(s,w),v.fromBufferAttribute(s,S),u.sub(c),h.sub(c),p.sub(f),v.sub(f);let I=1/(p.x*v.y-v.x*p.y);isFinite(I)&&(b.copy(u).multiplyScalar(v.y).addScaledVector(h,-p.y).multiplyScalar(I),m.copy(h).multiplyScalar(p.x).addScaledVector(u,-v.x).multiplyScalar(I),o[P].add(b),o[w].add(b),o[S].add(b),l[P].add(m),l[w].add(m),l[S].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let P=0,w=y.length;P<w;++P){let S=y[P],I=S.start,O=S.count;for(let U=I,k=I+O;U<k;U+=3)d(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let g=new A,x=new A,M=new A,_=new A;function E(P){M.fromBufferAttribute(r,P),_.copy(M);let w=o[P];g.copy(w),g.sub(M.multiplyScalar(M.dot(w))).normalize(),x.crossVectors(_,w);let I=x.dot(l[P])<0?-1:1;a.setXYZW(P,g.x,g.y,g.z,I)}for(let P=0,w=y.length;P<w;++P){let S=y[P],I=S.start,O=S.count;for(let U=I,k=I+O;U<k;U+=3)E(e.getX(U+0)),E(e.getX(U+1)),E(e.getX(U+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Rt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let r=new A,s=new A,a=new A,o=new A,l=new A,c=new A,u=new A,h=new A;if(e)for(let f=0,p=e.count;f<p;f+=3){let v=e.getX(f+0),b=e.getX(f+1),m=e.getX(f+2);r.fromBufferAttribute(t,v),s.fromBufferAttribute(t,b),a.fromBufferAttribute(t,m),u.subVectors(a,s),h.subVectors(r,s),u.cross(h),o.fromBufferAttribute(n,v),l.fromBufferAttribute(n,b),c.fromBufferAttribute(n,m),o.add(u),l.add(u),c.add(u),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(b,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=t.count;f<p;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),u.subVectors(a,s),h.subVectors(r,s),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Yt.fromBufferAttribute(e,t),Yt.normalize(),e.setXYZ(t,Yt.x,Yt.y,Yt.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,h=o.normalized,f=new c.constructor(l.length*u),p=0,v=0;for(let b=0,m=l.length;b<m;b++){o.isInterleavedBufferAttribute?p=l[b]*o.data.stride+o.offset:p=l[b]*u;for(let d=0;d<u;d++)f[v++]=c[p++]}return new Rt(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let o in r){let l=r[o],c=e(l,n);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let u=0,h=c.length;u<h;u++){let f=c[u],p=e(f,n);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let p=c[h];u.push(p.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],h=s[c];for(let f=0,p=h.length;f<p;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Md=new je,Qi=new pi,Ia=new fn,wd=new A,Da=new A,La=new A,Ua=new A,Fl=new A,Oa=new A,Td=new A,Fa=new A,lt=class extends St{constructor(e=new mt,t=new zt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){Oa.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=o[l],h=s[l];u!==0&&(Fl.fromBufferAttribute(h,e),a?Oa.addScaledVector(Fl,u):Oa.addScaledVector(Fl.sub(t),u))}t.add(Oa)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ia.copy(n.boundingSphere),Ia.applyMatrix4(s),Qi.copy(e.ray).recast(e.near),!(Ia.containsPoint(Qi.origin)===!1&&(Qi.intersectSphere(Ia,wd)===null||Qi.origin.distanceToSquared(wd)>(e.far-e.near)**2))&&(Md.copy(s).invert(),Qi.copy(e.ray).applyMatrix4(Md),!(n.boundingBox!==null&&Qi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Qi)))}_computeIntersections(e,t,n){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,f=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,b=f.length;v<b;v++){let m=f[v],d=a[m.materialIndex],y=Math.max(m.start,p.start),g=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let x=y,M=g;x<M;x+=3){let _=o.getX(x),E=o.getX(x+1),P=o.getX(x+2);r=Na(this,d,e,n,c,u,h,_,E,P),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let v=Math.max(0,p.start),b=Math.min(o.count,p.start+p.count);for(let m=v,d=b;m<d;m+=3){let y=o.getX(m),g=o.getX(m+1),x=o.getX(m+2);r=Na(this,a,e,n,c,u,h,y,g,x),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let v=0,b=f.length;v<b;v++){let m=f[v],d=a[m.materialIndex],y=Math.max(m.start,p.start),g=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let x=y,M=g;x<M;x+=3){let _=x,E=x+1,P=x+2;r=Na(this,d,e,n,c,u,h,_,E,P),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let v=Math.max(0,p.start),b=Math.min(l.count,p.start+p.count);for(let m=v,d=b;m<d;m+=3){let y=m,g=m+1,x=m+2;r=Na(this,a,e,n,c,u,h,y,g,x),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function Mg(i,e,t,n,r,s,a,o){let l;if(e.side===ln?l=n.intersectTriangle(a,s,r,!0,o):l=n.intersectTriangle(r,s,a,e.side===On,o),l===null)return null;Fa.copy(o),Fa.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Fa);return c<t.near||c>t.far?null:{distance:c,point:Fa.clone(),object:i}}function Na(i,e,t,n,r,s,a,o,l,c){i.getVertexPosition(o,Da),i.getVertexPosition(l,La),i.getVertexPosition(c,Ua);let u=Mg(i,e,t,n,Da,La,Ua,Td);if(u){let h=new A;Ii.getBarycoord(Td,Da,La,Ua,h),r&&(u.uv=Ii.getInterpolatedAttribute(r,o,l,c,h,new W)),s&&(u.uv1=Ii.getInterpolatedAttribute(s,o,l,c,h,new W)),a&&(u.normal=Ii.getInterpolatedAttribute(a,o,l,c,h,new A),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new A,materialIndex:0};Ii.getNormal(Da,La,Ua,f.normal),u.face=f,u.barycoord=h}return u}var pn=class i extends mt{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],u=[],h=[],f=0,p=0;v("z","y","x",-1,-1,n,t,e,a,s,0),v("z","y","x",1,-1,n,t,-e,a,s,1),v("x","z","y",1,1,e,n,t,r,a,2),v("x","z","y",1,-1,e,n,-t,r,a,3),v("x","y","z",1,-1,e,t,n,r,s,4),v("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new st(c,3)),this.setAttribute("normal",new st(u,3)),this.setAttribute("uv",new st(h,2));function v(b,m,d,y,g,x,M,_,E,P,w){let S=x/E,I=M/P,O=x/2,U=M/2,k=_/2,Y=E+1,z=P+1,Z=0,V=0,ee=new A;for(let se=0;se<z;se++){let ce=se*I-U;for(let Ee=0;Ee<Y;Ee++){let it=Ee*S-O;ee[b]=it*y,ee[m]=ce*g,ee[d]=k,c.push(ee.x,ee.y,ee.z),ee[b]=0,ee[m]=0,ee[d]=_>0?1:-1,u.push(ee.x,ee.y,ee.z),h.push(Ee/E),h.push(1-se/P),Z+=1}}for(let se=0;se<P;se++)for(let ce=0;ce<E;ce++){let Ee=f+ce+Y*se,it=f+ce+Y*(se+1),K=f+(ce+1)+Y*(se+1),ie=f+(ce+1)+Y*se;l.push(Ee,it,ie),l.push(it,K,ie),V+=6}o.addGroup(p,V,w),p+=V,f+=Z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Gr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function dn(i){let e={};for(let t=0;t<i.length;t++){let n=Gr(i[t]);for(let r in n)e[r]=n[r]}return e}function wg(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Hf(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ot.workingColorSpace}var Mn={clone:Gr,merge:dn},Tg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Eg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,We=class extends yn{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Tg,this.fragmentShader=Eg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Gr(e.uniforms),this.uniformsGroups=wg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Wr=class extends St{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new je,this.projectionMatrix=new je,this.projectionMatrixInverse=new je,this.coordinateSystem=hi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ri=new A,Ed=new W,Ad=new W,Ht=class extends Wr{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Vr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ur*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Vr*2*Math.atan(Math.tan(Ur*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ri.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ri.x,Ri.y).multiplyScalar(-e/Ri.z),Ri.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ri.x,Ri.y).multiplyScalar(-e/Ri.z)}getViewSize(e,t){return this.getViewBounds(e,Ed,Ad),t.subVectors(Ad,Ed)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ur*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*n/c,r*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Er=-90,Ar=1,Nc=class extends St{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Ht(Er,Ar,e,t);r.layers=this.layers,this.add(r);let s=new Ht(Er,Ar,e,t);s.layers=this.layers,this.add(s);let a=new Ht(Er,Ar,e,t);a.layers=this.layers,this.add(a);let o=new Ht(Er,Ar,e,t);o.layers=this.layers,this.add(o);let l=new Ht(Er,Ar,e,t);l.layers=this.layers,this.add(l);let c=new Ht(Er,Ar,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===hi)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ao)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;let b=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,l),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=b,e.setRenderTarget(n,5,r),e.render(t,u),e.setRenderTarget(h,f,p),e.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},ho=class extends Zt{constructor(e,t,n,r,s,a,o,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:Br,super(e,t,n,r,s,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Bc=class extends At{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new ho(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:an}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new pn(5,5,5),s=new We({name:"CubemapFromEquirect",uniforms:Gr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ln,blending:Vt});s.uniforms.tEquirect.value=t;let a=new lt(r,s),o=t.minFilter;return t.minFilter===Kn&&(t.minFilter=an),new Nc(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,r){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}},Nl=new A,Ag=new A,Cg=new et,ci=class{constructor(e=new A(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Nl.subVectors(n,t).cross(Ag.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Nl),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Cg.getNormalMatrix(e),r=this.coplanarPoint(Nl).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},er=new fn,Ba=new A,sr=class{constructor(e=new ci,t=new ci,n=new ci,r=new ci,s=new ci,a=new ci){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=hi){let n=this.planes,r=e.elements,s=r[0],a=r[1],o=r[2],l=r[3],c=r[4],u=r[5],h=r[6],f=r[7],p=r[8],v=r[9],b=r[10],m=r[11],d=r[12],y=r[13],g=r[14],x=r[15];if(n[0].setComponents(l-s,f-c,m-p,x-d).normalize(),n[1].setComponents(l+s,f+c,m+p,x+d).normalize(),n[2].setComponents(l+a,f+u,m+v,x+y).normalize(),n[3].setComponents(l-a,f-u,m-v,x-y).normalize(),n[4].setComponents(l-o,f-h,m-b,x-g).normalize(),t===hi)n[5].setComponents(l+o,f+h,m+b,x+g).normalize();else if(t===ao)n[5].setComponents(o,h,b,g).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),er.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),er.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(er)}intersectsSprite(e){return er.center.set(0,0,0),er.radius=.7071067811865476,er.applyMatrix4(e.matrixWorld),this.intersectsSphere(er)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Ba.x=r.normal.x>0?e.max.x:e.min.x,Ba.y=r.normal.y>0?e.max.y:e.min.y,Ba.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ba)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Vf(){let i=null,e=!1,t=null,n=null;function r(s,a){t(s,a),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function Rg(i){let e=new WeakMap;function t(o,l){let c=o.array,u=o.usage,h=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,u),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,l,c){let u=l.array,h=l.updateRanges;if(i.bindBuffer(c,o),h.length===0)i.bufferSubData(c,0,u);else{h.sort((p,v)=>p.start-v.start);let f=0;for(let p=1;p<h.length;p++){let v=h[f],b=h[p];b.start<=v.start+v.count+1?v.count=Math.max(v.count,b.start+b.count-v.start):(++f,h[f]=b)}h.length=f+1;for(let p=0,v=h.length;p<v;p++){let b=h[p];i.bufferSubData(c,b.start*u.BYTES_PER_ELEMENT,u,b.start,b.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var An=class i extends mt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(r),c=o+1,u=l+1,h=e/o,f=t/l,p=[],v=[],b=[],m=[];for(let d=0;d<u;d++){let y=d*f-a;for(let g=0;g<c;g++){let x=g*h-s;v.push(x,-y,0),b.push(0,0,1),m.push(g/o),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let y=0;y<o;y++){let g=y+c*d,x=y+c*(d+1),M=y+1+c*(d+1),_=y+1+c*d;p.push(g,x,_),p.push(x,M,_)}this.setIndex(p),this.setAttribute("position",new st(v,3)),this.setAttribute("normal",new st(b,3)),this.setAttribute("uv",new st(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Pg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ig=`#ifdef USE_ALPHAHASH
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
#endif`,Dg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Lg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ug=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Og=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Fg=`#ifdef USE_AOMAP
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
#endif`,Ng=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Bg=`#ifdef USE_BATCHING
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
#endif`,kg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,zg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Hg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Vg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Gg=`#ifdef USE_IRIDESCENCE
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
#endif`,Wg=`#ifdef USE_BUMPMAP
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
#endif`,qg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Xg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,jg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Yg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Kg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Zg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,$g=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Jg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Qg=`#define PI 3.141592653589793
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
} // validated`,e0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,t0=`vec3 transformedNormal = objectNormal;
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
#endif`,n0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,i0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,r0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,s0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,a0="gl_FragColor = linearToOutputTexel( gl_FragColor );",o0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,l0=`#ifdef USE_ENVMAP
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
#endif`,c0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,u0=`#ifdef USE_ENVMAP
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
#endif`,h0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,d0=`#ifdef USE_ENVMAP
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
#endif`,f0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,p0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,m0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,g0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,v0=`#ifdef USE_GRADIENTMAP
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
}`,b0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,x0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,y0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,_0=`uniform bool receiveShadow;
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
#endif`,S0=`#ifdef USE_ENVMAP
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
#endif`,M0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,w0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,T0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,E0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,A0=`PhysicalMaterial material;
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
#endif`,C0=`struct PhysicalMaterial {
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
}`,R0=`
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
		#ifdef TOON
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
		#else
		if ( directLight.visible && dot( geometryNormal, directLight.direction ) > 0.0 ) RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
		#endif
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
		#ifdef TOON
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
		#else
		if ( directLight.visible && dot( geometryNormal, directLight.direction ) > 0.0 ) RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
		#endif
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
		#ifdef TOON
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
		#else
		if ( directLight.visible && dot( geometryNormal, directLight.direction ) > 0.0 ) RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
		#endif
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
#endif`,P0=`#if defined( RE_IndirectDiffuse )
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
#endif`,I0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,D0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,L0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,U0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,O0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,F0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,N0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,B0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,k0=`#if defined( USE_POINTS_UV )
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
#endif`,z0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,H0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,V0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,G0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,W0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,q0=`#ifdef USE_MORPHTARGETS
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
#endif`,X0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,j0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Y0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,K0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Z0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,J0=`#ifdef USE_NORMALMAP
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
#endif`,Q0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ev=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,tv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,nv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,iv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,rv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,sv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,av=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ov=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,lv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,cv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,uv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,hv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,dv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,pv=`float getShadowMask() {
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
}`,mv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,gv=`#ifdef USE_SKINNING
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
#endif`,vv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,bv=`#ifdef USE_SKINNING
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
#endif`,xv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,yv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_v=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Sv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Mv=`#ifdef USE_TRANSMISSION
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
#endif`,wv=`#ifdef USE_TRANSMISSION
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
#endif`,Tv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ev=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Av=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Rv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Pv=`uniform sampler2D t2D;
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
}`,Iv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Lv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Uv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ov=`#include <common>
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
}`,Fv=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Nv=`#define DISTANCE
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
}`,Bv=`#define DISTANCE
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
}`,kv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,zv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hv=`uniform float scale;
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
}`,Vv=`uniform vec3 diffuse;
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
}`,Gv=`#include <common>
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
}`,Wv=`uniform vec3 diffuse;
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
}`,qv=`#define LAMBERT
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
}`,Xv=`#define LAMBERT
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
}`,jv=`#define MATCAP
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
}`,Yv=`#define MATCAP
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
}`,Kv=`#define NORMAL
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
}`,Zv=`#define NORMAL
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
}`,$v=`#define PHONG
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
}`,Jv=`#define PHONG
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
}`,Qv=`#define STANDARD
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
}`,eb=`#define STANDARD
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
}`,tb=`#define TOON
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
}`,nb=`#define TOON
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
}`,ib=`uniform float size;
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
}`,rb=`uniform vec3 diffuse;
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
}`,sb=`#include <common>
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
}`,ab=`uniform vec3 color;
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
}`,ob=`uniform float rotation;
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
}`,lb=`uniform vec3 diffuse;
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
}`,rt={alphahash_fragment:Pg,alphahash_pars_fragment:Ig,alphamap_fragment:Dg,alphamap_pars_fragment:Lg,alphatest_fragment:Ug,alphatest_pars_fragment:Og,aomap_fragment:Fg,aomap_pars_fragment:Ng,batching_pars_vertex:Bg,batching_vertex:kg,begin_vertex:zg,beginnormal_vertex:Hg,bsdfs:Vg,iridescence_fragment:Gg,bumpmap_pars_fragment:Wg,clipping_planes_fragment:qg,clipping_planes_pars_fragment:Xg,clipping_planes_pars_vertex:jg,clipping_planes_vertex:Yg,color_fragment:Kg,color_pars_fragment:Zg,color_pars_vertex:$g,color_vertex:Jg,common:Qg,cube_uv_reflection_fragment:e0,defaultnormal_vertex:t0,displacementmap_pars_vertex:n0,displacementmap_vertex:i0,emissivemap_fragment:r0,emissivemap_pars_fragment:s0,colorspace_fragment:a0,colorspace_pars_fragment:o0,envmap_fragment:l0,envmap_common_pars_fragment:c0,envmap_pars_fragment:u0,envmap_pars_vertex:h0,envmap_physical_pars_fragment:S0,envmap_vertex:d0,fog_vertex:f0,fog_pars_vertex:p0,fog_fragment:m0,fog_pars_fragment:g0,gradientmap_pars_fragment:v0,lightmap_pars_fragment:b0,lights_lambert_fragment:x0,lights_lambert_pars_fragment:y0,lights_pars_begin:_0,lights_toon_fragment:M0,lights_toon_pars_fragment:w0,lights_phong_fragment:T0,lights_phong_pars_fragment:E0,lights_physical_fragment:A0,lights_physical_pars_fragment:C0,lights_fragment_begin:R0,lights_fragment_maps:P0,lights_fragment_end:I0,logdepthbuf_fragment:D0,logdepthbuf_pars_fragment:L0,logdepthbuf_pars_vertex:U0,logdepthbuf_vertex:O0,map_fragment:F0,map_pars_fragment:N0,map_particle_fragment:B0,map_particle_pars_fragment:k0,metalnessmap_fragment:z0,metalnessmap_pars_fragment:H0,morphinstance_vertex:V0,morphcolor_vertex:G0,morphnormal_vertex:W0,morphtarget_pars_vertex:q0,morphtarget_vertex:X0,normal_fragment_begin:j0,normal_fragment_maps:Y0,normal_pars_fragment:K0,normal_pars_vertex:Z0,normal_vertex:$0,normalmap_pars_fragment:J0,clearcoat_normal_fragment_begin:Q0,clearcoat_normal_fragment_maps:ev,clearcoat_pars_fragment:tv,iridescence_pars_fragment:nv,opaque_fragment:iv,packing:rv,premultiplied_alpha_fragment:sv,project_vertex:av,dithering_fragment:ov,dithering_pars_fragment:lv,roughnessmap_fragment:cv,roughnessmap_pars_fragment:uv,shadowmap_pars_fragment:hv,shadowmap_pars_vertex:dv,shadowmap_vertex:fv,shadowmask_pars_fragment:pv,skinbase_vertex:mv,skinning_pars_vertex:gv,skinning_vertex:vv,skinnormal_vertex:bv,specularmap_fragment:xv,specularmap_pars_fragment:yv,tonemapping_fragment:_v,tonemapping_pars_fragment:Sv,transmission_fragment:Mv,transmission_pars_fragment:wv,uv_pars_fragment:Tv,uv_pars_vertex:Ev,uv_vertex:Av,worldpos_vertex:Cv,background_vert:Rv,background_frag:Pv,backgroundCube_vert:Iv,backgroundCube_frag:Dv,cube_vert:Lv,cube_frag:Uv,depth_vert:Ov,depth_frag:Fv,distanceRGBA_vert:Nv,distanceRGBA_frag:Bv,equirect_vert:kv,equirect_frag:zv,linedashed_vert:Hv,linedashed_frag:Vv,meshbasic_vert:Gv,meshbasic_frag:Wv,meshlambert_vert:qv,meshlambert_frag:Xv,meshmatcap_vert:jv,meshmatcap_frag:Yv,meshnormal_vert:Kv,meshnormal_frag:Zv,meshphong_vert:$v,meshphong_frag:Jv,meshphysical_vert:Qv,meshphysical_frag:eb,meshtoon_vert:tb,meshtoon_frag:nb,points_vert:ib,points_frag:rb,shadow_vert:sb,shadow_frag:ab,sprite_vert:ob,sprite_frag:lb},ye={common:{diffuse:{value:new ae(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},envMapRotation:{value:new et},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new W(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ae(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ae(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new ae(16777215)},opacity:{value:1},center:{value:new W(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}},Yn={basic:{uniforms:dn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.fog]),vertexShader:rt.meshbasic_vert,fragmentShader:rt.meshbasic_frag},lambert:{uniforms:dn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new ae(0)}}]),vertexShader:rt.meshlambert_vert,fragmentShader:rt.meshlambert_frag},phong:{uniforms:dn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new ae(0)},specular:{value:new ae(1118481)},shininess:{value:30}}]),vertexShader:rt.meshphong_vert,fragmentShader:rt.meshphong_frag},standard:{uniforms:dn([ye.common,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.roughnessmap,ye.metalnessmap,ye.fog,ye.lights,{emissive:{value:new ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag},toon:{uniforms:dn([ye.common,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.gradientmap,ye.fog,ye.lights,{emissive:{value:new ae(0)}}]),vertexShader:rt.meshtoon_vert,fragmentShader:rt.meshtoon_frag},matcap:{uniforms:dn([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,{matcap:{value:null}}]),vertexShader:rt.meshmatcap_vert,fragmentShader:rt.meshmatcap_frag},points:{uniforms:dn([ye.points,ye.fog]),vertexShader:rt.points_vert,fragmentShader:rt.points_frag},dashed:{uniforms:dn([ye.common,ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rt.linedashed_vert,fragmentShader:rt.linedashed_frag},depth:{uniforms:dn([ye.common,ye.displacementmap]),vertexShader:rt.depth_vert,fragmentShader:rt.depth_frag},normal:{uniforms:dn([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,{opacity:{value:1}}]),vertexShader:rt.meshnormal_vert,fragmentShader:rt.meshnormal_frag},sprite:{uniforms:dn([ye.sprite,ye.fog]),vertexShader:rt.sprite_vert,fragmentShader:rt.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rt.background_vert,fragmentShader:rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new et}},vertexShader:rt.backgroundCube_vert,fragmentShader:rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rt.cube_vert,fragmentShader:rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rt.equirect_vert,fragmentShader:rt.equirect_frag},distanceRGBA:{uniforms:dn([ye.common,ye.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rt.distanceRGBA_vert,fragmentShader:rt.distanceRGBA_frag},shadow:{uniforms:dn([ye.lights,ye.fog,{color:{value:new ae(0)},opacity:{value:1}}]),vertexShader:rt.shadow_vert,fragmentShader:rt.shadow_frag}};Yn.physical={uniforms:dn([Yn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new W(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new ae(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new W},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new ae(0)},specularColor:{value:new ae(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new W},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag};var ka={r:0,b:0,g:0},tr=new tn,cb=new je;function ub(i,e,t,n,r,s,a){let o=new ae(0),l=s===!0?0:1,c,u,h=null,f=0,p=null;function v(y){let g=y.isScene===!0?y.background:null;return g&&g.isTexture&&(g=(y.backgroundBlurriness>0?t:e).get(g)),g}function b(y){let g=!1,x=v(y);x===null?d(o,l):x&&x.isColor&&(d(x,1),g=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?n.buffers.color.setClear(0,0,0,1,a):M==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||g)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(y,g){let x=v(g);x&&(x.isCubeTexture||x.mapping===Fo)?(u===void 0&&(u=new lt(new pn(1,1,1),new We({name:"BackgroundCubeMaterial",uniforms:Gr(Yn.backgroundCube.uniforms),vertexShader:Yn.backgroundCube.vertexShader,fragmentShader:Yn.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(M,_,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),tr.copy(g.backgroundRotation),tr.x*=-1,tr.y*=-1,tr.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(tr.y*=-1,tr.z*=-1),u.material.uniforms.envMap.value=x,u.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(cb.makeRotationFromEuler(tr)),u.material.toneMapped=ot.getTransfer(x.colorSpace)!==yt,(h!==x||f!==x.version||p!==i.toneMapping)&&(u.material.needsUpdate=!0,h=x,f=x.version,p=i.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new lt(new An(2,2),new We({name:"BackgroundMaterial",uniforms:Gr(Yn.background.uniforms),vertexShader:Yn.background.vertexShader,fragmentShader:Yn.background.fragmentShader,side:On,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,c.material.toneMapped=ot.getTransfer(x.colorSpace)!==yt,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||f!==x.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,f=x.version,p=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function d(y,g){y.getRGB(ka,Hf(i)),n.buffers.color.setClear(ka.r,ka.g,ka.b,g,a)}return{getClearColor:function(){return o},setClearColor:function(y,g=1){o.set(y),l=g,d(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,d(o,l)},render:b,addToRenderList:m}}function hb(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=f(null),s=r,a=!1;function o(S,I,O,U,k){let Y=!1,z=h(U,O,I);s!==z&&(s=z,c(s.object)),Y=p(S,U,O,k),Y&&v(S,U,O,k),k!==null&&e.update(k,i.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,x(S,I,O,U),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return i.createVertexArray()}function c(S){return i.bindVertexArray(S)}function u(S){return i.deleteVertexArray(S)}function h(S,I,O){let U=O.wireframe===!0,k=n[S.id];k===void 0&&(k={},n[S.id]=k);let Y=k[I.id];Y===void 0&&(Y={},k[I.id]=Y);let z=Y[U];return z===void 0&&(z=f(l()),Y[U]=z),z}function f(S){let I=[],O=[],U=[];for(let k=0;k<t;k++)I[k]=0,O[k]=0,U[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:O,attributeDivisors:U,object:S,attributes:{},index:null}}function p(S,I,O,U){let k=s.attributes,Y=I.attributes,z=0,Z=O.getAttributes();for(let V in Z)if(Z[V].location>=0){let se=k[V],ce=Y[V];if(ce===void 0&&(V==="instanceMatrix"&&S.instanceMatrix&&(ce=S.instanceMatrix),V==="instanceColor"&&S.instanceColor&&(ce=S.instanceColor)),se===void 0||se.attribute!==ce||ce&&se.data!==ce.data)return!0;z++}return s.attributesNum!==z||s.index!==U}function v(S,I,O,U){let k={},Y=I.attributes,z=0,Z=O.getAttributes();for(let V in Z)if(Z[V].location>=0){let se=Y[V];se===void 0&&(V==="instanceMatrix"&&S.instanceMatrix&&(se=S.instanceMatrix),V==="instanceColor"&&S.instanceColor&&(se=S.instanceColor));let ce={};ce.attribute=se,se&&se.data&&(ce.data=se.data),k[V]=ce,z++}s.attributes=k,s.attributesNum=z,s.index=U}function b(){let S=s.newAttributes;for(let I=0,O=S.length;I<O;I++)S[I]=0}function m(S){d(S,0)}function d(S,I){let O=s.newAttributes,U=s.enabledAttributes,k=s.attributeDivisors;O[S]=1,U[S]===0&&(i.enableVertexAttribArray(S),U[S]=1),k[S]!==I&&(i.vertexAttribDivisor(S,I),k[S]=I)}function y(){let S=s.newAttributes,I=s.enabledAttributes;for(let O=0,U=I.length;O<U;O++)I[O]!==S[O]&&(i.disableVertexAttribArray(O),I[O]=0)}function g(S,I,O,U,k,Y,z){z===!0?i.vertexAttribIPointer(S,I,O,k,Y):i.vertexAttribPointer(S,I,O,U,k,Y)}function x(S,I,O,U){b();let k=U.attributes,Y=O.getAttributes(),z=I.defaultAttributeValues;for(let Z in Y){let V=Y[Z];if(V.location>=0){let ee=k[Z];if(ee===void 0&&(Z==="instanceMatrix"&&S.instanceMatrix&&(ee=S.instanceMatrix),Z==="instanceColor"&&S.instanceColor&&(ee=S.instanceColor)),ee!==void 0){let se=ee.normalized,ce=ee.itemSize,Ee=e.get(ee);if(Ee===void 0)continue;let it=Ee.buffer,K=Ee.type,ie=Ee.bytesPerElement,Ae=K===i.INT||K===i.UNSIGNED_INT||ee.gpuType===_u;if(ee.isInterleavedBufferAttribute){let de=ee.data,Pe=de.stride,Be=ee.offset;if(de.isInstancedInterleavedBuffer){for(let Ce=0;Ce<V.locationSize;Ce++)d(V.location+Ce,de.meshPerAttribute);S.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let Ce=0;Ce<V.locationSize;Ce++)m(V.location+Ce);i.bindBuffer(i.ARRAY_BUFFER,it);for(let Ce=0;Ce<V.locationSize;Ce++)g(V.location+Ce,ce/V.locationSize,K,se,Pe*ie,(Be+ce/V.locationSize*Ce)*ie,Ae)}else{if(ee.isInstancedBufferAttribute){for(let de=0;de<V.locationSize;de++)d(V.location+de,ee.meshPerAttribute);S.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let de=0;de<V.locationSize;de++)m(V.location+de);i.bindBuffer(i.ARRAY_BUFFER,it);for(let de=0;de<V.locationSize;de++)g(V.location+de,ce/V.locationSize,K,se,ce*ie,ce/V.locationSize*de*ie,Ae)}}else if(z!==void 0){let se=z[Z];if(se!==void 0)switch(se.length){case 2:i.vertexAttrib2fv(V.location,se);break;case 3:i.vertexAttrib3fv(V.location,se);break;case 4:i.vertexAttrib4fv(V.location,se);break;default:i.vertexAttrib1fv(V.location,se)}}}}y()}function M(){P();for(let S in n){let I=n[S];for(let O in I){let U=I[O];for(let k in U)u(U[k].object),delete U[k];delete I[O]}delete n[S]}}function _(S){if(n[S.id]===void 0)return;let I=n[S.id];for(let O in I){let U=I[O];for(let k in U)u(U[k].object),delete U[k];delete I[O]}delete n[S.id]}function E(S){for(let I in n){let O=n[I];if(O[S.id]===void 0)continue;let U=O[S.id];for(let k in U)u(U[k].object),delete U[k];delete O[S.id]}}function P(){w(),a=!0,s!==r&&(s=r,c(s.object))}function w(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:P,resetDefaultState:w,dispose:M,releaseStatesOfGeometry:_,releaseStatesOfProgram:E,initAttributes:b,enableAttribute:m,disableUnusedAttributes:y}}function db(i,e,t){let n;function r(c){n=c}function s(c,u){i.drawArrays(n,c,u),t.update(u,n,1)}function a(c,u,h){h!==0&&(i.drawArraysInstanced(n,c,u,h),t.update(u,n,h))}function o(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let p=0;for(let v=0;v<h;v++)p+=u[v];t.update(p,n,1)}function l(c,u,h,f){if(h===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let v=0;v<c.length;v++)a(c[v],u[v],f[v]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,u,0,f,0,h);let v=0;for(let b=0;b<h;b++)v+=u[b]*f[b];t.update(v,n,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function fb(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(E){return!(E!==on&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){let P=E===nn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==Wt&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==En&&!P)}function l(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),g=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=v>0,_=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:v,maxTextureSize:b,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:y,maxVaryings:g,maxFragmentUniforms:x,vertexTextures:M,maxSamples:_}}function pb(i){let e=this,t=null,n=0,r=!1,s=!1,a=new ci,o=new et,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let p=h.length!==0||f||n!==0||r;return r=f,n=h.length,p},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,p){let v=h.clippingPlanes,b=h.clipIntersection,m=h.clipShadows,d=i.get(h);if(!r||v===null||v.length===0||s&&!m)s?u(null):c();else{let y=s?0:n,g=y*4,x=d.clippingState||null;l.value=x,x=u(v,f,g,p);for(let M=0;M!==g;++M)x[M]=t[M];d.clippingState=x,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,p,v){let b=h!==null?h.length:0,m=null;if(b!==0){if(m=l.value,v!==!0||m===null){let d=p+b*4,y=f.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<d)&&(m=new Float32Array(d));for(let g=0,x=p;g!==b;++g,x+=4)a.copy(h[g]).applyMatrix4(y,o),a.normal.toArray(m,x),m[x+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,m}}function mb(i){let e=new WeakMap;function t(a,o){return o===Is?a.mapping=Br:o===ac&&(a.mapping=kr),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Is||o===ac)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Bc(l.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",r),t(c.texture,a.mapping)}else return null}}return a}function r(a){let o=a.target;o.removeEventListener("dispose",r);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var $n=class extends Wr{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,a=n+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ir=4,Cd=[.125,.215,.35,.446,.526,.582],rr=20,Bl=new $n,Rd=new ae,kl=null,zl=0,Hl=0,Vl=!1,ir=(1+Math.sqrt(5))/2,Cr=1/ir,Pd=[new A(-ir,Cr,0),new A(ir,Cr,0),new A(-Cr,0,ir),new A(Cr,0,ir),new A(0,ir,-Cr),new A(0,ir,Cr),new A(-1,1,-1),new A(1,1,-1),new A(-1,1,1),new A(1,1,1)],qr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100){kl=this._renderer.getRenderTarget(),zl=this._renderer.getActiveCubeFace(),Hl=this._renderer.getActiveMipmapLevel(),Vl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ld(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Dd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(kl,zl,Hl),this._renderer.xr.enabled=Vl,e.scissorTest=!1,za(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Br||e.mapping===kr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),kl=this._renderer.getRenderTarget(),zl=this._renderer.getActiveCubeFace(),Hl=this._renderer.getActiveMipmapLevel(),Vl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:an,minFilter:an,generateMipmaps:!1,type:nn,format:on,colorSpace:Jt,depthBuffer:!1},r=Id(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Id(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=gb(s)),this._blurMaterial=vb(s,e,t)}return r}_compileMaterial(e){let t=new lt(this._lodPlanes[0],e);this._renderer.compile(t,Bl)}_sceneToCubeUV(e,t,n,r){let o=new Ht(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,f=u.toneMapping;u.getClearColor(Rd),u.toneMapping=Li,u.autoClear=!1;let p=new zt({name:"PMREM.Background",side:ln,depthWrite:!1,depthTest:!1}),v=new lt(new pn,p),b=!1,m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,b=!0):(p.color.copy(Rd),b=!0);for(let d=0;d<6;d++){let y=d%3;y===0?(o.up.set(0,l[d],0),o.lookAt(c[d],0,0)):y===1?(o.up.set(0,0,l[d]),o.lookAt(0,c[d],0)):(o.up.set(0,l[d],0),o.lookAt(0,0,c[d]));let g=this._cubeSize;za(r,y*g,d>2?g:0,g,g),u.setRenderTarget(r),b&&u.render(v,o),u.render(e,o)}v.geometry.dispose(),v.material.dispose(),u.toneMapping=f,u.autoClear=h,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===Br||e.mapping===kr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ld()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Dd());let s=r?this._cubemapMaterial:this._equirectMaterial,a=new lt(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;let l=this._cubeSize;za(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,Bl)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Pd[(r-s-1)%Pd.length];this._blur(e,s-1,s,a,o)}t.autoClear=n}_blur(e,t,n,r,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,"latitudinal",s),this._halfBlur(a,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new lt(this._lodPlanes[r],c),f=c.uniforms,p=this._sizeLods[n]-1,v=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*rr-1),b=s/v,m=isFinite(s)?1+Math.floor(u*b):rr;m>rr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${rr}`);let d=[],y=0;for(let E=0;E<rr;++E){let P=E/b,w=Math.exp(-P*P/2);d.push(w),E===0?y+=w:E<m&&(y+=2*w)}for(let E=0;E<d.length;E++)d[E]=d[E]/y;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:g}=this;f.dTheta.value=v,f.mipInt.value=g-n;let x=this._sizeLods[r],M=3*x*(r>g-Ir?r-g+Ir:0),_=4*(this._cubeSize-x);za(t,M,_,3*x,2*x),l.setRenderTarget(t),l.render(h,Bl)}};function gb(i){let e=[],t=[],n=[],r=i,s=i-Ir+1+Cd.length;for(let a=0;a<s;a++){let o=Math.pow(2,r);t.push(o);let l=1/o;a>i-Ir?l=Cd[a-i+Ir-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),u=-c,h=1+c,f=[u,u,h,u,h,h,u,u,h,h,u,h],p=6,v=6,b=3,m=2,d=1,y=new Float32Array(b*v*p),g=new Float32Array(m*v*p),x=new Float32Array(d*v*p);for(let _=0;_<p;_++){let E=_%3*2/3-1,P=_>2?0:-1,w=[E,P,0,E+2/3,P,0,E+2/3,P+1,0,E,P,0,E+2/3,P+1,0,E,P+1,0];y.set(w,b*v*_),g.set(f,m*v*_);let S=[_,_,_,_,_,_];x.set(S,d*v*_)}let M=new mt;M.setAttribute("position",new Rt(y,b)),M.setAttribute("uv",new Rt(g,m)),M.setAttribute("faceIndex",new Rt(x,d)),e.push(M),r>Ir&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Id(i,e,t){let n=new At(i,e,t);return n.texture.mapping=Fo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function za(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function vb(i,e,t){let n=new Float32Array(rr),r=new A(0,1,0);return new We({name:"SphericalGaussianBlur",defines:{n:rr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Ru(),fragmentShader:`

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
		`,blending:Vt,depthTest:!1,depthWrite:!1})}function Dd(){return new We({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ru(),fragmentShader:`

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
		`,blending:Vt,depthTest:!1,depthWrite:!1})}function Ld(){return new We({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ru(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Vt,depthTest:!1,depthWrite:!1})}function Ru(){return`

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
	`}function bb(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===Is||l===ac,u=l===Br||l===kr;if(c||u){let h=e.get(o),f=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new qr(i)),h=c?t.fromEquirectangular(o,h):t.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{let p=o.image;return c&&p&&p.height>0||u&&p&&r(p)?(t===null&&(t=new qr(i)),h=c?t.fromEquirectangular(o):t.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",s),h.texture):null}}}return o}function r(o){let l=0,c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function s(o){let l=o.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function xb(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&_s("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function yb(i,e,t,n){let r={},s=new WeakMap;function a(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let v in f.attributes)e.remove(f.attributes[v]);for(let v in f.morphAttributes){let b=f.morphAttributes[v];for(let m=0,d=b.length;m<d;m++)e.remove(b[m])}f.removeEventListener("dispose",a),delete r[f.id];let p=s.get(f);p&&(e.remove(p),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(h,f){return r[f.id]===!0||(f.addEventListener("dispose",a),r[f.id]=!0,t.memory.geometries++),f}function l(h){let f=h.attributes;for(let v in f)e.update(f[v],i.ARRAY_BUFFER);let p=h.morphAttributes;for(let v in p){let b=p[v];for(let m=0,d=b.length;m<d;m++)e.update(b[m],i.ARRAY_BUFFER)}}function c(h){let f=[],p=h.index,v=h.attributes.position,b=0;if(p!==null){let y=p.array;b=p.version;for(let g=0,x=y.length;g<x;g+=3){let M=y[g+0],_=y[g+1],E=y[g+2];f.push(M,_,_,E,E,M)}}else if(v!==void 0){let y=v.array;b=v.version;for(let g=0,x=y.length/3-1;g<x;g+=3){let M=g+0,_=g+1,E=g+2;f.push(M,_,_,E,E,M)}}else return;let m=new(kf(f)?uo:co)(f,1);m.version=b;let d=s.get(h);d&&e.remove(d),s.set(h,m)}function u(h){let f=s.get(h);if(f){let p=h.index;p!==null&&f.version<p.version&&c(h)}else c(h);return s.get(h)}return{get:o,update:l,getWireframeAttribute:u}}function _b(i,e,t){let n;function r(f){n=f}let s,a;function o(f){s=f.type,a=f.bytesPerElement}function l(f,p){i.drawElements(n,p,s,f*a),t.update(p,n,1)}function c(f,p,v){v!==0&&(i.drawElementsInstanced(n,p,s,f*a,v),t.update(p,n,v))}function u(f,p,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,s,f,0,v);let m=0;for(let d=0;d<v;d++)m+=p[d];t.update(m,n,1)}function h(f,p,v,b){if(v===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<f.length;d++)c(f[d]/a,p[d],b[d]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,s,f,0,b,0,v);let d=0;for(let y=0;y<v;y++)d+=p[y]*b[y];t.update(d,n,1)}}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Sb(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function Mb(i,e,t){let n=new WeakMap,r=new Xe;function s(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(o);if(f===void 0||f.count!==h){let w=function(){E.dispose(),n.delete(o),o.removeEventListener("dispose",w)};f!==void 0&&f.texture.dispose();let p=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],g=0;p===!0&&(g=1),v===!0&&(g=2),b===!0&&(g=3);let x=o.attributes.position.count*g,M=1;x>e.maxTextureSize&&(M=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let _=new Float32Array(x*M*4*h),E=new lo(_,x,M,h);E.type=En,E.needsUpdate=!0;let P=g*4;for(let S=0;S<h;S++){let I=m[S],O=d[S],U=y[S],k=x*M*4*S;for(let Y=0;Y<I.count;Y++){let z=Y*P;p===!0&&(r.fromBufferAttribute(I,Y),_[k+z+0]=r.x,_[k+z+1]=r.y,_[k+z+2]=r.z,_[k+z+3]=0),v===!0&&(r.fromBufferAttribute(O,Y),_[k+z+4]=r.x,_[k+z+5]=r.y,_[k+z+6]=r.z,_[k+z+7]=0),b===!0&&(r.fromBufferAttribute(U,Y),_[k+z+8]=r.x,_[k+z+9]=r.y,_[k+z+10]=r.z,_[k+z+11]=U.itemSize===4?r.w:1)}}f={count:h,texture:E,size:new W(x,M)},n.set(o,f),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let b=0;b<c.length;b++)p+=c[b];let v=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:s}}function wb(i,e,t,n){let r=new WeakMap;function s(l){let c=n.render.frame,u=l.geometry,h=e.get(l,u);if(r.get(h)!==c&&(e.update(h),r.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return h}function a(){r=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:a}}var Ni=class extends Zt{constructor(e,t,n,r,s,a,o,l,c,u=Lr){if(u!==Lr&&u!==Oi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Lr&&(n=fi),n===void 0&&u===Oi&&(n=Ui),super(null,r,s,a,o,l,u,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:It,this.minFilter=l!==void 0?l:It,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Gf=new Zt,Ud=new Ni(1,1),Wf=new lo,qf=new Fc,Xf=new ho,Od=[],Fd=[],Nd=new Float32Array(16),Bd=new Float32Array(9),kd=new Float32Array(4);function ss(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=Od[r];if(s===void 0&&(s=new Float32Array(r),Od[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function qt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Xt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ko(i,e){let t=Fd[e];t===void 0&&(t=new Int32Array(e),Fd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Tb(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Eb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;i.uniform2fv(this.addr,e),Xt(t,e)}}function Ab(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(qt(t,e))return;i.uniform3fv(this.addr,e),Xt(t,e)}}function Cb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;i.uniform4fv(this.addr,e),Xt(t,e)}}function Rb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(qt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Xt(t,e)}else{if(qt(t,n))return;kd.set(n),i.uniformMatrix2fv(this.addr,!1,kd),Xt(t,n)}}function Pb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(qt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Xt(t,e)}else{if(qt(t,n))return;Bd.set(n),i.uniformMatrix3fv(this.addr,!1,Bd),Xt(t,n)}}function Ib(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(qt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Xt(t,e)}else{if(qt(t,n))return;Nd.set(n),i.uniformMatrix4fv(this.addr,!1,Nd),Xt(t,n)}}function Db(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Lb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;i.uniform2iv(this.addr,e),Xt(t,e)}}function Ub(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;i.uniform3iv(this.addr,e),Xt(t,e)}}function Ob(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;i.uniform4iv(this.addr,e),Xt(t,e)}}function Fb(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Nb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;i.uniform2uiv(this.addr,e),Xt(t,e)}}function Bb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;i.uniform3uiv(this.addr,e),Xt(t,e)}}function kb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;i.uniform4uiv(this.addr,e),Xt(t,e)}}function zb(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(Ud.compareFunction=Bf,s=Ud):s=Gf,t.setTexture2D(e||s,r)}function Hb(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||qf,r)}function Vb(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||Xf,r)}function Gb(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Wf,r)}function Wb(i){switch(i){case 5126:return Tb;case 35664:return Eb;case 35665:return Ab;case 35666:return Cb;case 35674:return Rb;case 35675:return Pb;case 35676:return Ib;case 5124:case 35670:return Db;case 35667:case 35671:return Lb;case 35668:case 35672:return Ub;case 35669:case 35673:return Ob;case 5125:return Fb;case 36294:return Nb;case 36295:return Bb;case 36296:return kb;case 35678:case 36198:case 36298:case 36306:case 35682:return zb;case 35679:case 36299:case 36307:return Hb;case 35680:case 36300:case 36308:case 36293:return Vb;case 36289:case 36303:case 36311:case 36292:return Gb}}function qb(i,e){i.uniform1fv(this.addr,e)}function Xb(i,e){let t=ss(e,this.size,2);i.uniform2fv(this.addr,t)}function jb(i,e){let t=ss(e,this.size,3);i.uniform3fv(this.addr,t)}function Yb(i,e){let t=ss(e,this.size,4);i.uniform4fv(this.addr,t)}function Kb(i,e){let t=ss(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Zb(i,e){let t=ss(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function $b(i,e){let t=ss(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Jb(i,e){i.uniform1iv(this.addr,e)}function Qb(i,e){i.uniform2iv(this.addr,e)}function ex(i,e){i.uniform3iv(this.addr,e)}function tx(i,e){i.uniform4iv(this.addr,e)}function nx(i,e){i.uniform1uiv(this.addr,e)}function ix(i,e){i.uniform2uiv(this.addr,e)}function rx(i,e){i.uniform3uiv(this.addr,e)}function sx(i,e){i.uniform4uiv(this.addr,e)}function ax(i,e,t){let n=this.cache,r=e.length,s=ko(t,r);qt(n,s)||(i.uniform1iv(this.addr,s),Xt(n,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||Gf,s[a])}function ox(i,e,t){let n=this.cache,r=e.length,s=ko(t,r);qt(n,s)||(i.uniform1iv(this.addr,s),Xt(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||qf,s[a])}function lx(i,e,t){let n=this.cache,r=e.length,s=ko(t,r);qt(n,s)||(i.uniform1iv(this.addr,s),Xt(n,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||Xf,s[a])}function cx(i,e,t){let n=this.cache,r=e.length,s=ko(t,r);qt(n,s)||(i.uniform1iv(this.addr,s),Xt(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||Wf,s[a])}function ux(i){switch(i){case 5126:return qb;case 35664:return Xb;case 35665:return jb;case 35666:return Yb;case 35674:return Kb;case 35675:return Zb;case 35676:return $b;case 5124:case 35670:return Jb;case 35667:case 35671:return Qb;case 35668:case 35672:return ex;case 35669:case 35673:return tx;case 5125:return nx;case 36294:return ix;case 36295:return rx;case 36296:return sx;case 35678:case 36198:case 36298:case 36306:case 35682:return ax;case 35679:case 36299:case 36307:return ox;case 35680:case 36300:case 36308:case 36293:return lx;case 36289:case 36303:case 36311:case 36292:return cx}}var kc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Wb(t.type)}},zc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ux(t.type)}},Hc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],n)}}},Gl=/(\w+)(\])?(\[|\.)?/g;function zd(i,e){i.seq.push(e),i.map[e.id]=e}function hx(i,e,t){let n=i.name,r=n.length;for(Gl.lastIndex=0;;){let s=Gl.exec(n),a=Gl.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){zd(t,c===void 0?new kc(o,i,e):new zc(o,i,e));break}else{let h=t.map[o];h===void 0&&(h=new Hc(o),zd(t,h)),t=h}}}var Fr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);hx(s,a,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&n.push(a)}return n}};function Hd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var dx=37297,fx=0;function px(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Vd=new et;function mx(i){ot._getMatrix(Vd,ot.workingColorSpace,i);let e=`mat3( ${Vd.elements.map(t=>t.toFixed(4))} )`;switch(ot.getTransfer(i)){case Bo:return[e,"LinearTransferOETF"];case yt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Gd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=i.getShaderInfoLog(e).trim();if(n&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+px(i.getShaderSource(e),a)}else return r}function gx(i,e){let t=mx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function vx(i,e){let t;switch(e){case gu:t="Linear";break;case Ks:t="Reinhard";break;case vu:t="Cineon";break;case Zs:t="ACESFilmic";break;case bu:t="AgX";break;case xu:t="Neutral";break;case Lm:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ha=new A;function bx(){ot.getLuminanceCoefficients(Ha);let i=Ha.x.toFixed(4),e=Ha.y.toFixed(4),t=Ha.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function xx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ss).join(`
`)}function yx(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function _x(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),a=s.name,o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Ss(i){return i!==""}function Wd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function qd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Sx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vc(i){return i.replace(Sx,wx)}var Mx=new Map;function wx(i,e){let t=rt[e];if(t===void 0){let n=Mx.get(e);if(n!==void 0)t=rt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Vc(t)}var Tx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Xd(i){return i.replace(Tx,Ex)}function Ex(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function jd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Ax(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Tf?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===pu?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===li&&(e="SHADOWMAP_TYPE_VSM"),e}function Cx(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Br:case kr:e="ENVMAP_TYPE_CUBE";break;case Fo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Rx(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===kr&&(e="ENVMAP_MODE_REFRACTION"),e}function Px(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ef:e="ENVMAP_BLENDING_MULTIPLY";break;case Im:e="ENVMAP_BLENDING_MIX";break;case Dm:e="ENVMAP_BLENDING_ADD";break}return e}function Ix(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Dx(i,e,t,n){let r=i.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Ax(t),c=Cx(t),u=Rx(t),h=Px(t),f=Ix(t),p=xx(t),v=yx(s),b=r.createProgram(),m,d,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Ss).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Ss).join(`
`),d.length>0&&(d+=`
`)):(m=[jd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ss).join(`
`),d=[jd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Li?"#define TONE_MAPPING":"",t.toneMapping!==Li?rt.tonemapping_pars_fragment:"",t.toneMapping!==Li?vx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",rt.colorspace_pars_fragment,gx("linearToOutputTexel",t.outputColorSpace),bx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ss).join(`
`)),a=Vc(a),a=Wd(a,t),a=qd(a,t),o=Vc(o),o=Wd(o,t),o=qd(o,t),a=Xd(a),o=Xd(o),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",t.glslVersion===ad?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ad?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let g=y+m+a,x=y+d+o,M=Hd(r,r.VERTEX_SHADER,g),_=Hd(r,r.FRAGMENT_SHADER,x);r.attachShader(b,M),r.attachShader(b,_),t.index0AttributeName!==void 0?r.bindAttribLocation(b,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(b,0,"position"),r.linkProgram(b);function E(I){if(i.debug.checkShaderErrors){let O=r.getProgramInfoLog(b).trim(),U=r.getShaderInfoLog(M).trim(),k=r.getShaderInfoLog(_).trim(),Y=!0,z=!0;if(r.getProgramParameter(b,r.LINK_STATUS)===!1)if(Y=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,b,M,_);else{let Z=Gd(r,M,"vertex"),V=Gd(r,_,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(b,r.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+O+`
`+Z+`
`+V)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(U===""||k==="")&&(z=!1);z&&(I.diagnostics={runnable:Y,programLog:O,vertexShader:{log:U,prefix:m},fragmentShader:{log:k,prefix:d}})}r.deleteShader(M),r.deleteShader(_),P=new Fr(r,b),w=_x(r,b)}let P;this.getUniforms=function(){return P===void 0&&E(this),P};let w;this.getAttributes=function(){return w===void 0&&E(this),w};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=r.getProgramParameter(b,dx)),S},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(b),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=fx++,this.cacheKey=e,this.usedTimes=1,this.program=b,this.vertexShader=M,this.fragmentShader=_,this}var Lx=0,Gc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Wc(e),t.set(e,n)),n}},Wc=class{constructor(e){this.id=Lx++,this.code=e,this.usedTimes=0}};function Ux(i,e,t,n,r,s,a){let o=new Os,l=new Gc,c=new Set,u=[],h=r.logarithmicDepthBuffer,f=r.vertexTextures,p=r.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(w){return c.add(w),w===0?"uv":`uv${w}`}function m(w,S,I,O,U){let k=O.fog,Y=U.geometry,z=w.isMeshStandardMaterial?O.environment:null,Z=(w.isMeshStandardMaterial?t:e).get(w.envMap||z),V=Z&&Z.mapping===Fo?Z.image.height:null,ee=v[w.type];w.precision!==null&&(p=r.getMaxPrecision(w.precision),p!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",p,"instead."));let se=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,ce=se!==void 0?se.length:0,Ee=0;Y.morphAttributes.position!==void 0&&(Ee=1),Y.morphAttributes.normal!==void 0&&(Ee=2),Y.morphAttributes.color!==void 0&&(Ee=3);let it,K,ie,Ae;if(ee){let ut=Yn[ee];it=ut.vertexShader,K=ut.fragmentShader}else it=w.vertexShader,K=w.fragmentShader,l.update(w),ie=l.getVertexShaderID(w),Ae=l.getFragmentShaderID(w);let de=i.getRenderTarget(),Pe=i.state.buffers.depth.getReversed(),Be=U.isInstancedMesh===!0,Ce=U.isBatchedMesh===!0,tt=!!w.map,re=!!w.matcap,fe=!!Z,L=!!w.aoMap,Oe=!!w.lightMap,ue=!!w.bumpMap,Se=!!w.normalMap,ge=!!w.displacementMap,Ve=!!w.emissiveMap,_e=!!w.metalnessMap,D=!!w.roughnessMap,T=w.anisotropy>0,H=w.clearcoat>0,$=w.dispersion>0,Q=w.iridescence>0,J=w.sheen>0,Ie=w.transmission>0,ve=T&&!!w.anisotropyMap,xe=H&&!!w.clearcoatMap,Je=H&&!!w.clearcoatNormalMap,he=H&&!!w.clearcoatRoughnessMap,Re=Q&&!!w.iridescenceMap,qe=Q&&!!w.iridescenceThicknessMap,Ye=J&&!!w.sheenColorMap,De=J&&!!w.sheenRoughnessMap,at=!!w.specularMap,$e=!!w.specularColorMap,X=!!w.specularIntensityMap,F=Ie&&!!w.transmissionMap,be=Ie&&!!w.thicknessMap,j=!!w.gradientMap,te=!!w.alphaMap,pe=w.alphaTest>0,Me=!!w.alphaHash,nt=!!w.extensions,Pt=Li;w.toneMapped&&(de===null||de.isXRRenderTarget===!0)&&(Pt=i.toneMapping);let Nt={shaderID:ee,shaderType:w.type,shaderName:w.name,vertexShader:it,fragmentShader:K,defines:w.defines,customVertexShaderID:ie,customFragmentShaderID:Ae,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:p,batching:Ce,batchingColor:Ce&&U._colorsTexture!==null,instancing:Be,instancingColor:Be&&U.instanceColor!==null,instancingMorph:Be&&U.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:de===null?i.outputColorSpace:de.isXRRenderTarget===!0?de.texture.colorSpace:Jt,alphaToCoverage:!!w.alphaToCoverage,map:tt,matcap:re,envMap:fe,envMapMode:fe&&Z.mapping,envMapCubeUVHeight:V,aoMap:L,lightMap:Oe,bumpMap:ue,normalMap:Se,displacementMap:f&&ge,emissiveMap:Ve,normalMapObjectSpace:Se&&w.normalMapType===Bm,normalMapTangentSpace:Se&&w.normalMapType===Au,metalnessMap:_e,roughnessMap:D,anisotropy:T,anisotropyMap:ve,clearcoat:H,clearcoatMap:xe,clearcoatNormalMap:Je,clearcoatRoughnessMap:he,dispersion:$,iridescence:Q,iridescenceMap:Re,iridescenceThicknessMap:qe,sheen:J,sheenColorMap:Ye,sheenRoughnessMap:De,specularMap:at,specularColorMap:$e,specularIntensityMap:X,transmission:Ie,transmissionMap:F,thicknessMap:be,gradientMap:j,opaque:w.transparent===!1&&w.blending===Zn&&w.alphaToCoverage===!1,alphaMap:te,alphaTest:pe,alphaHash:Me,combine:w.combine,mapUv:tt&&b(w.map.channel),aoMapUv:L&&b(w.aoMap.channel),lightMapUv:Oe&&b(w.lightMap.channel),bumpMapUv:ue&&b(w.bumpMap.channel),normalMapUv:Se&&b(w.normalMap.channel),displacementMapUv:ge&&b(w.displacementMap.channel),emissiveMapUv:Ve&&b(w.emissiveMap.channel),metalnessMapUv:_e&&b(w.metalnessMap.channel),roughnessMapUv:D&&b(w.roughnessMap.channel),anisotropyMapUv:ve&&b(w.anisotropyMap.channel),clearcoatMapUv:xe&&b(w.clearcoatMap.channel),clearcoatNormalMapUv:Je&&b(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:he&&b(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Re&&b(w.iridescenceMap.channel),iridescenceThicknessMapUv:qe&&b(w.iridescenceThicknessMap.channel),sheenColorMapUv:Ye&&b(w.sheenColorMap.channel),sheenRoughnessMapUv:De&&b(w.sheenRoughnessMap.channel),specularMapUv:at&&b(w.specularMap.channel),specularColorMapUv:$e&&b(w.specularColorMap.channel),specularIntensityMapUv:X&&b(w.specularIntensityMap.channel),transmissionMapUv:F&&b(w.transmissionMap.channel),thicknessMapUv:be&&b(w.thicknessMap.channel),alphaMapUv:te&&b(w.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(Se||T),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!Y.attributes.uv&&(tt||te),fog:!!k,useFog:w.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:Pe,skinning:U.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:ce,morphTextureStride:Ee,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:Pt,decodeVideoTexture:tt&&w.map.isVideoTexture===!0&&ot.getTransfer(w.map.colorSpace)===yt,decodeVideoTextureEmissive:Ve&&w.emissiveMap.isVideoTexture===!0&&ot.getTransfer(w.emissiveMap.colorSpace)===yt,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===bt,flipSided:w.side===ln,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:nt&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(nt&&w.extensions.multiDraw===!0||Ce)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Nt.vertexUv1s=c.has(1),Nt.vertexUv2s=c.has(2),Nt.vertexUv3s=c.has(3),c.clear(),Nt}function d(w){let S=[];if(w.shaderID?S.push(w.shaderID):(S.push(w.customVertexShaderID),S.push(w.customFragmentShaderID)),w.defines!==void 0)for(let I in w.defines)S.push(I),S.push(w.defines[I]);return w.isRawShaderMaterial===!1&&(y(S,w),g(S,w),S.push(i.outputColorSpace)),S.push(w.customProgramCacheKey),S.join()}function y(w,S){w.push(S.precision),w.push(S.outputColorSpace),w.push(S.envMapMode),w.push(S.envMapCubeUVHeight),w.push(S.mapUv),w.push(S.alphaMapUv),w.push(S.lightMapUv),w.push(S.aoMapUv),w.push(S.bumpMapUv),w.push(S.normalMapUv),w.push(S.displacementMapUv),w.push(S.emissiveMapUv),w.push(S.metalnessMapUv),w.push(S.roughnessMapUv),w.push(S.anisotropyMapUv),w.push(S.clearcoatMapUv),w.push(S.clearcoatNormalMapUv),w.push(S.clearcoatRoughnessMapUv),w.push(S.iridescenceMapUv),w.push(S.iridescenceThicknessMapUv),w.push(S.sheenColorMapUv),w.push(S.sheenRoughnessMapUv),w.push(S.specularMapUv),w.push(S.specularColorMapUv),w.push(S.specularIntensityMapUv),w.push(S.transmissionMapUv),w.push(S.thicknessMapUv),w.push(S.combine),w.push(S.fogExp2),w.push(S.sizeAttenuation),w.push(S.morphTargetsCount),w.push(S.morphAttributeCount),w.push(S.numDirLights),w.push(S.numPointLights),w.push(S.numSpotLights),w.push(S.numSpotLightMaps),w.push(S.numHemiLights),w.push(S.numRectAreaLights),w.push(S.numDirLightShadows),w.push(S.numPointLightShadows),w.push(S.numSpotLightShadows),w.push(S.numSpotLightShadowsWithMaps),w.push(S.numLightProbes),w.push(S.shadowMapType),w.push(S.toneMapping),w.push(S.numClippingPlanes),w.push(S.numClipIntersection),w.push(S.depthPacking)}function g(w,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),w.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reverseDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),w.push(o.mask)}function x(w){let S=v[w.type],I;if(S){let O=Yn[S];I=Mn.clone(O.uniforms)}else I=w.uniforms;return I}function M(w,S){let I;for(let O=0,U=u.length;O<U;O++){let k=u[O];if(k.cacheKey===S){I=k,++I.usedTimes;break}}return I===void 0&&(I=new Dx(i,S,w,s),u.push(I)),I}function _(w){if(--w.usedTimes===0){let S=u.indexOf(w);u[S]=u[u.length-1],u.pop(),w.destroy()}}function E(w){l.remove(w)}function P(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:x,acquireProgram:M,releaseProgram:_,releaseShaderCache:E,programs:u,dispose:P}}function Ox(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,l){i.get(a)[o]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function Fx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Yd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Kd(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(h,f,p,v,b,m){let d=i[e];return d===void 0?(d={id:h.id,object:h,geometry:f,material:p,groupOrder:v,renderOrder:h.renderOrder,z:b,group:m},i[e]=d):(d.id=h.id,d.object=h,d.geometry=f,d.material=p,d.groupOrder=v,d.renderOrder=h.renderOrder,d.z=b,d.group=m),e++,d}function o(h,f,p,v,b,m){let d=a(h,f,p,v,b,m);p.transmission>0?n.push(d):p.transparent===!0?r.push(d):t.push(d)}function l(h,f,p,v,b,m){let d=a(h,f,p,v,b,m);p.transmission>0?n.unshift(d):p.transparent===!0?r.unshift(d):t.unshift(d)}function c(h,f){t.length>1&&t.sort(h||Fx),n.length>1&&n.sort(f||Yd),r.length>1&&r.sort(f||Yd)}function u(){for(let h=e,f=i.length;h<f;h++){let p=i[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:o,unshift:l,finish:u,sort:c}}function Nx(){let i=new WeakMap;function e(n,r){let s=i.get(n),a;return s===void 0?(a=new Kd,i.set(n,[a])):r>=s.length?(a=new Kd,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Bx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new A,color:new ae};break;case"SpotLight":t={position:new A,direction:new A,color:new ae,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new A,color:new ae,distance:0,decay:0};break;case"HemisphereLight":t={direction:new A,skyColor:new ae,groundColor:new ae};break;case"RectAreaLight":t={color:new ae,position:new A,halfWidth:new A,halfHeight:new A};break}return i[e.id]=t,t}}}function kx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new W};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new W};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new W,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var zx=0;function Hx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Vx(i){let e=new Bx,t=kx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new A);let r=new A,s=new je,a=new je;function o(c){let u=0,h=0,f=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let p=0,v=0,b=0,m=0,d=0,y=0,g=0,x=0,M=0,_=0,E=0;c.sort(Hx);for(let w=0,S=c.length;w<S;w++){let I=c[w],O=I.color,U=I.intensity,k=I.distance,Y=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)u+=O.r*U,h+=O.g*U,f+=O.b*U;else if(I.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(I.sh.coefficients[z],U);E++}else if(I.isDirectionalLight){let z=e.get(I);if(z.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Z=I.shadow,V=t.get(I);V.shadowIntensity=Z.intensity,V.shadowBias=Z.bias,V.shadowNormalBias=Z.normalBias,V.shadowRadius=Z.radius,V.shadowMapSize=Z.mapSize,n.directionalShadow[p]=V,n.directionalShadowMap[p]=Y,n.directionalShadowMatrix[p]=I.shadow.matrix,y++}n.directional[p]=z,p++}else if(I.isSpotLight){let z=e.get(I);z.position.setFromMatrixPosition(I.matrixWorld),z.color.copy(O).multiplyScalar(U),z.distance=k,z.coneCos=Math.cos(I.angle),z.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),z.decay=I.decay,n.spot[b]=z;let Z=I.shadow;if(I.map&&(n.spotLightMap[M]=I.map,M++,Z.updateMatrices(I),I.castShadow&&_++),n.spotLightMatrix[b]=Z.matrix,I.castShadow){let V=t.get(I);V.shadowIntensity=Z.intensity,V.shadowBias=Z.bias,V.shadowNormalBias=Z.normalBias,V.shadowRadius=Z.radius,V.shadowMapSize=Z.mapSize,n.spotShadow[b]=V,n.spotShadowMap[b]=Y,x++}b++}else if(I.isRectAreaLight){let z=e.get(I);z.color.copy(O).multiplyScalar(U),z.halfWidth.set(I.width*.5,0,0),z.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=z,m++}else if(I.isPointLight){let z=e.get(I);if(z.color.copy(I.color).multiplyScalar(I.intensity),z.distance=I.distance,z.decay=I.decay,I.castShadow){let Z=I.shadow,V=t.get(I);V.shadowIntensity=Z.intensity,V.shadowBias=Z.bias,V.shadowNormalBias=Z.normalBias,V.shadowRadius=Z.radius,V.shadowMapSize=Z.mapSize,V.shadowCameraNear=Z.camera.near,V.shadowCameraFar=Z.camera.far,n.pointShadow[v]=V,n.pointShadowMap[v]=Y,n.pointShadowMatrix[v]=I.shadow.matrix,g++}n.point[v]=z,v++}else if(I.isHemisphereLight){let z=e.get(I);z.skyColor.copy(I.color).multiplyScalar(U),z.groundColor.copy(I.groundColor).multiplyScalar(U),n.hemi[d]=z,d++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ye.LTC_FLOAT_1,n.rectAreaLTC2=ye.LTC_FLOAT_2):(n.rectAreaLTC1=ye.LTC_HALF_1,n.rectAreaLTC2=ye.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let P=n.hash;(P.directionalLength!==p||P.pointLength!==v||P.spotLength!==b||P.rectAreaLength!==m||P.hemiLength!==d||P.numDirectionalShadows!==y||P.numPointShadows!==g||P.numSpotShadows!==x||P.numSpotMaps!==M||P.numLightProbes!==E)&&(n.directional.length=p,n.spot.length=b,n.rectArea.length=m,n.point.length=v,n.hemi.length=d,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=g,n.pointShadowMap.length=g,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=g,n.spotLightMatrix.length=x+M-_,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=_,n.numLightProbes=E,P.directionalLength=p,P.pointLength=v,P.spotLength=b,P.rectAreaLength=m,P.hemiLength=d,P.numDirectionalShadows=y,P.numPointShadows=g,P.numSpotShadows=x,P.numSpotMaps=M,P.numLightProbes=E,n.version=zx++)}function l(c,u){let h=0,f=0,p=0,v=0,b=0,m=u.matrixWorldInverse;for(let d=0,y=c.length;d<y;d++){let g=c[d];if(g.isDirectionalLight){let x=n.directional[h];x.direction.setFromMatrixPosition(g.matrixWorld),r.setFromMatrixPosition(g.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(m),h++}else if(g.isSpotLight){let x=n.spot[p];x.position.setFromMatrixPosition(g.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(g.matrixWorld),r.setFromMatrixPosition(g.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(m),p++}else if(g.isRectAreaLight){let x=n.rectArea[v];x.position.setFromMatrixPosition(g.matrixWorld),x.position.applyMatrix4(m),a.identity(),s.copy(g.matrixWorld),s.premultiply(m),a.extractRotation(s),x.halfWidth.set(g.width*.5,0,0),x.halfHeight.set(0,g.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),v++}else if(g.isPointLight){let x=n.point[f];x.position.setFromMatrixPosition(g.matrixWorld),x.position.applyMatrix4(m),f++}else if(g.isHemisphereLight){let x=n.hemi[b];x.direction.setFromMatrixPosition(g.matrixWorld),x.direction.transformDirection(m),b++}}}return{setup:o,setupView:l,state:n}}function Zd(i){let e=new Vx(i),t=[],n=[];function r(u){c.camera=u,t.length=0,n.length=0}function s(u){t.push(u)}function a(u){n.push(u)}function o(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function Gx(i){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new Zd(i),e.set(r,[o])):s>=a.length?(o=new Zd(i),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var qc=class extends yn{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Fm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Xc=class extends yn{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Wx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,qx=`uniform sampler2D shadow_pass;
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
}`;function Xx(i,e,t){let n=new sr,r=new W,s=new W,a=new Xe,o=new qc({depthPacking:Nm}),l=new Xc,c={},u=t.maxTextureSize,h={[On]:ln,[ln]:On,[bt]:bt},f=new We({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new W},radius:{value:4}},vertexShader:Wx,fragmentShader:qx}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let v=new mt;v.setAttribute("position",new Rt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new lt(v,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Tf;let d=this.type;this.render=function(_,E,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||_.length===0)return;let w=i.getRenderTarget(),S=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),O=i.state;O.setBlending(Vt),O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let U=d!==li&&this.type===li,k=d===li&&this.type!==li;for(let Y=0,z=_.length;Y<z;Y++){let Z=_[Y],V=Z.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;r.copy(V.mapSize);let ee=V.getFrameExtents();if(r.multiply(ee),s.copy(V.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/ee.x),r.x=s.x*ee.x,V.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/ee.y),r.y=s.y*ee.y,V.mapSize.y=s.y)),V.map===null||U===!0||k===!0){let ce=this.type!==li?{minFilter:It,magFilter:It}:{};V.map!==null&&V.map.dispose(),V.map=new At(r.x,r.y,ce),V.map.texture.name=Z.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();let se=V.getViewportCount();for(let ce=0;ce<se;ce++){let Ee=V.getViewport(ce);a.set(s.x*Ee.x,s.y*Ee.y,s.x*Ee.z,s.y*Ee.w),O.viewport(a),V.updateMatrices(Z,ce),n=V.getFrustum(),x(E,P,V.camera,Z,this.type)}V.isPointLightShadow!==!0&&this.type===li&&y(V,P),V.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(w,S,I)};function y(_,E){let P=e.update(b);f.defines.VSM_SAMPLES!==_.blurSamples&&(f.defines.VSM_SAMPLES=_.blurSamples,p.defines.VSM_SAMPLES=_.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),_.mapPass===null&&(_.mapPass=new At(r.x,r.y)),f.uniforms.shadow_pass.value=_.map.texture,f.uniforms.resolution.value=_.mapSize,f.uniforms.radius.value=_.radius,i.setRenderTarget(_.mapPass),i.clear(),i.renderBufferDirect(E,null,P,f,b,null),p.uniforms.shadow_pass.value=_.mapPass.texture,p.uniforms.resolution.value=_.mapSize,p.uniforms.radius.value=_.radius,i.setRenderTarget(_.map),i.clear(),i.renderBufferDirect(E,null,P,p,b,null)}function g(_,E,P,w){let S=null,I=P.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(I!==void 0)S=I;else if(S=P.isPointLight===!0?l:o,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){let O=S.uuid,U=E.uuid,k=c[O];k===void 0&&(k={},c[O]=k);let Y=k[U];Y===void 0&&(Y=S.clone(),k[U]=Y,E.addEventListener("dispose",M)),S=Y}if(S.visible=E.visible,S.wireframe=E.wireframe,w===li?S.side=E.shadowSide!==null?E.shadowSide:E.side:S.side=E.shadowSide!==null?E.shadowSide:h[E.side],S.alphaMap=E.alphaMap,S.alphaTest=E.alphaTest,S.map=E.map,S.clipShadows=E.clipShadows,S.clippingPlanes=E.clippingPlanes,S.clipIntersection=E.clipIntersection,S.displacementMap=E.displacementMap,S.displacementScale=E.displacementScale,S.displacementBias=E.displacementBias,S.wireframeLinewidth=E.wireframeLinewidth,S.linewidth=E.linewidth,P.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let O=i.properties.get(S);O.light=P}return S}function x(_,E,P,w,S){if(_.visible===!1)return;if(_.layers.test(E.layers)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&S===li)&&(!_.frustumCulled||n.intersectsObject(_))){_.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,_.matrixWorld);let U=e.update(_),k=_.material;if(Array.isArray(k)){let Y=U.groups;for(let z=0,Z=Y.length;z<Z;z++){let V=Y[z],ee=k[V.materialIndex];if(ee&&ee.visible){let se=g(_,ee,w,S);_.onBeforeShadow(i,_,E,P,U,se,V),i.renderBufferDirect(P,null,U,se,_,V),_.onAfterShadow(i,_,E,P,U,se,V)}}}else if(k.visible){let Y=g(_,k,w,S);_.onBeforeShadow(i,_,E,P,U,Y,null),i.renderBufferDirect(P,null,U,Y,_,null),_.onAfterShadow(i,_,E,P,U,Y,null)}}let O=_.children;for(let U=0,k=O.length;U<k;U++)x(O[U],E,P,w,S)}function M(_){_.target.removeEventListener("dispose",M);for(let P in c){let w=c[P],S=_.target.uuid;S in w&&(w[S].dispose(),delete w[S])}}}var jx={[Ql]:ec,[tc]:rc,[nc]:sc,[Nr]:ic,[ec]:Ql,[rc]:tc,[sc]:nc,[ic]:Nr};function Yx(i,e){function t(){let F=!1,be=new Xe,j=null,te=new Xe(0,0,0,0);return{setMask:function(pe){j!==pe&&!F&&(i.colorMask(pe,pe,pe,pe),j=pe)},setLocked:function(pe){F=pe},setClear:function(pe,Me,nt,Pt,Nt){Nt===!0&&(pe*=Pt,Me*=Pt,nt*=Pt),be.set(pe,Me,nt,Pt),te.equals(be)===!1&&(i.clearColor(pe,Me,nt,Pt),te.copy(be))},reset:function(){F=!1,j=null,te.set(-1,0,0,0)}}}function n(){let F=!1,be=!1,j=null,te=null,pe=null;return{setReversed:function(Me){if(be!==Me){let nt=e.get("EXT_clip_control");be?nt.clipControlEXT(nt.LOWER_LEFT_EXT,nt.ZERO_TO_ONE_EXT):nt.clipControlEXT(nt.LOWER_LEFT_EXT,nt.NEGATIVE_ONE_TO_ONE_EXT);let Pt=pe;pe=null,this.setClear(Pt)}be=Me},getReversed:function(){return be},setTest:function(Me){Me?de(i.DEPTH_TEST):Pe(i.DEPTH_TEST)},setMask:function(Me){j!==Me&&!F&&(i.depthMask(Me),j=Me)},setFunc:function(Me){if(be&&(Me=jx[Me]),te!==Me){switch(Me){case Ql:i.depthFunc(i.NEVER);break;case ec:i.depthFunc(i.ALWAYS);break;case tc:i.depthFunc(i.LESS);break;case Nr:i.depthFunc(i.LEQUAL);break;case nc:i.depthFunc(i.EQUAL);break;case ic:i.depthFunc(i.GEQUAL);break;case rc:i.depthFunc(i.GREATER);break;case sc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}te=Me}},setLocked:function(Me){F=Me},setClear:function(Me){pe!==Me&&(be&&(Me=1-Me),i.clearDepth(Me),pe=Me)},reset:function(){F=!1,j=null,te=null,pe=null,be=!1}}}function r(){let F=!1,be=null,j=null,te=null,pe=null,Me=null,nt=null,Pt=null,Nt=null;return{setTest:function(ut){F||(ut?de(i.STENCIL_TEST):Pe(i.STENCIL_TEST))},setMask:function(ut){be!==ut&&!F&&(i.stencilMask(ut),be=ut)},setFunc:function(ut,un,Pn){(j!==ut||te!==un||pe!==Pn)&&(i.stencilFunc(ut,un,Pn),j=ut,te=un,pe=Pn)},setOp:function(ut,un,Pn){(Me!==ut||nt!==un||Pt!==Pn)&&(i.stencilOp(ut,un,Pn),Me=ut,nt=un,Pt=Pn)},setLocked:function(ut){F=ut},setClear:function(ut){Nt!==ut&&(i.clearStencil(ut),Nt=ut)},reset:function(){F=!1,be=null,j=null,te=null,pe=null,Me=null,nt=null,Pt=null,Nt=null}}}let s=new t,a=new n,o=new r,l=new WeakMap,c=new WeakMap,u={},h={},f=new WeakMap,p=[],v=null,b=!1,m=null,d=null,y=null,g=null,x=null,M=null,_=null,E=new ae(0,0,0),P=0,w=!1,S=null,I=null,O=null,U=null,k=null,Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,Z=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(V)[1]),z=Z>=1):V.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),z=Z>=2);let ee=null,se={},ce=i.getParameter(i.SCISSOR_BOX),Ee=i.getParameter(i.VIEWPORT),it=new Xe().fromArray(ce),K=new Xe().fromArray(Ee);function ie(F,be,j,te){let pe=new Uint8Array(4),Me=i.createTexture();i.bindTexture(F,Me),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let nt=0;nt<j;nt++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(be,0,i.RGBA,1,1,te,0,i.RGBA,i.UNSIGNED_BYTE,pe):i.texImage2D(be+nt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,pe);return Me}let Ae={};Ae[i.TEXTURE_2D]=ie(i.TEXTURE_2D,i.TEXTURE_2D,1),Ae[i.TEXTURE_CUBE_MAP]=ie(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ae[i.TEXTURE_2D_ARRAY]=ie(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ae[i.TEXTURE_3D]=ie(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),de(i.DEPTH_TEST),a.setFunc(Nr),ue(!1),Se(Jh),de(i.CULL_FACE),L(Vt);function de(F){u[F]!==!0&&(i.enable(F),u[F]=!0)}function Pe(F){u[F]!==!1&&(i.disable(F),u[F]=!1)}function Be(F,be){return h[F]!==be?(i.bindFramebuffer(F,be),h[F]=be,F===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=be),F===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=be),!0):!1}function Ce(F,be){let j=p,te=!1;if(F){j=f.get(be),j===void 0&&(j=[],f.set(be,j));let pe=F.textures;if(j.length!==pe.length||j[0]!==i.COLOR_ATTACHMENT0){for(let Me=0,nt=pe.length;Me<nt;Me++)j[Me]=i.COLOR_ATTACHMENT0+Me;j.length=pe.length,te=!0}}else j[0]!==i.BACK&&(j[0]=i.BACK,te=!0);te&&i.drawBuffers(j)}function tt(F){return v!==F?(i.useProgram(F),v=F,!0):!1}let re={[xn]:i.FUNC_ADD,[bm]:i.FUNC_SUBTRACT,[xm]:i.FUNC_REVERSE_SUBTRACT};re[ym]=i.MIN,re[_m]=i.MAX;let fe={[Xi]:i.ZERO,[mu]:i.ONE,[Sm]:i.SRC_COLOR,[Rs]:i.SRC_ALPHA,[Em]:i.SRC_ALPHA_SATURATE,[Oo]:i.DST_COLOR,[Uo]:i.DST_ALPHA,[Mm]:i.ONE_MINUS_SRC_COLOR,[Ps]:i.ONE_MINUS_SRC_ALPHA,[Tm]:i.ONE_MINUS_DST_COLOR,[wm]:i.ONE_MINUS_DST_ALPHA,[Am]:i.CONSTANT_COLOR,[Cm]:i.ONE_MINUS_CONSTANT_COLOR,[Rm]:i.CONSTANT_ALPHA,[Pm]:i.ONE_MINUS_CONSTANT_ALPHA};function L(F,be,j,te,pe,Me,nt,Pt,Nt,ut){if(F===Vt){b===!0&&(Pe(i.BLEND),b=!1);return}if(b===!1&&(de(i.BLEND),b=!0),F!==Ys){if(F!==m||ut!==w){if((d!==xn||x!==xn)&&(i.blendEquation(i.FUNC_ADD),d=xn,x=xn),ut)switch(F){case Zn:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case en:i.blendFunc(i.ONE,i.ONE);break;case Qh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ed:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case Zn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case en:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Qh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ed:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}y=null,g=null,M=null,_=null,E.set(0,0,0),P=0,m=F,w=ut}return}pe=pe||be,Me=Me||j,nt=nt||te,(be!==d||pe!==x)&&(i.blendEquationSeparate(re[be],re[pe]),d=be,x=pe),(j!==y||te!==g||Me!==M||nt!==_)&&(i.blendFuncSeparate(fe[j],fe[te],fe[Me],fe[nt]),y=j,g=te,M=Me,_=nt),(Pt.equals(E)===!1||Nt!==P)&&(i.blendColor(Pt.r,Pt.g,Pt.b,Nt),E.copy(Pt),P=Nt),m=F,w=!1}function Oe(F,be){F.side===bt?Pe(i.CULL_FACE):de(i.CULL_FACE);let j=F.side===ln;be&&(j=!j),ue(j),F.blending===Zn&&F.transparent===!1?L(Vt):L(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),s.setMask(F.colorWrite);let te=F.stencilWrite;o.setTest(te),te&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Ve(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?de(i.SAMPLE_ALPHA_TO_COVERAGE):Pe(i.SAMPLE_ALPHA_TO_COVERAGE)}function ue(F){S!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),S=F)}function Se(F){F!==gm?(de(i.CULL_FACE),F!==I&&(F===Jh?i.cullFace(i.BACK):F===vm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Pe(i.CULL_FACE),I=F}function ge(F){F!==O&&(z&&i.lineWidth(F),O=F)}function Ve(F,be,j){F?(de(i.POLYGON_OFFSET_FILL),(U!==be||k!==j)&&(i.polygonOffset(be,j),U=be,k=j)):Pe(i.POLYGON_OFFSET_FILL)}function _e(F){F?de(i.SCISSOR_TEST):Pe(i.SCISSOR_TEST)}function D(F){F===void 0&&(F=i.TEXTURE0+Y-1),ee!==F&&(i.activeTexture(F),ee=F)}function T(F,be,j){j===void 0&&(ee===null?j=i.TEXTURE0+Y-1:j=ee);let te=se[j];te===void 0&&(te={type:void 0,texture:void 0},se[j]=te),(te.type!==F||te.texture!==be)&&(ee!==j&&(i.activeTexture(j),ee=j),i.bindTexture(F,be||Ae[F]),te.type=F,te.texture=be)}function H(){let F=se[ee];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function $(){try{i.compressedTexImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Q(){try{i.compressedTexImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function J(){try{i.texSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ie(){try{i.texSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ve(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function xe(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Je(){try{i.texStorage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function he(){try{i.texStorage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Re(){try{i.texImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function qe(){try{i.texImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ye(F){it.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),it.copy(F))}function De(F){K.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),K.copy(F))}function at(F,be){let j=c.get(be);j===void 0&&(j=new WeakMap,c.set(be,j));let te=j.get(F);te===void 0&&(te=i.getUniformBlockIndex(be,F.name),j.set(F,te))}function $e(F,be){let te=c.get(be).get(F);l.get(be)!==te&&(i.uniformBlockBinding(be,te,F.__bindingPointIndex),l.set(be,te))}function X(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},ee=null,se={},h={},f=new WeakMap,p=[],v=null,b=!1,m=null,d=null,y=null,g=null,x=null,M=null,_=null,E=new ae(0,0,0),P=0,w=!1,S=null,I=null,O=null,U=null,k=null,it.set(0,0,i.canvas.width,i.canvas.height),K.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:de,disable:Pe,bindFramebuffer:Be,drawBuffers:Ce,useProgram:tt,setBlending:L,setMaterial:Oe,setFlipSided:ue,setCullFace:Se,setLineWidth:ge,setPolygonOffset:Ve,setScissorTest:_e,activeTexture:D,bindTexture:T,unbindTexture:H,compressedTexImage2D:$,compressedTexImage3D:Q,texImage2D:Re,texImage3D:qe,updateUBOMapping:at,uniformBlockBinding:$e,texStorage2D:Je,texStorage3D:he,texSubImage2D:J,texSubImage3D:Ie,compressedTexSubImage2D:ve,compressedTexSubImage3D:xe,scissor:Ye,viewport:De,reset:X}}function $d(i,e,t,n){let r=Kx(n);switch(t){case If:return i*e;case Lf:return i*e;case Uf:return i*e*2;case $s:return i*e/r.components*r.byteLength;case wu:return i*e/r.components*r.byteLength;case Of:return i*e*2/r.components*r.byteLength;case Tu:return i*e*2/r.components*r.byteLength;case Df:return i*e*3/r.components*r.byteLength;case on:return i*e*4/r.components*r.byteLength;case Eu:return i*e*4/r.components*r.byteLength;case to:case no:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case io:case ro:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case lc:case uc:return Math.max(i,16)*Math.max(e,8)/4;case oc:case cc:return Math.max(i,8)*Math.max(e,8)/2;case hc:case dc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case fc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case pc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case mc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case gc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case vc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case bc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case xc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case yc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case _c:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Sc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Mc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case wc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Tc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ec:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ac:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case so:case Cc:case Rc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ff:case Pc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ic:case Dc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Kx(i){switch(i){case Wt:case Cf:return{byteLength:1,components:1};case Ls:case Rf:case nn:return{byteLength:2,components:1};case Su:case Mu:return{byteLength:2,components:4};case fi:case _u:case En:return{byteLength:4,components:1};case Pf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Zx(i,e,t,n,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new W,u=new WeakMap,h,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(D,T){return p?new OffscreenCanvas(D,T):Us("canvas")}function b(D,T,H){let $=1,Q=_e(D);if((Q.width>H||Q.height>H)&&($=H/Math.max(Q.width,Q.height)),$<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let J=Math.floor($*Q.width),Ie=Math.floor($*Q.height);h===void 0&&(h=v(J,Ie));let ve=T?v(J,Ie):h;return ve.width=J,ve.height=Ie,ve.getContext("2d").drawImage(D,0,0,J,Ie),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+J+"x"+Ie+")."),ve}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),D;return D}function m(D){return D.generateMipmaps}function d(D){i.generateMipmap(D)}function y(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function g(D,T,H,$,Q=!1){if(D!==null){if(i[D]!==void 0)return i[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let J=T;if(T===i.RED&&(H===i.FLOAT&&(J=i.R32F),H===i.HALF_FLOAT&&(J=i.R16F),H===i.UNSIGNED_BYTE&&(J=i.R8)),T===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(J=i.R8UI),H===i.UNSIGNED_SHORT&&(J=i.R16UI),H===i.UNSIGNED_INT&&(J=i.R32UI),H===i.BYTE&&(J=i.R8I),H===i.SHORT&&(J=i.R16I),H===i.INT&&(J=i.R32I)),T===i.RG&&(H===i.FLOAT&&(J=i.RG32F),H===i.HALF_FLOAT&&(J=i.RG16F),H===i.UNSIGNED_BYTE&&(J=i.RG8)),T===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(J=i.RG8UI),H===i.UNSIGNED_SHORT&&(J=i.RG16UI),H===i.UNSIGNED_INT&&(J=i.RG32UI),H===i.BYTE&&(J=i.RG8I),H===i.SHORT&&(J=i.RG16I),H===i.INT&&(J=i.RG32I)),T===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(J=i.RGB8UI),H===i.UNSIGNED_SHORT&&(J=i.RGB16UI),H===i.UNSIGNED_INT&&(J=i.RGB32UI),H===i.BYTE&&(J=i.RGB8I),H===i.SHORT&&(J=i.RGB16I),H===i.INT&&(J=i.RGB32I)),T===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),H===i.UNSIGNED_INT&&(J=i.RGBA32UI),H===i.BYTE&&(J=i.RGBA8I),H===i.SHORT&&(J=i.RGBA16I),H===i.INT&&(J=i.RGBA32I)),T===i.RGB&&H===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),T===i.RGBA){let Ie=Q?Bo:ot.getTransfer($);H===i.FLOAT&&(J=i.RGBA32F),H===i.HALF_FLOAT&&(J=i.RGBA16F),H===i.UNSIGNED_BYTE&&(J=Ie===yt?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function x(D,T){let H;return D?T===null||T===fi||T===Ui?H=i.DEPTH24_STENCIL8:T===En?H=i.DEPTH32F_STENCIL8:T===Ls&&(H=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===fi||T===Ui?H=i.DEPTH_COMPONENT24:T===En?H=i.DEPTH_COMPONENT32F:T===Ls&&(H=i.DEPTH_COMPONENT16),H}function M(D,T){return m(D)===!0||D.isFramebufferTexture&&D.minFilter!==It&&D.minFilter!==an?Math.log2(Math.max(T.width,T.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?T.mipmaps.length:1}function _(D){let T=D.target;T.removeEventListener("dispose",_),P(T),T.isVideoTexture&&u.delete(T)}function E(D){let T=D.target;T.removeEventListener("dispose",E),S(T)}function P(D){let T=n.get(D);if(T.__webglInit===void 0)return;let H=D.source,$=f.get(H);if($){let Q=$[T.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&w(D),Object.keys($).length===0&&f.delete(H)}n.remove(D)}function w(D){let T=n.get(D);i.deleteTexture(T.__webglTexture);let H=D.source,$=f.get(H);delete $[T.__cacheKey],a.memory.textures--}function S(D){let T=n.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),n.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(T.__webglFramebuffer[$]))for(let Q=0;Q<T.__webglFramebuffer[$].length;Q++)i.deleteFramebuffer(T.__webglFramebuffer[$][Q]);else i.deleteFramebuffer(T.__webglFramebuffer[$]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[$])}else{if(Array.isArray(T.__webglFramebuffer))for(let $=0;$<T.__webglFramebuffer.length;$++)i.deleteFramebuffer(T.__webglFramebuffer[$]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let $=0;$<T.__webglColorRenderbuffer.length;$++)T.__webglColorRenderbuffer[$]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[$]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let H=D.textures;for(let $=0,Q=H.length;$<Q;$++){let J=n.get(H[$]);J.__webglTexture&&(i.deleteTexture(J.__webglTexture),a.memory.textures--),n.remove(H[$])}n.remove(D)}let I=0;function O(){I=0}function U(){let D=I;return D>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+r.maxTextures),I+=1,D}function k(D){let T=[];return T.push(D.wrapS),T.push(D.wrapT),T.push(D.wrapR||0),T.push(D.magFilter),T.push(D.minFilter),T.push(D.anisotropy),T.push(D.internalFormat),T.push(D.format),T.push(D.type),T.push(D.generateMipmaps),T.push(D.premultiplyAlpha),T.push(D.flipY),T.push(D.unpackAlignment),T.push(D.colorSpace),T.join()}function Y(D,T){let H=n.get(D);if(D.isVideoTexture&&ge(D),D.isRenderTargetTexture===!1&&D.version>0&&H.__version!==D.version){let $=D.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(H,D,T);return}}t.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+T)}function z(D,T){let H=n.get(D);if(D.version>0&&H.__version!==D.version){K(H,D,T);return}t.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+T)}function Z(D,T){let H=n.get(D);if(D.version>0&&H.__version!==D.version){K(H,D,T);return}t.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+T)}function V(D,T){let H=n.get(D);if(D.version>0&&H.__version!==D.version){ie(H,D,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+T)}let ee={[Gt]:i.REPEAT,[ui]:i.CLAMP_TO_EDGE,[Ds]:i.MIRRORED_REPEAT},se={[It]:i.NEAREST,[yu]:i.NEAREST_MIPMAP_NEAREST,[Pr]:i.NEAREST_MIPMAP_LINEAR,[an]:i.LINEAR,[Ms]:i.LINEAR_MIPMAP_NEAREST,[Kn]:i.LINEAR_MIPMAP_LINEAR},ce={[km]:i.NEVER,[qm]:i.ALWAYS,[zm]:i.LESS,[Bf]:i.LEQUAL,[Hm]:i.EQUAL,[Wm]:i.GEQUAL,[Vm]:i.GREATER,[Gm]:i.NOTEQUAL};function Ee(D,T){if(T.type===En&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===an||T.magFilter===Ms||T.magFilter===Pr||T.magFilter===Kn||T.minFilter===an||T.minFilter===Ms||T.minFilter===Pr||T.minFilter===Kn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(D,i.TEXTURE_WRAP_S,ee[T.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,ee[T.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,ee[T.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,se[T.magFilter]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,se[T.minFilter]),T.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,ce[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===It||T.minFilter!==Pr&&T.minFilter!==Kn||T.type===En&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let H=e.get("EXT_texture_filter_anisotropic");i.texParameterf(D,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function it(D,T){let H=!1;D.__webglInit===void 0&&(D.__webglInit=!0,T.addEventListener("dispose",_));let $=T.source,Q=f.get($);Q===void 0&&(Q={},f.set($,Q));let J=k(T);if(J!==D.__cacheKey){Q[J]===void 0&&(Q[J]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,H=!0),Q[J].usedTimes++;let Ie=Q[D.__cacheKey];Ie!==void 0&&(Q[D.__cacheKey].usedTimes--,Ie.usedTimes===0&&w(T)),D.__cacheKey=J,D.__webglTexture=Q[J].texture}return H}function K(D,T,H){let $=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&($=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&($=i.TEXTURE_3D);let Q=it(D,T),J=T.source;t.bindTexture($,D.__webglTexture,i.TEXTURE0+H);let Ie=n.get(J);if(J.version!==Ie.__version||Q===!0){t.activeTexture(i.TEXTURE0+H);let ve=ot.getPrimaries(ot.workingColorSpace),xe=T.colorSpace===Pi?null:ot.getPrimaries(T.colorSpace),Je=T.colorSpace===Pi||ve===xe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Je);let he=b(T.image,!1,r.maxTextureSize);he=Ve(T,he);let Re=s.convert(T.format,T.colorSpace),qe=s.convert(T.type),Ye=g(T.internalFormat,Re,qe,T.colorSpace,T.isVideoTexture);Ee($,T);let De,at=T.mipmaps,$e=T.isVideoTexture!==!0,X=Ie.__version===void 0||Q===!0,F=J.dataReady,be=M(T,he);if(T.isDepthTexture)Ye=x(T.format===Oi,T.type),X&&($e?t.texStorage2D(i.TEXTURE_2D,1,Ye,he.width,he.height):t.texImage2D(i.TEXTURE_2D,0,Ye,he.width,he.height,0,Re,qe,null));else if(T.isDataTexture)if(at.length>0){$e&&X&&t.texStorage2D(i.TEXTURE_2D,be,Ye,at[0].width,at[0].height);for(let j=0,te=at.length;j<te;j++)De=at[j],$e?F&&t.texSubImage2D(i.TEXTURE_2D,j,0,0,De.width,De.height,Re,qe,De.data):t.texImage2D(i.TEXTURE_2D,j,Ye,De.width,De.height,0,Re,qe,De.data);T.generateMipmaps=!1}else $e?(X&&t.texStorage2D(i.TEXTURE_2D,be,Ye,he.width,he.height),F&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,he.width,he.height,Re,qe,he.data)):t.texImage2D(i.TEXTURE_2D,0,Ye,he.width,he.height,0,Re,qe,he.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){$e&&X&&t.texStorage3D(i.TEXTURE_2D_ARRAY,be,Ye,at[0].width,at[0].height,he.depth);for(let j=0,te=at.length;j<te;j++)if(De=at[j],T.format!==on)if(Re!==null)if($e){if(F)if(T.layerUpdates.size>0){let pe=$d(De.width,De.height,T.format,T.type);for(let Me of T.layerUpdates){let nt=De.data.subarray(Me*pe/De.data.BYTES_PER_ELEMENT,(Me+1)*pe/De.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,Me,De.width,De.height,1,Re,nt)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,De.width,De.height,he.depth,Re,De.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,j,Ye,De.width,De.height,he.depth,0,De.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else $e?F&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,De.width,De.height,he.depth,Re,qe,De.data):t.texImage3D(i.TEXTURE_2D_ARRAY,j,Ye,De.width,De.height,he.depth,0,Re,qe,De.data)}else{$e&&X&&t.texStorage2D(i.TEXTURE_2D,be,Ye,at[0].width,at[0].height);for(let j=0,te=at.length;j<te;j++)De=at[j],T.format!==on?Re!==null?$e?F&&t.compressedTexSubImage2D(i.TEXTURE_2D,j,0,0,De.width,De.height,Re,De.data):t.compressedTexImage2D(i.TEXTURE_2D,j,Ye,De.width,De.height,0,De.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$e?F&&t.texSubImage2D(i.TEXTURE_2D,j,0,0,De.width,De.height,Re,qe,De.data):t.texImage2D(i.TEXTURE_2D,j,Ye,De.width,De.height,0,Re,qe,De.data)}else if(T.isDataArrayTexture)if($e){if(X&&t.texStorage3D(i.TEXTURE_2D_ARRAY,be,Ye,he.width,he.height,he.depth),F)if(T.layerUpdates.size>0){let j=$d(he.width,he.height,T.format,T.type);for(let te of T.layerUpdates){let pe=he.data.subarray(te*j/he.data.BYTES_PER_ELEMENT,(te+1)*j/he.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,te,he.width,he.height,1,Re,qe,pe)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,Re,qe,he.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ye,he.width,he.height,he.depth,0,Re,qe,he.data);else if(T.isData3DTexture)$e?(X&&t.texStorage3D(i.TEXTURE_3D,be,Ye,he.width,he.height,he.depth),F&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,Re,qe,he.data)):t.texImage3D(i.TEXTURE_3D,0,Ye,he.width,he.height,he.depth,0,Re,qe,he.data);else if(T.isFramebufferTexture){if(X)if($e)t.texStorage2D(i.TEXTURE_2D,be,Ye,he.width,he.height);else{let j=he.width,te=he.height;for(let pe=0;pe<be;pe++)t.texImage2D(i.TEXTURE_2D,pe,Ye,j,te,0,Re,qe,null),j>>=1,te>>=1}}else if(at.length>0){if($e&&X){let j=_e(at[0]);t.texStorage2D(i.TEXTURE_2D,be,Ye,j.width,j.height)}for(let j=0,te=at.length;j<te;j++)De=at[j],$e?F&&t.texSubImage2D(i.TEXTURE_2D,j,0,0,Re,qe,De):t.texImage2D(i.TEXTURE_2D,j,Ye,Re,qe,De);T.generateMipmaps=!1}else if($e){if(X){let j=_e(he);t.texStorage2D(i.TEXTURE_2D,be,Ye,j.width,j.height)}F&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Re,qe,he)}else t.texImage2D(i.TEXTURE_2D,0,Ye,Re,qe,he);m(T)&&d($),Ie.__version=J.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function ie(D,T,H){if(T.image.length!==6)return;let $=it(D,T),Q=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+H);let J=n.get(Q);if(Q.version!==J.__version||$===!0){t.activeTexture(i.TEXTURE0+H);let Ie=ot.getPrimaries(ot.workingColorSpace),ve=T.colorSpace===Pi?null:ot.getPrimaries(T.colorSpace),xe=T.colorSpace===Pi||Ie===ve?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,xe);let Je=T.isCompressedTexture||T.image[0].isCompressedTexture,he=T.image[0]&&T.image[0].isDataTexture,Re=[];for(let te=0;te<6;te++)!Je&&!he?Re[te]=b(T.image[te],!0,r.maxCubemapSize):Re[te]=he?T.image[te].image:T.image[te],Re[te]=Ve(T,Re[te]);let qe=Re[0],Ye=s.convert(T.format,T.colorSpace),De=s.convert(T.type),at=g(T.internalFormat,Ye,De,T.colorSpace),$e=T.isVideoTexture!==!0,X=J.__version===void 0||$===!0,F=Q.dataReady,be=M(T,qe);Ee(i.TEXTURE_CUBE_MAP,T);let j;if(Je){$e&&X&&t.texStorage2D(i.TEXTURE_CUBE_MAP,be,at,qe.width,qe.height);for(let te=0;te<6;te++){j=Re[te].mipmaps;for(let pe=0;pe<j.length;pe++){let Me=j[pe];T.format!==on?Ye!==null?$e?F&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,pe,0,0,Me.width,Me.height,Ye,Me.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,pe,at,Me.width,Me.height,0,Me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$e?F&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,pe,0,0,Me.width,Me.height,Ye,De,Me.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,pe,at,Me.width,Me.height,0,Ye,De,Me.data)}}}else{if(j=T.mipmaps,$e&&X){j.length>0&&be++;let te=_e(Re[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,be,at,te.width,te.height)}for(let te=0;te<6;te++)if(he){$e?F&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,Re[te].width,Re[te].height,Ye,De,Re[te].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,at,Re[te].width,Re[te].height,0,Ye,De,Re[te].data);for(let pe=0;pe<j.length;pe++){let nt=j[pe].image[te].image;$e?F&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,pe+1,0,0,nt.width,nt.height,Ye,De,nt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,pe+1,at,nt.width,nt.height,0,Ye,De,nt.data)}}else{$e?F&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,Ye,De,Re[te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,at,Ye,De,Re[te]);for(let pe=0;pe<j.length;pe++){let Me=j[pe];$e?F&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,pe+1,0,0,Ye,De,Me.image[te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,pe+1,at,Ye,De,Me.image[te])}}}m(T)&&d(i.TEXTURE_CUBE_MAP),J.__version=Q.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function Ae(D,T,H,$,Q,J){let Ie=s.convert(H.format,H.colorSpace),ve=s.convert(H.type),xe=g(H.internalFormat,Ie,ve,H.colorSpace),Je=n.get(T),he=n.get(H);if(he.__renderTarget=T,!Je.__hasExternalTextures){let Re=Math.max(1,T.width>>J),qe=Math.max(1,T.height>>J);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?t.texImage3D(Q,J,xe,Re,qe,T.depth,0,Ie,ve,null):t.texImage2D(Q,J,xe,Re,qe,0,Ie,ve,null)}t.bindFramebuffer(i.FRAMEBUFFER,D),Se(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,$,Q,he.__webglTexture,0,ue(T)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,$,Q,he.__webglTexture,J),t.bindFramebuffer(i.FRAMEBUFFER,null)}function de(D,T,H){if(i.bindRenderbuffer(i.RENDERBUFFER,D),T.depthBuffer){let $=T.depthTexture,Q=$&&$.isDepthTexture?$.type:null,J=x(T.stencilBuffer,Q),Ie=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=ue(T);Se(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ve,J,T.width,T.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,ve,J,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,J,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ie,i.RENDERBUFFER,D)}else{let $=T.textures;for(let Q=0;Q<$.length;Q++){let J=$[Q],Ie=s.convert(J.format,J.colorSpace),ve=s.convert(J.type),xe=g(J.internalFormat,Ie,ve,J.colorSpace),Je=ue(T);H&&Se(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Je,xe,T.width,T.height):Se(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Je,xe,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,xe,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Pe(D,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,D),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let $=n.get(T.depthTexture);$.__renderTarget=T,(!$.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),Y(T.depthTexture,0);let Q=$.__webglTexture,J=ue(T);if(T.depthTexture.format===Lr)Se(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0);else if(T.depthTexture.format===Oi)Se(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Be(D){let T=n.get(D),H=D.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==D.depthTexture){let $=D.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),$){let Q=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,$.removeEventListener("dispose",Q)};$.addEventListener("dispose",Q),T.__depthDisposeCallback=Q}T.__boundDepthTexture=$}if(D.depthTexture&&!T.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");Pe(T.__webglFramebuffer,D)}else if(H){T.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[$]),T.__webglDepthbuffer[$]===void 0)T.__webglDepthbuffer[$]=i.createRenderbuffer(),de(T.__webglDepthbuffer[$],D,!1);else{let Q=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=T.__webglDepthbuffer[$];i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,J)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),de(T.__webglDepthbuffer,D,!1);else{let $=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,Q)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ce(D,T,H){let $=n.get(D);T!==void 0&&Ae($.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&Be(D)}function tt(D){let T=D.texture,H=n.get(D),$=n.get(T);D.addEventListener("dispose",E);let Q=D.textures,J=D.isWebGLCubeRenderTarget===!0,Ie=Q.length>1;if(Ie||($.__webglTexture===void 0&&($.__webglTexture=i.createTexture()),$.__version=T.version,a.memory.textures++),J){H.__webglFramebuffer=[];for(let ve=0;ve<6;ve++)if(T.mipmaps&&T.mipmaps.length>0){H.__webglFramebuffer[ve]=[];for(let xe=0;xe<T.mipmaps.length;xe++)H.__webglFramebuffer[ve][xe]=i.createFramebuffer()}else H.__webglFramebuffer[ve]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){H.__webglFramebuffer=[];for(let ve=0;ve<T.mipmaps.length;ve++)H.__webglFramebuffer[ve]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(Ie)for(let ve=0,xe=Q.length;ve<xe;ve++){let Je=n.get(Q[ve]);Je.__webglTexture===void 0&&(Je.__webglTexture=i.createTexture(),a.memory.textures++)}if(D.samples>0&&Se(D)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let ve=0;ve<Q.length;ve++){let xe=Q[ve];H.__webglColorRenderbuffer[ve]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[ve]);let Je=s.convert(xe.format,xe.colorSpace),he=s.convert(xe.type),Re=g(xe.internalFormat,Je,he,xe.colorSpace,D.isXRRenderTarget===!0),qe=ue(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,qe,Re,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,H.__webglColorRenderbuffer[ve])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),de(H.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(J){t.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture),Ee(i.TEXTURE_CUBE_MAP,T);for(let ve=0;ve<6;ve++)if(T.mipmaps&&T.mipmaps.length>0)for(let xe=0;xe<T.mipmaps.length;xe++)Ae(H.__webglFramebuffer[ve][xe],D,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,xe);else Ae(H.__webglFramebuffer[ve],D,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0);m(T)&&d(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ie){for(let ve=0,xe=Q.length;ve<xe;ve++){let Je=Q[ve],he=n.get(Je);t.bindTexture(i.TEXTURE_2D,he.__webglTexture),Ee(i.TEXTURE_2D,Je),Ae(H.__webglFramebuffer,D,Je,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,0),m(Je)&&d(i.TEXTURE_2D)}t.unbindTexture()}else{let ve=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(ve=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ve,$.__webglTexture),Ee(ve,T),T.mipmaps&&T.mipmaps.length>0)for(let xe=0;xe<T.mipmaps.length;xe++)Ae(H.__webglFramebuffer[xe],D,T,i.COLOR_ATTACHMENT0,ve,xe);else Ae(H.__webglFramebuffer,D,T,i.COLOR_ATTACHMENT0,ve,0);m(T)&&d(ve),t.unbindTexture()}D.depthBuffer&&Be(D)}function re(D){let T=D.textures;for(let H=0,$=T.length;H<$;H++){let Q=T[H];if(m(Q)){let J=y(D),Ie=n.get(Q).__webglTexture;t.bindTexture(J,Ie),d(J),t.unbindTexture()}}}let fe=[],L=[];function Oe(D){if(D.samples>0){if(Se(D)===!1){let T=D.textures,H=D.width,$=D.height,Q=i.COLOR_BUFFER_BIT,J=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ie=n.get(D),ve=T.length>1;if(ve)for(let xe=0;xe<T.length;xe++)t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let xe=0;xe<T.length;xe++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),ve){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ie.__webglColorRenderbuffer[xe]);let Je=n.get(T[xe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Je,0)}i.blitFramebuffer(0,0,H,$,0,0,H,$,Q,i.NEAREST),l===!0&&(fe.length=0,L.length=0,fe.push(i.COLOR_ATTACHMENT0+xe),D.depthBuffer&&D.resolveDepthBuffer===!1&&(fe.push(J),L.push(J),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,L)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,fe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ve)for(let xe=0;xe<T.length;xe++){t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,Ie.__webglColorRenderbuffer[xe]);let Je=n.get(T[xe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.TEXTURE_2D,Je,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&l){let T=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function ue(D){return Math.min(r.maxSamples,D.samples)}function Se(D){let T=n.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function ge(D){let T=a.render.frame;u.get(D)!==T&&(u.set(D,T),D.update())}function Ve(D,T){let H=D.colorSpace,$=D.format,Q=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||H!==Jt&&H!==Pi&&(ot.getTransfer(H)===yt?($!==on||Q!==Wt)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),T}function _e(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=O,this.setTexture2D=Y,this.setTexture2DArray=z,this.setTexture3D=Z,this.setTextureCube=V,this.rebindTextures=Ce,this.setupRenderTarget=tt,this.updateRenderTargetMipmap=re,this.updateMultisampleRenderTarget=Oe,this.setupDepthRenderbuffer=Be,this.setupFrameBufferTexture=Ae,this.useMultisampledRTT=Se}function $x(i,e){function t(n,r=Pi){let s,a=ot.getTransfer(r);if(n===Wt)return i.UNSIGNED_BYTE;if(n===Su)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Mu)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Pf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Cf)return i.BYTE;if(n===Rf)return i.SHORT;if(n===Ls)return i.UNSIGNED_SHORT;if(n===_u)return i.INT;if(n===fi)return i.UNSIGNED_INT;if(n===En)return i.FLOAT;if(n===nn)return i.HALF_FLOAT;if(n===If)return i.ALPHA;if(n===Df)return i.RGB;if(n===on)return i.RGBA;if(n===Lf)return i.LUMINANCE;if(n===Uf)return i.LUMINANCE_ALPHA;if(n===Lr)return i.DEPTH_COMPONENT;if(n===Oi)return i.DEPTH_STENCIL;if(n===$s)return i.RED;if(n===wu)return i.RED_INTEGER;if(n===Of)return i.RG;if(n===Tu)return i.RG_INTEGER;if(n===Eu)return i.RGBA_INTEGER;if(n===to||n===no||n===io||n===ro)if(a===yt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===to)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===no)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===io)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ro)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===to)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===no)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===io)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ro)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===oc||n===lc||n===cc||n===uc)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===oc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===lc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===cc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===uc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===hc||n===dc||n===fc)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===hc||n===dc)return a===yt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===fc)return a===yt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===pc||n===mc||n===gc||n===vc||n===bc||n===xc||n===yc||n===_c||n===Sc||n===Mc||n===wc||n===Tc||n===Ec||n===Ac)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===pc)return a===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===mc)return a===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===gc)return a===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===vc)return a===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===bc)return a===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===xc)return a===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===yc)return a===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===_c)return a===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Sc)return a===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Mc)return a===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===wc)return a===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Tc)return a===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ec)return a===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ac)return a===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===so||n===Cc||n===Rc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===so)return a===yt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Cc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Rc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ff||n===Pc||n===Ic||n===Dc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===so)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Pc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ic)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Dc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ui?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var jc=class extends Ht{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},ht=class extends St{constructor(){super(),this.isGroup=!0,this.type="Group"}},Jx={type:"move"},Ts=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ht,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ht,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ht,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let b of e.hand.values()){let m=t.getJointPose(b,n),d=this._getHandJoint(c,b);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),p=.02,v=.005;c.inputState.pinching&&f>p+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Jx)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ht;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Qx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ey=`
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

}`,Yc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let r=new Zt,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new We({vertexShader:Qx,fragmentShader:ey,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new lt(new An(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Kc=class extends Fi{constructor(e,t){super();let n=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,f=null,p=null,v=null,b=new Yc,m=t.getContextAttributes(),d=null,y=null,g=[],x=[],M=new W,_=null,E=new Ht;E.viewport=new Xe;let P=new Ht;P.viewport=new Xe;let w=[E,P],S=new jc,I=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ie=g[K];return ie===void 0&&(ie=new Ts,g[K]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(K){let ie=g[K];return ie===void 0&&(ie=new Ts,g[K]=ie),ie.getGripSpace()},this.getHand=function(K){let ie=g[K];return ie===void 0&&(ie=new Ts,g[K]=ie),ie.getHandSpace()};function U(K){let ie=x.indexOf(K.inputSource);if(ie===-1)return;let Ae=g[ie];Ae!==void 0&&(Ae.update(K.inputSource,K.frame,c||a),Ae.dispatchEvent({type:K.type,data:K.inputSource}))}function k(){r.removeEventListener("select",U),r.removeEventListener("selectstart",U),r.removeEventListener("selectend",U),r.removeEventListener("squeeze",U),r.removeEventListener("squeezestart",U),r.removeEventListener("squeezeend",U),r.removeEventListener("end",k),r.removeEventListener("inputsourceschange",Y);for(let K=0;K<g.length;K++){let ie=x[K];ie!==null&&(x[K]=null,g[K].disconnect(ie))}I=null,O=null,b.reset(),e.setRenderTarget(d),p=null,f=null,h=null,r=null,y=null,it.stop(),n.isPresenting=!1,e.setPixelRatio(_),e.setSize(M.width,M.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){s=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return h},this.getFrame=function(){return v},this.getSession=function(){return r},this.setSession=async function(K){if(r=K,r!==null){if(d=e.getRenderTarget(),r.addEventListener("select",U),r.addEventListener("selectstart",U),r.addEventListener("selectend",U),r.addEventListener("squeeze",U),r.addEventListener("squeezestart",U),r.addEventListener("squeezeend",U),r.addEventListener("end",k),r.addEventListener("inputsourceschange",Y),m.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(M),r.renderState.layers===void 0){let ie={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,ie),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new At(p.framebufferWidth,p.framebufferHeight,{format:on,type:Wt,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let ie=null,Ae=null,de=null;m.depth&&(de=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ie=m.stencil?Oi:Lr,Ae=m.stencil?Ui:fi);let Pe={colorFormat:t.RGBA8,depthFormat:de,scaleFactor:s};h=new XRWebGLBinding(r,t),f=h.createProjectionLayer(Pe),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new At(f.textureWidth,f.textureHeight,{format:on,type:Wt,depthTexture:new Ni(f.textureWidth,f.textureHeight,Ae,void 0,void 0,void 0,void 0,void 0,void 0,ie),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),it.setContext(r),it.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return b.getDepthTexture()};function Y(K){for(let ie=0;ie<K.removed.length;ie++){let Ae=K.removed[ie],de=x.indexOf(Ae);de>=0&&(x[de]=null,g[de].disconnect(Ae))}for(let ie=0;ie<K.added.length;ie++){let Ae=K.added[ie],de=x.indexOf(Ae);if(de===-1){for(let Be=0;Be<g.length;Be++)if(Be>=x.length){x.push(Ae),de=Be;break}else if(x[Be]===null){x[Be]=Ae,de=Be;break}if(de===-1)break}let Pe=g[de];Pe&&Pe.connect(Ae)}}let z=new A,Z=new A;function V(K,ie,Ae){z.setFromMatrixPosition(ie.matrixWorld),Z.setFromMatrixPosition(Ae.matrixWorld);let de=z.distanceTo(Z),Pe=ie.projectionMatrix.elements,Be=Ae.projectionMatrix.elements,Ce=Pe[14]/(Pe[10]-1),tt=Pe[14]/(Pe[10]+1),re=(Pe[9]+1)/Pe[5],fe=(Pe[9]-1)/Pe[5],L=(Pe[8]-1)/Pe[0],Oe=(Be[8]+1)/Be[0],ue=Ce*L,Se=Ce*Oe,ge=de/(-L+Oe),Ve=ge*-L;if(ie.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Ve),K.translateZ(ge),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Pe[10]===-1)K.projectionMatrix.copy(ie.projectionMatrix),K.projectionMatrixInverse.copy(ie.projectionMatrixInverse);else{let _e=Ce+ge,D=tt+ge,T=ue-Ve,H=Se+(de-Ve),$=re*tt/D*_e,Q=fe*tt/D*_e;K.projectionMatrix.makePerspective(T,H,$,Q,_e,D),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function ee(K,ie){ie===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ie.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(r===null)return;let ie=K.near,Ae=K.far;b.texture!==null&&(b.depthNear>0&&(ie=b.depthNear),b.depthFar>0&&(Ae=b.depthFar)),S.near=P.near=E.near=ie,S.far=P.far=E.far=Ae,(I!==S.near||O!==S.far)&&(r.updateRenderState({depthNear:S.near,depthFar:S.far}),I=S.near,O=S.far),E.layers.mask=K.layers.mask|2,P.layers.mask=K.layers.mask|4,S.layers.mask=E.layers.mask|P.layers.mask;let de=K.parent,Pe=S.cameras;ee(S,de);for(let Be=0;Be<Pe.length;Be++)ee(Pe[Be],de);Pe.length===2?V(S,E,P):S.projectionMatrix.copy(E.projectionMatrix),se(K,S,de)};function se(K,ie,Ae){Ae===null?K.matrix.copy(ie.matrixWorld):(K.matrix.copy(Ae.matrixWorld),K.matrix.invert(),K.matrix.multiply(ie.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(ie.projectionMatrix),K.projectionMatrixInverse.copy(ie.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Vr*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(K){l=K,f!==null&&(f.fixedFoveation=K),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=K)},this.hasDepthSensing=function(){return b.texture!==null},this.getDepthSensingMesh=function(){return b.getMesh(S)};let ce=null;function Ee(K,ie){if(u=ie.getViewerPose(c||a),v=ie,u!==null){let Ae=u.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let de=!1;Ae.length!==S.cameras.length&&(S.cameras.length=0,de=!0);for(let Be=0;Be<Ae.length;Be++){let Ce=Ae[Be],tt=null;if(p!==null)tt=p.getViewport(Ce);else{let fe=h.getViewSubImage(f,Ce);tt=fe.viewport,Be===0&&(e.setRenderTargetTextures(y,fe.colorTexture,f.ignoreDepthValues?void 0:fe.depthStencilTexture),e.setRenderTarget(y))}let re=w[Be];re===void 0&&(re=new Ht,re.layers.enable(Be),re.viewport=new Xe,w[Be]=re),re.matrix.fromArray(Ce.transform.matrix),re.matrix.decompose(re.position,re.quaternion,re.scale),re.projectionMatrix.fromArray(Ce.projectionMatrix),re.projectionMatrixInverse.copy(re.projectionMatrix).invert(),re.viewport.set(tt.x,tt.y,tt.width,tt.height),Be===0&&(S.matrix.copy(re.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),de===!0&&S.cameras.push(re)}let Pe=r.enabledFeatures;if(Pe&&Pe.includes("depth-sensing")){let Be=h.getDepthInformation(Ae[0]);Be&&Be.isValid&&Be.texture&&b.init(e,Be,r.renderState)}}for(let Ae=0;Ae<g.length;Ae++){let de=x[Ae],Pe=g[Ae];de!==null&&Pe!==void 0&&Pe.update(de,ie,c||a)}ce&&ce(K,ie),ie.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ie}),v=null}let it=new Vf;it.setAnimationLoop(Ee),this.setAnimationLoop=function(K){ce=K},this.dispose=function(){}}},nr=new tn,ty=new je;function ny(i,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,Hf(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function r(m,d,y,g,x){d.isMeshBasicMaterial||d.isMeshLambertMaterial?s(m,d):d.isMeshToonMaterial?(s(m,d),h(m,d)):d.isMeshPhongMaterial?(s(m,d),u(m,d)):d.isMeshStandardMaterial?(s(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,x)):d.isMeshMatcapMaterial?(s(m,d),v(m,d)):d.isMeshDepthMaterial?s(m,d):d.isMeshDistanceMaterial?(s(m,d),b(m,d)):d.isMeshNormalMaterial?s(m,d):d.isLineBasicMaterial?(a(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?l(m,d,y,g):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===ln&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===ln&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let y=e.get(d),g=y.envMap,x=y.envMapRotation;g&&(m.envMap.value=g,nr.copy(x),nr.x*=-1,nr.y*=-1,nr.z*=-1,g.isCubeTexture&&g.isRenderTargetTexture===!1&&(nr.y*=-1,nr.z*=-1),m.envMapRotation.value.setFromMatrix4(ty.makeRotationFromEuler(nr)),m.flipEnvMap.value=g.isCubeTexture&&g.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function a(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,y,g){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*y,m.scale.value=g*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function u(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function h(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,y){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===ln&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function v(m,d){d.matcap&&(m.matcap.value=d.matcap)}function b(m,d){let y=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function iy(i,e,t,n){let r={},s={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,g){let x=g.program;n.uniformBlockBinding(y,x)}function c(y,g){let x=r[y.id];x===void 0&&(v(y),x=u(y),r[y.id]=x,y.addEventListener("dispose",m));let M=g.program;n.updateUBOMapping(y,M);let _=e.render.frame;s[y.id]!==_&&(f(y),s[y.id]=_)}function u(y){let g=h();y.__bindingPointIndex=g;let x=i.createBuffer(),M=y.__size,_=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,M,_),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,g,x),x}function h(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){let g=r[y.id],x=y.uniforms,M=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,g);for(let _=0,E=x.length;_<E;_++){let P=Array.isArray(x[_])?x[_]:[x[_]];for(let w=0,S=P.length;w<S;w++){let I=P[w];if(p(I,_,w,M)===!0){let O=I.__offset,U=Array.isArray(I.value)?I.value:[I.value],k=0;for(let Y=0;Y<U.length;Y++){let z=U[Y],Z=b(z);typeof z=="number"||typeof z=="boolean"?(I.__data[0]=z,i.bufferSubData(i.UNIFORM_BUFFER,O+k,I.__data)):z.isMatrix3?(I.__data[0]=z.elements[0],I.__data[1]=z.elements[1],I.__data[2]=z.elements[2],I.__data[3]=0,I.__data[4]=z.elements[3],I.__data[5]=z.elements[4],I.__data[6]=z.elements[5],I.__data[7]=0,I.__data[8]=z.elements[6],I.__data[9]=z.elements[7],I.__data[10]=z.elements[8],I.__data[11]=0):(z.toArray(I.__data,k),k+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,O,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(y,g,x,M){let _=y.value,E=g+"_"+x;if(M[E]===void 0)return typeof _=="number"||typeof _=="boolean"?M[E]=_:M[E]=_.clone(),!0;{let P=M[E];if(typeof _=="number"||typeof _=="boolean"){if(P!==_)return M[E]=_,!0}else if(P.equals(_)===!1)return P.copy(_),!0}return!1}function v(y){let g=y.uniforms,x=0,M=16;for(let E=0,P=g.length;E<P;E++){let w=Array.isArray(g[E])?g[E]:[g[E]];for(let S=0,I=w.length;S<I;S++){let O=w[S],U=Array.isArray(O.value)?O.value:[O.value];for(let k=0,Y=U.length;k<Y;k++){let z=U[k],Z=b(z),V=x%M,ee=V%Z.boundary,se=V+ee;x+=ee,se!==0&&M-se<Z.storage&&(x+=M-se),O.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=x,x+=Z.storage}}}let _=x%M;return _>0&&(x+=M-_),y.__size=x,y.__cache={},this}function b(y){let g={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(g.boundary=4,g.storage=4):y.isVector2?(g.boundary=8,g.storage=8):y.isVector3||y.isColor?(g.boundary=16,g.storage=12):y.isVector4?(g.boundary=16,g.storage=16):y.isMatrix3?(g.boundary=48,g.storage=48):y.isMatrix4?(g.boundary=64,g.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),g}function m(y){let g=y.target;g.removeEventListener("dispose",m);let x=a.indexOf(g.__bindingPointIndex);a.splice(x,1),i.deleteBuffer(r[g.id]),delete r[g.id],delete s[g.id]}function d(){for(let y in r)i.deleteBuffer(r[y]);a=[],r={},s={}}return{bind:l,update:c,dispose:d}}var Xr=class{constructor(e={}){let{canvas:t=lg(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let v=new Uint32Array(4),b=new Int32Array(4),m=null,d=null,y=[],g=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=wt,this.toneMapping=Li,this.toneMappingExposure=1;let x=this,M=!1,_=0,E=0,P=null,w=-1,S=null,I=new Xe,O=new Xe,U=null,k=new ae(0),Y=0,z=t.width,Z=t.height,V=1,ee=null,se=null,ce=new Xe(0,0,z,Z),Ee=new Xe(0,0,z,Z),it=!1,K=new sr,ie=!1,Ae=!1,de=new je,Pe=new je,Be=new A,Ce=new Xe,tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},re=!1;function fe(){return P===null?V:1}let L=n;function Oe(C,B){return t.getContext(C,B)}try{let C={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",te,!1),t.addEventListener("webglcontextrestored",pe,!1),t.addEventListener("webglcontextcreationerror",Me,!1),L===null){let B="webgl2";if(L=Oe(B,C),L===null)throw Oe(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let ue,Se,ge,Ve,_e,D,T,H,$,Q,J,Ie,ve,xe,Je,he,Re,qe,Ye,De,at,$e,X,F;function be(){ue=new xb(L),ue.init(),$e=new $x(L,ue),Se=new fb(L,ue,e,$e),ge=new Yx(L,ue),Se.reverseDepthBuffer&&f&&ge.buffers.depth.setReversed(!0),Ve=new Sb(L),_e=new Ox,D=new Zx(L,ue,ge,_e,Se,$e,Ve),T=new mb(x),H=new bb(x),$=new Rg(L),X=new hb(L,$),Q=new yb(L,$,Ve,X),J=new wb(L,Q,$,Ve),Ye=new Mb(L,Se,D),he=new pb(_e),Ie=new Ux(x,T,H,ue,Se,X,he),ve=new ny(x,_e),xe=new Nx,Je=new Gx(ue),qe=new ub(x,T,H,ge,J,p,l),Re=new Xx(x,J,Se),F=new iy(L,Ve,Se,ge),De=new db(L,ue,Ve),at=new _b(L,ue,Ve),Ve.programs=Ie.programs,x.capabilities=Se,x.extensions=ue,x.properties=_e,x.renderLists=xe,x.shadowMap=Re,x.state=ge,x.info=Ve}be();let j=new Kc(x,L);this.xr=j,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let C=ue.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=ue.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(C){C!==void 0&&(V=C,this.setSize(z,Z,!1))},this.getSize=function(C){return C.set(z,Z)},this.setSize=function(C,B,G=!0){if(j.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=C,Z=B,t.width=Math.floor(C*V),t.height=Math.floor(B*V),G===!0&&(t.style.width=C+"px",t.style.height=B+"px"),this.setViewport(0,0,C,B)},this.getDrawingBufferSize=function(C){return C.set(z*V,Z*V).floor()},this.setDrawingBufferSize=function(C,B,G){z=C,Z=B,V=G,t.width=Math.floor(C*G),t.height=Math.floor(B*G),this.setViewport(0,0,C,B)},this.getCurrentViewport=function(C){return C.copy(I)},this.getViewport=function(C){return C.copy(ce)},this.setViewport=function(C,B,G,q){C.isVector4?ce.set(C.x,C.y,C.z,C.w):ce.set(C,B,G,q),ge.viewport(I.copy(ce).multiplyScalar(V).round())},this.getScissor=function(C){return C.copy(Ee)},this.setScissor=function(C,B,G,q){C.isVector4?Ee.set(C.x,C.y,C.z,C.w):Ee.set(C,B,G,q),ge.scissor(O.copy(Ee).multiplyScalar(V).round())},this.getScissorTest=function(){return it},this.setScissorTest=function(C){ge.setScissorTest(it=C)},this.setOpaqueSort=function(C){ee=C},this.setTransparentSort=function(C){se=C},this.getClearColor=function(C){return C.copy(qe.getClearColor())},this.setClearColor=function(){qe.setClearColor.apply(qe,arguments)},this.getClearAlpha=function(){return qe.getClearAlpha()},this.setClearAlpha=function(){qe.setClearAlpha.apply(qe,arguments)},this.clear=function(C=!0,B=!0,G=!0){let q=0;if(C){let N=!1;if(P!==null){let me=P.texture.format;N=me===Eu||me===Tu||me===wu}if(N){let me=P.texture.type,we=me===Wt||me===fi||me===Ls||me===Ui||me===Su||me===Mu,Fe=qe.getClearColor(),ke=qe.getClearAlpha(),Ke=Fe.r,Ze=Fe.g,Ne=Fe.b;we?(v[0]=Ke,v[1]=Ze,v[2]=Ne,v[3]=ke,L.clearBufferuiv(L.COLOR,0,v)):(b[0]=Ke,b[1]=Ze,b[2]=Ne,b[3]=ke,L.clearBufferiv(L.COLOR,0,b))}else q|=L.COLOR_BUFFER_BIT}B&&(q|=L.DEPTH_BUFFER_BIT),G&&(q|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",te,!1),t.removeEventListener("webglcontextrestored",pe,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),xe.dispose(),Je.dispose(),_e.dispose(),T.dispose(),H.dispose(),J.dispose(),X.dispose(),F.dispose(),Ie.dispose(),j.dispose(),j.removeEventListener("sessionstart",xt),j.removeEventListener("sessionend",Zi),Bt.stop()};function te(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function pe(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let C=Ve.autoReset,B=Re.enabled,G=Re.autoUpdate,q=Re.needsUpdate,N=Re.type;be(),Ve.autoReset=C,Re.enabled=B,Re.autoUpdate=G,Re.needsUpdate=q,Re.type=N}function Me(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function nt(C){let B=C.target;B.removeEventListener("dispose",nt),Pt(B)}function Pt(C){Nt(C),_e.remove(C)}function Nt(C){let B=_e.get(C).programs;B!==void 0&&(B.forEach(function(G){Ie.releaseProgram(G)}),C.isShaderMaterial&&Ie.releaseShaderCache(C))}this.renderBufferDirect=function(C,B,G,q,N,me){B===null&&(B=tt);let we=N.isMesh&&N.matrixWorld.determinant()<0,Fe=pr(C,B,G,q,N);ge.setMaterial(q,we);let ke=G.index,Ke=1;if(q.wireframe===!0){if(ke=Q.getWireframeAttribute(G),ke===void 0)return;Ke=2}let Ze=G.drawRange,Ne=G.attributes.position,dt=Ze.start*Ke,Qe=(Ze.start+Ze.count)*Ke;me!==null&&(dt=Math.max(dt,me.start*Ke),Qe=Math.min(Qe,(me.start+me.count)*Ke)),ke!==null?(dt=Math.max(dt,0),Qe=Math.min(Qe,ke.count)):Ne!=null&&(dt=Math.max(dt,0),Qe=Math.min(Qe,Ne.count));let vt=Qe-dt;if(vt<0||vt===1/0)return;X.setup(N,q,Fe,G,ke);let gt,pt=De;if(ke!==null&&(gt=$.get(ke),pt=at,pt.setIndex(gt)),N.isMesh)q.wireframe===!0?(ge.setLineWidth(q.wireframeLinewidth*fe()),pt.setMode(L.LINES)):pt.setMode(L.TRIANGLES);else if(N.isLine){let ze=q.linewidth;ze===void 0&&(ze=1),ge.setLineWidth(ze*fe()),N.isLineSegments?pt.setMode(L.LINES):N.isLineLoop?pt.setMode(L.LINE_LOOP):pt.setMode(L.LINE_STRIP)}else N.isPoints?pt.setMode(L.POINTS):N.isSprite&&pt.setMode(L.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)pt.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(ue.get("WEBGL_multi_draw"))pt.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{let ze=N._multiDrawStarts,Dn=N._multiDrawCounts,ft=N._multiDrawCount,bn=ke?$.get(ke).bytesPerElement:1,Ge=_e.get(q).currentProgram.getUniforms();for(let R=0;R<ft;R++)Ge.setValue(L,"_gl_DrawID",R),pt.render(ze[R]/bn,Dn[R])}else if(N.isInstancedMesh)pt.renderInstances(dt,vt,N.count);else if(G.isInstancedBufferGeometry){let ze=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Dn=Math.min(G.instanceCount,ze);pt.renderInstances(dt,vt,Dn)}else pt.render(dt,vt)};function ut(C,B,G){C.transparent===!0&&C.side===bt&&C.forceSinglePass===!1?(C.side=ln,C.needsUpdate=!0,jn(C,B,G),C.side=On,C.needsUpdate=!0,jn(C,B,G),C.side=bt):jn(C,B,G)}this.compile=function(C,B,G=null){G===null&&(G=C),d=Je.get(G),d.init(B),g.push(d),G.traverseVisible(function(N){N.isLight&&N.layers.test(B.layers)&&(d.pushLight(N),N.castShadow&&d.pushShadow(N))}),C!==G&&C.traverseVisible(function(N){N.isLight&&N.layers.test(B.layers)&&(d.pushLight(N),N.castShadow&&d.pushShadow(N))}),d.setupLights();let q=new Set;return C.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;let me=N.material;if(me)if(Array.isArray(me))for(let we=0;we<me.length;we++){let Fe=me[we];ut(Fe,G,N),q.add(Fe)}else ut(me,G,N),q.add(me)}),g.pop(),d=null,q},this.compileAsync=function(C,B,G=null){let q=this.compile(C,B,G);return new Promise(N=>{function me(){if(q.forEach(function(we){_e.get(we).currentProgram.isReady()&&q.delete(we)}),q.size===0){N(C);return}setTimeout(me,10)}ue.get("KHR_parallel_shader_compile")!==null?me():setTimeout(me,10)})};let un=null;function Pn(C){un&&un(C)}function xt(){Bt.stop()}function Zi(){Bt.start()}let Bt=new Vf;Bt.setAnimationLoop(Pn),typeof self<"u"&&Bt.setContext(self),this.setAnimationLoop=function(C){un=C,j.setAnimationLoop(C),C===null?Bt.stop():Bt.start()},j.addEventListener("sessionstart",xt),j.addEventListener("sessionend",Zi),this.render=function(C,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),j.enabled===!0&&j.isPresenting===!0&&(j.cameraAutoUpdate===!0&&j.updateCamera(B),B=j.getCamera()),C.isScene===!0&&C.onBeforeRender(x,C,B,P),d=Je.get(C,g.length),d.init(B),g.push(d),Pe.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),K.setFromProjectionMatrix(Pe),Ae=this.localClippingEnabled,ie=he.init(this.clippingPlanes,Ae),m=xe.get(C,y.length),m.init(),y.push(m),j.enabled===!0&&j.isPresenting===!0){let me=x.xr.getDepthSensingMesh();me!==null&&gn(me,B,-1/0,x.sortObjects)}gn(C,B,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(ee,se),re=j.enabled===!1||j.isPresenting===!1||j.hasDepthSensing()===!1,re&&qe.addToRenderList(m,C),this.info.render.frame++,ie===!0&&he.beginShadows();let G=d.state.shadowsArray;Re.render(G,C,B),ie===!0&&he.endShadows(),this.info.autoReset===!0&&this.info.reset();let q=m.opaque,N=m.transmissive;if(d.setupLights(),B.isArrayCamera){let me=B.cameras;if(N.length>0)for(let we=0,Fe=me.length;we<Fe;we++){let ke=me[we];dr(q,N,C,ke)}re&&qe.render(C);for(let we=0,Fe=me.length;we<Fe;we++){let ke=me[we];Xn(m,C,ke,ke.viewport)}}else N.length>0&&dr(q,N,C,B),re&&qe.render(C),Xn(m,C,B);P!==null&&(D.updateMultisampleRenderTarget(P),D.updateRenderTargetMipmap(P)),C.isScene===!0&&C.onAfterRender(x,C,B),X.resetDefaultState(),w=-1,S=null,g.pop(),g.length>0?(d=g[g.length-1],ie===!0&&he.setGlobalState(x.clippingPlanes,d.state.camera)):d=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function gn(C,B,G,q){if(C.visible===!1)return;if(C.layers.test(B.layers)){if(C.isGroup)G=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(B);else if(C.isLight)d.pushLight(C),C.castShadow&&d.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||K.intersectsSprite(C)){q&&Ce.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Pe);let we=J.update(C),Fe=C.material;Fe.visible&&m.push(C,we,Fe,G,Ce.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||K.intersectsObject(C))){let we=J.update(C),Fe=C.material;if(q&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Ce.copy(C.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),Ce.copy(we.boundingSphere.center)),Ce.applyMatrix4(C.matrixWorld).applyMatrix4(Pe)),Array.isArray(Fe)){let ke=we.groups;for(let Ke=0,Ze=ke.length;Ke<Ze;Ke++){let Ne=ke[Ke],dt=Fe[Ne.materialIndex];dt&&dt.visible&&m.push(C,we,dt,G,Ce.z,Ne)}}else Fe.visible&&m.push(C,we,Fe,G,Ce.z,null)}}let me=C.children;for(let we=0,Fe=me.length;we<Fe;we++)gn(me[we],B,G,q)}function Xn(C,B,G,q){let N=C.opaque,me=C.transmissive,we=C.transparent;d.setupLightsView(G),ie===!0&&he.setGlobalState(x.clippingPlanes,G),q&&ge.viewport(I.copy(q)),N.length>0&&Tt(N,B,G),me.length>0&&Tt(me,B,G),we.length>0&&Tt(we,B,G),ge.buffers.depth.setTest(!0),ge.buffers.depth.setMask(!0),ge.buffers.color.setMask(!0),ge.setPolygonOffset(!1)}function dr(C,B,G,q){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[q.id]===void 0&&(d.state.transmissionRenderTarget[q.id]=new At(1,1,{generateMipmaps:!0,type:ue.has("EXT_color_buffer_half_float")||ue.has("EXT_color_buffer_float")?nn:Wt,minFilter:Kn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ot.workingColorSpace}));let me=d.state.transmissionRenderTarget[q.id],we=q.viewport||I;me.setSize(we.z,we.w);let Fe=x.getRenderTarget();x.setRenderTarget(me),x.getClearColor(k),Y=x.getClearAlpha(),Y<1&&x.setClearColor(16777215,.5),x.clear(),re&&qe.render(G);let ke=x.toneMapping;x.toneMapping=Li;let Ke=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),d.setupLightsView(q),ie===!0&&he.setGlobalState(x.clippingPlanes,q),Tt(C,G,q),D.updateMultisampleRenderTarget(me),D.updateRenderTargetMipmap(me),ue.has("WEBGL_multisampled_render_to_texture")===!1){let Ze=!1;for(let Ne=0,dt=B.length;Ne<dt;Ne++){let Qe=B[Ne],vt=Qe.object,gt=Qe.geometry,pt=Qe.material,ze=Qe.group;if(pt.side===bt&&vt.layers.test(q.layers)){let Dn=pt.side;pt.side=ln,pt.needsUpdate=!0,fr(vt,G,q,gt,pt,ze),pt.side=Dn,pt.needsUpdate=!0,Ze=!0}}Ze===!0&&(D.updateMultisampleRenderTarget(me),D.updateRenderTargetMipmap(me))}x.setRenderTarget(Fe),x.setClearColor(k,Y),Ke!==void 0&&(q.viewport=Ke),x.toneMapping=ke}function Tt(C,B,G){let q=B.isScene===!0?B.overrideMaterial:null;for(let N=0,me=C.length;N<me;N++){let we=C[N],Fe=we.object,ke=we.geometry,Ke=q===null?we.material:q,Ze=we.group;Fe.layers.test(G.layers)&&fr(Fe,B,G,ke,Ke,Ze)}}function fr(C,B,G,q,N,me){C.onBeforeRender(x,B,G,q,N,me),C.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),N.onBeforeRender(x,B,G,q,C,me),N.transparent===!0&&N.side===bt&&N.forceSinglePass===!1?(N.side=ln,N.needsUpdate=!0,x.renderBufferDirect(G,B,q,N,C,me),N.side=On,N.needsUpdate=!0,x.renderBufferDirect(G,B,q,N,C,me),N.side=bt):x.renderBufferDirect(G,B,q,N,C,me),C.onAfterRender(x,B,G,q,N,me)}function jn(C,B,G){B.isScene!==!0&&(B=tt);let q=_e.get(C),N=d.state.lights,me=d.state.shadowsArray,we=N.state.version,Fe=Ie.getParameters(C,N.state,me,B,G),ke=Ie.getProgramCacheKey(Fe),Ke=q.programs;q.environment=C.isMeshStandardMaterial?B.environment:null,q.fog=B.fog,q.envMap=(C.isMeshStandardMaterial?H:T).get(C.envMap||q.environment),q.envMapRotation=q.environment!==null&&C.envMap===null?B.environmentRotation:C.envMapRotation,Ke===void 0&&(C.addEventListener("dispose",nt),Ke=new Map,q.programs=Ke);let Ze=Ke.get(ke);if(Ze!==void 0){if(q.currentProgram===Ze&&q.lightsStateVersion===we)return In(C,Fe),Ze}else Fe.uniforms=Ie.getUniforms(C),C.onBeforeCompile(Fe,x),Ze=Ie.acquireProgram(Fe,ke),Ke.set(ke,Ze),q.uniforms=Fe.uniforms;let Ne=q.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ne.clippingPlanes=he.uniform),In(C,Fe),q.needsLights=pl(C),q.lightsStateVersion=we,q.needsLights&&(Ne.ambientLightColor.value=N.state.ambient,Ne.lightProbe.value=N.state.probe,Ne.directionalLights.value=N.state.directional,Ne.directionalLightShadows.value=N.state.directionalShadow,Ne.spotLights.value=N.state.spot,Ne.spotLightShadows.value=N.state.spotShadow,Ne.rectAreaLights.value=N.state.rectArea,Ne.ltc_1.value=N.state.rectAreaLTC1,Ne.ltc_2.value=N.state.rectAreaLTC2,Ne.pointLights.value=N.state.point,Ne.pointLightShadows.value=N.state.pointShadow,Ne.hemisphereLights.value=N.state.hemi,Ne.directionalShadowMap.value=N.state.directionalShadowMap,Ne.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Ne.spotShadowMap.value=N.state.spotShadowMap,Ne.spotLightMatrix.value=N.state.spotLightMatrix,Ne.spotLightMap.value=N.state.spotLightMap,Ne.pointShadowMap.value=N.state.pointShadowMap,Ne.pointShadowMatrix.value=N.state.pointShadowMatrix),q.currentProgram=Ze,q.uniformsList=null,Ze}function vn(C){if(C.uniformsList===null){let B=C.currentProgram.getUniforms();C.uniformsList=Fr.seqWithValue(B.seq,C.uniforms)}return C.uniformsList}function In(C,B){let G=_e.get(C);G.outputColorSpace=B.outputColorSpace,G.batching=B.batching,G.batchingColor=B.batchingColor,G.instancing=B.instancing,G.instancingColor=B.instancingColor,G.instancingMorph=B.instancingMorph,G.skinning=B.skinning,G.morphTargets=B.morphTargets,G.morphNormals=B.morphNormals,G.morphColors=B.morphColors,G.morphTargetsCount=B.morphTargetsCount,G.numClippingPlanes=B.numClippingPlanes,G.numIntersection=B.numClipIntersection,G.vertexAlphas=B.vertexAlphas,G.vertexTangents=B.vertexTangents,G.toneMapping=B.toneMapping}function pr(C,B,G,q,N){B.isScene!==!0&&(B=tt),D.resetTextureUnits();let me=B.fog,we=q.isMeshStandardMaterial?B.environment:null,Fe=P===null?x.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Jt,ke=(q.isMeshStandardMaterial?H:T).get(q.envMap||we),Ke=q.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Ze=!!G.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ne=!!G.morphAttributes.position,dt=!!G.morphAttributes.normal,Qe=!!G.morphAttributes.color,vt=Li;q.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(vt=x.toneMapping);let gt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,pt=gt!==void 0?gt.length:0,ze=_e.get(q),Dn=d.state.lights;if(ie===!0&&(Ae===!0||C!==S)){let Ue=C===S&&q.id===w;he.setState(q,C,Ue)}let ft=!1;q.version===ze.__version?(ze.needsLights&&ze.lightsStateVersion!==Dn.state.version||ze.outputColorSpace!==Fe||N.isBatchedMesh&&ze.batching===!1||!N.isBatchedMesh&&ze.batching===!0||N.isBatchedMesh&&ze.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&ze.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&ze.instancing===!1||!N.isInstancedMesh&&ze.instancing===!0||N.isSkinnedMesh&&ze.skinning===!1||!N.isSkinnedMesh&&ze.skinning===!0||N.isInstancedMesh&&ze.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&ze.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&ze.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&ze.instancingMorph===!1&&N.morphTexture!==null||ze.envMap!==ke||q.fog===!0&&ze.fog!==me||ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==he.numPlanes||ze.numIntersection!==he.numIntersection)||ze.vertexAlphas!==Ke||ze.vertexTangents!==Ze||ze.morphTargets!==Ne||ze.morphNormals!==dt||ze.morphColors!==Qe||ze.toneMapping!==vt||ze.morphTargetsCount!==pt)&&(ft=!0):(ft=!0,ze.__version=q.version);let bn=ze.currentProgram;ft===!0&&(bn=jn(q,B,N));let Ge=!1,R=!1,ne=!1,oe=bn.getUniforms(),le=ze.uniforms;if(ge.useProgram(bn.program)&&(Ge=!0,R=!0,ne=!0),q.id!==w&&(w=q.id,R=!0),Ge||S!==C){ge.buffers.depth.getReversed()?(de.copy(C.projectionMatrix),ug(de),hg(de),oe.setValue(L,"projectionMatrix",de)):oe.setValue(L,"projectionMatrix",C.projectionMatrix),oe.setValue(L,"viewMatrix",C.matrixWorldInverse);let Te=oe.map.cameraPosition;Te!==void 0&&Te.setValue(L,Be.setFromMatrixPosition(C.matrixWorld)),Se.logarithmicDepthBuffer&&oe.setValue(L,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&oe.setValue(L,"isOrthographic",C.isOrthographicCamera===!0),S!==C&&(S=C,R=!0,ne=!0)}if(N.isSkinnedMesh){oe.setOptional(L,N,"bindMatrix"),oe.setOptional(L,N,"bindMatrixInverse");let Ue=N.skeleton;Ue&&(Ue.boneTexture===null&&Ue.computeBoneTexture(),oe.setValue(L,"boneTexture",Ue.boneTexture,D))}N.isBatchedMesh&&(oe.setOptional(L,N,"batchingTexture"),oe.setValue(L,"batchingTexture",N._matricesTexture,D),oe.setOptional(L,N,"batchingIdTexture"),oe.setValue(L,"batchingIdTexture",N._indirectTexture,D),oe.setOptional(L,N,"batchingColorTexture"),N._colorsTexture!==null&&oe.setValue(L,"batchingColorTexture",N._colorsTexture,D));let Le=G.morphAttributes;if((Le.position!==void 0||Le.normal!==void 0||Le.color!==void 0)&&Ye.update(N,G,bn),(R||ze.receiveShadow!==N.receiveShadow)&&(ze.receiveShadow=N.receiveShadow,oe.setValue(L,"receiveShadow",N.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(le.envMap.value=ke,le.flipEnvMap.value=ke.isCubeTexture&&ke.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&B.environment!==null&&(le.envMapIntensity.value=B.environmentIntensity),R&&(oe.setValue(L,"toneMappingExposure",x.toneMappingExposure),ze.needsLights&&ya(le,ne),me&&q.fog===!0&&ve.refreshFogUniforms(le,me),ve.refreshMaterialUniforms(le,q,V,Z,d.state.transmissionRenderTarget[C.id]),Fr.upload(L,vn(ze),le,D)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Fr.upload(L,vn(ze),le,D),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&oe.setValue(L,"center",N.center),oe.setValue(L,"modelViewMatrix",N.modelViewMatrix),oe.setValue(L,"normalMatrix",N.normalMatrix),oe.setValue(L,"modelMatrix",N.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){let Ue=q.uniformsGroups;for(let Te=0,Et=Ue.length;Te<Et;Te++){let Qt=Ue[Te];F.update(Qt,bn),F.bind(Qt,bn)}}return bn}function ya(C,B){C.ambientLightColor.needsUpdate=B,C.lightProbe.needsUpdate=B,C.directionalLights.needsUpdate=B,C.directionalLightShadows.needsUpdate=B,C.pointLights.needsUpdate=B,C.pointLightShadows.needsUpdate=B,C.spotLights.needsUpdate=B,C.spotLightShadows.needsUpdate=B,C.rectAreaLights.needsUpdate=B,C.hemisphereLights.needsUpdate=B}function pl(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return _},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(C,B,G){_e.get(C.texture).__webglTexture=B,_e.get(C.depthTexture).__webglTexture=G;let q=_e.get(C);q.__hasExternalTextures=!0,q.__autoAllocateDepthBuffer=G===void 0,q.__autoAllocateDepthBuffer||ue.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,B){let G=_e.get(C);G.__webglFramebuffer=B,G.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(C,B=0,G=0){P=C,_=B,E=G;let q=!0,N=null,me=!1,we=!1;if(C){let ke=_e.get(C);if(ke.__useDefaultFramebuffer!==void 0)ge.bindFramebuffer(L.FRAMEBUFFER,null),q=!1;else if(ke.__webglFramebuffer===void 0)D.setupRenderTarget(C);else if(ke.__hasExternalTextures)D.rebindTextures(C,_e.get(C.texture).__webglTexture,_e.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Ne=C.depthTexture;if(ke.__boundDepthTexture!==Ne){if(Ne!==null&&_e.has(Ne)&&(C.width!==Ne.image.width||C.height!==Ne.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(C)}}let Ke=C.texture;(Ke.isData3DTexture||Ke.isDataArrayTexture||Ke.isCompressedArrayTexture)&&(we=!0);let Ze=_e.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Ze[B])?N=Ze[B][G]:N=Ze[B],me=!0):C.samples>0&&D.useMultisampledRTT(C)===!1?N=_e.get(C).__webglMultisampledFramebuffer:Array.isArray(Ze)?N=Ze[G]:N=Ze,I.copy(C.viewport),O.copy(C.scissor),U=C.scissorTest}else I.copy(ce).multiplyScalar(V).floor(),O.copy(Ee).multiplyScalar(V).floor(),U=it;if(ge.bindFramebuffer(L.FRAMEBUFFER,N)&&q&&ge.drawBuffers(C,N),ge.viewport(I),ge.scissor(O),ge.setScissorTest(U),me){let ke=_e.get(C.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+B,ke.__webglTexture,G)}else if(we){let ke=_e.get(C.texture),Ke=B||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,ke.__webglTexture,G||0,Ke)}w=-1},this.readRenderTargetPixels=function(C,B,G,q,N,me,we){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Fe=_e.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&we!==void 0&&(Fe=Fe[we]),Fe){ge.bindFramebuffer(L.FRAMEBUFFER,Fe);try{let ke=C.texture,Ke=ke.format,Ze=ke.type;if(!Se.textureFormatReadable(Ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Se.textureTypeReadable(Ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=C.width-q&&G>=0&&G<=C.height-N&&L.readPixels(B,G,q,N,$e.convert(Ke),$e.convert(Ze),me)}finally{let ke=P!==null?_e.get(P).__webglFramebuffer:null;ge.bindFramebuffer(L.FRAMEBUFFER,ke)}}},this.readRenderTargetPixelsAsync=async function(C,B,G,q,N,me,we){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Fe=_e.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&we!==void 0&&(Fe=Fe[we]),Fe){let ke=C.texture,Ke=ke.format,Ze=ke.type;if(!Se.textureFormatReadable(Ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Se.textureTypeReadable(Ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(B>=0&&B<=C.width-q&&G>=0&&G<=C.height-N){ge.bindFramebuffer(L.FRAMEBUFFER,Fe);let Ne=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Ne),L.bufferData(L.PIXEL_PACK_BUFFER,me.byteLength,L.STREAM_READ),L.readPixels(B,G,q,N,$e.convert(Ke),$e.convert(Ze),0);let dt=P!==null?_e.get(P).__webglFramebuffer:null;ge.bindFramebuffer(L.FRAMEBUFFER,dt);let Qe=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await cg(L,Qe,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Ne),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,me),L.deleteBuffer(Ne),L.deleteSync(Qe),me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,B=null,G=0){C.isTexture!==!0&&(_s("WebGLRenderer: copyFramebufferToTexture function signature has changed."),B=arguments[0]||null,C=arguments[1]);let q=Math.pow(2,-G),N=Math.floor(C.image.width*q),me=Math.floor(C.image.height*q),we=B!==null?B.x:0,Fe=B!==null?B.y:0;D.setTexture2D(C,0),L.copyTexSubImage2D(L.TEXTURE_2D,G,0,0,we,Fe,N,me),ge.unbindTexture()},this.copyTextureToTexture=function(C,B,G=null,q=null,N=0){C.isTexture!==!0&&(_s("WebGLRenderer: copyTextureToTexture function signature has changed."),q=arguments[0]||null,C=arguments[1],B=arguments[2],N=arguments[3]||0,G=null);let me,we,Fe,ke,Ke,Ze,Ne,dt,Qe,vt=C.isCompressedTexture?C.mipmaps[N]:C.image;G!==null?(me=G.max.x-G.min.x,we=G.max.y-G.min.y,Fe=G.isBox3?G.max.z-G.min.z:1,ke=G.min.x,Ke=G.min.y,Ze=G.isBox3?G.min.z:0):(me=vt.width,we=vt.height,Fe=vt.depth||1,ke=0,Ke=0,Ze=0),q!==null?(Ne=q.x,dt=q.y,Qe=q.z):(Ne=0,dt=0,Qe=0);let gt=$e.convert(B.format),pt=$e.convert(B.type),ze;B.isData3DTexture?(D.setTexture3D(B,0),ze=L.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(D.setTexture2DArray(B,0),ze=L.TEXTURE_2D_ARRAY):(D.setTexture2D(B,0),ze=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,B.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,B.unpackAlignment);let Dn=L.getParameter(L.UNPACK_ROW_LENGTH),ft=L.getParameter(L.UNPACK_IMAGE_HEIGHT),bn=L.getParameter(L.UNPACK_SKIP_PIXELS),Ge=L.getParameter(L.UNPACK_SKIP_ROWS),R=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,vt.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,vt.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,ke),L.pixelStorei(L.UNPACK_SKIP_ROWS,Ke),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Ze);let ne=C.isDataArrayTexture||C.isData3DTexture,oe=B.isDataArrayTexture||B.isData3DTexture;if(C.isRenderTargetTexture||C.isDepthTexture){let le=_e.get(C),Le=_e.get(B),Ue=_e.get(le.__renderTarget),Te=_e.get(Le.__renderTarget);ge.bindFramebuffer(L.READ_FRAMEBUFFER,Ue.__webglFramebuffer),ge.bindFramebuffer(L.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let Et=0;Et<Fe;Et++)ne&&L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,_e.get(C).__webglTexture,N,Ze+Et),C.isDepthTexture?(oe&&L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,_e.get(B).__webglTexture,N,Qe+Et),L.blitFramebuffer(ke,Ke,me,we,Ne,dt,me,we,L.DEPTH_BUFFER_BIT,L.NEAREST)):oe?L.copyTexSubImage3D(ze,N,Ne,dt,Qe+Et,ke,Ke,me,we):L.copyTexSubImage2D(ze,N,Ne,dt,Qe+Et,ke,Ke,me,we);ge.bindFramebuffer(L.READ_FRAMEBUFFER,null),ge.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else oe?C.isDataTexture||C.isData3DTexture?L.texSubImage3D(ze,N,Ne,dt,Qe,me,we,Fe,gt,pt,vt.data):B.isCompressedArrayTexture?L.compressedTexSubImage3D(ze,N,Ne,dt,Qe,me,we,Fe,gt,vt.data):L.texSubImage3D(ze,N,Ne,dt,Qe,me,we,Fe,gt,pt,vt):C.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,N,Ne,dt,me,we,gt,pt,vt.data):C.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,N,Ne,dt,vt.width,vt.height,gt,vt.data):L.texSubImage2D(L.TEXTURE_2D,N,Ne,dt,me,we,gt,pt,vt);L.pixelStorei(L.UNPACK_ROW_LENGTH,Dn),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ft),L.pixelStorei(L.UNPACK_SKIP_PIXELS,bn),L.pixelStorei(L.UNPACK_SKIP_ROWS,Ge),L.pixelStorei(L.UNPACK_SKIP_IMAGES,R),N===0&&B.generateMipmaps&&L.generateMipmap(ze),ge.unbindTexture()},this.copyTextureToTexture3D=function(C,B,G=null,q=null,N=0){return C.isTexture!==!0&&(_s("WebGLRenderer: copyTextureToTexture3D function signature has changed."),G=arguments[0]||null,q=arguments[1]||null,C=arguments[2],B=arguments[3],N=arguments[4]||0),_s('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,B,G,q,N)},this.initRenderTarget=function(C){_e.get(C).__webglFramebuffer===void 0&&D.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?D.setTextureCube(C,0):C.isData3DTexture?D.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?D.setTexture2DArray(C,0):D.setTexture2D(C,0),ge.unbindTexture()},this.resetState=function(){_=0,E=0,P=null,ge.reset(),X.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=ot._getUnpackColorSpace()}};var Bi=class extends St{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new tn,this.environmentIntensity=1,this.environmentRotation=new tn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Fs=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Lc,this.updateRanges=[],this.version=0,this.uuid=Un()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Un()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Un()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},hn=new A,Ns=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.applyMatrix4(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.applyNormalMatrix(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.transformDirection(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Vn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=_t(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Vn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Vn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Vn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Vn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array),r=_t(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array),r=_t(r,this.array),s=_t(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new Rt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Jd=new A,Qd=new Xe,ef=new Xe,ry=new A,tf=new je,Va=new A,Wl=new fn,nf=new je,ql=new pi,fo=class extends lt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=td,this.bindMatrix=new je,this.bindMatrixInverse=new je,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Dt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Va),this.boundingBox.expandByPoint(Va)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new fn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Va),this.boundingSphere.expandByPoint(Va)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Wl.copy(this.boundingSphere),Wl.applyMatrix4(r),e.ray.intersectsSphere(Wl)!==!1&&(nf.copy(r).invert(),ql.copy(e.ray).applyMatrix4(nf),!(this.boundingBox!==null&&ql.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,ql)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Xe,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===td?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Um?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;Qd.fromBufferAttribute(r.attributes.skinIndex,e),ef.fromBufferAttribute(r.attributes.skinWeight,e),Jd.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let a=ef.getComponent(s);if(a!==0){let o=Qd.getComponent(s);tf.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(ry.copy(Jd).applyMatrix4(tf),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},Bs=class extends St{constructor(){super(),this.isBone=!0,this.type="Bone"}},_n=class extends Zt{constructor(e=null,t=1,n=1,r,s,a,o,l,c=It,u=It,h,f){super(null,a,o,l,c,u,r,s,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},rf=new je,sy=new je,po=class i{constructor(e=[],t=[]){this.uuid=Un(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,r=this.bones.length;n<r;n++)this.boneInverses.push(new je)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new je;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let s=0,a=e.length;s<a;s++){let o=e[s]?e[s].matrixWorld:sy;rf.multiplyMatrices(o,t[s]),rf.toArray(n,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new _n(t,e,e,on,En);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let s=e.bones[n],a=t[s];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),a=new Bs),this.bones.push(a),this.boneInverses.push(new je().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,s=t.length;r<s;r++){let a=t[r];e.bones.push(a.uuid);let o=n[r];e.boneInverses.push(o.toArray())}return e}},Gn=class extends Rt{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Rr=new je,sf=new je,Ga=[],af=new Dt,ay=new je,vs=new lt,bs=new fn,Fn=class extends lt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Gn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,ay)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Dt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Rr),af.copy(e.boundingBox).applyMatrix4(Rr),this.boundingBox.union(af)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new fn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Rr),bs.copy(e.boundingSphere).applyMatrix4(Rr),this.boundingSphere.union(bs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,a=e*s+1;for(let o=0;o<n.length;o++)n[o]=r[a+o]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(vs.geometry=this.geometry,vs.material=this.material,vs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),bs.copy(this.boundingSphere),bs.applyMatrix4(n),e.ray.intersectsSphere(bs)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Rr),sf.multiplyMatrices(n,Rr),vs.matrixWorld=sf,vs.raycast(e,Ga);for(let a=0,o=Ga.length;a<o;a++){let l=Ga[a];l.instanceId=s,l.object=this,t.push(l)}Ga.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Gn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new _n(new Float32Array(r*this.count),r,this.count,$s,En));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=r*e;s[l]=o,s.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Wn=class extends yn{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new ae(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},mo=new A,go=new A,of=new je,xs=new pi,Wa=new fn,Xl=new A,lf=new A,jr=class extends St{constructor(e=new mt,t=new Wn){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)mo.fromBufferAttribute(t,r-1),go.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=mo.distanceTo(go);e.setAttribute("lineDistance",new st(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Wa.copy(n.boundingSphere),Wa.applyMatrix4(r),Wa.radius+=s,e.ray.intersectsSphere(Wa)===!1)return;of.copy(r).invert(),xs.copy(e.ray).applyMatrix4(of);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let p=Math.max(0,a.start),v=Math.min(u.count,a.start+a.count);for(let b=p,m=v-1;b<m;b+=c){let d=u.getX(b),y=u.getX(b+1),g=qa(this,e,xs,l,d,y);g&&t.push(g)}if(this.isLineLoop){let b=u.getX(v-1),m=u.getX(p),d=qa(this,e,xs,l,b,m);d&&t.push(d)}}else{let p=Math.max(0,a.start),v=Math.min(f.count,a.start+a.count);for(let b=p,m=v-1;b<m;b+=c){let d=qa(this,e,xs,l,b,b+1);d&&t.push(d)}if(this.isLineLoop){let b=qa(this,e,xs,l,v-1,p);b&&t.push(b)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function qa(i,e,t,n,r,s){let a=i.geometry.attributes.position;if(mo.fromBufferAttribute(a,r),go.fromBufferAttribute(a,s),t.distanceSqToSegment(mo,go,Xl,lf)>n)return;Xl.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Xl);if(!(l<e.near||l>e.far))return{distance:l,point:lf.clone().applyMatrix4(i.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:i}}var cf=new A,uf=new A,Jn=class extends jr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)cf.fromBufferAttribute(t,r),uf.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+cf.distanceTo(uf);e.setAttribute("lineDistance",new st(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},vo=class extends jr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},ks=class extends yn{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new ae(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},hf=new je,Zc=new pi,Xa=new fn,ja=new A,ki=class extends St{constructor(e=new mt,t=new ks){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Xa.copy(n.boundingSphere),Xa.applyMatrix4(r),Xa.radius+=s,e.ray.intersectsSphere(Xa)===!1)return;hf.copy(r).invert(),Zc.copy(e.ray).applyMatrix4(hf);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,h=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let v=f,b=p;v<b;v++){let m=c.getX(v);ja.fromBufferAttribute(h,m),df(ja,m,l,r,e,t,this)}}else{let f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let v=f,b=p;v<b;v++)ja.fromBufferAttribute(h,v),df(ja,v,l,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function df(i,e,t,n,r,s,a){let o=Zc.distanceSqToPoint(i);if(o<t){let l=new A;Zc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Yr=class extends Zt{constructor(e,t,n,r,s,a,o,l,c){super(e,t,n,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Sn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),r=0,s=n.length,a;t?a=t:a=e*n[s-1];let o=0,l=s-1,c;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===a)return r/(s-1);let u=n[r],f=n[r+1]-u,p=(a-u)/f;return(r+p)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),l=t||(a.isVector2?new W:new A);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new A,r=[],s=[],a=[],o=new A,l=new je;for(let p=0;p<=e;p++){let v=p/e;r[p]=this.getTangentAt(v,new A)}s[0]=new A,a[0]=new A;let c=Number.MAX_VALUE,u=Math.abs(r[0].x),h=Math.abs(r[0].y),f=Math.abs(r[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(r[p-1],r[p]),o.length()>Number.EPSILON){o.normalize();let v=Math.acos(Kt(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(o,v))}a[p].crossVectors(r[p],s[p])}if(t===!0){let p=Math.acos(Kt(s[0].dot(s[e]),-1,1));p/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(p=-p);for(let v=1;v<=e;v++)s[v].applyMatrix4(l.makeRotationAxis(r[v],p*v)),a[v].crossVectors(r[v],s[v])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},zs=class extends Sn{constructor(e=0,t=0,n=1,r=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new W){let n=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);let o=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*u-p*h+this.aX,c=f*h+p*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},$c=class extends zs{constructor(e,t,n,r,s,a){super(e,t,n,n,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Pu(){let i=0,e=0,t=0,n=0;function r(s,a,o,l){i=s,e=o,t=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,u,h){let f=(a-s)/c-(o-s)/(c+u)+(o-a)/u,p=(o-a)/u-(l-a)/(u+h)+(l-o)/h;f*=u,p*=u,r(a,o,f,p)},calc:function(s){let a=s*s,o=a*s;return i+e*s+t*a+n*o}}}var Ya=new A,jl=new Pu,Yl=new Pu,Kl=new Pu,zi=class extends Sn{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new A){let n=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,u;this.closed||o>0?c=r[(o-1)%s]:(Ya.subVectors(r[0],r[1]).add(r[0]),c=Ya);let h=r[o%s],f=r[(o+1)%s];if(this.closed||o+2<s?u=r[(o+2)%s]:(Ya.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=Ya),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,v=Math.pow(c.distanceToSquared(h),p),b=Math.pow(h.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(u),p);b<1e-4&&(b=1),v<1e-4&&(v=b),m<1e-4&&(m=b),jl.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,v,b,m),Yl.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,v,b,m),Kl.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,v,b,m)}else this.curveType==="catmullrom"&&(jl.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),Yl.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),Kl.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return n.set(jl.calc(l),Yl.calc(l),Kl.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new A().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function ff(i,e,t,n,r){let s=(n-e)*.5,a=(r-t)*.5,o=i*i,l=i*o;return(2*t-2*n+s+a)*l+(-3*t+3*n-2*s-a)*o+s*i+t}function oy(i,e){let t=1-i;return t*t*e}function ly(i,e){return 2*(1-i)*i*e}function cy(i,e){return i*i*e}function Es(i,e,t,n){return oy(i,e)+ly(i,t)+cy(i,n)}function uy(i,e){let t=1-i;return t*t*t*e}function hy(i,e){let t=1-i;return 3*t*t*i*e}function dy(i,e){return 3*(1-i)*i*i*e}function fy(i,e){return i*i*i*e}function As(i,e,t,n,r){return uy(i,e)+hy(i,t)+dy(i,n)+fy(i,r)}var bo=class extends Sn{constructor(e=new W,t=new W,n=new W,r=new W){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new W){let n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(As(e,r.x,s.x,a.x,o.x),As(e,r.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Jc=class extends Sn{constructor(e=new A,t=new A,n=new A,r=new A){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new A){let n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(As(e,r.x,s.x,a.x,o.x),As(e,r.y,s.y,a.y,o.y),As(e,r.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},xo=class extends Sn{constructor(e=new W,t=new W){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new W){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new W){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Qc=class extends Sn{constructor(e=new A,t=new A){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new A){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new A){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},yo=class extends Sn{constructor(e=new W,t=new W,n=new W){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new W){let n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(Es(e,r.x,s.x,a.x),Es(e,r.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_o=class extends Sn{constructor(e=new A,t=new A,n=new A){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new A){let n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(Es(e,r.x,s.x,a.x),Es(e,r.y,s.y,a.y),Es(e,r.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},So=class extends Sn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new W){let n=t,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],c=r[a],u=r[a>r.length-2?r.length-1:a+1],h=r[a>r.length-3?r.length-1:a+2];return n.set(ff(o,l.x,c.x,u.x,h.x),ff(o,l.y,c.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new W().fromArray(r))}return this}},Mo=Object.freeze({__proto__:null,ArcCurve:$c,CatmullRomCurve3:zi,CubicBezierCurve:bo,CubicBezierCurve3:Jc,EllipseCurve:zs,LineCurve:xo,LineCurve3:Qc,QuadraticBezierCurve:yo,QuadraticBezierCurve3:_o,SplineCurve:So}),eu=class extends Sn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Mo[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let a=r[s]-n,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,s=this.curves;r<s.length;r++){let a=s[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new Mo[r.type]().fromJSON(r))}return this}},Kr=class extends eu{constructor(e){super(),this.type="Path",this.currentPoint=new W,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new xo(this.currentPoint.clone(),new W(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let s=new yo(this.currentPoint.clone(),new W(e,t),new W(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,a){let o=new bo(this.currentPoint.clone(),new W(e,t),new W(n,r),new W(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new So(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,r,s,a),this}absarc(e,t,n,r,s,a){return this.absellipse(e,t,n,n,r,s,a),this}ellipse(e,t,n,r,s,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,r,s,a,o,l),this}absellipse(e,t,n,r,s,a,o,l){let c=new zs(e,t,n,r,s,a,o,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var Zr=class i extends mt{constructor(e=1,t=1,n=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let u=[],h=[],f=[],p=[],v=0,b=[],m=n/2,d=0;y(),a===!1&&(e>0&&g(!0),t>0&&g(!1)),this.setIndex(u),this.setAttribute("position",new st(h,3)),this.setAttribute("normal",new st(f,3)),this.setAttribute("uv",new st(p,2));function y(){let x=new A,M=new A,_=0,E=(t-e)/n;for(let P=0;P<=s;P++){let w=[],S=P/s,I=S*(t-e)+e;for(let O=0;O<=r;O++){let U=O/r,k=U*l+o,Y=Math.sin(k),z=Math.cos(k);M.x=I*Y,M.y=-S*n+m,M.z=I*z,h.push(M.x,M.y,M.z),x.set(Y,E,z).normalize(),f.push(x.x,x.y,x.z),p.push(U,1-S),w.push(v++)}b.push(w)}for(let P=0;P<r;P++)for(let w=0;w<s;w++){let S=b[w][P],I=b[w+1][P],O=b[w+1][P+1],U=b[w][P+1];(e>0||w!==0)&&(u.push(S,I,U),_+=3),(t>0||w!==s-1)&&(u.push(I,O,U),_+=3)}c.addGroup(d,_,0),d+=_}function g(x){let M=v,_=new W,E=new A,P=0,w=x===!0?e:t,S=x===!0?1:-1;for(let O=1;O<=r;O++)h.push(0,m*S,0),f.push(0,S,0),p.push(.5,.5),v++;let I=v;for(let O=0;O<=r;O++){let k=O/r*l+o,Y=Math.cos(k),z=Math.sin(k);E.x=w*z,E.y=m*S,E.z=w*Y,h.push(E.x,E.y,E.z),f.push(0,S,0),_.x=Y*.5+.5,_.y=z*.5*S+.5,p.push(_.x,_.y),v++}for(let O=0;O<r;O++){let U=M+O,k=I+O;x===!0?u.push(k,k+1,U):u.push(k+1,k,U),P+=3}c.addGroup(d,P,x===!0?1:2),d+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Ka=new A,Za=new A,Zl=new A,$a=new Ii,$r=class extends mt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),s=Math.cos(Ur*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],u=["a","b","c"],h=new Array(3),f={},p=[];for(let v=0;v<l;v+=3){a?(c[0]=a.getX(v),c[1]=a.getX(v+1),c[2]=a.getX(v+2)):(c[0]=v,c[1]=v+1,c[2]=v+2);let{a:b,b:m,c:d}=$a;if(b.fromBufferAttribute(o,c[0]),m.fromBufferAttribute(o,c[1]),d.fromBufferAttribute(o,c[2]),$a.getNormal(Zl),h[0]=`${Math.round(b.x*r)},${Math.round(b.y*r)},${Math.round(b.z*r)}`,h[1]=`${Math.round(m.x*r)},${Math.round(m.y*r)},${Math.round(m.z*r)}`,h[2]=`${Math.round(d.x*r)},${Math.round(d.y*r)},${Math.round(d.z*r)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let y=0;y<3;y++){let g=(y+1)%3,x=h[y],M=h[g],_=$a[u[y]],E=$a[u[g]],P=`${x}_${M}`,w=`${M}_${x}`;w in f&&f[w]?(Zl.dot(f[w].normal)<=s&&(p.push(_.x,_.y,_.z),p.push(E.x,E.y,E.z)),f[w]=null):P in f||(f[P]={index0:c[y],index1:c[g],normal:Zl.clone()})}}for(let v in f)if(f[v]){let{index0:b,index1:m}=f[v];Ka.fromBufferAttribute(o,b),Za.fromBufferAttribute(o,m),p.push(Ka.x,Ka.y,Ka.z),p.push(Za.x,Za.y,Za.z)}this.setAttribute("position",new st(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Hs=class extends Kr{constructor(e){super(e),this.uuid=Un(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new Kr().fromJSON(r))}return this}},py={triangulate:function(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,s=jf(i,0,r,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c,u,h,f,p;if(n&&(s=xy(i,e,s,t)),i.length>80*t){o=c=i[0],l=u=i[1];for(let v=t;v<r;v+=t)h=i[v],f=i[v+1],h<o&&(o=h),f<l&&(l=f),h>c&&(c=h),f>u&&(u=f);p=Math.max(c-o,u-l),p=p!==0?32767/p:0}return Vs(s,a,t,o,l,p,0),a}};function jf(i,e,t,n,r){let s,a;if(r===Py(i,e,t,n)>0)for(s=e;s<t;s+=n)a=pf(s,i[s],i[s+1],a);else for(s=t-n;s>=e;s-=n)a=pf(s,i[s],i[s+1],a);return a&&zo(a,a.next)&&(Ws(a),a=a.next),a}function ar(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(zo(t,t.next)||Ut(t.prev,t,t.next)===0)){if(Ws(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Vs(i,e,t,n,r,s,a){if(!i)return;!a&&s&&wy(i,n,r,s);let o=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,s?gy(i,n,r,s):my(i)){e.push(l.i/t|0),e.push(i.i/t|0),e.push(c.i/t|0),Ws(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=vy(ar(i),e,t),Vs(i,e,t,n,r,s,2)):a===2&&by(i,e,t,n,r,s):Vs(ar(i),e,t,n,r,s,1);break}}}function my(i){let e=i.prev,t=i,n=i.next;if(Ut(e,t,n)>=0)return!1;let r=e.x,s=t.x,a=n.x,o=e.y,l=t.y,c=n.y,u=r<s?r<a?r:a:s<a?s:a,h=o<l?o<c?o:c:l<c?l:c,f=r>s?r>a?r:a:s>a?s:a,p=o>l?o>c?o:c:l>c?l:c,v=n.next;for(;v!==e;){if(v.x>=u&&v.x<=f&&v.y>=h&&v.y<=p&&Dr(r,o,s,l,a,c,v.x,v.y)&&Ut(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function gy(i,e,t,n){let r=i.prev,s=i,a=i.next;if(Ut(r,s,a)>=0)return!1;let o=r.x,l=s.x,c=a.x,u=r.y,h=s.y,f=a.y,p=o<l?o<c?o:c:l<c?l:c,v=u<h?u<f?u:f:h<f?h:f,b=o>l?o>c?o:c:l>c?l:c,m=u>h?u>f?u:f:h>f?h:f,d=tu(p,v,e,t,n),y=tu(b,m,e,t,n),g=i.prevZ,x=i.nextZ;for(;g&&g.z>=d&&x&&x.z<=y;){if(g.x>=p&&g.x<=b&&g.y>=v&&g.y<=m&&g!==r&&g!==a&&Dr(o,u,l,h,c,f,g.x,g.y)&&Ut(g.prev,g,g.next)>=0||(g=g.prevZ,x.x>=p&&x.x<=b&&x.y>=v&&x.y<=m&&x!==r&&x!==a&&Dr(o,u,l,h,c,f,x.x,x.y)&&Ut(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;g&&g.z>=d;){if(g.x>=p&&g.x<=b&&g.y>=v&&g.y<=m&&g!==r&&g!==a&&Dr(o,u,l,h,c,f,g.x,g.y)&&Ut(g.prev,g,g.next)>=0)return!1;g=g.prevZ}for(;x&&x.z<=y;){if(x.x>=p&&x.x<=b&&x.y>=v&&x.y<=m&&x!==r&&x!==a&&Dr(o,u,l,h,c,f,x.x,x.y)&&Ut(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function vy(i,e,t){let n=i;do{let r=n.prev,s=n.next.next;!zo(r,s)&&Yf(r,n,n.next,s)&&Gs(r,s)&&Gs(s,r)&&(e.push(r.i/t|0),e.push(n.i/t|0),e.push(s.i/t|0),Ws(n),Ws(n.next),n=i=s),n=n.next}while(n!==i);return ar(n)}function by(i,e,t,n,r,s){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Ay(a,o)){let l=Kf(a,o);a=ar(a,a.next),l=ar(l,l.next),Vs(a,e,t,n,r,s,0),Vs(l,e,t,n,r,s,0);return}o=o.next}a=a.next}while(a!==i)}function xy(i,e,t,n){let r=[],s,a,o,l,c;for(s=0,a=e.length;s<a;s++)o=e[s]*n,l=s<a-1?e[s+1]*n:i.length,c=jf(i,o,l,n,!1),c===c.next&&(c.steiner=!0),r.push(Ey(c));for(r.sort(yy),s=0;s<r.length;s++)t=_y(r[s],t);return t}function yy(i,e){return i.x-e.x}function _y(i,e){let t=Sy(i,e);if(!t)return e;let n=Kf(t,i);return ar(n,n.next),ar(t,t.next)}function Sy(i,e){let t=e,n=-1/0,r,s=i.x,a=i.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let f=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=s&&f>n&&(n=f,r=t.x<t.next.x?t:t.next,f===s))return r}t=t.next}while(t!==e);if(!r)return null;let o=r,l=r.x,c=r.y,u=1/0,h;t=r;do s>=t.x&&t.x>=l&&s!==t.x&&Dr(a<c?s:n,a,l,c,a<c?n:s,a,t.x,t.y)&&(h=Math.abs(a-t.y)/(s-t.x),Gs(t,i)&&(h<u||h===u&&(t.x>r.x||t.x===r.x&&My(r,t)))&&(r=t,u=h)),t=t.next;while(t!==o);return r}function My(i,e){return Ut(i.prev,i,e.prev)<0&&Ut(e.next,i,i.next)<0}function wy(i,e,t,n){let r=i;do r.z===0&&(r.z=tu(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,Ty(r)}function Ty(i){let e,t,n,r,s,a,o,l,c=1;do{for(t=i,i=null,s=null,a=0;t;){for(a++,n=t,o=0,e=0;e<c&&(o++,n=n.nextZ,!!n);e++);for(l=c;o>0||l>0&&n;)o!==0&&(l===0||!n||t.z<=n.z)?(r=t,t=t.nextZ,o--):(r=n,n=n.nextZ,l--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;t=n}s.nextZ=null,c*=2}while(a>1);return i}function tu(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Ey(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Dr(i,e,t,n,r,s,a,o){return(r-a)*(e-o)>=(i-a)*(s-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(r-a)*(n-o)}function Ay(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Cy(i,e)&&(Gs(i,e)&&Gs(e,i)&&Ry(i,e)&&(Ut(i.prev,i,e.prev)||Ut(i,e.prev,e))||zo(i,e)&&Ut(i.prev,i,i.next)>0&&Ut(e.prev,e,e.next)>0)}function Ut(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function zo(i,e){return i.x===e.x&&i.y===e.y}function Yf(i,e,t,n){let r=Qa(Ut(i,e,t)),s=Qa(Ut(i,e,n)),a=Qa(Ut(t,n,i)),o=Qa(Ut(t,n,e));return!!(r!==s&&a!==o||r===0&&Ja(i,t,e)||s===0&&Ja(i,n,e)||a===0&&Ja(t,i,n)||o===0&&Ja(t,e,n))}function Ja(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Qa(i){return i>0?1:i<0?-1:0}function Cy(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Yf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Gs(i,e){return Ut(i.prev,i,i.next)<0?Ut(i,e,i.next)>=0&&Ut(i,i.prev,e)>=0:Ut(i,e,i.prev)<0||Ut(i,i.next,e)<0}function Ry(i,e){let t=i,n=!1,r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Kf(i,e){let t=new nu(i.i,i.x,i.y),n=new nu(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function pf(i,e,t,n){let r=new nu(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function Ws(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function nu(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Py(i,e,t,n){let r=0;for(let s=e,a=t-n;s<t;s+=n)r+=(i[a]-i[s])*(i[s+1]+i[a+1]),a=s;return r}var Cs=class i{static area(e){let t=e.length,n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],s=[];mf(e),gf(n,e);let a=e.length;t.forEach(mf);for(let l=0;l<t.length;l++)r.push(a),a+=t[l].length,gf(n,t[l]);let o=py.triangulate(n,r);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function mf(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function gf(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var wo=class i extends mt{constructor(e=new Hs([new W(.5,.5),new W(-.5,.5),new W(-.5,-.5),new W(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],s=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new st(r,3)),this.setAttribute("uv",new st(s,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,v=t.bevelSize!==void 0?t.bevelSize:p-.1,b=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,d=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:Iy,g,x=!1,M,_,E,P;d&&(g=d.getSpacedPoints(u),x=!0,f=!1,M=d.computeFrenetFrames(u,!1),_=new A,E=new A,P=new A),f||(m=0,p=0,v=0,b=0);let w=o.extractPoints(c),S=w.shape,I=w.holes;if(!Cs.isClockWise(S)){S=S.reverse();for(let re=0,fe=I.length;re<fe;re++){let L=I[re];Cs.isClockWise(L)&&(I[re]=L.reverse())}}let U=Cs.triangulateShape(S,I),k=S;for(let re=0,fe=I.length;re<fe;re++){let L=I[re];S=S.concat(L)}function Y(re,fe,L){return fe||console.error("THREE.ExtrudeGeometry: vec does not exist"),re.clone().addScaledVector(fe,L)}let z=S.length,Z=U.length;function V(re,fe,L){let Oe,ue,Se,ge=re.x-fe.x,Ve=re.y-fe.y,_e=L.x-re.x,D=L.y-re.y,T=ge*ge+Ve*Ve,H=ge*D-Ve*_e;if(Math.abs(H)>Number.EPSILON){let $=Math.sqrt(T),Q=Math.sqrt(_e*_e+D*D),J=fe.x-Ve/$,Ie=fe.y+ge/$,ve=L.x-D/Q,xe=L.y+_e/Q,Je=((ve-J)*D-(xe-Ie)*_e)/(ge*D-Ve*_e);Oe=J+ge*Je-re.x,ue=Ie+Ve*Je-re.y;let he=Oe*Oe+ue*ue;if(he<=2)return new W(Oe,ue);Se=Math.sqrt(he/2)}else{let $=!1;ge>Number.EPSILON?_e>Number.EPSILON&&($=!0):ge<-Number.EPSILON?_e<-Number.EPSILON&&($=!0):Math.sign(Ve)===Math.sign(D)&&($=!0),$?(Oe=-Ve,ue=ge,Se=Math.sqrt(T)):(Oe=ge,ue=Ve,Se=Math.sqrt(T/2))}return new W(Oe/Se,ue/Se)}let ee=[];for(let re=0,fe=k.length,L=fe-1,Oe=re+1;re<fe;re++,L++,Oe++)L===fe&&(L=0),Oe===fe&&(Oe=0),ee[re]=V(k[re],k[L],k[Oe]);let se=[],ce,Ee=ee.concat();for(let re=0,fe=I.length;re<fe;re++){let L=I[re];ce=[];for(let Oe=0,ue=L.length,Se=ue-1,ge=Oe+1;Oe<ue;Oe++,Se++,ge++)Se===ue&&(Se=0),ge===ue&&(ge=0),ce[Oe]=V(L[Oe],L[Se],L[ge]);se.push(ce),Ee=Ee.concat(ce)}for(let re=0;re<m;re++){let fe=re/m,L=p*Math.cos(fe*Math.PI/2),Oe=v*Math.sin(fe*Math.PI/2)+b;for(let ue=0,Se=k.length;ue<Se;ue++){let ge=Y(k[ue],ee[ue],Oe);de(ge.x,ge.y,-L)}for(let ue=0,Se=I.length;ue<Se;ue++){let ge=I[ue];ce=se[ue];for(let Ve=0,_e=ge.length;Ve<_e;Ve++){let D=Y(ge[Ve],ce[Ve],Oe);de(D.x,D.y,-L)}}}let it=v+b;for(let re=0;re<z;re++){let fe=f?Y(S[re],Ee[re],it):S[re];x?(E.copy(M.normals[0]).multiplyScalar(fe.x),_.copy(M.binormals[0]).multiplyScalar(fe.y),P.copy(g[0]).add(E).add(_),de(P.x,P.y,P.z)):de(fe.x,fe.y,0)}for(let re=1;re<=u;re++)for(let fe=0;fe<z;fe++){let L=f?Y(S[fe],Ee[fe],it):S[fe];x?(E.copy(M.normals[re]).multiplyScalar(L.x),_.copy(M.binormals[re]).multiplyScalar(L.y),P.copy(g[re]).add(E).add(_),de(P.x,P.y,P.z)):de(L.x,L.y,h/u*re)}for(let re=m-1;re>=0;re--){let fe=re/m,L=p*Math.cos(fe*Math.PI/2),Oe=v*Math.sin(fe*Math.PI/2)+b;for(let ue=0,Se=k.length;ue<Se;ue++){let ge=Y(k[ue],ee[ue],Oe);de(ge.x,ge.y,h+L)}for(let ue=0,Se=I.length;ue<Se;ue++){let ge=I[ue];ce=se[ue];for(let Ve=0,_e=ge.length;Ve<_e;Ve++){let D=Y(ge[Ve],ce[Ve],Oe);x?de(D.x,D.y+g[u-1].y,g[u-1].x+L):de(D.x,D.y,h+L)}}}K(),ie();function K(){let re=r.length/3;if(f){let fe=0,L=z*fe;for(let Oe=0;Oe<Z;Oe++){let ue=U[Oe];Pe(ue[2]+L,ue[1]+L,ue[0]+L)}fe=u+m*2,L=z*fe;for(let Oe=0;Oe<Z;Oe++){let ue=U[Oe];Pe(ue[0]+L,ue[1]+L,ue[2]+L)}}else{for(let fe=0;fe<Z;fe++){let L=U[fe];Pe(L[2],L[1],L[0])}for(let fe=0;fe<Z;fe++){let L=U[fe];Pe(L[0]+z*u,L[1]+z*u,L[2]+z*u)}}n.addGroup(re,r.length/3-re,0)}function ie(){let re=r.length/3,fe=0;Ae(k,fe),fe+=k.length;for(let L=0,Oe=I.length;L<Oe;L++){let ue=I[L];Ae(ue,fe),fe+=ue.length}n.addGroup(re,r.length/3-re,1)}function Ae(re,fe){let L=re.length;for(;--L>=0;){let Oe=L,ue=L-1;ue<0&&(ue=re.length-1);for(let Se=0,ge=u+m*2;Se<ge;Se++){let Ve=z*Se,_e=z*(Se+1),D=fe+Oe+Ve,T=fe+ue+Ve,H=fe+ue+_e,$=fe+Oe+_e;Be(D,T,H,$)}}}function de(re,fe,L){l.push(re),l.push(fe),l.push(L)}function Pe(re,fe,L){Ce(re),Ce(fe),Ce(L);let Oe=r.length/3,ue=y.generateTopUV(n,r,Oe-3,Oe-2,Oe-1);tt(ue[0]),tt(ue[1]),tt(ue[2])}function Be(re,fe,L,Oe){Ce(re),Ce(fe),Ce(Oe),Ce(fe),Ce(L),Ce(Oe);let ue=r.length/3,Se=y.generateSideWallUV(n,r,ue-6,ue-3,ue-2,ue-1);tt(Se[0]),tt(Se[1]),tt(Se[3]),tt(Se[1]),tt(Se[2]),tt(Se[3])}function Ce(re){r.push(l[re*3+0]),r.push(l[re*3+1]),r.push(l[re*3+2])}function tt(re){s.push(re.x),s.push(re.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Dy(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];n.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Mo[r.type]().fromJSON(r)),new i(n,e.options)}},Iy={generateTopUV:function(i,e,t,n,r){let s=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[r*3],u=e[r*3+1];return[new W(s,a),new W(o,l),new W(c,u)]},generateSideWallUV:function(i,e,t,n,r,s){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],h=e[n*3+2],f=e[r*3],p=e[r*3+1],v=e[r*3+2],b=e[s*3],m=e[s*3+1],d=e[s*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new W(a,1-l),new W(c,1-h),new W(f,1-v),new W(b,1-d)]:[new W(o,1-l),new W(u,1-h),new W(p,1-v),new W(m,1-d)]}};function Dy(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){let s=i[n];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Jr=class i extends mt{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],h=new A,f=new A,p=[],v=[],b=[],m=[];for(let d=0;d<=n;d++){let y=[],g=d/n,x=0;d===0&&a===0?x=.5/t:d===n&&l===Math.PI&&(x=-.5/t);for(let M=0;M<=t;M++){let _=M/t;h.x=-e*Math.cos(r+_*s)*Math.sin(a+g*o),h.y=e*Math.cos(a+g*o),h.z=e*Math.sin(r+_*s)*Math.sin(a+g*o),v.push(h.x,h.y,h.z),f.copy(h).normalize(),b.push(f.x,f.y,f.z),m.push(_+x,1-g),y.push(c++)}u.push(y)}for(let d=0;d<n;d++)for(let y=0;y<t;y++){let g=u[d][y+1],x=u[d][y],M=u[d+1][y],_=u[d+1][y+1];(d!==0||a>0)&&p.push(g,x,_),(d!==n-1||l<Math.PI)&&p.push(x,M,_)}this.setIndex(p),this.setAttribute("position",new st(v,3)),this.setAttribute("normal",new st(b,3)),this.setAttribute("uv",new st(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var To=class i extends mt{constructor(e=new _o(new A(-1,-1,0),new A(-1,1,0),new A(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};let a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new A,l=new A,c=new W,u=new A,h=[],f=[],p=[],v=[];b(),this.setIndex(v),this.setAttribute("position",new st(h,3)),this.setAttribute("normal",new st(f,3)),this.setAttribute("uv",new st(p,2));function b(){for(let g=0;g<t;g++)m(g);m(s===!1?t:0),y(),d()}function m(g){u=e.getPointAt(g/t,u);let x=a.normals[g],M=a.binormals[g];for(let _=0;_<=r;_++){let E=_/r*Math.PI*2,P=Math.sin(E),w=-Math.cos(E);l.x=w*x.x+P*M.x,l.y=w*x.y+P*M.y,l.z=w*x.z+P*M.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=u.x+n*l.x,o.y=u.y+n*l.y,o.z=u.z+n*l.z,h.push(o.x,o.y,o.z)}}function d(){for(let g=1;g<=t;g++)for(let x=1;x<=r;x++){let M=(r+1)*(g-1)+(x-1),_=(r+1)*g+(x-1),E=(r+1)*g+x,P=(r+1)*(g-1)+x;v.push(M,_,P),v.push(_,E,P)}}function y(){for(let g=0;g<=t;g++)for(let x=0;x<=r;x++)c.x=g/t,c.y=x/r,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Mo[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Eo=class extends mt{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,r=new A,s=new A;if(e.index!==null){let a=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,u=l.length;c<u;++c){let h=l[c],f=h.start,p=h.count;for(let v=f,b=f+p;v<b;v+=3)for(let m=0;m<3;m++){let d=o.getX(v+m),y=o.getX(v+(m+1)%3);r.fromBufferAttribute(a,d),s.fromBufferAttribute(a,y),vf(r,s,n)===!0&&(t.push(r.x,r.y,r.z),t.push(s.x,s.y,s.z))}}}else{let a=e.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let u=3*o+c,h=3*o+(c+1)%3;r.fromBufferAttribute(a,u),s.fromBufferAttribute(a,h),vf(r,s,n)===!0&&(t.push(r.x,r.y,r.z),t.push(s.x,s.y,s.z))}}this.setAttribute("position",new st(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function vf(i,e,t){let n=`${i.x},${i.y},${i.z}-${e.x},${e.y},${e.z}`,r=`${e.x},${e.y},${e.z}-${i.x},${i.y},${i.z}`;return t.has(n)===!0||t.has(r)===!0?!1:(t.add(n),t.add(r),!0)}var Ao=class extends We{static get type(){return"RawShaderMaterial"}constructor(e){super(e),this.isRawShaderMaterial=!0}},jt=class extends yn{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ae(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Au,this.normalScale=new W(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new tn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},mn=class extends jt{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new W(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Kt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ae(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ae(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ae(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Co=class extends yn{static get type(){return"MeshNormalMaterial"}constructor(e){super(),this.isMeshNormalMaterial=!0,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Au,this.normalScale=new W(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}};function eo(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ly(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Uy(i){function e(r,s){return i[r]-i[s]}let t=i.length,n=new Array(t);for(let r=0;r!==t;++r)n[r]=r;return n.sort(e),n}function bf(i,e,t){let n=i.length,r=new i.constructor(n);for(let s=0,a=0;a!==n;++s){let o=t[s]*e;for(let l=0;l!==e;++l)r[a++]=i[o+l]}return r}function Zf(i,e,t,n){let r=1,s=i[0];for(;s!==void 0&&s[n]===void 0;)s=i[r++];if(s===void 0)return;let a=s[n];if(a!==void 0)if(Array.isArray(a))do a=s[n],a!==void 0&&(e.push(s.time),t.push.apply(t,a)),s=i[r++];while(s!==void 0);else if(a.toArray!==void 0)do a=s[n],a!==void 0&&(e.push(s.time),a.toArray(t,t.length)),s=i[r++];while(s!==void 0);else do a=s[n],a!==void 0&&(e.push(s.time),t.push(a)),s=i[r++];while(s!==void 0)}var Hi=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=t[++n],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},iu=class extends Hi{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:nd,endingEnd:nd}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case id:s=e,o=2*t-n;break;case rd:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case id:a=e,l=2*n-t;break;case rd:a=1,l=n+r[1]-r[0];break;default:a=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=s*u,this._offsetNext=a*u}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,p=this._weightNext,v=(n-t)/(r-t),b=v*v,m=b*v,d=-f*m+2*f*b-f*v,y=(1+f)*m+(-1.5-2*f)*b+(-.5+f)*v+1,g=(-1-p)*m+(1.5+p)*b+.5*v,x=p*m-p*b;for(let M=0;M!==o;++M)s[M]=d*a[u+M]+y*a[c+M]+g*a[l+M]+x*a[h+M];return s}},ru=class extends Hi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(r-t),h=1-u;for(let f=0;f!==o;++f)s[f]=a[c+f]*h+a[l+f]*u;return s}},su=class extends Hi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Nn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=eo(t,this.TimeBufferType),this.values=eo(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:eo(e.times,Array),values:eo(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new su(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ru(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new iu(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case zr:t=this.InterpolantFactoryMethodDiscrete;break;case Hr:t=this.InterpolantFactoryMethodLinear;break;case vl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return zr;case this.InterpolantFactoryMethodLinear:return Hr;case this.InterpolantFactoryMethodSmooth:return vl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(r!==void 0&&Ly(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===vl,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(r)l=!0;else{let h=o*n,f=h-n,p=h+n;for(let v=0;v!==n;++v){let b=t[h+v];if(b!==t[f+v]||b!==t[p+v]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*n,f=a*n;for(let p=0;p!==n;++p)t[f+p]=t[h+p]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Nn.prototype.TimeBufferType=Float32Array;Nn.prototype.ValueBufferType=Float32Array;Nn.prototype.DefaultInterpolation=Hr;var Vi=class extends Nn{constructor(e,t,n){super(e,t,n)}};Vi.prototype.ValueTypeName="bool";Vi.prototype.ValueBufferType=Array;Vi.prototype.DefaultInterpolation=zr;Vi.prototype.InterpolantFactoryMethodLinear=void 0;Vi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ro=class extends Nn{};Ro.prototype.ValueTypeName="color";var mi=class extends Nn{};mi.prototype.ValueTypeName="number";var au=class extends Hi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(r-t),c=e*o;for(let u=c+o;c!==u;c+=4)$t.slerpFlat(s,0,a,c-o,a,c,l);return s}},gi=class extends Nn{InterpolantFactoryMethodLinear(e){return new au(this.times,this.values,this.getValueSize(),e)}};gi.prototype.ValueTypeName="quaternion";gi.prototype.InterpolantFactoryMethodSmooth=void 0;var Gi=class extends Nn{constructor(e,t,n){super(e,t,n)}};Gi.prototype.ValueTypeName="string";Gi.prototype.ValueBufferType=Array;Gi.prototype.DefaultInterpolation=zr;Gi.prototype.InterpolantFactoryMethodLinear=void 0;Gi.prototype.InterpolantFactoryMethodSmooth=void 0;var vi=class extends Nn{};vi.prototype.ValueTypeName="vector";var Po=class{constructor(e="",t=-1,n=[],r=Om){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=Un(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Fy(n[a]).scale(r));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let s=0,a=n.length;s!==a;++s)t.push(Nn.toJSON(n[s]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let s=t.length,a=[];for(let o=0;o<s;o++){let l=[],c=[];l.push((o+s-1)%s,o,(o+1)%s),c.push(0,1,0);let u=Uy(l);l=bf(l,1,u),c=bf(c,1,u),!r&&l[0]===0&&(l.push(s),c.push(c[0])),a.push(new mi(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let r=e;n=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<n.length;r++)if(n[r].name===t)return n[r];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},s=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],u=c.name.match(s);if(u&&u.length>1){let h=u[1],f=r[h];f||(r[h]=f=[]),f.push(c)}}let a=[];for(let o in r)a.push(this.CreateFromMorphTargetSequence(o,r[o],t,n));return a}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(h,f,p,v,b){if(p.length!==0){let m=[],d=[];Zf(p,m,d,v),m.length!==0&&b.push(new h(f,m,d))}},r=[],s=e.name||"default",a=e.fps||30,o=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let h=0;h<c.length;h++){let f=c[h].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let p={},v;for(v=0;v<f.length;v++)if(f[v].morphTargets)for(let b=0;b<f[v].morphTargets.length;b++)p[f[v].morphTargets[b]]=-1;for(let b in p){let m=[],d=[];for(let y=0;y!==f[v].morphTargets.length;++y){let g=f[v];m.push(g.time),d.push(g.morphTarget===b?1:0)}r.push(new mi(".morphTargetInfluence["+b+"]",m,d))}l=p.length*a}else{let p=".bones["+t[h].name+"]";n(vi,p+".position",f,"pos",r),n(gi,p+".quaternion",f,"rot",r),n(vi,p+".scale",f,"scl",r)}}return r.length===0?null:new this(s,l,r,o)}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function Oy(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return mi;case"vector":case"vector2":case"vector3":case"vector4":return vi;case"color":return Ro;case"quaternion":return gi;case"bool":case"boolean":return Vi;case"string":return Gi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Fy(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Oy(i.type);if(i.times===void 0){let t=[],n=[];Zf(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var Di={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},qs=class{constructor(e,t,n){let r=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){o++,s===!1&&r.onStart!==void 0&&r.onStart(u,a,o),s=!0},this.itemEnd=function(u){a++,r.onProgress!==void 0&&r.onProgress(u,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let p=c[h],v=c[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return v}return null}}},Ny=new qs,bi=class{constructor(e){this.manager=e!==void 0?e:Ny,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};bi.DEFAULT_MATERIAL_NAME="__DEFAULT";var oi={},ou=class extends Error{constructor(e,t){super(e),this.response=t}},Xs=class extends bi{constructor(e){super(e)}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=Di.get(e);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(oi[e]!==void 0){oi[e].push({onLoad:t,onProgress:n,onError:r});return}oi[e]=[],oi[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=oi[e],h=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=f?parseInt(f):0,v=p!==0,b=0,m=new ReadableStream({start(d){y();function y(){h.read().then(({done:g,value:x})=>{if(g)d.close();else{b+=x.byteLength;let M=new ProgressEvent("progress",{lengthComputable:v,loaded:b,total:p});for(let _=0,E=u.length;_<E;_++){let P=u[_];P.onProgress&&P.onProgress(M)}d.enqueue(x),y()}},g=>{d.error(g)})}}});return new Response(m)}else throw new ou(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return c.json();default:if(o===void 0)return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(o),f=h&&h[1]?h[1].toLowerCase():void 0,p=new TextDecoder(f);return c.arrayBuffer().then(v=>p.decode(v))}}}).then(c=>{Di.add(e,c);let u=oi[e];delete oi[e];for(let h=0,f=u.length;h<f;h++){let p=u[h];p.onLoad&&p.onLoad(c)}}).catch(c=>{let u=oi[e];if(u===void 0)throw this.manager.itemError(e),c;delete oi[e];for(let h=0,f=u.length;h<f;h++){let p=u[h];p.onError&&p.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var lu=class extends bi{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=Di.get(e);if(a!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0),a;let o=Us("img");function l(){u(),Di.add(e,this),t&&t(this),s.manager.itemEnd(e)}function c(h){u(),r&&r(h),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),s.manager.itemStart(e),o.src=e,o}};var Wi=class extends bi{constructor(e){super(e)}load(e,t,n,r){let s=new Zt,a=new lu(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}},Qr=class extends St{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ae(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Io=class extends Qr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ae(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},$l=new je,xf=new A,yf=new A,js=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new W(512,512),this.map=null,this.mapPass=null,this.matrix=new je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new sr,this._frameExtents=new W(1,1),this._viewportCount=1,this._viewports=[new Xe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;xf.setFromMatrixPosition(e.matrixWorld),t.position.copy(xf),yf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(yf),t.updateMatrixWorld(),$l.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix($l),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply($l)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},cu=class extends js{constructor(){super(new Ht(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=Vr*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height,s=e.distance||t.far;(n!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},es=class extends Qr{constructor(e,t,n=0,r=Math.PI/3,s=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.target=new St,this.distance=n,this.angle=r,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new cu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},_f=new je,ys=new A,Jl=new A,uu=class extends js{constructor(){super(new Ht(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new W(4,2),this._viewportCount=6,this._viewports=[new Xe(2,1,1,1),new Xe(0,1,1,1),new Xe(3,1,1,1),new Xe(1,1,1,1),new Xe(3,0,1,1),new Xe(1,0,1,1)],this._cubeDirections=[new A(1,0,0),new A(-1,0,0),new A(0,0,1),new A(0,0,-1),new A(0,1,0),new A(0,-1,0)],this._cubeUps=[new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,0,1),new A(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,r=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),ys.setFromMatrixPosition(e.matrixWorld),n.position.copy(ys),Jl.copy(n.position),Jl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Jl),n.updateMatrixWorld(),r.makeTranslation(-ys.x,-ys.y,-ys.z),_f.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(_f)}},xi=class extends Qr{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new uu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},hu=class extends js{constructor(){super(new $n(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ts=class extends Qr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.target=new St,this.shadow=new hu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var qi=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,r=e.length;n<r;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},ns=class extends mt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Do=class extends bi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=Di.get(e);if(a!==void 0){if(s.manager.itemStart(e),a.then){a.then(c=>{t&&t(c),s.manager.itemEnd(e)}).catch(c=>{r&&r(c)});return}return setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0),a}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(c){return Di.add(e,c),t&&t(c),s.manager.itemEnd(e),c}).catch(function(c){r&&r(c),Di.remove(e),s.manager.itemError(e),s.manager.itemEnd(e)});Di.add(e,l),s.manager.itemStart(e)}};var is=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Sf(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=Sf();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function Sf(){return performance.now()}var Iu="\\[\\]\\.:\\/",By=new RegExp("["+Iu+"]","g"),Du="[^"+Iu+"]",ky="[^"+Iu.replace("\\.","")+"]",zy=/((?:WC+[\/:])*)/.source.replace("WC",Du),Hy=/(WCOD+)?/.source.replace("WCOD",ky),Vy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Du),Gy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Du),Wy=new RegExp("^"+zy+Hy+Vy+Gy+"$"),qy=["material","materials","bones","map"],du=class{constructor(e,t,n){let r=n||Ct.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ct=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(By,"")}static parseTrackName(e){let t=Wy.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);qy.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[r];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ct.Composite=du;Ct.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ct.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ct.prototype.GetterByBindingType=[Ct.prototype._getValue_direct,Ct.prototype._getValue_array,Ct.prototype._getValue_arrayElement,Ct.prototype._getValue_toArray];Ct.prototype.SetterByBindingTypeAndVersioning=[[Ct.prototype._setValue_direct,Ct.prototype._setValue_direct_setNeedsUpdate,Ct.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_array,Ct.prototype._setValue_array_setNeedsUpdate,Ct.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_arrayElement,Ct.prototype._setValue_arrayElement_setNeedsUpdate,Ct.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_fromArray,Ct.prototype._setValue_fromArray_setNeedsUpdate,Ct.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var uS=new Float32Array(1);var Mf=new je,yi=class{constructor(e,t,n=0,r=1/0){this.ray=new pi(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Os,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Mf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Mf),this}intersectObject(e,t=!0,n=[]){return fu(e,this,n,t),n.sort(wf),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)fu(e[r],this,n,t);return n.sort(wf),n}};function wf(i,e){return i.distance-e.distance}function fu(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let a=0,o=s.length;a<o;a++)fu(s[a],e,t,!0)}}var Lo=class extends Jn{constructor(e,t=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),r=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],s=new mt;s.setIndex(new Rt(n,1)),s.setAttribute("position",new st(r,3)),super(s,new Wn({color:t,toneMapped:!1})),this.box=e,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(e){let t=this.box;t.isEmpty()||(t.getCenter(this.position),t.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(e))}dispose(){this.geometry.dispose(),this.material.dispose()}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Mt=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Xy=new $n(-1,1,1,-1,0,1),Lu=class extends mt{constructor(){super(),this.setAttribute("position",new st([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new st([0,2,0,0,2,0],2))}},jy=new Lu,Lt=class{constructor(e){this._mesh=new lt(jy,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Xy)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Cn=class extends Mt{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof We?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Mn.clone(e.uniforms),this.material=new We({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Lt(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Yy={ink:"#004eea",paper:"#010116",pitch:8.5,shape:"mixed",contrast:1.87,brightness:.19,markSize:.98,delay:.2,duration:3.1,mode:"raster"},Ky={pitch:[2,24],contrast:[.3,2.5],brightness:[-.4,.4],markSize:[.5,1.25],delay:[0,30],duration:[.1,10]};function Uu(i={}){let e={...Yy};for(let[t,[n,r]]of Object.entries(Ky))Number.isFinite(i[t])&&(e[t]=Math.min(r,Math.max(n,i[t])));for(let t of["ink","paper"])/^#[0-9a-f]{6}$/i.test(i[t]||"")&&(e[t]=i[t]);return["mixed","dots","crosses","diamonds","squares"].includes(i.shape)&&(e.shape=i.shape),["intro","raster","original"].includes(i.mode)&&(e.mode=i.mode),e}function $f(){return Uu()}function Jf(i,e,t,n){if(i.mode==="raster")return 1;if(i.mode==="original")return 0;let r=t?Math.max(0,Math.min(1,(e-n-i.delay)/i.duration)):1;return 1-r*r*(3-2*r)}var Ho=class extends Cn{constructor(){super({uniforms:{tDiffuse:{value:null},resolution:{value:new W(1,1)},amount:{value:1},pitch:{value:7},shape:{value:0},contrast:{value:1},brightness:{value:0},markSize:{value:1},inkColor:{value:new A},paperColor:{value:new A}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:introRasterShader}),this.material.name="REAL.Option1X.TwoInkRaster",this.material.toneMapped=!1,this.material.depthTest=!1,this.material.depthWrite=!1,this.sync($f()),this.onSettings=e=>this.sync(e.detail)}sync(e){this.settings=Uu(e);this.syncPitch();for(let t of["contrast","brightness","markSize"])this.uniforms[t].value=this.settings[t];this.uniforms.shape.value=["mixed","dots","crosses","diamonds","squares"].indexOf(this.settings.shape);for(let[t,n]of[["inkColor","ink"],["paperColor","paper"]])this.uniforms[t].value.set(...this.settings[n].slice(1).match(/../g).map(r=>parseInt(r,16)/255))}updateTransition(e,t,n,r=0,s=null){this.elapsed=rasterElapsed(this.elapsed,r,s);let a=rasterAmount(this.settings,this.elapsed);this.uniforms.amount.value=a;this.enabled=a>0;if(this.lastAmount!==a){this.lastAmount=a;typeof document<"u"&&document.body?.style.setProperty("--original-look",1-a)}}dispose(){typeof window<"u"&&window.removeEventListener("option1x:change",this.onSettings),super.dispose()}syncPitch(){const r=this.uniforms.resolution.value;this.uniforms.pitch.value=gridPixelPitch(this.settings,r.x,r.y)}setSize(e,t){this.uniforms.resolution.value.set(e,t);this.syncPitch()}};function Qf(i,e){if(!e)return;if(e.architectural){i.updateMatrixWorld(!0);let o=i.getWorldPosition(new A),l=i.getWorldDirection(new A),c=new A(l.x,0,l.z);if(c.lengthSq()>1e-8){let u=o.clone().addScaledVector(l,1e3),h=u.clone().project(i);i.up.set(0,1,0),i.lookAt(o.clone().add(c.normalize())),i.updateMatrixWorld(!0);let f=u.clone().project(i),p=i.projectionMatrix.elements;for(let v of[0,4,8,12])p[v]+=(h.x-f.x)*p[v+3],p[v+1]+=(h.y-f.y)*p[v+3]}}let t=(o,l,c,u)=>Number.isFinite(o)?Math.max(c,Math.min(u,o)):l,n=t(e.cityScale,1,.4,2.5),r=2*t(e.positionX,0,-.75,.75),s=-2*t(e.positionY,0,-.75,.75),a=i.projectionMatrix.elements;for(let o of[0,4,8,12])a[o]=a[o]*n+r*a[o+3],a[o+1]=a[o+1]*n+s*a[o+3];i.projectionMatrixInverse.copy(i.projectionMatrix).invert()}var Vo=class extends Cn{constructor(){super({uniforms:{tDepth:{value:null}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"uniform sampler2D tDepth;varying vec2 vUv;void main(){float cover=1.-step(.9999999,texture2D(tDepth,vUv).r);gl_FragColor=vec4(vec3(cover),1.);}"}),this.needsSwap=!1,this.target=new At(1,1,{minFilter:It,magFilter:It,depthBuffer:!1}),this.material.depthWrite=!1,this.material.depthTest=!1}setSize(e,t){this.target.setSize(e,t)}render(e,t,n){this.uniforms.tDepth.value=n.depthTexture,super.render(e,this.target,n)}dispose(){super.dispose(),this.target.dispose()}},Zy=i=>new A(...i.slice(1).match(/../g).map(e=>parseInt(e,16)/255)),Go=class extends Cn{constructor(e,t=null){super({uniforms:{tDiffuse:{value:null},tMask:{value:null},hasMask:{value:!!t},contrast:{value:1},brightness:{value:0},midInk:{value:new A(.35,.5,.66)},midStrength:{value:0},positionX:{value:0},positionY:{value:0},cityScale:{value:1},edgeFade:{value:.025},resolution:{value:new W(1,1)},ink:{value:new A},paper:{value:new A},levels:{value:6},grain:{value:.2},hatch:{value:.5},edges:{value:.3},lift:{value:.25},scale:{value:1.2}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
 uniform sampler2D tDiffuse,tMask;uniform bool hasMask;uniform float contrast,brightness,midStrength,positionX,positionY,cityScale,edgeFade;uniform vec3 midInk;uniform vec2 resolution;uniform vec3 ink,paper;uniform float levels,grain,hatch,edges,lift,scale;varying vec2 vUv;
 float lum(vec2 uv){return dot(texture2D(tDiffuse,uv).rgb,vec3(.2126,.7152,.0722));}
 float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
 void main(){
 vec2 px=vUv*resolution;vec2 stepUV=1./resolution;
 vec2 uv=vUv;
 float coverage=hasMask?texture2D(tMask,uv).r:1.;
 float border=min(min(uv.x,1.-uv.x),min(uv.y,1.-uv.y));coverage*=smoothstep(0.,max(.0001,edgeFade),border);
 if(coverage<.001){gl_FragColor=vec4(0.);return;}
 float l=lum(uv);float edge=abs(lum(uv+vec2(stepUV.x,0.))-lum(uv-vec2(stepUV.x,0.)))+abs(lum(uv+vec2(0.,stepUV.y))-lum(uv-vec2(0.,stepUV.y)));
 float tone=clamp(l+lift*(1.-l),0.,1.);tone=clamp((tone-.5)*contrast+.5+brightness,0.,1.);float n=hash(floor(px/max(scale,.5)));
 // Stable ordered dot pattern; no random time seed and no flashing refresh.
 vec2 c=mod(floor(px/max(scale,.5)),4.);float ordered=mod(c.x*2.+c.y*3.,4.)/4.;
 tone=floor(clamp(tone+(ordered-.5)/levels,0.,1.)*(levels-1.)+.5)/(levels-1.);
 float line=1.-smoothstep(.14,.36,abs(fract((px.x+px.y)/(5.*scale))-.5));
 float cross=1.-smoothstep(.14,.36,abs(fract((px.x-px.y)/(6.*scale))-.5));
 float density=clamp(1.-tone+edges*edge*2.,0.,1.);
 density=clamp(density+hatch*(line*smoothstep(.12,.7,density)+cross*smoothstep(.55,.95,density))*.24,0.,1.);
 vec3 duotone=mix(paper,ink,density);
 vec3 tritone=density<.5?mix(paper,midInk,density*2.):mix(midInk,ink,(density-.5)*2.);
 vec3 col=mix(duotone,tritone,midStrength);col+=(n-.5)*grain*.17*density;

 gl_FragColor=vec4(clamp(col,0.,1.)*coverage,coverage);
 }`}),this.uniforms.tMask.value=t,this.material.name="RealCity.Print",this.material.toneMapped=!1,this.sync(e)}sync(e){let t={contrast:[.25,3],brightness:[-.5,.5],midStrength:[0,1],positionX:[-.75,.75],positionY:[-.75,.75],cityScale:[.4,2.5],edgeFade:[0,.2]};for(let[n,[r,s]]of Object.entries(t))Number.isFinite(e[n])&&(this.uniforms[n].value=Math.max(r,Math.min(s,e[n])));for(let n of["levels","grain","hatch","edges","lift","scale"])Number.isFinite(e[n])&&(this.uniforms[n].value=Math.max(n==="levels"?2:0,Math.min(n==="levels"?16:n==="scale"?4:1,e[n])));for(let n of["ink","paper","midInk"])/^#[0-9a-f]{6}$/i.test(e[n]||"")&&this.uniforms[n].value.copy(Zy(e[n]))}setSize(e,t){this.uniforms.resolution.value.set(e,t)}};var ep={on:!0,center:[-48,100,-18],radius:45,height:65,softness:.65,fadeStart:650,fadeEnd:1100,actorOn:!0,billboardId:"",corner:"right",actorHeight:12,actorOffset:[0,0,0],actorYaw:0,mirror:!1,dustCenter:null,dustBoxSize:[200,200,200],dustBrightness:2.5,dustOn:!0,dustCount:240,dustSize:.45,dustOpacity:.6,dustSpeed:.25,dustColor:"#93cfff",fogOn:!1,fogDensity:.35,fogColor:"#4074ac",fogUpperColor:"#8ed5ff",fogPatchiness:.8,fogNoiseScale:18,fogSpeed:.12,tint:"#ffffff",exposure:0,contrast:1,fillColor:"#4b9aff",fill:0};function or(i={}){if(!i||typeof i!="object"||Array.isArray(i))throw Error("Invalid local styling.");let e={...ep,...i};for(let n of Object.keys(e))n in ep||delete e[n];let t={radius:[4,180],height:[4,250],softness:[.05,1],fadeStart:[10,6e3],fadeEnd:[20,1e4],actorHeight:[1,35],actorYaw:[-180,180],dustCount:[0,300],dustSize:[.05,3],dustOpacity:[0,1],dustSpeed:[0,2],dustBrightness:[0,8],fogDensity:[0,2],fogPatchiness:[0,1],fogNoiseScale:[3,100],fogSpeed:[0,1],exposure:[-3,3],contrast:[.2,2],fill:[0,2]};for(let[n,[r,s]]of Object.entries(t))if(!Number.isFinite(e[n])||e[n]<r||e[n]>s)throw Error("Invalid local "+n+".");if(!Number.isInteger(e.dustCount)||e.fadeEnd<=e.fadeStart)throw Error("Fade end must be beyond fade start; dust count must be a whole number.");for(let n of["center","actorOffset"]){if(!Array.isArray(e[n])||e[n].length!==3||!e[n].every(r=>Number.isFinite(r)&&Math.abs(r)<=12e3))throw Error("Invalid local position.");e[n]=[...e[n]]}if(e.dustCenter!==null){if(!Array.isArray(e.dustCenter)||e.dustCenter.length!==3||!e.dustCenter.every(n=>Number.isFinite(n)&&Math.abs(n)<=12e3))throw Error("Invalid dust center.");e.dustCenter=[...e.dustCenter]}if(!Array.isArray(e.dustBoxSize)||e.dustBoxSize.length!==3||!e.dustBoxSize.every(n=>Number.isFinite(n)&&n>=4&&n<=400))throw Error("Dust dimensions must be between 4 and 400 m.");e.dustBoxSize=[...e.dustBoxSize];for(let n of["on","actorOn","mirror","dustOn","fogOn"])if(typeof e[n]!="boolean")throw Error("Invalid local switch.");for(let n of["dustColor","fogColor","fogUpperColor","tint","fillColor"])if(!/^#[0-9a-f]{6}$/i.test(e[n]))throw Error("Invalid local color.");if(typeof e.billboardId!="string"||e.billboardId.length>100||!["left","right"].includes(e.corner))throw Error("Invalid silhouette anchor.");return e}function tp(i,e){let t=or(i),n=e.target.map((a,o)=>a-e.position[o]),r=Math.hypot(...n);if(!Number.isFinite(r)||r<.25)throw Error("Choose a valid camera view first.");let s=Math.min(150,Math.max(20,r*.45));return or({...t,dustCenter:e.position.map((a,o)=>a+n[o]/r*s)})}function qn(i){if(!i||typeof i!="object")throw new Error("This shot has no camera.");let e=s=>{let a=i[s];if(!Array.isArray(a)||a.length!==3||!a.every(o=>Number.isFinite(o)&&Math.abs(o)<=12e3))throw new Error("Invalid camera "+s+".");return[...a]},t=(s,a,o,l)=>{let c=i[s]??l;if(!Number.isFinite(c)||c<a||c>o)throw new Error("Invalid camera "+s+".");return c},n={position:e("position"),target:e("target"),fov:t("fov",5,100,35),roll:t("roll",-180,180,0),filmOffset:t("filmOffset",-18,18,0)},r=Math.hypot(...n.position.map((s,a)=>s-n.target[a]));if(r<.25||r>12e3)throw new Error("Camera and focus point must be separated.");return n}function np(i){if(![1,2].includes(i?.version)||i?.kind!=="real-city-opening-shot"||i.look!=="electric")throw new Error("Choose an opening-shot JSON from Framing Studio.");if(typeof i.name!="string"||!i.name.trim()||i.name.length>80)throw new Error("Give your shot a name (up to 80 characters).");if(!Number.isFinite(i.aspect)||i.aspect<.25||i.aspect>4)throw new Error("Invalid frame proportions.");return{version:i.version,...i.version===2?{style:or(i.style)}:{},kind:"real-city-opening-shot",look:"electric",name:i.name.trim(),aspect:i.aspect,camera:qn(i.camera),endCamera:qn(i.endCamera)}}var Wo=(i,e,t,n)=>{if(!Number.isFinite(i)||i<e||i>t)throw Error(`Invalid ${n}.`);return i},ip=(i,e)=>{if(typeof i!="string"||!i.trim()||i.length>80)throw Error(`Give ${e} a name (up to 80 characters).`);return i.trim()};function rp(i){if(![1,2].includes(i?.version)||i.kind!=="real-city-camera-route")throw Error("Choose a camera-route JSON from Camera Movement Studio.");let e=np(i.opening);e.style&&e.style.dustCenter==null&&(e.style=tp(e.style,e.camera));let t=qn(i.standardCamera??e.endCamera);if(!Array.isArray(i.stops)||i.stops.length<1||i.stops.length>48)throw Error("Keep between 1 and 48 camera frames.");if(!["smooth","straight"].includes(i.curve))throw Error("Choose a smooth or straight path.");let n=new Set,r=i.stops.map((a,o)=>{if(!a||typeof a.id!="string"||!a.id||a.id.length>100||n.has(a.id))throw Error("Camera frame identifiers must be unique.");n.add(a.id);let l=i.version===1?o===0?e.camera:o===i.stops.length-1?e.endCamera:a.pose:a.pose;return{id:a.id,name:ip(a.name,"this frame"),pose:qn(l),hold:Wo(a.hold,0,15,"hold duration"),travel:Wo(a.travel,.2,30,"travel duration"),ramp:Wo(a.ramp,0,1,"speed ramp"),peak:Wo(a.peak,.15,.85,"speed peak")}});if(r.reduce((a,o,l)=>a+o.hold+(l<r.length-1?o.travel:0),0)>180)throw Error("Keep the route within 180 seconds.");return e.camera=structuredClone(r[0].pose),e.endCamera=structuredClone(r.at(-1).pose),{version:2,kind:"real-city-camera-route",name:ip(i.name,"your route"),curve:i.curve,standardCamera:t,opening:e,stops:r}}var Qs=He.clamp,sp=He.lerp,ap=i=>i*i*(3-2*i),Ou=i=>i*i*i-.5*i*i*i*i;function $y(i,e,t,n,r,s=1){if(i=Qs(i,0,1),n<1e-8)return ap(i);let a=.2+.8*s,o=r*a,l=(1-r)*a,c=1-(o+l)/2,u=(i-(1-l))/l,h=i<o?o*Ou(i/o):i<=1-l?o/2+i-o:o/2+1-l-o+l*(u-Ou(u));return Qs((e*i+(t-e)*Ou(i)+(n-(e+t)/2)*h/c)/n,0,1)}function Jy(i){let e=rp(i),t=e.stops,n=t.length,r=t.map(b=>new A(...b.pose.position)),s=t.map(b=>new A(...b.pose.target)),a=new zi(r,!1,"centripetal"),o=new zi(s,!1,"centripetal"),l=[],c=[0],u=[],h=0;for(let b=0;b<n-1;b++){let m=[],d=[0];for(let g=0;g<=80;g++){let x=g/80,M=e.curve==="smooth"?a.getPoint((b+x)/(n-1)):r[b].clone().lerp(r[b+1],x);m.push(M),g&&d.push(d.at(-1)+M.distanceTo(m[g-1])),u.push(M.toArray())}let y=d.at(-1);l.push({points:m,distance:d,length:y,mean:y/t[b].travel}),h+=t[b].hold+t[b].travel,c.push(h)}h+=t.at(-1).hold,n===1&&u.push(r[0].toArray());let f=t.map((b,m)=>m===0||m===n-1||b.hold>0?0:Math.min(l[m-1].mean,l[m].mean)*(1-.85*Math.max(t[m-1].ramp,b.ramp)));function p(b,m){let d=l[b],y=d.length*m,g=0,x=80;for(;g+1<x;){let U=g+x>>1;d.distance[U]<y?g=U:x=U}let M=t[b].pose,_=t[b+1].pose,E=d.length<1e-8?m:Qs((y-d.distance[g])/Math.max(1e-10,d.distance[x]-d.distance[g]),0,1),P=d.length<1e-8?m:(g+E)/80,w=d.length<1e-8?r[b].clone():d.points[g].clone().lerp(d.points[x],E),S=e.curve==="smooth"?o.getPoint((b+P)/(n-1)):s[b].clone().lerp(s[b+1],P),I=ap(P),O=He.euclideanModulo(_.roll-M.roll+180,360)-180;return{position:w.toArray(),target:S.toArray(),fov:sp(M.fov,_.fov,I),roll:He.euclideanModulo(M.roll+O*I+180,360)-180,filmOffset:sp(M.filmOffset,_.filmOffset,I)}}function v(b){let m=Qs(b,0,h);for(let d=0;d<n;d++){if(m<=t[d].hold||d===n-1)return{pose:structuredClone(t[d].pose),index:d,phase:d===n-1?"Ending":"Hold"};if(m-=t[d].hold,m<t[d].travel){let y=$y(m/t[d].travel,f[d],f[d+1],l[d].mean,t[d].peak,t[d].ramp);return{pose:p(d,y),index:d,phase:"Travel"}}m-=t[d].travel}}for(let b=0;b<n-1;b++)for(let m=0;m<=80;m++)try{qn(p(b,m/80))}catch{throw Error(`The curve near \u201C${t[b].name}\u201D folds too close to its focus. Move that stop or use straight segments.`)}return{route:e,duration:h,arrivals:c,samples:u,legs:l,velocities:f,sample:v}}function op(i){let e=Jy(i),t={playing:!1,time:0,duration:e.duration,index:0,phase:"Hold",rate:1};function n(r){t.time=Qs(r,0,e.duration);let s=e.sample(t.time);return Object.assign(t,{index:s.index,phase:s.phase}),s.pose}return{plan:e,state:t,play(){e.route.stops.length<2||(t.time>=t.duration&&n(0),t.playing=!0)},pause(){t.playing=!1},seek(r){return t.playing=!1,n(r)},update(r){if(!t.playing)return null;let s=n(t.time+Math.max(0,r)*t.rate);return t.time>=t.duration&&(t.playing=!1),s}}}function qo(i){let e=new ht;e.name="RealCity.IntroAtmosphere",e.visible=!1,i.add(e);let t=null,n=!1,r={density:0,color:new ae,center:new A,radii:new A(65,35,65),falloff:1.5,weight:0,upperColor:new ae,glow:1,lightScatter:0,lightReach:1,depthFade:0,patchiness:0,noiseScale:45,windAngle:0,time:0,samples:16,coverage:.58,contrast:1.6,turbulence:.6,detail:.55};function s(){t&&(e.remove(t),t.geometry.dispose(),t.material.dispose(),t=null),e.visible=!1,r.weight=0,r.time=0}function a(o=!1){n=o;let l=new Float32Array(600*3),c=951,u=()=>(c=Math.imul(c,1664525)+1013904223>>>0)/4294967296;for(let p=0;p<600;p++){let v;do v=new A(u()*2-1,u()*2-1,u()*2-1);while(!o&&v.lengthSq()>1);v.toArray(l,p*3)}let h=new mt().setAttribute("position",new Rt(l,3)),f=new We({transparent:!0,depthWrite:!1,depthTest:!0,blending:en,toneMapped:!1,uniforms:{uTime:{value:0},uRadius:{value:55},uSize:{value:.6},uHeight:{value:600},uColor:{value:new ae},uOpacity:{value:.2},uBox:{value:0}},vertexShader:"uniform float uTime,uRadius,uSize,uHeight,uBox;varying float vFade;void main(){vec3 p=position;p+=vec3(sin(uTime+position.z*4.0),cos(uTime*.7+position.x*4.0),sin(uTime*.6+position.y*4.0))*.035;float edge=uBox>.5?max(max(abs(p.x),abs(p.y)),abs(p.z)):length(p);vFade=1.0-smoothstep(.6,uBox>.5?1.0:1.05,edge);vec4 mv=modelViewMatrix*vec4(p*uRadius,1.0);gl_Position=projectionMatrix*mv;float lens=uBox>.5?projectionMatrix[1][1]*.5:1.0;gl_PointSize=clamp(uSize*uHeight*lens/max(1.0,-mv.z),uBox>.5?2.0:1.0,uBox>.5?8.0:12.0);}",fragmentShader:"uniform vec3 uColor;uniform float uOpacity;varying float vFade;void main(){float r=length(gl_PointCoord-.5)*2.0;gl_FragColor=vec4(uColor,exp(-r*r*4.0)*(1.0-smoothstep(.7,1.0,r))*uOpacity*vFade);}"});t=new ki(h,f),t.frustumCulled=!1,e.add(t)}return{root:e,fog:r,get dust(){return t},clear:s,sleep(){e.visible=!1,r.weight=0},update(o,l,c,u,h){if(!l||!c||c.weight<=0){s();return}let f=l.center.clone().add(new A().fromArray(o.fogOffset).applyQuaternion(l.quaternion));if(r.center.copy(f),r.radii.set(o.fogRadius,o.fogHeight/2,o.fogRadius),r.density=o.fogOn?o.fogDensity:0,r.color.set(o.fogColor),r.falloff=o.fogFalloff,r.weight=c.fogWeight??c.weight,r.upperColor.set(o.fogUpperColor),r.glow=o.fogGlow,r.lightScatter=o.fogLightScatter,r.lightReach=o.fogLightReach,r.depthFade=o.fogDepthFade,r.patchiness=o.fogPatchiness,r.noiseScale=o.fogNoiseScale,r.windAngle=o.fogWindAngle,o.fogAnimate&&(r.time=u*o.fogSpeed),r.samples=o.fogSamples,r.coverage=o.fogCoverage,r.contrast=o.fogContrast,r.turbulence=o.fogTurbulence,r.detail=o.fogDetail,!o.dustOn||!o.dustCount){t&&(e.remove(t),t.geometry.dispose(),t.material.dispose(),t=null),e.visible=!1;return}let p=!!o.dustBoxSize;t&&n!==p&&(e.remove(t),t.geometry.dispose(),t.material.dispose(),t=null),t||a(p),e.visible=(o.dustWeight??c.weight)>0,e.position.copy(o.dustCenter?new A(...o.dustCenter):f),e.quaternion.copy(l.quaternion),p?e.scale.fromArray(o.dustBoxSize).multiplyScalar(1/(2*o.dustRadius)):e.scale.set(1,o.dustHeight?o.dustHeight/(2*o.dustRadius):1,1),t.geometry.setDrawRange(0,o.dustCount);let v=t.material.uniforms;v.uTime.value=u*o.dustSpeed,v.uRadius.value=o.dustRadius,v.uSize.value=o.dustSize,v.uHeight.value=h,v.uColor.value.set(o.dustColor).multiplyScalar(o.dustBrightness??1),v.uBox.value=p?1:0,v.uOpacity.value=o.dustOpacity*(o.dustWeight??c.weight)},dispose(){s(),i.remove(e)}}}var Qn={holoDots:0,holoPitch:100,holoFringe:0,holoNoise:0,holoWarp:0,holoSweep:0,holoGhost:0,holoOutline:0,holoScan:.12,holoPulse:0},NS={clean:{name:"Clean neon",description:"A clear, luminous silhouette.",...Qn,holoScan:0},crt:{name:"CRT hologram",description:"RGB dots, soft grain and color fringes.",...Qn,holoDots:.82,holoPitch:110,holoFringe:.28,holoNoise:.22,holoScan:.18},scan:{name:"Scanning light",description:"A soft band travels over the artwork.",...Qn,holoScan:.32,holoSweep:.75,holoNoise:.08},ghost:{name:"Spectral echo",description:"A translucent, separated color echo.",...Qn,holoFringe:.38,holoGhost:.65,holoScan:.08},glitch:{name:"Signal drift",description:"Slow local distortion with broken bands.",...Qn,holoWarp:.65,holoFringe:.3,holoNoise:.18,holoScan:.22},outline:{name:"Edge projection",description:"An illuminated contour of your logo.",...Qn,holoOutline:1,holoSweep:.4,holoFringe:.12}};var Xo=`
uniform float uHoloOpacity,uHoloScan,uHoloPulse;
uniform vec4 uHoloTexture,uHoloMotion;
uniform vec2 uHoloGrid,uAdTexel;
float holoHash(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
vec4 holoSample(vec2 uv){return adSample(clamp(uv,vec2(0),vec2(1)))*step(0.0,uv.x)*step(uv.x,1.0)*step(0.0,uv.y)*step(uv.y,1.0);}
vec4 hologram(vec2 uv){
 float band=sin(uv.y*39.0+sin(uv.y*11.0-uTime*.4)*2.0+uTime*.7);
 uv.x+=uHoloMotion.x*.015*pow(max(0.0,band),12.0)*sin(uv.y*25.0+uTime*.8);
 vec4 texel=holoSample(uv);vec3 premult=texel.rgb*texel.a;float alpha=texel.a;
 if(uHoloTexture.y>0.0){
  vec2 shift=vec2(uHoloTexture.y*.022,0);vec4 left=holoSample(uv-shift),right=holoSample(uv+shift);
  vec3 split=vec3(left.r*left.a,texel.g*texel.a,right.b*right.a);
  premult=mix(premult,split,.8);alpha=max(alpha,max(left.a,right.a)*.8);
 }
 if(uHoloMotion.z>0.0){
  vec4 echo=holoSample(uv-vec2(.012+.012*uHoloMotion.z,.006)*vec2(1.0,1.0+.1*sin(uTime*.5)));
  premult+=echo.rgb*echo.a*uHoloMotion.z*.3;alpha=max(alpha,echo.a*uHoloMotion.z*.3);
 }
 if(uHoloMotion.w>0.0){
  vec2 d=max(uAdTexel*2.0,fwidth(uv));
  float edge=max(max(abs(texel.a-holoSample(uv+vec2(d.x,0)).a),abs(texel.a-holoSample(uv-vec2(d.x,0)).a)),max(abs(texel.a-holoSample(uv+vec2(0,d.y)).a),abs(texel.a-holoSample(uv-vec2(0,d.y)).a)));
  float outline=mix(1.0,edge,uHoloMotion.w);alpha*=outline;premult*=outline;
 }
 vec2 grid=uv*uHoloGrid,aa=fwidth(grid);float resolved=1.0-smoothstep(.3,1.25,max(aa.x,aa.y));
 vec2 cell=fract(grid)-.5;float dots=1.0-smoothstep(.26,.46,length(cell));
 float dotMask=mix(1.0,mix(.53,dots,resolved),uHoloTexture.x);
 vec3 rgb=.6+.4*cos((grid.x*3.0+vec3(0.0,.3333,.6667))*6.283185);
 premult*=mix(vec3(1),rgb,uHoloTexture.x*resolved*.6);
 float scanPhase=uv.y*110.0;float scan=mix(.5+.5*sin(scanPhase-uTime*1.7),.5,smoothstep(.8,3.0,fwidth(scanPhase)));
 float pulse=1.0-uHoloPulse*(.5+.5*sin(uTime*.6));
 vec2 grainUv=uv/max(uAdTexel,vec2(.0001));float grainResolved=1.0-smoothstep(.6,2.2,max(fwidth(grainUv).x,fwidth(grainUv).y));
 float grain=1.0-uHoloTexture.z*mix(.5,holoHash(floor(grainUv)),grainResolved);
 float sweep=1.0+uHoloMotion.y*.7*exp(-pow((uv.y-fract(uTime*.12))/.13,2.0));
 float mask=dotMask*(1.0-uHoloScan*scan)*pulse*grain;
 // Recover the average light lost between phosphor dots, leaving their peaks
 // bright enough to feed the city's existing bloom pass.
 return vec4(premult/max(alpha,.0001)*sweep*(1.0+uHoloTexture.x*1.7),alpha*uHoloOpacity*mask);
}`;function jo(i,e,t=768,n=768){i.uHoloOpacity.value=e.holoOpacity,i.uHoloScan.value=e.holoScan,i.uHoloPulse.value=e.holoPulse,i.uHoloTexture.value.set(e.holoDots,e.holoFringe,e.holoNoise,0),i.uHoloMotion.value.set(e.holoWarp,e.holoSweep,e.holoGhost,e.holoOutline),i.uHoloGrid.value.set(e.holoPitch*screenAspect(e),e.holoPitch),i.uAdTexel.value.set(1/t,1/n)}var lp=64,Fu={wrapOffset:0,typeface:"sans",lockAspect:false,aspectRatio:1.7777777778,aspectPreset:"free",mediaAspect:1.7777777778,wrapDepth:30,kind:"screen",letterStyle:"solid",letterFont:"sans",letterLayout:"word",letterSpacing:.03,holoOpacity:.85,...Qn,logoColorMode:"tint",logoPadding:.08,on:!0,template:"hero",content:"text",brand:"REAL",headline:"THE CITY IS YOURS",subtitle:"Real-world assets. New possibilities.",footer:"DISCOVER REAL",alternate:"OWN THE NEXT MOVE",background:"#080f29",accent:"#59dfe0",textColor:"#f5f8ff",showCopy:!0,frameEnabled:!0,backgroundEnabled:!0,trimArtwork:!1,removeImageBackground:!1,imageKeyColor:"#000000",imageKeyTolerance:.08,image:"",video:"",videoRate:1,videoPaused:!1,token:"solana",tokenPalette:"brand",tokenSpeed:.45,tokenTilt:12,tokenScale:1,artworkName:"",fit:"cover",position:[0,120,-200],rotation:[0,180,0],mount:"facade",surface:null,fitWidth:!0,edgeMargin:1,gap:.5,roofLift:3,supports:!0,width:48,height:28,curvature:0,offset:1.2,depth:1.2,doubleSided:!1,frame:.6,frameColor:"#141b2d",frameGlow:.35,brightness:2.2,motion:"sweep",animate:!0,speed:.3,phase:0,interval:7,scanlines:0,vignette:.08,respectDark:!1,spill:0,spillDistance:100,spillColor:"#5de1f3"},Qy=0,as=i=>i.frameEnabled??i.kind!=="hologram",Nu=i=>i.backgroundEnabled??i.kind!=="hologram",Rn=i=>as(i)?i.frame:0,cp=i=>({...structuredClone(Fu),frameEnabled:i.kind!=="hologram",backgroundEnabled:i.kind!=="hologram",...i});function ea(i="Billboard",e={}){return{...cp(structuredClone(e)),id:globalThis.crypto?.randomUUID?.()||`board-${Date.now()}-${++Qy}`,name:i}}function Bu(i){let e=structuredClone(i);return Array.isArray(e.billboards)&&(e.billboards=e.billboards.map(t=>t&&typeof t=="object"&&!Array.isArray(t)?cp(t):t)),e}function ku(i){if(!Object.hasOwn(i,"billboards"))return;let e=c=>{throw new TypeError(`Invalid value for \u201C${c}\u201D.`)};if(Array.isArray(i.billboards)||e("billboards"),i.billboards.length>lp)throw new TypeError(`A scene can contain up to ${lp} signs.`);let t=new Set,n=0,r={wrapOffset:[0,1],aspectRatio:[.05,30],mediaAspect:[.05,30],wrapDepth:[4,500],tokenSpeed:[0,2],tokenTilt:[-35,35],tokenScale:[.5,1.4],videoRate:[.25,2],imageKeyTolerance:[0,.5],logoPadding:[0,.3],holoDots:[0,1],holoPitch:[20,180],holoFringe:[0,1],holoNoise:[0,.5],holoWarp:[0,1],holoSweep:[0,1],holoGhost:[0,1],holoOutline:[0,1],letterSpacing:[0,.2],holoOpacity:[.05,1],holoScan:[0,.5],holoPulse:[0,.2],edgeMargin:[0,15],gap:[0,10],roofLift:[.5,20],width:[4,360],height:[4,220],curvature:[0,100],offset:[.2,30],depth:[.2,8],frame:[0,5],frameGlow:[0,4],brightness:[0,8],speed:[0,2],phase:[0,100],interval:[2,30],scanlines:[0,.6],vignette:[0,.8],spill:[0,8e4],spillDistance:[10,400]},s={typeface:["sans","grotesk","condensed","mono","serif"],aspectPreset:["free","custom","source","1.7777777777777777","1.3333333333333333","1","0.8","0.5625","0.3333333333333333","3"],token:["solana","ethereum","bitcoin"],tokenPalette:["brand","blue"],logoColorMode:["tint","original"],kind:["screen","hologram"],letterStyle:["solid","outline"],letterFont:["sans","mono"],letterLayout:["word","stacked"],mount:["facade","rooftop","blade","wrap"],template:["hero","poster","ticker","split"],content:["text","image","video","token"],fit:["cover","contain"],motion:["still","sweep","ticker","playlist"]},a=["imageKeyColor","background","accent","textColor","frameColor","spillColor"],o={name:100,artworkName:180,brand:30,headline:120,subtitle:180,footer:80,alternate:120},l=(c,u,h,f)=>{(typeof c!="number"||!Number.isFinite(c)||c<u||c>h)&&e(f)};i.billboards.forEach((c,u)=>{let h=`billboards[${u}]`;(!c||typeof c!="object"||Array.isArray(c))&&e(h),(typeof c.id!="string"||!/^[\w-]{1,100}$/.test(c.id)||t.has(c.id))&&e(`${h}.id`),t.add(c.id),(typeof c.name!="string"||!c.name.trim())&&e(`${h}.name`);for(let[f,p]of Object.entries(c))if(f!=="id"){if(f==="surface"){if(p===null)continue;(!p||typeof p!="object"||Array.isArray(p)||Object.keys(p).sort().join()!=="building,center,height,kind,normal,width")&&e(`${h}.surface`),(typeof p.building!="string"||p.building.length>100||!["facade","rooftop"].includes(p.kind))&&e(`${h}.surface`);for(let v of["center","normal"])(!Array.isArray(p[v])||p[v].length!==3)&&e(`${h}.surface`),p[v].forEach(b=>l(b,-3e3,3e3,`${h}.surface`));(Math.abs(Math.hypot(...p.normal)-1)>.001||Math.abs(p.normal[1])>.001)&&e(`${h}.surface.normal`),l(p.width,4,2e3,`${h}.surface.width`),l(p.height,4,2e3,`${h}.surface.height`);continue}f==="name"||Object.hasOwn(o,f)?(typeof p!="string"||p.length>o[f])&&e(`${h}.${f}`):f==="position"||f==="rotation"?((!Array.isArray(p)||p.length!==3)&&e(`${h}.${f}`),p.forEach(v=>l(v,f==="position"?-2e3:-180,f==="position"?2e3:180,`${h}.${f}`))):f==="video"?((typeof p!="string"||p&&!/^assets\/billboard-media\/[a-zA-Z0-9_-]+\.(mp4|webm)$/.test(p))&&e(`${h}.video`)):f==="image"?((typeof p!="string"||p.length>22e4||p&&!/^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/.test(p)&&!/^assets\/billboard-media\/[a-zA-Z0-9_-]+\.(png|jpg|jpeg|webp)$/.test(p))&&e(`${h}.image`),n+=p.length):r[f]?l(p,...r[f],`${h}.${f}`):s[f]?s[f].includes(p)||e(`${h}.${f}`):a.includes(f)?(typeof p!="string"||!/^#[\da-f]{6}$/i.test(p))&&e(`${h}.${f}`):Object.hasOwn(Fu,f)&&typeof Fu[f]=="boolean"?typeof p!="boolean"&&e(`${h}.${f}`):e(`${h}.${f}`)}}),n>24e5&&e("billboards image total")}function e_(i,e){let t=new $t().setFromEuler(new tn(...i.rotation.map(He.degToRad),"YXZ")),n=(e.corner==="right"?1:-1)*(i.width/2+Rn(i));return new A(n,i.height/2+Rn(i),i.offset+i.depth/2+.15).applyQuaternion(t).add(new A(...i.position)).add(new A(...e.actorOffset))}function up(i,e,t=!0){if(!i.on||!t)return 0;let n=e.distanceTo(new A(...i.center));return 1-He.smoothstep(n,i.fadeStart,i.fadeEnd)}function hp({scene:i,materials:e,assetUrl:t,onChange:n=()=>{},onError:r=()=>{}}){let s=qo(i);s.root.name="RealCity.ShotDust";let a=new ht;a.name="RealCity.ShotStyling",i.add(a);let o=new Jn(new Eo(new Jr(1,20,10)),new Wn({color:9165311,transparent:!0,opacity:.2,depthWrite:!1,toneMapped:!1}));o.visible=!1,o.name="Local styling bounds",a.add(o);let l=new pn(1,1,1),c=new Jn(new $r(l),new Wn({color:10417368,transparent:!0,opacity:.5,depthWrite:!1,depthTest:!1,toneMapped:!1}));l.dispose(),c.name="Dust area bounds",c.visible=!1,a.add(c);let u=or(),h=null,f=null,p=!1,v=!1,b=!1,m=0,d=!1,y=!1,g=!1,x=0,M=0,_=null,E=new A,P=new A,w=new A,S=new fn,I=new sr,O=new je,U=new $t,k=new A,Y=new Dt,z={uShotCenter:{value:new A},uShotRadii:{value:new A},uShotSoftness:{value:.65},uShotWeight:{value:0},uShotTint:{value:new ae},uShotExposure:{value:0},uShotContrast:{value:1},uShotFill:{value:new ae}},Z=[];for(let se of new Set(e)){let ce=se.onBeforeCompile,Ee=se.customProgramCacheKey,it=Ee.call(se);se.onBeforeCompile=function(K){ce.call(this,K),Object.assign(K.uniforms,z),K.vertexShader=K.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vShotWorld;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
vShotWorld=(modelMatrix*vec4(transformed,1.0)).xyz;`),K.fragmentShader=K.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vShotWorld;uniform vec3 uShotCenter,uShotRadii,uShotTint,uShotFill;uniform float uShotSoftness,uShotWeight,uShotExposure,uShotContrast;`).replace("#include <opaque_fragment>",`if(uShotWeight>0.0){
float shotMask=(1.0-smoothstep(1.0-uShotSoftness,1.0,length((vShotWorld-uShotCenter)/uShotRadii)))*uShotWeight;
if(shotMask>0.0){
vec3 shotColor=max(vec3(0.0),(outgoingLight*exp2(uShotExposure)*uShotTint-vec3(.18))*uShotContrast+vec3(.18)+uShotFill);
outgoingLight=mix(outgoingLight,shotColor,shotMask);
}}
#include <opaque_fragment>`)},se.customProgramCacheKey=()=>it+"-local-shot-v1",se.needsUpdate=!0,Z.push(()=>{se.onBeforeCompile=ce,se.customProgramCacheKey=Ee,se.needsUpdate=!0})}function V(){h||y||g||p||(y=!0,new Wi().load(t,se=>{if(y=!1,p){se.dispose();return}f=se,se.colorSpace=wt;let ce=new An(1024/1297,1536/1297);ce.translate(-158/1297,-8/1297,0);let Ee=new zt({color:0,map:se,alphaTest:.15,transparent:!0,depthWrite:!1,depthTest:!0,side:bt,toneMapped:!1,fog:!1});h=new lt(ce,Ee),h.name="Seated silhouette",a.add(h),ee(),n()},void 0,()=>{y=!1,g=!0,r("The silhouette could not load. Reload the studio to retry.")}))}function ee(){h&&(h.visible=u.on&&u.actorOn&&!!_&&M>0,h.position.copy(E),h.rotation.set(0,He.degToRad(u.actorYaw),0),h.scale.set(u.actorHeight*(u.mirror?-1:1),u.actorHeight,1),h.material.opacity=M)}return{root:a,atmosphere:s,uniforms:z,get style(){return structuredClone(u)},get seat(){return E.clone()},get weight(){return M},get dustStatus(){return{enabled:u.on&&u.dustOn,inView:d,weight:m,count:u.dustCount,opacity:u.dustOpacity,brightness:u.dustBrightness,size:[...u.dustBoxSize]}},sync(se,ce){u=or(se),_=ce.find(Ee=>Ee.id===u.billboardId&&Ee.on),_&&E.copy(e_(_,u)),P.fromArray(u.center),k.fromArray(u.dustCenter||u.center),c.position.copy(k),c.scale.fromArray(u.dustBoxSize),Y.setFromCenterAndSize(k,c.scale),o.position.copy(P),o.scale.set(u.radius,u.height/2,u.radius),z.uShotCenter.value.copy(P),z.uShotRadii.value.copy(o.scale),z.uShotSoftness.value=u.softness,z.uShotTint.value.set(u.tint),z.uShotExposure.value=u.exposure,z.uShotContrast.value=u.contrast,z.uShotFill.value.set(u.fillColor).multiplyScalar(u.fill),u.on&&u.actorOn&&_&&V(),ee()},setGuide(se){v=se,o.visible=se&&u.on},setDustGuide(se){b=se,c.visible=se&&u.on},update(se,ce,Ee){if(x+=se,ce.getWorldPosition(w),ce.updateMatrixWorld(!0),O.multiplyMatrices(ce.projectionMatrix,ce.matrixWorldInverse),I.setFromProjectionMatrix(O),S.center.copy(P),S.radius=Math.max(u.radius,u.height/2),M=up(u,w,I.intersectsSphere(S)),z.uShotWeight.value=M,o.visible=v&&u.on,ee(),d=u.dustCenter?I.intersectsBox(Y):I.intersectsSphere(S),m=u.dustOn?up({...u,center:k.toArray()},w,d):0,c.visible=b&&u.on,!M&&!m){s.sleep();return}s.update({fogOffset:[0,0,0],fogRadius:u.radius,fogHeight:u.height,fogOn:u.fogOn,fogDensity:u.fogDensity,fogColor:u.fogColor,fogUpperColor:u.fogUpperColor,fogFalloff:1.5,fogGlow:1,fogLightScatter:.15,fogLightReach:1,fogDepthFade:0,fogPatchiness:u.fogPatchiness,fogNoiseScale:u.fogNoiseScale,fogWindAngle:20,fogAnimate:!0,fogSpeed:u.fogSpeed,fogSamples:8,fogCoverage:.58,fogContrast:1.6,fogTurbulence:.6,fogDetail:.55,dustCenter:u.dustCenter,dustBoxSize:u.dustCenter?u.dustBoxSize:null,dustWeight:m,dustBrightness:u.dustCenter?u.dustBrightness:1,dustOn:u.dustOn,dustCount:u.dustCount,dustRadius:u.radius,dustHeight:u.height,dustSize:u.dustSize,dustSpeed:u.dustSpeed,dustColor:u.dustColor,dustOpacity:u.dustOpacity},{center:P,quaternion:U},{weight:Math.max(M,m),fogWeight:M},x,Ee)},capture(se){let ce=o.visible,Ee=c.visible,it=v,K=b;o.visible=!1,c.visible=!1,v=!1,b=!1;try{return se()}finally{o.visible=ce,c.visible=Ee,v=it,b=K}},dispose(){p=!0,Z.forEach(se=>se()),s.dispose(),h?.geometry.dispose(),h?.material.dispose(),f?.dispose(),o.geometry.dispose(),o.material.dispose(),c.geometry.dispose(),c.material.dispose(),i.remove(a)}}}var t_=new Dt(new A(-285,-50,-290),new A(285,400,290));function dp(i){let e=i.name||i.parent?.name||"",t=i.material?.name||"";return i.geometry.boundingBox||i.geometry.computeBoundingBox(),i.geometry.boundingBox.clone().applyMatrix4(i.matrixWorld).intersectsBox(t_)?/^Port/.test(e)?"floating":/WindowsLowRes/.test(t)?"buildings":/Streetlight_Shine|FakeShine/.test(e+t)?"streetGlow":/^Car/.test(e)||/^Cars$/.test(t)?"cars":/Traffic|^Signs$/.test(e+t)?"signs":/StreetLights|LightsDoubleSided|StreetLamps/.test(e+t)?"streetLights":/^Ads/.test(t)||/^Ads/.test(e)?"ads":/RoofObjects|5x5_Roof|Plastic/.test(t)?"roofObjects":/Railing|Streetline|Asphalt|Round_Corner|Street_Instanz|Symmetrie|Stairs/.test(e+t)?"furniture":"plate":"outside"}function n_(){try{return typeof DecompressionStream=="function"&&!!new DecompressionStream("gzip")}catch{return!1}}async function i_(i,e){if(!i.ok)throw new Error(`City download failed (${i.status}).`);let t;if(e&&i.body?.getReader){let s=i.headers.get("Content-Encoding")?0:Number(i.headers.get("Content-Length"))||0,a=i.body.getReader(),o=[],l=0;try{for(;;){let{value:h,done:f}=await a.read();if(f)break;o.push(h),l+=h.byteLength,e({loaded:l,total:s,lengthComputable:s>0})}}finally{a.releaseLock()}let c=new Uint8Array(l),u=0;for(let h of o)c.set(h,u),u+=h.byteLength;t=c.buffer}else t=await i.arrayBuffer();let n=new Uint8Array(t,0,Math.min(4,t.byteLength)),r=t;if(n[0]===31&&n[1]===139&&(r=await new Response(new Blob([t]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),new DataView(r).byteLength<12||new DataView(r).getUint32(0,!0)!==1179937895)throw new Error("The city download is not a valid GLB model.");return r}function fp({loader:i,manager:e,url:t,fallback:n,resourcePath:r="",onLoad:s,onError:a,onProgress:o,signal:l}){if(!n_()){i.load(n,s,o,a);return}e.itemStart(t),fetch(t,{signal:l}).then(c=>i_(c,o)).then(c=>i.parseAsync(c,r)).then(s).catch(a).finally(()=>e.itemEnd(t))}var ta={on:!1,autoplay:!0,billboardId:"",route:"orbit",hold:1.5,travel:4.5,reveal:3.5,fov:36,fill:.86,dolly:0,panX:0,panY:0,yaw:0,pitch:0,roll:0,orbitArc:210,orbitRadius:1.5,lift:70,ramp:.75,rampPeak:.5,bank:6,clearance:4,trainBehind:32,trainAbove:12,trainSide:0,trainSpeed:32,trainStart:-220,fogOn:!0,fogDensity:.2,fogColor:"#426887",fogRadius:65,fogHeight:70,fogFalloff:1.5,fogOffset:[0,0,12],fogUpperColor:"#263f60",fogGlow:1.4,fogLightScatter:.65,fogLightReach:1,fogDepthFade:.3,fogPatchiness:.5,fogNoiseScale:45,fogWindAngle:-25,fogSpeed:.12,fogAnimate:!0,fogSamples:16,fogCoverage:.58,fogContrast:1.6,fogTurbulence:.6,fogDetail:.55,dustOn:!0,dustCount:180,dustRadius:55,dustSize:.6,dustOpacity:.2,dustColor:"#a2dfff",dustSpeed:.4,atmosFade:.65};var r_=[["orbit","Speed-ramp orbit"],["pullback","Straight reveal"],["crane","Rooftop crane"],["train","Train pursuit"]];function pp(i){return i.hold+i.travel+i.reveal}function zu(i,e={}){let t=structuredClone(i);return t.intro&&typeof t.intro=="object"&&!Array.isArray(t.intro)&&(t.intro={...structuredClone(ta),...e.intro,...t.intro}),t}function Hu(i){if(!Object.hasOwn(i,"intro"))return;let e=i.intro,t=r=>{throw new TypeError(`Invalid value for \u201Cintro.${r}\u201D.`)};(!e||typeof e!="object"||Array.isArray(e))&&t("settings"),e.fogSamples!==void 0&&![8,16,24].includes(e.fogSamples)&&t("fogSamples");let n={hold:[0,8],travel:[1,20],reveal:[1,15],fov:[15,80],fill:[.3,1.8],dolly:[-100,300],panX:[-100,100],panY:[-100,100],yaw:[-75,75],pitch:[-60,60],roll:[-35,35],orbitArc:[-360,360],orbitRadius:[.7,4],lift:[0,300],ramp:[0,1],rampPeak:[.15,.85],bank:[-25,25],clearance:[1,20],trainBehind:[10,100],trainAbove:[4,100],trainSide:[-80,80],trainSpeed:[2,60],trainStart:[-280,180],fogGlow:[0,4],fogLightScatter:[0,3],fogLightReach:[.25,3],fogDepthFade:[0,1],fogPatchiness:[0,1],fogNoiseScale:[10,200],fogWindAngle:[-180,180],fogSpeed:[0,1],fogSamples:[8,24],fogCoverage:[0,1],fogContrast:[.5,3],fogTurbulence:[0,1.5],fogDetail:[0,1],fogDensity:[0,1],fogRadius:[10,200],fogHeight:[10,250],fogFalloff:[.2,5],dustCount:[0,600],dustRadius:[10,200],dustSize:[.1,3],dustOpacity:[0,.7],dustSpeed:[0,2],atmosFade:[0,1]};for(let[r,s]of Object.entries(e))Object.hasOwn(ta,r)||t(r),n[r]?(typeof s!="number"||!Number.isFinite(s)||s<n[r][0]||s>n[r][1]||r==="dustCount"&&!Number.isInteger(s))&&t(r):r==="route"?r_.some(([a])=>a===s)||t(r):r==="billboardId"?(typeof s!="string"||s&&!/^[\w-]{1,100}$/.test(s))&&t(r):r==="fogOffset"?(!Array.isArray(s)||s.length!==3||s.some(a=>typeof a!="number"||!Number.isFinite(a)||Math.abs(a)>150))&&t(r):typeof ta[r]=="boolean"?typeof s!="boolean"&&t(r):(typeof s!="string"||!/^#[\da-f]{6}$/i.test(s))&&t(r)}var ji=He.clamp,_i=He.degToRad,ei=i=>(i=ji(i,0,1),i*i*i*(i*(i*6-15)+10)),Si=(i,e,t)=>i.clone().lerp(e,t);function s_(i,e,t){i=ji(i,0,1),t=ji(t,.15,.85);let n=s=>s*s*s-.5*s*s*s*s,r=i<=t?2*t*n(i/t):1-2*(1-t)*n((1-i)/(1-t));return He.lerp(i,r,e)}function Vu(i,e=4){let t=[];return i?.updateMatrixWorld(!0),i?.traverse(n=>{n.isMesh&&n.visible&&n.userData.cat==="buildings"&&(n.geometry.boundingBox||n.geometry.computeBoundingBox(),t.push(n.geometry.boundingBox.clone().applyMatrix4(n.matrixWorld).expandByScalar(e)))}),t}function na(i,e,t){let n=e.clone().sub(i),r=n.length();if(r<1e-6)return t.some(o=>o.containsPoint(i));let s=new pi(i,n.multiplyScalar(1/r)),a=new A;return t.some(o=>o.containsPoint(i)||!!s.intersectBox(o,a)&&a.distanceTo(i)<r-.001)}function mp(i){return new zi(i,!1,"centripetal").getPoints(160)}function gp(i,e){let t=mp(i),n=!1;if(t.some((a,o)=>o&&na(t[o-1],a,e))){n=!0;let a=Math.max(...e.map(h=>h.max.y),0)+18,o=i[0],l=i.at(-1),c=o.clone().setY(Math.max(o.y,a)),u=l.clone().setY(Math.max(l.y,a));if(t=mp([o,Si(o,c,.6),c,u,Si(u,l,.6),l]),t.some((h,f)=>f&&na(t[f-1],h,e))&&(t=[o,c,u,l],t.some((h,f)=>f&&na(t[f-1],h,e))))throw new Error("This camera route is obstructed. Increase opening distance or choose a different rooftop screen.")}let r=[0];t.forEach((a,o)=>{o&&r.push(r.at(-1)+a.distanceTo(t[o-1]))});let s=r.at(-1);return{adjusted:n,samples:t,at(a){let o=ji(a,0,1)*s,l=0,c=r.length-1;for(;l+1<c;){let u=l+c>>1;r[u]<o?l=u:c=u}return Si(t[l],t[c],(o-r[l])/Math.max(1e-6,r[c]-r[l]))}}}function Gu(i,e,t){let n=new $t().setFromEuler(new tn(...i.rotation.map(_i),"YXZ")),r=new A().fromArray(i.position).add(new A(0,0,i.offset+i.depth/2+.06).applyQuaternion(n)),s=r.clone().add(new A(e.panX,e.panY,0).applyQuaternion(n)),a=Math.max(i.height/(2*Math.tan(_i(e.fov)/2)),i.width/(2*Math.tan(_i(e.fov)/2)*Math.max(.2,t)))/e.fill,o=new A(Math.sin(_i(e.yaw))*Math.cos(_i(e.pitch)),Math.sin(_i(e.pitch)),Math.cos(_i(e.yaw))*Math.cos(_i(e.pitch))).applyQuaternion(n);return{position:s.clone().addScaledVector(o,Math.max(3,a+e.dolly)),target:s,center:r,normal:o,quaternion:n,up:new A(0,1,0).applyQuaternion(n)}}function Wu({params:i,board:e,aspect:t,root:n,end:r,trainPose:s}){let a=i.intro;if(!e||!e.on||!i.billboardsEnabled)throw new Error("Choose a visible opening billboard first.");let o=Gu(e,a,t),l=Vu(n,a.clearance);if(l.some(M=>M.containsPoint(o.position)))throw new Error("The close-up camera is inside a building. Increase Distance offset or choose another screen.");let c=pp(a),u=M=>s?.(ji(a.trainStart+M*a.trainSpeed,-280,280));if(a.route==="train"&&!u(0))throw new Error("Enable a train with a clear route before previewing Train pursuit.");let h;n?.traverse(M=>{M.userData.billboardKey===e.surface?.building&&(h=M)});let f=h?new Dt().setFromObject(h).getCenter(new A):o.center.clone();f.y=o.center.y;let p=Math.atan2(o.position.x-f.x,o.position.z-f.z),v=Math.max(35,Math.hypot(o.position.x-f.x,o.position.z-f.z)),b=M=>u(M).position,m=M=>{let _=u(M),E=new A(_.direction.z,0,-_.direction.x);return _.position.clone().addScaledVector(_.direction,-a.trainBehind).addScaledVector(E,a.trainSide).add(new A(0,a.trainAbove,0))},d=[o.position];for(let M=1;M<=16;M++){let _=M/16,E;if(a.route==="orbit"){let P=p+_i(a.orbitArc)*ei(_),w=v*He.lerp(1,a.orbitRadius,ei(_));E=new A(f.x+Math.sin(P)*w,o.position.y+a.lift*ei(_),f.z+Math.cos(P)*w)}else a.route==="crane"?E=o.position.clone().addScaledVector(o.normal,80*ei(_)).add(new A(0,a.lift+100,0).multiplyScalar(ei(_))):a.route==="train"?E=Si(o.position,m(a.hold+_*a.travel),ei(Math.min(1,_/.4))):E=Si(o.position,r.position,.28*ei(_)).add(new A(0,Math.sin(Math.PI*_)*a.lift*.3,0));d.push(E)}let y=gp(d,l),g=y.at(1),x=gp([g,Si(g,r.position,.25).add(new A(0,a.lift*.35,0)),Si(g,r.position,.65),r.position],l);return{opening:o,move:y,reveal:x,total:c,adjusted:y.adjusted||x.adjusted,sample(M){let _=ji(M,0,c),E,P,w=0,S=_,I="Opening",O=a.fov,U=a.roll,k=0,Y=o.up.clone();if(_<=a.hold)E=o.position.clone(),P=o.target.clone();else if(_<a.hold+a.travel){let V=(_-a.hold)/a.travel,ee=s_(V,a.ramp,a.rampPeak);S=a.hold+ee*a.travel,E=y.at(ee),w=ee,I=a.route==="train"?"Train pursuit":"Camera move",P=a.route==="train"?Si(o.target,b(S),ei(Math.min(1,ee/.4))):o.target.clone(),U+=Math.sin(Math.PI*ee)*a.bank}else{let V=(_-a.hold-a.travel)/a.reveal,ee=ei(V);S=a.hold+a.travel+V*a.reveal,I=_===c?"City view":"City reveal",E=x.at(ee);let se=a.route==="train"?b(a.hold+a.travel):o.target;P=Si(se,r.target,ee),O=He.lerp(a.fov,r.fov,ee),U=a.roll*(1-ee),Y.lerp(new A(0,1,0),ee).normalize(),k=r.filmOffset*ee,w=1}let z=a.hold+a.travel*(1-a.atmosFade),Z=1-ei((_-z)/Math.max(.1,c-z));return{position:E,target:P,up:Y,fov:O,roll:U,filmOffset:k,phase:I,weight:Z,clock:S,progress:w,trainDistance:a.route==="train"?ji(a.trainStart+S*a.trainSpeed,-280,280):null}}}}function vp(i){let e={active:!1,time:0,duration:0,phase:"City view",error:"",adjusted:!1,completed:!1},t=null;return{state:e,get plan(){return t},begin(){return t=i(),Object.assign(e,{active:!0,time:0,duration:t.total,phase:"Opening",error:"",adjusted:t.adjusted,completed:!1}),t},seek(n){return(!t||!e.active)&&this.begin(),e.time=ji(n,0,t.total),this.update(0)},rebuild(){if(!e.active)return;let n=e.time;t=i(),e.duration=t.total,e.time=Math.min(n,t.total),e.adjusted=t.adjusted},exit(){e.active=!1,e.phase="City view",e.completed=!1,t=null},update(n){if(!e.active||!t)return null;e.time=Math.min(t.total,e.time+n);let r=t.sample(e.time);return e.phase=r.phase,e.completed=e.time>=t.total,r},finish(){e.active=!1,e.completed=!0,e.phase="City view"},fail(n){e.error=n.message,this.exit()}}}function bp(i,e,t,n){let r=t;e.rotation.y=Math.atan2(r.position[0]-r.target[0],r.position[2]-r.target[2])-n,e.updateMatrixWorld(!0),i.position.copy(e.worldToLocal(new A().fromArray(r.position))),i.up.set(0,1,0),i.fov=r.fov,i.filmOffset=r.filmOffset,i.near=Math.max(.05,Math.min(300,Math.max(.05,Math.hypot(...r.position)-600),Math.hypot(...r.position.map((s,a)=>s-r.target[a]))*.15)),i.updateProjectionMatrix(),i.lookAt(new A().fromArray(r.target)),i.rotateZ(He.degToRad(r.roll)),i.updateMatrixWorld(!0)}function xp(i){return/Streetlight_Shine|FakeShine/.test((i.name||i.parent?.name||"")+(i.material?.name||""))}function yp(i){let e=i.index?i.toNonIndexed():i.clone();e.computeBoundingBox();let t=e.boundingBox,n=e.attributes.position,r=new Float32Array(n.count),s=new A,a=new A,o=new A,l=new A,c=new A,u=t.max.y-(t.max.y-t.min.y)*.055,h=(t.max.z-t.min.z)*.25;for(let f=0;f<n.count;f+=3){s.fromBufferAttribute(n,f),a.fromBufferAttribute(n,f+1),o.fromBufferAttribute(n,f+2);let p=l.subVectors(a,s).cross(c.subVectors(o,s)).normalize(),v=Math.max(s.z,a.z,o.z)-Math.min(s.z,a.z,o.z);Math.min(s.y,a.y,o.y)>u&&p.y<-.97&&v>h&&r.fill(1,f,f+3)}return e.setAttribute("streetEmitter",new Rt(r,1)),e}function _p(i){let e=new jt({color:526108,roughness:.85,metalness:0,flatShading:!0,side:bt});e.name="RealCity.StreetLampFixtures";let t={value:new ae};e.onBeforeCompile=r=>{r.uniforms.uStreetEmission=t,r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
attribute float streetEmitter;
varying float vStreetEmitter;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vStreetEmitter = streetEmitter;`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uStreetEmission;
varying float vStreetEmitter;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance += uStreetEmission * vStreetEmitter;`)},e.customProgramCacheKey=()=>"real-city-street-lamp-fixtures-v1";function n(){t.value.set(i.lightColor).multiplyScalar(i.show.streetGlow===!1?0:i.lightGlow*2.2)}return n(),{material:e,sync:n}}function Sp(i,e){let t=Number.isFinite(e)&&e>0?Math.min(e,360)/2:0,n=0,r=i,s=a=>t?Math.max(i-t,Math.min(i+t,a)):a;return{clamp:s,view(a,o=0){if(!t)return a+o;a=s(a);let l=(a-i)/t;return s(a+o*(1-l*l))},advance(a,o){if(!t)return a+o;if(a=s(a),Math.abs(a-r)>1e-9){let l=Math.asin(Math.max(-1,Math.min(1,(a-i)/t)));n=Math.cos(n)<0?Math.PI-l:l}return n=(n+o/t)%(Math.PI*2),r=i+t*Math.sin(n),r}}}function a_(i,e,t=0,n=new A){let r=new A().fromArray(i.start),s=new A().fromArray(i.end),a=new A().subVectors(s,r).cross(new A(0,1,0)).normalize();return n.copy(r).lerp(s,e),n.y-=4*e*(1-e)*i.sag,n.addScaledVector(a,(t-(i.bundle-1)/2)*i.spacing)}var qu=class extends Sn{constructor(e,t){super(),this.p=e,this.strand=t}getPoint(e,t){return a_(this.p,e,this.strand,t)}};function o_(i){let e=[];return i?.updateMatrixWorld(!0),i?.traverse(t=>{t.isMesh&&t.visible&&t.userData.cat==="buildings"&&(t.geometry.boundingBox||t.geometry.computeBoundingBox(),e.push(t.geometry.boundingBox.clone().applyMatrix4(t.matrixWorld)))}),e}function Mp(i,e){let t=structuredClone(e),n=o_(i),r=new A,s=t.size*.58+t.bob,a=Math.max(t.radius,t.count>1?t.size*.6/Math.sin(Math.PI/t.count):15);for(let o=0;o<=180;o+=12)for(let l=a;l<=Math.min(420,a+120);l+=8){let c=!0;for(let u=0;u<128&&c;u++){let h=u/128*Math.PI*2;r.set(t.center[0]+Math.cos(h)*l,t.center[1]+o,t.center[2]+Math.sin(h)*l),n.some(f=>f.distanceToPoint(r)<s+l*Math.PI/128)&&(c=!1)}if(c)return{...t,radius:l,center:[t.center[0],t.center[1]+o,t.center[2]]}}throw new Error("No clear orbit here. Choose another building, increase the height, or use smaller fish.")}function l_(){let i=[],e=[],t=[],n=[];function r(u,h,f,p,v,b){return i.push(u,h,f),t.push(p,v),e.push(b),e.length-1}function s(u,h,f){n.push(u,h,f)}let a=24,o=20;for(let u=0;u<=a;u++){let h=u/a,f=-.34+h*.84,p=Math.pow(Math.sin(Math.PI*h),.6)*(.35+.65*Math.min(1,h*3.3));for(let v=0;v<=o;v++){let b=v/o*Math.PI*2;r(f,Math.sin(b)*.205*p,Math.cos(b)*.12*p,h,v/o,0)}}for(let u=0;u<a;u++)for(let h=0;h<o;h++){let f=u*(o+1)+h,p=f+o+1;s(f,p,f+1),s(p,p+1,f+1)}function l(u){let h=r(...u[0],0,0,1);for(let f=1;f<u.length-1;f++){let p=r(...u[f],f/(u.length-1),1,1),v=r(...u[f+1],(f+1)/(u.length-1),1,1);s(h,p,v)}}l([[-.3,0,0],[-.56,.25,0],[-.5,.09,0],[-.46,0,0],[-.5,-.09,0],[-.56,-.25,0]]),l([[-.25,.07,0],[-.12,.33,0],[.12,.3,0],[.26,.15,0]]);for(let u of[-1,1]){l([[.16,-.015,.1*u],[-.05,-.17,.29*u],[-.17,-.12,.2*u],[.03,-.07,.1*u]]),l([[-.12,-.1,.05*u],[-.27,-.25,.08*u],[-.02,-.14,.04*u]]);let h=r(.365,.052,.078*u,0,0,2);for(let f=0;f<12;f++){let p=f/12*Math.PI*2,v=(f+1)/12*Math.PI*2;s(h,r(.365+Math.cos(p)*.026,.052+Math.sin(p)*.026,.079*u,0,0,2),r(.365+Math.cos(v)*.026,.052+Math.sin(v)*.026,.079*u,0,0,2))}}let c=new mt;return c.setAttribute("position",new st(i,3)),c.setAttribute("uv",new st(t,2)),c.setAttribute("aPart",new st(e,1)),c.setIndex(n),c.computeVertexNormals(),c.computeBoundingBox(),c}var c_=`attribute float aPart;uniform float uTime,uSwim;varying vec3 vNormal,vView,vLocal;varying vec2 vUv;varying float vPart;
void main(){vec3 p=position;float tail=1.0-smoothstep(-0.5,0.25,p.x);float seed=instanceMatrix[3].x*.017+instanceMatrix[3].z*.013;
p.z+=sin(uTime*5.0-p.x*8.0+seed)*tail*tail*.075*uSwim;
vec4 mv=modelViewMatrix*instanceMatrix*vec4(p,1.0);vNormal=normalize(normalMatrix*mat3(instanceMatrix)*normal);vView=-mv.xyz;vLocal=position;vPart=aPart;vUv=uv;gl_Position=projectionMatrix*mv;}`,u_=`uniform vec3 uColor,uAccent;uniform float uTime,uGlow,uOpacity,uScan;varying vec3 vNormal,vView,vLocal;varying vec2 vUv;varying float vPart;
void main(){float face=abs(dot(normalize(vNormal),normalize(vView)));float rim=pow(1.0-face,2.0);
float koiPatch=sin(vLocal.x*19.0+sin(vLocal.y*29.0))*sin(vLocal.z*25.0+vLocal.x*7.0);vec3 color=mix(uColor,uAccent,smoothstep(-.2,.5,koiPatch));
float scaleRows=vUv.x*35.0;float scales=sin(scaleRows*6.2831+sin(vUv.y*65.0))*sin(vUv.y*65.0);float scaleAA=1.0-smoothstep(.2,.8,fwidth(scaleRows));
color*=.8+.15*scales*scaleAA;float phase=vLocal.y*430.0;float line=mix(.5+.5*sin(phase-uTime*.7),.5,smoothstep(.8,3.0,fwidth(phase)));
float alpha=uOpacity*(.38+.62*face);if(vPart>.5){alpha*=.7;color=mix(color,uColor,.6);}if(vPart>1.5){color=uColor*.07;alpha=uOpacity;}
gl_FragColor=vec4(color*uGlow*(.65+rim*.9)*(1.0-uScan*line),alpha);}`;function wp(i,e){let t=new ht,n=new ht;t.name="RealCity.Details",n.name="RealCity.FishHolograms",t.add(n),i.add(t);let r=new Map,s=null,a=0,o=0,l=!1,c=new St;function u(b){t.remove(b.root),b.meshes.forEach(m=>m.geometry.dispose()),b.material.dispose()}function h(){let b=new Set(e.cables.filter(m=>m.on).map(m=>m.id));for(let[m,d]of r)b.has(m)||(u(d),r.delete(m));for(let m of e.cables.filter(d=>d.on)){let d=r.get(m.id);if(!d){let g=new ht,x={uTime:{value:0},uSway:{value:m.sway}},M=new jt({color:m.color,roughness:.9,metalness:.2,emissive:m.color,emissiveIntensity:m.glow});M.onBeforeCompile=_=>{Object.assign(_.uniforms,x),_.vertexShader=`uniform float uTime,uSway;
`+_.vertexShader,_.vertexShader=_.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
transformed.z+=sin(uv.x*3.14159265)*sin(uTime+uv.x*2.0)*uSway;`)},M.customProgramCacheKey=()=>"city-cable-sway-v1",g.name=m.name,t.add(g),d={root:g,material:M,uniforms:x,meshes:[],time:0},r.set(m.id,d)}let y=JSON.stringify([m.start,m.end,m.sag,m.thickness,m.bundle,m.spacing]);if(d.key!==y){d.meshes.forEach(g=>{d.root.remove(g),g.geometry.dispose()}),d.meshes=[];for(let g=0;g<m.bundle;g++){let x=new lt(new To(new qu(m,g),32,m.thickness,5,!1),d.material);x.frustumCulled=!1,d.root.add(x),d.meshes.push(x)}d.key=y}d.settings=m,d.material.color.set(m.color),d.material.emissive.set(m.color),d.material.emissiveIntensity=m.glow,d.uniforms.uSway.value=m.sway}}function f(){s&&(n.remove(s.mesh),s.mesh.geometry.dispose(),s.mesh.material.dispose(),s.mesh.dispose(),s=null)}function p(){if(!s)return;let b=e.fish,m=b.clockwise?-1:1;s.mesh.count=b.count;for(let d=0;d<b.count;d++){let y=b.phase*Math.PI*2+o*m+d/b.count*Math.PI*2;c.position.set(b.center[0]+Math.cos(y)*b.radius,b.center[1]+Math.sin(y*2+d)*b.bob,b.center[2]+Math.sin(y)*b.radius),c.rotation.set(0,-Math.atan2(Math.cos(y)*m,-Math.sin(y)*m),Math.cos(y*2+d)*.035);let g=b.size*(.9+.1*Math.sin(d*4+1));c.scale.setScalar(g),c.updateMatrix(),s.mesh.setMatrixAt(d,c.matrix)}s.mesh.instanceMatrix.needsUpdate=!0,s.uniforms.uTime.value=a}function v(){if(l)return;h();let b=e.fish;if(!b.on){f();return}if(!s){let d={uTime:{value:0},uSwim:{value:b.swim},uColor:{value:new ae},uAccent:{value:new ae},uGlow:{value:1},uOpacity:{value:1},uScan:{value:0}},y=new We({uniforms:d,vertexShader:c_,fragmentShader:u_,transparent:!0,depthWrite:!1,depthTest:!0,blending:en,side:bt,toneMapped:!1});y.forceSinglePass=!0;let g=new Fn(l_(),y,12);g.name="Orbiting koi holograms",g.frustumCulled=!1,g.instanceMatrix.setUsage(rs),n.add(g),s={mesh:g,uniforms:d}}let m=s.uniforms;m.uColor.value.set(b.color),m.uAccent.value.set(b.accent),m.uGlow.value=b.glow,m.uOpacity.value=b.opacity,m.uScan.value=b.scan,m.uSwim.value=b.swim,p()}return v(),{root:t,holograms:n,cables:r,get fish(){return s},sync:v,update(b){for(let m of r.values())m.settings.animate&&(m.time+=b*m.settings.speed),m.uniforms.uTime.value=m.time;s&&e.fish.animate&&(a+=b,o+=b*e.fish.speed,p())},dispose(){if(!l){l=!0;for(let b of r.values())u(b);r.clear(),f(),i.remove(t)}}}}function Tp(i,e){let[t,n]=i.half,r=t+e.extendX+2,s=n+e.extendZ+2,a=e.rotation*Math.PI/180,o=e.seed*2.3999632297,l=3,c=Math.max(1,Math.hypot((t+l)/r,(n+l)/s)),u=f=>{let p=1/Math.hypot(Math.cos(f)/r,Math.sin(f)/s);if(e.shape==="oval")return p*c;if(e.shape==="rounded"){let m=Math.min(e.corner,e.extendX+2,e.extendZ+2),d=Math.abs(Math.cos(f)),y=Math.abs(Math.sin(f)),g=Math.min(r/Math.max(d,1e-9),s/Math.max(y,1e-9));if(g*d<=r-m||g*y<=s-m)return g;let x=d*(r-m)+y*(s-m);return x+Math.sqrt(Math.max(0,x*x-(r-m)**2-(s-m)**2+m*m))}let v=f-a,b=.52*Math.sin(e.lobes*v+o)+.3*Math.sin((e.lobes-1)*v-o*.7)+.18*Math.cos(2*v+o*1.3);return p*(1+e.irregularity*.26*b)},h=0;if(e.shape==="organic"){let f=Math.atan2(n,t),p=Array.from({length:256},(v,b)=>b/256*Math.PI*2);p.push(f,Math.PI-f,Math.PI+f,Math.PI*2-f);for(let v of p){let b=Math.min((t+l)/Math.max(Math.abs(Math.cos(v)),1e-9),(n+l)/Math.max(Math.abs(Math.sin(v)),1e-9));h=Math.max(h,b-u(v))}h+=2}return Array.from({length:256},(f,p)=>{let v=p/256*Math.PI*2,b=u(v)+h;return[Math.cos(v)*b,Math.sin(v)*b]})}function Ep(i,e,t=14){let n=i.getAttribute("position"),r=i.index,s=Object.keys(i.attributes).filter(g=>g!=="normal"&&g!=="tangent"),a=s.map(g=>i.attributes[g].itemSize),o=[],l=0;for(let g of a)o.push(l),l+=g;let c=o[s.indexOf("position")],u=new A,h=s.map(()=>[]),f=[],p=g=>{let x=[];return s.forEach(M=>{let _=i.attributes[M];for(let E=0;E<_.itemSize;E++)x.push(_.getComponent(g,E))}),u.fromBufferAttribute(n,g).applyMatrix4(e),{a:x,x:u.x,z:u.z}},v=(g,x,M)=>({x:g.x+(x.x-g.x)*M,z:g.z+(x.z-g.z)*M,a:g.a.map((_,E)=>_+(x.a[E]-_)*M)}),b=(g,x,M,_)=>{let E=[];for(let P=0;P<g.length;P++){let w=g[P],S=g[(P+1)%g.length],I=(w[x]-M)*_,O=(S[x]-M)*_;I>=-1e-8&&E.push(w),(I<0&&O>0||I>0&&O<0)&&E.push(v(w,S,I/(I-O)))}return E},m=g=>s.forEach((x,M)=>{for(let _=0;_<a[M];_++)h[M].push(g.a[o[M]+_])}),d=i.groups.length?i.groups:[{start:0,count:r?.count??n.count,materialIndex:0}];for(let g of d){let x=h[s.indexOf("position")].length/3;for(let M=g.start;M<g.start+g.count;M+=3){let _=[0,1,2].map(I=>p(r?r.getX(M+I):M+I)),E=Math.floor(Math.min(..._.map(I=>I.x))/t),P=Math.floor(Math.max(..._.map(I=>I.x))/t),w=Math.floor(Math.min(..._.map(I=>I.z))/t),S=Math.floor(Math.max(..._.map(I=>I.z))/t);for(let I=E;I<=P;I++)for(let O=w;O<=S;O++){let U=b(_,"x",I*t,1);U=b(U,"x",(I+1)*t,-1),U=b(U,"z",O*t,1),U=b(U,"z",(O+1)*t,-1);for(let k=1;k<U.length-1;k++){let Y=U[0],z=U[k],Z=U[k+1],V=new A().fromArray(z.a,c).sub(new A().fromArray(Y.a,c)),ee=new A().fromArray(Z.a,c).sub(new A().fromArray(Y.a,c));V.cross(ee).lengthSq()<1e-16||(m(Y),m(z),m(Z))}}}f.push({start:x,count:h[s.indexOf("position")].length/3-x,materialIndex:g.materialIndex})}let y=new mt;return s.forEach((g,x)=>y.setAttribute(g,new st(h[x],a[x]))),f.forEach(g=>y.addGroup(g.start,g.count,g.materialIndex)),y}function h_(i,e){let t=(e/(Math.PI*2)+1)%1*i.length,n=Math.floor(t),r=t-n;return Math.hypot(...i[n])*(1-r)+Math.hypot(...i[(n+1)%i.length])*r}function Ap(i,e,t,n){let r=i.x-e.center[0],s=i.z-e.center[1],a=Math.hypot(r,s);if(a<1e-6)return i;let o=Math.min(e.half[0]/Math.max(Math.abs(r/a),1e-9),e.half[1]/Math.max(Math.abs(s/a),1e-9)),l=He.clamp((a-o+n)/n,0,1),c=l*l*(3-2*l),u=a+(h_(t,Math.atan2(s,r))-o)*c;return i.x=e.center[0]+r*u/a,i.z=e.center[1]+s*u/a,i}function Rp(i){if(!i.isMesh||!["plate","furniture"].includes(i.userData.cat))return null;i.geometry.boundingBox||i.geometry.computeBoundingBox();let e=i.geometry.boundingBox.clone().applyMatrix4(i.matrixWorld),t=e.getSize(new A);return e.max.y<4&&e.min.y>-15&&t.x>1&&t.z>1&&e.min.x<285&&e.max.x>-285&&e.min.z<290&&e.max.z>-290?e:null}function Cp(i){let e=new Dt;return i?.updateMatrixWorld(!0),i?.traverse(t=>{let n=Rp(t);n&&e.union(n)}),e.isEmpty()&&e.set(new A(-280,0,-280),new A(280,0,280)),{center:[(e.min.x+e.max.x)/2,(e.min.z+e.max.z)/2],half:[(e.max.x-e.min.x)/2,(e.max.z-e.min.z)/2],top:e.max.y}}function Pp(i,e,t){let n=null,r=[],s=Cp(null),a="",o=null,l=!1,c={uPlateOn:{value:0},uPlateCenter:{value:new W},uPlateHalf:{value:new W},uPlateCorner:{value:0},uPlateFade:{value:0},uPlateFadeHeight:{value:4},uPlateShape:{value:1},uPlateContour:{value:null},uPlateSamples:{value:256}};function u(p){p.geometry&&(p.mesh.geometry=p.original,p.geometry.dispose(),p.geometry=null,p.positions=null)}function h(){r.forEach(u),o?.dispose(),o=null,c.uPlateContour.value=null,a="",t.sync?.()}function f(){if(l)return;let p=e.plate,v=p.on&&e.show.plate!==!1&&!!n;if(c.uPlateOn.value=v&&p.fade>0?1:0,c.uPlateCenter.value.fromArray(s.center),c.uPlateHalf.value.fromArray(s.half),c.uPlateFade.value=p.fade,c.uPlateFadeHeight.value=p.fadeHeight,!v){h();return}let b=JSON.stringify([p.shape,p.extendX,p.extendZ,p.corner,p.irregularity,p.lobes,p.rotation,p.seed,p.edgeBand]);if(a===b)return;let m=Tp(s,p),d=p.edgeBand,y=new A;for(let g of r){let x=g.bounds,M=s.center,_=s.half;if(x.min.x>M[0]-_[0]+d&&x.max.x<M[0]+_[0]-d&&x.min.z>M[1]-_[1]+d&&x.max.z<M[1]+_[1]-d){u(g);continue}g.geometry||(g.geometry=Ep(g.original,g.mesh.matrixWorld),g.positions=g.geometry.attributes.position.array.slice(),g.mesh.geometry=g.geometry);let E=g.mesh.matrixWorld.clone().invert(),P=g.geometry.attributes.position;for(let w=0;w<P.count;w++)y.fromArray(g.positions,w*3).applyMatrix4(g.mesh.matrixWorld),Ap(y,s,m,d).applyMatrix4(E),P.setXYZ(w,y.x,y.y,y.z);P.needsUpdate=!0,g.geometry.computeBoundingBox(),g.geometry.computeBoundingSphere()}o||(o=new _n(new Float32Array(256),256,1,$s,En),o.minFilter=o.magFilter=It,o.generateMipmaps=!1),m.forEach(([g,x],M)=>{o.image.data[M]=Math.hypot(g,x)}),o.needsUpdate=!0,c.uPlateContour.value=o,a=b,t.sync?.()}return{uniforms:c,get mesh(){return r.find(p=>p.geometry)?.mesh||null},get footprint(){return s},get affectedMeshes(){return r.filter(p=>p.geometry).length},sync:f,bindRoot(p){h(),n=p,r=[],s=Cp(n),n?.traverse(v=>{let b=Rp(v);b&&r.push({mesh:v,bounds:b,original:v.geometry,geometry:null,positions:null})}),f()},dispose(){l||(h(),r=[],n=null,l=!0)}}}var ju={on:!1,edgeBand:90,shape:"rounded",irregularity:.7,lobes:5,rotation:20,seed:1,extendX:65,extendZ:65,corner:48,fade:60,fadeHeight:4};function Yu(i,e={}){let t=structuredClone(i);if(t.plate&&typeof t.plate=="object"&&!Array.isArray(t.plate)){t.plate={...ju,...e.plate,...t.plate};for(let n of["depth","bevel","color","roughness","metalness"])delete t.plate[n]}return t}function Ku(i){if(!Object.hasOwn(i,"plate"))return;let e=i.plate,t=r=>{throw new TypeError(`Invalid value for \u201Cplate.${r}\u201D.`)};(!e||typeof e!="object"||Array.isArray(e))&&t("settings");let n={edgeBand:[15,200],extendX:[0,260],extendZ:[0,260],depth:[1,40],corner:[0,180],bevel:[0,15],fade:[0,180],fadeHeight:[1,20],roughness:[0,1],metalness:[0,1],irregularity:[0,1],lobes:[2,8],rotation:[-180,180],seed:[1,999]};for(let[r,s]of Object.entries(e))n[r]?(typeof s!="number"||!Number.isFinite(s)||s<n[r][0]||s>n[r][1]||["lobes","seed"].includes(r)&&!Number.isInteger(s))&&t(r):r==="shape"?["rounded","organic","oval"].includes(s)||t(r):r==="on"?typeof s!="boolean"&&t(r):r==="color"?(typeof s!="string"||!/^#[\da-f]{6}$/i.test(s))&&t(r):t(r)}var ia={on:!1,columns:18,rows:12,stagger:0,rotation:0,irregularity:0,mode:"mixed",coverage:.24,seed:41,opacity:.8,variation:.35,glassShare:.45,blur:16,refraction:12,dispersion:.12,tint:"#b8deff",tintAmount:.04,animate:!1,interval:8,transition:2,animationStyle:"smooth",glitchRate:24,glitchBlend:0,glitchShift:24,burstInterval:2,burstDuty:.3,exclude:!0,maskShape:"ellipse",maskInvert:!1,centerX:.5,centerY:.5,radiusX:.27,radiusY:.3,maskRotation:0,softness:.4,protection:1};function Zu(i,e={}){let t=structuredClone(i);return t.glassGrid&&typeof t.glassGrid=="object"&&!Array.isArray(t.glassGrid)&&(t.glassGrid={...ia,...e.glassGrid,...t.glassGrid}),t}function $u(i){if(!Object.hasOwn(i,"glassGrid"))return;let e=i.glassGrid,t=r=>{throw new TypeError(`Invalid value for \u201CglassGrid.${r}\u201D.`)};(!e||typeof e!="object"||Array.isArray(e))&&t("settings");let n={columns:[2,80],rows:[2,80],stagger:[0,1],rotation:[-90,90],irregularity:[0,1],coverage:[0,1],seed:[0,99999],opacity:[0,1],variation:[0,1],glassShare:[0,1],blur:[0,60],refraction:[0,60],dispersion:[0,1],tintAmount:[0,1],interval:[.02,60],transition:[0,10],glitchRate:[1,60],glitchBlend:[0,1],glitchShift:[0,120],burstInterval:[.2,10],burstDuty:[.05,1],centerX:[0,1],centerY:[0,1],radiusX:[.01,1],radiusY:[.01,1],maskRotation:[-180,180],softness:[0,1],protection:[0,1]};for(let[r,s]of Object.entries(e))Object.hasOwn(ia,r)||t(r),n[r]?(typeof s!="number"||!Number.isFinite(s)||s<n[r][0]||s>n[r][1]||["columns","rows","seed"].includes(r)&&!Number.isInteger(s))&&t(r):typeof ia[r]=="boolean"?typeof s!="boolean"&&t(r):r==="mode"?["blur","glass","mixed"].includes(s)||t(r):r==="animationStyle"?["smooth","glitch","bursts"].includes(s)||t(r):r==="maskShape"?["ellipse","rectangle"].includes(s)||t(r):(typeof s!="string"||!/^#[\da-f]{6}$/i.test(s))&&t(r)}var ra={on:!1,amount:1,style:"contrast",contrast:4,exposure:1.5,pivot:.22,threshold:.5,invert:!1,animate:!0,mode:"bursts",rate:18,chance:.75,seed:73,burstInterval:2,burstDuty:.3,tear:14,tearCoverage:.25,bands:32,respectExclusion:!1};function Ju(i,e={}){let t=structuredClone(i);return t.monochrome&&typeof t.monochrome=="object"&&!Array.isArray(t.monochrome)&&(t.monochrome={...ra,...e.monochrome,...t.monochrome}),t}function Qu(i){if(!Object.hasOwn(i,"monochrome"))return;let e=i.monochrome,t=r=>{throw new TypeError(`Invalid value for \u201Cmonochrome.${r}\u201D.`)};(!e||typeof e!="object"||Array.isArray(e))&&t("settings");let n={amount:[0,1],contrast:[1,12],exposure:[.1,5],pivot:[0,1],threshold:[0,1],rate:[1,60],chance:[0,1],seed:[0,99999],burstInterval:[.2,10],burstDuty:[.05,1],tear:[0,150],tearCoverage:[0,1],bands:[2,120]};for(let[r,s]of Object.entries(e))Object.hasOwn(ra,r)||t(r),n[r]?(typeof s!="number"||!Number.isFinite(s)||s<n[r][0]||s>n[r][1]||["bands","seed"].includes(r)&&!Number.isInteger(s))&&t(r):typeof ra[r]=="boolean"?typeof s!="boolean"&&t(r):r==="style"?["contrast","threshold"].includes(s)||t(r):r==="mode"&&(["continuous","random","bursts"].includes(s)||t(r))}var sa="varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",d_=`
uniform sampler2D tDiffuse;uniform vec2 uResolution,uCenter,uRadius;
uniform float uAmount,uActive,uContrast,uExposure,uPivot,uThreshold,uStyle,uInvert,uEpoch,uSeed,uTear,uTearCoverage,uBands;
uniform float uExclude,uMaskShape,uMaskInvert,uMaskRotation,uSoftness,uProtection;varying vec2 vUv;
float monoHash(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
void main(){
 vec4 source=texture2D(tDiffuse,vUv);float amount=uAmount*uActive;
 if(amount<=0.){gl_FragColor=source;return;}
 float aspect=uResolution.x/uResolution.y;
 if(uExclude>.5){
  vec2 m=(vUv-uCenter)*vec2(aspect,1.);float c=cos(uMaskRotation),s=sin(uMaskRotation);
  m=vec2(c*m.x-s*m.y,s*m.x+c*m.y)/(uRadius*vec2(aspect,1.));
  float d=uMaskShape>.5?max(abs(m.x),abs(m.y)):length(m);
  float protect=1.-smoothstep(1.,1.+max(.0001,uSoftness),d);
  if(uMaskInvert>.5)protect=smoothstep(max(0.,1.-uSoftness),1.,d);
  amount*=1.-protect*uProtection;
 }
 if(amount<=.00001){gl_FragColor=source;return;}
 float band=floor(vUv.y*uBands),selected=uTearCoverage<=0.?0.:step(monoHash(vec2(band+uSeed,uEpoch+17.3)),uTearCoverage);
 float shift=(monoHash(vec2(band+uEpoch*5.7,uSeed+41.1))-.5)*2.*uTear/1080./aspect*selected;
 vec2 uv=clamp(vUv+vec2(shift,0.),.5/uResolution,1.-.5/uResolution);
 vec3 color=texture2D(tDiffuse,uv).rgb;
 float value=clamp((dot(color,vec3(.2126,.7152,.0722))*uExposure-uPivot)*uContrast+uPivot,0.,1.);
 if(uStyle>.5)value=step(uThreshold,value);
 if(uInvert>.5)value=1.-value;
 gl_FragColor=vec4(mix(source.rgb,vec3(value),amount),source.a);
}`;function eh(i,e){let t=Math.floor(e*i.rate)%4096;if(i.mode==="continuous")return{epoch:t,active:1};if(i.mode==="bursts"&&e%i.burstInterval>=i.burstInterval*i.burstDuty)return{epoch:t,active:0};let n=Math.sin((t+1)*127.1+i.seed*311.7)*43758.5453,r=i.chance>0&&(t===0||n-Math.floor(n)<i.chance)?1:0;return{epoch:t,active:r}}var Yo=class extends Mt{constructor(e){super(),this.params=e,this.time=0;let t={tDiffuse:{value:null},uResolution:{value:new W(1,1)},uCenter:{value:new W},uRadius:{value:new W}};for(let n of["Amount","Active","Contrast","Exposure","Pivot","Threshold","Style","Invert","Epoch","Seed","Tear","TearCoverage","Bands","Exclude","MaskShape","MaskInvert","MaskRotation","Softness","Protection"])t["u"+n]={value:0};this.material=new We({name:"RealCity.MonochromeGlitch",uniforms:t,vertexShader:sa,fragmentShader:d_,toneMapped:!1,depthTest:!1,depthWrite:!1}),this.quad=new Lt(this.material),this.update(0)}setSize(e,t){this.material.uniforms.uResolution.value.set(e,t)}update(e){let t=this.params.monochrome,n=this.material.uniforms;if(this.enabled=t.on&&t.amount>0,!this.enabled)return;t.animate&&(this.time+=Math.max(0,e));for(let a of["amount","contrast","exposure","pivot","threshold","seed","tear","tearCoverage","bands"])n["u"+a[0].toUpperCase()+a.slice(1)].value=t[a];let r=eh(t,this.time);n.uEpoch.value=r.epoch,n.uActive.value=r.active,n.uStyle.value=+(t.style==="threshold"),n.uInvert.value=+t.invert;let s=this.params.glassGrid;n.uExclude.value=+(t.respectExclusion&&s.exclude),n.uCenter.value.set(s.centerX,1-s.centerY),n.uRadius.value.set(s.radiusX,s.radiusY),n.uMaskShape.value=+(s.maskShape==="rectangle"),n.uMaskInvert.value=+s.maskInvert,n.uMaskRotation.value=s.maskRotation*Math.PI/180,n.uSoftness.value=s.softness,n.uProtection.value=s.protection}render(e,t,n){this.material.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(this.renderToScreen?null:t),this.quad.render(e)}dispose(){this.material.dispose(),this.quad.dispose()}};var Ip={opacity:1,blackOpacity:1,whiteOpacity:1,opacityVariation:0,content:"solid",blend:"normal",shade:.15,contrast:1,saturation:1,distortion:0,blur:18,cutout:0,cutoutStyle:"squares",cutoutSize:6,edgeSoftness:0,outline:0,outlineWidth:2,highlightProtect:0,highlightThreshold:.6,shadowProtect:0,shadowThreshold:.15},aa={...Ip,content:"mono",shade:0,on:!1,direction:"horizontal",rows:36,segments:3,density:.35,thickness:.35,length:.8,lengthVariation:.65,whiteShare:.5,animate:!0,mode:"bursts",rate:24,chance:.9,seed:211,burstInterval:2,burstDuty:.3,respectExclusion:!1};var dM=Object.fromEntries(Object.entries({detail:{name:"Background B&W",patch:{content:"mono",opacity:1,shade:0,contrast:1}},soft:{name:"Soft ink",patch:{opacity:.45,blackOpacity:.55,whiteOpacity:.7,opacityVariation:.3,edgeSoftness:1}},glass:{name:"Clear glass",patch:{content:"glass",opacity:.8,shade:.12,distortion:18,blackOpacity:.8,whiteOpacity:.8}},frost:{name:"Frosted bars",patch:{content:"frost",opacity:.8,shade:.1,blur:18,edgeSoftness:3}},holes:{name:"Perforated ink",patch:{opacity:.7,cutout:.55,cutoutSize:6,highlightProtect:.6}},outline:{name:"Outlines",patch:{opacity:.7,outline:1,outlineWidth:2}},light:{name:"Light only",patch:{opacity:.45,blend:"screen",blackOpacity:0}},solid:{name:"Solid B&W",patch:{}}}).map(([i,e])=>[i,{name:e.name,patch:{...Ip,...e.patch,on:!0}}]));function th(i,e={}){let t=structuredClone(i);return t.glitchBars&&typeof t.glitchBars=="object"&&!Array.isArray(t.glitchBars)&&(t.glitchBars={...aa,...e.glitchBars,...t.glitchBars}),t}function nh(i){if(!Object.hasOwn(i,"glitchBars"))return;let e=i.glitchBars,t=r=>{throw new TypeError(`Invalid value for \u201CglitchBars.${r}\u201D.`)};(!e||typeof e!="object"||Array.isArray(e))&&t("settings");let n={opacity:[0,1],blackOpacity:[0,1],whiteOpacity:[0,1],opacityVariation:[0,1],shade:[0,1],contrast:[.2,4],saturation:[0,2],distortion:[0,100],blur:[0,60],cutout:[0,1],cutoutSize:[1,80],edgeSoftness:[0,40],outline:[0,1],outlineWidth:[.5,24],highlightProtect:[0,1],highlightThreshold:[0,1],shadowProtect:[0,1],shadowThreshold:[0,1],rows:[2,160],segments:[1,12],density:[0,1],thickness:[.02,1],length:[.02,1],lengthVariation:[0,1],whiteShare:[0,1],rate:[1,60],chance:[0,1],seed:[0,99999],burstInterval:[.2,10],burstDuty:[.05,1]};for(let[r,s]of Object.entries(e))Object.hasOwn(aa,r)||t(r),n[r]?(typeof s!="number"||!Number.isFinite(s)||s<n[r][0]||s>n[r][1]||["rows","segments","seed"].includes(r)&&!Number.isInteger(s))&&t(r):typeof aa[r]=="boolean"?typeof s!="boolean"&&t(r):r==="direction"?["horizontal","vertical"].includes(s)||t(r):r==="mode"?["continuous","random","bursts"].includes(s)||t(r):r==="content"?["solid","glass","frost","mono","invert"].includes(s)||t(r):r==="blend"?["normal","screen","multiply","overlay","softlight","difference"].includes(s)||t(r):r==="cutoutStyle"&&(["squares","scanlines"].includes(s)||t(r))}var Dp="varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",ih=`
uniform sampler2D tDiffuse;uniform vec2 uStep;varying vec2 vUv;
void main(){
 vec4 c=texture2D(tDiffuse,vUv)*.227027;
 c+=(texture2D(tDiffuse,vUv+uStep*1.384615)+texture2D(tDiffuse,vUv-uStep*1.384615))*.316216;
 c+=(texture2D(tDiffuse,vUv+uStep*3.230769)+texture2D(tDiffuse,vUv-uStep*3.230769))*.070270;
 gl_FragColor=c;
}`,f_=`
uniform sampler2D tDiffuse,tBlur;uniform vec2 uResolution,uCount,uCenter,uRadius;
uniform float uRotation,uStagger,uIrregularity,uSeed,uCoverage,uOpacity,uVariation,uGlassShare,uMode,uRefraction,uDispersion,uTintAmount;
uniform float uEpoch,uBlend,uGlitchShift,uActivity,uExclude,uMaskShape,uMaskInvert,uMaskRotation,uSoftness,uProtection;
uniform vec3 uTint;varying vec2 vUv;
float hash(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
vec2 rotate2(vec2 p,float a){float c=cos(a),s=sin(a);return vec2(c*p.x-s*p.y,s*p.x+c*p.y);}
float boundary(float id,float salt){return id+(hash(vec2(id,salt+uSeed))-.5)*.86*uIrregularity;}
// Neighboring cells use exactly the same boundaries: no lines, gaps or overlaps.
vec3 gridCell(float x,float salt){float i=floor(x);if(x<boundary(i,salt))i-=1.;else if(x>=boundary(i+1.,salt))i+=1.;float lo=boundary(i,salt),hi=boundary(i+1.,salt);return vec3(i,(x-lo)/(hi-lo),hi-lo);}
vec2 selection(vec2 id,float epoch){
 float selected=step(hash(id+vec2(uSeed+epoch*17.31,epoch*3.73)),uCoverage);
 float glass=uMode<.5?0.:uMode<1.5?1.:step(hash(id+vec2(73.7+uSeed,epoch+41.1)),uGlassShare);
 float strength=mix(1.,.35+.65*hash(id+vec2(91.3,uSeed+epoch)),uVariation)*selected;
 return vec2(strength*(1.-glass),strength*glass);
}
vec2 safeUv(vec2 uv){return clamp(uv,.5/uResolution,1.-.5/uResolution);}
void main(){
 vec4 original=texture2D(tDiffuse,vUv);
 if(uCoverage<=0.||uOpacity<=0.){gl_FragColor=original;return;}
 float aspect=uResolution.x/uResolution.y;
 vec2 grid=rotate2((vUv-.5)*vec2(aspect,1.),uRotation)*uCount/vec2(aspect,1.)+uCount*.5;
 vec3 row=gridCell(grid.y,9.1);grid.x+=mod(row.x,2.)*uStagger;
 vec3 col=gridCell(grid.x,37.7);vec2 id=vec2(col.x,row.x),local=vec2(col.y,row.y);
 vec2 weights=mix(selection(id,uEpoch),selection(id,uEpoch+1.),uBlend)*uOpacity*uActivity;
 if(uExclude>.5){
  vec2 m=rotate2((vUv-uCenter)*vec2(aspect,1.),uMaskRotation)/(uRadius*vec2(aspect,1.));
  float d=uMaskShape>.5?max(abs(m.x),abs(m.y)):length(m);
  float protect=1.-smoothstep(1.,1.+max(.0001,uSoftness),d);
  if(uMaskInvert>.5)protect=smoothstep(max(0.,1.-uSoftness),1.,d);
  weights*=1.-protect*uProtection;
 }
 if(weights.x+weights.y<.00001){gl_FragColor=original;return;}
 vec2 lens=(local*2.-1.)*(.35+.65*dot(local-.5,local-.5));
 lens+=vec2(hash(id+uSeed)-.5,hash(id+uSeed+63.1)-.5)*.35;
 vec2 shift=rotate2(lens,-uRotation)*uRefraction/1080./vec2(aspect,1.);
 vec2 jumpA=vec2(hash(id+vec2(uSeed+uEpoch*7.1,31.7)),hash(id+vec2(93.1,uSeed+uEpoch*3.7)))-.5;
 vec2 jumpB=vec2(hash(id+vec2(uSeed+(uEpoch+1.)*7.1,31.7)),hash(id+vec2(93.1,uSeed+(uEpoch+1.)*3.7)))-.5;
 vec2 jump=mix(jumpA,jumpB,uBlend)*vec2(2.,.18)*uGlitchShift/1080./vec2(aspect,1.);
 vec2 uv=safeUv(vUv+jump+shift);
 vec3 glass=texture2D(tDiffuse,uv).rgb;
 if(uDispersion>0.){glass.r=texture2D(tDiffuse,safeUv(vUv+jump+shift*(1.+uDispersion))).r;glass.b=texture2D(tDiffuse,safeUv(vUv+jump+shift*(1.-uDispersion))).b;}
 glass=mix(glass,uTint*dot(glass,vec3(.2126,.7152,.0722))*1.5,uTintAmount);
 vec3 blurred=texture2D(tBlur,safeUv(vUv+jump)).rgb;
 gl_FragColor=vec4(original.rgb*(1.-weights.x-weights.y)+blurred*weights.x+glass*weights.y,original.a);
}`;function p_(i,e){let t=i.animationStyle!=="smooth",n=t?e*i.glitchRate:e/i.interval,r=t?i.glitchBlend:Math.min(i.transition,i.interval)/i.interval,s=n-Math.floor(n),a=r>0?He.smoothstep((s-(1-r))/r,0,1):0,o=i.animationStyle==="bursts"&&e%i.burstInterval>=i.burstInterval*i.burstDuty?0:1;return{epoch:Math.floor(n)%4096,blend:a,activity:o,shift:t?i.glitchShift:0}}var Ko=class extends Mt{constructor(e){super(),this.params=e,this.time=0,this.width=1,this.height=1,this.targets=[];let t={tDiffuse:{value:null},tBlur:{value:null},uResolution:{value:new W(1,1)},uCount:{value:new W},uCenter:{value:new W},uRadius:{value:new W},uTint:{value:new ae}};for(let n of["Rotation","Stagger","Irregularity","Seed","Coverage","Opacity","Variation","GlassShare","Mode","Refraction","Dispersion","TintAmount","Epoch","Blend","GlitchShift","Activity","Exclude","MaskShape","MaskInvert","MaskRotation","Softness","Protection"])t["u"+n]={value:0};this.material=new We({name:"RealCity.GlassGrid",uniforms:t,vertexShader:Dp,fragmentShader:f_,toneMapped:!1,depthTest:!1,depthWrite:!1}),this.blurMaterial=new We({name:"RealCity.GridBlur",uniforms:{tDiffuse:{value:null},uStep:{value:new W}},vertexShader:Dp,fragmentShader:ih,toneMapped:!1,depthTest:!1,depthWrite:!1}),this.quad=new Lt(this.material),this.update(0)}releaseTargets(){this.targets.forEach(e=>e.dispose()),this.targets=[]}setSize(e,t){this.width=e,this.height=t,this.material.uniforms.uResolution.value.set(e,t),this.targets.forEach(n=>n.setSize(Math.max(1,Math.ceil(e/2)),Math.max(1,Math.ceil(t/2))))}update(e){let t=this.params.glassGrid;if(this.enabled=t.on&&t.coverage>0&&t.opacity>0,!this.enabled){this.releaseTargets();return}t.animate&&(this.time+=Math.max(0,e));let n=this.material.uniforms,r=Math.PI/180;for(let a of["stagger","irregularity","seed","coverage","opacity","variation","glassShare","refraction","dispersion","tintAmount","softness","protection"])n["u"+a[0].toUpperCase()+a.slice(1)].value=t[a];n.uRotation.value=t.rotation*r,n.uMaskRotation.value=t.maskRotation*r,n.uCount.value.set(t.columns,t.rows),n.uCenter.value.set(t.centerX,1-t.centerY),n.uRadius.value.set(t.radiusX,t.radiusY),n.uTint.value.set(t.tint).convertLinearToSRGB(),n.uMode.value={blur:0,glass:1,mixed:2}[t.mode],n.uExclude.value=+t.exclude,n.uMaskShape.value=+(t.maskShape==="rectangle"),n.uMaskInvert.value=+t.maskInvert;let s=p_(t,this.time);n.uEpoch.value=s.epoch,n.uBlend.value=s.blend,n.uActivity.value=s.activity,n.uGlitchShift.value=s.shift}render(e,t,n){let r=this.params.glassGrid,s=this.material.uniforms;if(s.tDiffuse.value=n.texture,s.tBlur.value=n.texture,r.blur>0&&r.mode!=="glass"){this.targets.length||(this.targets=Array.from({length:2},()=>new At(Math.max(1,Math.ceil(this.width/2)),Math.max(1,Math.ceil(this.height/2)),{type:Wt,depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!1})));let a=this.blurMaterial.uniforms;this.quad.material=this.blurMaterial;let o=r.blur/3.230769/1080;a.tDiffuse.value=n.texture,a.uStep.value.set(o*this.height/this.width,0),e.setRenderTarget(this.targets[0]),this.quad.render(e),a.tDiffuse.value=this.targets[0].texture,a.uStep.value.set(0,o),e.setRenderTarget(this.targets[1]),this.quad.render(e),s.tBlur.value=this.targets[1].texture}else this.releaseTargets();this.quad.material=this.material,e.setRenderTarget(this.renderToScreen?null:t),this.quad.render(e)}dispose(){this.releaseTargets(),this.material.dispose(),this.blurMaterial.dispose(),this.quad.dispose()}};var Lp=sa,m_=`
uniform sampler2D tDiffuse,tBlur;uniform vec2 uResolution,uCenter,uRadius;
uniform float uOpacity,uActive,uVertical,uRows,uSegments,uDensity,uThickness,uLength,uLengthVariation,uWhiteShare,uEpoch,uSeed;
uniform float uBlackOpacity,uWhiteOpacity,uOpacityVariation,uContent,uBlend,uShade,uContrast,uSaturation,uDistortion;
uniform float uCutout,uCutoutStyle,uCutoutSize,uEdgeSoftness,uOutline,uOutlineWidth,uHighlightProtect,uHighlightThreshold,uShadowProtect,uShadowThreshold;
uniform float uExclude,uMaskShape,uMaskInvert,uMaskRotation,uSoftness,uProtection;varying vec2 vUv;
float barHash(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
vec2 safeBarUv(vec2 uv){return clamp(uv,.5/uResolution,1.-.5/uResolution);}
vec3 barBlend(vec3 b,vec3 s){
 if(uBlend<.5)return s;
 if(uBlend<1.5)return 1.-(1.-b)*(1.-s);
 if(uBlend<2.5)return b*s;
 if(uBlend<3.5)return mix(2.*b*s,1.-2.*(1.-b)*(1.-s),step(vec3(.5),b));
 if(uBlend<4.5){vec3 d=mix(((16.*b-12.)*b+4.)*b,sqrt(b),step(vec3(.25),b));return mix(b-(1.-2.*s)*b*(1.-b),b+(2.*s-1.)*(d-b),step(vec3(.5),s));}
 return abs(b-s);
}
void main(){
 vec4 source=texture2D(tDiffuse,vUv);float amount=uOpacity*uActive;
 if(amount<=0.||uDensity<=0.){gl_FragColor=source;return;}
 vec2 axis=uVertical>.5?vUv.yx:vUv;
 vec2 grid=axis*vec2(uSegments,uRows),cell=floor(grid),local=fract(grid);
 vec2 key=cell+vec2(uSeed*.17+uEpoch*7.13,uSeed*.31+uEpoch*3.71);
 if(barHash(key)>=uDensity){gl_FragColor=source;return;}
 float len=uLength*(1.-uLengthVariation*barHash(key+19.7));
 float startX=barHash(key+37.1)*(1.-len),startY=barHash(key+51.3)*(1.-uThickness);
 if(local.x<startX||local.x>startX+len||local.y<startY||local.y>startY+uThickness){gl_FragColor=source;return;}
 float value=barHash(key+83.9)<uWhiteShare?1.:0.;
 bool monochrome=uContent>2.5&&uContent<3.5;
 amount*=(monochrome?1.:mix(uBlackOpacity,uWhiteOpacity,value))*(1.-uOpacityVariation*barHash(key+101.7));
 vec2 axisResolution=uVertical>.5?uResolution.yx:uResolution;
 vec2 edge=min(local-vec2(startX,startY),vec2(startX+len,startY+uThickness)-local)*axisResolution/vec2(uSegments,uRows)*1080./uResolution.y;
 float edgeDistance=min(edge.x,edge.y);
 if(uEdgeSoftness>0.)amount*=smoothstep(0.,uEdgeSoftness,edgeDistance);
 if(uOutline>0.)amount*=mix(1.,1.-smoothstep(uOutlineWidth,uOutlineWidth+.5,edgeDistance),uOutline);
 if(uCutout>0.){
  vec2 hole=axis*axisResolution*1080./uResolution.y/max(1.,uCutoutSize);
  float sampleValue=uCutoutStyle>.5?fract(hole.y):barHash(floor(hole)+vec2(uSeed,31.7));
  if(uCutout>=1.||sampleValue<uCutout){gl_FragColor=source;return;}
 }
 float sourceLuma=dot(source.rgb,vec3(.2126,.7152,.0722));
 amount*=1.-uHighlightProtect*smoothstep(uHighlightThreshold,uHighlightThreshold+.15,sourceLuma);
 amount*=1.-uShadowProtect*(1.-smoothstep(uShadowThreshold-.15,uShadowThreshold,sourceLuma));
 if(uExclude>.5){
  float aspect=uResolution.x/uResolution.y;
  vec2 m=(vUv-uCenter)*vec2(aspect,1.);float c=cos(uMaskRotation),s=sin(uMaskRotation);
  m=vec2(c*m.x-s*m.y,s*m.x+c*m.y)/(uRadius*vec2(aspect,1.));
  float d=uMaskShape>.5?max(abs(m.x),abs(m.y)):length(m);
  float protect=1.-smoothstep(1.,1.+max(.0001,uSoftness),d);
  if(uMaskInvert>.5)protect=smoothstep(max(0.,1.-uSoftness),1.,d);
  amount*=1.-protect*uProtection;
 }
 if(amount<=0.){gl_FragColor=source;return;}
 vec3 content=vec3(value);
 if(uContent>.5){
  vec2 shift=vec2((barHash(key+113.7)-.5)*2.,(barHash(key+139.1)-.5)*.2)*uDistortion;
  if(uVertical>.5)shift=shift.yx;
  vec2 uv=safeBarUv(vUv+shift/1080./vec2(uResolution.x/uResolution.y,1.));
  content=uContent>1.5&&uContent<2.5?texture2D(tBlur,uv).rgb:texture2D(tDiffuse,uv).rgb;
  if(uContent>3.5)content=1.-content;
  float luma=dot(content,vec3(.2126,.7152,.0722));
  content=mix(vec3(luma),content,uContent>2.5&&uContent<3.5?0.:uSaturation);
  content=clamp((content-.5)*uContrast+.5,0.,1.);
  if(!monochrome)content=mix(content,vec3(value),uShade);
 }
 gl_FragColor=vec4(mix(source.rgb,monochrome?content:barBlend(source.rgb,content),amount),source.a);
}`,Zo=class extends Mt{constructor(e){super(),this.params=e,this.time=0,this.width=1,this.height=1,this.targets=[];let t={tDiffuse:{value:null},tBlur:{value:null},uResolution:{value:new W(1,1)},uCenter:{value:new W},uRadius:{value:new W}};for(let n of["Opacity","Active","Vertical","Rows","Segments","Density","Thickness","Length","LengthVariation","WhiteShare","Epoch","Seed","Exclude","MaskShape","MaskInvert","MaskRotation","Softness","Protection","BlackOpacity","WhiteOpacity","OpacityVariation","Content","Blend","Shade","Contrast","Saturation","Distortion","Cutout","CutoutStyle","CutoutSize","EdgeSoftness","Outline","OutlineWidth","HighlightProtect","HighlightThreshold","ShadowProtect","ShadowThreshold"])t["u"+n]={value:0};this.material=new We({name:"RealCity.GlitchBars",uniforms:t,vertexShader:Lp,fragmentShader:m_,toneMapped:!1,depthTest:!1,depthWrite:!1}),this.blurMaterial=new We({name:"RealCity.BarBlur",uniforms:{tDiffuse:{value:null},uStep:{value:new W}},vertexShader:Lp,fragmentShader:ih,toneMapped:!1,depthTest:!1,depthWrite:!1}),this.quad=new Lt(this.material),this.update(0)}releaseTargets(){this.targets.forEach(e=>e.dispose()),this.targets=[]}setSize(e,t){this.width=e,this.height=t,this.material.uniforms.uResolution.value.set(e,t),this.targets.forEach(n=>n.setSize(Math.max(1,Math.ceil(e/2)),Math.max(1,Math.ceil(t/2))))}update(e){let t=this.params.glitchBars,n=this.material.uniforms;if(this.enabled=t.on&&t.opacity>0&&t.density>0&&t.cutout<1&&(t.content==="mono"||t.blackOpacity>0||t.whiteOpacity>0),(!this.enabled||t.content!=="frost"||t.blur<=0)&&this.releaseTargets(),!this.enabled)return;t.animate&&(this.time+=Math.max(0,e));for(let a of["opacity","rows","segments","density","thickness","length","lengthVariation","whiteShare","seed","blackOpacity","whiteOpacity","opacityVariation","shade","contrast","saturation","distortion","cutout","cutoutSize","edgeSoftness","outline","outlineWidth","highlightProtect","highlightThreshold","shadowProtect","shadowThreshold"])n["u"+a[0].toUpperCase()+a.slice(1)].value=t[a];n.uContent.value={solid:0,glass:1,frost:2,mono:3,invert:4}[t.content],n.uBlend.value={normal:0,screen:1,multiply:2,overlay:3,softlight:4,difference:5}[t.blend],n.uCutoutStyle.value=+(t.cutoutStyle==="scanlines");let r=eh(t,this.time);n.uEpoch.value=r.epoch,n.uActive.value=r.active,n.uVertical.value=+(t.direction==="vertical");let s=this.params.glassGrid;n.uExclude.value=+(t.respectExclusion&&s.exclude),n.uCenter.value.set(s.centerX,1-s.centerY),n.uRadius.value.set(s.radiusX,s.radiusY),n.uMaskShape.value=+(s.maskShape==="rectangle"),n.uMaskInvert.value=+s.maskInvert,n.uMaskRotation.value=s.maskRotation*Math.PI/180,n.uSoftness.value=s.softness,n.uProtection.value=s.protection}render(e,t,n){let r=this.params.glitchBars,s=this.material.uniforms;if(s.tDiffuse.value=n.texture,s.tBlur.value=n.texture,r.content==="frost"&&r.blur>0&&s.uActive.value>0){this.targets.length||(this.targets=Array.from({length:2},()=>new At(Math.max(1,Math.ceil(this.width/2)),Math.max(1,Math.ceil(this.height/2)),{type:Wt,depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!1})));let a=this.blurMaterial.uniforms,o=r.blur/3.230769/1080;this.quad.material=this.blurMaterial,a.tDiffuse.value=n.texture,a.uStep.value.set(o*this.height/this.width,0),e.setRenderTarget(this.targets[0]),this.quad.render(e),a.tDiffuse.value=this.targets[0].texture,a.uStep.value.set(0,o),e.setRenderTarget(this.targets[1]),this.quad.render(e),s.tBlur.value=this.targets[1].texture}this.quad.material=this.material,e.setRenderTarget(this.renderToScreen?null:t),this.quad.render(e)}dispose(){this.releaseTargets(),this.material.dispose(),this.blurMaterial.dispose(),this.quad.dispose()}};var oa={on:!1,count:140,width:3,height:2,sizeVariation:.45,opacity:.9,color:"#ffffff",accent:"#62d9ff",accentShare:.25,seed:317,animate:!0,speed:1,enter:2.6,hold:1.2,exit:2.2,gap:.55,ramp:.85,flickerRate:1,travel:60,direction:"right",relocate:!0,region:"screen",centerX:.5,centerY:.5,regionWidth:.7,regionHeight:.55};function rh(i,e={}){let t=structuredClone(i);return t.pixelFlicker&&typeof t.pixelFlicker=="object"&&!Array.isArray(t.pixelFlicker)&&(t.pixelFlicker={...oa,...e.pixelFlicker,...t.pixelFlicker}),t}function sh(i){if(!Object.hasOwn(i,"pixelFlicker"))return;let e=i.pixelFlicker,t=r=>{throw new TypeError(`Invalid value for \u201CpixelFlicker.${r}\u201D.`)};(!e||typeof e!="object"||Array.isArray(e))&&t("settings");let n={count:[0,2e3],width:[1,32],height:[1,32],sizeVariation:[0,1],opacity:[0,1],accentShare:[0,1],seed:[0,99999],speed:[.1,8],enter:[.05,10],hold:[0,10],exit:[.05,10],gap:[0,10],ramp:[0,1],flickerRate:[.1,4],travel:[0,500],centerX:[0,1],centerY:[0,1],regionWidth:[.02,1],regionHeight:[.02,1]};for(let[r,s]of Object.entries(e))Object.hasOwn(oa,r)||t(r),n[r]?(typeof s!="number"||!Number.isFinite(s)||s<n[r][0]||s>n[r][1]||["count","seed"].includes(r)&&!Number.isInteger(s))&&t(r):typeof oa[r]=="boolean"?typeof s!="boolean"&&t(r):r==="direction"?["right","left","up","down","random","still"].includes(s)||t(r):r==="region"?["screen","rectangle","ellipse"].includes(s)||t(r):(r==="color"||r==="accent")&&(typeof s!="string"||!/^#[\da-f]{6}$/i.test(s))&&t(r)}var Op=i=>i-Math.floor(i),g_=i=>Math.max(0,Math.min(1,i)),Up=i=>(i=g_(i),i*i*(3-2*i)),os=i=>Op(Math.sin(i*127.1+311.7)*43758.5453),$o=i=>i.enter+i.hold+i.exit+i.gap;function v_(i,e){let t=(e%$o(i)+$o(i))%$o(i),n,r,s;if(t<i.enter)n="in",r=t/i.enter,s=i.enter;else{if(t<i.enter+i.hold)return{phase:"hold",visible:!0,offset:0};if(t<i.enter+i.hold+i.exit)n="out",r=(t-i.enter-i.hold)/i.exit,s=i.exit;else return{phase:"gap",visible:!1,offset:1}}let a=(1-i.ramp)*r+i.ramp*r*r*r*(r*(r*6-15)+10),o=n==="in"?Up(r/.92):1-Up(r/.94),l=s*(.7*r+14/3*r*r*r)*i.flickerRate;return{phase:n,visible:o>=1||o>0&&Op(l)<o,offset:n==="in"?a-1:a}}var b_=`
attribute vec2 aCenter,aSize;attribute float aGate,aAccent;
uniform vec2 uResolution;varying float vGate,vAccent;
void main(){
 vec2 uv=aCenter+position.xy*aSize/uResolution;
 gl_Position=vec4(uv*2.-1.,0.,1.);vGate=aGate;vAccent=aAccent;
}`,x_=`
uniform vec2 uResolution,uCenter,uRegionSize;uniform vec3 uColor,uAccent;
uniform float uOpacity,uRegion;varying float vGate,vAccent;
void main(){
 if(vGate<.5)discard;
 if(uRegion>.5){vec2 local=(gl_FragCoord.xy/uResolution-uCenter)/(uRegionSize*.5);float d=uRegion>1.5?length(local):max(abs(local.x),abs(local.y));if(d>1.)discard;}
 gl_FragColor=vec4(mix(uColor,uAccent,vAccent),uOpacity);
}`,Jo=class extends Mt{constructor(e){super(),this.params=e,this.time=0,this.resolution=new W(1,1),this.signature="",this.copyMaterial=new We({name:"RealCity.PixelCopy",vertexShader:sa,fragmentShader:"uniform sampler2D tDiffuse;varying vec2 vUv;void main(){gl_FragColor=texture2D(tDiffuse,vUv);}",uniforms:{tDiffuse:{value:null}},toneMapped:!1,depthTest:!1,depthWrite:!1}),this.quad=new Lt(this.copyMaterial),this.material=new We({name:"RealCity.PixelFlicker",vertexShader:b_,fragmentShader:x_,uniforms:{uResolution:{value:this.resolution},uCenter:{value:new W},uRegionSize:{value:new W},uColor:{value:new ae},uAccent:{value:new ae},uOpacity:{value:1},uRegion:{value:0}},toneMapped:!1,depthTest:!1,depthWrite:!1,transparent:!0,blending:Ys,blendEquation:xn,blendSrc:Rs,blendDst:Ps,blendSrcAlpha:Xi,blendDstAlpha:mu}),this.geometry=new ns,this.geometry.setIndex([0,1,2,0,2,3]),this.geometry.setAttribute("position",new st([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3)),this.mesh=new lt(this.geometry,this.material),this.mesh.frustumCulled=!1,this.scene=new Bi,this.scene.add(this.mesh),this.camera=new Wr,this.update(0)}setSize(e,t){this.resolution.set(e,t),this.update(0)}update(e){let t=this.params.pixelFlicker;if(this.enabled=t.on&&t.count>0&&t.opacity>0,!this.enabled)return;if(t.animate&&(this.time+=Math.max(0,e)*t.speed),this.signature!==`${t.count}:${t.seed}`){if(this.signature=`${t.count}:${t.seed}`,this.geometry.attributes.aCenter?.count!==t.count){this.geometry.dispose();for(let[o,l]of[["aCenter",2],["aSize",2],["aGate",1],["aAccent",1]])this.geometry.setAttribute(o,new Gn(new Float32Array(t.count*l),l).setUsage(rs))}this.geometry.instanceCount=t.count,this.particles=Array.from({length:t.count},(o,l)=>({key:l+1+t.seed*.173,phase:os(l+1+t.seed*.71),cycle:-1}))}let n=this.material.uniforms;n.uColor.value.set(t.color).convertLinearToSRGB(),n.uAccent.value.set(t.accent).convertLinearToSRGB(),n.uOpacity.value=t.opacity,n.uRegion.value={screen:0,rectangle:1,ellipse:2}[t.region],n.uCenter.value.set(t.centerX,1-t.centerY),n.uRegionSize.value.set(t.regionWidth,t.regionHeight);let r=this.geometry.attributes,s=$o(t),a=this.resolution.y/1080;this.particles.forEach((o,l)=>{let c=this.time+o.phase*s,u=t.relocate?Math.floor(c/s):0;if(o.cycle!==u){o.cycle=u;let y=o.key+u*83.1;o.x=os(y),o.y=os(y+17.3),o.size=os(y+29.1),o.accent=os(y+43.9),o.angle=os(y+57.7)*Math.PI*2}let h=o.x,f=o.y;if(t.region==="ellipse"){let y=h*Math.PI*2,g=Math.sqrt(f);h=t.centerX+Math.cos(y)*g*t.regionWidth*.5,f=1-t.centerY+Math.sin(y)*g*t.regionHeight*.5}else t.region==="rectangle"&&(h=t.centerX+(h-.5)*t.regionWidth,f=1-t.centerY+(f-.5)*t.regionHeight);let p=v_(t,c),v=p.offset*t.travel*a,b={right:[1,0],left:[-1,0],up:[0,1],down:[0,-1],still:[0,0]}[t.direction]||[Math.cos(o.angle),Math.sin(o.angle)],m=Math.max(1,Math.round(t.width*(1-t.sizeVariation*o.size)*a)),d=Math.max(1,Math.round(t.height*(1-t.sizeVariation*o.size)*a));r.aCenter.setXY(l,(Math.round(h*this.resolution.x+b[0]*v-m*.5)+m*.5)/this.resolution.x,(Math.round(f*this.resolution.y+b[1]*v-d*.5)+d*.5)/this.resolution.y),r.aSize.setXY(l,m,d),r.aGate.setX(l,+p.visible),r.aAccent.setX(l,+(o.accent<t.accentShare))});for(let o of["aCenter","aSize","aGate","aAccent"])r[o].needsUpdate=!0}render(e,t,n){this.copyMaterial.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(this.renderToScreen?null:t),this.quad.render(e);let r=e.autoClear;e.autoClear=!1;try{e.render(this.scene,this.camera)}finally{e.autoClear=r}}dispose(){this.geometry.dispose(),this.material.dispose(),this.copyMaterial.dispose(),this.quad.dispose()}};var y_=`uniform sampler2D tDiffuse;uniform vec2 uResolution;uniform float uAmount,uSize,uFrame;varying vec2 vUv;
float grainHash(vec2 p){vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));q+=dot(q,q.yxz+33.33);return fract((q.x+q.y)*q.z);}
float grainNoise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);return mix(mix(grainHash(i),grainHash(i+vec2(1,0)),f.x),mix(grainHash(i+vec2(0,1)),grainHash(i+vec2(1)),f.x),f.y)-.5;}
void main(){
 vec4 source=texture2D(tDiffuse,vUv);float luminance=dot(source.rgb,vec3(.2126,.7152,.0722));
 vec2 cell=vUv*uResolution/max(.5,uSize);vec2 seed=vec2(uFrame*13.17,uFrame*7.73);
 // Two soft scales produce fine emulsion-like texture without square cells.
 float grain=(grainNoise(cell+seed)*.82+grainNoise(cell*.53+seed+vec2(31.7,87.1))*.18)*2.1;
 float response=smoothstep(.004,.065,luminance)*(1.0-smoothstep(.55,.98,luminance));
 gl_FragColor=vec4(clamp(source.rgb+vec3(grain*uAmount*response),0.0,1.0),source.a);
}`,Qo=class extends Mt{constructor(e){super(),this.params=e,this.time=0,this.material=new We({name:"RealCity.FilmGrain",toneMapped:!1,depthTest:!1,depthWrite:!1,uniforms:{tDiffuse:{value:null},uResolution:{value:new W(1,1)},uAmount:{value:0},uSize:{value:1.15},uFrame:{value:0}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.0,1.0);}",fragmentShader:y_}),this.quad=new Lt(this.material),this.update(0)}setSize(e,t){this.material.uniforms.uResolution.value.set(e,t)}update(e){let t=this.params;this.enabled=t.grain>0,t.grainAnimate&&(this.time+=e);let n=this.material.uniforms;n.uAmount.value=t.grain,n.uSize.value=t.grainSize,n.uFrame.value=t.grainAnimate?Math.floor(this.time*24):0}render(e,t,n){this.material.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(this.renderToScreen?null:t),this.quad.render(e)}dispose(){this.material.dispose(),this.quad.dispose()}};var Fp=`
uniform vec3 uUpperColor,uIntroUpperColor;
uniform vec4 uFogAppearance,uFogStructure,uIntroAppearance,uIntroStructure;
uniform float uIntroPatch,uIntroTime,uFogLightCount;
uniform vec4 uFogLightPosition[6],uFogLightColor[6],uFogLightDirection[6];
uniform sampler2D uFogNoise;
uniform vec4 uFogTexture,uIntroTexture;
float fogNoise(vec3 p){
 vec3 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);
 vec2 rg=texture2D(uFogNoise,(i.xy+vec2(37.0,17.0)*i.z+f.xy+.5)/128.0).rg;
 return mix(rg.x,rg.y,f.z);
}
// texture: coverage, density contrast, turbulence, wispy detail.
float fogCloud(vec3 world,float scale,float time,float wind,vec4 textureStyle,float stepLength){
 vec3 p=(world-vec3(cos(wind)*time*18.0,time*2.0,sin(wind)*time*18.0))/max(scale,1.0);
 vec3 warp=vec3(fogNoise(p*.63),fogNoise(p*.63+vec3(7,19,3)),fogNoise(p*.63+vec3(23,5,11)))-.5;
 // The different vertical and horizontal scales stretch turbulence into
 // flowing filaments instead of a collection of round cloud blobs.
 vec3 q=p+warp*textureStyle.z*2.8;
 float broad=fogNoise(q*.82)*.74+fogNoise(q*1.77+vec3(5,17,9))*.26;
 float threshold=mix(.72,.2,textureStyle.x);
 float banks=smoothstep(threshold-.12,threshold+.14,broad);
 // Do not sample wisps finer than the march can resolve: this avoids crawling
 // edges when pulling out from the billboard into the full city.
 float detail=textureStyle.w*(1.0-smoothstep(.1,.38,stepLength/max(scale,1.0)));
 vec3 flow=q*vec3(1.5,4.8,1.5)+warp.yzx*textureStyle.z*1.7;
 float wisps=fogNoise(flow+vec3(time*.13,3,8))*.7+fogNoise(flow*2.03+vec3(9,1,-time*.09))*.3;
 float erosion=detail>0.0?fogNoise(q*5.3+vec3(13,7,-time*.11)):0.0;
 // Erode the bank boundary itself, not just its brightness. This produces
 // ragged, translucent edges and nested holes which survive integration.
 float frayed=clamp(banks-(1.0-wisps)*detail*.38,0.0,1.0);
 float body=pow(frayed,max(.5,textureStyle.y))*3.8;
 return body*mix(1.0,.35+wisps*1.25+erosion*.4,detail)+.035*pow(wisps,3.0);
}
float fogVariation(float amount){return 1.0-pow(1.0-clamp(amount,0.0,1.0),3.0);}
vec3 fogLighting(vec3 world,vec3 ray,float reach){
 vec3 light=vec3(0.0);
 for(int j=0;j<6;j++){
  if(float(j)>=uFogLightCount)break;
  vec3 delta=uFogLightPosition[j].xyz-world;float d=length(delta),r=max(1.0,uFogLightPosition[j].w*reach);if(d>=r)continue;
  float falloff=1.0-smoothstep(0.0,r,d);falloff*=falloff;
  vec3 direction=delta/max(d,.001);float cone=1.0;
  if(uFogLightDirection[j].w>0.0)cone=smoothstep(uFogLightDirection[j].w,min(.9999,uFogLightDirection[j].w+.12),dot(-direction,uFogLightDirection[j].xyz));
  float forward=.65+.75*pow(max(0.0,dot(ray,direction)),3.0);
  light+=uFogLightColor[j].rgb*uFogLightColor[j].w*falloff*forward*cone;
 }
 return light;
}
// Front-to-back scattering accumulates only up to the first visible surface.
// appearance: illumination, practical-light scatter, front clearing, upper mist.
// structure: cloud size, wind direction, light reach, sample count.
vec3 cityMist(vec3 source,vec3 ray,float entry,float exit){
 if(uDensity<=0.0||exit<=entry)return source;
 float count=clamp(uFogStructure.w,8.0,24.0),stepLength=(exit-entry)/count,transmission=1.0;vec3 scattered=vec3(0.0);
 for(int i=0;i<24;i++){
  if(float(i)>=count)break;
  float t=entry+(float(i)+.5)*stepLength;vec3 world=uEye+ray*t,q=world-uCenter;float h=clamp(q.y/uHeight,0.0,1.0);
  float low=exp(-h*uFalloff),loft=exp(-pow((h-.46)/.24,2.0));
  float vertical=mix(low,low*.45+loft*.7,uFogAppearance.w)*(1.0-smoothstep(.72,1.0,h));
  float edge=1.0-smoothstep(.6,1.0,length(q.xz)/uRadius);
  float cloud=uPatch>0.0?mix(1.0,fogCloud(world,uFogStructure.x,uTime,uFogStructure.y,uFogTexture,stepLength),fogVariation(uPatch)):1.0;
  float clearing=mix(1.0,smoothstep(0.0,max(1.0,uRadius*.65),t-entry),uFogAppearance.z);
  float density=vertical*edge*cloud*clearing;
  float alpha=1.0-exp(-density*uDensity*stepLength/160.0);
  vec3 tint=mix(uColor,uUpperColor,smoothstep(.12,.9,h))*uFogAppearance.x;
  if(uFogAppearance.y>0.0)tint+=fogLighting(world,ray,uFogStructure.z)*uFogAppearance.y;
  scattered+=transmission*alpha*tint;transmission*=1.0-alpha;
 }
 return source*transmission+scattered;
}
vec3 openingMist(vec3 source,vec3 ray,float entry,float exit){
 if(uIntroDensity<=0.0||uIntroWeight<=0.0||exit<=entry)return source;
 float count=clamp(uIntroStructure.w,8.0,24.0),stepLength=(exit-entry)/count,transmission=1.0;vec3 scattered=vec3(0.0);
 for(int i=0;i<24;i++){
  if(float(i)>=count)break;
  float t=entry+(float(i)+.5)*stepLength;vec3 world=uEye+ray*t,q=(world-uIntroCenter)/uIntroRadii;
  float density=pow(max(0.0,1.0-dot(q,q)),uIntroFalloff);
  if(uIntroPatch>0.0)density*=mix(1.0,fogCloud(world,uIntroStructure.x,uIntroTime,uIntroStructure.y,uIntroTexture,stepLength),fogVariation(uIntroPatch));
  density*=mix(1.0,smoothstep(0.0,max(1.0,uIntroRadii.x*.5),t-entry),uIntroAppearance.z);
  float alpha=1.0-exp(-density*uIntroDensity*uIntroWeight*stepLength/45.0);
  vec3 tint=mix(uIntroColor,uIntroUpperColor,smoothstep(-.25,1.0,q.y))*uIntroAppearance.x;
  if(uIntroAppearance.y>0.0)tint+=fogLighting(world,ray,uIntroStructure.z)*uIntroAppearance.y;
  scattered+=transmission*alpha*tint;transmission*=1.0-alpha;
 }
 return source*transmission+scattered;
}
`;function Np(){let e=new Uint8Array(16384),t=new Uint8Array(16384*4),n=271828;for(let s=0;s<e.length;s++)n=Math.imul(n,1664525)+1013904223>>>0,e[s]=n>>>24;for(let s=0;s<128;s++)for(let a=0;a<128;a++){let o=(s*128+a)*4;t[o]=e[s*128+a],t[o+1]=e[(s+17)%128*128+(a+37)%128],t[o+3]=255}let r=new _n(t,128,128,on);return r.name="RealCity.FogNoise",r.wrapS=r.wrapT=Gt,r.minFilter=r.magFilter=an,r.generateMipmaps=!1,r.needsUpdate=!0,r}function Bp(i=[],e=null,t={},n=""){let r=[];for(let s of i)!(s.isPointLight||s.isSpotLight)||!s.visible||s.intensity<=0||r.push({object:s,color:s.color,strength:Math.min(2,Math.sqrt(s.intensity/8e4)),reach:He.clamp((s.distance||420)*.32,35,250),target:s.isSpotLight?s.target:null,cone:s.isSpotLight?Math.cos(s.angle):0});if(t.billboardsEnabled&&t.billboardBrightness>0)for(let s of e?.records.values()||[]){let a=s.settings;!a.on||a.brightness<=0||r.push({object:s.screen,color:new ae(a.accent).lerp(new ae(a.textColor),.3),strength:Math.min(2,a.brightness*t.billboardBrightness*.4),reach:He.clamp(Math.max(a.width,a.height)*1.6,30,160),priority:a.id===n?10:0})}return r.sort((s,a)=>(a.priority||0)+a.strength-((s.priority||0)+s.strength)).slice(0,6)}var el=class extends Mt{constructor(e,t,n={},r={}){super(),this.camera=e,this.params=t,this.time=0,this.lightSources=[],this.lightTarget=new A,this.noise=Np(),this.material=new We({depthWrite:!1,depthTest:!1,toneMapped:!1,uniforms:{tDiffuse:{value:null},tDepth:{value:null},uInverseProjection:{value:e.projectionMatrixInverse},uWorld:{value:e.matrixWorld},uEye:{value:new A},uColor:{value:new ae},uCenter:{value:new A},uRadius:{value:360},uHeight:{value:95},uDensity:{value:.38},uFalloff:{value:2},uPatch:{value:.45},uTime:{value:0},uFogNoise:{value:this.noise},uFogTexture:{value:new Xe(.58,1.6,.6,.55)},uIntroTexture:{value:new Xe(.58,1.6,.6,.55)},uUpperColor:{value:new ae},uFogAppearance:{value:new Xe(1.4,.65,.55,.3)},uFogStructure:{value:new Xe(90,-.436,1,16)},uIntroUpperColor:{value:new ae},uIntroAppearance:{value:new Xe(1.4,.65,.3,0)},uIntroStructure:{value:new Xe(45,-.436,1,16)},uIntroPatch:{value:.5},uIntroTime:{value:0},uFogLightCount:{value:0},uFogLightPosition:{value:Array.from({length:6},()=>new Xe)},uFogLightColor:{value:Array.from({length:6},()=>new Xe)},uFogLightDirection:{value:Array.from({length:6},()=>new Xe)},uIntroDensity:{value:0},uIntroWeight:{value:0},uIntroCenter:{value:new A},uIntroRadii:{value:new A(65,35,65)},uIntroColor:{value:new ae},uIntroFalloff:{value:1.5},uPlateShape:{value:0},uPlateContour:{value:null},uPlateSamples:{value:256},uPlateOn:{value:0},uPlateCenter:{value:new W},uPlateHalf:{value:new W(360,360)},uPlateCorner:{value:0},uPlateFade:{value:0},uPlateFadeHeight:{value:4},...n,uBgTop:r.uTop||{value:new ae(t.bgTop)},uBgBottom:r.uBottom||{value:new ae(t.bgBottom)},uBgSolid:r.uSolid||{value:new ae(t.bg)},uBgHorizon:r.uHorizon||{value:new ae(t.horizonColor)},uBgMode:r.uMode||{value:0},uBgGlow:r.uGlow||{value:0},uBgHeight:r.uHeight||{value:.5},uBgWidth:r.uWidth||{value:.24},uBgRes:r.uRes||{value:new W(1,1)}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.0,1.0);}",fragmentShader:`uniform sampler2D tDiffuse,tDepth;uniform mat4 uInverseProjection,uWorld;uniform vec3 uEye,uCenter,uColor;uniform float uRadius,uHeight,uDensity,uFalloff,uPatch,uTime;varying vec2 vUv;
uniform vec3 uIntroCenter,uIntroRadii,uIntroColor;uniform float uIntroDensity,uIntroWeight,uIntroFalloff;
uniform sampler2D uPlateContour;uniform float uPlateShape,uPlateSamples;
uniform float uPlateOn,uPlateCorner,uPlateFade,uPlateFadeHeight;uniform vec2 uPlateCenter,uPlateHalf;
uniform vec3 uBgTop,uBgBottom,uBgSolid,uBgHorizon;uniform float uBgMode,uBgGlow,uBgHeight,uBgWidth;uniform vec2 uBgRes;
${Fp}
vec3 backdrop(){vec3 c=uBgSolid;if(uBgMode>.5&&uBgMode<1.5)c=mix(uBgBottom,uBgTop,vUv.y);
if(uBgMode>1.5){vec2 d=(vUv-vec2(.5,uBgHeight))*vec2(uBgRes.x/uBgRes.y,1.0);c=mix(uBgBottom,uBgTop,smoothstep(0.0,max(uBgWidth*3.0,.05),length(d)));}
float band=(vUv.y-uBgHeight)/max(uBgWidth,.01);return c+uBgHorizon*uBgGlow*exp(-band*band);}
void main(){vec4 source=texture2D(tDiffuse,vUv);float depth=texture2D(tDepth,vUv).x;vec4 view=uInverseProjection*vec4(vUv*2.0-1.0,depth*2.0-1.0,1.0);view/=view.w;vec3 end=(uWorld*view).xyz;vec3 ray=end-uEye;float distance=length(ray);vec3 rd=ray/max(distance,.0001);
vec3 safe=vec3(rd.x>=0.0?max(rd.x,.00001):min(rd.x,-.00001),rd.y>=0.0?max(rd.y,.00001):min(rd.y,-.00001),rd.z>=0.0?max(rd.z,.00001):min(rd.z,-.00001));
vec3 low=uCenter+vec3(-uRadius,0.0,-uRadius),high=uCenter+vec3(uRadius,uHeight,uRadius);vec3 a=(low-uEye)/safe,b=(high-uEye)/safe;vec3 near=min(a,b),far=max(a,b);float entry=max(0.0,max(near.x,max(near.y,near.z))),exit=min(distance,min(far.x,min(far.y,far.z)));
vec3 color=cityMist(source.rgb,rd,entry,exit);
if(uIntroDensity>0.0&&uIntroWeight>0.0){
 vec3 eye=(uEye-uIntroCenter)/uIntroRadii,dir=rd/uIntroRadii;float aa=max(dot(dir,dir),.00000001),bb=dot(eye,dir),cc=dot(eye,eye)-1.0,hit=bb*bb-aa*cc;
 if(hit>0.0){float start=max(0.0,(-bb-sqrt(hit))/aa),stop=min(distance,(-bb+sqrt(hit))/aa);color=openingMist(color,rd,start,stop);}
}
// Use the original scene depth here, before the composer swaps its buffers.
// Only the ground edge blends away; towers and sky retain their appearance.
if(uPlateOn>.5&&depth<1.0){vec2 q=abs(end.xz-uPlateCenter)-(uPlateHalf-uPlateCorner);float sd=length(max(q,0.0))+min(max(q.x,q.y),0.0)-uPlateCorner;
if(uPlateShape>.5){vec2 offset=end.xz-uPlateCenter;float a=fract(atan(offset.y,offset.x)/6.28318530718+1.0)*uPlateSamples;
float i=floor(a);float r0=texture2D(uPlateContour,vec2((i+.5)/uPlateSamples,.5)).r,r1=texture2D(uPlateContour,vec2((mod(i+1.0,uPlateSamples)+.5)/uPlateSamples,.5)).r;sd=length(offset)-mix(r0,r1,fract(a));}
float edge=smoothstep(-max(uPlateFade,.001),0.0,sd);float low=1.0-smoothstep(uPlateFadeHeight,uPlateFadeHeight+3.0,end.y);color=mix(color,backdrop(),edge*low);}
if(any(notEqual(color,color)))color=vec3(0.);gl_FragColor=vec4(clamp(color,vec3(0.),vec3(16.)),1.);}`}),this.quad=new Lt(this.material),this.initHalfFog(),this.update(0)}initHalfFog(){let e=this.material.fragmentShader,t=e.indexOf("void main(){vec4 source"),n="float gFogT;\n"+e.slice(0,t).replaceAll("return source*transmission+scattered;","gFogT=transmission;return source*transmission+scattered;"),r=/vec3 color=cityMist\(source\.rgb,rd,entry,exit\);[\s\S]*?color=openingMist\(color,rd,start,stop\);\}\n\}/,s=e.slice(t).match(r)[0];this.material.uniforms.uFogHalf={value:null},this.half=new At(1,1,{type:nn,depthBuffer:!1}),this.halfMaterial=new We({depthWrite:!1,depthTest:!1,toneMapped:!1,uniforms:this.material.uniforms,vertexShader:this.material.vertexShader,fragmentShader:n+"void main(){ivec2 size=textureSize(tDepth,0),texel=min(ivec2(gl_FragCoord.xy)*2,size-1);vec2 vUv=(vec2(texel)+.5)/vec2(size);float depth=texelFetch(tDepth,texel,0).x;\n"+e.slice(t).match(/vec4 view=[\s\S]*?float entry=[^\n]*\n/)[0]+s.replace("vec3 color=cityMist(source.rgb,rd,entry,exit);","gFogT=1.0;vec3 color=cityMist(vec3(0.0),rd,entry,exit);float transmission=gFogT;").replace("color=openingMist(color,rd,start,stop);","gFogT=1.0;vec3 intro=openingMist(vec3(0.0),rd,start,stop);color=color*gFogT+intro;transmission*=gFogT;")+"\ngl_FragColor=vec4(color,transmission);}"}),this.halfQuad=new Lt(this.halfMaterial),this.compositeMaterial=new We({depthWrite:!1,depthTest:!1,toneMapped:!1,uniforms:this.material.uniforms,vertexShader:this.material.vertexShader,fragmentShader:e.slice(0,t)+"uniform sampler2D uFogHalf;float fogViewZ(float d){vec4 v=uInverseProjection*vec4(0.0,0.0,d*2.0-1.0,1.0);return v.z/v.w;}\nvec4 fogHalf(float depth){ivec2 size=textureSize(tDepth,0),hs=textureSize(uFogHalf,0),p=ivec2(gl_FragCoord.xy),base=p/2;vec2 f=vec2(p-base*2)*.5;float z=fogViewZ(depth),total=0.0,best=1e9;vec4 sum=vec4(0.0),nearest=vec4(-1.0);\nfor(int i=0;i<4;i++){ivec2 o=ivec2(i&1,i>>1),h=min(base+o,hs-1);float dz=abs(fogViewZ(texelFetch(tDepth,min(h*2,size-1),0).x)-z)/max(abs(z),.001);if(dz>.02)continue;vec4 c=texelFetch(uFogHalf,h,0);float w=(o.x==1?f.x:1.0-f.x)*(o.y==1?f.y:1.0-f.y);sum+=c*w;total+=w;if(dz<best){best=dz;nearest=c;}}\n// Blend the samples at this depth; if only one with no blend weight matches, take it; none: march here (-1).\nreturn total>0.0?sum/total:nearest;}\n"+e.slice(t).replace(s,"vec3 color=source.rgb;vec4 fog=fogHalf(depth);if(fog.a<0.0){"+s.replace("vec3 color=cityMist(","color=cityMist(")+"}else color=color*fog.a+fog.rgb;")}),this.compositeQuad=new Lt(this.compositeMaterial)}setSize(e,t){this.half.setSize(Math.max(1,Math.ceil(e/2)),Math.max(1,Math.ceil(t/2)))}update(e){let t=this.params.fog;this.enabled=t.on||this.material.uniforms.uPlateOn.value>0||this.material.uniforms.uIntroWeight.value>0&&this.material.uniforms.uIntroDensity.value>0,t.on&&t.animate&&(this.time+=e*t.speed)}render(e,t,n){let r=this.params.fog,s=this.material.uniforms;s.tDiffuse.value=n.texture,s.tDepth.value=n.depthTexture,this.camera.getWorldPosition(s.uEye.value),s.uColor.value.set(r.color),s.uCenter.value.set(r.centerX,r.base,r.centerZ),s.uRadius.value=r.radius,s.uHeight.value=r.height,s.uDensity.value=r.on?r.density:0,s.uFalloff.value=r.falloff,s.uPatch.value=r.patchiness,s.uTime.value=this.time,s.uFogTexture.value.set(r.coverage,r.contrast,r.turbulence,r.detail),s.uUpperColor.value.set(r.upperColor),s.uFogAppearance.value.set(r.glow,r.lightScatter,r.depthFade,r.layers),s.uFogStructure.value.set(r.noiseScale,He.degToRad(r.windAngle),r.lightReach,r.samples),s.uFogLightCount.value=this.lightSources.length,this.lightSources.forEach((a,o)=>{a.object.updateWorldMatrix(!0,!1);let l=s.uFogLightPosition.value[o],c=a.object.matrixWorld.elements;l.set(c[12],c[13],c[14],a.reach),s.uFogLightColor.value[o].set(a.color.r,a.color.g,a.color.b,a.strength);let u=s.uFogLightDirection.value[o];a.target?(a.target.getWorldPosition(this.lightTarget),this.lightTarget.sub(l).normalize(),u.set(this.lightTarget.x,this.lightTarget.y,this.lightTarget.z,a.cone)):u.set(0,0,0,0)}),this.halfOk??=e.capabilities.isWebGL2&&(e.extensions.has("EXT_color_buffer_float")||e.extensions.has("EXT_color_buffer_half_float")),this.halfOk?(e.setRenderTarget(this.half),this.halfQuad.render(e),s.uFogHalf.value=this.half.texture,e.setRenderTarget(this.renderToScreen?null:t),this.compositeQuad.render(e)):(e.setRenderTarget(this.renderToScreen?null:t),this.quad.render(e))}setLights(e,t,n,r=""){let s=[e,n.billboards,n.billboardsEnabled,n.billboardBrightness,r];this.lightKey&&s.every((a,o)=>a===this.lightKey[o])||(this.lightKey=s,this.lightSources=Bp(e,t,n,r))}setIntro(e){let t=this.material.uniforms;t.uIntroWeight.value=e?.weight||0,t.uIntroDensity.value=e?.density||0,e&&(t.uIntroCenter.value.copy(e.center),t.uIntroRadii.value.copy(e.radii),t.uIntroColor.value.copy(e.color),t.uIntroFalloff.value=e.falloff,t.uIntroUpperColor.value.copy(e.upperColor),t.uIntroAppearance.value.set(e.glow,e.lightScatter,e.depthFade,0),t.uIntroStructure.value.set(e.noiseScale,He.degToRad(e.windAngle),e.lightReach,e.samples),t.uIntroTexture.value.set(e.coverage,e.contrast,e.turbulence,e.detail),t.uIntroPatch.value=e.patchiness,t.uIntroTime.value=e.time)}dispose(){this.noise.dispose(),this.lightSources=[],this.lightKey=null,this.material.dispose(),this.quad.dispose(),this.half.dispose(),this.halfMaterial.dispose(),this.halfQuad.dispose(),this.compositeMaterial.dispose(),this.compositeQuad.dispose()}};var nl={on:!1,count:5,center:[0,155,0],radius:100,size:28,speed:.12,clockwise:!0,phase:0,bob:3,swim:.65,color:"#7feaff",accent:"#ff9cc4",glow:2.2,opacity:.72,scan:.16,animate:!0},la={on:!1,color:"#416a9c",density:.38,height:95,base:0,radius:360,centerX:0,centerZ:0,falloff:2,patchiness:.45,speed:.15,animate:!0,upperColor:"#263f60",glow:1.4,lightScatter:.65,lightReach:1,depthFade:.55,noiseScale:90,windAngle:-25,layers:.3,samples:16,coverage:.58,contrast:1.6,turbulence:.6,detail:.55},UM={...la,on:!0,color:"#639cc8",upperColor:"#203b60",density:.52,height:220,falloff:1.15,patchiness:1,glow:1.8,lightScatter:.9,lightReach:1.1,depthFade:.7,noiseScale:145,layers:.35,speed:.08,coverage:.5,contrast:2.1,turbulence:.85,detail:.8,samples:24};var tl={on:!0,start:[-50,100,0],end:[50,100,0],sag:10,thickness:.25,bundle:3,spacing:.7,color:"#111725",glow:0,sway:.4,speed:.3,animate:!1};function ah(i,e={}){let t=structuredClone(i);for(let[n,r]of[["fish",nl],["fog",la]])t[n]&&typeof t[n]=="object"&&!Array.isArray(t[n])&&(t[n]={...structuredClone(r),...e[n],...t[n]});return Array.isArray(t.cables)&&(t.cables=t.cables.map(n=>n&&typeof n=="object"&&!Array.isArray(n)?{...structuredClone(tl),...n}:n)),t}function oh(i){let e=(n,r,s)=>typeof n=="number"&&Number.isFinite(n)&&n>=r&&n<=s;function t(n,r,s,a,o){let l=c=>{throw new TypeError(`Invalid value for \u201C${o}.${c}\u201D.`)};(!n||typeof n!="object"||Array.isArray(n))&&l("settings");for(let[c,u]of Object.entries(n))c==="id"&&o.startsWith("cables")?(typeof u!="string"||!/^[\w-]{1,100}$/.test(u))&&l(c):c==="name"&&o.startsWith("cables")?(typeof u!="string"||!u.trim()||u.length>100)&&l(c):Object.hasOwn(r,c)?a.includes(c)?(!Array.isArray(u)||u.length!==3||u.some(h=>!e(h,-2e3,2e3)))&&l(c):s[c]?(!e(u,...s[c])||["count","bundle"].includes(c)&&!Number.isInteger(u))&&l(c):typeof r[c]=="boolean"?typeof u!="boolean"&&l(c):(typeof u!="string"||!/^#[\da-f]{6}$/i.test(u))&&l(c):l(c)}if(Object.hasOwn(i,"fish")&&t(i.fish,nl,{count:[1,12],radius:[15,420],size:[6,65],speed:[0,.5],phase:[0,1],bob:[0,12],swim:[0,1],glow:[0,5],opacity:[.05,1],scan:[0,.5]},["center"],"fish"),Object.hasOwn(i,"fog")&&t(i.fog,la,{density:[0,1],height:[10,600],base:[-30,200],radius:[50,650],centerX:[-500,500],centerZ:[-500,500],falloff:[.2,5],patchiness:[0,1],speed:[0,1],glow:[0,4],lightScatter:[0,3],lightReach:[.25,3],depthFade:[0,1],noiseScale:[15,250],windAngle:[-180,180],layers:[0,1],samples:[8,24],coverage:[0,1],contrast:[.5,3],turbulence:[0,1.5],detail:[0,1]},[],"fog"),i.fog?.samples!==void 0&&![8,16,24].includes(i.fog.samples))throw new TypeError("Fog quality must be 8, 16 or 24 samples.");if(Object.hasOwn(i,"cables")){if(!Array.isArray(i.cables)||i.cables.length>32)throw new TypeError("Use up to 32 cable spans.");let n=new Set;i.cables.forEach((r,s)=>{if(t(r,tl,{sag:[0,100],thickness:[.08,2],bundle:[1,5],spacing:[.15,3],glow:[0,3],sway:[0,3],speed:[0,1]},["start","end"],`cables[${s}]`),!r.id||n.has(r.id)||!r.name)throw new TypeError("Cable spans need unique IDs and names.");if(n.add(r.id),Math.hypot(...(r.start||tl.start).map((a,o)=>a-(r.end||tl.end)[o]))<2)throw new TypeError("Cable anchors must be at least 2 m apart.")})}}function __(i){let e=i;return()=>(e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296)}function kp(i){let e=[];return i?.updateMatrixWorld(!0),i?.traverse(t=>{t.isMesh&&t.visible&&t.userData.cat==="buildings"&&(t.geometry.boundingBox||t.geometry.computeBoundingBox(),e.push(t.geometry.boundingBox.clone().applyMatrix4(t.matrixWorld)))}),e}var S_=`uniform float uTime,uSize,uHeight;varying float vFade;
void main(){vec3 p=position;float y=mod(position.y+uTime*4.0,340.0);p.y=y+6.0;p.x+=sin(uTime*0.15+position.z)*2.5;
vec4 mv=modelViewMatrix*vec4(p,1.0);gl_Position=projectionMatrix*mv;gl_PointSize=clamp(uSize*uHeight*4.0/max(1.0,-mv.z),1.0,9.0);vFade=smoothstep(0.0,24.0,y)*(1.0-smoothstep(310.0,340.0,y));}`,M_="uniform vec3 uColor;uniform float uOpacity;varying float vFade;void main(){float r=length(gl_PointCoord-0.5)*2.0;float a=exp(-r*r*4.0)*(1.0-smoothstep(0.65,1.0,r))*uOpacity*vFade;gl_FragColor=vec4(uColor,a);}",w_=`attribute vec4 aSeed;uniform float uTime,uSize,uAspect;varying vec2 vUv;varying float vTone;
void main(){vUv=uv;vTone=aSeed.w;vec2 center=aSeed.xy+vec2(sin(uTime*0.3+aSeed.z)*0.03,cos(uTime*0.2+aSeed.z)*0.025);
vec2 p=center+position.xy*uSize*(0.7+aSeed.z*0.2)*vec2(1.0/uAspect,1.0);gl_Position=vec4(p,0.9999,1.0);}`,T_=`uniform vec3 uColor,uAccent;uniform float uOpacity;varying vec2 vUv;varying float vTone;
void main(){float r=length(vUv-0.5)*2.0;float a=exp(-r*r*2.4)*(1.0-smoothstep(0.35,1.0,r));gl_FragColor=vec4(mix(uColor,uAccent,vTone),a*uOpacity);}`;function E_(i,e){if(!i)return null;let t=kp(i).filter(s=>s.min.y<e.elevation+4&&s.max.y>e.elevation-2),n=e.route==="auto"?["x","z"]:e.route==="east-west"?["x"]:["z"],r=[];for(let s of n)for(let a=-240;a<=240;a+=2){let o=s==="x"?"z":"x";t.some(l=>l.min[o]<a+3.5&&l.max[o]>a-3.5&&l.min[s]<310&&l.max[s]>-310)||r.push({axis:s,offset:a,score:Math.abs(a-e.offset)})}return r.sort((s,a)=>s.score-a.score)[0]||null}function zp(i,e,t,n={}){let r=new ht,s=new ht;r.name="RealCity.CityLife",s.name="RealCity.Atmosphere",r.add(s),i.add(r);let a={},o=null,l=!1,c="",u="",h={bokeh:0,dust:0,train:0},f=new St;function p(y){let g=a[y];g&&(g.root.parent?.remove(g.root),g.geometries.forEach(x=>x.dispose()),g.materials.forEach(x=>x.dispose()),g.root.traverse(x=>{x.isInstancedMesh&&x.dispose()}),delete a[y])}function v(y){let g=__(y==="bokeh"?901:137),x=y==="bokeh",M=x?48:1200,_=x?new ns().copy(new An(2,2)):new mt;if(x){let w=new Float32Array(M*4);for(let S=0;S<M;S++)w.set([(g()*2-1)*1.12,(g()*2-1)*.94,g()*6,g()],S*4);_.setAttribute("aSeed",new Gn(w,4)),_.instanceCount=e.bokeh.count}else{let w=new Float32Array(M*3);for(let S=0;S<M;S++)w.set([(g()-.5)*550,g()*340,(g()-.5)*550],S*3);_.setAttribute("position",new Rt(w,3))}let E=new We({transparent:!0,depthWrite:!1,depthTest:!0,blending:en,toneMapped:!1,uniforms:{uTime:{value:0},uColor:{value:new ae},uAccent:{value:new ae},uOpacity:{value:0},uSize:{value:1},uHeight:{value:600},uAspect:{value:1.6}},vertexShader:x?w_:S_,fragmentShader:x?T_:M_}),P=x?new lt(_,E):new ki(_,E);P.name=x?"Background bokeh":"City dust",P.frustumCulled=!1,P.renderOrder=x?-5:2,s.add(P),a[y]={root:P,geometries:[_],materials:[E],uniforms:E.uniforms}}function b(y){let g=e.train,x=new ht;x.name="Skyrail train",r.add(x);let M=new pn(1,1,1),_=new jt({color:g.color,roughness:.5,metalness:.55}),E=new zt({color:g.windowColor,toneMapped:!1}),P=new jt({color:"#293544",roughness:.65,metalness:.45}),w=new Fn(M,_,6),S=new Fn(M,E,72),I=new Fn(M,P,6);for(let Z of[w,S,I])Z.frustumCulled=!1,Z.instanceMatrix.setUsage(rs),x.add(Z);let O=new ht;x.add(O);for(let Z of[-1,1]){let V=new lt(M,P);V.position.set(Z*1.3,g.elevation-2,0),V.scale.set(.24,.25,620),O.add(V)}let U=new Fn(M,P,104);for(let Z=0;Z<104;Z++)f.position.set(0,g.elevation-2.2,-309+Z*6),f.rotation.set(0,0,0),f.scale.set(3.6,.22,.5),f.updateMatrix(),U.setMatrixAt(Z,f.matrix);O.add(U);let k=new Fn(M,P,16),Y=kp(t()),z=0;for(let Z=0;Z<16;Z++){let V=-295+Z*39,ee=y.axis==="x"?V:y.offset,se=y.axis==="x"?y.offset:V;Y.some(ce=>ce.min.y<g.elevation-2.4&&ce.max.y>0&&ce.min.x<ee+1&&ce.max.x>ee-1&&ce.min.z<se+1&&ce.max.z>se-1)||(f.position.set(0,(g.elevation-2.4)/2,V),f.scale.set(1.2,g.elevation-2.4,1.2),f.updateMatrix(),k.setMatrixAt(z++,f.matrix))}k.count=z,O.add(k),y.axis==="x"?(x.rotation.y=Math.PI/2,x.position.z=y.offset):x.position.x=y.offset,a.train={root:x,track:O,body:w,windows:S,roofs:I,geometries:[M],materials:[_,E,P],route:y}}function m(){let y=a.train;if(!y)return;let g=e.train,x=o??((h.train+g.phase*800)%800+800)%800-400;y.body.count=y.roofs.count=g.cars,y.windows.count=g.cars*12;for(let M=0;M<g.cars;M++){let _=((x-M*14+400)%800+800)%800-400;f.rotation.set(0,0,0),f.position.set(0,g.elevation,_),f.scale.set(3.8,3.4,12),f.updateMatrix(),y.body.setMatrixAt(M,f.matrix),f.position.y=g.elevation+1.8,f.scale.set(3.5,.4,11.5),f.updateMatrix(),y.roofs.setMatrixAt(M,f.matrix);for(let E=0;E<12;E++)f.position.set(E<6?-1.92:1.92,g.elevation+.35,_-4.8+E%6*1.9),f.scale.set(.04,1.4,1.25),f.updateMatrix(),y.windows.setMatrixAt(M*12+E,f.matrix)}for(let M of[y.body,y.windows,y.roofs])M.instanceMatrix.needsUpdate=!0}function d(){if(l)return;for(let M of["bokeh","dust"]){let _=e[M];if(_.on&&!a[M]&&v(M),!_.on){p(M);continue}let E=a[M],P=E.uniforms;E.root.visible=_.count>0&&_.opacity>0,P.uColor.value.set(_.color),P.uAccent.value.set(_.accent||_.color),P.uOpacity.value=_.opacity,P.uSize.value=_.size,M==="bokeh"?E.geometries[0].instanceCount=_.count:E.geometries[0].setDrawRange(0,_.count)}if(!e.train.on){p("train"),c="";return}let y=t();if(!y)return;let g=e.train,x=JSON.stringify([y.uuid,g.route,g.offset,g.elevation]);if(c!==x){p("train");let M=E_(y,g);c=x,M?b(M):u!==x&&(u=x,n.onNotice?.("No clear train corridor at this height. Try a different elevation or route."))}a.train&&(a.train.track.visible=g.rails,a.train.materials[0].color.set(g.color),a.train.materials[1].color.set(g.windowColor).multiplyScalar(g.glow),m())}return d(),{root:r,particles:s,items:a,sync:d,trainPose(y){let g=a.train;if(!g)return null;let x=y??((h.train+e.train.phase*800)%800+800)%800-400,M=g.route;return{position:new A(M.axis==="x"?x:M.offset,e.train.elevation,M.axis==="x"?M.offset:x),direction:new A(M.axis==="x"?1:0,0,M.axis==="x"?0:1)}},setSequenceDistance(y){y===null&&o!==null&&(h.train=o+400-e.train.phase*800),o=y,a.train&&m()},update(y,g=960,x=600){for(let M of["bokeh","dust","train"]){let _=e[M];_.on&&_.animate&&(M!=="train"||o===null)&&(h[M]+=y*_.speed);let E=a[M];E?.uniforms&&(E.uniforms.uTime.value=h[M],E.uniforms.uHeight.value=x,E.uniforms.uAspect.value=g/Math.max(x,1))}a.train&&e.train.animate&&y>0&&m()},dispose(){if(!l){l=!0;for(let y of Object.keys(a))p(y);i.remove(r)}}}}var ca={bokeh:{on:!1,count:22,size:.055,opacity:.14,color:"#688cff",accent:"#df86ce",speed:.08,animate:!0},dust:{on:!1,count:320,size:1.2,opacity:.22,color:"#99cde9",speed:.35,animate:!0},train:{on:!1,cars:3,speed:24,elevation:80,route:"auto",offset:0,color:"#182434",windowColor:"#7be8f2",glow:2,phase:.45,animate:!0,rails:!0}};function lh(i,e={}){let t=structuredClone(i);for(let n of Object.keys(ca))t[n]&&typeof t[n]=="object"&&!Array.isArray(t[n])&&(t[n]={...ca[n],...e[n],...t[n]});return t}function ch(i){let e={bokeh:{count:[0,48],size:[.01,.15],opacity:[0,.5],speed:[0,.5]},dust:{count:[0,1200],size:[.3,3],opacity:[0,.6],speed:[0,2]},train:{cars:[1,6],speed:[2,60],elevation:[6,100],offset:[-240,240],glow:[0,5],phase:[0,1]}};for(let[t,n]of Object.entries(ca)){if(!Object.hasOwn(i,t))continue;let r=i[t],s=a=>{throw new TypeError(`Invalid value for \u201C${t}.${a}\u201D.`)};(!r||typeof r!="object"||Array.isArray(r))&&s("settings");for(let[a,o]of Object.entries(r))if(Object.hasOwn(n,a)||s(a),e[t][a]){let[l,c]=e[t][a];(typeof o!="number"||!Number.isFinite(o)||o<l||o>c||["count","cars"].includes(a)&&!Number.isInteger(o))&&s(a)}else typeof n[a]=="boolean"?typeof o!="boolean"&&s(a):a==="route"?["auto","east-west","north-south"].includes(o)||s(a):(typeof o!="string"||!/^#[\da-f]{6}$/i.test(o))&&s(a)}}var il=6,rl=`
uniform vec4 uDarkPosition[6], uDarkSize[6], uDarkStyle[6];
// uDarkSize: xyz = 1 / size, w = sin(rotation). uDarkStyle: x = cos(rotation), y = softness, z = shape, w = target.
// Unrolled with both falloffs computed and one selected: much cheaper per fragment than a loop with branches.
float cityDarkness(vec3 world, float scope) {
  float light = 1.0;
  {
    vec4 p = uDarkPosition[0], s = uDarkSize[0], style = uDarkStyle[0];
    if (p.w > 0.0 && !((style.w < 0.5 && scope > 0.5) || (style.w > 0.5 && style.w < 1.5 && scope < 0.5))) {
      vec3 delta = world - p.xyz;
      vec3 q = vec3(style.x * delta.x - s.w * delta.z, delta.y, s.w * delta.x + style.x * delta.z) * s.xyz;
      vec3 a = abs(q);
      float soft = 1.0 - max(style.y, 0.02), lateral = max(a.y, a.z);
      // Finite directional gradient: the vertical and lateral falloff stays local.
      float gradient = (1.0 - smoothstep(-1.0, 1.0, q.x)) * (1.0 - smoothstep(soft, 1.0, lateral)) * smoothstep(-1.25, -1.0, q.x);
      float round = 1.0 - smoothstep(soft, 1.0, style.z > 0.5 ? max(a.x, lateral) : length(q));
      light *= 1.0 - clamp(p.w * (style.z > 1.5 ? gradient : round), 0.0, 1.0);
    }
  }
  {
    vec4 p = uDarkPosition[1], s = uDarkSize[1], style = uDarkStyle[1];
    if (p.w > 0.0 && !((style.w < 0.5 && scope > 0.5) || (style.w > 0.5 && style.w < 1.5 && scope < 0.5))) {
      vec3 delta = world - p.xyz;
      vec3 q = vec3(style.x * delta.x - s.w * delta.z, delta.y, s.w * delta.x + style.x * delta.z) * s.xyz;
      vec3 a = abs(q);
      float soft = 1.0 - max(style.y, 0.02), lateral = max(a.y, a.z);
      // Finite directional gradient: the vertical and lateral falloff stays local.
      float gradient = (1.0 - smoothstep(-1.0, 1.0, q.x)) * (1.0 - smoothstep(soft, 1.0, lateral)) * smoothstep(-1.25, -1.0, q.x);
      float round = 1.0 - smoothstep(soft, 1.0, style.z > 0.5 ? max(a.x, lateral) : length(q));
      light *= 1.0 - clamp(p.w * (style.z > 1.5 ? gradient : round), 0.0, 1.0);
    }
  }
  {
    vec4 p = uDarkPosition[2], s = uDarkSize[2], style = uDarkStyle[2];
    if (p.w > 0.0 && !((style.w < 0.5 && scope > 0.5) || (style.w > 0.5 && style.w < 1.5 && scope < 0.5))) {
      vec3 delta = world - p.xyz;
      vec3 q = vec3(style.x * delta.x - s.w * delta.z, delta.y, s.w * delta.x + style.x * delta.z) * s.xyz;
      vec3 a = abs(q);
      float soft = 1.0 - max(style.y, 0.02), lateral = max(a.y, a.z);
      // Finite directional gradient: the vertical and lateral falloff stays local.
      float gradient = (1.0 - smoothstep(-1.0, 1.0, q.x)) * (1.0 - smoothstep(soft, 1.0, lateral)) * smoothstep(-1.25, -1.0, q.x);
      float round = 1.0 - smoothstep(soft, 1.0, style.z > 0.5 ? max(a.x, lateral) : length(q));
      light *= 1.0 - clamp(p.w * (style.z > 1.5 ? gradient : round), 0.0, 1.0);
    }
  }
  {
    vec4 p = uDarkPosition[3], s = uDarkSize[3], style = uDarkStyle[3];
    if (p.w > 0.0 && !((style.w < 0.5 && scope > 0.5) || (style.w > 0.5 && style.w < 1.5 && scope < 0.5))) {
      vec3 delta = world - p.xyz;
      vec3 q = vec3(style.x * delta.x - s.w * delta.z, delta.y, s.w * delta.x + style.x * delta.z) * s.xyz;
      vec3 a = abs(q);
      float soft = 1.0 - max(style.y, 0.02), lateral = max(a.y, a.z);
      // Finite directional gradient: the vertical and lateral falloff stays local.
      float gradient = (1.0 - smoothstep(-1.0, 1.0, q.x)) * (1.0 - smoothstep(soft, 1.0, lateral)) * smoothstep(-1.25, -1.0, q.x);
      float round = 1.0 - smoothstep(soft, 1.0, style.z > 0.5 ? max(a.x, lateral) : length(q));
      light *= 1.0 - clamp(p.w * (style.z > 1.5 ? gradient : round), 0.0, 1.0);
    }
  }
  {
    vec4 p = uDarkPosition[4], s = uDarkSize[4], style = uDarkStyle[4];
    if (p.w > 0.0 && !((style.w < 0.5 && scope > 0.5) || (style.w > 0.5 && style.w < 1.5 && scope < 0.5))) {
      vec3 delta = world - p.xyz;
      vec3 q = vec3(style.x * delta.x - s.w * delta.z, delta.y, s.w * delta.x + style.x * delta.z) * s.xyz;
      vec3 a = abs(q);
      float soft = 1.0 - max(style.y, 0.02), lateral = max(a.y, a.z);
      // Finite directional gradient: the vertical and lateral falloff stays local.
      float gradient = (1.0 - smoothstep(-1.0, 1.0, q.x)) * (1.0 - smoothstep(soft, 1.0, lateral)) * smoothstep(-1.25, -1.0, q.x);
      float round = 1.0 - smoothstep(soft, 1.0, style.z > 0.5 ? max(a.x, lateral) : length(q));
      light *= 1.0 - clamp(p.w * (style.z > 1.5 ? gradient : round), 0.0, 1.0);
    }
  }
  {
    vec4 p = uDarkPosition[5], s = uDarkSize[5], style = uDarkStyle[5];
    if (p.w > 0.0 && !((style.w < 0.5 && scope > 0.5) || (style.w > 0.5 && style.w < 1.5 && scope < 0.5))) {
      vec3 delta = world - p.xyz;
      vec3 q = vec3(style.x * delta.x - s.w * delta.z, delta.y, s.w * delta.x + style.x * delta.z) * s.xyz;
      vec3 a = abs(q);
      float soft = 1.0 - max(style.y, 0.02), lateral = max(a.y, a.z);
      // Finite directional gradient: the vertical and lateral falloff stays local.
      float gradient = (1.0 - smoothstep(-1.0, 1.0, q.x)) * (1.0 - smoothstep(soft, 1.0, lateral)) * smoothstep(-1.25, -1.0, q.x);
      float round = 1.0 - smoothstep(soft, 1.0, style.z > 0.5 ? max(a.x, lateral) : length(q));
      light *= 1.0 - clamp(p.w * (style.z > 1.5 ? gradient : round), 0.0, 1.0);
    }
  }
  return light;
}`,A_=`
varying vec3 vLayerWorld;
uniform vec2 uLayerResolution;
uniform float uLayerTime, uLayerDrift;
void main() {
  vec4 world = modelMatrix * vec4(position, 1.0);
  vLayerWorld = world.xyz;
  gl_Position = projectionMatrix * viewMatrix * world;
  // Optional subpixel drift only affects the duplicate. Zero preserves exact alignment.
  float drift = sin(uLayerTime * 0.7) * uLayerDrift;
  gl_Position.x += drift * 2.0 / max(uLayerResolution.x, 1.0) * gl_Position.w;
}`,C_=`
varying vec3 vLayerWorld;
uniform vec3 uLayerColor, uLayerAccent;
uniform float uLayerTime, uLayerStyle, uLayerOpacity, uLayerCoverage, uLayerScale, uLayerSoftness, uLayerDark;
${rl}
float layerHash(vec3 p) { return fract(sin(dot(p, vec3(127.1,311.7,74.7))) * 43758.5453); }
void main() {
  vec3 n = cross(dFdx(vLayerWorld), dFdy(vLayerWorld));
  n *= inversesqrt(max(dot(n,n), 1e-12));
  vec3 viewDirection = normalize(cameraPosition - vLayerWorld);
  float edge = pow(1.0 - abs(dot(n,viewDirection)), 2.2);
  float size = max(uLayerScale, 4.0), time = uLayerTime;
  float pattern = 0.0, tint = 0.5;
  if (uLayerStyle < 0.5) {
    // A moving spectral contour; no random per-frame jumps.
    float wave = 0.5 + 0.5 * sin(vLayerWorld.y / size * 0.65 - time);
    pattern = edge * mix(0.25, 1.0, wave) + 0.035 * uLayerCoverage;
    tint = 0.5 + 0.5 * sin(vLayerWorld.y / (size * 2.0) + time * 0.25);
  } else if (uLayerStyle < 1.5) {
    float band = abs(fract((vLayerWorld.y + 100.0) / 600.0 - time * 0.08) - 0.5) * 2.0;
    float width = mix(0.025, 0.4, uLayerCoverage);
    float aa = max(fwidth(band), 0.003);
    pattern = (1.0 - smoothstep(width * (1.0-uLayerSoftness), width + aa, band)) * (0.28 + 0.72 * edge);
    tint = band / max(width, 0.001);
  } else if (uLayerStyle < 2.5) {
    vec3 cells = vLayerWorld / size;
    vec3 block = floor(cells);
    float seed = layerHash(block);
    // Blocks stay attached to the facade; their opacity crossfades slowly.
    vec3 face = abs(n);
    vec2 uv = face.x > face.z ? cells.zy : cells.xy;
    vec2 local = fract(uv), aa = max(fwidth(uv), vec2(0.015));
    vec2 pad = max(aa, vec2(0.035));
    vec2 cellMask = smoothstep(vec2(0.0),pad,local) * (1.0-smoothstep(vec2(1.0)-pad,vec2(1.0),local));
    float selected = smoothstep(1.0-uLayerCoverage-0.06,1.0-uLayerCoverage+0.06,seed);
    float pulse = 0.5 + 0.5 * sin(time * 0.65 + seed * 6.283185);
    pattern = selected * cellMask.x * cellMask.y * mix(0.2,1.0,pulse);
    tint = seed;
  } else {
    float frequency = vLayerWorld.y / size + time * 0.12;
    float width = abs(fract(frequency) - 0.5);
    float aa = max(fwidth(frequency), 0.01);
    float stripes = 1.0-smoothstep(0.04,0.04+aa+uLayerSoftness*0.16,width);
    stripes = mix(stripes,0.12,smoothstep(0.3,1.0,aa));
    pattern = stripes * (0.18 + edge * 0.82) * uLayerCoverage;
    tint = 0.5 + 0.5*sin(frequency*1.4-time*0.15);
  }
  float alpha = clamp(pattern * uLayerOpacity, 0.0, 0.85);
  if (alpha < 0.0005) discard;
  vec3 c = mix(uLayerColor,uLayerAccent,clamp(tint,0.0,1.0));
  if (uLayerDark > 0.5) c *= cityDarkness(vLayerWorld,1.0);
  gl_FragColor = vec4(c * 2.0,alpha);
}`;var cityEnvChunk=`#ifdef USE_ENVMAP
uniform sampler2D cityEnvTable;
// Same result as textureCubeUV on the gradient sky, read from the baked height x roughness table.
vec3 cityEnvironment( const in vec3 direction, const in float roughness ) {
	return texture2D( cityEnvTable, vec2( ( clamp( direction.y, - 1.0, 1.0 ) * 0.5 + 0.5 ) * ( 127.0 / 128.0 ) + 0.5 / 128.0, clamp( roughness, 0.0, 1.0 ) * ( 31.0 / 32.0 ) + 0.5 / 32.0 ) ).rgb;
}
vec3 getIBLIrradiance( const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	return PI * cityEnvironment( envMapRotation * worldNormal, 1.0 ) * envMapIntensity;
}
vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
	vec3 reflectVec = reflect( - viewDir, normal );
	reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
	reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
	return cityEnvironment( envMapRotation * reflectVec, roughness ) * envMapIntensity;
}
#ifdef USE_ANISOTROPY
vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
	vec3 bentNormal = cross( bitangent, viewDir );
	bentNormal = normalize( cross( bentNormal, bitangent ) );
	bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	return getIBLRadiance( viewDir, bentNormal, roughness );
}
#endif
#endif`;function bakeEnvTable(renderer,env){let height=env.image.height,maxMip=Math.log2(height)-2,target=new At(128,32,{type:nn,depthBuffer:!1,generateMipmaps:!1});target.texture.name="RealCity.EnvTable";let material=new We({defines:{ENVMAP_TYPE_CUBE_UV:"",CUBEUV_TEXEL_WIDTH:1/(3*Math.max(Math.pow(2,maxMip),112)),CUBEUV_TEXEL_HEIGHT:1/height,CUBEUV_MAX_MIP:`${maxMip}.0`},uniforms:{envMap:{value:env}},vertexShader:"void main(){gl_Position=vec4(position.xy,0.0,1.0);}",fragmentShader:"#include <common>\n#include <cube_uv_reflection_fragment>\nuniform sampler2D envMap;\nvoid main(){vec2 cell=floor(gl_FragCoord.xy);float y=cell.x/127.0*2.0-1.0;gl_FragColor=vec4(textureCubeUV(envMap,vec3(sqrt(max(0.0,1.0-y*y)),y,0.0),cell.y/31.0).rgb,1.0);}",depthTest:!1,depthWrite:!1,toneMapped:!1}),quad=new Lt(material),previous=renderer.getRenderTarget();renderer.setRenderTarget(target);quad.render(renderer);renderer.setRenderTarget(previous);quad.dispose();material.dispose();return target}function Hp(i,e,envTable){let t={uDarkPosition:{value:Array.from({length:il},()=>new Xe)},uDarkSize:{value:Array.from({length:il},()=>new Xe(1,1,1,0))},uDarkStyle:{value:Array.from({length:il},()=>new Xe)}},n=new ht;n.name="RealCity.EffectsLayer",n.visible=!1,n.renderOrder=20,i.add(n);let r=new pn(2,2,2),s=new $r(r);r.dispose();let a=new Jn(s,new Wn({color:"#d3b7ff",transparent:!0,opacity:.65,depthWrite:!1,depthTest:!1,toneMapped:!1}));a.name="RealCity.DarkLightBounds",a.visible=!1,a.renderOrder=100,i.add(a);let o=new Map,l=new W(1920,1080),c=null,u=-1;function h(d){let y={...t,uLayerResolution:{value:l.clone()},uLayerTime:{value:0},uLayerDrift:{value:0},uLayerColor:{value:new ae},uLayerAccent:{value:new ae},uLayerStyle:{value:0},uLayerOpacity:{value:0},uLayerCoverage:{value:.3},uLayerScale:{value:18},uLayerSoftness:{value:.6},uLayerDark:{value:1}},g=new We({name:`RealCity.AlignedOverlay.${d.id}`,uniforms:y,vertexShader:A_,fragmentShader:C_,transparent:!0,depthWrite:!1,depthTest:!0,side:bt,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,blending:en,toneMapped:!1,forceSinglePass:!0}),x=new ht;return x.name=d.name,n.add(x),{group:x,material:g,uniforms:y,settings:d,pairs:[],elapsed:0}}function f(d){d.group.clear(),d.pairs=[],!(!c||!d.settings.on)&&(c.updateMatrixWorld(!0),c.traverse(y=>{if(!y.isMesh)return;let g=new lt(y.geometry,d.material);g.name=`Overlay \xB7 ${y.name}`,g.matrixAutoUpdate=!1,g.matrix.copy(y.matrixWorld),g.userData.cat=y.userData.cat,g.castShadow=!1,g.receiveShadow=!1,d.pairs.push([y,g]),d.group.add(g)}))}function p(d){d.group.clear(),n.remove(d.group),d.pairs=[],d.material.dispose()}function v(){let d=e.darkLights[u];a.visible=!!d,d&&(a.position.fromArray(d.position),a.scale.fromArray(d.size),a.rotation.y=He.degToRad(d.rotation))}function b(){v();let d=e.overlays,y=new Set(d.map(g=>g.id));for(let[g,x]of o)y.has(g)||(p(x),o.delete(g));d.forEach((g,x)=>{let M=o.get(g.id);M||(M=h(g),o.set(g.id,M)),M.settings=g,g.on&&c&&!M.pairs.length&&f(M),M.group.visible=!!g.on,M.group.name=g.name,M.group.renderOrder=20+x;for(let[P,w]of M.pairs)w.geometry=P.geometry,w.visible=P.visible&&(g.target==="all"||P.userData.cat==="buildings"),w.renderOrder=20+x;let _=M.uniforms;_.uLayerColor.value.set(g.color),_.uLayerAccent.value.set(g.accent),_.uLayerStyle.value={spectral:0,ribbon:1,fragments:2,interference:3}[g.style]??0,_.uLayerOpacity.value=g.opacity,_.uLayerCoverage.value=g.coverage,_.uLayerScale.value=g.scale,_.uLayerSoftness.value=g.softness,_.uLayerDrift.value=g.drift,_.uLayerDark.value=g.respectDark?1:0;let E=g.blend==="mix"?Zn:en;M.material.blending!==E&&(M.material.blending=E,M.material.needsUpdate=!0)}),n.visible=d.some(g=>g.on);for(let g=0;g<il;g++){let x=e.darkLights[g];if(!x){t.uDarkPosition.value[g].set(0,0,0,0);continue}t.uDarkPosition.value[g].set(...x.position,x.on?x.strength:0),t.uDarkSize.value[g].set(1/Math.max(x.size[0],1),1/Math.max(x.size[1],1),1/Math.max(x.size[2],1),Math.sin(He.degToRad(x.rotation))),t.uDarkStyle.value[g].set(Math.cos(He.degToRad(x.rotation)),x.softness,{radial:0,box:1,gradient:2}[x.shape]??0,{base:0,overlay:1,both:2}[x.target]??2)}}function m(d){let y=d.onBeforeCompile,x=d.customProgramCacheKey.bind(d)();d.onBeforeCompile=M=>{y.call(d,M),Object.assign(M.uniforms,t),envTable&&(M.uniforms.cityEnvTable=envTable,M.fragmentShader=M.fragmentShader.replace("#include <envmap_physical_pars_fragment>",cityEnvChunk)),M.vertexShader=M.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vDarkWorld;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
vDarkWorld = (modelMatrix * vec4(transformed,1.0)).xyz;`),M.fragmentShader=M.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vDarkWorld;
`+rl).replace("#include <premultiplied_alpha_fragment>",`gl_FragColor.rgb *= cityDarkness(vDarkWorld,0.0);
#include <premultiplied_alpha_fragment>`)},d.customProgramCacheKey=()=>x+"-dark-volumes-v1"}return b(),{root:n,records:o,darkUniforms:t,shade:m,sync:b,setGuide(d){u=d,v()},bindRoot(d){c=d;for(let y of o.values())f(y);b()},resize(d,y){l.set(d,y);for(let g of o.values())g.uniforms.uLayerResolution.value.copy(l)},update(d){for(let y of o.values()){let g=y.settings;g.on&&g.animate&&(y.elapsed+=d*g.speed),y.uniforms.uLayerTime.value=y.elapsed+g.phase}},dispose(){for(let d of o.values())p(d);o.clear(),i.remove(n,a),c=null,s.dispose(),a.material.dispose()}}}var Vp=new WeakMap;function Gp(i,e,t){let n=e,r=t,s=-1,a=-1;for(let o=0;o<t;o++)for(let l=0;l<e;l++)i[(o*e+l)*4+3]>2&&(n=Math.min(n,l),r=Math.min(r,o),s=Math.max(s,l),a=Math.max(a,o));return s<n?null:{x:n,y:r,width:s-n+1,height:a-r+1}}function R_(i,e,t){let n=[1,3,5].map(a=>parseInt(e.slice(a,a+2),16)),r=t*441.673,s=12;for(let a=0;a<i.length;a+=4){let o=Math.hypot(i[a]-n[0],i[a+1]-n[1],i[a+2]-n[2]);i[a+3]=Math.round(i[a+3]*Math.min(1,Math.max(0,(o-r)/s)))}}function Wp(i,e,t=()=>document.createElement("canvas")){if(!i||!e.trimArtwork&&!e.removeImageBackground)return i;let n=JSON.stringify([e.trimArtwork,e.removeImageBackground,e.imageKeyColor,e.imageKeyTolerance]),r=Vp.get(i);if(r?.key===n)return r.result;let s=t(),a=Math.min(1,1024/Math.max(i.width,i.height));s.width=Math.max(1,Math.round(i.width*a)),s.height=Math.max(1,Math.round(i.height*a));let o=s.getContext("2d",{willReadFrequently:!0});o.drawImage(i,0,0,s.width,s.height);let l=o.getImageData(0,0,s.width,s.height);e.removeImageBackground&&(R_(l.data,e.imageKeyColor,e.imageKeyTolerance),o.putImageData(l,0,0));let c=e.trimArtwork?Gp(l.data,s.width,s.height):null,u=s;return c&&(u=t(),u.width=c.width,u.height=c.height,u.getContext("2d").drawImage(s,c.x,c.y,c.width,c.height,0,0,c.width,c.height)),Vp.set(i,{key:n,result:u}),u}function qp(i){let e=i.getContext("2d"),t=i.width,n=i.height,r=Gp(e.getImageData(0,0,t,n).data,t,n);if(!r)return;let s=i.ownerDocument.createElement("canvas");s.width=r.width,s.height=r.height,s.getContext("2d").drawImage(i,r.x,r.y,r.width,r.height,0,0,r.width,r.height);let a=Math.min(t/r.width,n/r.height);e.clearRect(0,0,t,n),e.drawImage(s,(t-r.width*a)/2,(n-r.height*a)/2,r.width*a,r.height*a)}var HM={wrapOffset:0,kind:"screen",letterStyle:"solid",letterFont:"sans",letterLayout:"word",letterSpacing:.03,holoOpacity:.85,...Qn,logoColorMode:"tint",logoPadding:.08,on:!0,template:"hero",content:"text",brand:"REAL",headline:"THE CITY IS YOURS",subtitle:"Real-world assets. New possibilities.",footer:"DISCOVER REAL",alternate:"OWN THE NEXT MOVE",background:"#080f29",accent:"#59dfe0",textColor:"#f5f8ff",showCopy:!0,frameEnabled:!0,backgroundEnabled:!0,trimArtwork:!1,removeImageBackground:!1,imageKeyColor:"#000000",imageKeyTolerance:.08,image:"",video:"",videoRate:1,videoPaused:!1,token:"solana",tokenPalette:"brand",tokenSpeed:.45,tokenTilt:12,tokenScale:1,artworkName:"",fit:"cover",position:[0,120,-200],rotation:[0,180,0],mount:"facade",surface:null,fitWidth:!0,edgeMargin:1,gap:.5,roofLift:3,supports:!0,width:48,height:28,curvature:0,offset:1.2,depth:1.2,doubleSided:!1,frame:.6,frameColor:"#141b2d",frameGlow:.35,brightness:2.2,motion:"sweep",animate:!0,speed:.3,phase:0,interval:7,scanlines:0,vignette:.08,respectDark:!1,spill:0,spillDistance:100,spillColor:"#5de1f3"};var ua=i=>i.backgroundEnabled??i.kind!=="hologram";function uh(i,e,t=null,n=!1){if(e.content==="video"||e.content==="token"){e={...e,content:"image",logoColorMode:e.content==="video"?"original":e.logoColorMode,showCopy:e.content==="token"?!1:e.showCopy,trimArtwork:!1};if(t)Vp.delete(t);}t=Wp(t,e),P_(i,e,t,n),e.trimArtwork&&e.content!=="image"&&!ua(e)&&qp(i)}function P_(i,e,t,n){let r=screenAspect(e);const width=r>=1?(e.mount==="wrap"?2048:1024):Math.max(8,Math.round(768*r)),height=r>=1?Math.max(8,Math.round(width/r)):768;
const resized=i.width!==width||i.height!==height;
if(i.width!==width)i.width=width;if(i.height!==height)i.height=height;
let s=i.getContext("2d");if(!s)return;
if(!resized){if(s.reset)s.reset();else i.width=width;}let a=i.width,o=i.height,l=Math.max(14,Math.min(a,o)*.09);if(ua(e)){s.fillStyle=e.background,s.fillRect(0,0,a,o);let m=s.createLinearGradient(0,o,a,0);m.addColorStop(0,e.background),m.addColorStop(1,e.accent+"55"),s.fillStyle=m,s.fillRect(0,0,a,o)}if(e.content==="image"&&!t&&!e.showCopy)return;if(e.mount==="wrap"&&e.content==="image"&&t){
 paintWrapMedia(s,t,e,a,o);
 if(e.kind==="hologram"&&e.logoColorMode==="tint"){
  s.globalCompositeOperation="source-in";s.fillStyle=e.textColor;s.fillRect(0,0,a,o);s.globalCompositeOperation="source-over";
 }
 if(!e.showCopy||e.kind==="hologram")return;
 t=null;
}if(e.kind==="hologram"){let x=function(M){return[...M].reduce((_,E)=>_+s.measureText(E).width,0)+Math.max(0,M.length-1)*g*e.letterSpacing};if(e.content==="image"){if(!t)return;let M=e.trimArtwork?0:Math.min(a,o)*e.logoPadding,_=a-M*2,E=o-M*2,P=e.fit==="cover"?Math.max(_/t.width,E/t.height):Math.min(_/t.width,E/t.height);if(e.logoColorMode==="tint"&&ua(e)){let w=i.ownerDocument.createElement("canvas");w.width=a,w.height=o;let S=w.getContext("2d");S.drawImage(t,(a-t.width*P)/2,(o-t.height*P)/2,t.width*P,t.height*P),S.globalCompositeOperation="source-in",S.fillStyle=e.textColor,S.fillRect(0,0,a,o),s.drawImage(w,0,0)}else s.drawImage(t,(a-t.width*P)/2,(o-t.height*P)/2,t.width*P,t.height*P),e.logoColorMode==="tint"&&(s.globalCompositeOperation="source-in",s.fillStyle=e.textColor,s.fillRect(0,0,a,o),s.globalCompositeOperation="source-over");return}let m=(n&&e.alternate?e.alternate:e.headline)||"",d=e.letterLayout==="stacked"?[...m.replace(/\s/g,"")]:m.split(`
`),y=typeface(e),g=Math.min(o*.72/d.length,a*.75);for(;g>8&&(s.font=`800 ${g}px ${y}`,!d.every(M=>x(M)<a-l*2));)g--;s.fillStyle=e.textColor,s.strokeStyle=e.textColor,s.lineWidth=Math.max(1.5,g*.022),s.textBaseline="middle",s.textAlign="left",d.forEach((M,_)=>{let E=(a-x(M))/2,P=o/2+(_-(d.length-1)/2)*g*1.12;for(let w of M)e.letterStyle==="outline"?s.strokeText(w,E,P):s.fillText(w,E,P),E+=s.measureText(w).width+g*e.letterSpacing});return}if(e.content==="image"&&t){let m=e.fit==="cover"?Math.max(a/t.width,o/t.height):Math.min(a/t.width,o/t.height);if(s.drawImage(t,(a-t.width*m)/2,(o-t.height*m)/2,t.width*m,t.height*m),e.showCopy&&ua(e)){let d=s.createLinearGradient(0,0,0,o);d.addColorStop(0,"#00000066"),d.addColorStop(.45,"#00000000"),d.addColorStop(1,"#000000bb"),s.fillStyle=d,s.fillRect(0,0,a,o)}if(!e.showCopy)return}let c=(m,d=800)=>`${d} ${m}px ${typeface(e)}`,u=(m,d,y)=>{for(;d>10&&(s.font=c(d),!(s.measureText(m).width<=y));)d-=1;return d},h=(m,d,y,g,x,M,_="left")=>{let E=(m||"").split(/\s+/),P=M,w=[];for(;P>=10;P-=2){s.font=c(P),w=[];let S="";for(let I of E){let O=S?S+" "+I:I;S&&s.measureText(O).width>g?(w.push(S),S=I):S=O}if(S&&w.push(S),w.length*P*1.04<=x&&w.every(I=>s.measureText(I).width<=g))break}return s.font=c(Math.max(P,10)),s.textAlign=_,s.textBaseline="top",s.fillStyle=e.textColor,w.forEach((S,I)=>s.fillText(S,d,y+I*P*1.04,g)),s.textAlign="left",w.length*P*1.04};s.textBaseline="top",s.fillStyle=e.accent;let f=u(e.brand,Math.min(a,o)*.09,a-l*2);s.font=c(f),s.fillText(e.brand,l,l,a-l*2);let p=n&&e.alternate?e.alternate:e.headline;if(e.template==="ticker"){s.fillStyle=e.accent,s.fillRect(0,o*.87,a,o*.13);let m=u(p,o*.39,a-l*2);s.fillStyle=e.textColor,s.font=c(m),s.fillText(p,l,o*.4,a-l*2);return}e.template==="split"&&e.content!=="image"&&(s.fillStyle=e.accent,s.fillRect(a*.77,0,a*.23,o),s.fillStyle=e.background,s.font=c(Math.min(a*.2,o*.65)),s.save(),s.translate(a*.94,o*.86),s.rotate(-Math.PI/2),s.fillText(e.brand,0,0,o*.72),s.restore());let v=e.template==="split"&&e.content!=="image"?a*.66:a-l*2,b=e.template==="poster"?o*.3:o*.29;h(p,l,b,v,o*.43,e.template==="poster"?a*.22:Math.min(a*.12,o*.21)),s.fillStyle=e.textColor,s.globalAlpha=.86,s.font=c(Math.max(12,Math.min(a,o)*.04),500),s.fillText(e.subtitle,l,o*.79,v),s.globalAlpha=1,s.fillStyle=e.accent,s.fillRect(l,o-l-7,Math.min(v,a*.15),5),s.fillStyle=e.textColor,s.font=c(Math.max(11,Math.min(a,o)*.032),700),s.fillText(e.footer,l,o*.9,v)}var Xp=i=>JSON.stringify([i.motion,i.wrapOffset,i.typeface,i.mount,i.wrapDepth,i.offset,i.backgroundEnabled,i.trimArtwork,i.removeImageBackground,i.imageKeyColor,i.imageKeyTolerance,i.kind,i.letterStyle,i.letterFont,i.letterLayout,i.letterSpacing,i.logoColorMode,i.logoPadding,i.template,i.content,i.brand,i.headline,i.subtitle,i.footer,i.alternate,i.background,i.accent,i.textColor,i.showCopy,i.image,i.video,i.fit,i.width,i.height]);var I_=`varying vec2 vAdUv; varying vec3 vAdWorld;
void main(){vAdUv=uv;vec4 world=modelMatrix*vec4(position,1.0);vAdWorld=world.xyz;gl_Position=projectionMatrix*viewMatrix*world;}`,D_=`varying vec2 vAdUv;varying vec3 vAdWorld;
uniform sampler2D uAdA,uAdB;
uniform float uTime,uMotion,uInterval,uBrightness,uScanlines,uVignette,uRespectDark;
uniform float uHologram;
uniform sampler2D uAdVideo;uniform vec4 uAdVideoMap;uniform float uAdVideoMode;
// Video signs sample the video itself, laid out as the canvas painter would draw it: tiled around
// a wrap sign (mode 2) or fitted to the screen (mode 1), with the canvas background around it.
vec4 adSample(vec2 uv){
 if(uAdVideoMode<0.5)return texture2D(uAdA,uv);
 vec2 q=vAdUv*uAdVideoMap.xy,dx=dFdx(q),dy=dFdy(q),p=uv*uAdVideoMap.xy+uAdVideoMap.zw;
 if(uAdVideoMode>1.5)p.x=fract(p.x);else if(p!=clamp(p,0.0,1.0))return texture2D(uAdA,uv);
 // Mip level from the unwrapped coordinate: at the tile seams fract() would pick the smallest.
 vec4 v=textureGrad(uAdVideo,p,dx,dy);
 return vec4(mix(pow((v.rgb+0.055)/1.055,vec3(2.4)),v.rgb/12.92,step(v.rgb,vec3(0.04045))),v.a); // sRGB video to linear
}
${Xo}
${rl}
void main(){
 vec2 uv=vAdUv;if(!gl_FrontFacing)uv.x=1.0-uv.x;
 if(uMotion>1.5&&uMotion<2.5)uv.x=fract(uv.x+uTime*0.12);
 vec4 texel=adSample(uv);vec3 c=texel.rgb;
 if(uHologram>0.5){
   texel=hologram(uv);if(texel.a<0.002)discard;c=texel.rgb;
   if(uRespectDark>0.5)c*=cityDarkness(vAdWorld,0.0);
   gl_FragColor=vec4(c*uBrightness,texel.a);return;
 }
 if(uMotion>2.5&&uAdVideoMode<0.5){float cycle=mod(uTime,max(uInterval*2.0,4.0));float fade=smoothstep(uInterval-0.8,uInterval+0.8,cycle)*(1.0-smoothstep(uInterval*2.0-0.8,uInterval*2.0,cycle));texel=mix(texel,texture2D(uAdB,uv),fade);c=texel.rgb;}
 if(uMotion>0.5&&uMotion<1.5){float band=abs(fract(uv.x*0.55+uv.y*0.25-uTime*0.1)-0.5);c*=1.0+0.13*exp(-band*band/0.008);}
 float line=uv.y*180.0;float aa=fwidth(line);float led=(0.5+0.5*cos(line*6.283185));led=mix(led,0.5,smoothstep(0.2,0.8,aa));c*=1.0-uScanlines*led;
 vec2 d=(vAdUv-0.5)*2.0;c*=1.0-uVignette*smoothstep(0.4,1.2,length(d));
 if(uRespectDark>0.5)c*=cityDarkness(vAdWorld,0.0);
 if(texel.a<0.002)discard;
 gl_FragColor=vec4(c*uBrightness,texel.a);
}`;function jp(i,e,t){if(t<.5)return new An(i,e);let n=He.degToRad(t),r=i/n,s=new Zr(r,r,e,48,1,!0,-n/2,n);return s.translate(0,0,-r*Math.cos(n/2)),s}function L_(i){let e=Rn(i),t=i.width,n=i.height;if(Nu(i))return i.curvature<.5?new pn(t+e*2,n+e*2,i.depth):jp(t,n,i.curvature).scale((t+e*2)/t,(n+e*2)/n,1);if(!e)return new mt;let r=new Hs,s=new Kr;if(r.moveTo(-t/2-e,-n/2-e),r.lineTo(t/2+e,-n/2-e),r.lineTo(t/2+e,n/2+e),r.lineTo(-t/2-e,n/2+e),r.closePath(),s.moveTo(-t/2,-n/2),s.lineTo(-t/2,n/2),s.lineTo(t/2,n/2),s.lineTo(t/2,-n/2),s.closePath(),r.holes.push(s),i.curvature<.5)return new wo(r,{depth:i.depth,bevelEnabled:!1}).translate(0,0,-i.depth/2);let a=[],o=[],l=He.degToRad(i.curvature),c=t/l;function u(f,p,v,b,m){for(let d=0;d<m;d++){let y=f+(p-f)*d/m,g=f+(p-f)*(d+1)/m;for(let[x,M]of[[y,v],[g,v],[g,b],[y,v],[g,b],[y,b]])a.push(c*Math.sin(x/c),M,c*(Math.cos(x/c)-Math.cos(l/2))),o.push(x/t+.5,M/n+.5)}}u(-t/2-e,t/2+e,-n/2-e,-n/2,48),u(-t/2-e,t/2+e,n/2,n/2+e,48),u(-t/2-e,-t/2,-n/2,n/2,1),u(t/2,t/2+e,-n/2,n/2,1);let h=new mt;return h.setAttribute("position",new st(a,3)),h.setAttribute("uv",new st(o,2)),h.computeVertexNormals(),h}function Yp(i,e,t,n={}){let mediaReady=!n.deferMedia;const requestedFonts=new Set();let r=new ht;r.name="RealCity.Billboards",i.add(r);let s=new Map,a=!1,o=new Lo(new Dt,7660768);o.name="RealCity.SignSelection",o.visible=!1,o.material.depthTest=!1,o.material.toneMapped=!1,o.renderOrder=999,r.add(o);let l=null;function c(){let b=s.get(l);o.visible=!!b&&b.settings.on&&e.billboardsEnabled,o.visible&&(b.group.updateWorldMatrix(!0,!0),o.box.setFromObject(b.screen),o.box.expandByScalar(.5))}let u=n.makeCanvas||(()=>document.createElement("canvas"));function h(b){
 if(!b.settings.on&&l!==b.settings.id)return;
 const video=directVideo(b),art=video?null:b.image;
 // A new frame of a video sign uploads only the video: the canvas behind it holds the background.
 if(video&&b.videoArt===Xp(b.settings)){syncVideoTexture(b,video);return;}
 const font=typeface(b.settings).match(/"([^"]+)"/)?.[1];
 if(font&&document.fonts?.load&&!requestedFonts.has(font)){
  requestedFonts.add(font);
  document.fonts.load(`800 24px "${font}"`).then(()=>{
   if(a)return;
   for(const record of s.values())if(typeface(record.settings).includes(font))h(record);
   n.onUpdate?.();
  }).catch(()=>{});
 }
 const sizes=b.canvases.map(canvas=>[canvas.width,canvas.height]);
 const alternate=b.settings.motion==="playlist";
 uh(b.canvases[0],b.settings,art,!1);alternate&&uh(b.canvases[1],b.settings,art,!0);
 b.textures.forEach((texture,index)=>{
  if(index&&!alternate)return;
  const canvas=b.canvases[index];
  if(canvas.width!==sizes[index][0]||canvas.height!==sizes[index][1]){
   // WebGL2 texture storage is immutable. A resized canvas needs a new
   // texture/source, not merely needsUpdate on the old graphics allocation.
   const replacement=billboardCanvasTexture(canvas);
   b.textures[index]=replacement;b.uniforms[index?"uAdB":"uAdA"].value=replacement;
   texture.dispose();
  }else texture.needsUpdate=!0;
 });
 jo(b.uniforms,b.settings,b.canvases[0].width,b.canvases[0].height);
 b.videoArt=video?Xp(b.settings):null;syncVideoTexture(b,video);
}function f(b){let m=new ht;m.name=b.name,r.add(m);let d=[u(),u()],y=d.map(billboardCanvasTexture),g={...t.darkUniforms,uAdA:{value:y[0]},uAdB:{value:y[1]},uTime:{value:0},uMotion:{value:0},uInterval:{value:7},uBrightness:{value:2},uScanlines:{value:0},uVignette:{value:0},uRespectDark:{value:0},uHologram:{value:0},uHoloOpacity:{value:.85},uHoloScan:{value:.12},uHoloPulse:{value:0},uHoloTexture:{value:new Xe},uHoloMotion:{value:new Xe},uHoloGrid:{value:new W},uAdTexel:{value:new W},uAdVideo:{value:null},uAdVideoMap:{value:new Xe},uAdVideoMode:{value:0}},x=new We({name:`RealCity.Ad.${b.id}`,uniforms:g,vertexShader:I_,fragmentShader:D_,depthWrite:!0,depthTest:!0,toneMapped:!1}),M=new jt({color:b.frameColor,roughness:.5,metalness:.3,side:bt,emissive:b.accent});t.shade(M);let _=new lt(new An(1,1),x),E=new lt(new pn(1,1,1),M);_.name="LED screen",E.name="Billboard housing",m.add(E,_);let P=new ht,w=new pn(1,1,1);P.name="Rooftop supports";for(let I=0;I<5;I++)P.add(new lt(w,M));m.add(P);let S=new xi(b.spillColor,0,b.spillDistance,2);return{settings:b,group:m,canvases:d,textures:y,uniforms:g,material:x,frameMaterial:M,screen:_,frame:E,supports:P,supportGeometry:w,spill:S,elapsed:0,artKey:null,geometryKey:null,image:null,imageSource:null,request:null}}function p(b){disposeBillboardVideo(b);b.request&&(b.request.onload=b.request.onerror=null,b.request.src=""),r.remove(b.group),b.group.clear(),b.screen.geometry.dispose(),b.frame.geometry.dispose(),b.supportGeometry.dispose(),b.material.dispose(),b.frameMaterial.dispose(),b.spill.dispose(),b.textures.forEach(m=>m.dispose()),b.videoTexture?.dispose(),b.canvases.forEach(m=>{m.width=1,m.height=1}),b.image=null}function v(){if(a)return;r.visible=e.billboardsEnabled;let b=new Set(e.billboards.map(m=>m.id));for(let[m,d]of s)b.has(m)||(p(d),s.delete(m));for(let m of e.billboards){let d=s.get(m.id);d||(d=f(m),s.set(m.id,d)),d.contentType!==m.content&&(d.imageSource=null,d.contentType=m.content),d.settings=m,d.group.name=m.name,d.group.visible=m.on,d.group.position.fromArray(m.position),d.group.rotation.set(...m.rotation.map(He.degToRad),"YXZ");let y=JSON.stringify([m.mount,m.wrapDepth,m.offset,m.width,m.height,m.curvature,m.depth,m.frame,m.frameEnabled,m.backgroundEnabled]);d.geometryKey!==y&&(d.screen.geometry.dispose(),d.frame.geometry.dispose(),d.screen.geometry=m.mount==="wrap"?wrapScreenGeometry(m):jp(m.width,m.height,m.curvature),d.frame.geometry=m.mount==="wrap"?new pn(m.width+2*m.offset,m.height+2*Rn(m),m.wrapDepth+2*m.offset):L_(m),d.geometryKey=y),d.frame.position.z=["blade","wrap"].includes(m.mount)?0:m.offset,d.screen.position.z=m.mount==="wrap"?0:(m.mount==="blade"?0:m.offset)+m.depth/2+.06;let g=m.kind==="hologram";d.group.userData.hologram=g,d.frame.visible=as(m),d.supports.visible=as(m)&&["rooftop","blade"].includes(m.mount)&&m.supports;let x=g||!Nu(m),M=g?en:Zn;if((d.material.transparent!==x||d.material.blending!==M)&&(d.material.transparent=x,d.material.depthWrite=!x,d.material.blending=M,d.material.needsUpdate=!0),d.uniforms.uHologram.value=g?1:0,d.uniforms.uHoloOpacity.value=m.holoOpacity,d.uniforms.uHoloScan.value=m.holoScan,d.uniforms.uHoloPulse.value=m.holoPulse,d.supports.visible){let w=-m.height/2-Rn(m)-m.roofLift,S=-m.height*.27,I=m.width*.32;for(let U=0;U<2;U++){let k=d.supports.children[U],Y=d.supports.children[U+2],z=(U?1:-1)*I;k.position.set(z,(w+S)/2,m.offset-.6),k.scale.set(.65,S-w,.65),Y.position.set(z,w+.2,m.offset-.6),Y.scale.set(2.4,.4,2.4)}let O=d.supports.children[4];O.position.set(0,S,m.offset-.6),O.scale.set(I*2,.6,.6)}d.frameMaterial.color.set(m.frameColor),d.frameMaterial.emissive.set(m.accent),d.frameMaterial.emissiveIntensity=m.frameGlow;if(m.mount==="blade"&&d.supports.visible)syncBladeBrackets(d,m);else d.supports.children.forEach(child=>child.visible=true);let _=m.doubleSided||m.mount==="blade"?bt:On;d.material.side!==_&&(d.material.side=_,d.material.needsUpdate=!0);let E=d.uniforms;if(E.uMotion.value={still:0,sweep:1,ticker:2,playlist:3}[m.motion],E.uInterval.value=m.interval,E.uBrightness.value=m.brightness*e.billboardBrightness,E.uScanlines.value=m.scanlines,E.uVignette.value=m.vignette,E.uRespectDark.value=m.respectDark?1:0,m.spill>0&&d.spill.parent!==d.group?d.group.add(d.spill):m.spill===0&&d.spill.parent&&d.group.remove(d.spill),d.spill.color.set(m.spillColor),d.spill.intensity=m.spill,d.spill.distance=m.spillDistance,d.spill.position.set(0,0,m.offset+m.depth/2+4),mediaReady&&(e.billboardsEnabled&&m.on||l===m.id)&&d.imageSource!==m.image&&(d.request&&(d.request.onload=d.request.onerror=null,d.request.src="",d.request=null),d.image=null,d.imageSource=m.image,m.image&&typeof Image<"u")){let w=m.image,S=new Image;d.request=S,S.onload=()=>{a||s.get(m.id)!==d||d.imageSource!==w||(d.image=S,d.request=null,h(d),n.onUpdate?.())},S.onerror=()=>{a||s.get(m.id)!==d||d.imageSource!==w||(d.request=null,n.onError?.(`Artwork for ${d.settings.name} could not load. Replace its artwork in Sign Studio.`))},S.src=mediaURL(w)}if(mediaReady)syncBillboardVideo(d,m,()=>{h(d);n.onUpdate?.()},n.onError,e.billboardsEnabled&&m.on||l===m.id);syncToken(d,m,()=>h(d));let P=Xp(m);(d.artKey!==P||m.on&&!d.wasVisible||l===m.id&&!d.wasSelected)&&(h(d),d.artKey=P),d.wasVisible=m.on,d.wasSelected=l===m.id,jo(d.uniforms,m,d.canvases[0].width,d.canvases[0].height)}c()}return v(),{root:r,records:s,sync:v,startMedia(){if(!mediaReady){mediaReady=true;v();}},guide(b){if(l!==b){l=b;v();}else c();},update(b){for(let m of s.values()){let d=m.settings;updateToken(m,b,e.billboardsEnabled&&e.billboardMotion&&d.on,()=>h(m));updateBillboardVideo(m,e.billboardsEnabled&&e.billboardMotion&&d.on,()=>h(m));e.billboardsEnabled&&e.billboardMotion&&d.on&&d.animate&&(m.elapsed+=b*d.speed),m.uniforms.uTime.value=m.elapsed+d.phase}},dispose(){if(!a){a=!0;for(let b of s.values())p(b);s.clear(),o.geometry.dispose(),o.material.dispose(),i.remove(r)}}}}var ha=new A(0,1,0),sl=1e-4,Ft=i=>new A().fromArray(i),U_=i=>[0,He.radToDeg(Math.atan2(i.x,i.z)),0],Zp=i=>{let e=Ft(i.normal);return{n:e,r:new A().crossVectors(ha,e).normalize()}},dh=i=>i.curvature<.5?1:Math.sin(He.degToRad(i.curvature)/2)/(He.degToRad(i.curvature)/2),cr=i=>[(i.width+2*Rn(i))*dh(i),i.height+2*Rn(i)];function ls(i,e=i.surface){let{r:t}=Zp(e),n=Ft(i.position).sub(Ft(e.center));return[n.dot(t),n.y]}function lr(i,e,t){let{r:n}=Zp(i.surface);return i.position=Ft(i.surface.center).addScaledVector(n,e).addScaledVector(ha,t).toArray(),i}function $p(i,e){return i.surface&&e.surface&&i.mount===e.mount&&i.surface.building===e.surface.building&&Ft(i.surface.normal).dot(Ft(e.surface.normal))>.999&&Math.abs(Ft(i.surface.center).sub(Ft(e.surface.center)).dot(Ft(i.surface.normal)))<3}function Kp(i){if(i.mount==="wrap")return wrapBounds(i);let e=new $t().setFromEuler(new tn(...i.rotation.map(He.degToRad),"YXZ")),t=[new A(1,0,0),ha.clone(),new A(0,0,1)].map(c=>c.applyQuaternion(e)),[n,r]=cr(i),s=He.degToRad(i.curvature),a=s<.008?0:i.width/s*(1-Math.cos(s/2)),o=(i.mount==="blade"?0:i.offset)+(as(i)?-i.depth/2:i.depth/2),l=(i.mount==="blade"?0:i.offset)+i.depth/2+.06+a;return{axes:t,half:[n/2,r/2,(l-o)/2],center:Ft(i.position).addScaledVector(t[2],(o+l)/2)}}function Jp(i,e,t=0){if(!i.on||!e.on||i.id===e.id)return!1;if(!["blade","wrap"].includes(i.mount)&&!["blade","wrap"].includes(e.mount)&&$p(i,e)){let[o,l]=ls(i),[c,u]=ls(e,i.surface),[h,f]=cr(i),[p,v]=cr(e);return Math.abs(o-c)<(h+p)/2+t-sl&&Math.abs(l-u)<(f+v)/2+t-sl}let n=Kp(i),r=Kp(e),s=r.center.clone().sub(n.center),a=[...n.axes,...r.axes];for(let o of n.axes)for(let l of r.axes)a.push(o.clone().cross(l));for(let o of a){if(o.lengthSq()<1e-10)continue;o.normalize();let l=c=>c.axes.reduce((u,h,f)=>u+Math.abs(h.dot(o))*c.half[f],0);if(Math.abs(s.dot(o))>=l(n)+l(r)+t-sl)return!1}return!0}function hh(i){
 let e=structuredClone(i),t=e.surface;if(!t)return e;
 if(!["blade","wrap"].includes(e.mount))e.mount=t.kind;
 e.rotation=U_(Ft(t.normal));
 if(e.mount==="rooftop"){e.offset=Math.min(e.offset,.8);e.depth=Math.min(e.depth,3);}
 if(e.mount==="blade"){e.rotation[1]=((e.rotation[1]+90+540)%360)-180;e.curvature=0;e.doubleSided=true;e.fitWidth=false;}
 if(e.mount==="wrap"){e.curvature=0;e.fitWidth=true;e.lockAspect=false;}
 let r=e.mount==="blade"?Math.min(40,t.width):Math.min(180,(t.width-2*e.edgeMargin)/dh(e)-2*Rn(e));
 let maxHeight=Math.min(220,t.height-2*e.edgeMargin-2*Rn(e)-(e.mount==="rooftop"?e.roofLift:0));
 if(r<4||maxHeight<4)throw new Error("This surface is too small. Choose a larger building or reduce the margin.");
 if(e.mount==="wrap"){e.width=t.width;e.height=Math.min(e.height,maxHeight);}
 else if(e.lockAspect){
  const ratio=e.aspectRatio||e.width/e.height;
  const width=Math.min(e.fitWidth?r:e.width,r,maxHeight*ratio,180);
  const height=width/ratio;
  if(width<4||height<4)throw new Error("These proportions do not fit this surface. Choose a larger building or another ratio.");
  e.width=width;e.height=height;
 }else{e.width=e.fitWidth?r:Math.min(e.width,r);e.height=Math.min(e.height,maxHeight);}
 let [l,c]=ls(e),width=e.mount==="blade"?e.depth+2*Rn(e):cr(e)[0],height=cr(e)[1];
 let limit=(t.width-width)/2-e.edgeMargin,low=e.mount==="rooftop"?e.roofLift+height/2:-t.height/2+e.edgeMargin+height/2;
 let high=e.mount==="rooftop"?low:t.height/2-e.edgeMargin-height/2;
 lr(e,e.mount==="wrap"||e.fitWidth?0:He.clamp(l,-Math.max(0,limit),Math.max(0,limit)),He.clamp(c,low,high));
 if(e.mount==="blade")e.position=Ft(e.position).addScaledVector(Ft(t.normal),e.width/2+e.offset+Rn(e)).toArray();
 if(e.mount==="wrap")e.position=Ft(e.position).addScaledVector(Ft(t.normal),-e.wrapDepth/2).toArray();
 return e;
}
function al(i,e,{search:t=!0}={}){let n=hh(i),r=v=>e.every(b=>!Jp(v,b,Math.max(v.gap,b.gap||0)));if(r(n)||!n.on)return n;if(!n.surface||!t)throw new Error("That position overlaps another billboard. Dock a copy or choose a free area.");let s=n.surface,[a,o]=ls(n),[l,c]=cr(n),u=[a,0],h=[o],f=(s.width-l)/2-n.edgeMargin;u.push(-f,f),n.mount!=="rooftop"&&h.push(-s.height/2+n.edgeMargin+c/2,s.height/2-n.edgeMargin-c/2);for(let v of e){if(!$p(n,v)||!v.on)continue;let[b,m]=ls(v,s),[d,y]=cr(v),g=Math.max(n.gap,v.gap||0);u.push(b-(d+l)/2-g,b+(d+l)/2+g),n.mount!=="rooftop"&&h.push(m-(y+c)/2-g,m+(y+c)/2+g)}let p=[];for(let v of u)for(let b of h){let m=hh(lr(structuredClone(n),v,b));p.push({p:m,d:(v-a)**2+(b-o)**2})}p.sort((v,b)=>v.d-b.d);for(let v of p)if(r(v.p))return v.p;throw new Error("No free space on this surface. Use a smaller screen, dock a copy, or choose another building.")}function O_(i,e,t){let n=i.find(d=>d.id===e);if(!n?.surface)throw new Error("Place this billboard on a building first.");if(!["left","right","above","below"].includes(t))throw new Error("Choose a docking edge.");if(n.mount==="rooftop"&&["above","below"].includes(t))throw new Error("Rooftop screens dock side by side.");let r=i.filter(d=>d.id!==e),s=structuredClone(n),a=ea(`${s.name.slice(0,94)} copy`,s);s.fitWidth=a.fitWidth=!1,a.on=!0;let o=["left","right"].includes(t),l=["left","below"].includes(t)?-1:1,[c,u]=ls(s),[h,f]=cr(s),p=s.gap;lr(a,c+(o?l*(h+p):0),u+(o?0:l*(f+p)));let v=hh(a);if(Ft(v.position).distanceTo(Ft(a.position))<sl&&[...r,s].every(d=>!Jp(v,d,Math.max(p,d.gap||0))))return[...i.map(d=>d.id===e?s:d),v];if(o){if(s.width=a.width=(h-p)/2/dh(s)-2*Rn(s),s.width<4)throw new Error("This tile is too narrow to split.");lr(s,c-l*(h+p)/4,u),lr(a,c+l*(h+p)/4,u)}else{if(s.height=a.height=(f-p)/2-2*Rn(s),s.height<4)throw new Error("This tile is too short to split.");lr(s,c,u-l*(f+p)/4),lr(a,c,u+l*(f+p)/4)}let b=al(s,r,{search:!1}),m=al(a,[...r,b],{search:!1});return[...i.map(d=>d.id===e?b:d),m]}function F_(i,e,t){if(Math.abs(t.y)>.2)return null;let n=t.clone();n.y=0,n.normalize();let r=new A().crossVectors(ha,n),s=i.geometry.attributes.position,a=new A,o=1/0,l=-1/0,c=1/0,u=-1/0,h=0;for(let p=0;p<s.count;p++){if(a.fromBufferAttribute(s,p).applyMatrix4(i.matrixWorld),Math.abs(a.clone().sub(e).dot(n))>.75)continue;let v=a.dot(r);o=Math.min(o,v),l=Math.max(l,v),c=Math.min(c,a.y),u=Math.max(u,a.y),h++}if(h<3||l-o<8||u-c<8)return null;let f=n.clone().multiplyScalar(e.dot(n)).addScaledVector(r,(o+l)/2);return f.y=(c+u)/2,{building:i.userData.billboardKey||i.name||i.uuid,kind:"facade",center:f.toArray(),normal:n.toArray(),width:l-o,height:u-c}}function Qp(i,e){let t=null,n=[],r=new Map,s=new Map,a=new Map,o=new Map,l=y=>`${y.building}:${y.kind}:${y.center.map(g=>g.toFixed(2))}:${y.normal.map(g=>g.toFixed(3))}`,c=y=>(y&&s.set(l(y),y),structuredClone(y));function u(){let y=i();if(y!==t){t=y,r.clear(),s.clear(),a.clear(),o.clear(),n=[],y?.updateMatrixWorld(!0);let g=0;y?.traverse(x=>{if(!x.isMesh||x.userData.cat!=="buildings")return;x.geometry.boundingBox||x.geometry.computeBoundingBox();let M=x.geometry.boundingBox.clone().applyMatrix4(x.matrixWorld),_=M.getSize(new A);x.userData.billboardKey=`building-${g++}`,_.y>25&&Math.min(_.x,_.z)>10&&Math.max(_.x,_.z)<180&&n.push({mesh:x,box:M,size:_,center:M.getCenter(new A)})})}return n}function h(y){u();let g=y.face.normal.clone().applyNormalMatrix(new et().getNormalMatrix(y.object.matrixWorld));g.dot(y.rayDirection||e().sub(y.point))<0&&g.negate();let x=`${y.object.userData.billboardKey}:${g.toArray().map(M=>M.toFixed(3))}:${y.point.dot(g).toFixed(1)}`;return r.has(x)||r.set(x,F_(y.object,y.point,g)),c(r.get(x))}function f(y,g){let x=l(g);if(o.has(x))return c(o.get(x));let M=Ft(g.normal),_=new A().crossVectors(ha,M),E=Ft(g.center);E.y=y.box.max.y+2;for(let P of[3,6,10,y.size.x*.25]){let w=E.clone().addScaledVector(M,-P),S=new yi(w,new A(0,-1,0)),I=S.intersectObject(y.mesh,!1)[0];if(!I||I.point.y<y.box.max.y-20)continue;let O=I.face.normal.clone().applyNormalMatrix(new et().getNormalMatrix(y.mesh.matrixWorld));if(Math.abs(O.y)<.8)continue;let U=y.mesh.geometry.attributes.position,k=new A,Y=1/0,z=-1/0;for(let ee=0;ee<U.count;ee++)k.fromBufferAttribute(U,ee).applyMatrix4(y.mesh.matrixWorld),!(Math.abs(k.y-I.point.y)>.75||Math.abs(k.clone().sub(I.point).dot(M))>Math.max(2,P))&&(Y=Math.min(Y,k.dot(_)),z=Math.max(z,k.dot(_)));if(z-Y<8)continue;let Z=I.point.clone().addScaledVector(_,(Y+z)/2-I.point.dot(_)),V={building:g.building,kind:"rooftop",center:Z.toArray(),normal:g.normal,width:z-Y,height:80};return o.set(x,V),c(V)}return o.set(x,null),null}function p(y="facade"){let g=e(),x=[...u()].sort((_,E)=>g.distanceTo(_.center)-_.size.y*.7-(g.distanceTo(E.center)-E.size.y*.7)),M=[];for(let _ of x){if(!_.mesh.visible)continue;let E=g.clone().sub(_.center),P=Math.abs(E.x)>Math.abs(E.z)?[[Math.sign(E.x)||1,0,0],[0,0,Math.sign(E.z)||1]]:[[0,0,Math.sign(E.z)||1],[Math.sign(E.x)||1,0,0]];for(let w of P){let S=Ft(w),I=_.center.clone();I.y=_.box.min.y+_.size.y*.68;let O=`${_.mesh.userData.billboardKey}:${w}`;if(!a.has(O)){let Y=new yi(I.clone().addScaledVector(S,Math.max(_.size.x,_.size.z)+20),S.clone().negate()),z=Y.intersectObject(_.mesh,!1)[0];z&&(z.rayDirection=S),a.set(O,z?h(z):null)}let U=a.get(O);if(!U)continue;let k=y==="rooftop"?f(_,U):U;k&&M.push(k)}}return M}function v(y){u();const mount=y.mount==="rooftop"?"rooftop":"facade";if(y.surface&&y.surface.kind!==mount){const match=p(mount).find(S=>S.building===y.surface.building&&Ft(S.normal).dot(Ft(y.surface.normal))>.99)||p(mount).find(S=>S.building===y.surface.building);if(match)return match;}if(y.surface?.kind===mount){if(s.has(l(y.surface)))return c(s.get(l(y.surface)));let _=p(y.mount);if(s.has(l(y.surface)))return c(s.get(l(y.surface)));let E=_.find(P=>P.building===y.surface.building&&Ft(P.normal).dot(Ft(y.surface.normal))>.999);if(E)return E}let g=new A(0,0,1).applyEuler(new tn(...y.rotation.map(He.degToRad),"YXZ")),x=new yi(Ft(y.position).addScaledVector(g,40),g.clone().negate(),0,250),M=x.intersectObjects(n.map(_=>_.mesh),!1)[0];if(M){M.rayDirection=g;let _=h(M);if(_)return y.mount==="rooftop"?f(n.find(E=>E.mesh===M.object),_):_}return p(y.mount).sort((_,E)=>Ft(_.center).distanceTo(Ft(y.position))-Ft(E.center).distanceTo(Ft(y.position)))[0]||null}function b(y,g){let x=structuredClone(y);if(x.surface=v(x),!x.surface)throw new Error("No usable building surface found. Choose a building facade or roof.");return al(dimensions(x),g)}function m(y,g){let x=p(y.mount),M=_=>g.filter(E=>E.on&&E.surface?.building===_.building&&E.mount===_.kind).length;x.sort((_,E)=>M(_)-M(E));for(let _ of x)try{return al(dimensions({...structuredClone(y),surface:_,position:_.center}),g)}catch{}return null}function dimensions(sign){
 if(sign.mount==="wrap"){
  const building=u().find(b=>b.mesh.userData.billboardKey===sign.surface.building);
  if(!building)throw new Error("Choose a building for the wraparound screen.");
  const normal=Ft(sign.surface.normal),pos=building.mesh.geometry.attributes.position,point=new A();
  let back=Infinity,front=-Infinity;
  for(let k=0;k<pos.count;k++){point.fromBufferAttribute(pos,k).applyMatrix4(building.mesh.matrixWorld);const value=point.dot(normal);back=Math.min(back,value);front=Math.max(front,value);}
  sign.wrapDepth=Math.min(500,front-back);
  // The front plane and rear plane define the envelope of this building.
  const center=Ft(sign.surface.center);center.addScaledVector(normal,front-center.dot(normal));sign.surface={...sign.surface,center:center.toArray()};
 }
 return sign;
}
function d(y,{repair:g=!1}={}){let x=[],M=[];for(let _ of y){if(!_.on){x.push(structuredClone(_));continue}try{x.push(b(_,x))}catch(E){if(!g)throw E;let P=m(_,x);P?x.push(P):(x.push({...structuredClone(_),on:!1}),M.push(_.name))}}return{billboards:x,unplaced:M}}return{fit:b,suggest:m,layout:d,candidates:p,dock:O_,surfaceAt(y,g){u();let x=n.find(M=>M.mesh===y.object);if(!x)return null;if(g==="rooftop"){let M=p("facade").find(_=>_.building===x.mesh.userData.billboardKey);return M?f(x,M):null}return h(y)}}}var fa={on:!1,style:"spectral",blend:"add",opacity:.22,color:"#62d9ff",accent:"#e56bff",coverage:.28,scale:18,softness:.65,speed:.22,animate:!0,phase:0,drift:0,target:"buildings",respectDark:!0},N_=6;function fh(i,e={}){let t=structuredClone(i);if(Array.isArray(t.overlays))t.overlays=t.overlays.map(n=>n&&typeof n=="object"&&!Array.isArray(n)?{...fa,...n}:n);else if(!Object.hasOwn(t,"overlays")&&t.overlay&&typeof t.overlay=="object"&&!Array.isArray(t.overlay)){let n=e.overlays?.[0];t.overlays=[{...fa,...e.overlay,...n,...t.overlay,id:n?.id||"legacy-overlay",name:n?.name||{spectral:"Spectral edges",ribbon:"Scan ribbon",fragments:"Data fragments",interference:"Interference"}[t.overlay.style]||"City overlay"}]}return t}var B_=(i="Dark light")=>({name:i,on:!0,shape:"radial",position:[0,110,0],size:[130,160,130],rotation:0,softness:.8,strength:.55,target:"both"}),k_=i=>typeof i=="string"&&/^#[\da-f]{6}$/i.test(i),em=i=>i&&typeof i=="object"&&!Array.isArray(i),cn=i=>{throw new TypeError(`Invalid value for \u201C${i}\u201D.`)};function da(i,e,t,n){(typeof i!="number"||!Number.isFinite(i)||i<e||i>t)&&cn(n)}function ph(i){function e(t,n,r=!1){em(t)||cn(n);let s={opacity:[0,.85],coverage:[0,1],scale:[4,80],softness:[.02,1],speed:[0,2],phase:[0,100],drift:[0,3]},a={style:["spectral","ribbon","fragments","interference"],blend:["add","mix"],target:["buildings","all"]};for(let[o,l]of Object.entries(t))r&&["id","name"].includes(o)||(Object.hasOwn(fa,o)||cn(`${n}.${o}`),s[o]?da(l,...s[o],`${n}.${o}`):a[o]?a[o].includes(l)||cn(`${n}.${o}`):["color","accent"].includes(o)?k_(l)||cn(`${n}.${o}`):typeof l!="boolean"&&cn(`${n}.${o}`));r&&((typeof t.id!="string"||!/^[a-zA-Z0-9_-]{1,100}$/.test(t.id))&&cn(`${n}.id`),(typeof t.name!="string"||!t.name.trim()||t.name.length>100)&&cn(`${n}.name`))}if("overlay"in i&&e(i.overlay,"overlay"),"overlays"in i){(!Array.isArray(i.overlays)||i.overlays.length>N_)&&cn("overlays");let t=new Set;i.overlays.forEach((n,r)=>{e(n,`overlays[${r}]`,!0),t.has(n.id)&&cn(`overlays[${r}].id`),t.add(n.id)})}"darkLights"in i&&((!Array.isArray(i.darkLights)||i.darkLights.length>6)&&cn("darkLights"),i.darkLights.forEach((t,n)=>{let r=`darkLights[${n}]`;em(t)||cn(r),Object.keys(t).some(s=>!Object.hasOwn(B_(),s))&&cn(r),(typeof t.name!="string"||t.name.length>100||typeof t.on!="boolean")&&cn(r),(!["radial","box","gradient"].includes(t.shape)||!["base","overlay","both"].includes(t.target))&&cn(r);for(let[s,a,o]of[["position",-2e3,2e3],["size",1,1500]])(!Array.isArray(t[s])||t[s].length!==3)&&cn(`${r}.${s}`),t[s].forEach(l=>da(l,a,o,`${r}.${s}`));da(t.rotation,-180,180,`${r}.rotation`),da(t.softness,.02,1,`${r}.softness`),da(t.strength,0,1,`${r}.strength`)}))}function mh(i,e){if(e===Nf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Js||e===No){let t=i.getIndex();if(t===null){let a=[],o=i.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)a.push(l);i.setIndex(a),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,r=[];if(e===Js)for(let a=1;a<=n;a++)r.push(t.getX(0)),r.push(t.getX(a)),r.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(r.push(t.getX(a)),r.push(t.getX(a+1)),r.push(t.getX(a+2))):(r.push(t.getX(a+2)),r.push(t.getX(a+1)),r.push(t.getX(a)));r.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let s=i.clone();return s.setIndex(r),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var ma=class extends bi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Sh(t)}),this.register(function(t){return new Mh(t)}),this.register(function(t){return new Dh(t)}),this.register(function(t){return new Lh(t)}),this.register(function(t){return new Uh(t)}),this.register(function(t){return new Th(t)}),this.register(function(t){return new Eh(t)}),this.register(function(t){return new Ah(t)}),this.register(function(t){return new Ch(t)}),this.register(function(t){return new _h(t)}),this.register(function(t){return new Rh(t)}),this.register(function(t){return new wh(t)}),this.register(function(t){return new Ih(t)}),this.register(function(t){return new Ph(t)}),this.register(function(t){return new xh(t)}),this.register(function(t){return new Oh(t)}),this.register(function(t){return new Fh(t)})}load(e,t,n,r){let s=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=qi.extractUrlBase(e);a=qi.resolveURL(c,this.path)}else a=qi.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){r?r(c):console.error(c),s.manager.itemError(e),s.manager.itemEnd(e)},l=new Xs(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{s.parse(c,a,function(u){t(u),s.manager.itemEnd(e)},o)}catch(u){o(u)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let s,a={},o={},l=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===sm){try{a[ct.KHR_BINARY_GLTF]=new Nh(e)}catch(h){r&&r(h);return}s=JSON.parse(a[ct.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Wh(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[h.name]=h,a[h.name]=!0}if(s.extensionsUsed)for(let u=0;u<s.extensionsUsed.length;++u){let h=s.extensionsUsed[u],f=s.extensionsRequired||[];switch(h){case ct.KHR_MATERIALS_UNLIT:a[h]=new yh;break;case ct.KHR_DRACO_MESH_COMPRESSION:a[h]=new Bh(s,this.dracoLoader);break;case ct.KHR_TEXTURE_TRANSFORM:a[h]=new kh;break;case ct.KHR_MESH_QUANTIZATION:a[h]=new zh;break;default:f.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,s){n.parse(e,t,r,s)})}};function z_(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var ct={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},xh=class{constructor(e){this.parser=e,this.name=ct.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,r=t.cache.get(n);if(r)return r;let s=t.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],c,u=new ae(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],Jt);let h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new ts(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new xi(u),c.distance=h;break;case"spot":c=new es(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,Mi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),r=Promise.resolve(c),t.cache.add(n,r),r}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,s=n.json.nodes[e],o=(s.extensions&&s.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},yh=class{constructor(){this.name=ct.KHR_MATERIALS_UNLIT}getMaterialType(){return zt}extendParams(e,t,n){let r=[];e.color=new ae(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let a=s.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Jt),e.opacity=a[3]}s.baseColorTexture!==void 0&&r.push(n.assignTexture(e,"map",s.baseColorTexture,wt))}return Promise.all(r)}},_h=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}},Sh=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],a=r.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new W(o,o)}return Promise.all(s)}},Mh=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name];return t.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}},wh=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],a=r.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(s)}},Th=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[];t.sheenColor=new ae(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=r.extensions[this.name];if(a.sheenColorFactor!==void 0){let o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],Jt)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&s.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,wt)),a.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(s)}},Eh=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],a=r.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&s.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(s)}},Ah=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],a=r.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&s.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let o=a.attenuationColor||[1,1,1];return t.attenuationColor=new ae().setRGB(o[0],o[1],o[2],Jt),Promise.all(s)}},Ch=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}},Rh=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],a=r.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&s.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));let o=a.specularColorFactor||[1,1,1];return t.specularColor=new ae().setRGB(o[0],o[1],o[2],Jt),a.specularColorTexture!==void 0&&s.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,wt)),Promise.all(s)}},Ph=class{constructor(e){this.parser=e,this.name=ct.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],a=r.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&s.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(s)}},Ih=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],a=r.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&s.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(s)}},Dh=class{constructor(e){this.parser=e,this.name=ct.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let s=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,a)}},Lh=class{constructor(e){this.parser=e,this.name=ct.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,r=n.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],o=r.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,a.source,l);if(r.extensionsRequired&&r.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Uh=class{constructor(e){this.parser=e,this.name=ct.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,r=n.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],o=r.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,a.source,l);if(r.extensionsRequired&&r.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Oh=class{constructor(e){this.name=ct.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let r=n.extensions[this.name],s=this.parser.getDependency("buffer",r.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(o){let l=r.byteOffset||0,c=r.byteLength||0,u=r.count,h=r.byteStride,f=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,h,f,r.mode,r.filter).then(function(p){return p.buffer}):a.ready.then(function(){let p=new ArrayBuffer(u*h);return a.decodeGltfBuffer(new Uint8Array(p),u,h,f,r.mode,r.filter),p})})}else return null}},Fh=class{constructor(e){this.name=ct.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let c of r.primitives)if(c.mode!==Bn.TRIANGLES&&c.mode!==Bn.TRIANGLE_STRIP&&c.mode!==Bn.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(u=>(l[c]=u,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],f=c[0].count,p=[];for(let v of h){let b=new je,m=new A,d=new $t,y=new A(1,1,1),g=new Fn(v.geometry,v.material,f);for(let x=0;x<f;x++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,x),l.ROTATION&&d.fromBufferAttribute(l.ROTATION,x),l.SCALE&&y.fromBufferAttribute(l.SCALE,x),g.setMatrixAt(x,b.compose(m,d,y));for(let x in l)if(x==="_COLOR_0"){let M=l[x];g.instanceColor=new Gn(M.array,M.itemSize,M.normalized)}else x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"&&v.geometry.setAttribute(x,l[x]);St.prototype.copy.call(g,v),this.parser.assignFinalMaterial(g),p.push(g)}return u.isGroup?(u.clear(),u.add(...p),u):p[0]}))}},sm="glTF",pa=12,tm={JSON:1313821514,BIN:5130562},Nh=class{constructor(e){this.name=ct.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,pa),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==sm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let r=this.header.length-pa,s=new DataView(e,pa),a=0;for(;a<r;){let o=s.getUint32(a,!0);a+=4;let l=s.getUint32(a,!0);if(a+=4,l===tm.JSON){let c=new Uint8Array(e,pa+a,o);this.content=n.decode(c)}else if(l===tm.BIN){let c=pa+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Bh=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ct.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,s=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let u in a){let h=Vh[u]||u.toLowerCase();o[h]=a[u]}for(let u in e.attributes){let h=Vh[u]||u.toLowerCase();if(a[u]!==void 0){let f=n.accessors[e.attributes[u]],p=cs[f.componentType];c[h]=p.name,l[h]=f.normalized===!0}}return t.getDependency("bufferView",s).then(function(u){return new Promise(function(h,f){r.decodeDracoFile(u,function(p){for(let v in p.attributes){let b=p.attributes[v],m=l[v];m!==void 0&&(b.normalized=m)}h(p)},o,c,Jt,f)})})}},kh=class{constructor(){this.name=ct.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},zh=class{constructor(){this.name=ct.KHR_MESH_QUANTIZATION}},ol=class extends Hi{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r*3+r;for(let a=0;a!==r;a++)t[a]=n[s+a];return t}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,u=r-t,h=(n-t)/u,f=h*h,p=f*h,v=e*c,b=v-c,m=-2*p+3*f,d=p-f,y=1-m,g=d-f+h;for(let x=0;x!==o;x++){let M=a[b+x+o],_=a[b+x+l]*u,E=a[v+x+o],P=a[v+x]*u;s[x]=y*M+g*_+m*E+d*P}return s}},H_=new $t,Hh=class extends ol{interpolate_(e,t,n,r){let s=super.interpolate_(e,t,n,r);return H_.fromArray(s).normalize().toArray(s),s}},Bn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},cs={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},nm={9728:It,9729:an,9984:yu,9985:Ms,9986:Pr,9987:Kn},im={33071:ui,33648:Ds,10497:Gt},gh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Vh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Yi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},V_={CUBICSPLINE:void 0,LINEAR:Hr,STEP:zr},vh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function G_(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new jt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:On})),i.DefaultMaterial}function ur(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Mi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function W_(i,e,t){let n=!1,r=!1,s=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(r=!0),h.COLOR_0!==void 0&&(s=!0),n&&r&&s)break}if(!n&&!r&&!s)return Promise.resolve(i);let a=[],o=[],l=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(n){let f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;a.push(f)}if(r){let f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;o.push(f)}if(s){let f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;l.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let u=c[0],h=c[1],f=c[2];return n&&(i.morphAttributes.position=u),r&&(i.morphAttributes.normal=h),s&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function q_(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,r=t.length;n<r;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function X_(i){let e,t=i.extensions&&i.extensions[ct.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+bh(t.attributes):e=i.indices+":"+bh(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,r=i.targets.length;n<r;n++)e+=":"+bh(i.targets[n]);return e}function bh(i){let e="",t=Object.keys(i).sort();for(let n=0,r=t.length;n<r;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Gh(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function j_(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Y_=new je,Wh=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new z_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=-1,s=!1,a=-1;if(typeof navigator<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);r=n&&l?parseInt(l[1],10):-1,s=o.indexOf("Firefox")>-1,a=s?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&r<17||s&&a<98?this.textureLoader=new Wi(this.options.manager):this.textureLoader=new Do(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Xs(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][r.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:r.asset,parser:n,userData:{}};return ur(s,o,r),Mi(o,r),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let r=0,s=t.length;r<s;r++){let a=t[r].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let r=0,s=e.length;r<s;r++){let a=e[r];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),s=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,u]of a.children.entries())s(u,o.children[c])};return s(n,r),r.name+="_instance_"+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let s=e(t[r]);s&&n.push(s)}return n}getDependency(e,t){let n=e+":"+t,r=this.cache.get(n);if(!r){switch(e){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":r=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!r)throw new Error("Unknown type: "+e);break}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(s,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ct.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(s,a){n.load(qi.resolveURL(t.uri,r.path),s,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let r=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+r)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let a=gh[r.type],o=cs[r.componentType],l=r.normalized===!0,c=new o(r.count*a);return Promise.resolve(new Rt(c,a,l))}let s=[];return r.bufferView!==void 0?s.push(this.getDependency("bufferView",r.bufferView)):s.push(null),r.sparse!==void 0&&(s.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(s).then(function(a){let o=a[0],l=gh[r.type],c=cs[r.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,f=r.byteOffset||0,p=r.bufferView!==void 0?n.bufferViews[r.bufferView].byteStride:void 0,v=r.normalized===!0,b,m;if(p&&p!==h){let d=Math.floor(f/p),y="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+d+":"+r.count,g=t.cache.get(y);g||(b=new c(o,d*p,r.count*p/u),g=new Fs(b,p/u),t.cache.add(y,g)),m=new Ns(g,l,f%p/u,v)}else o===null?b=new c(r.count*l):b=new c(o,f,r.count*l),m=new Rt(b,l,v);if(r.sparse!==void 0){let d=gh.SCALAR,y=cs[r.sparse.indices.componentType],g=r.sparse.indices.byteOffset||0,x=r.sparse.values.byteOffset||0,M=new y(a[1],g,r.sparse.count*d),_=new c(a[2],x,r.sparse.count*l);o!==null&&(m=new Rt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let E=0,P=M.length;E<P;E++){let w=M[E];if(m.setX(w,_[E*l]),l>=2&&m.setY(w,_[E*l+1]),l>=3&&m.setZ(w,_[E*l+2]),l>=4&&m.setW(w,_[E*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=v}return m})}loadTexture(e){let t=this.json,n=this.options,s=t.textures[e].source,a=t.images[s],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,s,o)}loadTextureImage(e,t,n){let r=this,s=this.json,a=s.textures[e],o=s.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);let f=(s.samplers||{})[a.sampler]||{};return u.magFilter=nm[f.magFilter]||an,u.minFilter=nm[f.minFilter]||Kn,u.wrapS=im[f.wrapS]||Gt,u.wrapT=im[f.wrapT]||Gt,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==It&&u.minFilter!==an,r.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,r=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let a=r.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1;if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(h){c=!0;let f=new Blob([h],{type:a.mimeType});return l=o.createObjectURL(f),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(l).then(function(h){return new Promise(function(f,p){let v=f;t.isImageBitmapLoader===!0&&(v=function(b){let m=new Zt(b);m.needsUpdate=!0,f(m)}),t.load(qi.resolveURL(h,s.path),v,void 0,p)})}).then(function(h){return c===!0&&o.revokeObjectURL(l),Mi(h,a),h.userData.mimeType=a.mimeType||j_(a.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,r){let s=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),s.extensions[ct.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[ct.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=s.associations.get(a);a=s.extensions[ct.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),s.associations.set(a,l)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new ks,yn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Wn,yn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(r||s||a){let o="ClonedMaterial:"+n.uuid+":";r&&(o+="derivative-tangents:"),s&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),s&&(l.vertexColors=!0),a&&(l.flatShading=!0),r&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return jt}loadMaterial(e){let t=this,n=this.json,r=this.extensions,s=n.materials[e],a,o={},l=s.extensions||{},c=[];if(l[ct.KHR_MATERIALS_UNLIT]){let h=r[ct.KHR_MATERIALS_UNLIT];a=h.getMaterialType(),c.push(h.extendParams(o,s,t))}else{let h=s.pbrMetallicRoughness||{};if(o.color=new ae(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){let f=h.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],Jt),o.opacity=f[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",h.baseColorTexture,wt)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}s.doubleSided===!0&&(o.side=bt);let u=s.alphaMode||vh.OPAQUE;if(u===vh.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===vh.MASK&&(o.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&a!==zt&&(c.push(t.assignTexture(o,"normalMap",s.normalTexture)),o.normalScale=new W(1,1),s.normalTexture.scale!==void 0)){let h=s.normalTexture.scale;o.normalScale.set(h,h)}if(s.occlusionTexture!==void 0&&a!==zt&&(c.push(t.assignTexture(o,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&a!==zt){let h=s.emissiveFactor;o.emissive=new ae().setRGB(h[0],h[1],h[2],Jt)}return s.emissiveTexture!==void 0&&a!==zt&&c.push(t.assignTexture(o,"emissiveMap",s.emissiveTexture,wt)),Promise.all(c).then(function(){let h=new a(o);return s.name&&(h.name=s.name),Mi(h,s),t.associations.set(h,{materials:e}),s.extensions&&ur(r,h,s),h})}createUniqueName(e){let t=Ct.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function s(o){return n[ct.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return rm(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],u=X_(c),h=r[u];if(h)a.push(h.promise);else{let f;c.extensions&&c.extensions[ct.KHR_DRACO_MESH_COMPRESSION]?f=s(c):f=rm(new mt,c,t),r[u]={primitive:c,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,s=n.meshes[e],a=s.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let u=a[l].material===void 0?G_(this.cache):this.getDependency("material",a[l].material);o.push(u)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let p=0,v=u.length;p<v;p++){let b=u[p],m=a[p],d,y=c[p];if(m.mode===Bn.TRIANGLES||m.mode===Bn.TRIANGLE_STRIP||m.mode===Bn.TRIANGLE_FAN||m.mode===void 0)d=s.isSkinnedMesh===!0?new fo(b,y):new lt(b,y),d.isSkinnedMesh===!0&&d.normalizeSkinWeights(),m.mode===Bn.TRIANGLE_STRIP?d.geometry=mh(d.geometry,No):m.mode===Bn.TRIANGLE_FAN&&(d.geometry=mh(d.geometry,Js));else if(m.mode===Bn.LINES)d=new Jn(b,y);else if(m.mode===Bn.LINE_STRIP)d=new jr(b,y);else if(m.mode===Bn.LINE_LOOP)d=new vo(b,y);else if(m.mode===Bn.POINTS)d=new ki(b,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(d.geometry.morphAttributes).length>0&&q_(d,s),d.name=t.createUniqueName(s.name||"mesh_"+e),Mi(d,s),m.extensions&&ur(r,d,m),t.assignFinalMaterial(d),h.push(d)}for(let p=0,v=h.length;p<v;p++)t.associations.set(h[p],{meshes:e,primitives:p});if(h.length===1)return s.extensions&&ur(r,h[0],s),h[0];let f=new ht;s.extensions&&ur(r,f,s),t.associations.set(f,{meshes:e});for(let p=0,v=h.length;p<v;p++)f.add(h[p]);return f})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Ht(He.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type==="orthographic"&&(t=new $n(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Mi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let r=0,s=t.joints.length;r<s;r++)n.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(r){let s=r.pop(),a=r,o=[],l=[];for(let c=0,u=a.length;c<u;c++){let h=a[c];if(h){o.push(h);let f=new je;s!==null&&f.fromArray(s.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new po(o,l)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],s=r.name?r.name:"animation_"+e,a=[],o=[],l=[],c=[],u=[];for(let h=0,f=r.channels.length;h<f;h++){let p=r.channels[h],v=r.samplers[p.sampler],b=p.target,m=b.node,d=r.parameters!==void 0?r.parameters[v.input]:v.input,y=r.parameters!==void 0?r.parameters[v.output]:v.output;b.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",d)),l.push(this.getDependency("accessor",y)),c.push(v),u.push(b))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){let f=h[0],p=h[1],v=h[2],b=h[3],m=h[4],d=[];for(let y=0,g=f.length;y<g;y++){let x=f[y],M=p[y],_=v[y],E=b[y],P=m[y];if(x===void 0)continue;x.updateMatrix&&x.updateMatrix();let w=n._createAnimationTracks(x,M,_,E,P);if(w)for(let S=0;S<w.length;S++)d.push(w[S])}return new Po(s,void 0,d)})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency("mesh",r.mesh).then(function(s){let a=n._getNodeRef(n.meshCache,r.mesh,s);return r.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=r.weights.length;l<c;l++)o.morphTargetInfluences[l]=r.weights[l]}),a})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],s=n._loadNodeShallow(e),a=[],o=r.children||[];for(let c=0,u=o.length;c<u;c++)a.push(n.getDependency("node",o[c]));let l=r.skin===void 0?Promise.resolve(null):n.getDependency("skin",r.skin);return Promise.all([s,Promise.all(a),l]).then(function(c){let u=c[0],h=c[1],f=c[2];f!==null&&u.traverse(function(p){p.isSkinnedMesh&&p.bind(f,Y_)});for(let p=0,v=h.length;p<v;p++)u.add(h[p]);return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],a=s.name?r.createUniqueName(s.name):"",o=[],l=r._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),s.camera!==void 0&&o.push(r.getDependency("camera",s.camera).then(function(c){return r._getNodeRef(r.cameraCache,s.camera,c)})),r._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let u;if(s.isBone===!0?u=new Bs:c.length>1?u=new ht:c.length===1?u=c[0]:u=new St,u!==c[0])for(let h=0,f=c.length;h<f;h++)u.add(c[h]);if(s.name&&(u.userData.name=s.name,u.name=a),Mi(u,s),s.extensions&&ur(n,u,s),s.matrix!==void 0){let h=new je;h.fromArray(s.matrix),u.applyMatrix4(h)}else s.translation!==void 0&&u.position.fromArray(s.translation),s.rotation!==void 0&&u.quaternion.fromArray(s.rotation),s.scale!==void 0&&u.scale.fromArray(s.scale);return r.associations.has(u)||r.associations.set(u,{}),r.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,s=new ht;n.name&&(s.name=r.createUniqueName(n.name)),Mi(s,n),n.extensions&&ur(t,s,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(r.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let u=0,h=l.length;u<h;u++)s.add(l[u]);let c=u=>{let h=new Map;for(let[f,p]of r.associations)(f instanceof yn||f instanceof Zt)&&h.set(f,p);return u.traverse(f=>{let p=r.associations.get(f);p!=null&&h.set(f,p)}),h};return r.associations=c(s),s})}_createAnimationTracks(e,t,n,r,s){let a=[],o=e.name?e.name:e.uuid,l=[];Yi[s.path]===Yi.weights?e.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(o);let c;switch(Yi[s.path]){case Yi.weights:c=mi;break;case Yi.rotation:c=gi;break;case Yi.position:case Yi.scale:c=vi;break;default:n.itemSize===1?c=mi:c=vi;break}let u=r.interpolation!==void 0?V_[r.interpolation]:Hr,h=this._getArrayFromAccessor(n);for(let f=0,p=l.length;f<p;f++){let v=new c(l[f]+"."+Yi[s.path],t.array,h,u);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(v),a.push(v)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Gh(t.constructor),r=new Float32Array(t.length);for(let s=0,a=t.length;s<a;s++)r[s]=t[s]*n;t=r}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let r=this instanceof gi?Hh:ol;return new r(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function K_(i,e,t){let n=e.attributes,r=new Dt;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(r.set(new A(l[0],l[1],l[2]),new A(c[0],c[1],c[2])),o.normalized){let u=Gh(cs[o.componentType]);r.min.multiplyScalar(u),r.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let o=new A,l=new A;for(let c=0,u=s.length;c<u;c++){let h=s[c];if(h.POSITION!==void 0){let f=t.json.accessors[h.POSITION],p=f.min,v=f.max;if(p!==void 0&&v!==void 0){if(l.setX(Math.max(Math.abs(p[0]),Math.abs(v[0]))),l.setY(Math.max(Math.abs(p[1]),Math.abs(v[1]))),l.setZ(Math.max(Math.abs(p[2]),Math.abs(v[2]))),f.normalized){let b=Gh(cs[f.componentType]);l.multiplyScalar(b)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(o)}i.boundingBox=r;let a=new fn;r.getCenter(a.center),a.radius=r.min.distanceTo(r.max)/2,i.boundingSphere=a}function rm(i,e,t){let n=e.attributes,r=[];function s(a,o){return t.getDependency("accessor",a).then(function(l){i.setAttribute(o,l)})}for(let a in n){let o=Vh[a]||a.toLowerCase();o in i.attributes||r.push(s(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});r.push(a)}return ot.workingColorSpace!==Jt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ot.workingColorSpace}" not supported.`),Mi(i,e),K_(i,e,t),Promise.all(r).then(function(){return e.targets!==void 0?W_(i,e.targets,t):i})}var qh=(function(){"use strict";var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuikqbeeedddillviebeoweuec:q;iekr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbol79IV9Rbrq:P8Yqdbk;3sezu8Jjjjjbcj;eb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Radz1jjjbhwcj;abad9UhoaicefhldnadTmbaoc;WFbGgocjdaocjd6EhDcbhqinaqae9pmeaDaeaq9RaqaDfae6Egkcsfgocl4cifcd4hxdndndndnaoc9WGgmTmbcbhPcehsawcjdfhzalhHinaraH9Rax6midnaraHaxfgl9RcK6mbczhoinawcj;cbfaogifgoc9WfhOdndndndndnaHaic9WfgAco4fRbbaAci4coG4ciGPlbedibkaO9cb83ibaOcwf9cb83ibxikaOalRblalRbbgAco4gCaCciSgCE86bbaocGfalclfaCfgORbbaAcl4ciGgCaCciSgCE86bbaocVfaOaCfgORbbaAcd4ciGgCaCciSgCE86bbaoc7faOaCfgORbbaAciGgAaAciSgAE86bbaoctfaOaAfgARbbalRbegOco4gCaCciSgCE86bbaoc91faAaCfgARbbaOcl4ciGgCaCciSgCE86bbaoc4faAaCfgARbbaOcd4ciGgCaCciSgCE86bbaoc93faAaCfgARbbaOciGgOaOciSgOE86bbaoc94faAaOfgARbbalRbdgOco4gCaCciSgCE86bbaoc95faAaCfgARbbaOcl4ciGgCaCciSgCE86bbaoc96faAaCfgARbbaOcd4ciGgCaCciSgCE86bbaoc97faAaCfgARbbaOciGgOaOciSgOE86bbaoc98faAaOfgORbbalRbiglco4gAaAciSgAE86bbaoc99faOaAfgORbbalcl4ciGgAaAciSgAE86bbaoc9:faOaAfgORbbalcd4ciGgAaAciSgAE86bbaocufaOaAfgoRbbalciGglalciSglE86bbaoalfhlxdkaOalRbwalRbbgAcl4gCaCcsSgCE86bbaocGfalcwfaCfgORbbaAcsGgAaAcsSgAE86bbaocVfaOaAfgORbbalRbegAcl4gCaCcsSgCE86bbaoc7faOaCfgORbbaAcsGgAaAcsSgAE86bbaoctfaOaAfgORbbalRbdgAcl4gCaCcsSgCE86bbaoc91faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc4faOaAfgORbbalRbigAcl4gCaCcsSgCE86bbaoc93faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc94faOaAfgORbbalRblgAcl4gCaCcsSgCE86bbaoc95faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc96faOaAfgORbbalRbvgAcl4gCaCcsSgCE86bbaoc97faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc98faOaAfgORbbalRbogAcl4gCaCcsSgCE86bbaoc99faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc9:faOaAfgORbbalRbrglcl4gAaAcsSgAE86bbaocufaOaAfgoRbbalcsGglalcsSglE86bbaoalfhlxekaOal8Pbb83bbaOcwfalcwf8Pbb83bbalczfhlkdnaiam9pmbaiczfhoaral9RcL0mekkaiam6mialTmidnakTmbawaPfRbbhOcbhoazhiinaiawcj;cbfaofRbbgAce4cbaAceG9R7aOfgO86bbaiadfhiaocefgoak9hmbkkazcefhzaPcefgPad6hsalhHaPad9hmexvkkcbhlasceGmdxikalaxad2fhCdnakTmbcbhHcehsawcjdfhminaral9Rax6mialTmdalaxfhlawaHfRbbhOcbhoamhiinaiawcj;cbfaofRbbgAce4cbaAceG9R7aOfgO86bbaiadfhiaocefgoak9hmbkamcefhmaHcefgHad6hsaHad9hmbkaChlxikcbhocehsinaral9Rax6mdalTmealaxfhlaocefgoad6hsadao9hmbkaChlxdkcbhlasceGTmekc9:hoxikabaqad2fawcjdfakad2z1jjjb8Aawawcjdfakcufad2fadz1jjjb8Aakaqfhqalmbkc9:hoxekcbc99aral9Radcaadca0ESEhokavcj;ebf8Kjjjjbaok;yzeHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:jjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhodnaeTmbcmcsaDceSEhkcbhxcbhmcbhDcbhicbhlindnaoaq9nmbc9:hoxikdndnawRbbgrc;Ve0mbavc;abfalarcl4cu7fcsGcitfgPydlhsaPydbhzdnarcsGgPak9pmbavaiarcu7fcsGcdtfydbaxaPEhraPThPdndnadcd9hmbabaDcetfgHaz87ebaHcdfas87ebaHclfar87ebxekabaDcdtfgHazBdbaHclfasBdbaHcwfarBdbkaxaPfhxavc;abfalcitfgHarBdbaHasBdlavaicdtfarBdbavc;abfalcefcsGglcitfgHazBdbaHarBdlaiaPfhialcefhlxdkdndnaPcsSmbamaPfaPc987fcefhmxekaocefhrao8SbbgPcFeGhHdndnaPcu9mmbarhoxekaocvfhoaHcFbGhHcrhPdninar8SbbgOcFbGaPtaHVhHaOcu9kmearcefhraPcrfgPc8J9hmbxdkkarcefhokaHce4cbaHceG9R7amfhmkdndnadcd9hmbabaDcetfgraz87ebarcdfas87ebarclfam87ebxekabaDcdtfgrazBdbarclfasBdbarcwfamBdbkavc;abfalcitfgramBdbarasBdlavaicdtfamBdbavc;abfalcefcsGglcitfgrazBdbaramBdlaicefhialcefhlxekdnarcpe0mbaxcefgOavaiaqarcsGfRbbgPcl49RcsGcdtfydbaPcz6gHEhravaiaP9RcsGcdtfydbaOaHfgsaPcsGgOEhPaOThOdndnadcd9hmbabaDcetfgzax87ebazcdfar87ebazclfaP87ebxekabaDcdtfgzaxBdbazclfarBdbazcwfaPBdbkavaicdtfaxBdbavc;abfalcitfgzarBdbazaxBdlavaicefgicsGcdtfarBdbavc;abfalcefcsGcitfgzaPBdbazarBdlavaiaHfcsGgicdtfaPBdbavc;abfalcdfcsGglcitfgraxBdbaraPBdlalcefhlaiaOfhiasaOfhxxekaxcbaoRbbgzEgAarc;:eSgrfhsazcsGhCazcl4hXdndnazcs0mbascefhOxekashOavaiaX9RcsGcdtfydbhskdndnaCmbaOcefhxxekaOhxavaiaz9RcsGcdtfydbhOkdndnarTmbaocefhrxekaocdfhrao8SbegHcFeGhPdnaHcu9kmbaocofhAaPcFbGhPcrhodninar8SbbgHcFbGaotaPVhPaHcu9kmearcefhraocrfgoc8J9hmbkaAhrxekarcefhrkaPce4cbaPceG9R7amfgmhAkdndnaXcsSmbarhPxekarcefhPar8SbbgocFeGhHdnaocu9kmbarcvfhsaHcFbGhHcrhodninaP8SbbgrcFbGaotaHVhHarcu9kmeaPcefhPaocrfgoc8J9hmbkashPxekaPcefhPkaHce4cbaHceG9R7amfgmhskdndnaCcsSmbaPhoxekaPcefhoaP8SbbgrcFeGhHdnarcu9kmbaPcvfhOaHcFbGhHcrhrdninao8SbbgPcFbGartaHVhHaPcu9kmeaocefhoarcrfgrc8J9hmbkaOhoxekaocefhokaHce4cbaHceG9R7amfgmhOkdndnadcd9hmbabaDcetfgraA87ebarcdfas87ebarclfaO87ebxekabaDcdtfgraABdbarclfasBdbarcwfaOBdbkavc;abfalcitfgrasBdbaraABdlavaicdtfaABdbavc;abfalcefcsGcitfgraOBdbarasBdlavaicefgicsGcdtfasBdbavc;abfalcdfcsGcitfgraABdbaraOBdlavaiazcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhialcifhlkawcefhwalcsGhlaicsGhiaDcifgDae6mbkkcbc99aoaqSEhokavc;aef8Kjjjjbaok:llevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;siliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabavcefciGaiVcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:Ohkxekcjjjj94hkkabavcdfciGaiVcetfak87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:Ohqxekcjjjj94hqkabavcufciGaiVcetfaq87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohqxekcjjjj94hqkabavciGaiVcetfaq87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2geTmbinababydbgdcwtcw91:Yadce91cjjj;8ifcjjj98G::NUdbabclfhbaecufgembkkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaiczfhiaeczfheadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkkkebcjwklz9Kbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuikqbbebeedddilve9Weeeviebeoweuec:q;Aekr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbwl79IV9RbDq;t9tqlbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk;h8JlHud97euo978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Rad;8qbbcj;abad9UhoaicefhldnadTmbaoc;WFbGgocjdaocjd6EhwcbhDinaDae9pmeawaeaD9RaDawfae6Egqcsfgoc9WGgkci2hxakcethmaocl4cifcd4hPabaDad2fhscbhzdnincehHalhOcbhAdninaraO9RaP6miavcj;cbfaAak2fhCaOaPfhlcbhidnakc;ab6mbaral9Rc;Gb6mbcbhoinaCaofhidndndndndnaOaoco4fRbbgXciGPlbedibkaipxbbbbbbbbbbbbbbbbpklbxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklbalczfhlkdndndndndnaXcd4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklzxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklzalczfhlkdndndndndnaXcl4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklaxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklaalczfhlkdndndndndnaXco4Plbedibkaipxbbbbbbbbbbbbbbbbpkl8WxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WalclfaYpQbfaXc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WalcwfaYpQbfaXc:q:yjjbfRbbfhlxekaialpbbbpkl8Walczfhlkaoc;abfhiaocjefak0meaihoaral9Rc;Fb0mbkkdndnaiak9pmbaici4hoinaral9RcK6mdaCaifhXdndndndndnaOaico4fRbbaocoG4ciGPlbedibkaXpxbbbbbbbbbbbbbbbbpklbxikaXalpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaXalpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaXalpbbbpklbalczfhlkaocdfhoaiczfgiak6mbkkalTmbaAci6hHalhOaAcefgohAaoclSmdxekkcbhlaHceGmdkdnakTmbavcjdfazfhiavazfpbdbhYcbhXinaiavcj;cbfaXfgopblbgLcep9TaLpxeeeeeeeeeeeeeeeegQp9op9Hp9rgLaoakfpblbg8Acep9Ta8AaQp9op9Hp9rg8ApmbzeHdOiAlCvXoQrLgEaoamfpblbg3cep9Ta3aQp9op9Hp9rg3aoaxfpblbg5cep9Ta5aQp9op9Hp9rg5pmbzeHdOiAlCvXoQrLg8EpmbezHdiOAlvCXorQLgQaQpmbedibedibedibediaYp9UgYp9AdbbaiadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaEa8EpmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaLa8ApmwKDYq8AkEx3m5P8Es8FgLa3a5pmwKDYq8AkEx3m5P8Es8Fg8ApmbezHdiOAlvCXorQLgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaLa8ApmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfhiaXczfgXak6mbkkazclfgzad6mbkasavcjdfaqad2;8qbbavavcjdfaqcufad2fad;8qbbaqaDfhDc9:hoalmexikkc9:hoxekcbc99aral9Radcaadca0ESEhokavcj;kbf8Kjjjjbaokwbz:bjjjbk;uzeHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhodnaeTmbcmcsaDceSEhkcbhxcbhmcbhDcbhicbhlindnaoaq9nmbc9:hoxikdndnawRbbgrc;Ve0mbavc;abfalarcl4cu7fcsGcitfgPydlhsaPydbhzdnarcsGgPak9pmbavaiarcu7fcsGcdtfydbaxaPEhraPThPdndnadcd9hmbabaDcetfgHaz87ebaHcdfas87ebaHclfar87ebxekabaDcdtfgHazBdbaHclfasBdbaHcwfarBdbkaxaPfhxavc;abfalcitfgHarBdbaHasBdlavaicdtfarBdbavc;abfalcefcsGglcitfgHazBdbaHarBdlaiaPfhialcefhlxdkdndnaPcsSmbamaPfaPc987fcefhmxekaocefhrao8SbbgPcFeGhHdndnaPcu9mmbarhoxekaocvfhoaHcFbGhHcrhPdninar8SbbgOcFbGaPtaHVhHaOcu9kmearcefhraPcrfgPc8J9hmbxdkkarcefhokaHce4cbaHceG9R7amfhmkdndnadcd9hmbabaDcetfgraz87ebarcdfas87ebarclfam87ebxekabaDcdtfgrazBdbarclfasBdbarcwfamBdbkavc;abfalcitfgramBdbarasBdlavaicdtfamBdbavc;abfalcefcsGglcitfgrazBdbaramBdlaicefhialcefhlxekdnarcpe0mbaxcefgOavaiaqarcsGfRbbgPcl49RcsGcdtfydbaPcz6gHEhravaiaP9RcsGcdtfydbaOaHfgsaPcsGgOEhPaOThOdndnadcd9hmbabaDcetfgzax87ebazcdfar87ebazclfaP87ebxekabaDcdtfgzaxBdbazclfarBdbazcwfaPBdbkavaicdtfaxBdbavc;abfalcitfgzarBdbazaxBdlavaicefgicsGcdtfarBdbavc;abfalcefcsGcitfgzaPBdbazarBdlavaiaHfcsGgicdtfaPBdbavc;abfalcdfcsGglcitfgraxBdbaraPBdlalcefhlaiaOfhiasaOfhxxekaxcbaoRbbgzEgAarc;:eSgrfhsazcsGhCazcl4hXdndnazcs0mbascefhOxekashOavaiaX9RcsGcdtfydbhskdndnaCmbaOcefhxxekaOhxavaiaz9RcsGcdtfydbhOkdndnarTmbaocefhrxekaocdfhrao8SbegHcFeGhPdnaHcu9kmbaocofhAaPcFbGhPcrhodninar8SbbgHcFbGaotaPVhPaHcu9kmearcefhraocrfgoc8J9hmbkaAhrxekarcefhrkaPce4cbaPceG9R7amfgmhAkdndnaXcsSmbarhPxekarcefhPar8SbbgocFeGhHdnaocu9kmbarcvfhsaHcFbGhHcrhodninaP8SbbgrcFbGaotaHVhHarcu9kmeaPcefhPaocrfgoc8J9hmbkashPxekaPcefhPkaHce4cbaHceG9R7amfgmhskdndnaCcsSmbaPhoxekaPcefhoaP8SbbgrcFeGhHdnarcu9kmbaPcvfhOaHcFbGhHcrhrdninao8SbbgPcFbGartaHVhHaPcu9kmeaocefhoarcrfgrc8J9hmbkaOhoxekaocefhokaHce4cbaHceG9R7amfgmhOkdndnadcd9hmbabaDcetfgraA87ebarcdfas87ebarclfaO87ebxekabaDcdtfgraABdbarclfasBdbarcwfaOBdbkavc;abfalcitfgrasBdbaraABdlavaicdtfaABdbavc;abfalcefcsGcitfgraOBdbarasBdlavaicefgicsGcdtfasBdbavc;abfalcdfcsGcitfgraABdbaraOBdlavaiazcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhialcifhlkawcefhwalcsGhlaicsGhiaDcifgDae6mbkkcbc99aoaqSEhokavc;aef8Kjjjjbaok:llevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:EPliuo97eue978Jjjjjbca9Rhidndnadcl9hmbdnaec98GglTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalae9pmeaiaeciGgvcdtgdVcbczad9R;8kbaiabalcdtfglad;8qbbdnavTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkalaiad;8qbbskdnaec98GgxTmbcbhvabhdinadczfglalpbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eaDaopmbediwDqkzHOAKY8AEgoczp:Sep;6egrp;Geaoczp:Reczp:Sep;6egwp;Gep;Kep;Legopxb;:FSb;:FSb;:FSb;:FSawaopxbbbbbbbbbbbbbbbbp:2egqawpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegwawp;Meaoaop;Mearaqaramp9op9rp;Kegoaop;Mep;Kep;Kep;Jep;Negrp;Mepxbbn0bbn0bbn0bbn0gqp;Keczp:Reawarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9op9qgwaoarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogopmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oawaopmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgvax6mbkkaxae9pmbaiaeciGgvcitgdfcbcaad9R;8kbaiabaxcitfglad;8qbbdnavTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eaDaopmbediwDqkzHOAKY8AEgoczp:Sep;6egrp;Geaoczp:Reczp:Sep;6egwp;Gep;Kep;Legopxb;:FSb;:FSb;:FSb;:FSawaopxbbbbbbbbbbbbbbbbp:2egqawpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegwawp;Meaoaop;Mearaqaramp9op9rp;Kegoaop;Mep;Kep;Kep;Jep;Negrp;Mepxbbn0bbn0bbn0bbn0gqp;Keczp:Reawarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9op9qgwaoarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogopmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oawaopmbezHdiOAlvCXorQLp9qpklbkalaiad;8qbbkk;4wllue97euv978Jjjjjbc8W9Rhidnaec98GglTmbcbhvabhoinaiaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklbaopxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaqakp;Mearp;Keczp:ReaDakp;Mearp;Keamp9op9qgkpmbezHdiOAlvCXorQLgrp5baipblbpEb:T:j83ibaocwfarp5eaipblbpEe:T:j83ibawaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblbpEd:T:j83ibaocKfakp5eaipblbpEi:T:j83ibaocafhoavclfgval6mbkkdnalae9pmbaiaeciGgvcitgofcbcaao9R;8kbaiabalcitfgwao;8qbbdnavTmbaiaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklaaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaqakp;Mearp;Keczp:ReaDakp;Mearp;Keamp9op9qgkpmbezHdiOAlvCXorQLgrp5baipblapEb:T:j83ibaiarp5eaipblapEe:T:j83iwaiaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblapEd:T:j83izaiakp5eaipblapEi:T:j83iKkawaiao;8qbbkk:Pddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbhdabheinaeaepbbbgocwp:Recwp:Sep;6eaocep:SepxbbjZbbjZbbjZbbjZp:UepxbbjFbbjFbbjFbbjFp9op;Mepkbbaeczfheadclfgdav6mbkkdnaval9pmbaialciGgdcdtgeVcbc;abae9R;8kbaiabavcdtfgvae;8qbbdnadTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjZbbjZbbjZbbjZp:UepxbbjFbbjFbbjFbbjFp9op;Mepklbkavaiae;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz9Tbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var r=WebAssembly.validate(t)?e:i,s,a=WebAssembly.instantiate(o(r),{}).then(function(d){s=d.instance,s.exports.__wasm_call_ctors()});function o(d){for(var y=new Uint8Array(d.length),g=0;g<d.length;++g){var x=d.charCodeAt(g);y[g]=x>96?x-97:x>64?x-39:x+4}for(var M=0,g=0;g<d.length;++g)y[M++]=y[g]<60?n[y[g]]:(y[g]-60)*64+y[++g];return y.buffer.slice(0,M)}function l(d,y,g,x,M,_){var E=s.exports.sbrk,P=g+3&-4,w=E(P*x),S=E(M.length),I=new Uint8Array(s.exports.memory.buffer);I.set(M,S);var O=d(w,g,x,S,M.length);if(O==0&&_&&_(w,P,x),y.set(I.subarray(w,w+g*x)),E(w-E(0)),O!=0)throw new Error("Malformed buffer data: "+O)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp"},u={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},h=[],f=0;function p(d){var y={object:new Worker(d),pending:0,requests:{}};return y.object.onmessage=function(g){var x=g.data;y.pending-=x.count,y.requests[x.id][x.action](x.value),delete y.requests[x.id]},y}function v(d){for(var y="var instance; var ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(o(r))+"]), {}).then(function(result) { instance = result.instance; instance.exports.__wasm_call_ctors(); });self.onmessage = workerProcess;"+l.toString()+m.toString(),g=new Blob([y],{type:"text/javascript"}),x=URL.createObjectURL(g),M=0;M<d;++M)h[M]=p(x);URL.revokeObjectURL(x)}function b(d,y,g,x,M){for(var _=h[0],E=1;E<h.length;++E)h[E].pending<_.pending&&(_=h[E]);return new Promise(function(P,w){var S=new Uint8Array(g),I=f++;_.pending+=d,_.requests[I]={resolve:P,reject:w},_.object.postMessage({id:I,count:d,size:y,source:S,mode:x,filter:M},[S.buffer])})}function m(d){a.then(function(){var y=d.data;try{var g=new Uint8Array(y.count*y.size);l(s.exports[y.mode],g,y.count,y.size,y.source,s.exports[y.filter]),self.postMessage({id:y.id,count:y.count,action:"resolve",value:g},[g.buffer])}catch(x){self.postMessage({id:y.id,count:y.count,action:"reject",value:x})}})}return{ready:a,supported:!0,useWorkers:function(d){v(d)},decodeVertexBuffer:function(d,y,g,x,M){l(s.exports.meshopt_decodeVertexBuffer,d,y,g,x,s.exports[c[M]])},decodeIndexBuffer:function(d,y,g,x){l(s.exports.meshopt_decodeIndexBuffer,d,y,g,x)},decodeIndexSequence:function(d,y,g,x){l(s.exports.meshopt_decodeIndexSequence,d,y,g,x)},decodeGltfBuffer:function(d,y,g,x,M,_){l(s.exports[u[M]],d,y,g,x,s.exports[c[_]])},decodeGltfBufferAsync:function(d,y,g,x,M){return h.length>0?b(d,y,g,u[x],c[M]):a.then(function(){var _=new Uint8Array(d*y);return l(s.exports[u[x]],_,d,y,g,s.exports[c[M]]),_})}}})();var Ki={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var ga=class extends Mt{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,a,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}},ll=class extends Mt{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var cl=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new W);this._width=n.width,this._height=n.height,t=new At(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:nn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Cn(Ki),this.copyPass.material.blending=Vt,this.clock=new is}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let r=0,s=this.passes.length;r<s;r++){let a=this.passes[r];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}ga!==void 0&&(a instanceof ga?n=!0:a instanceof ll&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new W);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var ul=class extends Mt{constructor(e,t,n=null,r=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new ae}render(e,t,n){let r=e.autoClear;e.autoClear=!1;let s,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}};var am={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ae(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var us=class i extends Mt{constructor(e,t,n,r){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=r,this.resolution=e!==void 0?new W(e.x,e.y):new W(256,256),this.clearColor=new ae(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new At(s,a,{type:nn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let f=new At(s,a,{type:nn});f.texture.name="UnrealBloomPass.h"+h,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let p=new At(s,a,{type:nn});p.texture.name="UnrealBloomPass.v"+h,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),s=Math.round(s/2),a=Math.round(a/2)}let o=am;this.highPassUniforms=Mn.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new We({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new W(1/s,1/a),s=Math.round(s/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new A(1,1,1),new A(1,1,1),new A(1,1,1),new A(1,1,1),new A(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let u=Ki;this.copyUniforms=Mn.clone(u.uniforms),this.blendMaterial=new We({uniforms:this.copyUniforms,vertexShader:u.vertexShader,fragmentShader:u.fragmentShader,blending:en,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new ae,this.oldClearAlpha=1,this.basic=new zt,this.fsQuad=new Lt(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(n,r),this.renderTargetsVertical[s].setSize(n,r),this.separableBlurMaterials[s].uniforms.invSize.value=new W(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(e,t,n,r,s){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new We({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new W(.5,.5)},direction:{value:new W(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(e){return new We({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}};us.BlurDirectionX=new W(1,0);us.BlurDirectionY=new W(0,1);var om={name:"FXAAShader",uniforms:{tDiffuse:{value:null},resolution:{value:new W(1/1024,1/512)},uGrainOn:{value:0},uGrainAmount:{value:0},uGrainSize:{value:1},uGrainFrame:{value:0},uGrainRes:{value:new W(1,1)}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		// FXAA algorithm from NVIDIA, C# implementation by Jasper Flick, GLSL port by Dave Hoskins
		// http://developer.download.nvidia.com/assets/gamedev/files/sdk/11/FXAA_WhitePaper.pdf
		// https://catlikecoding.com/unity/tutorials/advanced-rendering/fxaa/

		uniform sampler2D tDiffuse;
		uniform vec2 resolution;
		varying vec2 vUv;

		#define EDGE_STEP_COUNT 6
		#define EDGE_GUESS 8.0
		#define EDGE_STEPS 1.0, 1.5, 2.0, 2.0, 2.0, 4.0
		const float edgeSteps[EDGE_STEP_COUNT] = float[EDGE_STEP_COUNT]( EDGE_STEPS );

		float _ContrastThreshold = 0.0312;
		float _RelativeThreshold = 0.063;
		float _SubpixelBlending = 1.0;

		vec4 Sample( sampler2D  tex2D, vec2 uv ) {

			return texture( tex2D, uv );

		}

		float SampleLuminance( sampler2D tex2D, vec2 uv ) {

			return dot( Sample( tex2D, uv ).rgb, vec3( 0.3, 0.59, 0.11 ) );

		}

		float SampleLuminance( sampler2D tex2D, vec2 texSize, vec2 uv, float uOffset, float vOffset ) {

			uv += texSize * vec2(uOffset, vOffset);
			return SampleLuminance(tex2D, uv);

		}

		struct LuminanceData {

			float m, n, e, s, w;
			float ne, nw, se, sw;
			float highest, lowest, contrast;

		};

		LuminanceData SampleLuminanceNeighborhood( sampler2D tex2D, vec2 texSize, vec2 uv ) {

			LuminanceData l;
			l.m = SampleLuminance( tex2D, uv );
			l.n = SampleLuminance( tex2D, texSize, uv,  0.0,  1.0 );
			l.e = SampleLuminance( tex2D, texSize, uv,  1.0,  0.0 );
			l.s = SampleLuminance( tex2D, texSize, uv,  0.0, -1.0 );
			l.w = SampleLuminance( tex2D, texSize, uv, -1.0,  0.0 );

			l.ne = SampleLuminance( tex2D, texSize, uv,  1.0,  1.0 );
			l.nw = SampleLuminance( tex2D, texSize, uv, -1.0,  1.0 );
			l.se = SampleLuminance( tex2D, texSize, uv,  1.0, -1.0 );
			l.sw = SampleLuminance( tex2D, texSize, uv, -1.0, -1.0 );

			l.highest = max( max( max( max( l.n, l.e ), l.s ), l.w ), l.m );
			l.lowest = min( min( min( min( l.n, l.e ), l.s ), l.w ), l.m );
			l.contrast = l.highest - l.lowest;
			return l;

		}

		bool ShouldSkipPixel( LuminanceData l ) {

			float threshold = max( _ContrastThreshold, _RelativeThreshold * l.highest );
			return l.contrast < threshold;

		}

		float DeterminePixelBlendFactor( LuminanceData l ) {

			float f = 2.0 * ( l.n + l.e + l.s + l.w );
			f += l.ne + l.nw + l.se + l.sw;
			f *= 1.0 / 12.0;
			f = abs( f - l.m );
			f = clamp( f / l.contrast, 0.0, 1.0 );

			float blendFactor = smoothstep( 0.0, 1.0, f );
			return blendFactor * blendFactor * _SubpixelBlending;

		}

		struct EdgeData {

			bool isHorizontal;
			float pixelStep;
			float oppositeLuminance, gradient;

		};

		EdgeData DetermineEdge( vec2 texSize, LuminanceData l ) {

			EdgeData e;
			float horizontal =
				abs( l.n + l.s - 2.0 * l.m ) * 2.0 +
				abs( l.ne + l.se - 2.0 * l.e ) +
				abs( l.nw + l.sw - 2.0 * l.w );
			float vertical =
				abs( l.e + l.w - 2.0 * l.m ) * 2.0 +
				abs( l.ne + l.nw - 2.0 * l.n ) +
				abs( l.se + l.sw - 2.0 * l.s );
			e.isHorizontal = horizontal >= vertical;

			float pLuminance = e.isHorizontal ? l.n : l.e;
			float nLuminance = e.isHorizontal ? l.s : l.w;
			float pGradient = abs( pLuminance - l.m );
			float nGradient = abs( nLuminance - l.m );

			e.pixelStep = e.isHorizontal ? texSize.y : texSize.x;
			
			if (pGradient < nGradient) {

				e.pixelStep = -e.pixelStep;
				e.oppositeLuminance = nLuminance;
				e.gradient = nGradient;

			} else {

				e.oppositeLuminance = pLuminance;
				e.gradient = pGradient;

			}

			return e;

		}

		float DetermineEdgeBlendFactor( sampler2D  tex2D, vec2 texSize, LuminanceData l, EdgeData e, vec2 uv ) {

			vec2 uvEdge = uv;
			vec2 edgeStep;
			if (e.isHorizontal) {

				uvEdge.y += e.pixelStep * 0.5;
				edgeStep = vec2( texSize.x, 0.0 );

			} else {

				uvEdge.x += e.pixelStep * 0.5;
				edgeStep = vec2( 0.0, texSize.y );

			}

			float edgeLuminance = ( l.m + e.oppositeLuminance ) * 0.5;
			float gradientThreshold = e.gradient * 0.25;

			vec2 puv = uvEdge + edgeStep * edgeSteps[0];
			float pLuminanceDelta = SampleLuminance( tex2D, puv ) - edgeLuminance;
			bool pAtEnd = abs( pLuminanceDelta ) >= gradientThreshold;

			for ( int i = 1; i < EDGE_STEP_COUNT && !pAtEnd; i++ ) {

				puv += edgeStep * edgeSteps[i];
				pLuminanceDelta = SampleLuminance( tex2D, puv ) - edgeLuminance;
				pAtEnd = abs( pLuminanceDelta ) >= gradientThreshold;

			}

			if ( !pAtEnd ) {

				puv += edgeStep * EDGE_GUESS;

			}

			vec2 nuv = uvEdge - edgeStep * edgeSteps[0];
			float nLuminanceDelta = SampleLuminance( tex2D, nuv ) - edgeLuminance;
			bool nAtEnd = abs( nLuminanceDelta ) >= gradientThreshold;

			for ( int i = 1; i < EDGE_STEP_COUNT && !nAtEnd; i++ ) {

				nuv -= edgeStep * edgeSteps[i];
				nLuminanceDelta = SampleLuminance( tex2D, nuv ) - edgeLuminance;
				nAtEnd = abs( nLuminanceDelta ) >= gradientThreshold;

			}

			if ( !nAtEnd ) {

				nuv -= edgeStep * EDGE_GUESS;

			}

			float pDistance, nDistance;
			if ( e.isHorizontal ) {

				pDistance = puv.x - uv.x;
				nDistance = uv.x - nuv.x;

			} else {
				
				pDistance = puv.y - uv.y;
				nDistance = uv.y - nuv.y;

			}

			float shortestDistance;
			bool deltaSign;
			if ( pDistance <= nDistance ) {

				shortestDistance = pDistance;
				deltaSign = pLuminanceDelta >= 0.0;

			} else {

				shortestDistance = nDistance;
				deltaSign = nLuminanceDelta >= 0.0;

			}

			if ( deltaSign == ( l.m - edgeLuminance >= 0.0 ) ) {

				return 0.0;

			}

			return 0.5 - shortestDistance / ( pDistance + nDistance );

		}

		uniform float uGrainOn, uGrainAmount, uGrainSize, uGrainFrame; uniform vec2 uGrainRes;
float grainHash(vec2 p){vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));q+=dot(q,q.yxz+33.33);return fract((q.x+q.y)*q.z);}
float grainNoise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);return mix(mix(grainHash(i),grainHash(i+vec2(1,0)),f.x),mix(grainHash(i+vec2(0,1)),grainHash(i+vec2(1)),f.x),f.y)-.5;}
vec4 cityGrain(vec4 source){float luminance=dot(source.rgb,vec3(.2126,.7152,.0722));
 vec2 cell=vUv*uGrainRes/max(.5,uGrainSize);vec2 seed=vec2(uGrainFrame*13.17,uGrainFrame*7.73);
 float grain=(grainNoise(cell+seed)*.82+grainNoise(cell*.53+seed+vec2(31.7,87.1))*.18)*2.1;
 float response=smoothstep(.004,.065,luminance)*(1.0-smoothstep(.55,.98,luminance));
 return vec4(clamp(source.rgb+vec3(grain*uGrainAmount*response),0.0,1.0),source.a);}

		vec4 ApplyFXAA( sampler2D  tex2D, vec2 texSize, vec2 uv ) {

			LuminanceData luminance = SampleLuminanceNeighborhood( tex2D, texSize, uv );
			if ( ShouldSkipPixel( luminance ) ) {

				return Sample( tex2D, uv );

			}

			float pixelBlend = DeterminePixelBlendFactor( luminance );
			EdgeData edge = DetermineEdge( texSize, luminance );
			float edgeBlend = DetermineEdgeBlendFactor( tex2D, texSize, luminance, edge, uv );
			float finalBlend = max( pixelBlend, edgeBlend );

			if (edge.isHorizontal) {

				uv.y += edge.pixelStep * finalBlend;

			} else {

				uv.x += edge.pixelStep * finalBlend;

			}

			return Sample( tex2D, uv );

		}

		void main() {

			gl_FragColor = ApplyFXAA( tDiffuse, resolution.xy, vUv );
			if ( uGrainOn > 0.5 ) gl_FragColor = cityGrain( gl_FragColor );
			
		}`};var lm={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var hl=class extends Mt{constructor(){super();let e=lm;this.uniforms=Mn.clone(e.uniforms),this.material=new Ao({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new Lt(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ot.getTransfer(this._outputColorSpace)===yt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===gu?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Ks?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===vu?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Zs?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===bu?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===xu&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var va={name:"GTAOShader",defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:"x",SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new W},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new je},cameraProjectionMatrixInverse:{value:new je},cameraWorldMatrix:{value:new je},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new A(-1,-1,-1)},sceneBoxMax:{value:new A(1,1,1)}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		varying vec2 vUv;
		uniform highp sampler2D tNormal;
		uniform highp sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraProjectionMatrixInverse;		
		uniform mat4 cameraWorldMatrix;
		uniform float radius;
		uniform float distanceExponent;
		uniform float thickness;
		uniform float distanceFallOff;
		uniform float scale;
		#if SCENE_CLIP_BOX == 1
			uniform vec3 sceneBoxMin;
			uniform vec3 sceneBoxMax;
		#endif
		
		#include <common>
		#include <packing>

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(vec3(ao), 1.)
		#endif

		vec3 getViewPosition(const in vec2 screenPosition, const in float depth) {
			vec4 clipSpacePosition = vec4(vec3(screenPosition, depth) * 2.0 - 1.0, 1.0);
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {  
			return textureLod(tDepth, uv.xy, 0.0).DEPTH_SWIZZLING;
		}

		float fetchDepth(const ivec2 uv) {   
			return texelFetch(tDepth, uv.xy, 0).DEPTH_SWIZZLING;
		}

		float getViewZ(const in float depth) {
			#if PERSPECTIVE_CAMERA == 1
				return perspectiveDepthToViewZ(depth, cameraNear, cameraFar);
			#else
				return orthographicDepthToViewZ(depth, cameraNear, cameraFar);
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ? ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz : -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ? ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz : -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
			#if NORMAL_VECTOR_TYPE == 2
				return normalize(textureLod(tNormal, uv, 0.).rgb);
			#elif NORMAL_VECTOR_TYPE == 1
				return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
			#else
				return computeNormalFromDepth(uv);
			#endif
		}

		vec3 getSceneUvAndDepth(vec3 sampleViewPos) {
			vec4 sampleClipPos = cameraProjectionMatrix * vec4(sampleViewPos, 1.);
			vec2 sampleUv = sampleClipPos.xy / sampleClipPos.w * 0.5 + 0.5;
			float sampleSceneDepth = getDepth(sampleUv);
			return vec3(sampleUv, sampleSceneDepth);
		}
		
		void main() {
			float depth = getDepth(vUv.xy);
			if (depth >= 1.0) {
				discard;
				return;
			}
			vec3 viewPos = getViewPosition(vUv, depth);
			vec3 viewNormal = getViewNormal(vUv);

			float radiusToUse = radius;
			float distanceFalloffToUse = thickness;
			#if SCREEN_SPACE_RADIUS == 1
				float radiusScale = getViewPosition(vec2(0.5 + float(SCREEN_SPACE_RADIUS_SCALE) / resolution.x, 0.0), depth).x;
				radiusToUse *= radiusScale;
				distanceFalloffToUse *= radiusScale;
			#endif

			#if SCENE_CLIP_BOX == 1
				vec3 worldPos = (cameraWorldMatrix * vec4(viewPos, 1.0)).xyz;
				float boxDistance = length(max(vec3(0.0), max(sceneBoxMin - worldPos, worldPos - sceneBoxMax)));
				if (boxDistance > radiusToUse) {
					discard;
					return;
				}
			#endif
			
			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
			vec3 randomVec = noiseTexel.xyz * 2.0 - 1.0;
			vec3 tangent = normalize(vec3(randomVec.xy, 0.));
			vec3 bitangent = vec3(-tangent.y, tangent.x, 0.);
			mat3 kernelMatrix = mat3(tangent, bitangent, vec3(0., 0., 1.));

			const int DIRECTIONS = SAMPLES < 30 ? 3 : 5;
			const int STEPS = (SAMPLES + DIRECTIONS - 1) / DIRECTIONS;
			float ao = 0.0;
			for (int i = 0; i < DIRECTIONS; ++i) {
				
				float angle = float(i) / float(DIRECTIONS) * PI;
				vec4 sampleDir = vec4(cos(angle), sin(angle), 0., 0.5 + 0.5 * noiseTexel.w); 
				sampleDir.xyz = normalize(kernelMatrix * sampleDir.xyz);

				vec3 viewDir = normalize(-viewPos.xyz);
				vec3 sliceBitangent = normalize(cross(sampleDir.xyz, viewDir));
				vec3 sliceTangent = cross(sliceBitangent, viewDir);
				vec3 normalInSlice = normalize(viewNormal - sliceBitangent * dot(viewNormal, sliceBitangent));
				
				vec3 tangentToNormalInSlice = cross(normalInSlice, sliceBitangent);
				vec2 cosHorizons = vec2(dot(viewDir, tangentToNormalInSlice), dot(viewDir, -tangentToNormalInSlice));
				
				for (int j = 0; j < STEPS; ++j) {
					vec3 sampleViewOffset = sampleDir.xyz * radiusToUse * sampleDir.w * pow(float(j + 1) / float(STEPS), distanceExponent);	

					vec3 sampleSceneUvDepth = getSceneUvAndDepth(viewPos + sampleViewOffset);
					vec3 sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					vec3 viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.x += max(0., (sampleCosHorizon - cosHorizons.x) * mix(1., 2. / float(j + 2), distanceFallOff));
					}		

					sampleSceneUvDepth = getSceneUvAndDepth(viewPos - sampleViewOffset);
					sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.y += max(0., (sampleCosHorizon - cosHorizons.y) * mix(1., 2. / float(j + 2), distanceFallOff));
					}
				}

				vec2 sinHorizons = sqrt(1. - cosHorizons * cosHorizons);
				float nx = dot(normalInSlice, sliceTangent);
				float ny = dot(normalInSlice, viewDir);
				float nxb = 1. / 2. * (acos(cosHorizons.y) - acos(cosHorizons.x) + sinHorizons.x * cosHorizons.x - sinHorizons.y * cosHorizons.y);
				float nyb = 1. / 2. * (2. - cosHorizons.x * cosHorizons.x - cosHorizons.y * cosHorizons.y);
				float occlusion = nx * nxb + ny * nyb;
				ao += occlusion;
			}

			ao = clamp(ao / float(DIRECTIONS), 0., 1.);		
		#if SCENE_CLIP_BOX == 1
			ao = mix(ao, 1., smoothstep(0., radiusToUse, boxDistance));
		#endif
			ao = pow(ao, scale);

			gl_FragColor = FRAGMENT_OUTPUT;
		}`},ba={name:"GTAODepthShader",defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform sampler2D tDepth;
		uniform float cameraNear;
		uniform float cameraFar;
		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 screenPosition ) {
			#if PERSPECTIVE_CAMERA == 1
				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );
			#else
				return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		void main() {
			float depth = getLinearDepth( vUv );
			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );

		}`},dl={name:"GTAOBlendShader",uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform float intensity;
		uniform sampler2D tDiffuse;
		varying vec2 vUv;

		void main() {
			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = vec4(mix(vec3(1.), texel.rgb, intensity), texel.a);
		}`};function cm(i=5){let e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=Z_(e),n=t.length,r=new Uint8Array(n*4);for(let a=0;a<n;++a){let o=t[a],l=2*Math.PI*o/n,c=new A(Math.cos(l),Math.sin(l),0).normalize();r[a*4]=(c.x*.5+.5)*255,r[a*4+1]=(c.y*.5+.5)*255,r[a*4+2]=127,r[a*4+3]=255}let s=new _n(r,e,e);return s.wrapS=Gt,s.wrapT=Gt,s.needsUpdate=!0,s}function Z_(i){let e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=e*e,n=Array(t).fill(0),r=Math.floor(e/2),s=e-1;for(let a=1;a<=t;){if(r===-1&&s===e?(s=e-2,r=0):(s===e&&(s=0),r<0&&(r=e-1)),n[r*e+s]!==0){s-=2,r++;continue}else n[r*e+s]=a++;s++,r--}return n}var xa={name:"PoissonDenoiseShader",defines:{SAMPLES:16,SAMPLE_VECTORS:Xh(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new W},cameraProjectionMatrixInverse:{value:new je},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`

		varying vec2 vUv;

		uniform sampler2D tDiffuse;
		uniform sampler2D tNormal;
		uniform sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform float lumaPhi;
		uniform float depthPhi;
		uniform float normalPhi;
		uniform float radius;
		uniform int index;
		
		#include <common>
		#include <packing>

		#ifndef SAMPLE_LUMINANCE
		#define SAMPLE_LUMINANCE dot(vec3(0.2125, 0.7154, 0.0721), a)
		#endif

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(denoised, 1.)
		#endif

		float getLuminance(const in vec3 a) {
			return SAMPLE_LUMINANCE;
		}

		const vec3 poissonDisk[SAMPLES] = SAMPLE_VECTORS;

		vec3 getViewPosition(const in vec2 screenPosition, const in float depth) {
			vec4 clipSpacePosition = vec4(vec3(screenPosition, depth) * 2.0 - 1.0, 1.0);
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}
		
		float getDepth(const vec2 uv) {
		#if DEPTH_VALUE_SOURCE == 1    
			return textureLod(tDepth, uv.xy, 0.0).a;
		#else
			return textureLod(tDepth, uv.xy, 0.0).r;
		#endif
		}

		float fetchDepth(const ivec2 uv) {
			#if DEPTH_VALUE_SOURCE == 1    
				return texelFetch(tDepth, uv.xy, 0).a;
			#else
				return texelFetch(tDepth, uv.xy, 0).r;
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ?  ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz
									: -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ?  ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz
									: -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
		#if NORMAL_VECTOR_TYPE == 2
			return normalize(textureLod(tNormal, uv, 0.).rgb);
		#elif NORMAL_VECTOR_TYPE == 1
			return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
		#else
			return computeNormalFromDepth(uv);
		#endif
		}

		void denoiseSample(in vec3 center, in vec3 viewNormal, in vec3 viewPos, in vec2 sampleUv, inout vec3 denoised, inout float totalWeight) {
			vec4 sampleTexel = textureLod(tDiffuse, sampleUv, 0.0);
			float sampleDepth = getDepth(sampleUv);
			vec3 sampleNormal = getViewNormal(sampleUv);
			vec3 neighborColor = sampleTexel.rgb;
			vec3 viewPosSample = getViewPosition(sampleUv, sampleDepth);
			
			float normalDiff = dot(viewNormal, sampleNormal);
			float normalSimilarity = pow(max(normalDiff, 0.), normalPhi);
			float lumaDiff = abs(getLuminance(neighborColor) - getLuminance(center));
			float lumaSimilarity = max(1.0 - lumaDiff / lumaPhi, 0.0);
			float depthDiff = abs(dot(viewPos - viewPosSample, viewNormal));
			float depthSimilarity = max(1. - depthDiff / depthPhi, 0.);
			float w = lumaSimilarity * depthSimilarity * normalSimilarity;
		
			denoised += w * neighborColor;
			totalWeight += w;
		}
		
		void main() {
			float depth = getDepth(vUv.xy);	
			vec3 viewNormal = getViewNormal(vUv);	
			if (depth == 1. || dot(viewNormal, viewNormal) == 0.) {
				discard;
				return;
			}
			vec4 texel = textureLod(tDiffuse, vUv, 0.0);
			vec3 center = texel.rgb;
			vec3 viewPos = getViewPosition(vUv, depth);

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
      		vec2 noiseVec = vec2(sin(noiseTexel[index % 4] * 2. * PI), cos(noiseTexel[index % 4] * 2. * PI));
    		mat2 rotationMatrix = mat2(noiseVec.x, -noiseVec.y, noiseVec.x, noiseVec.y);
		
			float totalWeight = 1.0;
			vec3 denoised = texel.rgb;
			for (int i = 0; i < SAMPLES; i++) {
				vec3 sampleDir = poissonDisk[i];
				vec2 offset = rotationMatrix * (sampleDir.xy * (1. + sampleDir.z * (radius - 1.)) / resolution);
				vec2 sampleUv = vUv + offset;
				denoiseSample(center, viewNormal, viewPos, sampleUv, denoised, totalWeight);
			}
		
			if (totalWeight > 0.) { 
				denoised /= totalWeight;
			}
			gl_FragColor = FRAGMENT_OUTPUT;
		}`};function Xh(i,e,t){let n=$_(i,e,t),r="vec3[SAMPLES](";for(let s=0;s<i;s++){let a=n[s];r+=`vec3(${a.x}, ${a.y}, ${a.z})${s<i-1?",":")"}`}return r}function $_(i,e,t){let n=[];for(let r=0;r<i;r++){let s=2*Math.PI*e*r/i,a=Math.pow(r/(i-1),t);n.push(new A(Math.cos(s),Math.sin(s),a))}return n}var fl=class{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let t=0;t<512;t++)this.perm[t]=this.p[t&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}dot(e,t,n){return e[0]*t+e[1]*n}dot3(e,t,n,r){return e[0]*t+e[1]*n+e[2]*r}dot4(e,t,n,r,s){return e[0]*t+e[1]*n+e[2]*r+e[3]*s}noise(e,t){let n,r,s,a=.5*(Math.sqrt(3)-1),o=(e+t)*a,l=Math.floor(e+o),c=Math.floor(t+o),u=(3-Math.sqrt(3))/6,h=(l+c)*u,f=l-h,p=c-h,v=e-f,b=t-p,m,d;v>b?(m=1,d=0):(m=0,d=1);let y=v-m+u,g=b-d+u,x=v-1+2*u,M=b-1+2*u,_=l&255,E=c&255,P=this.perm[_+this.perm[E]]%12,w=this.perm[_+m+this.perm[E+d]]%12,S=this.perm[_+1+this.perm[E+1]]%12,I=.5-v*v-b*b;I<0?n=0:(I*=I,n=I*I*this.dot(this.grad3[P],v,b));let O=.5-y*y-g*g;O<0?r=0:(O*=O,r=O*O*this.dot(this.grad3[w],y,g));let U=.5-x*x-M*M;return U<0?s=0:(U*=U,s=U*U*this.dot(this.grad3[S],x,M)),70*(n+r+s)}noise3d(e,t,n){let r,s,a,o,c=(e+t+n)*.3333333333333333,u=Math.floor(e+c),h=Math.floor(t+c),f=Math.floor(n+c),p=1/6,v=(u+h+f)*p,b=u-v,m=h-v,d=f-v,y=e-b,g=t-m,x=n-d,M,_,E,P,w,S;y>=g?g>=x?(M=1,_=0,E=0,P=1,w=1,S=0):y>=x?(M=1,_=0,E=0,P=1,w=0,S=1):(M=0,_=0,E=1,P=1,w=0,S=1):g<x?(M=0,_=0,E=1,P=0,w=1,S=1):y<x?(M=0,_=1,E=0,P=0,w=1,S=1):(M=0,_=1,E=0,P=1,w=1,S=0);let I=y-M+p,O=g-_+p,U=x-E+p,k=y-P+2*p,Y=g-w+2*p,z=x-S+2*p,Z=y-1+3*p,V=g-1+3*p,ee=x-1+3*p,se=u&255,ce=h&255,Ee=f&255,it=this.perm[se+this.perm[ce+this.perm[Ee]]]%12,K=this.perm[se+M+this.perm[ce+_+this.perm[Ee+E]]]%12,ie=this.perm[se+P+this.perm[ce+w+this.perm[Ee+S]]]%12,Ae=this.perm[se+1+this.perm[ce+1+this.perm[Ee+1]]]%12,de=.6-y*y-g*g-x*x;de<0?r=0:(de*=de,r=de*de*this.dot3(this.grad3[it],y,g,x));let Pe=.6-I*I-O*O-U*U;Pe<0?s=0:(Pe*=Pe,s=Pe*Pe*this.dot3(this.grad3[K],I,O,U));let Be=.6-k*k-Y*Y-z*z;Be<0?a=0:(Be*=Be,a=Be*Be*this.dot3(this.grad3[ie],k,Y,z));let Ce=.6-Z*Z-V*V-ee*ee;return Ce<0?o=0:(Ce*=Ce,o=Ce*Ce*this.dot3(this.grad3[Ae],Z,V,ee)),32*(r+s+a+o)}noise4d(e,t,n,r){let s=this.grad4,a=this.simplex,o=this.perm,l=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20,u,h,f,p,v,b=(e+t+n+r)*l,m=Math.floor(e+b),d=Math.floor(t+b),y=Math.floor(n+b),g=Math.floor(r+b),x=(m+d+y+g)*c,M=m-x,_=d-x,E=y-x,P=g-x,w=e-M,S=t-_,I=n-E,O=r-P,U=w>S?32:0,k=w>I?16:0,Y=S>I?8:0,z=w>O?4:0,Z=S>O?2:0,V=I>O?1:0,ee=U+k+Y+z+Z+V,se=a[ee][0]>=3?1:0,ce=a[ee][1]>=3?1:0,Ee=a[ee][2]>=3?1:0,it=a[ee][3]>=3?1:0,K=a[ee][0]>=2?1:0,ie=a[ee][1]>=2?1:0,Ae=a[ee][2]>=2?1:0,de=a[ee][3]>=2?1:0,Pe=a[ee][0]>=1?1:0,Be=a[ee][1]>=1?1:0,Ce=a[ee][2]>=1?1:0,tt=a[ee][3]>=1?1:0,re=w-se+c,fe=S-ce+c,L=I-Ee+c,Oe=O-it+c,ue=w-K+2*c,Se=S-ie+2*c,ge=I-Ae+2*c,Ve=O-de+2*c,_e=w-Pe+3*c,D=S-Be+3*c,T=I-Ce+3*c,H=O-tt+3*c,$=w-1+4*c,Q=S-1+4*c,J=I-1+4*c,Ie=O-1+4*c,ve=m&255,xe=d&255,Je=y&255,he=g&255,Re=o[ve+o[xe+o[Je+o[he]]]]%32,qe=o[ve+se+o[xe+ce+o[Je+Ee+o[he+it]]]]%32,Ye=o[ve+K+o[xe+ie+o[Je+Ae+o[he+de]]]]%32,De=o[ve+Pe+o[xe+Be+o[Je+Ce+o[he+tt]]]]%32,at=o[ve+1+o[xe+1+o[Je+1+o[he+1]]]]%32,$e=.6-w*w-S*S-I*I-O*O;$e<0?u=0:($e*=$e,u=$e*$e*this.dot4(s[Re],w,S,I,O));let X=.6-re*re-fe*fe-L*L-Oe*Oe;X<0?h=0:(X*=X,h=X*X*this.dot4(s[qe],re,fe,L,Oe));let F=.6-ue*ue-Se*Se-ge*ge-Ve*Ve;F<0?f=0:(F*=F,f=F*F*this.dot4(s[Ye],ue,Se,ge,Ve));let be=.6-_e*_e-D*D-T*T-H*H;be<0?p=0:(be*=be,p=be*be*this.dot4(s[De],_e,D,T,H));let j=.6-$*$-Q*Q-J*J-Ie*Ie;return j<0?v=0:(j*=j,v=j*j*this.dot4(s[at],$,Q,J,Ie)),27*(u+h+f+p+v)}};var hs=class i extends Mt{constructor(e,t,n,r,s,a,o){super(),this.width=n!==void 0?n:512,this.height=r!==void 0?r:512,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=new Map,this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=cm(),this.pdNoiseTexture=this.generateNoise(),this.gtaoRenderTarget=new At(this.width,this.height,{type:nn}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new We({defines:Object.assign({},va.defines),uniforms:Mn.clone(va.uniforms),vertexShader:va.vertexShader,fragmentShader:va.fragmentShader,blending:Vt,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new Co,this.normalMaterial.blending=Vt,this.pdMaterial=new We({defines:Object.assign({},xa.defines),uniforms:Mn.clone(xa.uniforms),vertexShader:xa.vertexShader,fragmentShader:xa.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new We({defines:Object.assign({},ba.defines),uniforms:Mn.clone(ba.uniforms),vertexShader:ba.vertexShader,fragmentShader:ba.fragmentShader,blending:Vt}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new We({uniforms:Mn.clone(Ki.uniforms),vertexShader:Ki.vertexShader,fragmentShader:Ki.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:Oo,blendDst:Xi,blendEquation:xn,blendSrcAlpha:Uo,blendDstAlpha:Xi,blendEquationAlpha:xn}),this.blendMaterial=new We({uniforms:Mn.clone(dl.uniforms),vertexShader:dl.vertexShader,fragmentShader:dl.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:Ys,blendSrc:Oo,blendDst:Xi,blendEquation:xn,blendSrcAlpha:Uo,blendDstAlpha:Xi,blendEquationAlpha:xn}),this.fsQuad=new Lt(null),this.originalClearColor=new ae,this.setGBuffer(s?s.depthTexture:void 0,s?s.normalTexture:void 0),a!==void 0&&this.updateGtaoMaterial(a),o!==void 0&&this.updatePdMaterial(o)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this.fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){e!==void 0?(this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1):(this.depthTexture=new Ni,this.depthTexture.format=Oi,this.depthTexture.type=Ui,this.normalRenderTarget=new At(this.width,this.height,{minFilter:It,magFilter:It,type:nn,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0);let n=this.normalTexture?1:0,r=this.depthTexture===this.normalTexture?"w":"x";this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.defines.DEPTH_SWIZZLING=r,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.defines.DEPTH_SWIZZLING=r,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&(e.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=e.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=Xh(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,t,n){switch(this._renderGBuffer&&(this.overrideVisibility(),this.renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this.restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this.renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.renderPass(e,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case i.OUTPUT.Off:break;case i.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=Vt,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=Vt,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=Vt,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=Vt,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=Vt,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.renderPass(e,this.blendMaterial,this.renderToScreen?null:t);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}renderPass(e,t,n,r,s){e.getClearColor(this.originalClearColor);let a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,r!=null&&(e.setClearColor(r),e.setClearAlpha(s||0),e.clear()),this.fsQuad.material=t,this.fsQuad.render(e),e.autoClear=o,e.setClearColor(this.originalClearColor),e.setClearAlpha(a)}renderOverride(e,t,n,r,s){e.getClearColor(this.originalClearColor);let a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,r=t.clearColor||r,s=t.clearAlpha||s,r!=null&&(e.setClearColor(r),e.setClearAlpha(s||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=o,e.setClearColor(this.originalClearColor),e.setClearAlpha(a)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}overrideVisibility(){let e=this.scene,t=this._visibilityCache;e.traverse(function(n){t.set(n,n.visible),(n.isPoints||n.isLine)&&(n.visible=!1)})}restoreVisibility(){let e=this.scene,t=this._visibilityCache;e.traverse(function(n){let r=t.get(n);n.visible=r}),t.clear()}generateNoise(e=64){let t=new fl,n=e*e*4,r=new Uint8Array(n);for(let a=0;a<e;a++)for(let o=0;o<e;o++){let l=a,c=o;r[(a*e+o)*4]=(t.noise(l,c)*.5+.5)*255,r[(a*e+o)*4+1]=(t.noise(l+e,c)*.5+.5)*255,r[(a*e+o)*4+2]=(t.noise(l,c+e)*.5+.5)*255,r[(a*e+o)*4+3]=(t.noise(l+e,c+e)*.5+.5)*255}let s=new _n(r,e,e,on,Wt);return s.wrapS=Gt,s.wrapT=Gt,s.needsUpdate=!0,s}};hs.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var J_="varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0,1);}",Q_=`
varying vec2 vUv;uniform sampler2D uAdA;uniform float uTime,uBrightness;
vec4 adSample(vec2 uv){return texture2D(uAdA,uv);}
${Xo}
void main(){
 vec4 c=hologram(vUv);
 gl_FragColor=vec4(c.rgb*uBrightness/(1.0+c.rgb*uBrightness*.45),c.a);
 #include <colorspace_fragment>
}`;function jh(){let i=new Xr({alpha:!0,premultipliedAlpha:!1,antialias:!0,powerPreference:"low-power"});i.setClearColor(0,0),i.setPixelRatio(1);let e=new Bi,t=new $n(-1,1,1,-1,0,2),n=new Yr(document.createElement("canvas"));n.colorSpace=wt;let r={uAdA:{value:n},uTime:{value:0},uBrightness:{value:1},uHoloOpacity:{value:1},uHoloScan:{value:0},uHoloPulse:{value:0},uHoloTexture:{value:new Xe},uHoloMotion:{value:new Xe},uHoloGrid:{value:new W},uAdTexel:{value:new W}},s=new We({uniforms:r,depthTest:!1,depthWrite:!1,toneMapped:!1,vertexShader:J_,fragmentShader:Q_}),a=new An(2,2);e.add(new lt(a,s));let o=!1;return{canvas:i.domElement,set(l,c){o||(n.image=l,n.needsUpdate=!0,jo(r,c,l.width,l.height),r.uBrightness.value=c.brightness,(i.domElement.width!==l.width||i.domElement.height!==l.height)&&i.setSize(l.width,l.height,!1))},render(l){o||(r.uTime.value=l,i.render(e,t))},dispose(){o||(o=!0,n.dispose(),a.dispose(),s.dispose(),i.dispose(),i.forceContextLoss())}}}var hr={colorGrade:{...COLOR_GRADE_DEFAULTS},glassGrid:structuredClone(ia),monochrome:structuredClone(ra),glitchBars:structuredClone(aa),pixelFlicker:structuredClone(oa),intro:structuredClone(ta),plate:structuredClone(ju),fish:structuredClone(nl),fog:structuredClone(la),cables:[],...structuredClone(ca),billboards:[],billboardsEnabled:!0,billboardBrightness:1,billboardMotion:!0,overlay:{...fa},overlays:[],darkLights:[],referenceLook:0,toneMapping:"aces",adGlow:0,adColor:"#ffffff",lightGlow:1,lightColor:"#fff1d6",wetness:0,shadowBias:-6e-5,cinematic:0,atmosphere:.7,frameX:0,beacons:!0,bg:"#0b0030",orbitSpeed:90/13.2,angle0:0,lookLift:0,camDist:1,parallax:1,parallaxEase:.04,scrollLift:.15,pixelRatio:1.5,facadeColor:"#4a4c5c",roofColor:"#7a80b0",groundColor:"#20222e",windowColor:"#d8dcff",windows:1.4,winCut:.5,tile:150,floorLines:.12,heightFade:40,ambientSky:"#2028a0",ambientGround:"#000010",ambient:.9,exposure:1.15,envIntensity:.5,ao:1,aoRadius:6,shadows:!0,shadowSize:2048,lights:[{name:"Key",type:"directional",color:"#2434ff",intensity:9,azimuth:-55,elevation:45,follow:!0,on:!0},{name:"Top",type:"directional",color:"#4a58ff",intensity:5,azimuth:0,elevation:85,follow:!0,on:!0},{name:"Violet fill",type:"directional",color:"#8a3af0",intensity:2.5,azimuth:115,elevation:20,follow:!0,on:!0},{name:"Street glow",type:"point",color:"#c0a0ff",intensity:12e4,position:[-140,6,40],distance:500,decay:2,follow:!1,on:!0}],show:{roofObjects:!0,ads:!0,cars:!0,streetLights:!0,streetGlow:!1,signs:!0,furniture:!0,plate:!0,outside:!1,floating:!1},buildingStyle:"lit",wireColor:"#4a5cff",bgMode:"solid",bgTop:"#05001c",bgBottom:"#160a60",horizonColor:"#3a2ee0",horizonGlow:0,horizonHeight:.35,horizonWidth:.18,streaks:{on:!1,angle:0,length:30,passes:4,fan:0,sym:!1,intensity:1.1,base:1,quality:.5,threshold:.28,knee:.45,pre:1.9,tintOn:!1,tint:"#8fd4ff",lineMode:0,linePitch:4,lineAmount:.22,lineHard:2,colorMode:0,c1:"#000710",c2:"#0a63c8",c3:"#e8f8ff",mid:!0,exposure:1,contrast:1,saturation:1},bloom:.6,bloomRadius:.4,bloomThreshold:.65,grade:0,colors:["#07002c","#0a0540","#1810b8","#3a2ee0","#d8d0ff"],knots:[.12,.36,.63,.86],glitch:1,grain:.012,grainSize:1.15,grainAnimate:!1,vignette:.55},Yh=2*Math.atan(Math.tan(He.degToRad(25.36076698363964/2))/(2100/1080))*180/Math.PI,ti=new A(1328.170287207825,630.213369718958,-1450.243370439316),ds=new A(0,73,18),pm=Math.atan2(ti.x,ti.z),Kh=`
varying vec3 vCityPos;
uniform float uCinematic, uAtmosphere, uPulse; uniform vec3 uAnchor;
uniform sampler2D uWin; uniform float uTile, uWindows, uWinCut, uHeightFade, uFloorLines; uniform vec3 uWinColor;
vec3 cityFaceNormal(vec3 p) {
  vec3 n = cross(dFdx(p), dFdy(p));
  return n * inversesqrt(max(dot(n, n), 1e-12));
}`,Zh=`
vCityPos = (modelMatrix * vec4(transformed, 1.0)).xyz;`,um=`
{
  vec3 vCityNormal = cityFaceNormal(vCityPos);   // face normal, independent of vertex normals
  vec3 an = abs(vCityNormal); float side = 1.0 - smoothstep(0.55, 0.85, an.y);
  vec3 wx = texture2D(uWin, vec2(vCityPos.z, vCityPos.y) / uTile).rgb;
  vec3 wz = texture2D(uWin, vec2(vCityPos.x, vCityPos.y) / uTile).rgb;
  float wgt = an.x / max(an.x + an.z, 1e-4);
  float win = dot(mix(wz, wx, wgt), vec3(0.33)) * side;             // luminance only \u2013 the window colour comes from uWinColor
  float windowWidth = max(fwidth(win), 0.025);
  win *= smoothstep(uWinCut - windowWidth, uWinCut + 0.25 + windowWidth, win);
  vec3 windowTint = uWinColor;
  float occupancy = 1.0;
  float focal = 0.0;
  float pulse = 0.0;
  if (uCinematic > 0.0) {
    // Stable variation by occupied floor and facade block, rather than random flicker.
    vec2 block = floor(vCityPos.xz / 14.0);
    float seed = fract(sin(dot(block, vec2(127.1, 311.7))) * 43758.5453);
    float floorSeed = fract(sin(dot(block + floor(vCityPos.y / 11.25), vec2(41.3, 89.7))) * 15731.743);
    occupancy = mix(0.06, 1.0, step(0.48, floorSeed)) * mix(0.3, 1.0, seed);
    windowTint = mix(uWinColor, vec3(1.0, 0.62, 0.27), step(0.83, seed));
    focal = 1.0 - smoothstep(14.0, 38.0, length(vCityPos.xz - uAnchor.xz));
    occupancy = mix(occupancy, 0.8, focal);
    windowTint = mix(windowTint, vec3(0.55, 0.82, 1.0), focal * 0.65);
    float travel = length(vCityPos.xz - uAnchor.xz) + max(vCityPos.y, 0.0) * 0.65;
    float pulseDistance = (travel - uPulse) / 20.0;
    pulse = exp(-pulseDistance * pulseDistance) * step(0.0, uPulse);
  }
  totalEmissiveRadiance += win * windowTint * uWindows * mix(1.0, occupancy * 1.8, uCinematic);
  totalEmissiveRadiance += (win * 1.5 + 0.045 * side) * vec3(0.24, 0.66, 1.0) * (focal * 0.16 + pulse * 2.2) * uCinematic;
}`,hm=`
{
  vec3 an = abs(cityFaceNormal(vCityPos)); float side = 1.0 - smoothstep(0.55, 0.85, an.y);
  float floorPosition = vCityPos.y / 3.75;
  float footprint = max(fwidth(floorPosition), 1e-4);
  float distanceToFloor = abs(fract(floorPosition + 0.5) - 0.5);
  float floorBand = 1.0 - smoothstep(0.175 - footprint, 0.175 + footprint, distanceToFloor);
  floorBand = mix(floorBand, 0.35, smoothstep(0.25, 1.0, footprint));
  diffuseColor.rgb *= 1.0 - uFloorLines * side * floorBand;
}`,eS=`
{
  float hf = 0.15 + 0.85 * smoothstep(-5.0, uHeightFade, vCityPos.y);
  reflectedLight.directDiffuse *= hf; reflectedLight.indirectDiffuse *= hf; reflectedLight.directSpecular *= hf; reflectedLight.indirectSpecular *= hf;
}`,dm=`
if (uCinematic > 0.0) {
  float distanceHaze = smoothstep(1350.0, 2650.0, length(cameraPosition - vCityPos));
  float heightHaze = exp(-max(vCityPos.y, 0.0) / 64.0);
  float haze = clamp((distanceHaze * 0.44 + heightHaze * 0.17) * uAtmosphere * uCinematic, 0.0, 0.7);
  gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(0.015, 0.036, 0.082), haze);
}`,tS="void main(){ gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",nS=`uniform vec3 uTop, uBottom, uHorizon, uSolid; uniform float uMode, uGlow, uHeight, uWidth; uniform vec2 uRes;
void main(){
  vec2 uv = gl_FragCoord.xy / uRes;                           // 0,0 = bottom-left
  vec3 c = uSolid;
  if (uMode > 0.5 && uMode < 1.5) c = mix(uBottom, uTop, uv.y);
  if (uMode > 1.5) { vec2 d = (uv - vec2(0.5, uHeight)) * vec2(uRes.x / uRes.y, 1.0); c = mix(uBottom, uTop, smoothstep(0.0, max(uWidth * 3.0, 0.05), length(d))); }
  float bandDistance = (uv.y - uHeight) / max(uWidth, 0.01);
  float band = exp(-bandDistance * bandDistance);
  c += uHorizon * uGlow * band;
  gl_FragColor = vec4(c, 1.0);
}`,fm="varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",iS=`uniform sampler2D tDiffuse; uniform float uTime, uGrade, uGlitch, uVig, uSaturation, uContrast, uWarmth, uTint; uniform vec2 uRes; uniform vec3 uBg, uC0, uC1, uC2, uC3, uC4; uniform vec4 uK; varying vec2 vUv;
uniform sampler2D uBloom; uniform float uBloomOn, uOutput, uToneMode, uExposure, uSRGB;
// Tone mapping and sRGB output, identical to OutputPass, applied here instead of in a separate pass.
vec3 gradeRRTAndODTFit(vec3 v){ vec3 a = v * (v + 0.0245786) - 0.000090537; vec3 b = v * (0.983729 * v + 0.4329510) + 0.238081; return a / b; }
vec3 gradeACES(vec3 color){
  const mat3 inputMat = mat3(vec3(0.59719, 0.07600, 0.02840), vec3(0.35458, 0.90834, 0.13383), vec3(0.04823, 0.01566, 0.83777));
  const mat3 outputMat = mat3(vec3(1.60475, -0.10208, -0.00327), vec3(-0.53108, 1.10813, -0.07276), vec3(-0.07367, -0.00605, 1.07602));
  color *= uExposure / 0.6; color = inputMat * color; color = gradeRRTAndODTFit(color); color = outputMat * color; return clamp(color, 0.0, 1.0); }
vec3 gradeReinhard(vec3 color){ color *= uExposure; return clamp(color / (vec3(1.0) + color), 0.0, 1.0); }
vec4 gradeSRGB(vec4 value){ return vec4(mix(pow(value.rgb, vec3(0.41666)) * 1.055 - vec3(0.055), value.rgb * 12.92, vec3(lessThanEqual(value.rgb, vec3(0.0031308)))), value.a); }
float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
vec3 ramp(float t){ t = clamp(t, 0.0, 1.0);
  if (t < uK.x) return uC0;
  if (t < uK.y) return mix(uC0, uC1, (t - uK.x) / (uK.y - uK.x));
  if (t < uK.z) return mix(uC1, uC2, (t - uK.y) / (uK.z - uK.y));
  if (t < uK.w) return mix(uC2, uC3, (t - uK.z) / (uK.w - uK.z));
  return mix(uC3, uC4, (t - uK.w) / (1.0 - uK.w)); }
void main(){
  vec2 uv = vUv;
  float tq = floor(uTime * 6.0);
  float row = floor(uv.y * 90.0);
  if (uGlitch > 0.0 && hash(vec2(row, tq)) > 1.0 - 0.035 * uGlitch) uv.x += (hash(vec2(row * 3.1, tq)) - 0.5) * 0.02 * uGlitch;
  vec3 c = texture2D(tDiffuse, uv).rgb;
  if (uBloomOn > 0.5) { vec4 bloom = texture2D(uBloom, uv); c += bloom.rgb * bloom.a; }  // UnrealBloom's additive blend
  if (any(notEqual(c, c))) c = vec3(0.0);                       // NaN guard (float buffers)
  c = max(c, vec3(0.0));
  float lum = dot(c, vec3(0.2126, 0.7152, 0.0722));
  if (uGrade > 0.0) c = mix(c, ramp(pow(lum, 0.45)), uGrade);
  // City correction follows the palette. Brand billboard colors are preserved
  // by their existing separate composition pass; the grid remains the last FX.
  c *= exp(vec3(uWarmth*.18+uTint*.07,-uTint*.12,-uWarmth*.18+uTint*.07));
  c = max(vec3(0.),(c-vec3(.18))*uContrast+vec3(.18));
  c = max(vec3(0.),mix(vec3(dot(c,vec3(.2126,.7152,.0722))),c,uSaturation));
  vec2 cell = floor(uv * uRes / 3.0);
  if (uGlitch > 0.0 && hash(cell + tq * 0.37) > 1.0 - 0.00015 * uGlitch) { float h = hash(cell * 1.7 + tq); c = h < 0.35 ? vec3(0.3, 1.0, 0.4) : (h < 0.6 ? vec3(1.0, 0.85, 0.2) : vec3(0.9, 0.9, 1.0)); }
  vec2 d = (vUv - 0.5) * vec2(uRes.x / uRes.y, 1.0);
  c *= 1.0 - uVig * 0.85 * smoothstep(0.35, 1.05, length(d));            // vignette darkens (works over any background)
  if (uOutput > 0.5) {
    if (uToneMode > 1.5) c = gradeACES(c); else if (uToneMode > 0.5) c = gradeReinhard(c);
    gl_FragColor = uSRGB > 0.5 ? gradeSRGB(vec4(c, 1.0)) : vec4(c, 1.0);
  } else gl_FragColor = vec4(c, 1.0);
}`,rS="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",sS=`precision highp float; varying vec2 vUv; uniform sampler2D uTex; uniform float uThr, uKnee, uPre, uTintOn; uniform vec3 uTint;
void main(){
  vec3 c = texture2D(uTex, vUv).rgb; c = max(c, vec3(0.0));
  float l = pow(dot(c, vec3(0.2126, 0.7152, 0.0722)), 0.4545);          // threshold in display space, like the video tool
  float k = smoothstep(uThr, uThr + uKnee, l);
  vec3 o = c * k * uPre; if (uTintOn > 0.5) o *= uTint * 1.6;
  gl_FragColor = vec4(min(o, vec3(4.0)), 1.0);
}`,aS=`precision highp float; varying vec2 vUv; uniform sampler2D uSrc; uniform vec2 uTexel; uniform float uAngle, uFan, uStep, uLen, uSym;
void main(){
  float a = uAngle + (vUv.x - 0.5) * uFan;
  vec2 dir = vec2(sin(a), cos(a)) * uStep * uTexel;
  vec3 s = vec3(0.0); float w = 0.0;
  for (int i = 0; i < 8; i++) {
    vec2 off = dir * float(i); float d = length(off); float ww = exp(-d / max(uLen, 0.0008));
    s += texture2D(uSrc, clamp(vUv - off, 0.0, 1.0)).rgb * ww; w += ww;
    if (uSym > 0.5) { s += texture2D(uSrc, clamp(vUv + off, 0.0, 1.0)).rgb * ww; w += ww; }
  }
  gl_FragColor = vec4(s / max(w, 0.0001), 1.0);
}`,oS=`precision highp float; varying vec2 vUv; uniform sampler2D uTex, uStreak; uniform vec2 uPx;
uniform float uInt, uBase, uLMode, uLPit, uLAmt, uLHard, uCM, uMidOn, uExp, uCon, uSat; uniform vec3 uC1, uC2, uC3;
void main(){
  vec3 base = texture2D(uTex, vUv).rgb; vec3 st = texture2D(uStreak, vUv).rgb;
  vec3 col = base * uBase + st * uInt;
  if (uLMode > 0.5) { float g = 0.0;
    if (uLMode == 1.0 || uLMode == 3.0) g = max(g, pow(0.5 + 0.5 * cos(vUv.x * uPx.x / uLPit * 6.2831), uLHard));
    if (uLMode == 2.0 || uLMode == 3.0) g = max(g, pow(0.5 + 0.5 * cos(vUv.y * uPx.y / uLPit * 6.2831), uLHard));
    col *= 1.0 - uLAmt * g; }
  col *= uExp; col = (col - 0.5) * uCon + 0.5;
  float l = clamp(pow(max(dot(col, vec3(0.2126, 0.7152, 0.0722)), 0.0), 0.4545), 0.0, 1.0);   // display-space luminance for the ramps
  if (uCM > 1.5) col = vec3(pow(l, 2.2));
  else if (uCM > 0.5) { if (uMidOn > 0.5) col = l < 0.5 ? mix(uC1, uC2, l * 2.0) : mix(uC2, uC3, (l - 0.5) * 2.0); else col = mix(uC1, uC3, l); }
  else col = mix(vec3(l), col, uSat);
  gl_FragColor = vec4(max(col, vec3(0.0)), 1.0);
}`,$h=class extends Mt{constructor(e,t,n){super(),this.S=n,this.w=e,this.h=t;let r=(s,a)=>new We({uniforms:a,vertexShader:rS,fragmentShader:s,depthTest:!1,depthWrite:!1});this.prep=r(sS,{uTex:{value:null},uThr:{value:.3},uKnee:{value:.4},uPre:{value:1.9},uTintOn:{value:0},uTint:{value:new ae("#8fd4ff")}}),this.step=r(aS,{uSrc:{value:null},uTexel:{value:new W},uAngle:{value:0},uFan:{value:0},uStep:{value:1},uLen:{value:.2},uSym:{value:0}}),this.comp=r(oS,{uTex:{value:null},uStreak:{value:null},uPx:{value:new W},uInt:{value:1},uBase:{value:1},uLMode:{value:0},uLPit:{value:4},uLAmt:{value:0},uLHard:{value:2},uCM:{value:0},uMidOn:{value:1},uExp:{value:1},uCon:{value:1},uSat:{value:1},uC1:{value:new ae},uC2:{value:new ae},uC3:{value:new ae}}),this.quad=new Lt(this.prep),this.rt=[0,1].map(()=>new At(1,1,{type:nn,depthBuffer:!1})),this.setSize(e,t)}setSize(e,t){this.w=e,this.h=t,this._rtSize()}_rtSize(){let e=this.S.quality||.5,t=Math.max(2,Math.round(this.w*e)),n=Math.max(2,Math.round(this.h*e));(this.rt[0].width!==t||this.rt[0].height!==n)&&this.rt.forEach(r=>r.setSize(t,n))}render(e,t,n){let r=this.S,s=Math.PI/180;this._rtSize();let a=this.rt[0].width,o=this.rt[0].height,l=this.prep.uniforms;l.uTex.value=n.texture,l.uThr.value=r.threshold,l.uKnee.value=Math.max(.01,r.knee),l.uPre.value=r.pre,l.uTintOn.value=r.tintOn?1:0,l.uTint.value.set(r.tint),e.setRenderTarget(this.rt[0]),this.quad.material=this.prep,this.quad.render(e);let c=this.step.uniforms;c.uTexel.value.set(1/a,1/o),c.uAngle.value=r.angle*s,c.uFan.value=r.fan*s,c.uLen.value=Math.pow(r.length/100,1.5)*.9+.004,c.uSym.value=r.sym?1:0;let u=0,h=Math.max(1,Math.min(5,Math.round(r.passes)));for(let p=0;p<h;p++){let v=1-u;c.uSrc.value=this.rt[u].texture,c.uStep.value=Math.pow(4,p),e.setRenderTarget(this.rt[v]),this.quad.material=this.step,this.quad.render(e),u=v}let f=this.comp.uniforms;f.uTex.value=n.texture,f.uStreak.value=this.rt[u].texture,f.uPx.value.set(this.w,this.h),f.uInt.value=r.intensity,f.uBase.value=r.base,f.uLMode.value=+r.lineMode,f.uLPit.value=Math.max(1,r.linePitch),f.uLAmt.value=r.lineAmount,f.uLHard.value=r.lineHard,f.uCM.value=+r.colorMode,f.uMidOn.value=r.mid?1:0,f.uExp.value=r.exposure,f.uCon.value=r.contrast,f.uSat.value=r.saturation,f.uC1.value.set(r.c1),f.uC2.value.set(r.c2),f.uC3.value.set(r.c3),e.setRenderTarget(this.renderToScreen?null:t),this.quad.material=this.comp,this.quad.render(e)}dispose(){this.rt.forEach(e=>e.dispose()),this.prep.dispose(),this.step.dispose(),this.comp.dispose(),this.quad.dispose()}};function lS(){try{let i=document.createElement("canvas").getContext("webgl2");return i?(i.getExtension("WEBGL_lose_context")?.loseContext(),!0):!1}catch{return!1}}function mm(i,e){let t=pm+He.degToRad(i),n=He.degToRad(e);return new A(Math.sin(t)*Math.cos(n),Math.sin(n),Math.cos(t)*Math.cos(n))}function cS(i={}){let e=rh(th(Ju(Zu(zu(Yu(ah(lh(Bu(fh(i.params||{}))))))))));sh(e),nh(e),Qu(e),$u(e),ph(e),ku(e),ch(e),oh(e),Ku(e),Hu(e);let t=structuredClone(hr);Object.assign(t,e),t.colorGrade={...COLOR_GRADE_DEFAULTS,...t.colorGrade},validateColorGrade(t.colorGrade),t.lights=(t.lights||[]).map(R=>Object.assign({},R)),t.show=Object.assign({},hr.show,t.show||{}),t.streaks=Object.assign({},hr.streaks,t.streaks||{}),t.overlay=Object.assign({},hr.overlay,t.overlay||{});let n=(R,ne)=>Number.isFinite(R)&&R>0?Math.max(1,Math.floor(R)):ne,r=n(i.width,1920),s=n(i.height,1080),a=i.canvas||document.createElement("canvas"),o=new Xr({canvas:a,alpha:!!i.printStyle,antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:!!i.preserveDrawingBuffer||!!i.still}),l=Number.isFinite(i.renderScale)?Math.max(.5,Math.min(1,i.renderScale)):1;o.setPixelRatio(i.still?1:Math.min(globalThis.devicePixelRatio||1,Math.max(.25,t.pixelRatio))*l),o.setSize(r,s,!!i.styleSize);let c=()=>t.toneMapping==="reinhard"?Ks:Zs;o.toneMapping=c(),o.toneMappingExposure=t.exposure,o.outputColorSpace=wt,o.shadowMap.enabled=!0,o.shadowMap.type=pu;let u=new Bi;u.background=new ae(t.bg);let h=new We({uniforms:{uTop:{value:new ae(t.bgTop)},uBottom:{value:new ae(t.bgBottom)},uHorizon:{value:new ae(t.horizonColor)},uSolid:{value:new ae(t.bg)},uMode:{value:{solid:0,gradient:1,radial:2}[t.bgMode]||0},uGlow:{value:t.horizonGlow},uHeight:{value:t.horizonHeight},uWidth:{value:t.horizonWidth},uRes:{value:new W(r*o.getPixelRatio(),s*o.getPixelRatio())}},vertexShader:tS,fragmentShader:nS,side:ln,depthWrite:!1,fog:!1}),f=new lt(new Jr(9e3,32,16),h);f.renderOrder=-10,f.frustumCulled=!1,u.add(f);let p=new ht;u.add(p);let v=R=>Math.max(1,Math.min(300,R-600)),b=new Ht(Yh,r/s,v(ti.length()*t.camDist),12e3);b.position.copy(ti),p.add(b);let m=new ht;p.add(m);let d=new ht;u.add(d);let y=new St;y.position.set(0,60,0),u.add(y);let g=new qs,x=0,M=0,_=!1,E=(R,ne=!1)=>{_||i.onProgress?.({phase:R,progress:.08+.74*x+.1*M,indeterminate:ne})},P=R=>{R.lengthComputable&&R.total>0&&(x=Math.max(x,Math.min(1,R.loaded/R.total))),E(x===1?"prepare":"download",!R.lengthComputable)};g.onProgress=(R,ne,oe)=>{M=oe?ne/oe:0,E(x===1?"prepare":"download")};let w=new Wi(g),S=i.assets??"assets/",I=S&&!S.endsWith("/")?S+"/":S,O=i.files||{},U=R=>O[R]||I+R,k=R=>{let ne=new Zt;return new Do(g).setOptions({imageOrientation:"none",premultiplyAlpha:"none",colorSpaceConversion:"none"}).load(U(R),Te=>{ne.image=Te,ne.needsUpdate=!0}),ne.colorSpace=wt,ne.wrapS=ne.wrapT=Gt,ne.flipY=!1,ne.anisotropy=4,ne},Y=k("windows-fc5a6871cc6a.webp"),z=k("ground-3d1f904573ca.webp"),Z=null,V=null,ee=()=>{Z||(Z=k("ads.jpg"),V=k("ads_e.jpg"))};(!i.lazyOriginalAds||t.show.ads!==!1)&&ee();let se;{let oe=new Uint8Array(8192);for(let Ue=0;Ue<32;Ue++){let Te=Ue/31,Et=Te<.5?8+40*(Te*2):48-44*((Te-.5)*2),Qt=Te<.5?8+24*(Te*2):32-30*((Te-.5)*2),ml=Te<.5?60+120*(Te*2):180-170*((Te-.5)*2);for(let gl=0;gl<64;gl++){let _a=(Ue*64+gl)*4;oe[_a]=Et,oe[_a+1]=Qt,oe[_a+2]=ml,oe[_a+3]=255}}let le=new _n(oe,64,32);le.mapping=Is,le.colorSpace=wt,le.needsUpdate=!0;let Le=new qr(o);se=Le.fromEquirectangular(le),u.environment=se.texture,Le.dispose(),le.dispose(),u.environmentIntensity=t.envIntensity}let envTable=bakeEnvTable(o,se.texture);let ce={uCinematic:{value:t.cinematic},uAtmosphere:{value:t.atmosphere},uPulse:{value:-1e3},uAnchor:{value:new A},uWin:{value:Y},uTile:{value:t.tile},uWindows:{value:t.windows},uWinCut:{value:t.winCut},uHeightFade:{value:t.heightFade},uFloorLines:{value:t.floorLines},uWinColor:{value:new ae(t.windowColor)}},Ee=new jt({color:t.facadeColor,roughness:.78,metalness:.05,side:bt,flatShading:!0});Ee.onBeforeCompile=R=>{Object.assign(R.uniforms,ce),R.vertexShader=R.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vCityPos;`).replace("#include <worldpos_vertex>","#include <worldpos_vertex>"+Zh),R.fragmentShader=R.fragmentShader.replace("#include <common>","#include <common>"+Kh).replace("#include <color_fragment>","#include <color_fragment>"+hm).replace("#include <emissivemap_fragment>","#include <emissivemap_fragment>"+um).replace("#include <lights_fragment_end>","#include <lights_fragment_end>"+eS).replace("#include <fog_fragment>","#include <fog_fragment>"+dm)},Ee.customProgramCacheKey=()=>"real-city-building";let it=R=>new jt(Object.assign({roughness:.85,metalness:0,side:bt,flatShading:!0},R)),K=_p(t),ie={ads:new jt({map:Z,color:11581695,emissiveMap:V,emissive:t.adColor,emissiveIntensity:t.adGlow,roughness:.8,side:bt,flatShading:!0}),ground:it({map:z,color:t.groundColor}),dark:it({color:2763830}),roof:it({color:t.roofColor,roughness:.6}),glow:new zt({color:t.lightColor,side:bt}),streetLamps:K.material,outside:it({color:526108})};ie.glow.color.multiplyScalar(t.lightGlow);let Ae=()=>He.clamp(Math.max(t.wetness,t.cinematic?1:0),0,1);ie.ground.roughness=He.lerp(.85,.26,Ae()),ie.ground.metalness=.45*Ae(),ie.ground.onBeforeCompile=R=>{Object.assign(R.uniforms,ce),R.vertexShader=R.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vCityPos;`).replace("#include <worldpos_vertex>","#include <worldpos_vertex>"+Zh),R.fragmentShader=R.fragmentShader.replace("#include <common>","#include <common>"+Kh).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        float roadDistance = (length(vCityPos.xz - uAnchor.xz) - uPulse) / 12.0;
        float roadPulse = exp(-roadDistance * roadDistance) * step(0.0, uPulse);
        totalEmissiveRadiance += vec3(0.08, 0.4, 0.9) * roadPulse * uCinematic * 0.75;`).replace("#include <fog_fragment>","#include <fog_fragment>"+dm)},ie.ground.customProgramCacheKey=()=>"real-city-cinematic-ground";let de=new zt({color:t.wireColor,wireframe:!0,transparent:!0,opacity:.35}),Pe=new zt({color:t.facadeColor,side:bt});Pe.onBeforeCompile=R=>{Object.assign(R.uniforms,ce),R.vertexShader=R.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vCityPos;`).replace("#include <worldpos_vertex>","#include <worldpos_vertex>"+Zh),R.fragmentShader=R.fragmentShader.replace("#include <common>","#include <common>"+Kh).replace("#include <color_fragment>","#include <color_fragment>"+hm).replace("#include <opaque_fragment>",um.replaceAll("totalEmissiveRadiance +=","outgoingLight +=")+`
#include <opaque_fragment>`)},Pe.customProgramCacheKey=()=>"real-city-flat";let Be=new mn({color:t.wireColor,transparent:!0,opacity:.18,roughness:.2,metalness:0,side:bt,flatShading:!0,depthWrite:!1,emissive:t.wireColor,emissiveIntensity:.25}),Ce=Hp(u,t,{value:envTable.texture}),tt=Pp(u,t,Ce);[Ee,Pe,de,Be,...Object.values(ie)].forEach(Ce.shade);let re=Yp(u,t,Ce,{deferMedia:true,onError:i.onBillboardError,onUpdate:()=>{X.ready&&!X.disposed&&!gt&&Qe(0)}}),fe=()=>({lit:Ee,flat:Pe,wire:de,glass:Be})[t.buildingStyle]||Ee,L=R=>/WindowsLowRes/.test(R)?fe():/^Ads$/.test(R)?ie.ads:/5x5_Ground Mograph|5x5_Ground2/.test(R)?ie.ground:/Ground_Outside|Grass/.test(R)?ie.outside:/FakeShine|BuildingLights|AccentLight|Cars|Signs/.test(R)?ie.glow:/Roof|Stairs|Plastic/.test(R)?ie.roof:ie.dark,Oe=new Io(new ae(t.ambientSky),new ae(t.ambientGround),t.ambient);u.add(Oe);const lightRig=createCityLightRig({PointLight:xi,SpotLight:es,DirectionalLight:ts,Object3D:St,Vector3:A,direction:mm,world:d,orbit:m});let ue=[];
function Se(){ue=lightRig.sync(t.lights,t);}
Se();let ge,Ve,_e,D=i.printStyle,T,H,$,Q,J,Ie,ve,xe,Je,he,Re,qe,nanPass,outPass,Ye=!1;function De(){if(T){for(let R of T.passes)R.dispose?.();Q?.gtaoMaterial.dispose(),T.dispose()}}function at(R){Ye=R;let ne=R?Wt:nn;De();let oe=new At(r,s,{type:ne,colorSpace:Jt});T=new cl(o,oe);for(let Ue of[T.renderTarget1,T.renderTarget2])Ue.depthTexture=new Ni(Ue.width,Ue.height,fi);T.addPass(new ul(u,b)),D&&(Ve=new Vo,T.addPass(Ve)),ve=new el(b,t,tt.uniforms,h.uniforms),T.addPass(ve),Q=new hs(u,b,r,s),Q.output=hs.OUTPUT.Default,Q.blendIntensity=t.ao,Q.normalMaterial.flatShading=!0,Q.normalMaterial.side=bt,Q.normalMaterial.needsUpdate=!0,Q.updateGtaoMaterial({radius:t.aoRadius,distanceExponent:1,thickness:2,scale:1,samples:12,distanceFallOff:1,screenSpaceRadius:!1}),Q.updatePdMaterial({lumaPhi:10,depthPhi:2,normalPhi:3,radius:4,radiusExponent:1,rings:2,samples:12}),Q.setSceneClipBox(new Dt(new A(-300,-20,-300),new A(300,300,460))),Q.enabled=t.ao>0,T.addPass(Q);let le=Q.render.bind(Q);if(Q.render=(...Ue)=>{let Te=[Ce.root,Bt.particles,Xn.root,te?.root,te?.atmosphere.root,Zi.holograms,...[...re.records.values()].filter(Qt=>Qt.settings.kind==="hologram").map(Qt=>Qt.group),re.root.getObjectByName("RealCity.SignSelection")].filter(Boolean),Et=Te.map(Qt=>Qt.visible);Te.forEach(Qt=>Qt.visible=!1);try{return le(...Ue)}finally{Te.forEach((Qt,ml)=>Qt.visible=Et[ml])}},T.addPass(nanPass=new Cn({uniforms:{tDiffuse:{value:null}},vertexShader:fm,fragmentShader:`uniform sampler2D tDiffuse; varying vec2 vUv;
        void main() {
          vec3 c = texture2D(tDiffuse, vUv).rgb;
          if (any(notEqual(c, c))) c = vec3(0.0);
          gl_FragColor = vec4(clamp(c, vec3(0.0), vec3(16.0)), 1.0);
        }`})),H=new us(new W(r,s),t.bloom,t.bloomRadius,t.bloomThreshold),H.enabled=t.bloom>0,T.addPass(H),R)for(let Ue of[...H.renderTargetsHorizontal,...H.renderTargetsVertical,H.renderTargetBright])Ue.texture.type=Wt,Ue.dispose();J=new $h(r,s,t.streaks),R&&J.rt.forEach(Ue=>{Ue.texture.type=Wt,Ue.dispose()}),J.enabled=!!t.streaks.on,T.addPass(J),$=new Cn({uniforms:{tDiffuse:{value:null},uTime:{value:0},uRes:{value:new W(r,s)},uGrade:{value:t.grade},uSaturation:{value:t.colorGrade.saturation},uContrast:{value:t.colorGrade.contrast},uWarmth:{value:t.colorGrade.temperature},uTint:{value:t.colorGrade.tint},uGlitch:{value:t.glitch},uVig:{value:t.vignette},uBg:{value:new ae(t.bg)},uK:{value:new Xe(...t.knots)},uC0:{value:new ae(t.colors[0])},uC1:{value:new ae(t.colors[1])},uC2:{value:new ae(t.colors[2])},uC3:{value:new ae(t.colors[3])},uC4:{value:new ae(t.colors[4])},uBloom:{value:null},uBloomOn:{value:0},uOutput:{value:0},uToneMode:{value:0},uExposure:{value:1},uSRGB:{value:0}},vertexShader:fm,fragmentShader:iS}),T.addPass($),outPass=new hl,T.addPass(outPass),Ie=new Cn(om),i.configureFXAA?.(Ie.material),Ie.material.name="RealCity.FXAA",T.addPass(Ie),(()=>{let render=Ie.render.bind(Ie);Ie.render=(e,w,r,d,m)=>{render(e,w,r,d,m);let overlay=Ie.overlay;if(!overlay)return;let auto=e.autoClear;e.autoClear=!1;try{e.render(overlay.scene,overlay.camera)}finally{e.autoClear=auto}}})(),Je=new Ko(t),T.addPass(Je),he=new Yo(t),T.addPass(he),Re=new Zo(t),T.addPass(Re),xe=new Qo(t),T.addPass(xe),qe=new Jo(t),T.addPass(qe),ge=new Ho,ge.sync({...ge.settings,...i.rasterStyle}),T.addPass(ge),installBrandBillboardPass(ge,u,b,re,()=>t),D&&(_e=new Go(D,Ve.target.texture),T.addPass(_e));let Le=o.getSize(new W);T.setSize(Le.x,Le.y),Ie.uniforms.resolution.value.set(1/(Le.x*o.getPixelRatio()),1/(Le.y*o.getPixelRatio())),Ce.resize(Le.x*o.getPixelRatio(),Le.y*o.getPixelRatio())}function mergePasses(){nanPass.enabled=!ve.enabled||Q.enabled;let g=$.uniforms,bloom=H.enabled&&!J.enabled;H.blendMaterial.visible=!bloom;g.uBloomOn.value=bloom?1:0;g.uBloom.value=H.renderTargetsHorizontal[0].texture;let tone=o.toneMapping===Zs?2:o.toneMapping===Ks?1:o.toneMapping===Li?0:-1;outPass.enabled=tone<0;g.uOutput.value=tone<0?0:1;g.uToneMode.value=Math.max(tone,0);g.uExposure.value=o.toneMappingExposure;g.uSRGB.value=ot.getTransfer(o.outputColorSpace)===yt?1:0;let tail=!Je.enabled&&!he.enabled&&!Re.enabled,f=Ie.uniforms,grain=xe.material.uniforms;f.uGrainOn.value=tail&&xe.enabled?1:0;if(f.uGrainOn.value){f.uGrainAmount.value=grain.uAmount.value;f.uGrainSize.value=grain.uSize.value;f.uGrainFrame.value=grain.uFrame.value;f.uGrainRes.value.copy(grain.uResolution.value);xe.enabled=!1}Ie.overlay=tail&&qe.enabled?qe:null;Ie.overlay&&(qe.enabled=!1)}let $e=!!(o.capabilities.isWebGL2&&o.extensions.has("EXT_color_buffer_float")||o.extensions.has("EXT_color_buffer_half_float"));at(!(i.floatTargets&&$e));let X={ready:!1,loaded:!1,t:0,speedMult:1,pointer:{x:0,y:0,tx:0,ty:0},scroll:0,yaw:t.angle0,disposed:!1,stats:{meshes:0,tris:0}},F=Sp(t.angle0,i.orbitRange),be=!1,j=null,te=null,pe=null,Me,nt,Pt=new Promise((R,ne)=>{Me=R,nt=ne}),Nt=!1,ut=!1;function un(R){X.disposed||Nt||ut||(Nt=!0,ut=!0,X.error=R,_=!0,Ge.stop(),nt(R),i.onError?.(R))}let Pn=i.quality||"auto";X.quality=Pn==="lite"?"lite":"high";let xt=null,Zi=wp(u,t),Bt=zp(u,t,()=>xt,{onNotice:i.onAmbienceNotice}),gn=Qp(()=>xt,()=>b.getWorldPosition(new A)),Xn=qo(u);function dr(){let R=new je().makeRotationY(He.degToRad(t.angle0));return{position:new A(ti.x*t.camDist,(ti.y+X.scroll*t.scrollLift)*t.camDist+ds.y*(1-t.camDist),ti.z*t.camDist).applyMatrix4(R),target:ds.clone().setY(ds.y+t.lookLift).applyMatrix4(R),fov:Yh,filmOffset:t.frameX||0}}let Tt=vp(()=>Wu({params:t,board:t.billboards.find(R=>t.intro.billboardId?R.id===t.intro.billboardId:R.on&&R.mount==="rooftop"),aspect:b.aspect,root:xt,end:dr(),trainPose:R=>Bt.trainPose(R)}));function fr(){let R=Tt.begin();return X.yaw=t.angle0,Object.assign(X.pointer,{x:0,y:0,tx:0,ty:0}),R}function jn(){Tt.exit(),Xn.clear(),ve.setIntro(null),Bt.setSequenceDistance(null),X.yaw=t.angle0}let vn=null,In=-1,pr=new xi(10473471,0,180,2);u.add(pr);function ya(R){vn&&(u.remove(vn),G(vn,!0)),vn=new ht,u.add(vn);let ne=[];R.traverse(le=>{if(!le.isMesh||le.userData.cat!=="buildings")return;let Le=le.geometry.boundingBox.clone().applyMatrix4(le.matrixWorld),Ue=Le.getCenter(new A);Math.abs(Ue.x)<230&&Math.abs(Ue.z)<230&&Le.max.y>80&&ne.push({box:Le,center:Ue})}),ne.sort((le,Le)=>Le.box.max.y-le.box.max.y);let oe=[];for(let le of ne)if(oe.every(Le=>Le.center.distanceTo(le.center)>85)&&oe.push(le),oe.length===3)break;if(oe[0]){let le=oe[0].center.clone();le.y=oe[0].box.max.y,ce.uAnchor.value.copy(le),pr.position.copy(le).add(new A(10,16,-10)),X.focalTower=le.toArray()}oe.forEach((le,Le)=>{let Ue=Le===0?165:95,Te=new Zr(Le===0?7:4,.6,Ue,16,1,!0),Et=new We({transparent:!0,depthWrite:!1,side:bt,blending:en,uniforms:{uOpacity:{value:Le===0?.14:.065}},vertexShader:"varying vec2 vUv; void main(){vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}",fragmentShader:"varying vec2 vUv; uniform float uOpacity; void main(){float a=pow(1.0-vUv.y,2.0)*uOpacity; gl_FragColor=vec4(0.28,0.63,1.0,a);}"}),Qt=new lt(Te,Et);Qt.position.set(le.center.x,le.box.max.y+Ue/2,le.center.z),vn.add(Qt)}),vn.visible=!!t.cinematic&&t.beacons}let pl=dp,C=R=>R==="buildings"||t.show[R]!==!1;function B(){xt&&xt.traverse(R=>{R.isMesh&&(R.visible=C(R.userData.cat)&&!R.userData.streetGlowCard)}),Ce.sync(),tt.sync()}function G(R,ne=!1){if(!R)return;let oe=new Set,le=new Set,Le=new Set;R.traverse(Ue=>{if(Ue.geometry&&oe.add(Ue.geometry),ne&&Ue.material)for(let Te of[].concat(Ue.material))le.add(Te)}),oe.forEach(Ue=>Ue.dispose()),le.forEach(Ue=>{Object.values(Ue).forEach(Te=>{Te?.isTexture&&Le.add(Te)}),Ue.dispose()}),Le.forEach(Ue=>Ue.dispose())}function q(R){let ne={meshes:0,tris:0},oe=new Set,le=new Map;R.scene.updateMatrixWorld(!0),R.scene.traverse(Te=>{if(Te.isMesh){if(Te.userData.cat=pl(Te),Te.userData.streetGlowCard=xp(Te),Te.visible=C(Te.userData.cat)&&!Te.userData.streetGlowCard,Te.userData.cat==="streetLights"){let Et=Te.geometry;le.has(Et)||le.set(Et,yp(Et)),Te.geometry=le.get(Et)}ne.meshes++,ne.tris+=(Te.geometry.index?.count??Te.geometry.attributes.position.count)/3,Te.geometry.attributes.normal&&Te.geometry.deleteAttribute("normal"),[].concat(Te.material).forEach(Et=>oe.add(Et)),Te.material=Te.userData.cat==="streetLights"?ie.streetLamps:L(Te.material?.name||""),Te.matrixAutoUpdate=!1,Te.castShadow=Te.material!==ie.glow,Te.receiveShadow=!0}});let Le=new Set;R.scene.traverse(Te=>{Te.geometry&&Le.add(Te.geometry)});for(let Te of le.keys())Le.has(Te)||Te.dispose();let Ue=new Set;return oe.forEach(Te=>{Object.values(Te).forEach(Et=>{Et?.isTexture&&Ue.add(Et)}),Te.dispose()}),Ue.forEach(Te=>Te.dispose()),ne}let N=new ma(g);N.setMeshoptDecoder(qh);let me=new AbortController,we=R=>{if(X.disposed||Nt){G(R.scene,!0);return}X.stats=q(R),xt=R.scene,u.add(xt),X.loaded=!0,ya(xt),Ce.bindRoot(xt),tt.bindRoot(xt),x=1,E("prepare")},Fe=U(X.quality==="lite"?"city_lite.glb":"city.glb");i.compressedModel?fp({loader:N,manager:g,url:i.compressedModel,fallback:Fe,resourcePath:I,onLoad:we,onError:un,onProgress:P,signal:me.signal}):N.load(Fe,we,P,un);function ke(){X.disposed||X.quality==="lite"||X.swapping||(X.swapping=!0,new ma().setMeshoptDecoder(qh).load(U("city_lite.glb"),R=>{if(X.disposed){G(R.scene,!0);return}let ne=q(R);xt&&(tt.bindRoot(null),u.remove(xt),G(xt)),xt=R.scene,u.add(xt),ya(xt),Ce.bindRoot(xt),tt.bindRoot(xt),Bt.sync(),X.stats=ne,X.quality="lite",X.swapping=!1,console.info("[real-city] switched to the light city (frame rate)")},void 0,()=>{X.swapping=!1}))}const resolutionMonitor=createResolutionMonitor({enabled:Pn==="auto"||!!i.adaptiveResolution,maxFps:i.maxFps,renderScale:l});let lastResizeRatio=o.getPixelRatio();g.onLoad=()=>{if(!(X.disposed||Nt||ut||!X.loaded)){if(t.billboards.length&&!i.fixedBillboardLayout){let R=gn.layout(t.billboards,{repair:!0});t.billboards=R.billboards,re.sync(),R.unplaced.length&&i.onBillboardError?.("Some saved screens could not fit and were hidden. Use Place on building to give them a free surface.")}if(Bt.sync(),i.batchStatic&&(X.batches=batchStaticMeshes(xt,{BufferGeometry:mt,BufferAttribute:Rt,Mesh:lt,Vector3:A,Matrix4:je})),t.intro.on&&t.intro.autoplay&&!i.skipIntro)try{fr()}catch(R){Tt.fail(R),i.onAmbienceNotice?.(R.message)}_=!0,i.onProgress?.({phase:"render",progress:.94}),X.ready=!0,ut=!0,re.startMedia(),Me(Ge),i.onReady?.(Ge)}},g.onError=R=>un(new Error("Failed to load asset: "+(Object.keys(O).find(ne=>O[ne]===R)||R)));let dt=new A;function Qe(R,ne=R){In>=0&&(In+=R,In>6&&(In=-1)),ce.uPulse.value=In<0?-1e3:In*120,pr.intensity=t.cinematic?18e3*(1+(In>=0?Math.exp(-In*1.5)*3:0)):0;let oe=Tt.state.active;b.fov=Yh,b.up.set(0,1,0),b.filmOffset=t.frameX||0;let le=X.pointer;oe||(le.x+=(le.tx-le.x)*t.parallaxEase,le.y+=(le.ty-le.y)*t.parallaxEase),!oe&&!j?X.yaw=F.advance(X.yaw,be?0:t.orbitSpeed*X.speedMult*R):oe&&(X.yaw=t.angle0),!oe&&t.referenceLook&&!i.continuousOrbit&&!i.orbitRange&&R>0&&(X.yaw=(X.yaw%90+90)%90),p.rotation.y=He.degToRad(F.view(X.yaw,le.x*4*t.parallax)),b.position.set(ti.x*t.camDist,(ti.y-le.y*35*t.parallax+X.scroll*t.scrollLift)*t.camDist+ds.y*(1-t.camDist),ti.z*t.camDist),b.near=v(b.position.length()),b.updateProjectionMatrix(),b.lookAt(p.localToWorld(dt.copy(ds).setY(ds.y+t.lookLift)));let Le=Tt.update(R*X.speedMult);Le?(p.updateMatrixWorld(!0),b.position.copy(p.worldToLocal(Le.position.clone())),b.up.copy(Le.up),b.fov=Le.fov,b.filmOffset=Le.filmOffset,b.near=Math.max(.3,Math.min(v(Le.position.length()),Le.position.distanceTo(Le.target)*.15)),b.updateProjectionMatrix(),b.lookAt(Le.target),b.rotateZ(He.degToRad(Le.roll)),Xn.update(t.intro,Tt.plan.opening,Le,Tt.state.time,s*o.getPixelRatio()),Bt.setSequenceDistance(Le.trainDistance)):(Xn.clear(),Bt.setSequenceDistance(null));let Ue=pe?.update(ne);Ue&&(j=Ue),j&&bp(b,p,j,pm),j&&i.beforeCityRender?.(b,j,Oe,Ce.darkUniforms,o,t),Qf(b,D),te&&te.update(R,b,s*o.getPixelRatio());let Te=te?.atmosphere.fog||Xn.fog;ve.setIntro(Te),(t.fog.on||Te.weight>0)&&ve.setLights(ue,re,t,Le?t.intro.billboardId||t.billboards.find(Et=>Et.on&&Et.mount==="rooftop")?.id:""),X.t+=R,$.uniforms.uTime.value=t.referenceLook&&!i.continuousOrbit&&!i.orbitRange?X.yaw/(90/13.2):X.t,Ce.update(R),re.update(R),Bt.update(R,r*o.getPixelRatio(),s*o.getPixelRatio()),Zi.update(R),ve.update(R),Je.update(R),he.update(R),Re.update(R),xe.update(R),qe.update(R),ge.updateTransition(0,!pe||be,7,ne,pe?.state.time??null),ge.enabled=ge.uniforms.amount.value>0||t.billboardsEnabled&&t.billboards.some(board=>board.on&&board.content==="token"&&board.tokenPalette==="brand"),ge.uniforms.amount.value>0&&(xe.material.uniforms.uFrame.value=0),$.uniforms.uGlitch.value=ge.uniforms.amount.value>0?0:t.glitch,mergePasses(),T.render(),Le&&Tt.state.completed&&(Tt.finish(),Bt.setSequenceDistance(null),i.onIntroComplete?.(Ge))}let vt=new is,gt=!1,pt=0,lastFrame=0,frameGap=0;function ze(frameTime){if(!X.ready||document.hidden){resolutionMonitor.reset(),vt.getDelta();return}let R=performance.now();
// maxFps draws every nth display frame, n as large as still gives maxFps: a 120 Hz screen draws 60,
// 144 Hz draws 72, and 60-100 Hz screens every frame (a plain cap would take 75 Hz down to 37.5).
// The display interval is the shortest recent gap (a slow frame lengthens gaps, never shortens them),
// creeping up 1% a frame so a move to a slower screen is picked up in about a second.
if(i.maxFps){const t=frameTime??R,gap=t-lastFrame;lastFrame=t;if(gap>0&&gap<50)frameGap=frameGap?Math.min(gap,frameGap*1.01):gap;
const every=frameGap?Math.max(1,Math.floor(1e3/i.maxFps/frameGap+.1)):1;if(t-pt<(every-.5)*frameGap)return;pt=t;}let ne=vt.getDelta();Qe(Math.min(ne,.1),ne);i.onFrame?.(ne);const sample=resolutionMonitor.sample(performance.now(),o.getPixelRatio(),ge.uniforms.amount.value>0||!!pe?.state.playing||Tt.state.active);if(sample){X.measuredFps=sample.fps;if(sample.pixelRatio<o.getPixelRatio()){if(i.adaptiveResolution){Ge.set({pixelRatio:sample.pixelRatio/l});X.resolutionReduced=!0;}else ke();}}}let Dn=R=>{X.pointer.tx=(R.clientX/innerWidth-.5)*2,X.pointer.ty=(R.clientY/innerHeight-.5)*2},ft=()=>{X.scroll=window.scrollY||0},bn=()=>{resolutionMonitor.reset(),vt.getDelta()},Ge={canvas:a,renderer:o,scene:u,camera:b,params:t,ready:Pt,state:X,get byteTargets(){return Ye},get introState(){return Tt.state},get cameraRouteState(){return pe?{...pe.state}:null},loadCameraRoute(R){return X.disposed||(pe=op(R)),Ge},playCameraRoute(R=1){return!X.ready||X.disposed||!pe||(Tt.state.active&&jn(),!pe.state.playing&&gt&&vt.getDelta(),pe.state.rate=Number.isFinite(R)?Math.max(.25,Math.min(2,R)):1,pe.play(),j=pe.plan.sample(pe.state.time).pose,Ge.start()),Ge},pauseCameraRoute(){return pe?.pause(),Ge},seekCameraRoute(R){return!pe||X.disposed||(Tt.state.active&&jn(),j=pe.seek(R),X.ready&&!gt&&Qe(0)),Ge},checkCameraRoute(){if(!pe)return[];let R=Vu(xt,2),ne=[];return pe.plan.legs.forEach((oe,le)=>{oe.points.some((Le,Ue)=>Ue&&na(oe.points[Ue-1],Le,R))&&ne.push(le)}),ne},getStandardCameraPose(){let R=dr();return{position:R.position.toArray(),target:R.target.toArray(),fov:R.fov,roll:0,filmOffset:R.filmOffset}},setShotStyle(R){return X.disposed||(te||(te=hp({scene:u,materials:[Ee,Pe,de,Be,...Object.values(ie)],assetUrl:U("seated-silhouette.png"),onChange(){X.ready&&!gt&&Qe(0)},onError:i.onAmbienceNotice})),te.sync(R,t.billboardsEnabled?t.billboards:[]),X.ready&&!gt&&Qe(0)),Ge},setShotGuide(R){return te?.setGuide(R),X.ready&&!gt&&Qe(0),Ge},setShotDustGuide(R){return te?.setDustGuide(R),X.ready&&!gt&&Qe(0),Ge},getShotDustStatus(){return te?.dustStatus||null},getShotSeat(){return te?.seat.toArray()||null},getCameraPose(){return j?structuredClone(j):Ge.getStandardCameraPose()},setCameraPose(R){if(X.disposed)return Ge;let ne=qn(R);return pe?.pause(),Tt.state.active&&jn(),j=ne,X.ready&&!gt&&Qe(0),Ge},clearCameraPose(){return pe?.pause(),j=null,X.ready&&!gt&&Qe(0),Ge},getBillboardCameraPose(R){let ne=t.billboards.find(le=>le.id===R&&le.on);if(!ne||!t.billboardsEnabled)throw new Error("Choose a visible sign.");if(ne.mount==="wrap"){
 const normal=Ft(ne.surface.normal),right=new A().crossVectors(new A(0,1,0),normal),target=Ft(ne.position);
 const distance=Math.max(ne.width,ne.wrapDepth,ne.height)*2.7;
 const position=target.clone().addScaledVector(normal,distance).addScaledVector(right,distance*.65).add(new A(0,distance*.35,0));
 return qn({position:position.toArray(),target:target.toArray(),fov:35,roll:0,filmOffset:0});
}let oe=Gu(ne,{fov:35,fill:.78,panX:0,panY:0,yaw:0,pitch:0,dolly:0},b.aspect);return qn({position:oe.position.toArray(),target:oe.target.toArray(),fov:35,roll:ne.rotation[2]||0,filmOffset:0})},renderPreviewFrame(){if(!X.ready||X.disposed)throw new Error("Wait for the city to load.");Qe(0);return a},captureFrame(){if(!X.ready||X.disposed)throw new Error("Wait for the city to load.");let R=()=>(Qe(0),a.toDataURL("image/png"));return te?te.capture(R):R()},setPrintStyle(R){return D={...D,...R},_e?.sync(D),X.ready&&!gt&&Qe(0),Ge},setOrbitPaused(R){return be=!!R,Ge},setView({yaw:R=X.yaw,distance:ne=t.camDist}={}){return X.disposed||(Number.isFinite(R)&&(X.yaw=F.clamp(R)),Number.isFinite(ne)&&(t.camDist=Math.max(.1,Math.min(3,ne))),X.ready&&!gt&&Qe(0)),Ge},playIntro(){if(!X.ready||X.disposed)throw new Error("Wait for the city to load.");return fr(),Qe(0),Ge.start(),Ge},seekIntro(R=0){return!X.ready||X.disposed||(Tt.state.active||fr(),Tt.seek(R),Qe(0)),Ge},exitIntro(){return X.disposed||(jn(),X.ready&&Qe(0)),Ge},validateIntro(){try{let R=Wu({params:t,board:t.billboards.find(ne=>t.intro.billboardId?ne.id===t.intro.billboardId:ne.on&&ne.mount==="rooftop"),aspect:b.aspect,root:xt,end:dr(),trainPose:ne=>Bt.trainPose(ne)});return{ok:!0,adjusted:R.adjusted,duration:R.total}}catch(R){return{ok:!1,message:R.message}}},createOpeningBillboard(){if(!X.ready)throw new Error("Wait for the city to load.");let R=gn.candidates("rooftop").sort((ne,oe)=>oe.center[1]-ne.center[1]);for(let ne of R)try{return gn.fit(ea("Opening rooftop",{mount:"rooftop",surface:ne,position:ne.center,width:52,height:30,headline:"THE CITY IS YOURS",roofLift:5,motion:"sweep"}),t.billboards)}catch{}throw new Error("No free rooftop fits an opening screen. Place one in Sign Studio.")},getPlateFootprint(){return structuredClone(tt.footprint)},start(){return gt||i.still||X.disposed||Nt||(gt=!0,addEventListener("visibilitychange",bn),resolutionMonitor.reset(),ft(),vt.start(),o.setAnimationLoop(ze),i.pointer!==!1&&(addEventListener("pointermove",Dn,{passive:!0}),addEventListener("scroll",ft,{passive:!0}))),Ge},stop(){return gt=!1,removeEventListener("visibilitychange",bn),o.setAnimationLoop(null),removeEventListener("pointermove",Dn),removeEventListener("scroll",ft),Ge},resize(R,ne){if(X.disposed)return Ge;R=n(R,r);ne=n(ne,s);if(r===R&&s===ne&&lastResizeRatio===o.getPixelRatio())return Ge;lastResizeRatio=o.getPixelRatio();if(r=R,s=ne,R=r,ne=s,o.setSize(R,ne,!!i.styleSize),h.uniforms.uRes.value.set(R*o.getPixelRatio(),ne*o.getPixelRatio()),T.setSize(R,ne),Ie.uniforms.resolution.value.set(1/(R*o.getPixelRatio()),1/(ne*o.getPixelRatio())),Ce.resize(R*o.getPixelRatio(),ne*o.getPixelRatio()),b.aspect=R/ne,b.updateProjectionMatrix(),Tt.state.active)try{Tt.rebuild()}catch(oe){Tt.fail(oe)}return $.uniforms.uRes.value.set(R,ne),X.ready&&Qe(0),Ge},pulse(){return X.disposed||(In=0),Ge},setPointer(R,ne){if(X.disposed||!Number.isFinite(R)||!Number.isFinite(ne))return Ge;let oe=X.pointer;return oe.tx=He.clamp(R,-1,1),oe.ty=He.clamp(ne,-1,1),gt||(oe.x=oe.tx,oe.y=oe.ty,X.ready&&Qe(0)),Ge},setScroll(R){return X.scroll=R,Ge},setSpeed(R){return X.speedMult=R,Ge},setAngle(R){return X.yaw=R,Ge},setRasterMode(mode){ge.sync({...ge.settings,mode});return Ge},setRasterSettings(settings,time){ge.sync({...ge.settings,...settings});if(Number.isFinite(time))ge.elapsed=Math.max(0,time);ge.updateTransition(0,true,0,0);return Ge},getRasterState(){return{settings:{...ge.settings},time:ge.elapsed||0,amount:ge.uniforms.amount.value}},restartRaster(){ge.elapsed=0;return Ge},getBillboardArtwork(id){return re.records.get(id)?.canvases[0]||null},getBillboardMediaStatus(id){let rec=re.records.get(id);return rec?.mediaStatus||"ready"},pickPlacedBillboard(x,y){if(!X.ready)return null;u.updateMatrixWorld(!0);let ray=new yi;ray.setFromCamera(new W(x,y),b);let items=[...re.records.values()].filter(rec=>rec.settings.on&&t.billboardsEnabled);let hit=ray.intersectObjects(items.map(rec=>rec.screen),!1)[0];if(!hit)return null;let cityHit=ray.intersectObject(xt,!0).find(h=>h.object.visible);if(cityHit&&cityHit.distance+.5<hit.distance)return null;return items.find(rec=>rec.screen===hit.object)?.settings.id||null},setBillboardGuide(R=null){return X.disposed||(re.guide(R),X.ready&&!gt&&Qe(0)),Ge},setDarkGuide(R=-1){return X.disposed||(Ce.setGuide(R),X.ready&&!gt&&Qe(0)),Ge},pick(R,ne){if(!X.ready||X.disposed||!Number.isFinite(R)||!Number.isFinite(ne))return null;u.updateMatrixWorld(!0);let oe=new yi;oe.setFromCamera(new W(R,ne),b);let le=oe.intersectObject(xt,!0).find(Te=>Te.object.visible&&C(Te.object.userData.cat));if(!le)return null;let Le=(le.face?.normal.clone()||new A(0,0,1)).applyNormalMatrix(new et().getNormalMatrix(le.object.matrixWorld));Le.dot(b.getWorldPosition(new A).sub(le.point))<0&&Le.negate(),le.object.geometry.boundingBox||le.object.geometry.computeBoundingBox();let Ue=le.object.geometry.boundingBox.clone().applyMatrix4(le.object.matrixWorld);return{position:le.point.toArray(),normal:Le.toArray(),category:le.object.userData.cat,bounds:{min:Ue.min.toArray(),max:Ue.max.toArray()}}},fitFishOrbit(R=t.fish){if(!X.ready||X.disposed)throw new Error("Wait for the city to load.");return Mp(xt,R)},fitBillboard(R,ne=t.billboards.filter(oe=>oe.id!==R.id)){if(!X.ready||X.disposed)throw new Error("Wait for the city to load.");return gn.fit(R,ne)},suggestBillboard(R,ne=t.billboards){return X.ready&&!X.disposed?gn.suggest(R,ne):null},suggestBillboards(R=1,ne=0){if(!X.ready||X.disposed)return[];let oe=[...t.billboards],le=[];for(let Le=0;Le<Math.min(12,R+ne);Le++){let Ue=gn.suggest(ea(),oe);if(!Ue)break;oe.push(Ue),Le>=ne&&le.push(Ue)}return le},arrangeBillboards(R=t.billboards){return gn.layout(R,{repair:!0})},dockBillboard(R,ne,oe=t.billboards){return gn.dock(oe,R,ne)},pickBillboard(R,ne,oe="facade"){if(!X.ready||X.disposed)return null;u.updateMatrixWorld(!0);let le=new yi;le.setFromCamera(new W(R,ne),b);let Le=le.intersectObject(xt,!0).find(Te=>Te.object.visible&&Te.object.userData.cat==="buildings");if(!Le)return null;Le.rayDirection=le.ray.direction.clone().negate();let Ue=gn.surfaceAt(Le,oe);return Ue?{surface:Ue,position:oe==="rooftop"?Ue.center:Le.point.toArray()}:null},set(R){if(X.disposed)return Ge;if(!R||typeof R!="object"||Array.isArray(R))throw new TypeError("Settings must be an object");R=rh(th(Ju(Zu(zu(Yu(ah(lh(Bu(fh(R,t)),t),t),t),t),t),t),t),t),sh(R),nh(R),Qu(R),$u(R),ph(R),ku(R),ch(R),oh(R),Ku(R),Hu(R);for(let le of["show","streaks","overlay"])if(le in R){if(!R[le]||typeof R[le]!="object"||Array.isArray(R[le]))throw new TypeError(le+" must be an object");R[le]=Object.assign({},t[le],R[le])}if("colorGrade"in R){validateColorGrade(R.colorGrade);R.colorGrade={...t.colorGrade,...R.colorGrade};}if("lights"in R&&!Array.isArray(R.lights))throw new TypeError("lights must be an array");if("pixelRatio"in R&&(!Number.isFinite(R.pixelRatio)||R.pixelRatio<=0))throw new TypeError("pixelRatio must be positive");for(let[le,Le]of[["knots",4],["colors",5]])if(le in R&&(!Array.isArray(R[le])||R[le].length!==Le))throw new TypeError(le+" needs "+Le+" values");if(R.billboards&&X.ready&&(R.billboards=gn.layout(R.billboards).billboards),Object.assign(t,R),t.show.ads!==!1&&!Z&&(ee(),ie.ads.map=Z,ie.ads.emissiveMap=V,ie.ads.needsUpdate=!0),Ce.sync(),tt.sync(),re.sync(),Bt.sync(),Zi.sync(),R.intro&&!t.intro.on)jn();else if(Tt.state.active&&["intro","billboards","billboardsEnabled","train","camDist","angle0","lookLift","frameX"].some(le=>le in R))try{Tt.rebuild()}catch(le){Tt.fail(le),Xn.clear(),Bt.setSequenceDistance(null),i.onAmbienceNotice?.(le.message)}ve.update(0),Je.update(0),he.update(0),Re.update(0),qe.update(0),ce.uCinematic.value=t.cinematic,ce.uAtmosphere.value=t.atmosphere,ie.ground.roughness=He.lerp(.85,.26,Ae()),ie.ground.metalness=.45*Ae(),vn&&(vn.visible=!!t.cinematic&&t.beacons),R.lights&&(t.lights=R.lights.map(le=>Object.assign({},le)),Se()),Oe.color.set(t.ambientSky),Oe.groundColor.set(t.ambientGround),Oe.intensity=t.ambient,R.show&&(t.show=Object.assign({},hr.show,R.show),B()),R.streaks&&(t.streaks=Object.assign({},hr.streaks,R.streaks),J.S=t.streaks),J.enabled=!!t.streaks.on,(R.buildingStyle!==void 0||R.wireColor!==void 0)&&(de.color.set(t.wireColor),Be.color.set(t.wireColor),Be.emissive.set(t.wireColor),xt&&xt.traverse(le=>{le.isMesh&&le.userData.cat==="buildings"&&(le.material=fe())})),Pe.color.set(t.facadeColor);let ne=h.uniforms;ne.uTop.value.set(t.bgTop),ne.uBottom.value.set(t.bgBottom),ne.uHorizon.value.set(t.horizonColor),ne.uSolid.value.set(t.bg),ne.uMode.value={solid:0,gradient:1,radial:2}[t.bgMode]||0,ne.uGlow.value=t.horizonGlow,ne.uHeight.value=t.horizonHeight,ne.uWidth.value=t.horizonWidth,o.toneMapping=c(),ie.ads.emissiveIntensity=t.adGlow,ie.ads.emissive.set(t.adColor),ie.glow.color.set(t.lightColor).multiplyScalar(t.lightGlow),K.sync(),o.toneMappingExposure=t.exposure,u.environmentIntensity=t.envIntensity,Q.blendIntensity=t.ao,Q.enabled=t.ao>0,Q.updateGtaoMaterial({radius:t.aoRadius}),(R.shadows!==void 0||R.shadowSize!==void 0||R.shadowBias!==void 0)&&Se(),Ee.color.set(t.facadeColor),ie.roof.color.set(t.roofColor),ie.ground.color.set(t.groundColor),ce.uTile.value=t.tile,ce.uWindows.value=t.windows,ce.uWinCut.value=t.winCut,ce.uHeightFade.value=t.heightFade,ce.uFloorLines.value=t.floorLines,ce.uWinColor.value.set(t.windowColor),H.strength=t.bloom,H.radius=t.bloomRadius,H.threshold=t.bloomThreshold,H.enabled=t.bloom>0;let oe=$.uniforms;if(oe.uGrade.value=t.grade,oe.uSaturation.value=t.colorGrade.saturation,oe.uContrast.value=t.colorGrade.contrast,oe.uWarmth.value=t.colorGrade.temperature,oe.uTint.value=t.colorGrade.tint,oe.uGlitch.value=t.glitch,xe.update(0),oe.uVig.value=t.vignette,oe.uBg.value.set(t.bg),u.background.set(t.bg),oe.uK.value.set(...t.knots),[oe.uC0,oe.uC1,oe.uC2,oe.uC3,oe.uC4].forEach((le,Le)=>le.value.set(t.colors[Le])),R.pixelRatio!==void 0){let le=i.still?1:Math.min(globalThis.devicePixelRatio||1,Math.max(.25,t.pixelRatio))*l;o.setPixelRatio(le),T.setPixelRatio(le),Ge.resize(r,s)}return Ge},async renderStill(R=X.yaw){if(await Pt,X.disposed)throw new Error("City is disposed");return X.yaw=R,X.pointer.x=X.pointer.tx=0,X.pointer.y=X.pointer.ty=0,Qe(0),a},dispose(){me.abort(),!X.disposed&&(Ge.stop(),X.disposed=!0,X.ready=!1,_=!0,pe=null,Tt.exit(),te?.dispose(),Xn.dispose(),Zi.dispose(),Bt.dispose(),re.dispose(),tt.dispose(),Ce.dispose(),ut||(ut=!0,nt(new DOMException("City disposed before ready","AbortError"))),G(xt),xt=null,G(vn,!0),vn=null,pr.dispose(),lightRig.dispose(),[Ee,de,Pe,Be,h,...Object.values(ie)].forEach(R=>R.dispose()),[Y,Z,V,z].forEach(R=>R?.dispose()),f.geometry.dispose(),se.dispose(),envTable.dispose(),De(),u.clear(),o.dispose())}};return!i.still&&i.autoStart!==!1&&Ge.start(),Ge}
function installBrandBillboardPass(pass,scene,camera,boards,getParams){
  const target=new At(1,1,{type:Wt,depthBuffer:true,stencilBuffer:false});
  const mask=new We({vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"void main(){gl_FragColor=vec4(0.);}",transparent:false,depthWrite:true,depthTest:true,side:bt,toneMapped:false});
  const uniforms=pass.uniforms;
  uniforms.uBrandBillboards={value:target.texture};uniforms.uBrandOn={value:0};
  pass.material.fragmentShader=pass.material.fragmentShader
    .replaceAll('texture2D(tDiffuse,','sampleCity(')
    .replace('void main(){',`uniform sampler2D uBrandBillboards; uniform float uBrandOn;
vec4 sampleCity(vec2 uv){
 vec4 base=texture2D(tDiffuse,uv);vec4 branded=texture2D(uBrandBillboards,uv);
 vec3 brandColor=pow(max(branded.rgb,vec3(0.)),vec3(1./2.2));
 return mix(base,vec4(clamp(brandColor,0.,1.),1.),branded.a*uBrandOn);
}
void main(){`);
  pass.material.needsUpdate=true;
  const render=pass.render.bind(pass),resize=pass.setSize.bind(pass),dispose=pass.dispose.bind(pass);
  pass.setSize=(w,h)=>{resize(w,h);target.setSize(w,h);};
  pass.render=(renderer,write,read,delta,maskActive)=>{
    const visible=[...boards.records.values()].filter(r=>getParams().billboardsEnabled&&r.settings.on&&r.settings.content==='token'&&r.settings.tokenPalette==='brand');
    uniforms.uBrandOn.value=visible.length?1:0;
    if(visible.length){
      const screens=new Set(visible.map(r=>r.screen)),saved=[],hidden=[];
      const bg=scene.background,rt=renderer.getRenderTarget(),clear=renderer.getClearColor(new ae),alpha=renderer.getClearAlpha(),auto=renderer.autoClear,shadowAuto=renderer.shadowMap.autoUpdate;
      try{
        scene.background=null;
        scene.traverse(object=>{
          if(object.isMesh&&!screens.has(object)){saved.push([object,object.material]);object.material=mask;}
          else if((object.isLine||object.isPoints||object.isSprite)&&object.visible){hidden.push(object);object.visible=false;}
        });
        renderer.autoClear=true;renderer.shadowMap.autoUpdate=false;renderer.setClearColor(0,0);renderer.setRenderTarget(target);renderer.clear();renderer.render(scene,camera);
      }finally{
        for(const [object,material] of saved)object.material=material;
        for(const object of hidden)object.visible=true;
        scene.background=bg;renderer.autoClear=auto;renderer.shadowMap.autoUpdate=shadowAuto;renderer.setClearColor(clear,alpha);renderer.setRenderTarget(rt);
      }
    }
    render(renderer,write,read,delta,maskActive);
  };
  pass.dispose=()=>{target.dispose();mask.dispose();dispose();};
}

function billboardCanvasTexture(canvas){
 const texture=new Yr(canvas);texture.colorSpace=wt;texture.wrapS=texture.wrapT=Gt;texture.anisotropy=4;return texture;
}
// Video signs are drawn straight from the video element: Safari takes ~12 ms to upload a canvas and
// ~1 ms for a video. three.js gives video textures no texture storage, which keeps that upload on the
// GPU. The billboard update sets the frame rate, so update() does nothing.
function billboardVideoTexture(video){
 const texture=new Zt(video);texture.isVideoTexture=!0;texture.update=()=>{};texture.colorSpace=wt;texture.anisotropy=4;return texture;
}
// The canvas painter's layout of a video, as a UV transform for the billboard shader:
// [scale x, scale y, offset x, offset y, mode]. Mode 2 tiles it around a wrap sign, 1 fits it to the screen.
function billboardVideoLayout(sign,video,width,height){
 const w=video.videoWidth,h=video.videoHeight;
 if(sign.mount==="wrap")return[wrapMediaLayout(sign,w/h).repeats,1,sign.wrapOffset||0,0,2];
 const pad=sign.kind==="hologram"?Math.min(width,height)*sign.logoPadding:0;
 const scale=(sign.fit==="cover"?Math.max:Math.min)((width-pad*2)/w,(height-pad*2)/h),x=width/(w*scale),y=height/(h*scale);
 return[x,y,.5-x/2,.5-y/2,1];
}
// A video sign with nothing painted over it (no copy, no keyed background) is drawn from the video.
function directVideo(record){
 const sign=record.settings;
 return sign.content==="video"&&!sign.showCopy&&!sign.removeImageBackground&&record.image?.videoWidth?record.image:null;
}
function syncVideoTexture(record,video){
 const u=record.uniforms;
 if(!video){record.videoTexture?.dispose();record.videoTexture=u.uAdVideo.value=null;u.uAdVideoMode.value=0;return;}
 if(record.videoTexture?.image!==video){record.videoTexture?.dispose();record.videoTexture=u.uAdVideo.value=billboardVideoTexture(video);}
 const [x,y,offsetX,offsetY,mode]=billboardVideoLayout(record.settings,video,record.canvases[0].width,record.canvases[0].height);
 u.uAdVideoMap.value.set(x,y,offsetX,offsetY);u.uAdVideoMode.value=mode;
 record.videoTexture.wrapS=mode>1?Gt:ui;record.videoTexture.needsUpdate=!0;
}
function wrapScreenGeometry(sign){
 const {width:w,depth:d}=wrapDimensions(sign),h=sign.height;
 const corners=[[-w/2,-d/2],[-w/2,d/2],[w/2,d/2],[w/2,-d/2],[-w/2,-d/2]];
 const perimeter=2*(w+d),positions=[],uvs=[];let distance=0;
 for(let side=0;side<4;side++){
  const a=corners[side],b=corners[side+1],length=Math.hypot(b[0]-a[0],b[1]-a[1]);
  const u0=distance/perimeter,u1=(distance+length)/perimeter;
  for(const [x,y,z,u,v] of [[a[0],-h/2,a[1],u0,0],[b[0],-h/2,b[1],u1,0],[b[0],h/2,b[1],u1,1],[a[0],-h/2,a[1],u0,0],[b[0],h/2,b[1],u1,1],[a[0],h/2,a[1],u0,1]]){positions.push(x,y,z);uvs.push(u,v);}
  distance+=length;
 }
 const geometry=new mt();geometry.setAttribute("position",new st(positions,3));geometry.setAttribute("uv",new st(uvs,2));geometry.computeVertexNormals();return geometry;
}
function wrapBounds(sign){
 const q=new $t().setFromEuler(new tn(...sign.rotation.map(He.degToRad),"YXZ"));
 return {axes:[new A(1,0,0),new A(0,1,0),new A(0,0,1)].map(a=>a.applyQuaternion(q)),half:[(sign.width+2*sign.offset+2*Rn(sign))/2,(sign.height+2*Rn(sign))/2,(sign.wrapDepth+2*sign.offset+2*Rn(sign))/2],center:Ft(sign.position)};
}
function syncBladeBrackets(record,sign){
 record.supports.children.forEach((mesh,index)=>{mesh.visible=index<2;if(index<2){mesh.position.set(sign.width/2+(sign.offset+Rn(sign))/2,(index?-.32:.32)*sign.height,0);mesh.scale.set(sign.offset+Rn(sign),.5,.6);}});
}
export {ht as Group,St as Object3D,xi as PointLight,es as SpotLight,ts as DirectionalLight,Ht as PerspectiveCamera,iS as cityColorFragmentShader,Zx as WebGLTextures,Yp as createBillboardRenderer,uh as paintBillboardArtwork,hh as fitSignBounds,Jp as signsOverlap,wrapScreenGeometry,Qp as createBillboardLayout,ma as GLTFLoader,qh as MeshoptDecoder,dp as classifyCityMesh,A as Vector3};
var Nw={create:cS,isSupported:lS,lightDirection:mm,DEFAULTS:hr,createSignPreview:jh};export{ea as createSign,ku as validateBillboards,hr as DEFAULTS,cS as create,jh as createSignPreview,Nw as default,lS as isSupported,mm as lightDirection};
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

// Shared route mathematics for the landing intro and camera configurator.
export {rp as validateCameraRoute,Jy as createCameraRoutePlan,qn as validateCameraPose};

export {Ho as IntroRasterPass};

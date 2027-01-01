/* Three.js r188, MIT License, Copyright 2010-2026 three.js authors */
(()=>{var Ux=Object.defineProperty;var Fx=(i,e)=>{for(var t in e)Ux(i,t,{get:e[t],enumerable:!0})};var Ji={};Fx(Ji,{ACESFilmicToneMapping:()=>hr,AddEquation:()=>Ei,AddOperation:()=>Qd,AdditiveAnimationBlendMode:()=>ff,AdditiveBlending:()=>ei,AgXToneMapping:()=>po,AlphaFormat:()=>hf,AlwaysCompare:()=>mf,AlwaysDepth:()=>Qo,AlwaysStencilFunc:()=>lp,AmbientLight:()=>Gl,AnimationAction:()=>$l,AnimationClip:()=>or,AnimationLoader:()=>du,AnimationMixer:()=>Au,AnimationObjectGroup:()=>Tu,AnimationUtils:()=>fu,ArcCurve:()=>gl,ArrayCamera:()=>Yl,ArrowHelper:()=>Zu,AttachedBindMode:()=>Yh,Audio:()=>Zl,AudioAnalyser:()=>wu,AudioContext:()=>oo,AudioListener:()=>Su,AudioLoader:()=>yu,AxesHelper:()=>Ju,BackSide:()=>fn,BasicDepthPacking:()=>ap,BasicShadowMap:()=>u0,BatchedMesh:()=>ul,BezierInterpolant:()=>Bl,Bone:()=>Ga,BooleanKeyframeTrack:()=>as,Box2:()=>Kl,Box3:()=>wn,Box3Helper:()=>qu,BoxGeometry:()=>yn,BoxHelper:()=>Xu,BufferAttribute:()=>Lt,BufferGeometry:()=>yt,BufferGeometryLoader:()=>ql,ByteType:()=>af,Cache:()=>Bi,Camera:()=>Wi,CameraHelper:()=>Wu,CanvasTexture:()=>is,CapsuleGeometry:()=>Cs,CatmullRomCurve3:()=>xl,CineonToneMapping:()=>uo,CircleGeometry:()=>Gr,ClampToEdgeWrapping:()=>$n,Clock:()=>Lu,Color:()=>Re,ColorKeyframeTrack:()=>no,ColorManagement:()=>Rt,Compatibility:()=>K0,CompressedArrayTexture:()=>lu,CompressedCubeTexture:()=>cu,CompressedTexture:()=>kr,CompressedTextureLoader:()=>pu,ConeGeometry:()=>rr,ConstantAlphaFactor:()=>Jd,ConstantColorFactor:()=>Yd,Controls:()=>Ku,CubeCamera:()=>Jr,CubeDepthTexture:()=>Wa,CubeReflectionMapping:()=>Ci,CubeRefractionMapping:()=>hs,CubeTexture:()=>sr,CubeTextureLoader:()=>mu,CubicBezierCurve:()=>qa,CubicBezierCurve3:()=>_l,CubicInterpolant:()=>Fl,CullFaceBack:()=>ef,CullFaceFront:()=>Dd,CullFaceFrontBack:()=>h0,CullFaceNone:()=>Ld,Curve:()=>ci,CurvePath:()=>yl,CustomBlending:()=>jr,CustomToneMapping:()=>fo,CylinderGeometry:()=>Ti,Cylindrical:()=>Nu,Data3DTexture:()=>Ur,DataArrayTexture:()=>Nr,DataTexture:()=>Kn,DataTextureLoader:()=>gu,DataUtils:()=>Qu,DecrementStencilOp:()=>E0,DecrementWrapStencilOp:()=>R0,DefaultLoadingManager:()=>Mp,DepthFormat:()=>zi,DepthStencilFormat:()=>Yi,DepthTexture:()=>ss,DetachedBindMode:()=>jd,DirectionalLight:()=>Xi,DirectionalLightHelper:()=>Hu,DiscreteInterpolant:()=>Ol,DodecahedronGeometry:()=>pl,DoubleSide:()=>In,DstAlphaFactor:()=>Vd,DstColorFactor:()=>Wd,DynamicCopyUsage:()=>H0,DynamicDrawUsage:()=>Ri,DynamicReadUsage:()=>k0,EdgesGeometry:()=>ml,EllipseCurve:()=>Vr,EqualCompare:()=>up,EqualDepth:()=>el,EqualStencilFunc:()=>D0,EquirectangularReflectionMapping:()=>ta,EquirectangularRefractionMapping:()=>na,Euler:()=>un,EventDispatcher:()=>oi,ExternalTexture:()=>Xa,ExtrudeGeometry:()=>hi,FileLoader:()=>Ai,Float16BufferAttribute:()=>iu,Float32BufferAttribute:()=>Ke,FloatType:()=>Tn,Fog:()=>Br,FogExp2:()=>al,FramebufferTexture:()=>ou,FrontSide:()=>Us,Frustum:()=>ns,FrustumArray:()=>Va,GLBufferAttribute:()=>Pu,GLSL1:()=>q0,GLSL3:()=>gf,GreaterCompare:()=>fp,GreaterDepth:()=>nl,GreaterEqualCompare:()=>pf,GreaterEqualDepth:()=>tl,GreaterEqualStencilFunc:()=>O0,GreaterStencilFunc:()=>U0,GridHelper:()=>Gu,Group:()=>Jt,HTMLTexture:()=>hu,HalfFloatType:()=>tn,HemisphereLight:()=>Yr,HemisphereLightHelper:()=>ku,IcosahedronGeometry:()=>Vi,ImageBitmapLoader:()=>vu,ImageLoader:()=>lr,ImageUtils:()=>rl,IncrementStencilOp:()=>A0,IncrementWrapStencilOp:()=>C0,InstancedBufferAttribute:()=>vn,InstancedBufferGeometry:()=>Ns,InstancedInterleavedBuffer:()=>Xl,InstancedMesh:()=>ki,Int16BufferAttribute:()=>tu,Int32BufferAttribute:()=>nu,Int8BufferAttribute:()=>Qh,IntType:()=>ec,InterleavedBuffer:()=>ir,InterleavedBufferAttribute:()=>As,Interpolant:()=>Is,InterpolateBezier:()=>Zh,InterpolateDiscrete:()=>Da,InterpolateLinear:()=>sl,InterpolateSmooth:()=>qo,InterpolationSamplingMode:()=>$0,InterpolationSamplingType:()=>J0,InvertStencilOp:()=>P0,KeepStencilOp:()=>Yo,KeyframeTrack:()=>jn,LOD:()=>ll,LatheGeometry:()=>Ps,Layers:()=>Fr,LessCompare:()=>hp,LessDepth:()=>jo,LessEqualCompare:()=>df,LessEqualDepth:()=>Lr,LessEqualStencilFunc:()=>N0,LessStencilFunc:()=>L0,Light:()=>Hi,LightProbe:()=>Hl,LightShadow:()=>Zr,Line:()=>Gi,Line3:()=>Fu,LineBasicMaterial:()=>Pn,LineCurve:()=>Ya,LineCurve3:()=>vl,LineDashedMaterial:()=>Ul,LineLoop:()=>fl,LineSegments:()=>gi,LinearFilter:()=>$t,LinearInterpolant:()=>to,LinearMipMapLinearFilter:()=>g0,LinearMipMapNearestFilter:()=>m0,LinearMipmapLinearFilter:()=>us,LinearMipmapNearestFilter:()=>rf,LinearSRGBColorSpace:()=>Ua,LinearToneMapping:()=>co,LinearTransfer:()=>Fa,Loader:()=>Bn,LoaderUtils:()=>ao,LoadingManager:()=>so,LoopOnce:()=>ep,LoopPingPong:()=>np,LoopRepeat:()=>tp,MOUSE:()=>l0,Material:()=>_n,MaterialBlending:()=>f0,MaterialLoader:()=>Wl,MathUtils:()=>_p,Matrix2:()=>Uu,Matrix3:()=>wt,Matrix4:()=>gt,MaxEquation:()=>Bd,Mesh:()=>_t,MeshBasicMaterial:()=>At,MeshDepthMaterial:()=>ja,MeshDistanceMaterial:()=>eo,MeshLambertMaterial:()=>Dl,MeshMatcapMaterial:()=>Nl,MeshNormalMaterial:()=>Ll,MeshPhongMaterial:()=>Pl,MeshPhysicalMaterial:()=>en,MeshStandardMaterial:()=>Ot,MeshToonMaterial:()=>Il,MinEquation:()=>Od,MirroredRepeatWrapping:()=>La,MixOperation:()=>Kd,MultiplyBlending:()=>nf,MultiplyOperation:()=>lo,NearestFilter:()=>Yt,NearestMipMapLinearFilter:()=>p0,NearestMipMapNearestFilter:()=>d0,NearestMipmapLinearFilter:()=>jl,NearestMipmapNearestFilter:()=>mo,NeutralToneMapping:()=>ur,NeverCompare:()=>cp,NeverDepth:()=>Ko,NeverStencilFunc:()=>I0,NoBlending:()=>cs,NoColorSpace:()=>ds,NoNormalPacking:()=>M0,NoToneMapping:()=>qi,NormalAnimationBlendMode:()=>Fc,NormalBlending:()=>Qr,NormalGAPacking:()=>b0,NormalRGPacking:()=>S0,NotEqualCompare:()=>dp,NotEqualDepth:()=>il,NotEqualStencilFunc:()=>F0,NumberKeyframeTrack:()=>Xr,Object3D:()=>Ht,ObjectLoader:()=>_u,ObjectSpaceNormalMap:()=>op,OctahedronGeometry:()=>Qa,OneFactor:()=>ea,OneMinusConstantAlphaFactor:()=>$d,OneMinusConstantColorFactor:()=>Zd,OneMinusDstAlphaFactor:()=>Hd,OneMinusDstColorFactor:()=>Xd,OneMinusSrcAlphaFactor:()=>cr,OneMinusSrcColorFactor:()=>Gd,OrthographicCamera:()=>Ds,PCFShadowMap:()=>ls,PCFSoftShadowMap:()=>Nd,PMREMGenerator:()=>Os,Path:()=>rs,PerspectiveCamera:()=>rn,Plane:()=>Un,PlaneGeometry:()=>Ft,PlaneHelper:()=>Yu,PointLight:()=>Ls,PointLightHelper:()=>zu,Points:()=>zr,PointsMaterial:()=>Ha,PolarGridHelper:()=>Vu,PolyhedronGeometry:()=>Rs,PositionalAudio:()=>bu,PropertyBinding:()=>Vt,PropertyMixer:()=>Jl,QuadraticBezierCurve:()=>Za,QuadraticBezierCurve3:()=>Ja,Quaternion:()=>Wt,QuaternionKeyframeTrack:()=>qr,QuaternionLinearInterpolant:()=>zl,R11_EAC_Format:()=>dc,RED_GREEN_RGTC2_Format:()=>So,RED_RGTC1_Format:()=>Dc,REVISION:()=>Id,RG11_EAC_Format:()=>Mo,RGBADepthPacking:()=>_0,RGBAFormat:()=>Qn,RGBAIntegerFormat:()=>rc,RGBA_ASTC_10x10_Format:()=>Ec,RGBA_ASTC_10x5_Format:()=>wc,RGBA_ASTC_10x6_Format:()=>Tc,RGBA_ASTC_10x8_Format:()=>Ac,RGBA_ASTC_12x10_Format:()=>Cc,RGBA_ASTC_12x12_Format:()=>Rc,RGBA_ASTC_4x4_Format:()=>gc,RGBA_ASTC_5x4_Format:()=>xc,RGBA_ASTC_5x5_Format:()=>_c,RGBA_ASTC_6x5_Format:()=>vc,RGBA_ASTC_6x6_Format:()=>yc,RGBA_ASTC_8x5_Format:()=>Mc,RGBA_ASTC_8x6_Format:()=>Sc,RGBA_ASTC_8x8_Format:()=>bc,RGBA_BPTC_Format:()=>Pc,RGBA_ETC2_EAC_Format:()=>fc,RGBA_PVRTC_2BPPV1_Format:()=>cc,RGBA_PVRTC_4BPPV1_Format:()=>lc,RGBA_S3TC_DXT1_Format:()=>_o,RGBA_S3TC_DXT3_Format:()=>vo,RGBA_S3TC_DXT5_Format:()=>yo,RGBDepthPacking:()=>v0,RGBFormat:()=>uf,RGBIntegerFormat:()=>x0,RGB_BPTC_SIGNED_Format:()=>Ic,RGB_BPTC_UNSIGNED_Format:()=>Lc,RGB_ETC1_Format:()=>hc,RGB_ETC2_Format:()=>uc,RGB_PVRTC_2BPPV1_Format:()=>oc,RGB_PVRTC_4BPPV1_Format:()=>ac,RGB_S3TC_DXT1_Format:()=>xo,RGDepthPacking:()=>y0,RGFormat:()=>Fs,RGIntegerFormat:()=>sc,RawShaderMaterial:()=>ar,Ray:()=>Es,Raycaster:()=>Iu,RectAreaLight:()=>Vl,RedFormat:()=>ic,RedIntegerFormat:()=>go,ReinhardToneMapping:()=>ho,RenderObjectRefreshType:()=>Q0,RenderTarget:()=>za,RenderTarget3D:()=>Eu,RepeatWrapping:()=>wi,ReplaceStencilOp:()=>T0,ReverseSubtractEquation:()=>Fd,RingGeometry:()=>Wr,SIGNED_R11_EAC_Format:()=>pc,SIGNED_RED_GREEN_RGTC2_Format:()=>Uc,SIGNED_RED_RGTC1_Format:()=>Nc,SIGNED_RG11_EAC_Format:()=>mc,SRGBColorSpace:()=>bn,SRGBTransfer:()=>zt,Scene:()=>li,ShaderChunk:()=>Et,ShaderLib:()=>Zi,ShaderMaterial:()=>Dt,ShadowMaterial:()=>Rl,Shape:()=>On,ShapeGeometry:()=>wl,ShapePath:()=>$u,ShapeUtils:()=>bi,ShortType:()=>of,Skeleton:()=>hl,SkeletonHelper:()=>Bu,SkinnedMesh:()=>cl,Source:()=>Jh,Sphere:()=>xn,SphereGeometry:()=>nn,Spherical:()=>Du,SphericalHarmonics3:()=>ro,SplineCurve:()=>$a,SpotLight:()=>kl,SpotLightHelper:()=>Ou,Sprite:()=>ol,SpriteMaterial:()=>ka,SrcAlphaFactor:()=>sf,SrcAlphaSaturateFactor:()=>qd,SrcColorFactor:()=>kd,StaticCopyUsage:()=>V0,StaticDrawUsage:()=>Oc,StaticReadUsage:()=>z0,StereoCamera:()=>Mu,StreamCopyUsage:()=>W0,StreamDrawUsage:()=>B0,StreamReadUsage:()=>G0,StringKeyframeTrack:()=>os,SubtractEquation:()=>Ud,SubtractiveBlending:()=>tf,TOUCH:()=>c0,TangentSpaceNormalMap:()=>fs,TetrahedronGeometry:()=>Tl,Texture:()=>hn,TextureLoader:()=>xu,TextureSource:()=>mi,TextureUtils:()=>ju,Timer:()=>$r,TimestampQuery:()=>Z0,TorusGeometry:()=>xi,TorusKnotGeometry:()=>Al,Triangle:()=>er,TriangleFanDrawMode:()=>rp,TriangleStripDrawMode:()=>sp,TrianglesDrawMode:()=>ip,TubeGeometry:()=>El,UVMapping:()=>Ql,Uint16BufferAttribute:()=>tr,Uint32BufferAttribute:()=>nr,Uint8BufferAttribute:()=>jh,Uint8ClampedBufferAttribute:()=>eu,Uniform:()=>Cu,UniformsGroup:()=>Ru,UniformsLib:()=>nt,UniformsUtils:()=>ps,UnsignedByteType:()=>ti,UnsignedInt101111Type:()=>cf,UnsignedInt248Type:()=>fr,UnsignedInt5999Type:()=>lf,UnsignedIntType:()=>_i,UnsignedShort4444Type:()=>tc,UnsignedShort5551Type:()=>nc,UnsignedShortType:()=>ia,VSMShadowMap:()=>Kr,Vector2:()=>Ae,Vector3:()=>Y,Vector4:()=>Ut,VectorKeyframeTrack:()=>io,VideoFrameTexture:()=>au,VideoTexture:()=>dl,WebGL3DRenderTarget:()=>Kh,WebGLArrayRenderTarget:()=>$h,WebGLCoordinateSystem:()=>ai,WebGLCubeRenderTarget:()=>wo,WebGLRenderTarget:()=>Xt,WebGLRenderer:()=>ra,WebGLUtils:()=>Yg,WebGPUCoordinateSystem:()=>Qs,WebXRController:()=>Or,WireframeGeometry:()=>Cl,WrapAroundEnding:()=>Na,ZeroCurvatureEnding:()=>$s,ZeroFactor:()=>zd,ZeroSlopeEnding:()=>Ks,ZeroStencilOp:()=>w0,createCanvasElement:()=>pp,error:()=>ft,getConsoleFunction:()=>ng,log:()=>Ba,setConsoleFunction:()=>tg,warn:()=>tt,warnOnce:()=>Fn});var Id="188",l0={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},c0={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Ld=0,ef=1,Dd=2,h0=3,u0=0,ls=1,Nd=2,Kr=3,Us=0,fn=1,In=2,cs=0,Qr=1,ei=2,tf=3,nf=4,jr=5,f0=6,Ei=100,Ud=101,Fd=102,Od=103,Bd=104,zd=200,ea=201,kd=202,Gd=203,sf=204,cr=205,Vd=206,Hd=207,Wd=208,Xd=209,qd=210,Yd=211,Zd=212,Jd=213,$d=214,Ko=0,Qo=1,jo=2,Lr=3,el=4,tl=5,nl=6,il=7,lo=0,Kd=1,Qd=2,qi=0,co=1,ho=2,uo=3,hr=4,fo=5,po=6,ur=7,Yh="attached",jd="detached",Ql=300,Ci=301,hs=302,ta=303,na=304,wi=1e3,$n=1001,La=1002,Yt=1003,mo=1004,d0=1004,jl=1005,p0=1005,$t=1006,rf=1007,m0=1007,us=1008,g0=1008,ti=1009,af=1010,of=1011,ia=1012,ec=1013,_i=1014,Tn=1015,tn=1016,tc=1017,nc=1018,fr=1020,lf=35902,cf=35899,hf=1021,uf=1022,Qn=1023,zi=1026,Yi=1027,ic=1028,go=1029,Fs=1030,sc=1031,x0=1032,rc=1033,xo=33776,_o=33777,vo=33778,yo=33779,ac=35840,oc=35841,lc=35842,cc=35843,hc=36196,uc=37492,fc=37496,dc=37488,pc=37489,Mo=37490,mc=37491,gc=37808,xc=37809,_c=37810,vc=37811,yc=37812,Mc=37813,Sc=37814,bc=37815,wc=37816,Tc=37817,Ac=37818,Ec=37819,Cc=37820,Rc=37821,Pc=36492,Ic=36494,Lc=36495,Dc=36283,Nc=36284,So=36285,Uc=36286,ep=2200,tp=2201,np=2202,Da=2300,sl=2301,qo=2302,Zh=2303,$s=2400,Ks=2401,Na=2402,Fc=2500,ff=2501,ip=0,sp=1,rp=2,ap=3200,_0=3201,v0=3202,y0=3203,fs=0,op=1,ds="",bn="srgb",Ua="srgb-linear",Fa="linear",zt="srgb",M0="",S0="rg",b0="ga",w0=0,Yo=7680,T0=7681,A0=7682,E0=7683,C0=34055,R0=34056,P0=5386,I0=512,L0=513,D0=514,N0=515,U0=516,F0=517,O0=518,lp=519,cp=512,hp=513,up=514,df=515,fp=516,dp=517,pf=518,mf=519,Oc=35044,Ri=35048,B0=35040,z0=35045,k0=35049,G0=35041,V0=35046,H0=35050,W0=35042,q0="100",gf="300 es",ai=2e3,Qs=2001,Z0={COMPUTE:"compute",RENDER:"render"},J0={PERSPECTIVE:"perspective",LINEAR:"linear",FLAT:"flat"},$0={NORMAL:"normal",CENTROID:"centroid",SAMPLE:"sample",FIRST:"first",EITHER:"either"},K0={TEXTURE_COMPARE:"depthTextureCompare"},Q0={NONE:0,SHARED:1,FULL:2};function Ox(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Hp(i,e){let t=i.length;for(i.push(e);t>0;){let n=t-1>>1;if(i[n]<=e)break;i[t]=i[n],t=n}i[t]=e}function Wp(i){let e=i[0],t=i.pop(),n=i.length;if(n===0)return e;let s=0,r;for(;(r=2*s+1)<n&&(r+1<n&&i[r+1]<i[r]&&r++,!(i[r]>=t));)i[s]=i[r],s=r;return i[s]=t,e}var j0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(j0.Float16Array=Float16Array);function Ra(i,e){return new j0[i](e)}function eg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Oa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function pp(){let i=Oa("canvas");return i.style.display="block",i}var Xp={},js=null;function tg(i){js=i}function ng(){return js}function Ba(...i){let e="THREE."+i.shift();js?js("log",e,...i):console.log(e,...i)}function ig(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function tt(...i){i=ig(i);let e="THREE."+i.shift();if(js)js("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ft(...i){i=ig(i);let e="THREE."+i.shift();if(js)js("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Fn(...i){let e=i.join(" ");e in Xp||(Xp[e]=!0,tt(...i))}function sg(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var rg={[Ko]:Ko,[jo]:nl,[el]:el,[Lr]:tl,[Qo]:Qo,[nl]:jo,[il]:il,[tl]:Lr},oi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],qp=1234567,Ir=Math.PI/180,Dr=180/Math.PI;function Pi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Vn[i&255]+Vn[i>>8&255]+Vn[i>>16&255]+Vn[i>>24&255]+"-"+Vn[e&255]+Vn[e>>8&255]+"-"+Vn[e>>16&15|64]+Vn[e>>24&255]+"-"+Vn[t&63|128]+Vn[t>>8&255]+"-"+Vn[t>>16&255]+Vn[t>>24&255]+Vn[n&255]+Vn[n>>8&255]+Vn[n>>16&255]+Vn[n>>24&255]).toLowerCase()}function St(i,e,t){return Math.max(e,Math.min(t,i))}function mp(i,e){return(i%e+e)%e}function Bx(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function zx(i,e,t){return i!==e?(t-i)/(e-i):0}function Zo(i,e,t){return(1-t)*i+t*e}function kx(i,e,t,n){return Zo(i,e,1-Math.exp(-t*n))}function Gx(i,e=1){return e-Math.abs(mp(i,e*2)-e)}function Vx(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Hx(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Wx(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Xx(i,e){return i+Math.random()*(e-i)}function qx(i){return i*(.5-Math.random())}function Yx(i){i!==void 0&&(qp=i);let e=qp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Zx(i){return i*Ir}function Jx(i){return i*Dr}function $x(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Kx(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Bc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Qx(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),f=r((e-n)/2),u=a((e-n)/2),p=r((n-e)/2),m=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*f,l*u,o*c);break;case"YZY":i.set(l*u,o*h,l*f,o*c);break;case"ZXZ":i.set(l*f,l*u,o*h,o*c);break;case"XZX":i.set(o*h,l*m,l*p,o*c);break;case"YXY":i.set(l*p,o*h,l*m,o*c);break;case"ZYZ":i.set(l*m,l*p,o*h,o*c);break;default:tt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function xf(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function gp(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=xf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function xp(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=xf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var _p={DEG2RAD:Ir,RAD2DEG:Dr,generateUUID:Pi,clamp:St,euclideanModulo:mp,mapLinear:Bx,inverseLerp:zx,lerp:Zo,damp:kx,pingpong:Gx,smoothstep:Vx,smootherstep:Hx,randInt:Wx,randFloat:Xx,randFloatSpread:qx,seededRandom:Yx,degToRad:Zx,radToDeg:Jx,isPowerOfTwo:$x,ceilPowerOfTwo:Kx,floorPowerOfTwo:Bc,setQuaternionFromProperEuler:Qx,normalize:xp,denormalize:gp},Ae=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=St(this.x,e.x,t.x),this.y=St(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=St(this.x,e,t),this.y=St(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(St(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(St(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Wt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[a+0],p=r[a+1],m=r[a+2],v=r[a+3];if(f!==v||l!==u||c!==p||h!==m){let d=l*u+c*p+h*m+f*v;d<0&&(u=-u,p=-p,m=-m,v=-v,d=-d);let _=1-o;if(d<.9995){let w=Math.acos(d),E=Math.sin(w);_=Math.sin(_*w)/E,o=Math.sin(o*w)/E,l=l*_+u*o,c=c*_+p*o,h=h*_+m*o,f=f*_+v*o}else{l=l*_+u*o,c=c*_+p*o,h=h*_+m*o,f=f*_+v*o;let w=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=w,c*=w,h*=w,f*=w}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],u=r[a+1],p=r[a+2],m=r[a+3];return e[t]=o*m+h*f+l*p-c*u,e[t+1]=l*m+h*u+c*f-o*p,e[t+2]=c*m+h*p+o*u-l*f,e[t+3]=h*m-o*f-l*u-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),u=l(n/2),p=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*p*m,this._y=c*p*f-u*h*m,this._z=c*h*m+u*p*f,this._w=c*h*f-u*p*m;break;case"YXZ":this._x=u*h*f+c*p*m,this._y=c*p*f-u*h*m,this._z=c*h*m-u*p*f,this._w=c*h*f+u*p*m;break;case"ZXY":this._x=u*h*f-c*p*m,this._y=c*p*f+u*h*m,this._z=c*h*m+u*p*f,this._w=c*h*f-u*p*m;break;case"ZYX":this._x=u*h*f-c*p*m,this._y=c*p*f+u*h*m,this._z=c*h*m-u*p*f,this._w=c*h*f+u*p*m;break;case"YZX":this._x=u*h*f+c*p*m,this._y=c*p*f+u*h*m,this._z=c*h*m-u*p*f,this._w=c*h*f-u*p*m;break;case"XZY":this._x=u*h*f-c*p*m,this._y=c*p*f-u*h*m,this._z=c*h*m+u*p*f,this._w=c*h*f+u*p*m;break;default:tt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],f=t[10],u=n+o+f;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>f){let p=2*Math.sqrt(1+n-o-f);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>f){let p=2*Math.sqrt(1+o-n-f);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+f-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(St(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Y=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Yp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Yp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),f=2*(r*n-a*t);return this.x=t+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=St(this.x,e.x,t.x),this.y=St(this.y,e.y,t.y),this.z=St(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=St(this.x,e,t),this.y=St(this.y,e,t),this.z=St(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(St(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Uf.copy(this).projectOnVector(e),this.sub(Uf)}reflect(e){return this.sub(Uf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(St(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Uf=new Y,Yp=new Wt,wt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],p=n[5],m=n[8],v=s[0],d=s[3],_=s[6],w=s[1],E=s[4],b=s[7],C=s[2],y=s[5],x=s[8];return r[0]=a*v+o*w+l*C,r[3]=a*d+o*E+l*y,r[6]=a*_+o*b+l*x,r[1]=c*v+h*w+f*C,r[4]=c*d+h*E+f*y,r[7]=c*_+h*b+f*x,r[2]=u*v+p*w+m*C,r[5]=u*d+p*E+m*y,r[8]=u*_+p*b+m*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=h*a-o*c,u=o*l-h*r,p=c*r-a*l,m=t*f+n*u+s*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return e[0]=f*v,e[1]=(s*c-h*n)*v,e[2]=(o*n-s*a)*v,e[3]=u*v,e[4]=(h*t-s*l)*v,e[5]=(s*r-o*t)*v,e[6]=p*v,e[7]=(n*l-c*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Fn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ff.makeScale(e,t)),this}rotate(e){return Fn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ff.makeRotation(-e)),this}translate(e,t){return Fn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ff.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ff=new wt,Zp=new wt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Jp=new wt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function jx(){let i={enabled:!0,workingColorSpace:Ua,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===zt&&(s.r=Ts(s.r),s.g=Ts(s.g),s.b=Ts(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===zt&&(s.r=Ia(s.r),s.g=Ia(s.g),s.b=Ia(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ds?Fa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ua]:{primaries:e,whitePoint:n,transfer:Fa,toXYZ:Zp,fromXYZ:Jp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:bn},outputColorSpaceConfig:{drawingBufferColorSpace:bn}},[bn]:{primaries:e,whitePoint:n,transfer:zt,toXYZ:Zp,fromXYZ:Jp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:bn}}}),i}var Rt=jx();function Ts(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ia(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ca,rl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ca===void 0&&(ca=Oa("canvas")),ca.width=e.width,ca.height=e.height;let s=ca.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ca}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Oa("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ts(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ts(t[n]/255)*255):t[n]=Ts(t[n]);return{data:t,width:e.width,height:e.height}}else return tt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},e_=0,mi=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:e_++}),this.uuid=Pi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Of(s[a].image)):r.push(Of(s[a]))}else r=Of(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Of(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?rl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(tt("Texture: Unable to serialize Texture."),{})}var Jh=class extends mi{constructor(e=null){Fn('Source: "Source" has been renamed to "TextureSource". Please update your code to use "THREE.TextureSource" instead.'),super(e),this.isSource=!0}},t_=0,Bf=new Y,hn=class i extends oi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=$n,s=$n,r=$t,a=us,o=Qn,l=ti,c=i.DEFAULT_ANISOTROPY,h=ds){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:t_++}),this.uuid=Pi(),this.name="",this.source=new mi(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ae(0,0),this.repeat=new Ae(1,1),this.center=new Ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new wt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Bf).x}get height(){return this.source.getSize(Bf).y}get depth(){return this.source.getSize(Bf).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){tt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){tt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ql)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case wi:e.x=e.x-Math.floor(e.x);break;case $n:e.x=e.x<0?0:1;break;case La:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case wi:e.y=e.y-Math.floor(e.y);break;case $n:e.y=e.y<0?0:1;break;case La:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};hn.DEFAULT_IMAGE=null;hn.DEFAULT_MAPPING=Ql;hn.DEFAULT_ANISOTROPY=1;var Ut=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=St(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],f=l[8],u=l[1],p=l[5],m=l[9],v=l[2],d=l[6],_=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-v)<.01&&Math.abs(m-d)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+v)<.1&&Math.abs(m+d)<.1&&Math.abs(c+p+_-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(c+1)/2,b=(p+1)/2,C=(_+1)/2,y=(h+u)/4,x=(f+v)/4,T=(m+d)/4;return E>b&&E>C?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=y/n,r=x/n):b>C?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=y/s,r=T/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=x/r,s=T/r),this.set(n,s,r,t),this}let w=Math.sqrt((d-m)*(d-m)+(f-v)*(f-v)+(u-h)*(u-h));return Math.abs(w)<.001&&(w=1),this.x=(d-m)/w,this.y=(f-v)/w,this.z=(u-h)/w,this.w=Math.acos((c+p+_-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=St(this.x,e.x,t.x),this.y=St(this.y,e.y,t.y),this.z=St(this.z,e.z,t.z),this.w=St(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=St(this.x,e,t),this.y=St(this.y,e,t),this.z=St(this.z,e,t),this.w=St(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(St(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},za=class extends oi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$t,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ut(0,0,e,t),this.scissorTest=!1,this.viewport=new Ut(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new hn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:$t,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new mi(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xt=class extends za{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Nr=class extends hn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Yt,this.minFilter=Yt,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},$h=class extends Xt{constructor(e=1,t=1,n=1,s={}){super(e,t,s),this.isWebGLArrayRenderTarget=!0,this.depth=n,this.texture=new Nr(null,e,t,n),this._setTextureOptions(s),this.texture.isRenderTargetTexture=!0}},Ur=class extends hn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Yt,this.minFilter=Yt,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Kh=class extends Xt{constructor(e=1,t=1,n=1,s={}){super(e,t,s),this.isWebGL3DRenderTarget=!0,this.depth=n,this.texture=new Ur(null,e,t,n),this._setTextureOptions(s),this.texture.isRenderTargetTexture=!0}},gt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,c,h,f,u,p,m,v,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,f,u,p,m,v,d)}set(e,t,n,s,r,a,o,l,c,h,f,u,p,m,v,d){let _=this.elements;return _[0]=e,_[4]=t,_[8]=n,_[12]=s,_[1]=r,_[5]=a,_[9]=o,_[13]=l,_[2]=c,_[6]=h,_[10]=f,_[14]=u,_[3]=p,_[7]=m,_[11]=v,_[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/ha.setFromMatrixColumn(e,0).length(),r=1/ha.setFromMatrixColumn(e,1).length(),a=1/ha.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let u=a*h,p=a*f,m=o*h,v=o*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=p+m*c,t[5]=u-v*c,t[9]=-o*l,t[2]=v-u*c,t[6]=m+p*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,p=l*f,m=c*h,v=c*f;t[0]=u+v*o,t[4]=m*o-p,t[8]=a*c,t[1]=a*f,t[5]=a*h,t[9]=-o,t[2]=p*o-m,t[6]=v+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,p=l*f,m=c*h,v=c*f;t[0]=u-v*o,t[4]=-a*f,t[8]=m+p*o,t[1]=p+m*o,t[5]=a*h,t[9]=v-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,p=a*f,m=o*h,v=o*f;t[0]=l*h,t[4]=m*c-p,t[8]=u*c+v,t[1]=l*f,t[5]=v*c+u,t[9]=p*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,p=a*c,m=o*l,v=o*c;t[0]=l*h,t[4]=v-u*f,t[8]=m*f+p,t[1]=f,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*f+m,t[10]=u-v*f}else if(e.order==="XZY"){let u=a*l,p=a*c,m=o*l,v=o*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=u*f+v,t[5]=a*h,t[9]=p*f-m,t[2]=m*f-p,t[6]=o*h,t[10]=v*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(n_,e,i_)}lookAt(e,t,n){let s=this.elements;return di.subVectors(e,t),di.lengthSq()===0&&(di.z=1),di.normalize(),Xs.crossVectors(n,di),Xs.lengthSq()===0&&(Math.abs(n.z)===1?di.x+=1e-4:di.z+=1e-4,di.normalize(),Xs.crossVectors(n,di)),Xs.normalize(),jc.crossVectors(di,Xs),s[0]=Xs.x,s[4]=jc.x,s[8]=di.x,s[1]=Xs.y,s[5]=jc.y,s[9]=di.y,s[2]=Xs.z,s[6]=jc.z,s[10]=di.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],p=n[13],m=n[2],v=n[6],d=n[10],_=n[14],w=n[3],E=n[7],b=n[11],C=n[15],y=s[0],x=s[4],T=s[8],I=s[12],M=s[1],U=s[5],P=s[9],k=s[13],X=s[2],V=s[6],j=s[10],q=s[14],D=s[3],F=s[7],J=s[11],ne=s[15];return r[0]=a*y+o*M+l*X+c*D,r[4]=a*x+o*U+l*V+c*F,r[8]=a*T+o*P+l*j+c*J,r[12]=a*I+o*k+l*q+c*ne,r[1]=h*y+f*M+u*X+p*D,r[5]=h*x+f*U+u*V+p*F,r[9]=h*T+f*P+u*j+p*J,r[13]=h*I+f*k+u*q+p*ne,r[2]=m*y+v*M+d*X+_*D,r[6]=m*x+v*U+d*V+_*F,r[10]=m*T+v*P+d*j+_*J,r[14]=m*I+v*k+d*q+_*ne,r[3]=w*y+E*M+b*X+C*D,r[7]=w*x+E*U+b*V+C*F,r[11]=w*T+E*P+b*j+C*J,r[15]=w*I+E*k+b*q+C*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],f=e[6],u=e[10],p=e[14],m=e[3],v=e[7],d=e[11],_=e[15],w=l*p-c*u,E=o*p-c*f,b=o*u-l*f,C=a*p-c*h,y=a*u-l*h,x=a*f-o*h;return t*(v*w-d*E+_*b)-n*(m*w-d*C+_*y)+s*(m*E-v*C+_*x)-r*(m*b-v*y+d*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=e[9],u=e[10],p=e[11],m=e[12],v=e[13],d=e[14],_=e[15],w=t*o-n*a,E=t*l-s*a,b=t*c-r*a,C=n*l-s*o,y=n*c-r*o,x=s*c-r*l,T=h*v-f*m,I=h*d-u*m,M=h*_-p*m,U=f*d-u*v,P=f*_-p*v,k=u*_-p*d,X=w*k-E*P+b*U+C*M-y*I+x*T;if(X===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/X;return e[0]=(o*k-l*P+c*U)*V,e[1]=(s*P-n*k-r*U)*V,e[2]=(v*x-d*y+_*C)*V,e[3]=(u*y-f*x-p*C)*V,e[4]=(l*M-a*k-c*I)*V,e[5]=(t*k-s*M+r*I)*V,e[6]=(d*b-m*x-_*E)*V,e[7]=(h*x-u*b+p*E)*V,e[8]=(a*P-o*M+c*T)*V,e[9]=(n*M-t*P-r*T)*V,e[10]=(m*y-v*b+_*w)*V,e[11]=(f*b-h*y-p*w)*V,e[12]=(o*I-a*U-l*T)*V,e[13]=(t*U-n*I+s*T)*V,e[14]=(v*E-m*C-d*w)*V,e[15]=(h*C-f*E+u*w)*V,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,f=o+o,u=r*c,p=r*h,m=r*f,v=a*h,d=a*f,_=o*f,w=l*c,E=l*h,b=l*f,C=n.x,y=n.y,x=n.z;return s[0]=(1-(v+_))*C,s[1]=(p+b)*C,s[2]=(m-E)*C,s[3]=0,s[4]=(p-b)*y,s[5]=(1-(u+_))*y,s[6]=(d+w)*y,s[7]=0,s[8]=(m+E)*x,s[9]=(d-w)*x,s[10]=(1-(u+v))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=ha.set(s[0],s[1],s[2]).length(),o=ha.set(s[4],s[5],s[6]).length(),l=ha.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Di.copy(this);let c=1/a,h=1/o,f=1/l;return Di.elements[0]*=c,Di.elements[1]*=c,Di.elements[2]*=c,Di.elements[4]*=h,Di.elements[5]*=h,Di.elements[6]*=h,Di.elements[8]*=f,Di.elements[9]*=f,Di.elements[10]*=f,t.setFromRotationMatrix(Di),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=ai,l=!1){let c=this.elements,h=2*r/(t-e),f=2*r/(n-s),u=(t+e)/(t-e),p=(n+s)/(n-s),m,v;if(l)m=r/(a-r),v=a*r/(a-r);else if(o===ai)m=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Qs)m=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=ai,l=!1){let c=this.elements,h=2/(t-e),f=2/(n-s),u=-(t+e)/(t-e),p=-(n+s)/(n-s),m,v;if(l)m=1/(a-r),v=a/(a-r);else if(o===ai)m=-2/(a-r),v=-(a+r)/(a-r);else if(o===Qs)m=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ha=new Y,Di=new gt,n_=new Y(0,0,0),i_=new Y(1,1,1),Xs=new Y,jc=new Y,di=new Y,$p=new gt,Kp=new Wt,un=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(St(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-St(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(St(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-St(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(St(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-St(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:tt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return $p.makeRotationFromQuaternion(e),this.setFromRotationMatrix($p,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Kp.setFromEuler(this),this.setFromQuaternion(Kp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};un.DEFAULT_ORDER="XYZ";var Fr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},s_=0,Qp=new Y,ua=new Wt,_s=new gt,eh=new Y,Do=new Y,r_=new Y,a_=new Wt,jp=new Y(1,0,0),em=new Y(0,1,0),tm=new Y(0,0,1),nm={type:"added"},o_={type:"removed"},fa={type:"childadded",child:null},zf={type:"childremoved",child:null},kf=!0,Gf=!0,Ht=class i extends oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:s_++}),this.uuid=Pi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new Y,t=new un,n=new Wt,s=new Y(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new gt},normalMatrix:{value:new wt}}),this.matrix=new gt,this.matrixWorld=new gt,this.matrixAutoUpdate=kf,this.matrixWorldAutoUpdate=Gf,this.matrixWorldNeedsUpdate=!1,this.layers=new Fr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ua.setFromAxisAngle(e,t),this.quaternion.multiply(ua),this}rotateOnWorldAxis(e,t){return ua.setFromAxisAngle(e,t),this.quaternion.premultiply(ua),this}rotateX(e){return this.rotateOnAxis(jp,e)}rotateY(e){return this.rotateOnAxis(em,e)}rotateZ(e){return this.rotateOnAxis(tm,e)}translateOnAxis(e,t){return Qp.copy(e).applyQuaternion(this.quaternion),this.position.add(Qp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(jp,e)}translateY(e){return this.translateOnAxis(em,e)}translateZ(e){return this.translateOnAxis(tm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(_s.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?eh.copy(e):eh.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Do.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_s.lookAt(Do,eh,this.up):_s.lookAt(eh,Do,this.up),this.quaternion.setFromRotationMatrix(_s),s&&(_s.extractRotation(s.matrixWorld),ua.setFromRotationMatrix(_s),this.quaternion.premultiply(ua.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ft("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(nm),fa.child=e,this.dispatchEvent(fa),fa.child=null):ft("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(o_),zf.child=e,this.dispatchEvent(zf),zf.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),_s.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),_s.multiply(e.parent.matrixWorld)),e.applyMatrix4(_s),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(nm),fa.child=e,this.dispatchEvent(fa),fa.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Do,e,r_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Do,a_,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),f=a(e.shapes),u=a(e.skeletons),p=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Fn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),kf}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Fn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),kf=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Fn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Gf}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Fn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Gf=e}};Ht.DEFAULT_UP=new Y(0,1,0);var Jt=class extends Ht{constructor(){super(),this.isGroup=!0,this.type="Group"}},l_={type:"move"},Or=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Jt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Jt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Jt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let d=t.getJointPose(v,n),_=this._getHandJoint(c,v);d!==null&&(_.matrix.fromArray(d.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=d.radius),_.visible=d!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),p=.02,m=.005;c.inputState.pinching&&u>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(l_)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Jt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ag={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ni={h:0,s:0,l:0},yr={h:0,s:0,l:0};function Vf(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Re=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=bn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Rt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Rt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Rt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Rt.workingColorSpace){if(e=mp(e,1),t=St(t,0,1),n=St(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Vf(a,r,e+1/3),this.g=Vf(a,r,e),this.b=Vf(a,r,e-1/3)}return Rt.colorSpaceToWorking(this,s),this}setStyle(e,t=bn){function n(r){r!==void 0&&parseFloat(r)<1&&tt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:tt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);tt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=bn){let n=ag[e.toLowerCase()];return n!==void 0?this.setHex(n,t):tt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ts(e.r),this.g=Ts(e.g),this.b=Ts(e.b),this}copyLinearToSRGB(e){return this.r=Ia(e.r),this.g=Ia(e.g),this.b=Ia(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=bn){return Rt.workingToColorSpace(Hn.copy(this),e),Math.round(St(Hn.r*255,0,255))*65536+Math.round(St(Hn.g*255,0,255))*256+Math.round(St(Hn.b*255,0,255))}getHexString(e=bn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Rt.workingColorSpace){Rt.workingToColorSpace(Hn.copy(this),t);let n=Hn.r,s=Hn.g,r=Hn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Rt.workingColorSpace){return Rt.workingToColorSpace(Hn.copy(this),t),e.r=Hn.r,e.g=Hn.g,e.b=Hn.b,e}getStyle(e=bn){Rt.workingToColorSpace(Hn.copy(this),e);let t=Hn.r,n=Hn.g,s=Hn.b;return e!==bn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ni),this.setHSL(Ni.h+e,Ni.s+t,Ni.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ni),e.getHSL(yr),Ni.s===0&&(Ni.h=yr.h),yr.s===0&&(yr.h=Ni.h);let n=Zo(Ni.h,yr.h,t),s=Zo(Ni.s,yr.s,t),r=Zo(Ni.l,yr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Hn=new Re;Re.NAMES=ag;var al=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Re(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Br=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Re(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},li=class extends Ht{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new un,this.environmentIntensity=1,this.environmentRotation=new un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ui=new Y,vs=new Y,Hf=new Y,ys=new Y,da=new Y,pa=new Y,im=new Y,Wf=new Y,Xf=new Y,qf=new Y,Yf=new Ut,Zf=new Ut,Jf=new Ut,er=class i{constructor(e=new Y,t=new Y,n=new Y){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Ui.subVectors(e,t),s.cross(Ui);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Ui.subVectors(s,t),vs.subVectors(n,t),Hf.subVectors(e,t);let a=Ui.dot(Ui),o=Ui.dot(vs),l=Ui.dot(Hf),c=vs.dot(vs),h=vs.dot(Hf),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,p=(c*l-o*h)*u,m=(a*h-o*l)*u;return r.set(1-p-m,m,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ys)===null?!1:ys.x>=0&&ys.y>=0&&ys.x+ys.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,ys)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ys.x),l.addScaledVector(a,ys.y),l.addScaledVector(o,ys.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Yf.setScalar(0),Zf.setScalar(0),Jf.setScalar(0),Yf.fromBufferAttribute(e,t),Zf.fromBufferAttribute(e,n),Jf.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Yf,r.x),a.addScaledVector(Zf,r.y),a.addScaledVector(Jf,r.z),a}static isFrontFacing(e,t,n,s){return Ui.subVectors(n,t),vs.subVectors(e,t),Ui.cross(vs).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ui.subVectors(this.c,this.b),vs.subVectors(this.a,this.b),Ui.cross(vs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;da.subVectors(s,n),pa.subVectors(r,n),Wf.subVectors(e,n);let l=da.dot(Wf),c=pa.dot(Wf);if(l<=0&&c<=0)return t.copy(n);Xf.subVectors(e,s);let h=da.dot(Xf),f=pa.dot(Xf);if(h>=0&&f<=h)return t.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(da,a);qf.subVectors(e,r);let p=da.dot(qf),m=pa.dot(qf);if(m>=0&&p<=m)return t.copy(r);let v=p*c-l*m;if(v<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(n).addScaledVector(pa,o);let d=h*m-p*f;if(d<=0&&f-h>=0&&p-m>=0)return im.subVectors(r,s),o=(f-h)/(f-h+(p-m)),t.copy(s).addScaledVector(im,o);let _=1/(d+v+u);return a=v*_,o=u*_,t.copy(n).addScaledVector(da,a).addScaledVector(pa,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},wn=class{constructor(e=new Y(1/0,1/0,1/0),t=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Fi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Fi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Fi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Fi):Fi.fromBufferAttribute(r,a),Fi.applyMatrix4(e.matrixWorld),this.expandByPoint(Fi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),th.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),th.copy(n.boundingBox)),th.applyMatrix4(e.matrixWorld),this.union(th)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Fi),Fi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(No),nh.subVectors(this.max,No),ma.subVectors(e.a,No),ga.subVectors(e.b,No),xa.subVectors(e.c,No),!$f(c_,ma,ga,xa,nh)))return!1;qs.subVectors(ga,ma),Ys.subVectors(xa,ga),Mr.subVectors(ma,xa);let t=[0,-qs.z,qs.y,0,-Ys.z,Ys.y,0,-Mr.z,Mr.y,qs.z,0,-qs.x,Ys.z,0,-Ys.x,Mr.z,0,-Mr.x,-qs.y,qs.x,0,-Ys.y,Ys.x,0,-Mr.y,Mr.x,0];return $f(t,ma,ga,xa,nh)?(ih.crossVectors(qs,Ys),t=[ih.x,ih.y,ih.z],$f(t,ma,ga,xa,nh)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Fi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Fi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ms[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ms[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ms[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ms[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ms[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ms[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ms[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ms[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ms),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ms=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],Fi=new Y,th=new wn,ma=new Y,ga=new Y,xa=new Y,qs=new Y,Ys=new Y,Mr=new Y,No=new Y,nh=new Y,ih=new Y,Sr=new Y,c_=[1,0,0,0,1,0,0,0,1];function $f(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Sr.fromArray(i,r);let o=s.x*Math.abs(Sr.x)+s.y*Math.abs(Sr.y)+s.z*Math.abs(Sr.z),l=e.dot(Sr),c=t.dot(Sr),h=n.dot(Sr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var gn=new Y,sh=new Ae,h_=0,Lt=class extends oi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:h_++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Oc,this.updateRanges=[],this.gpuType=Tn,this.version=0,this._normalizationScale=e!==void 0?xf(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)sh.fromBufferAttribute(this,t),sh.applyMatrix3(e),this.setXY(t,sh.x,sh.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.applyMatrix3(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.applyMatrix4(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.applyNormalMatrix(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.transformDirection(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):gp(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):xp(e,this.array)}},Qh=class extends Lt{constructor(e,t,n){super(new Int8Array(e),t,n)}},jh=class extends Lt{constructor(e,t,n){super(new Uint8Array(e),t,n)}},eu=class extends Lt{constructor(e,t,n){super(new Uint8ClampedArray(e),t,n)}},tu=class extends Lt{constructor(e,t,n){super(new Int16Array(e),t,n)}},tr=class extends Lt{constructor(e,t,n){super(new Uint16Array(e),t,n)}},nu=class extends Lt{constructor(e,t,n){super(new Int32Array(e),t,n)}},nr=class extends Lt{constructor(e,t,n){super(new Uint32Array(e),t,n)}},iu=class extends Lt{constructor(e,t,n){typeof Float16Array<"u"?super(new Float16Array(e),t,n):(Fn("Float16BufferAttribute: Float16Array is not supported. Falling back to Float32Array."),super(new Float32Array(e),t,n)),this.isFloat16BufferAttribute=!0}},Ke=class extends Lt{constructor(e,t,n){super(new Float32Array(e),t,n)}},u_=new wn,Uo=new Y,Kf=new Y,xn=class{constructor(e=new Y,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):u_.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Uo.subVectors(e,this.center);let t=Uo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Uo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Kf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Uo.copy(e.center).add(Kf)),this.expandByPoint(Uo.copy(e.center).sub(Kf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},f_=0,Si=new gt,Qf=new Ht,_a=new Y,pi=new wn,Fo=new wn,Qi=new Y,rh=new Y,ah=new Y,yt=class i extends oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:f_++}),this.uuid=Pi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ox(e)?nr:tr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new wt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Si.makeRotationFromQuaternion(e),this.applyMatrix4(Si),this}rotateX(e){return Si.makeRotationX(e),this.applyMatrix4(Si),this}rotateY(e){return Si.makeRotationY(e),this.applyMatrix4(Si),this}rotateZ(e){return Si.makeRotationZ(e),this.applyMatrix4(Si),this}translate(e,t,n){return Si.makeTranslation(e,t,n),this.applyMatrix4(Si),this}scale(e,t,n){return Si.makeScale(e,t,n),this.applyMatrix4(Si),this}lookAt(e){return Qf.lookAt(e),Qf.updateMatrix(),this.applyMatrix4(Qf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_a).negate(),this.translate(_a.x,_a.y,_a.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ke(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&tt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ft("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];pi.setFromBufferAttribute(r),this.morphTargetsRelative?(rh.addVectors(this.boundingBox.min,pi.min),ah.addVectors(this.boundingBox.max,pi.max),this.boundingBox.expandByPoint(rh),this.boundingBox.expandByPoint(ah)):(this.boundingBox.expandByPoint(pi.min),this.boundingBox.expandByPoint(pi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ft('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ft("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Y,1/0);return}if(e){let n=this.boundingSphere.center;if(pi.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Fo.setFromBufferAttribute(o),this.morphTargetsRelative?(rh.addVectors(pi.min,Fo.min),ah.addVectors(pi.max,Fo.max),pi.expandByPoint(rh),pi.expandByPoint(ah)):(pi.expandByPoint(Fo.min),pi.expandByPoint(Fo.max))}pi.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Qi.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Qi));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Qi.fromBufferAttribute(o,c),l&&(_a.fromBufferAttribute(e,c),Qi.add(_a)),s=Math.max(s,n.distanceToSquared(Qi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ft('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ft("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Lt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)o[I]=new Y,l[I]=new Y;let h=new Y,f=new Y,u=new Y,p=new Ae,m=new Ae,v=new Ae,d=new Y,_=new Y;function w(I,M,U){c[I]=c[M]=c[U]=1,h.fromBufferAttribute(n,I),f.fromBufferAttribute(n,M),u.fromBufferAttribute(n,U),p.fromBufferAttribute(r,I),m.fromBufferAttribute(r,M),v.fromBufferAttribute(r,U),f.sub(h),u.sub(h),m.sub(p),v.sub(p);let P=1/(m.x*v.y-v.x*m.y);isFinite(P)&&(d.copy(f).multiplyScalar(v.y).addScaledVector(u,-m.y).multiplyScalar(P),_.copy(u).multiplyScalar(m.x).addScaledVector(f,-v.x).multiplyScalar(P),o[I].add(d),o[M].add(d),o[U].add(d),l[I].add(_),l[M].add(_),l[U].add(_))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let I=0,M=E.length;I<M;++I){let U=E[I],P=U.start,k=U.count;for(let X=P,V=Math.min(e.count,P+k);X<V;X+=3)w(e.getX(X+0),e.getX(X+1),e.getX(X+2))}let b=new Y,C=new Y,y=new Y,x=new Y;function T(I){y.fromBufferAttribute(s,I),x.copy(y);let M=o[I];b.copy(M),b.sub(y.multiplyScalar(y.dot(M))).normalize(),b.lengthSq()===0&&(Math.abs(x.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(x,b).normalize()),C.crossVectors(x,M);let P=C.dot(l[I])<0?-1:1;a.setXYZW(I,b.x,b.y,b.z,P)}for(let I=0,M=n.count;I<M;++I)c[I]&&T(I);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Lt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let s=new Y,r=new Y,a=new Y,o=new Y,l=new Y,c=new Y,h=new Y,f=new Y;if(e)for(let u=0,p=e.count;u<p;u+=3){let m=e.getX(u+0),v=e.getX(u+1),d=e.getX(u+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,d),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,d),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(d,c.x,c.y,c.z)}else for(let u=0,p=t.count;u<p;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Qi.fromBufferAttribute(e,t),Qi.normalize(),e.setXYZ(t,Qi.x,Qi.y,Qi.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),p=0,m=0;for(let v=0,d=l.length;v<d;v++){o.isInterleavedBufferAttribute?p=l[v]*o.data.stride+o.offset:p=l[v]*h;for(let _=0;_<h;_++)u[m++]=c[p++]}return new Lt(u,h,f)}if(this.index===null)return tt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],p=e(u,n);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let p=c[f];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,p=f.length;u<p;u++)h.push(f[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ir=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Oc,this.updateRanges=[],this.version=0,this.uuid=Pi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=sm(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=sm(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function sm(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Pi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Jn=new Y,As=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?xf(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Jn.fromBufferAttribute(this,t),Jn.applyMatrix4(e),this.setXYZ(t,Jn.x,Jn.y,Jn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Jn.fromBufferAttribute(this,t),Jn.applyNormalMatrix(e),this.setXYZ(t,Jn.x,Jn.y,Jn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Jn.fromBufferAttribute(this,t),Jn.transformDirection(e),this.setXYZ(t,Jn.x,Jn.y,Jn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Ba("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Lt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ba("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):gp(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):xp(e,this.data.array)}},jf=new Y,d_=new Y,p_=new wt,Un=class{constructor(e=new Y(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=jf.subVectors(n,t).cross(d_.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(jf),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||p_.getNormalMatrix(e),s=this.coplanarPoint(jf).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},m_=0,_n=class extends oi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:m_++}),this.uuid=Pi(),this.name="",this.type="Material",this.blending=Qr,this.side=Us,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=sf,this.blendDst=cr,this.blendEquation=Ei,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Re(0,0,0),this.blendAlpha=0,this.depthFunc=Lr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=lp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Yo,this.stencilZFail=Yo,this.stencilZPass=Yo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){tt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){tt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Re().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Un().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ae().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ae().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ka=class extends _n{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Re(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},va,Oo=new Y,ya=new Y,Ma=new Y,Sa=new Ae,Bo=new Ae,og=new gt,oh=new Y,zo=new Y,lh=new Y,rm=new Ae,ed=new Ae,am=new Ae,ol=class extends Ht{constructor(e=new ka){if(super(),this.isSprite=!0,this.type="Sprite",va===void 0){va=new yt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ir(t,5);va.setIndex([0,1,2,0,2,3]),va.setAttribute("position",new As(n,3,0,!1)),va.setAttribute("uv",new As(n,2,3,!1))}this.geometry=va,this.material=e,this.center=new Ae(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&ft('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ya.setFromMatrixScale(this.matrixWorld),og.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ma.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ya.multiplyScalar(-Ma.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;ch(oh.set(-.5,-.5,0),Ma,a,ya,s,r),ch(zo.set(.5,-.5,0),Ma,a,ya,s,r),ch(lh.set(.5,.5,0),Ma,a,ya,s,r),rm.set(0,0),ed.set(1,0),am.set(1,1);let o=e.ray.intersectTriangle(oh,zo,lh,!1,Oo);if(o===null&&(ch(zo.set(-.5,.5,0),Ma,a,ya,s,r),ed.set(0,1),o=e.ray.intersectTriangle(oh,lh,zo,!1,Oo),o===null))return;let l=e.ray.origin.distanceTo(Oo);l<e.near||l>e.far||t.push({distance:l,point:Oo.clone(),uv:er.getInterpolation(Oo,oh,zo,lh,rm,ed,am,new Ae),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function ch(i,e,t,n,s,r){Sa.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Bo.x=r*Sa.x-s*Sa.y,Bo.y=s*Sa.x+r*Sa.y):Bo.copy(Sa),i.copy(e),i.x+=Bo.x,i.y+=Bo.y,i.applyMatrix4(og)}var hh=new Y,om=new Y,ll=class extends Ht{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this._transitionProgress=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0,this.transition=!1}copy(e){super.copy(e,!1);let t=e.levels;for(let n=0,s=t.length;n<s;n++){let r=t[n];this.addLevel(r.object.clone(),r.distance,r.hysteresis)}return this.autoUpdate=e.autoUpdate,this.transition=e.transition,this}addLevel(e,t=0,n=0){t=Math.abs(t);let s=this.levels,r;for(r=0;r<s.length&&!(t<s[r].distance);r++);return s.splice(r,0,{distance:t,hysteresis:n,object:e}),this.add(e),this}removeLevel(e){let t=this.levels;for(let n=0;n<t.length;n++)if(t[n].distance===e){let s=t.splice(n,1);return this.remove(s[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getTransitionProgress(){return this._transitionProgress}getObjectForDistance(e){let t=this.levels;if(t.length>0){let n,s;for(n=1,s=t.length;n<s;n++){let r=t[n].distance;if(t[n].object.visible&&this.transition===!1&&(r-=r*t[n].hysteresis),e<r)break}return t[n-1].object}return null}raycast(e,t){if(this.levels.length>0){hh.setFromMatrixPosition(this.matrixWorld);let s=e.ray.origin.distanceTo(hh);this.getObjectForDistance(s).raycast(e,t)}}update(e){let t=this.levels;if(t.length>1){hh.setFromMatrixPosition(e.matrixWorld),om.setFromMatrixPosition(this.matrixWorld);let n=hh.distanceTo(om)/e.zoom;t[0].object.visible=!0;let s,r;for(s=1,r=t.length;s<r;s++){let a=t[s].distance;if(t[s].object.visible&&this.transition===!1&&(a-=a*t[s].hysteresis),n>=a)t[s-1].object.visible=!1,t[s].object.visible=!0;else break}if(this._currentLevel=s-1,this._transitionProgress=0,this.transition===!0&&s<r&&t[s].hysteresis>0){let a=t[s].distance,o=a*(1-Math.min(t[s].hysteresis,1));n>o&&(t[s].object.visible=!0,this._transitionProgress=(n-o)/(a-o),s++)}for(;s<r;s++)t[s].object.visible=!1}}toJSON(e){let t=super.toJSON(e);t.object.autoUpdate=this.autoUpdate,t.object.transition=this.transition,t.object.levels=[];let n=this.levels;for(let s=0,r=n.length;s<r;s++){let a=n[s];t.object.levels.push({object:a.object.uuid,distance:a.distance,hysteresis:a.hysteresis})}return t}},Ss=new Y,td=new Y,uh=new Y,fh=new Y,Es=class{constructor(e=new Y,t=new Y(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ss)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ss.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ss.copy(this.origin).addScaledVector(this.direction,t),Ss.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){td.copy(e).add(t).multiplyScalar(.5),uh.copy(t).sub(e).normalize(),fh.copy(this.origin).sub(td);let r=e.distanceTo(t)*.5,a=-this.direction.dot(uh),o=fh.dot(this.direction),l=-fh.dot(uh),c=fh.lengthSq(),h=Math.abs(1-a*a),f,u,p,m;if(h>0)if(f=a*l-o,u=a*o-l,m=r*h,f>=0)if(u>=-m)if(u<=m){let v=1/h;f*=v,u*=v,p=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),p=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),p=-f*f+u*(u+2*l)+c;else u<=-m?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),p=-f*f+u*(u+2*l)+c):u<=m?(f=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),p=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),p=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(td).addScaledVector(uh,u),p}intersectSphere(e,t){if(e.radius<0)return null;Ss.subVectors(e.center,this.origin);let n=Ss.dot(this.direction),s=Ss.dot(Ss)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-u.z)*f,l=(e.max.z-u.z)*f):(o=(e.max.z-u.z)*f,l=(e.min.z-u.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ss)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=e.x-a.x,u=e.y-a.y,p=e.z-a.z,m=t.x-a.x,v=t.y-a.y,d=t.z-a.z,_=n.x-a.x,w=n.y-a.y,E=n.z-a.z,b=Math.abs(l),C=Math.abs(c),y=Math.abs(h),x,T,I,M,U,P,k,X,V,j,q,D;if(b>=C&&b>=y?(I=l,P=f,V=m,D=_,l>=0?(x=c,T=h,M=u,U=p,k=v,X=d,j=w,q=E):(x=h,T=c,M=p,U=u,k=d,X=v,j=E,q=w)):C>=y?(I=c,P=u,V=v,D=w,c>=0?(x=h,T=l,M=p,U=f,k=d,X=m,j=E,q=_):(x=l,T=h,M=f,U=p,k=m,X=d,j=_,q=E)):(I=h,P=p,V=d,D=E,h>=0?(x=l,T=c,M=f,U=u,k=m,X=v,j=_,q=w):(x=c,T=l,M=u,U=f,k=v,X=m,j=w,q=_)),I===0)return null;let F=x/I,J=T/I,ne=1/I,ae=M-F*P,pe=U-J*P,ee=k-F*V,Me=X-J*V,De=j-F*D,Ce=q-J*D,ie=De*Me-Ce*ee,Ee=ae*Ce-pe*De,qe=ee*pe-Me*ae;if(s){if(ie<0||Ee<0||qe<0)return null}else if((ie<0||Ee<0||qe<0)&&(ie>0||Ee>0||qe>0))return null;let Be=ie+Ee+qe;if(Be===0)return null;let Ze=ne*(ie*P+Ee*V+qe*D);return(Be>0?Ze<0:Ze>0)?null:this.at(Ze/Be,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},At=class extends _n{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=lo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},lm=new gt,br=new Es,dh=new xn,cm=new Y,ph=new Y,mh=new Y,gh=new Y,hm=new Y,um=new Y,fm=new Y,xh=new Ae,_h=new Ae,vh=new Ae,nd=new Ut,yh=new Ut,dm=new Y,Mh=new Y,_t=class extends Ht{constructor(e=new yt,t=new At){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){yh.setScalar(0);for(let c=0,h=a.length;c<h;c++){let f=l[c];f!==0&&(nd.fromBufferAttribute(a[c],t),o?yh.addScaledVector(nd,f):yh.addScaledVector(nd.sub(n),f))}n.add(yh)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),dh.copy(n.boundingSphere),dh.applyMatrix4(r),br.copy(e.ray).recast(e.near),!(dh.containsPoint(br.origin)===!1&&(br.intersectSphere(dh,cm)===null||br.origin.distanceToSquared(cm)>(e.far-e.near)**2))&&(lm.copy(r).invert(),br.copy(e.ray).applyMatrix4(lm),!(n.boundingBox!==null&&br.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,br)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,v=u.length;m<v;m++){let d=u[m],_=a[d.materialIndex],w=Math.max(d.start,p.start),E=Math.min(o.count,Math.min(d.start+d.count,p.start+p.count));for(let b=w,C=E;b<C;b+=3){let y=o.getX(b),x=o.getX(b+1),T=o.getX(b+2);s=Sh(this,_,e,n,c,h,f,y,x,T),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{let m=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let d=m,_=v;d<_;d+=3){let w=o.getX(d),E=o.getX(d+1),b=o.getX(d+2);s=Sh(this,a,e,n,c,h,f,w,E,b),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,v=u.length;m<v;m++){let d=u[m],_=a[d.materialIndex],w=Math.max(d.start,p.start),E=Math.min(l.count,Math.min(d.start+d.count,p.start+p.count));for(let b=w,C=E;b<C;b+=3){let y=b,x=b+1,T=b+2;s=Sh(this,_,e,n,c,h,f,y,x,T),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{let m=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let d=m,_=v;d<_;d+=3){let w=d,E=d+1,b=d+2;s=Sh(this,a,e,n,c,h,f,w,E,b),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}}};function g_(i,e,t,n,s,r,a,o){let l;if(e.side===fn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Us,o),l===null)return null;Mh.copy(o),Mh.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Mh);return c<t.near||c>t.far?null:{distance:c,point:Mh.clone(),object:i}}function Sh(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,ph),i.getVertexAttribute("position",l,mh),i.getVertexAttribute("position",c,gh);let h=g_(i,e,t,n,ph,mh,gh,dm);if(h){let f=new Y;er.getBarycoord(dm,ph,mh,gh,f),s&&(i.getVertexAttribute("uv",o,xh),i.getVertexAttribute("uv",l,_h),i.getVertexAttribute("uv",c,vh),h.uv=new Ae().addScaledVector(xh,f.x).addScaledVector(_h,f.y).addScaledVector(vh,f.z)),r&&(i.getVertexAttribute("uv1",o,xh),i.getVertexAttribute("uv1",l,_h),i.getVertexAttribute("uv1",c,vh),h.uv1=new Ae().addScaledVector(xh,f.x).addScaledVector(_h,f.y).addScaledVector(vh,f.z)),a&&(i.getVertexAttribute("normal",o,hm),i.getVertexAttribute("normal",l,um),i.getVertexAttribute("normal",c,fm),h.normal=new Y().addScaledVector(hm,f.x).addScaledVector(um,f.y).addScaledVector(fm,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new Y,materialIndex:0};er.getNormal(ph,mh,gh,u.normal),h.face=u,h.barycoord=f}return h}var ko=new Ut,pm=new Ut,mm=new Ut,gm=new Ut,Go=new Ut,bh=new Y,id=new xn,xm=new gt,sd=new Es,cl=class extends _t{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Yh,this.bindMatrix=new gt,this.bindMatrixInverse=new gt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new wn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,bh),this.boundingBox.expandByPoint(bh)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new xn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,bh),this.boundingSphere.expandByPoint(bh)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),id.copy(this.boundingSphere),id.applyMatrix4(s),e.ray.intersectsSphere(id)!==!1&&(xm.copy(s).invert(),sd.copy(e.ray).applyMatrix4(xm),!(this.boundingBox!==null&&sd.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,sd)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(Go.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,Go),n.x=Go.x,n.y=Go.y,n.z=Go.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Ut,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Yh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===jd?this.bindMatrixInverse.copy(this.bindMatrix).invert():tt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;pm.fromBufferAttribute(s.attributes.skinIndex,e),mm.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(ko.copy(t),t.set(0,0,0,0)):(ko.set(t.x,t.y,t.z,1),t.set(0,0,0)),ko.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=mm.getComponent(r);if(a!==0){let o=pm.getComponent(r);gm.copy(ko).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),t.addScaledVector(gm,a)}}return t.isVector4&&(t.w=ko.w),t.applyMatrix4(this.bindMatrixInverse)}},Ga=class extends Ht{constructor(){super(),this.isBone=!0,this.type="Bone"}},Kn=class extends hn{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Yt,h=Yt,f,u){super(null,a,o,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},_m=new gt,x_=new gt,hl=class i{constructor(e=[],t=[]){this.uuid=Pi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){tt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new gt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new gt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:x_;_m.multiplyMatrices(o,t[r]),_m.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Kn(t,e,e,Qn,Tn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(tt("Skeleton: No bone found with UUID:",r),a=new Ga),this.bones.push(a),this.boneInverses.push(new gt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},vn=class extends Lt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ba=new gt,vm=new gt,wh=[],ym=new wn,__=new gt,Vo=new _t,Ho=new xn,ki=class extends _t{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new vn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,__)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new wn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ba),ym.copy(e.boundingBox).applyMatrix4(ba),this.boundingBox.union(ym)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new xn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ba),Ho.copy(e.boundingSphere).applyMatrix4(ba),this.boundingSphere.union(Ho)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Vo.geometry=this.geometry,Vo.material=this.material,Vo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ho.copy(this.boundingSphere),Ho.applyMatrix4(n),e.ray.intersectsSphere(Ho)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ba),vm.multiplyMatrices(n,ba),Vo.matrixWorld=vm,Vo.raycast(e,wh);for(let a=0,o=wh.length;a<o;a++){let l=wh[a];l.instanceId=r,l.object=this,t.push(l)}wh.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new vn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Kn(new Float32Array(s*this.count),s,this.count,ic,Tn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},wr=new xn,v_=new Ae(.5,.5),Th=new Y,ns=class{constructor(e=new Un,t=new Un,n=new Un,s=new Un,r=new Un,a=new Un){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ai,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],p=r[7],m=r[8],v=r[9],d=r[10],_=r[11],w=r[12],E=r[13],b=r[14],C=r[15];if(s[0].setComponents(c-a,p-h,_-m,C-w).normalize(),s[1].setComponents(c+a,p+h,_+m,C+w).normalize(),s[2].setComponents(c+o,p+f,_+v,C+E).normalize(),s[3].setComponents(c-o,p-f,_-v,C-E).normalize(),n)s[4].setComponents(l,u,d,b).normalize(),s[5].setComponents(c-l,p-u,_-d,C-b).normalize();else if(s[4].setComponents(c-l,p-u,_-d,C-b).normalize(),t===ai)s[5].setComponents(c+l,p+u,_+d,C+b).normalize();else if(t===Qs)s[5].setComponents(l,u,d,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),wr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),wr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(wr)}intersectsSprite(e){wr.center.set(0,0,0);let t=v_.distanceTo(e.center);return wr.radius=.7071067811865476+t,wr.applyMatrix4(e.matrixWorld),this.intersectsSphere(wr)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Th.x=s.normal.x>0?e.max.x:e.min.x,Th.y=s.normal.y>0?e.max.y:e.min.y,Th.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Th)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Mm=new gt,Va=class i{constructor(){this.coordinateSystem=ai,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Mm.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ns),n[s].setFromProjectionMatrix(Mm,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ns),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};function y_(i,e){return i-e}function M_(i,e){return i.z-e.z}function S_(i,e){return e.z-i.z}var vd=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,s){let r=this.pool,a=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});let o=r[this.index];a.push(o),this.index++,o.start=e,o.count=t,o.z=n,o.index=s}reset(){this.list.length=0,this.index=0}},ri=new gt,b_=new Re(1,1,1),w_=new ns,T_=new Va,Ah=new wn,ji=new xn,rd=new Y,Sm=new Y,bm=new Y,A_=new Y,ad=new vd,Wn=new _t,Eh=[];function E_(i,e,t=0){let n=e.itemSize;if(i.isInterleavedBufferAttribute||i.array.constructor!==e.array.constructor){let s=i.count;for(let r=0;r<s;r++)for(let a=0;a<n;a++)e.setComponent(r+t,a,i.getComponent(r,a))}else e.array.set(i.array,t*n);e.needsUpdate=!0}function es(i,e){if(i.constructor!==e.constructor){let t=Math.min(i.length,e.length);for(let n=0;n<t;n++)e[n]=i[n]}else{let t=Math.min(i.length,e.length);e.set(new i.constructor(i.buffer,0,t))}}var ul=class extends _t{constructor(e,t,n=t*2,s){super(new yt,s),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=e,this._maxVertexCount=t,this._maxIndexCount=n,this._multiDrawCounts=new Int32Array(e),this._multiDrawStarts=new Int32Array(e),this._multiDrawCount=0,this._multiDrawBytesPerElement=1,this._mergedDrawCounts=new Int32Array(e),this._mergedDrawStarts=new Int32Array(e),this._mergedDrawInstanceCounts=new Int32Array(e),this._mergedDrawCount=0,this._matricesTexture=null,this._colorsTexture=null,this._indirectTexture=this._createIndirectTexture(),this._indirectTextures=[],this._previousMatricesTexture=null,this._initMatricesTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_getIndirectTexture(e){if(e===0)return this._indirectTexture;let t=this._indirectTextures,n=t[e-1];return n===void 0&&(n=this._createIndirectTexture(),t[e-1]=n),n}_createIndirectTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Uint32Array(e*e);return new Kn(t,e,e,go,_i)}_initMatricesTexture(){let e=Math.sqrt(this._maxInstanceCount*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4),n=new Kn(t,e,e,Qn,Tn);this._matricesTexture=n}_initColorsTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Float32Array(e*e*4).fill(1),n=new Kn(t,e,e,Qn,Tn);n.colorSpace=Rt.workingColorSpace,this._colorsTexture=n}_initializeGeometry(e){let t=this.geometry,n=this._maxVertexCount,s=this._maxIndexCount;if(this._geometryInitialized===!1){for(let r in e.attributes){let a=e.getAttribute(r),{array:o,itemSize:l,normalized:c}=a,h=new o.constructor(n*l),f=new Lt(h,l,c);t.setAttribute(r,f)}if(e.getIndex()!==null){let r=n>65535?new Uint32Array(s):new Uint16Array(s);t.setIndex(new Lt(r,1))}this._geometryInitialized=!0}}_validateGeometry(e){let t=this.geometry;if(!!e.getIndex()!=!!t.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let n in t.attributes){if(!e.hasAttribute(n))throw new Error(`THREE.BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);let s=e.getAttribute(n),r=t.getAttribute(n);if(s.itemSize!==r.itemSize||s.normalized!==r.normalized)throw new Error(`THREE.BatchedMesh: Added geometry attribute "${n}" has an inconsistent itemSize or normalized value.`)}}validateInstanceId(e){let t=this._instanceInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${e}. Instance is either out of range or has been deleted.`)}validateGeometryId(e){let t=this._geometryInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${e}. Geometry is either out of range or has been deleted.`)}setCustomSort(e){return this.customSort=e,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wn);let e=this.boundingBox,t=this._instanceInfo;e.makeEmpty();for(let n=0,s=t.length;n<s;n++){if(t[n].active===!1)continue;let r=t[n].geometryIndex;this.getMatrixAt(n,ri),this.getBoundingBoxAt(r,Ah).applyMatrix4(ri),e.union(Ah)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xn);let e=this.boundingSphere,t=this._instanceInfo;e.makeEmpty();for(let n=0,s=t.length;n<s;n++){if(t[n].active===!1)continue;let r=t[n].geometryIndex;this.getMatrixAt(n,ri),this.getBoundingSphereAt(r,ji).applyMatrix4(ri),e.union(ji)}}addInstance(e){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");let n={visible:!0,active:!0,geometryIndex:e},s=null;this._availableInstanceIds.length>0?(s=Wp(this._availableInstanceIds),this._instanceInfo[s]=n):(s=this._instanceInfo.length,this._instanceInfo.push(n));let r=this._matricesTexture;ri.identity().toArray(r.image.data,s*16),r.needsUpdate=!0;let a=this._colorsTexture;return a&&(b_.toArray(a.image.data,s*4),a.needsUpdate=!0),this._visibilityChanged=!0,s}addGeometry(e,t=-1,n=-1){this._initializeGeometry(e),this._validateGeometry(e);let s={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},r=this._geometryInfo;s.vertexStart=this._nextVertexStart,s.reservedVertexCount=t===-1?e.getAttribute("position").count:t;let a=e.getIndex();if(a!==null&&(s.indexStart=this._nextIndexStart,s.reservedIndexCount=n===-1?a.count:n),s.indexStart!==-1&&s.indexStart+s.reservedIndexCount>this._maxIndexCount||s.vertexStart+s.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let l;return this._availableGeometryIds.length>0?(l=Wp(this._availableGeometryIds),r[l]=s):(l=this._geometryCount,this._geometryCount++,r.push(s)),this.setGeometryAt(l,e),this._nextIndexStart=s.indexStart+s.reservedIndexCount,this._nextVertexStart=s.vertexStart+s.reservedVertexCount,l}setGeometryAt(e,t){if(e>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(t);let n=this.geometry,s=n.getIndex()!==null,r=n.getIndex(),a=t.getIndex(),o=this._geometryInfo[e];if(s&&a.count>o.reservedIndexCount||t.attributes.position.count>o.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let l=o.vertexStart,c=o.reservedVertexCount;o.vertexCount=t.getAttribute("position").count;for(let h in n.attributes){let f=t.getAttribute(h),u=n.getAttribute(h);E_(f,u,l);let p=f.itemSize;for(let m=f.count,v=c;m<v;m++){let d=l+m;for(let _=0;_<p;_++)u.setComponent(d,_,0)}u.needsUpdate=!0,u.addUpdateRange(l*p,c*p)}if(s){let h=o.indexStart,f=o.reservedIndexCount;o.indexCount=t.getIndex().count;for(let u=0;u<a.count;u++)r.setX(h+u,l+a.getX(u));for(let u=a.count,p=f;u<p;u++)r.setX(h+u,l);r.needsUpdate=!0,r.addUpdateRange(h,o.reservedIndexCount)}return o.start=s?o.indexStart:o.vertexStart,o.count=s?o.indexCount:o.vertexCount,o.boundingBox=null,t.boundingBox!==null&&(o.boundingBox=t.boundingBox.clone()),o.boundingSphere=null,t.boundingSphere!==null&&(o.boundingSphere=t.boundingSphere.clone()),this._visibilityChanged=!0,e}deleteGeometry(e){let t=this._geometryInfo;if(e>=t.length||t[e].active===!1)return this;let n=this._instanceInfo;for(let s=0,r=n.length;s<r;s++)n[s].active&&n[s].geometryIndex===e&&this.deleteInstance(s);return t[e].active=!1,Hp(this._availableGeometryIds,e),this._visibilityChanged=!0,this}deleteInstance(e){return this.validateInstanceId(e),this._instanceInfo[e].active=!1,Hp(this._availableInstanceIds,e),this._visibilityChanged=!0,this}optimize(){let e=0,t=0,n=this._geometryInfo,s=n.map((a,o)=>o).sort((a,o)=>n[a].vertexStart-n[o].vertexStart),r=this.geometry;for(let a=0,o=n.length;a<o;a++){let l=s[a],c=n[l];if(c.active!==!1){if(r.index!==null){if(c.indexStart!==t){let{indexStart:h,vertexStart:f,reservedIndexCount:u}=c,p=r.index,m=p.array,v=e-f;for(let d=h;d<h+u;d++)m[d]=m[d]+v;p.array.copyWithin(t,h,h+u),p.addUpdateRange(t,u),p.needsUpdate=!0,c.indexStart=t}t+=c.reservedIndexCount}if(c.vertexStart!==e){let{vertexStart:h,reservedVertexCount:f}=c,u=r.attributes;for(let p in u){let m=u[p],{array:v,itemSize:d}=m;v.copyWithin(e*d,h*d,(h+f)*d),m.addUpdateRange(e*d,f*d),m.needsUpdate=!0}c.vertexStart=e}e+=c.reservedVertexCount,c.start=r.index?c.indexStart:c.vertexStart}}return this._nextIndexStart=t,this._nextVertexStart=e,this._visibilityChanged=!0,this}getBoundingBoxAt(e,t){if(e>=this._geometryCount)return null;let n=this.geometry,s=this._geometryInfo[e];if(s.boundingBox===null){let r=new wn,a=n.index,o=n.attributes.position;for(let l=s.start,c=s.start+s.count;l<c;l++){let h=l;a&&(h=a.getX(h)),r.expandByPoint(rd.fromBufferAttribute(o,h))}s.boundingBox=r}return t.copy(s.boundingBox),t}getBoundingSphereAt(e,t){if(e>=this._geometryCount)return null;let n=this.geometry,s=this._geometryInfo[e];if(s.boundingSphere===null){let r=new xn;this.getBoundingBoxAt(e,Ah),Ah.getCenter(r.center);let a=n.index,o=n.attributes.position,l=0;for(let c=s.start,h=s.start+s.count;c<h;c++){let f=c;a&&(f=a.getX(f)),rd.fromBufferAttribute(o,f),l=Math.max(l,r.center.distanceToSquared(rd))}r.radius=Math.sqrt(l),s.boundingSphere=r}return t.copy(s.boundingSphere),t}setMatrixAt(e,t){this.validateInstanceId(e);let n=this._matricesTexture,s=this._matricesTexture.image.data;return t.toArray(s,e*16),n.needsUpdate=!0,this}getMatrixAt(e,t){return this.validateInstanceId(e),t.fromArray(this._matricesTexture.image.data,e*16)}setColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null&&this._initColorsTexture(),t.toArray(this._colorsTexture.image.data,e*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null?t.isVector4?t.set(1,1,1,1):t.setRGB(1,1,1):t.fromArray(this._colorsTexture.image.data,e*4)}setVisibleAt(e,t){return this.validateInstanceId(e),this._instanceInfo[e].visible===t?this:(this._instanceInfo[e].visible=t,this._visibilityChanged=!0,this)}getVisibleAt(e){return this.validateInstanceId(e),this._instanceInfo[e].visible}setGeometryIdAt(e,t){return this.validateInstanceId(e),this.validateGeometryId(t),this._instanceInfo[e].geometryIndex=t,this._visibilityChanged=!0,this}getGeometryIdAt(e){return this.validateInstanceId(e),this._instanceInfo[e].geometryIndex}getGeometryRangeAt(e,t={}){this.validateGeometryId(e);let n=this._geometryInfo[e];return t.vertexStart=n.vertexStart,t.vertexCount=n.vertexCount,t.reservedVertexCount=n.reservedVertexCount,t.indexStart=n.indexStart,t.indexCount=n.indexCount,t.reservedIndexCount=n.reservedIndexCount,t.start=n.start,t.count=n.count,t}setInstanceCount(e){let t=this._availableInstanceIds,n=this._instanceInfo;for(t.sort(y_);t[t.length-1]===n.length-1;)n.pop(),t.pop();if(e<n.length)throw new Error(`THREE.BatchedMesh: Instance ids outside the range ${e} are being used. Cannot shrink instance count.`);let s=new Int32Array(e),r=new Int32Array(e);es(this._multiDrawCounts,s),es(this._multiDrawStarts,r),this._multiDrawCounts=s,this._multiDrawStarts=r;let a=new Int32Array(e),o=new Int32Array(e),l=new Int32Array(e);es(this._mergedDrawCounts,a),es(this._mergedDrawStarts,o),es(this._mergedDrawInstanceCounts,l),this._mergedDrawCounts=a,this._mergedDrawStarts=o,this._mergedDrawInstanceCounts=l,this._maxInstanceCount=e;let c=this._indirectTexture,h=this._matricesTexture,f=this._colorsTexture;c.dispose(),this._indirectTexture=this._createIndirectTexture(),es(c.image.data,this._indirectTexture.image.data),this._disposeIndirectTextures(),h.dispose(),this._initMatricesTexture(),es(h.image.data,this._matricesTexture.image.data),f&&(f.dispose(),this._initColorsTexture(),es(f.image.data,this._colorsTexture.image.data)),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null)}setGeometrySize(e,t){let n=[...this._geometryInfo].filter(o=>o.active);if(Math.max(...n.map(o=>o.vertexStart+o.reservedVertexCount))>e)throw new Error(`THREE.BatchedMesh: Geometry vertex values are being used outside the range ${e}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...n.map(l=>l.indexStart+l.reservedIndexCount))>t)throw new Error(`THREE.BatchedMesh: Geometry index values are being used outside the range ${t}. Cannot shrink further.`);let r=this.geometry;r.dispose(),this._maxVertexCount=e,this._maxIndexCount=t,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new yt,this._initializeGeometry(r));let a=this.geometry;r.index&&es(r.index.array,a.index.array);for(let o in r.attributes)es(r.attributes[o].array,a.attributes[o].array);this._visibilityChanged=!0}raycast(e,t){let n=this._instanceInfo,s=this._geometryInfo,r=this.matrixWorld,a=this.geometry;if(this.boundingSphere===null&&this.computeBoundingSphere(),ji.copy(this.boundingSphere),ji.applyMatrix4(r),e.ray.intersectsSphere(ji)!==!1){Wn.material=this.material,Wn.geometry.index=a.index,Wn.geometry.attributes=a.attributes,Wn.geometry.boundingBox===null&&(Wn.geometry.boundingBox=new wn),Wn.geometry.boundingSphere===null&&(Wn.geometry.boundingSphere=new xn);for(let o=0,l=n.length;o<l;o++){if(!n[o].visible||!n[o].active)continue;let c=n[o].geometryIndex,h=s[c];Wn.geometry.setDrawRange(h.start,h.count),this.getMatrixAt(o,Wn.matrixWorld).premultiply(r),this.getBoundingBoxAt(c,Wn.geometry.boundingBox),this.getBoundingSphereAt(c,Wn.geometry.boundingSphere),Wn.raycast(e,Eh);for(let f=0,u=Eh.length;f<u;f++){let p=Eh[f];p.object=this,p.batchId=o,t.push(p)}Eh.length=0}Wn.material=null,Wn.geometry.index=null,Wn.geometry.attributes={},Wn.geometry.setDrawRange(0,1/0)}}copy(e,t){return super.copy(e,t),this.geometry=e.geometry.clone(),this.perObjectFrustumCulled=e.perObjectFrustumCulled,this.sortObjects=e.sortObjects,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this.customSort=e.customSort,this._geometryInfo=e._geometryInfo.map(n=>({...n,boundingBox:n.boundingBox!==null?n.boundingBox.clone():null,boundingSphere:n.boundingSphere!==null?n.boundingSphere.clone():null})),this._instanceInfo=e._instanceInfo.map(n=>({...n})),this._availableInstanceIds=e._availableInstanceIds.slice(),this._availableGeometryIds=e._availableGeometryIds.slice(),this._nextIndexStart=e._nextIndexStart,this._nextVertexStart=e._nextVertexStart,this._geometryCount=e._geometryCount,this._visibilityChanged=!0,this._maxInstanceCount=e._maxInstanceCount,this._maxVertexCount=e._maxVertexCount,this._maxIndexCount=e._maxIndexCount,this._geometryInitialized=e._geometryInitialized,this._multiDrawCounts=e._multiDrawCounts.slice(),this._multiDrawStarts=e._multiDrawStarts.slice(),this._multiDrawBytesPerElement=e._multiDrawBytesPerElement,this._mergedDrawCounts=e._mergedDrawCounts.slice(),this._mergedDrawStarts=e._mergedDrawStarts.slice(),this._mergedDrawInstanceCounts=e._mergedDrawInstanceCounts.slice(),this._multiDrawCount=e._multiDrawCount,this._mergedDrawCount=e._mergedDrawCount,this._indirectTexture=e._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=e._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),e._colorsTexture!==null?(this._colorsTexture=e._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()):this._colorsTexture=null,this}dispose(){super.dispose(),this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null),this._disposeIndirectTextures()}_disposeIndirectTextures(){for(let e of this._indirectTextures)e!==void 0&&e.dispose();this._indirectTextures=[]}_updateDrawParameters(e,t,n,s="multiDraw",r=this._indirectTexture){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let a=t.getIndex(),o=a===null?1:a.array.BYTES_PER_ELEMENT,l=1;n.wireframe&&(l=2,o=t.attributes.position.count>65535?4:2);let c=this._instanceInfo,h=this._multiDrawStarts,f=this._multiDrawCounts,u=this._mergedDrawStarts,p=this._mergedDrawCounts,m=this._mergedDrawInstanceCounts,v=this._geometryInfo,d=this.perObjectFrustumCulled,_=r.image.data,w=e.isArrayCamera?T_:w_;d&&(e.isArrayCamera?w.setFromArrayCamera(e):(ri.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse).multiply(this.matrixWorld),w.setFromProjectionMatrix(ri,e.coordinateSystem,e.reversedDepth)));let E=0,b=0;if(this.sortObjects){ri.copy(this.matrixWorld).invert(),Sm.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ri),bm.set(0,0,-1).transformDirection(e.matrixWorld).transformDirection(ri);for(let x=0,T=c.length;x<T;x++)if(c[x].visible&&c[x].active){let I=c[x].geometryIndex;this.getMatrixAt(x,ri),this.getBoundingSphereAt(I,ji).applyMatrix4(ri);let M=!1;if(d&&(M=!w.intersectsSphere(ji)),!M){let U=v[I],P=A_.subVectors(ji.center,Sm).dot(bm);ad.push(U.start,U.count,P,x)}}let C=ad.list,y=this.customSort;y===null?C.sort(n.transparent?S_:M_):y.call(this,C,e);for(let x=0,T=C.length;x<T;x++){let I=C[x],M=I.start*o*l,U=I.count*l;s==="merged"?b>0&&u[b-1]===M&&p[b-1]===U?m[b-1]++:(u[b]=M,p[b]=U,m[b]=1,b++):(h[E]=M,f[E]=U),_[E]=I.index,E++}ad.reset()}else for(let C=0,y=c.length;C<y;C++)if(c[C].visible&&c[C].active){let x=c[C].geometryIndex,T=!1;if(d&&(this.getMatrixAt(C,ri),this.getBoundingSphereAt(x,ji).applyMatrix4(ri),T=!w.intersectsSphere(ji)),!T){let I=v[x],M=I.start*o*l,U=I.count*l;s==="merged"?b>0&&u[b-1]===M&&p[b-1]===U?m[b-1]++:(u[b]=M,p[b]=U,m[b]=1,b++):(h[E]=M,f[E]=U),_[E]=C,E++}}r.needsUpdate=!0,this._multiDrawCount=E,this._mergedDrawCount=b,this._multiDrawBytesPerElement=o,this._visibilityChanged=!1}onBeforeRender(e,t,n,s,r){e.isWebGPURenderer===!0?(this._visibilityChanged||this.perObjectFrustumCulled||this.sortObjects)&&(this._indirectTexture.needsUpdate=!0):this._updateDrawParameters(n,s,r)}onBeforeShadow(e,t,n,s,r,a){e.isWebGPURenderer!==!0&&this._updateDrawParameters(s,r,a)}},Pn=class extends _n{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Re(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},su=new Y,ru=new Y,wm=new gt,Wo=new Es,Ch=new xn,od=new Y,Tm=new Y,Gi=class extends Ht{constructor(e=new yt,t=new Pn){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)su.fromBufferAttribute(t,s-1),ru.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=su.distanceTo(ru);e.setAttribute("lineDistance",new Ke(n,1))}else tt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ch.copy(n.boundingSphere),Ch.applyMatrix4(s),Ch.radius+=r,e.ray.intersectsSphere(Ch)===!1)return;wm.copy(s).invert(),Wo.copy(e.ray).applyMatrix4(wm);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let p=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let v=p,d=m-1;v<d;v+=c){let _=h.getX(v),w=h.getX(v+1),E=Rh(this,e,Wo,l,_,w,v);E&&t.push(E)}if(this.isLineLoop){let v=h.getX(m-1),d=h.getX(p),_=Rh(this,e,Wo,l,v,d,m-1);_&&t.push(_)}}else{let p=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let v=p,d=m-1;v<d;v+=c){let _=Rh(this,e,Wo,l,v,v+1,v);_&&t.push(_)}if(this.isLineLoop){let v=Rh(this,e,Wo,l,m-1,p,m-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Rh(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(su.fromBufferAttribute(o,s),ru.fromBufferAttribute(o,r),t.distanceSqToSegment(su,ru,od,Tm)>n)return;od.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(od);if(!(c<e.near||c>e.far))return{distance:c,point:Tm.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Am=new Y,Em=new Y,gi=class extends Gi{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Am.fromBufferAttribute(t,s),Em.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Am.distanceTo(Em);e.setAttribute("lineDistance",new Ke(n,1))}else tt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},fl=class extends Gi{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Ha=class extends _n{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Re(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Cm=new gt,yd=new Es,Ph=new xn,Ih=new Y,zr=class extends Ht{constructor(e=new yt,t=new Ha){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ph.copy(n.boundingSphere),Ph.applyMatrix4(s),Ph.radius+=r,e.ray.intersectsSphere(Ph)===!1)return;Cm.copy(s).invert(),yd.copy(e.ray).applyMatrix4(Cm);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let m=u,v=p;m<v;m++){let d=c.getX(m);Ih.fromBufferAttribute(f,d),Rm(Ih,d,l,s,e,t,this)}}else{let u=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let m=u,v=p;m<v;m++)Ih.fromBufferAttribute(f,m),Rm(Ih,m,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Rm(i,e,t,n,s,r,a){let o=yd.distanceSqToPoint(i);if(o<t){let l=new Y;yd.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var dl=class extends hn{constructor(e,t,n,s,r=$t,a=$t,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let h=this;function f(){h.needsUpdate=!0,h._requestVideoFrameCallbackId=e.requestVideoFrameCallback(f)}"requestVideoFrameCallback"in e&&(this._requestVideoFrameCallbackId=e.requestVideoFrameCallback(f))}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&(this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),this._requestVideoFrameCallbackId=0),super.dispose()}},au=class extends dl{constructor(e,t,n,s,r,a,o,l){super({},e,t,n,s,r,a,o,l),this.isVideoFrameTexture=!0}update(){}clone(){return new this.constructor().copy(this)}setFrame(e){this.image=e,this.needsUpdate=!0}},ou=class extends hn{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=Yt,this.minFilter=Yt,this.generateMipmaps=!1,this.needsUpdate=!0}copy(e){return super.copy(e),this.source=new mi(Object.assign({},e.image)),this}},kr=class extends hn{constructor(e=[],t,n,s,r,a,o,l,c,h,f,u){super(null,a,o,l,c,h,s,r,f,u),this.isCompressedTexture=!0,this.image={width:t,height:n},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}},lu=class extends kr{constructor(e,t,n,s,r,a){super(e,t,n,r,a),this.isCompressedArrayTexture=!0,this.image.depth=s,this.wrapR=$n,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},cu=class extends kr{constructor(e,t,n){super(void 0,e[0].width,e[0].height,t,n,Ci),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=e}},sr=class extends hn{constructor(e=[],t=Ci,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},is=class extends hn{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},hu=class extends hn{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isHTMLTexture=!0,this.generateMipmaps=!1,this.needsUpdate=!0;let h=e?e.parentNode:null;h!==null&&"requestPaint"in h&&(h.onpaint=()=>{this.needsUpdate=!0},h.requestPaint())}dispose(){let e=this.image?this.image.parentNode:null;e!==null&&"onpaint"in e&&(e.onpaint=null),super.dispose()}},ss=class extends hn{constructor(e,t,n=_i,s,r,a,o=Yt,l=Yt,c,h=zi,f=1){if(h!==zi&&h!==Yi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:f};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new mi(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Wa=class extends ss{constructor(e,t=_i,n=Ci,s,r,a=Yt,o=Yt,l,c=zi){let h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Xa=class extends hn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},yn=class i extends yt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,p=0;m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,s,a,2),m("x","z","y",1,-1,e,n,-t,s,a,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ke(c,3)),this.setAttribute("normal",new Ke(h,3)),this.setAttribute("uv",new Ke(f,2));function m(v,d,_,w,E,b,C,y,x,T,I){let M=b/x,U=C/T,P=b/2,k=C/2,X=y/2,V=x+1,j=T+1,q=0,D=0,F=new Y;for(let J=0;J<j;J++){let ne=J*U-k;for(let ae=0;ae<V;ae++){let pe=ae*M-P;F[v]=pe*w,F[d]=ne*E,F[_]=X,c.push(F.x,F.y,F.z),F[v]=0,F[d]=0,F[_]=y>0?1:-1,h.push(F.x,F.y,F.z),f.push(ae/x),f.push(1-J/T),q+=1}}for(let J=0;J<T;J++)for(let ne=0;ne<x;ne++){let ae=u+ne+V*J,pe=u+ne+V*(J+1),ee=u+(ne+1)+V*(J+1),Me=u+(ne+1)+V*J;l.push(ae,pe,Me),l.push(pe,ee,Me),D+=6}o.addGroup(p,D,I),p+=D,u+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Cs=class i extends yt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=t/2,f=Math.PI/2*e,u=t,p=2*f+u,m=n*2+r,v=s+1,d=new Y,_=new Y;for(let w=0;w<=m;w++){let E=0,b=0,C=0,y=0;if(w<=n){let I=w/n,M=I*Math.PI/2;b=-h-e*Math.cos(M),C=e*Math.sin(M),y=-e*Math.cos(M),E=I*f}else if(w<=n+r){let I=(w-n)/r;b=-h+I*t,C=e,y=0,E=f+I*u}else{let I=(w-n-r)/n,M=I*Math.PI/2;b=h+e*Math.sin(M),C=e*Math.cos(M),y=e*Math.sin(M),E=f+u+I*f}let x=Math.max(0,Math.min(1,E/p)),T=0;w===0?T=-.5/s:w===m&&(T=.5/s);for(let I=0;I<=s;I++){let M=I/s,U=M*Math.PI*2,P=Math.sin(U),k=Math.cos(U);_.x=-C*k,_.y=b,_.z=C*P,o.push(_.x,_.y,_.z),d.set(-C*k,y,C*P),d.normalize(),l.push(d.x,d.y,d.z),c.push(M+T,x)}if(w>0){let I=(w-1)*v;for(let M=0;M<s;M++){let U=I+M,P=I+M+1,k=w*v+M,X=w*v+M+1;a.push(U,P,k),a.push(P,X,k)}}}this.setIndex(a),this.setAttribute("position",new Ke(o,3)),this.setAttribute("normal",new Ke(l,3)),this.setAttribute("uv",new Ke(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Gr=class i extends yt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new Y,h=new Ae;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=t;f++,u+=3){let p=n+f/t*s;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,l.push(h.x,h.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Ke(a,3)),this.setAttribute("normal",new Ke(o,3)),this.setAttribute("uv",new Ke(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ti=class i extends yt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],p=[],m=0,v=[],d=n/2,_=0;w(),a===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new Ke(f,3)),this.setAttribute("normal",new Ke(u,3)),this.setAttribute("uv",new Ke(p,2));function w(){let b=new Y,C=new Y,y=0,x=(t-e)/n;for(let T=0;T<=r;T++){let I=[],M=T/r,U=M*(t-e)+e;for(let P=0;P<=s;P++){let k=P/s,X=k*l+o,V=Math.sin(X),j=Math.cos(X);C.x=U*V,C.y=-M*n+d,C.z=U*j,f.push(C.x,C.y,C.z),b.set(V,x,j).normalize(),u.push(b.x,b.y,b.z),p.push(k,1-M),I.push(m++)}v.push(I)}for(let T=0;T<s;T++)for(let I=0;I<r;I++){let M=v[I][T],U=v[I+1][T],P=v[I+1][T+1],k=v[I][T+1];(e>0||I!==0)&&(h.push(M,U,k),y+=3),(t>0||I!==r-1)&&(h.push(U,P,k),y+=3)}c.addGroup(_,y,0),_+=y}function E(b){let C=m,y=new Ae,x=new Y,T=0,I=b===!0?e:t,M=b===!0?1:-1;for(let P=1;P<=s;P++)f.push(0,d*M,0),u.push(0,M,0),p.push(.5,.5),m++;let U=m;for(let P=0;P<=s;P++){let X=P/s*l+o,V=Math.cos(X),j=Math.sin(X);x.x=I*j,x.y=d*M,x.z=I*V,f.push(x.x,x.y,x.z),u.push(0,M,0),y.x=V*.5+.5,y.y=j*.5*M+.5,p.push(y.x,y.y),m++}for(let P=0;P<s;P++){let k=C+P,X=U+P;b===!0?h.push(X,X+1,k):h.push(X+1,X,k),T+=3}c.addGroup(_,T,b===!0?1:2),_+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},rr=class i extends Ti{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Rs=class i extends yt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new Ke(r,3)),this.setAttribute("normal",new Ke(r.slice(),3)),this.setAttribute("uv",new Ke(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(w){let E=new Y,b=new Y,C=new Y;for(let y=0;y<t.length;y+=3)p(t[y+0],E),p(t[y+1],b),p(t[y+2],C),l(E,b,C,w)}function l(w,E,b,C){let y=C+1,x=[];for(let T=0;T<=y;T++){x[T]=[];let I=w.clone().lerp(b,T/y),M=E.clone().lerp(b,T/y),U=y-T;for(let P=0;P<=U;P++)P===0&&T===y?x[T][P]=I:x[T][P]=I.clone().lerp(M,P/U)}for(let T=0;T<y;T++)for(let I=0;I<2*(y-T)-1;I++){let M=Math.floor(I/2);I%2===0?(u(x[T][M+1]),u(x[T+1][M]),u(x[T][M])):(u(x[T][M+1]),u(x[T+1][M+1]),u(x[T+1][M]))}}function c(w){let E=new Y;for(let b=0;b<r.length;b+=3)E.x=r[b+0],E.y=r[b+1],E.z=r[b+2],E.normalize().multiplyScalar(w),r[b+0]=E.x,r[b+1]=E.y,r[b+2]=E.z}function h(){let w=new Y;for(let E=0;E<r.length;E+=3){w.x=r[E+0],w.y=r[E+1],w.z=r[E+2];let b=d(w)/2/Math.PI+.5,C=_(w)/Math.PI+.5;a.push(b,1-C)}m(),f()}function f(){for(let w=0;w<a.length;w+=6){let E=a[w+0],b=a[w+2],C=a[w+4],y=Math.max(E,b,C),x=Math.min(E,b,C);y>.9&&x<.1&&(E<.2&&(a[w+0]+=1),b<.2&&(a[w+2]+=1),C<.2&&(a[w+4]+=1))}}function u(w){r.push(w.x,w.y,w.z)}function p(w,E){let b=w*3;E.x=e[b+0],E.y=e[b+1],E.z=e[b+2]}function m(){let w=new Y,E=new Y,b=new Y,C=new Y,y=new Ae,x=new Ae,T=new Ae;for(let I=0,M=0;I<r.length;I+=9,M+=6){w.set(r[I+0],r[I+1],r[I+2]),E.set(r[I+3],r[I+4],r[I+5]),b.set(r[I+6],r[I+7],r[I+8]),y.set(a[M+0],a[M+1]),x.set(a[M+2],a[M+3]),T.set(a[M+4],a[M+5]),C.copy(w).add(E).add(b).divideScalar(3);let U=d(C);v(y,M+0,w,U),v(x,M+2,E,U),v(T,M+4,b,U)}}function v(w,E,b,C){C<0&&w.x===1&&(a[E]=w.x-1),b.x===0&&b.z===0&&(a[E]=C/2/Math.PI+.5)}function d(w){return Math.atan2(w.z,-w.x)}function _(w){return Math.atan2(-w.y,Math.sqrt(w.x*w.x+w.z*w.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},pl=class i extends Rs{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Lh=new Y,Dh=new Y,ld=new Y,Nh=new er,ml=class extends yt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(Ir*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],f=new Array(3),u=new Map,p=[];for(let m=0;m<l;m+=3){a?(c[0]=a.getX(m),c[1]=a.getX(m+1),c[2]=a.getX(m+2)):(c[0]=m,c[1]=m+1,c[2]=m+2);let{a:v,b:d,c:_}=Nh;if(v.fromBufferAttribute(o,c[0]),d.fromBufferAttribute(o,c[1]),_.fromBufferAttribute(o,c[2]),Nh.getNormal(ld),f[0]=`${Math.round(v.x*s)},${Math.round(v.y*s)},${Math.round(v.z*s)}`,f[1]=`${Math.round(d.x*s)},${Math.round(d.y*s)},${Math.round(d.z*s)}`,f[2]=`${Math.round(_.x*s)},${Math.round(_.y*s)},${Math.round(_.z*s)}`,!(f[0]===f[1]||f[1]===f[2]||f[2]===f[0]))for(let w=0;w<3;w++){let E=(w+1)%3,b=f[w],C=f[E],y=Nh[h[w]],x=Nh[h[E]],T=`${b}_${C}`,I=`${C}_${b}`,M=u.get(I);M?(ld.dot(M.normal)<=r&&(p.push(y.x,y.y,y.z),p.push(x.x,x.y,x.z)),u.set(I,null)):u.has(T)||u.set(T,{index0:c[w],index1:c[E],normal:ld.clone()})}}for(let m of u.values())if(m){let{index0:v,index1:d}=m;Lh.fromBufferAttribute(o,v),Dh.fromBufferAttribute(o,d),p.push(Lh.x,Lh.y,Lh.z),p.push(Dh.x,Dh.y,Dh.z)}this.setAttribute("position",new Ke(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},ci=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){tt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,p=(a-h)/u;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Ae:new Y);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new Y,s=[],r=[],a=[],o=new Y,l=new gt;for(let p=0;p<=e;p++){let m=p/e;s[p]=this.getTangentAt(m,new Y)}r[0]=new Y,a[0]=new Y;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(St(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,m))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(St(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],p*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Vr=class extends ci{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Ae){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,p=c-this.aY;l=u*h-p*f+this.aX,c=u*f+p*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},gl=class extends Vr{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function vp(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+f)+(l-o)/f;u*=h,p*=h,s(a,o,u,p)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Pm=new Y,Im=new Y,cd=new vp,hd=new vp,ud=new vp,xl=class extends ci{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new Y){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Im.subVectors(s[0],s[1]).add(s[0]),c=Im);let f=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Pm.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Pm),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(f),p),v=Math.pow(f.distanceToSquared(u),p),d=Math.pow(u.distanceToSquared(h),p);v<1e-4&&(v=1),m<1e-4&&(m=v),d<1e-4&&(d=v),cd.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,m,v,d),hd.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,m,v,d),ud.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,m,v,d)}else this.curveType==="catmullrom"&&(cd.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),hd.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),ud.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(cd.calc(l),hd.calc(l),ud.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Y().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Lm(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function C_(i,e){let t=1-i;return t*t*e}function R_(i,e){return 2*(1-i)*i*e}function P_(i,e){return i*i*e}function Jo(i,e,t,n){return C_(i,e)+R_(i,t)+P_(i,n)}function I_(i,e){let t=1-i;return t*t*t*e}function L_(i,e){let t=1-i;return 3*t*t*i*e}function D_(i,e){return 3*(1-i)*i*i*e}function N_(i,e){return i*i*i*e}function $o(i,e,t,n,s){return I_(i,e)+L_(i,t)+D_(i,n)+N_(i,s)}var qa=class extends ci{constructor(e=new Ae,t=new Ae,n=new Ae,s=new Ae){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ae){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set($o(e,s.x,r.x,a.x,o.x),$o(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},_l=class extends ci{constructor(e=new Y,t=new Y,n=new Y,s=new Y){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Y){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set($o(e,s.x,r.x,a.x,o.x),$o(e,s.y,r.y,a.y,o.y),$o(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ya=class extends ci{constructor(e=new Ae,t=new Ae){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ae){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vl=class extends ci{constructor(e=new Y,t=new Y){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new Y){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Y){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Za=class extends ci{constructor(e=new Ae,t=new Ae,n=new Ae){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ae){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Jo(e,s.x,r.x,a.x),Jo(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ja=class extends ci{constructor(e=new Y,t=new Y,n=new Y){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Y){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Jo(e,s.x,r.x,a.x),Jo(e,s.y,r.y,a.y),Jo(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$a=class extends ci{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ae){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(Lm(o,l.x,c.x,h.x,f.x),Lm(o,l.y,c.y,h.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Ae().fromArray(s))}return this}},uu=Object.freeze({__proto__:null,ArcCurve:gl,CatmullRomCurve3:xl,CubicBezierCurve:qa,CubicBezierCurve3:_l,EllipseCurve:Vr,LineCurve:Ya,LineCurve3:vl,QuadraticBezierCurve:Za,QuadraticBezierCurve3:Ja,SplineCurve:$a}),yl=class extends ci{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new uu[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new uu[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},rs=class extends yl{constructor(e){super(),this.type="Path",this.currentPoint=new Ae,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ya(this.currentPoint.clone(),new Ae(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Za(this.currentPoint.clone(),new Ae(e,t),new Ae(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new qa(this.currentPoint.clone(),new Ae(e,t),new Ae(n,s),new Ae(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new $a(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new Vr(e,t,n,s,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},On=class extends rs{constructor(e){super(e),this.uuid=Pi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new rs().fromJSON(s))}return this}};function U_(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=lg(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=k_(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let h=o,f=l;for(let u=t;u<s;u+=t){let p=i[u],m=i[u+1];p<o&&(o=p),m<l&&(l=m),p>h&&(h=p),m>f&&(f=m)}c=Math.max(h-o,f-l),c=c!==0?32767/c:0}return Ml(r,a,t,o,l,c,0),a}function lg(i,e,t,n,s){let r;if(s===K_(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Dm(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Dm(a/n|0,i[a],i[a+1],r);return r&&Ka(r,r.next)&&(bl(r),r=r.next),r}function Hr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Ka(t,t.next)||an(t.prev,t,t.next)===0)){if(bl(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ml(i,e,t,n,s,r,a){if(!i)return;!a&&r&&X_(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?O_(i,n,s,r):F_(i)){e.push(l.i,i.i,c.i),bl(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=B_(Hr(i),e),Ml(i,e,t,n,s,r,2)):a===2&&z_(i,e,t,n,s,r):Ml(Hr(i),e,t,n,s,r,1);break}}}function F_(i){let e=i.prev,t=i,n=i.next;if(an(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),f=Math.min(o,l,c),u=Math.max(s,r,a),p=Math.max(o,l,c),m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=u&&m.y>=f&&m.y<=p&&Xo(s,o,r,l,a,c,m.x,m.y)&&an(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function O_(i,e,t,n){let s=i.prev,r=i,a=i.next;if(an(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,f=r.y,u=a.y,p=Math.min(o,l,c),m=Math.min(h,f,u),v=Math.max(o,l,c),d=Math.max(h,f,u),_=Md(p,m,e,t,n),w=Md(v,d,e,t,n),E=i.prevZ,b=i.nextZ;for(;E&&E.z>=_&&b&&b.z<=w;){if(E.x>=p&&E.x<=v&&E.y>=m&&E.y<=d&&E!==s&&E!==a&&Xo(o,h,l,f,c,u,E.x,E.y)&&an(E.prev,E,E.next)>=0||(E=E.prevZ,b.x>=p&&b.x<=v&&b.y>=m&&b.y<=d&&b!==s&&b!==a&&Xo(o,h,l,f,c,u,b.x,b.y)&&an(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;E&&E.z>=_;){if(E.x>=p&&E.x<=v&&E.y>=m&&E.y<=d&&E!==s&&E!==a&&Xo(o,h,l,f,c,u,E.x,E.y)&&an(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;b&&b.z<=w;){if(b.x>=p&&b.x<=v&&b.y>=m&&b.y<=d&&b!==s&&b!==a&&Xo(o,h,l,f,c,u,b.x,b.y)&&an(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function B_(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Ka(n,s)&&hg(n,t,t.next,s)&&Sl(n,s)&&Sl(s,n)&&(e.push(n.i,t.i,s.i),bl(t),bl(t.next),t=i=s),t=t.next}while(t!==i);return Hr(t)}function z_(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Z_(a,o)){let l=ug(a,o);a=Hr(a,a.next),l=Hr(l,l.next),Ml(a,e,t,n,s,r,0),Ml(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function k_(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=lg(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Y_(c))}s.sort(G_);for(let r=0;r<s.length;r++)t=V_(s[r],t);return t}function G_(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function V_(i,e){let t=H_(i,e);if(!t)return e;let n=ug(t,i);return Hr(n,n.next),Hr(t,t.next)}function H_(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(Ka(i,t))return t;do{if(Ka(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>r&&(r=f,a=t.x<t.next.x?t:t.next,f===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&cg(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let f=Math.abs(s-t.y)/(n-t.x);Sl(t,i)&&(f<h||f===h&&(t.x>a.x||t.x===a.x&&W_(a,t)))&&(a=t,h=f)}t=t.next}while(t!==o);return a}function W_(i,e){return an(i.prev,i,e.prev)<0&&an(e.next,i,i.next)<0}function X_(i,e,t,n){let s=i;do s.z===0&&(s.z=Md(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,q_(s)}function q_(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Md(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Y_(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function cg(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Xo(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&cg(i,e,t,n,s,r,a,o)}function Z_(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!J_(i,e)&&(Sl(i,e)&&Sl(e,i)&&$_(i,e)&&(an(i.prev,i,e.prev)||an(i,e.prev,e))||Ka(i,e)&&an(i.prev,i,i.next)>0&&an(e.prev,e,e.next)>0)}function an(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ka(i,e){return i.x===e.x&&i.y===e.y}function hg(i,e,t,n){let s=Fh(an(i,e,t)),r=Fh(an(i,e,n)),a=Fh(an(t,n,i)),o=Fh(an(t,n,e));return!!(s!==r&&a!==o||s===0&&Uh(i,t,e)||r===0&&Uh(i,n,e)||a===0&&Uh(t,i,n)||o===0&&Uh(t,e,n))}function Uh(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Fh(i){return i>0?1:i<0?-1:0}function J_(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&hg(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Sl(i,e){return an(i.prev,i,i.next)<0?an(i,e,i.next)>=0&&an(i,i.prev,e)>=0:an(i,e,i.prev)<0||an(i,i.next,e)<0}function $_(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function ug(i,e){let t=Sd(i.i,i.x,i.y),n=Sd(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Dm(i,e,t,n){let s=Sd(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function bl(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Sd(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function K_(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var bd=class{static triangulate(e,t,n=2){return U_(e,t,n)}},bi=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Nm(e),Um(n,e);let a=e.length;t.forEach(Nm);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Um(n,t[l]);let o=bd.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Nm(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Um(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var hi=class i extends yt{constructor(e=new On([new Ae(.5,.5),new Ae(-.5,.5),new Ae(-.5,-.5),new Ae(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new Ke(s,3)),this.setAttribute("uv",new Ke(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:p-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,d=t.bevelSegments!==void 0?t.bevelSegments:3,_=t.extrudePath,w=t.UVGenerator!==void 0?t.UVGenerator:Q_,E,b=!1,C,y,x,T;if(_){E=_.getSpacedPoints(h),b=!0,u=!1;let ve=_.isCatmullRomCurve3?_.closed:!1;C=_.computeFrenetFrames(h,ve),y=new Y,x=new Y,T=new Y}u||(d=0,p=0,m=0,v=0);let I=o.extractPoints(c),M=I.shape,U=I.holes;!bi.isClockWise(M)&&(M=M.reverse());for(let ve=0,Ne=U.length;ve<Ne;ve++){let fe=U[ve];bi.isClockWise(fe)&&(U[ve]=fe.reverse())}function k(ve){let fe=10000000000000001e-36,se=ve[0];for(let le=1;le<=ve.length;le++){let oe=le%ve.length,me=ve[oe],Ie=me.x-se.x,ze=me.y-se.y,Ue=Ie*Ie+ze*ze,Q=Math.max(Math.abs(me.x),Math.abs(me.y),Math.abs(se.x),Math.abs(se.y)),et=fe*Q*Q;if(Ue<=et){ve.splice(oe,1),le--;continue}se=me}}k(M),U.forEach(k);let X=U.length,V=M;for(let ve=0;ve<X;ve++){let Ne=U[ve];M=M.concat(Ne)}function j(ve,Ne,fe){return Ne||ft("ExtrudeGeometry: vec does not exist"),ve.clone().addScaledVector(Ne,fe)}let q=M.length;function D(ve,Ne,fe){let se,le,oe,me=ve.x-Ne.x,Ie=ve.y-Ne.y,ze=fe.x-ve.x,Ue=fe.y-ve.y,Q=me*me+Ie*Ie,et=me*Ue-Ie*ze;if(Math.abs(et)>Number.EPSILON){let Ve=Math.sqrt(Q),Oe=Math.sqrt(ze*ze+Ue*Ue),Se=Ne.x-Ie/Ve,mt=Ne.y+me/Ve,$e=fe.x-Ue/Oe,rt=fe.y+ze/Oe,Z=(($e-Se)*Ue-(rt-mt)*ze)/(me*Ue-Ie*ze);se=Se+me*Z-ve.x,le=mt+Ie*Z-ve.y;let z=se*se+le*le;if(z<=2)return new Ae(se,le);oe=Math.sqrt(z/2)}else{let Ve=!1;me>Number.EPSILON?ze>Number.EPSILON&&(Ve=!0):me<-Number.EPSILON?ze<-Number.EPSILON&&(Ve=!0):Math.sign(Ie)===Math.sign(Ue)&&(Ve=!0),Ve?(se=-Ie,le=me,oe=Math.sqrt(Q)):(se=me,le=Ie,oe=Math.sqrt(Q/2))}return new Ae(se/oe,le/oe)}let F=[];for(let ve=0,Ne=V.length,fe=Ne-1,se=ve+1;ve<Ne;ve++,fe++,se++)fe===Ne&&(fe=0),se===Ne&&(se=0),F[ve]=D(V[ve],V[fe],V[se]);let J=[],ne,ae=F.concat();for(let ve=0,Ne=X;ve<Ne;ve++){let fe=U[ve];ne=[];for(let se=0,le=fe.length,oe=le-1,me=se+1;se<le;se++,oe++,me++)oe===le&&(oe=0),me===le&&(me=0),ne[se]=D(fe[se],fe[oe],fe[me]);J.push(ne),ae=ae.concat(ne)}let pe;if(d===0)pe=bi.triangulateShape(V,U);else{let ve=[],Ne=[];for(let fe=0;fe<d;fe++){let se=fe/d,le=p*Math.cos(se*Math.PI/2),oe=m*Math.sin(se*Math.PI/2)+v;for(let me=0,Ie=V.length;me<Ie;me++){let ze=j(V[me],F[me],oe);Ee(ze.x,ze.y,-le),se===0&&ve.push(ze)}for(let me=0,Ie=X;me<Ie;me++){let ze=U[me];ne=J[me];let Ue=[];for(let Q=0,et=ze.length;Q<et;Q++){let Ve=j(ze[Q],ne[Q],oe);Ee(Ve.x,Ve.y,-le),se===0&&Ue.push(Ve)}se===0&&Ne.push(Ue)}}pe=bi.triangulateShape(ve,Ne)}let ee=pe.length,Me=m+v;for(let ve=0;ve<q;ve++){let Ne=u?j(M[ve],ae[ve],Me):M[ve];b?(x.copy(C.normals[0]).multiplyScalar(Ne.x),y.copy(C.binormals[0]).multiplyScalar(Ne.y),T.copy(E[0]).add(x).add(y),Ee(T.x,T.y,T.z)):Ee(Ne.x,Ne.y,0)}for(let ve=1;ve<=h;ve++)for(let Ne=0;Ne<q;Ne++){let fe=u?j(M[Ne],ae[Ne],Me):M[Ne];b?(x.copy(C.normals[ve]).multiplyScalar(fe.x),y.copy(C.binormals[ve]).multiplyScalar(fe.y),T.copy(E[ve]).add(x).add(y),Ee(T.x,T.y,T.z)):Ee(fe.x,fe.y,f/h*ve)}for(let ve=d-1;ve>=0;ve--){let Ne=ve/d,fe=p*Math.cos(Ne*Math.PI/2),se=m*Math.sin(Ne*Math.PI/2)+v;for(let le=0,oe=V.length;le<oe;le++){let me=j(V[le],F[le],se);Ee(me.x,me.y,f+fe)}for(let le=0,oe=U.length;le<oe;le++){let me=U[le];ne=J[le];for(let Ie=0,ze=me.length;Ie<ze;Ie++){let Ue=j(me[Ie],ne[Ie],se);b?Ee(Ue.x,Ue.y+E[h-1].y,E[h-1].x+fe):Ee(Ue.x,Ue.y,f+fe)}}}De(),Ce();function De(){let ve=s.length/3;if(u){let Ne=0,fe=q*Ne;for(let se=0;se<ee;se++){let le=pe[se];qe(le[2]+fe,le[1]+fe,le[0]+fe)}Ne=h+d*2,fe=q*Ne;for(let se=0;se<ee;se++){let le=pe[se];qe(le[0]+fe,le[1]+fe,le[2]+fe)}}else{for(let Ne=0;Ne<ee;Ne++){let fe=pe[Ne];qe(fe[2],fe[1],fe[0])}for(let Ne=0;Ne<ee;Ne++){let fe=pe[Ne];qe(fe[0]+q*h,fe[1]+q*h,fe[2]+q*h)}}n.addGroup(ve,s.length/3-ve,0)}function Ce(){let ve=s.length/3,Ne=0;ie(V,Ne),Ne+=V.length;for(let fe=0,se=U.length;fe<se;fe++){let le=U[fe];ie(le,Ne),Ne+=le.length}n.addGroup(ve,s.length/3-ve,1)}function ie(ve,Ne){let fe=ve.length;for(;--fe>=0;){let se=fe,le=fe-1;le<0&&(le=ve.length-1);for(let oe=0,me=h+d*2;oe<me;oe++){let Ie=q*oe,ze=q*(oe+1),Ue=Ne+se+Ie,Q=Ne+le+Ie,et=Ne+le+ze,Ve=Ne+se+ze;Be(Ue,Q,et,Ve)}}}function Ee(ve,Ne,fe){l.push(ve),l.push(Ne),l.push(fe)}function qe(ve,Ne,fe){Ze(ve),Ze(Ne),Ze(fe);let se=s.length/3,le=w.generateTopUV(n,s,se-3,se-2,se-1);Je(le[0]),Je(le[1]),Je(le[2])}function Be(ve,Ne,fe,se){Ze(ve),Ze(Ne),Ze(se),Ze(Ne),Ze(fe),Ze(se);let le=s.length/3,oe=w.generateSideWallUV(n,s,le-6,le-3,le-2,le-1);Je(oe[0]),Je(oe[1]),Je(oe[3]),Je(oe[1]),Je(oe[2]),Je(oe[3])}function Ze(ve){s.push(l[ve*3+0]),s.push(l[ve*3+1]),s.push(l[ve*3+2])}function Je(ve){r.push(ve.x),r.push(ve.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return j_(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new uu[s.type]().fromJSON(s)),new i(n,e.options)}},Q_={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new Ae(r,a),new Ae(o,l),new Ae(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],f=e[n*3+2],u=e[s*3],p=e[s*3+1],m=e[s*3+2],v=e[r*3],d=e[r*3+1],_=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new Ae(a,1-l),new Ae(c,1-f),new Ae(u,1-m),new Ae(v,1-_)]:[new Ae(o,1-l),new Ae(h,1-f),new Ae(p,1-m),new Ae(d,1-_)]}};function j_(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Vi=class i extends Rs{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Ps=class i extends yt{constructor(e=[new Ae(0,-.5),new Ae(.5,0),new Ae(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=St(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,f=new Y,u=new Ae,p=new Y,m=new Y,v=new Y,d=0,_=0;for(let w=0;w<=e.length-1;w++)switch(w){case 0:d=e[w+1].x-e[w].x,_=e[w+1].y-e[w].y,p.x=_*1,p.y=-d,p.z=_*0,v.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:d=e[w+1].x-e[w].x,_=e[w+1].y-e[w].y,p.x=_*1,p.y=-d,p.z=_*0,m.copy(p),p.x+=v.x,p.y+=v.y,p.z+=v.z,p.normalize(),l.push(p.x,p.y,p.z),v.copy(m)}for(let w=0;w<=t;w++){let E=n+w*h*s,b=Math.sin(E),C=Math.cos(E);for(let y=0;y<=e.length-1;y++){f.x=e[y].x*b,f.y=e[y].y,f.z=e[y].x*C,a.push(f.x,f.y,f.z),u.x=w/t,u.y=y/(e.length-1),o.push(u.x,u.y);let x=l[3*y+0]*b,T=l[3*y+1],I=l[3*y+0]*C;c.push(x,T,I)}}for(let w=0;w<t;w++)for(let E=0;E<e.length-1;E++){let b=E+w*e.length,C=b,y=b+e.length,x=b+e.length+1,T=b+1;r.push(C,y,T),r.push(x,T,y)}this.setIndex(r),this.setAttribute("position",new Ke(a,3)),this.setAttribute("uv",new Ke(o,2)),this.setAttribute("normal",new Ke(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},Qa=class i extends Rs{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Ft=class i extends yt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=e/o,u=t/l,p=[],m=[],v=[],d=[];for(let _=0;_<h;_++){let w=_*u-a;for(let E=0;E<c;E++){let b=E*f-r;m.push(b,-w,0),v.push(0,0,1),d.push(E/o),d.push(1-_/l)}}for(let _=0;_<l;_++)for(let w=0;w<o;w++){let E=w+c*_,b=w+c*(_+1),C=w+1+c*(_+1),y=w+1+c*_;p.push(E,b,y),p.push(b,C,y)}this.setIndex(p),this.setAttribute("position",new Ke(m,3)),this.setAttribute("normal",new Ke(v,3)),this.setAttribute("uv",new Ke(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Wr=class i extends yt{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],f=e,u=(t-e)/s,p=new Y,m=new Ae;for(let v=0;v<=s;v++){for(let d=0;d<=n;d++){let _=r+d/n*a;p.x=f*Math.cos(_),p.y=f*Math.sin(_),l.push(p.x,p.y,p.z),c.push(0,0,1),m.x=(p.x/t+1)/2,m.y=(p.y/t+1)/2,h.push(m.x,m.y)}f+=u}for(let v=0;v<s;v++){let d=v*(n+1);for(let _=0;_<n;_++){let w=_+d,E=w,b=w+n+1,C=w+n+2,y=w+1;o.push(E,b,y),o.push(b,C,y)}}this.setIndex(o),this.setAttribute("position",new Ke(l,3)),this.setAttribute("normal",new Ke(c,3)),this.setAttribute("uv",new Ke(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},wl=class i extends yt{constructor(e=new On([new Ae(0,.5),new Ae(-.5,-.5),new Ae(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Ke(s,3)),this.setAttribute("normal",new Ke(r,3)),this.setAttribute("uv",new Ke(a,2));function c(h){let f=s.length/3,u=h.extractPoints(t),p=u.shape,m=u.holes;bi.isClockWise(p)===!1&&(p=p.reverse());for(let d=0,_=m.length;d<_;d++){let w=m[d];bi.isClockWise(w)===!0&&(m[d]=w.reverse())}let v=bi.triangulateShape(p,m);for(let d=0,_=m.length;d<_;d++){let w=m[d];p=p.concat(w)}for(let d=0,_=p.length;d<_;d++){let w=p[d];s.push(w.x,w.y,0),r.push(0,0,1),a.push(w.x,w.y)}for(let d=0,_=v.length;d<_;d++){let w=v[d],E=w[0]+f,b=w[1]+f,C=w[2]+f;n.push(E,b,C),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return e1(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}return new i(n,e.curveSegments)}};function e1(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var nn=class i extends yt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new Y,u=new Y,p=[],m=[],v=[],d=[];for(let _=0;_<=n;_++){let w=[],E=_/n,b=a+E*o,C=e*Math.cos(b),y=Math.sqrt(e*e-C*C),x=0;_===0&&a===0?x=.5/t:_===n&&l===Math.PI&&(x=-.5/t);for(let T=0;T<=t;T++){let I=T/t,M=s+I*r;f.x=-y*Math.cos(M),f.y=C,f.z=y*Math.sin(M),m.push(f.x,f.y,f.z),u.copy(f).normalize(),v.push(u.x,u.y,u.z),d.push(I+x,1-E),w.push(c++)}h.push(w)}for(let _=0;_<n;_++)for(let w=0;w<t;w++){let E=h[_][w+1],b=h[_][w],C=h[_+1][w],y=h[_+1][w+1];(_!==0||a>0)&&p.push(E,b,y),(_!==n-1||l<Math.PI)&&p.push(b,C,y)}this.setIndex(p),this.setAttribute("position",new Ke(m,3)),this.setAttribute("normal",new Ke(v,3)),this.setAttribute("uv",new Ke(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Tl=class i extends Rs{constructor(e=1,t=0){let n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],s=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,s,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},xi=class i extends yt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],f=[],u=new Y,p=new Y,m=new Y;for(let v=0;v<=n;v++){let d=a+v/n*o;for(let _=0;_<=s;_++){let w=_/s*r;p.x=(e+t*Math.cos(d))*Math.cos(w),p.y=(e+t*Math.cos(d))*Math.sin(w),p.z=t*Math.sin(d),c.push(p.x,p.y,p.z),u.x=e*Math.cos(w),u.y=e*Math.sin(w),m.subVectors(p,u).normalize(),h.push(m.x,m.y,m.z),f.push(_/s),f.push(v/n)}}for(let v=1;v<=n;v++)for(let d=1;d<=s;d++){let _=(s+1)*v+d-1,w=(s+1)*(v-1)+d-1,E=(s+1)*(v-1)+d,b=(s+1)*v+d;l.push(_,w,b),l.push(w,E,b)}this.setIndex(l),this.setAttribute("position",new Ke(c,3)),this.setAttribute("normal",new Ke(h,3)),this.setAttribute("uv",new Ke(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}},Al=class i extends yt{constructor(e=1,t=.4,n=64,s=8,r=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:s,p:r,q:a},n=Math.floor(n),s=Math.floor(s);let o=[],l=[],c=[],h=[],f=new Y,u=new Y,p=new Y,m=new Y,v=new Y,d=new Y,_=new Y;for(let E=0;E<=n;++E){let b=E/n*r*Math.PI*2;w(b,r,a,e,p),w(b+.01,r,a,e,m),d.subVectors(m,p),_.addVectors(m,p),v.crossVectors(d,_),_.crossVectors(v,d),v.normalize(),_.normalize();for(let C=0;C<=s;++C){let y=C/s*Math.PI*2,x=-t*Math.cos(y),T=t*Math.sin(y);f.x=p.x+(x*_.x+T*v.x),f.y=p.y+(x*_.y+T*v.y),f.z=p.z+(x*_.z+T*v.z),l.push(f.x,f.y,f.z),u.subVectors(f,p).normalize(),c.push(u.x,u.y,u.z),h.push(E/n),h.push(C/s)}}for(let E=1;E<=n;E++)for(let b=1;b<=s;b++){let C=(s+1)*(E-1)+(b-1),y=(s+1)*E+(b-1),x=(s+1)*E+b,T=(s+1)*(E-1)+b;o.push(C,y,T),o.push(y,x,T)}this.setIndex(o),this.setAttribute("position",new Ke(l,3)),this.setAttribute("normal",new Ke(c,3)),this.setAttribute("uv",new Ke(h,2));function w(E,b,C,y,x){let T=Math.cos(E),I=Math.sin(E),M=C/b*E,U=Math.cos(M);x.x=y*(2+U)*.5*T,x.y=y*(2+U)*I*.5,x.z=y*Math.sin(M)*.5}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},El=class i extends yt{constructor(e=new Ja(new Y(-1,-1,0),new Y(-1,1,0),new Y(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new Y,l=new Y,c=new Ae,h=new Y,f=[],u=[],p=[],m=[];v(),this.setIndex(m),this.setAttribute("position",new Ke(f,3)),this.setAttribute("normal",new Ke(u,3)),this.setAttribute("uv",new Ke(p,2));function v(){for(let E=0;E<t;E++)d(E);d(r===!1?t:0),w(),_()}function d(E){h=e.getPointAt(E/t,h);let b=a.normals[E],C=a.binormals[E];for(let y=0;y<=s;y++){let x=y/s*Math.PI*2,T=Math.sin(x),I=-Math.cos(x);l.x=I*b.x+T*C.x,l.y=I*b.y+T*C.y,l.z=I*b.z+T*C.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,f.push(o.x,o.y,o.z)}}function _(){for(let E=1;E<=t;E++)for(let b=1;b<=s;b++){let C=(s+1)*(E-1)+(b-1),y=(s+1)*E+(b-1),x=(s+1)*E+b,T=(s+1)*(E-1)+b;m.push(C,y,T),m.push(y,x,T)}}function w(){for(let E=0;E<=t;E++)for(let b=0;b<=s;b++)c.x=E/t,c.y=b/s,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new uu[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Cl=class extends yt{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,s=new Y,r=new Y;if(e.index!==null){let a=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let f=l[c],u=f.start,p=f.count;for(let m=u,v=Math.min(o.count,u+p);m<v;m+=3)for(let d=0;d<3;d++){let _=o.getX(m+d),w=o.getX(m+(d+1)%3);s.fromBufferAttribute(a,_),r.fromBufferAttribute(a,w),Fm(s,r,n)===!0&&(t.push(s.x,s.y,s.z),t.push(r.x,r.y,r.z))}}}else{let a=e.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,f=3*o+(c+1)%3;s.fromBufferAttribute(a,h),r.fromBufferAttribute(a,f),Fm(s,r,n)===!0&&(t.push(s.x,s.y,s.z),t.push(r.x,r.y,r.z))}}this.setAttribute("position",new Ke(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function Fm(i,e,t){let n=`${i.x},${i.y},${i.z}-${e.x},${e.y},${e.z}`,s=`${e.x},${e.y},${e.z}-${i.x},${i.y},${i.z}`;return t.has(n)===!0||t.has(s)===!0?!1:(t.add(n),t.add(s),!0)}var Om=Object.freeze({__proto__:null,BoxGeometry:yn,CapsuleGeometry:Cs,CircleGeometry:Gr,ConeGeometry:rr,CylinderGeometry:Ti,DodecahedronGeometry:pl,EdgesGeometry:ml,ExtrudeGeometry:hi,IcosahedronGeometry:Vi,LatheGeometry:Ps,OctahedronGeometry:Qa,PlaneGeometry:Ft,PolyhedronGeometry:Rs,RingGeometry:Wr,ShapeGeometry:wl,SphereGeometry:nn,TetrahedronGeometry:Tl,TorusGeometry:xi,TorusKnotGeometry:Al,TubeGeometry:El,WireframeGeometry:Cl}),Rl=class extends _n{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Re(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};function sa(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Bm(s))s.isRenderTargetTexture?(tt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Bm(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Xn(i){let e={};for(let t=0;t<i.length;t++){let n=sa(i[t]);for(let s in n)e[s]=n[s]}return e}function Bm(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function t1(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function yp(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Rt.workingColorSpace}var ps={clone:sa,merge:Xn},n1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,i1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Dt=class extends _n{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=n1,this.fragmentShader=i1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=sa(e.uniforms),this.uniformsGroups=t1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Re().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ae().fromArray(s.value);break;case"v3":this.uniforms[n].value=new Y().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ut().fromArray(s.value);break;case"m3":this.uniforms[n].value=new wt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new gt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ar=class extends Dt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ot=class extends _n{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Re(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fs,this.normalScale=new Ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},en=class extends Ot{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ae(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Re(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Re(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Re(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return St(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Fn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Fn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Pl=class extends _n{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Re(16777215),this.specular=new Re(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fs,this.normalScale=new Ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=lo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Il=class extends _n{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Re(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fs,this.normalScale=new Ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ll=class extends _n{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fs,this.normalScale=new Ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}},Dl=class extends _n{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fs,this.normalScale=new Ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=lo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ja=class extends _n{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ap,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},eo=class extends _n{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Nl=class extends _n{constructor(e){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new Re(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fs,this.normalScale=new Ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={MATCAP:""},this.color.copy(e.color),this.matcap=e.matcap,this.map=e.map,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ul=class extends Pn{constructor(e){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}};function Oi(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Pa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function fg(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function wd(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let l=0;l!==e;++l)s[a++]=i[o+l]}return s}function dg(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}function s1(i,e,t,n,s=30){let r=i.clone();r.name=e;let a=[];for(let l=0;l<r.tracks.length;++l){let c=r.tracks[l],h=c.getValueSize(),f=[],u=[];for(let p=0;p<c.times.length;++p){let m=c.times[p]*s;if(!(m<t||m>=n)){f.push(c.times[p]);for(let v=0;v<h;++v)u.push(c.values[p*h+v])}}f.length!==0&&(c.times=Oi(f,c.times.constructor),c.values=Oi(u,c.values.constructor),a.push(c))}r.tracks=a;let o=1/0;for(let l=0;l<r.tracks.length;++l)o>r.tracks[l].times[0]&&(o=r.tracks[l].times[0]);for(let l=0;l<r.tracks.length;++l)r.tracks[l].shift(-1*o);return r.resetDuration(),r}function r1(i,e=0,t=i,n=30){n<=0&&(n=30);let s=t.tracks.length,r=e/n;for(let a=0;a<s;++a){let o=t.tracks[a],l=o.ValueTypeName;if(l==="bool"||l==="string")continue;let c=i.tracks.find(function(_){return _.name===o.name&&_.ValueTypeName===l});if(c===void 0)continue;let h=0,f=o.getValueSize();o.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(h=f/3);let u=0,p=c.getValueSize();c.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(u=p/3);let m=o.times.length-1,v;if(r<=o.times[0]){let _=h,w=f-h;v=o.values.slice(_,w)}else if(r>=o.times[m]){let _=m*f+h,w=_+f-h;v=o.values.slice(_,w)}else{let _=o.createInterpolant();_.evaluate(r),v=_.resultBuffer.slice()}l==="quaternion"&&new Wt().fromArray(v).normalize().conjugate().toArray(v);let d=c.times.length;for(let _=0;_<d;++_)if(l==="quaternion")for(let w=0;w<p;w+=4){let E=_*p+w;Wt.multiplyQuaternionsFlat(c.values,E,v,0,c.values,E)}else{let w=_*p+u,E=p-u*2;for(let b=0;b<E;++b)c.values[w+b]-=v[b]}}return i.blendMode=ff,i}var fu=class{static convertArray(e,t){return Oi(e,t)}static isTypedArray(e){return eg(e)}static hasTangents(e){return Pa(e)}static getKeyframeOrder(e){return fg(e)}static sortedArray(e,t,n){return wd(e,t,n)}static flattenJSON(e,t,n,s){dg(e,t,n,s)}static subclip(e,t,n,s,r=30){return s1(e,t,n,s,r)}static makeClipAdditive(e,t=0,n=e,s=30){return r1(e,t,n,s)}},Is=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let a;n:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break t}a=t.length;break n}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break t}a=n,n=0;break n}break e}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Fl=class extends Is{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$s,endingEnd:$s}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ks:r=e,o=2*t-n;break;case Na:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ks:a=e,l=2*n-t;break;case Na:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,p=this._weightNext,m=(n-t)/(s-t),v=m*m,d=v*m,_=-u*d+2*u*v-u*m,w=(1+u)*d+(-1.5-2*u)*v+(-.5+u)*m+1,E=(-1-p)*d+(1.5+p)*v+.5*m,b=p*d-p*v;for(let C=0;C!==o;++C)r[C]=_*a[h+C]+w*a[c+C]+E*a[l+C]+b*a[f+C];return r}},to=class extends Is{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),f=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*f+a[l+u]*h;return r}},Ol=class extends Is{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Bl=class extends Is{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let m=(n-t)/(s-t),v=1-m;for(let d=0;d!==o;++d)r[d]=a[c+d]*v+a[l+d]*m;return r}let u=o*2,p=e-1;for(let m=0;m!==o;++m){let v=a[c+m],d=a[l+m],_=p*u+m*2,w=f[_],E=f[_+1],b=e*u+m*2,C=h[b],y=h[b+1],x=o1(n,t,w,C,s);r[m]=pg(x,v,E,y,d)}return r}};function pg(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function a1(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function o1(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=pg(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=a1(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var jn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Oi(t,this.TimeBufferType),this.values=Oi(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Oi(e.times,Array),values:Oi(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Pa(e.settings)&&(n.settings={inTangents:Oi(e.settings.inTangents,Array),outTangents:Oi(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ol(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new to(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Fl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Bl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Da:t=this.InterpolantFactoryMethodDiscrete;break;case sl:t=this.InterpolantFactoryMethodLinear;break;case qo:t=this.InterpolantFactoryMethodSmooth;break;case Zh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return tt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Da;case this.InterpolantFactoryMethodLinear:return sl;case this.InterpolantFactoryMethodSmooth:return qo;case this.InterpolantFactoryMethodBezier:return Zh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Pa(this.settings)&&(zm(this.settings.inTangents,e),zm(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Pa(this.settings)&&(km(this.settings.inTangents,e),km(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ft("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ft("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){ft("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){ft("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&eg(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){ft("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===qo,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let f=o*n,u=f-n,p=f+n;for(let m=0;m!==n;++m){let v=t[f+m];if(v!==t[u+m]||v!==t[p+m]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let f=o*n,u=a*n;for(let p=0;p!==n;++p)t[u+p]=t[f+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Pa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function zm(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function km(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}jn.prototype.ValueTypeName="";jn.prototype.TimeBufferType=Float32Array;jn.prototype.ValueBufferType=Float32Array;jn.prototype.DefaultInterpolation=sl;var as=class extends jn{constructor(e,t,n){super(e,t,n)}};as.prototype.ValueTypeName="bool";as.prototype.ValueBufferType=Array;as.prototype.DefaultInterpolation=Da;as.prototype.InterpolantFactoryMethodLinear=void 0;as.prototype.InterpolantFactoryMethodSmooth=void 0;var no=class extends jn{constructor(e,t,n,s){super(e,t,n,s)}};no.prototype.ValueTypeName="color";var Xr=class extends jn{constructor(e,t,n,s){super(e,t,n,s)}};Xr.prototype.ValueTypeName="number";var zl=class extends Is{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Wt.slerpFlat(r,0,a,c-o,a,c,l);return r}},qr=class extends jn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new zl(this.times,this.values,this.getValueSize(),e)}};qr.prototype.ValueTypeName="quaternion";qr.prototype.InterpolantFactoryMethodSmooth=void 0;var os=class extends jn{constructor(e,t,n){super(e,t,n)}};os.prototype.ValueTypeName="string";os.prototype.ValueBufferType=Array;os.prototype.DefaultInterpolation=Da;os.prototype.InterpolantFactoryMethodLinear=void 0;os.prototype.InterpolantFactoryMethodSmooth=void 0;var io=class extends jn{constructor(e,t,n,s){super(e,t,n,s)}};io.prototype.ValueTypeName="vector";var or=class{constructor(e="",t=-1,n=[],s=Fc){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Pi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(c1(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(jn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let h=fg(l);l=wd(l,1,h),c=wd(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new Xr(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(r);if(h&&h.length>1){let f=h[1],u=s[f];u||(s[f]=u=[]),u.push(c)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function l1(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Xr;case"vector":case"vector2":case"vector3":case"vector4":return io;case"color":return no;case"quaternion":return qr;case"bool":case"boolean":return as;case"string":return os}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function c1(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=l1(i.type);if(i.times===void 0){let n=[],s=[];dg(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),Pa(i.settings)&&(t.settings={inTangents:Oi(i.settings.inTangents,Float32Array),outTangents:Oi(i.settings.outTangents,Float32Array)}),t}var Bi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Gm(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Gm(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Gm(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var so=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let p=c[f],m=c[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Mp=new so,Bn=class{constructor(e){this.manager=e!==void 0?e:Mp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Bn.DEFAULT_MATERIAL_NAME="__DEFAULT";var bs={},Td=class extends Error{constructor(e,t){super(e),this.response=t}},Ai=class extends Bn{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Bi.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(bs[e]!==void 0){bs[e].push({onLoad:t,onProgress:n,onError:s});return}bs[e]=[],bs[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&tt("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=bs[e],f=c.body.getReader(),u=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=u?parseInt(u):0,m=p!==0,v=0,d=new ReadableStream({start(_){w();function w(){f.read().then(({done:E,value:b})=>{if(E)_.close();else{v+=b.byteLength;let C=new ProgressEvent("progress",{lengthComputable:m,loaded:v,total:p});for(let y=0,x=h.length;y<x;y++){let T=h[y];T.onProgress&&T.onProgress(C)}_.enqueue(b),w()}},E=>{_.error(E)})}}});return new Response(d)}else throw new Td(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let f=/charset="?([^;"\s]*)"?/i.exec(o),u=f&&f[1]?f[1].toLowerCase():void 0,p=new TextDecoder(u);return c.arrayBuffer().then(m=>p.decode(m))}}}).then(c=>{Bi.add(`file:${e}`,c);let h=bs[e];delete bs[e];for(let f=0,u=h.length;f<u;f++){let p=h[f];p.onLoad&&p.onLoad(c)}}).catch(c=>{let h=bs[e];if(h===void 0)throw this.manager.itemError(e),c;delete bs[e];for(let f=0,u=h.length;f<u;f++){let p=h[f];p.onError&&p.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},du=class extends Bn{constructor(e){super(e)}load(e,t,n,s){let r=this,a=new Ai(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(o){try{t(r.parse(JSON.parse(o)))}catch(l){s?s(l):ft(l),r.manager.itemError(e)}},n,s)}parse(e){let t=[];for(let n=0;n<e.length;n++){let s=or.parse(e[n]);t.push(s)}return t}},pu=class extends Bn{constructor(e){super(e)}load(e,t,n,s){let r=this,a=[],o=new kr,l=new Ai(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(r.withCredentials);let c=0;function h(f){l.load(e[f],function(u){let p=r.parse(u,!0);a[f]={width:p.width,height:p.height,format:p.format,mipmaps:p.mipmaps},c+=1,c===6&&(p.mipmapCount===1&&(o.minFilter=$t),o.image=a,o.format=p.format,o.needsUpdate=!0,t&&t(o))},n,s)}if(Array.isArray(e))for(let f=0,u=e.length;f<u;++f)h(f);else l.load(e,function(f){let u=r.parse(f,!0);if(u.isCubemap){let p=u.mipmaps.length/u.mipmapCount;for(let m=0;m<p;m++){a[m]={mipmaps:[]};for(let v=0;v<u.mipmapCount;v++)a[m].mipmaps.push(u.mipmaps[m*u.mipmapCount+v]),a[m].format=u.format,a[m].width=u.width,a[m].height=u.height}o.image=a}else o.image.width=u.width,o.image.height=u.height,o.mipmaps=u.mipmaps;u.mipmapCount===1&&(o.minFilter=$t),o.format=u.format,o.needsUpdate=!0,t&&t(o)},n,s);return o}},wa=new WeakMap,lr=class extends Bn{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Bi.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let f=wa.get(a);f===void 0&&(f=[],wa.set(a,f)),f.push({onLoad:t,onError:s})}return a}let o=Oa("img");function l(){h(),t&&t(this);let f=wa.get(this)||[];for(let u=0;u<f.length;u++){let p=f[u];p.onLoad&&p.onLoad(this)}wa.delete(this),r.manager.itemEnd(e)}function c(f){h(),s&&s(f),Bi.remove(`image:${e}`);let u=wa.get(this)||[];for(let p=0;p<u.length;p++){let m=u[p];m.onError&&m.onError(f)}wa.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Bi.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},mu=class extends Bn{constructor(e){super(e)}load(e,t,n,s){let r=new sr;r.colorSpace=bn;let a=new lr(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path);let o=0;function l(c){a.load(e[c],function(h){r.images[c]=h,o++,o===6&&(r.needsUpdate=!0,t&&t(r))},void 0,s)}for(let c=0;c<e.length;++c)l(c);return r}},gu=class extends Bn{constructor(e){super(e)}load(e,t,n,s){let r=this,a=new Kn,o=new Ai(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(r.withCredentials),o.load(e,function(l){let c;try{c=r.parse(l)}catch(h){s!==void 0?s(h):ft(h);return}r._applyTexData(a,c),t&&t(a,c)},n,s),a}createDataTexture(e){let t=new Kn;return this._applyTexData(t,this.parse(e)),t}_applyTexData(e,t){t.image!==void 0?e.image=t.image:t.data!==void 0&&(e.image.width=t.width,e.image.height=t.height,e.image.data=t.data),e.wrapS=t.wrapS!==void 0?t.wrapS:$n,e.wrapT=t.wrapT!==void 0?t.wrapT:$n,e.magFilter=t.magFilter!==void 0?t.magFilter:$t,e.minFilter=t.minFilter!==void 0?t.minFilter:$t,e.anisotropy=t.anisotropy!==void 0?t.anisotropy:1,t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.mipmaps!==void 0&&(e.mipmaps=t.mipmaps,e.minFilter=us),t.mipmapCount===1&&(e.minFilter=$t),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),e.needsUpdate=!0}},xu=class extends Bn{constructor(e){super(e)}load(e,t,n,s){let r=new hn,a=new lr(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Hi=class extends Ht{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Re(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Yr=class extends Hi{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Re(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},fd=new gt,Vm=new Y,Hm=new Y,Zr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ae(512,512),this.mapType=ti,this.map=null,this.mapPass=null,this.matrix=new gt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ns,this._frameExtents=new Ae(1,1),this._viewportCount=1,this._viewports=[new Ut(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Vm.setFromMatrixPosition(e.matrixWorld),t.position.copy(Vm),Hm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Hm),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){fd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(fd,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Qs||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(fd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Oh=new Y,Bh=new Wt,ts=new Y,Wi=class extends Ht{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new gt,this.projectionMatrix=new gt,this.projectionMatrixInverse=new gt,this.coordinateSystem=ai,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Oh,Bh,ts),ts.x===1&&ts.y===1&&ts.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Oh,Bh,ts.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Oh,Bh,ts),ts.x===1&&ts.y===1&&ts.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Oh,Bh,ts.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Zs=new Y,Wm=new Ae,Xm=new Ae,rn=class extends Wi{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Dr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ir*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Dr*2*Math.atan(Math.tan(Ir*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Zs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Zs.x,Zs.y).multiplyScalar(-e/Zs.z),Zs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Zs.x,Zs.y).multiplyScalar(-e/Zs.z)}getViewSize(e,t){return this.getViewBounds(e,Wm,Xm),t.subVectors(Xm,Wm)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ir*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ad=class extends Zr{constructor(){super(new rn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Dr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},kl=class extends Hi{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.target=new Ht,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Ad}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Ed=class extends Zr{constructor(){super(new rn(90,1,.5,500)),this.isPointLightShadow=!0}},Ls=class extends Hi{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Ed}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ds=class extends Wi{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Cd=class extends Zr{constructor(){super(new Ds(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Xi=class extends Hi{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.target=new Ht,this.shadow=new Cd}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Gl=class extends Hi{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}},Vl=class extends Hi{constructor(e,t,n=10,s=10){super(e,t),this.isRectAreaLight=!0,this.type="RectAreaLight",this.width=n,this.height=s}get power(){return this.intensity*this.width*this.height*Math.PI}set power(e){this.intensity=e/(this.width*this.height*Math.PI)}copy(e,t){return super.copy(e,t),this.width=e.width,this.height=e.height,this}toJSON(e){let t=super.toJSON(e);return t.object.width=this.width,t.object.height=this.height,t}},ro=class{constructor(){this.isSphericalHarmonics3=!0,this.coefficients=[];for(let e=0;e<9;e++)this.coefficients.push(new Y)}set(e){for(let t=0;t<9;t++)this.coefficients[t].copy(e[t]);return this}zero(){for(let e=0;e<9;e++)this.coefficients[e].set(0,0,0);return this}getAt(e,t){let n=e.x,s=e.y,r=e.z,a=this.coefficients;return t.copy(a[0]).multiplyScalar(.282095),t.addScaledVector(a[1],.488603*s),t.addScaledVector(a[2],.488603*r),t.addScaledVector(a[3],.488603*n),t.addScaledVector(a[4],1.092548*(n*s)),t.addScaledVector(a[5],1.092548*(s*r)),t.addScaledVector(a[6],.315392*(3*r*r-1)),t.addScaledVector(a[7],1.092548*(n*r)),t.addScaledVector(a[8],.546274*(n*n-s*s)),t}getIrradianceAt(e,t){let n=e.x,s=e.y,r=e.z,a=this.coefficients;return t.copy(a[0]).multiplyScalar(.886227),t.addScaledVector(a[1],2*.511664*s),t.addScaledVector(a[2],2*.511664*r),t.addScaledVector(a[3],2*.511664*n),t.addScaledVector(a[4],2*.429043*n*s),t.addScaledVector(a[5],2*.429043*s*r),t.addScaledVector(a[6],.743125*r*r-.247708),t.addScaledVector(a[7],2*.429043*n*r),t.addScaledVector(a[8],.429043*(n*n-s*s)),t}add(e){for(let t=0;t<9;t++)this.coefficients[t].add(e.coefficients[t]);return this}addScaledSH(e,t){for(let n=0;n<9;n++)this.coefficients[n].addScaledVector(e.coefficients[n],t);return this}scale(e){for(let t=0;t<9;t++)this.coefficients[t].multiplyScalar(e);return this}lerp(e,t){for(let n=0;n<9;n++)this.coefficients[n].lerp(e.coefficients[n],t);return this}equals(e){for(let t=0;t<9;t++)if(!this.coefficients[t].equals(e.coefficients[t]))return!1;return!0}copy(e){return this.set(e.coefficients)}clone(){return new this.constructor().copy(this)}fromArray(e,t=0){let n=this.coefficients;for(let s=0;s<9;s++)n[s].fromArray(e,t+s*3);return this}toArray(e=[],t=0){let n=this.coefficients;for(let s=0;s<9;s++)n[s].toArray(e,t+s*3);return e}static getBasisAt(e,t){let n=e.x,s=e.y,r=e.z;t[0]=.282095,t[1]=.488603*s,t[2]=.488603*r,t[3]=.488603*n,t[4]=1.092548*n*s,t[5]=1.092548*s*r,t[6]=.315392*(3*r*r-1),t[7]=1.092548*n*r,t[8]=.546274*(n*n-s*s)}},Hl=class extends Hi{constructor(e=new ro,t=1){super(void 0,t),Fn('LightProbe: "LightProbe" has been removed. Use "LightProbeGrid" or "Scene.environment" instead.'),this.isLightProbe=!0,this.type="LightProbe",this.sh=e}copy(e,t){return super.copy(e,t),this.sh.copy(e.sh),this}toJSON(e){let t=super.toJSON(e);return t.object.sh=this.sh.toArray(),t}},qm={},Wl=class i extends Bn{constructor(e){super(e),this.textures={}}load(e,t,n,s){let r=this,a=new Ai(r.manager);a.setPriority(r.priority),a.setCache(r.cache),a.setPath(r.path),a.setRequestHeader(r.requestHeader),a.setWithCredentials(r.withCredentials),a.load(e,function(o){try{t(r.parse(JSON.parse(o)))}catch(l){s?s(l):ft(l),r.manager.itemError(e)}},n,s)}parse(e){let t=this.createMaterialFromType(e.type);return t.fromJSON(e,this.textures),t}setTextures(e){return this.textures=e,this}createMaterialFromType(e){return i.createMaterialFromType(e)}static createMaterialFromType(e){let n={ShadowMaterial:Rl,SpriteMaterial:ka,RawShaderMaterial:ar,ShaderMaterial:Dt,PointsMaterial:Ha,MeshPhysicalMaterial:en,MeshStandardMaterial:Ot,MeshPhongMaterial:Pl,MeshToonMaterial:Il,MeshNormalMaterial:Ll,MeshLambertMaterial:Dl,MeshDepthMaterial:ja,MeshDistanceMaterial:eo,MeshBasicMaterial:At,MeshMatcapMaterial:Nl,LineDashedMaterial:Ul,LineBasicMaterial:Pn,Material:_n,...qm}[e],s;return n===void 0?(Fn(`MaterialLoader: Unknown material type "${e}". Use .registerMaterial() before starting the deserialization process.`),s=new _n):s=new n,s}static registerMaterial(e,t){qm[e]=t}},ao=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Ns=class extends yt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},Xl=class extends ir{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}},ql=class extends Bn{constructor(e){super(e)}load(e,t,n,s){let r=this,a=new Ai(r.manager);a.setPriority(r.priority),a.setCache(r.cache),a.setPath(r.path),a.setRequestHeader(r.requestHeader),a.setWithCredentials(r.withCredentials),a.load(e,function(o){try{t(r.parse(JSON.parse(o)))}catch(l){s?s(l):ft(l),r.manager.itemError(e)}},n,s)}parse(e){let t={},n={};function s(p,m){if(t[m]!==void 0)return t[m];let d=p.interleavedBuffers[m],_=r(p,d.buffer),w=Ra(d.type,_),E;return d.isInstancedInterleavedBuffer?E=new Xl(w,d.stride,d.meshPerAttribute):E=new ir(w,d.stride),E.uuid=d.uuid,d.usage!==void 0&&E.setUsage(d.usage),t[m]=E,E}function r(p,m){if(n[m]!==void 0)return n[m];let d=p.arrayBuffers[m],_=new Uint32Array(d).buffer;return n[m]=_,_}let a=e.isInstancedBufferGeometry?new Ns:new yt;e.isInstancedBufferGeometry&&typeof e.instanceCount=="number"&&(a.instanceCount=e.instanceCount);let o=e.data.index;if(o!==void 0){let p=Ra(o.type,o.array);a.setIndex(new Lt(p,1))}let l=e.data.attributes;for(let p in l){let m=l[p],v;if(m.isInterleavedBufferAttribute){let d=s(e.data,m.data);v=new As(d,m.itemSize,m.offset,m.normalized)}else{let d=Ra(m.type,m.array);m.isInstancedBufferAttribute?v=new vn(d,m.itemSize,m.normalized,m.meshPerAttribute):v=new Lt(d,m.itemSize,m.normalized)}m.name!==void 0&&(v.name=m.name),m.usage!==void 0&&v.setUsage(m.usage),m.gpuType!==void 0&&(v.gpuType=m.gpuType),a.setAttribute(p,v)}let c=e.data.morphAttributes;if(c)for(let p in c){let m=c[p],v=[];for(let d=0,_=m.length;d<_;d++){let w=m[d],E;if(w.isInterleavedBufferAttribute){let b=s(e.data,w.data);E=new As(b,w.itemSize,w.offset,w.normalized)}else{let b=Ra(w.type,w.array);E=new Lt(b,w.itemSize,w.normalized)}w.name!==void 0&&(E.name=w.name),w.usage!==void 0&&E.setUsage(w.usage),w.gpuType!==void 0&&(E.gpuType=w.gpuType),v.push(E)}a.morphAttributes[p]=v}e.data.morphTargetsRelative&&(a.morphTargetsRelative=!0);let f=e.data.groups||e.data.drawcalls||e.data.offsets;if(f!==void 0)for(let p=0,m=f.length;p!==m;++p){let v=f[p],d=v.count===null?1/0:v.count;a.addGroup(v.start,d,v.materialIndex)}let u=e.data.boundingSphere;return u!==void 0&&(a.boundingSphere=new xn().fromJSON(u)),e.name&&(a.name=e.name),e.userData&&(a.userData=e.userData),a}},dd={},_u=class extends Bn{constructor(e){super(e)}load(e,t,n,s){let r=this,a=this.path===""?ao.extractUrlBase(e):this.path;this.resourcePath=this.resourcePath||a;let o=new Ai(this.manager);o.setPriority(this.priority),o.setCache(this.cache),o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(l){let c=null;try{c=JSON.parse(l)}catch(f){s!==void 0&&s(f),ft("ObjectLoader: Can't parse "+e+".",f.message);return}let h=c.metadata;if(h===void 0||h.type===void 0||h.type.toLowerCase()==="geometry"){s!==void 0&&s(new Error("THREE.ObjectLoader: Can't load "+e)),ft("ObjectLoader: Can't load "+e);return}r.parse(c,t)},n,s)}async loadAsync(e,t){let n=this,s=this.path===""?ao.extractUrlBase(e):this.path;this.resourcePath=this.resourcePath||s;let r=new Ai(this.manager);r.setPriority(this.priority),r.setCache(this.cache),r.setPath(this.path),r.setRequestHeader(this.requestHeader),r.setWithCredentials(this.withCredentials);let a=await r.loadAsync(e,t),o;try{o=JSON.parse(a)}catch(c){throw new Error("THREE.ObjectLoader: Can't parse "+e+". "+c.message)}let l=o.metadata;if(l===void 0||l.type===void 0||l.type.toLowerCase()==="geometry")throw new Error("THREE.ObjectLoader: Can't load "+e);return await n.parseAsync(o)}parse(e,t){let n=this.parseAnimations(e.animations),s=this.parseShapes(e.shapes),r=this.parseGeometries(e.geometries,s),a=this.parseImages(e.images,function(){t!==void 0&&t(c)}),o=this.parseTextures(e.textures,a),l=this.parseMaterials(e.materials,o),c=this.parseObject(e.object,r,l,o,n),h=this.parseSkeletons(e.skeletons,c);if(this.bindSkeletons(c,h),this.bindLightTargets(c),t!==void 0){let f=!1;for(let u in a)if(a[u].data instanceof HTMLImageElement){f=!0;break}f===!1&&t(c)}return c}async parseAsync(e){let t=this.parseAnimations(e.animations),n=this.parseShapes(e.shapes),s=this.parseGeometries(e.geometries,n),r=await this.parseImagesAsync(e.images),a=this.parseTextures(e.textures,r),o=this.parseMaterials(e.materials,a),l=this.parseObject(e.object,s,o,a,t),c=this.parseSkeletons(e.skeletons,l);return this.bindSkeletons(l,c),this.bindLightTargets(l),l}static registerGeometry(e,t){dd[e]=t}parseShapes(e){let t={};if(e!==void 0)for(let n=0,s=e.length;n<s;n++){let r=new On().fromJSON(e[n]);t[r.uuid]=r}return t}parseSkeletons(e,t){let n={},s={};if(t.traverse(function(r){r.isBone&&(s[r.uuid]=r)}),e!==void 0)for(let r=0,a=e.length;r<a;r++){let o=new hl().fromJSON(e[r],s);n[o.uuid]=o}return n}parseGeometries(e,t){let n={};if(e!==void 0){let s=new ql;for(let r=0,a=e.length;r<a;r++){let o,l=e[r];switch(l.type){case"BufferGeometry":case"InstancedBufferGeometry":o=s.parse(l);break;default:l.type in Om?o=Om[l.type].fromJSON(l,t):l.type in dd?o=dd[l.type].fromJSON(l,t):tt(`ObjectLoader: Unknown geometry type "${l.type}". Use .registerGeometry() before starting the deserialization process.`)}o.uuid=l.uuid,l.name!==void 0&&(o.name=l.name),l.userData!==void 0&&(o.userData=l.userData),n[l.uuid]=o}}return n}parseMaterials(e,t){let n={},s={};if(e!==void 0){let r=new Wl;r.setTextures(t);for(let a=0,o=e.length;a<o;a++){let l=e[a];n[l.uuid]===void 0&&(n[l.uuid]=r.parse(l)),s[l.uuid]=n[l.uuid]}}return s}parseAnimations(e){let t={};if(e!==void 0)for(let n=0;n<e.length;n++){let s=e[n],r=or.parse(s);t[r.uuid]=r}return t}parseImages(e,t){let n=this,s={},r;function a(l){return l=n.manager.resolveURL(l),n.manager.itemStart(l),r.load(l,function(){n.manager.itemEnd(l)},void 0,function(){n.manager.itemError(l),n.manager.itemEnd(l)})}function o(l){if(typeof l=="string"){let c=l,h=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(c)?c:n.resourcePath+c;return a(h)}else return l.data?{data:Ra(l.type,l.data),width:l.width,height:l.height}:null}if(e!==void 0&&e.length>0){let l=new so(t);r=new lr(l),r.setPriority(this.priority),r.setCache(this.cache),r.setCrossOrigin(this.crossOrigin);for(let c=0,h=e.length;c<h;c++){let f=e[c],u=f.url;if(Array.isArray(u)){let p=[];for(let m=0,v=u.length;m<v;m++){let d=u[m],_=o(d);_!==null&&(_ instanceof HTMLImageElement?p.push(_):p.push(new Kn(_.data,_.width,_.height)))}s[f.uuid]=new mi(p)}else{let p=o(f.url);s[f.uuid]=new mi(p)}}}return s}async parseImagesAsync(e){let t=this,n={},s;async function r(a){if(typeof a=="string"){let o=a,l=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(o)?o:t.resourcePath+o;return await s.loadAsync(l)}else return a.data?{data:Ra(a.type,a.data),width:a.width,height:a.height}:null}if(e!==void 0&&e.length>0){s=new lr(this.manager),s.setPriority(this.priority),s.setCache(this.cache),s.setCrossOrigin(this.crossOrigin);for(let a=0,o=e.length;a<o;a++){let l=e[a],c=l.url;if(Array.isArray(c)){let h=[];for(let f=0,u=c.length;f<u;f++){let p=c[f],m=await r(p);m!==null&&(m instanceof HTMLImageElement?h.push(m):h.push(new Kn(m.data,m.width,m.height)))}n[l.uuid]=new mi(h)}else{let h=await r(l.url);n[l.uuid]=new mi(h)}}}return n}parseTextures(e,t){function n(r,a){return typeof r=="number"?r:(tt("ObjectLoader.parseTexture: Constant should be in numeric form.",r),a[r])}let s={};if(e!==void 0)for(let r=0,a=e.length;r<a;r++){let o=e[r];o.image===void 0&&tt('ObjectLoader: No "image" specified for',o.uuid),t[o.image]===void 0&&tt("ObjectLoader: Undefined image",o.image);let l=t[o.image],c=l.data,h;Array.isArray(c)?(h=new sr,c.length===6&&(h.needsUpdate=!0)):(c&&c.data?h=new Kn:h=new hn,c&&(h.needsUpdate=!0)),h.source=l,h.uuid=o.uuid,o.name!==void 0&&(h.name=o.name),o.mapping!==void 0&&(h.mapping=n(o.mapping,h1)),o.channel!==void 0&&(h.channel=o.channel),o.offset!==void 0&&h.offset.fromArray(o.offset),o.repeat!==void 0&&h.repeat.fromArray(o.repeat),o.center!==void 0&&h.center.fromArray(o.center),o.rotation!==void 0&&(h.rotation=o.rotation),o.wrap!==void 0&&(h.wrapS=n(o.wrap[0],Ym),h.wrapT=n(o.wrap[1],Ym)),o.format!==void 0&&(h.format=o.format),o.internalFormat!==void 0&&(h.internalFormat=o.internalFormat),o.type!==void 0&&(h.type=o.type),o.colorSpace!==void 0&&(h.colorSpace=o.colorSpace),o.minFilter!==void 0&&(h.minFilter=n(o.minFilter,Zm)),o.magFilter!==void 0&&(h.magFilter=n(o.magFilter,Zm)),o.anisotropy!==void 0&&(h.anisotropy=o.anisotropy),o.flipY!==void 0&&(h.flipY=o.flipY),o.generateMipmaps!==void 0&&(h.generateMipmaps=o.generateMipmaps),o.mipmapsAutoUpdate!==void 0&&(h.mipmapsAutoUpdate=o.mipmapsAutoUpdate),o.premultiplyAlpha!==void 0&&(h.premultiplyAlpha=o.premultiplyAlpha),o.unpackAlignment!==void 0&&(h.unpackAlignment=o.unpackAlignment),o.compareFunction!==void 0&&(h.compareFunction=o.compareFunction),o.normalized!==void 0&&(h.normalized=o.normalized),o.userData!==void 0&&(h.userData=o.userData),s[o.uuid]=h}return s}parseObject(e,t,n,s,r){let a;function o(u){return t[u]===void 0&&tt("ObjectLoader: Undefined geometry",u),t[u]}function l(u){if(u!==void 0){if(Array.isArray(u)){let p=[];for(let m=0,v=u.length;m<v;m++){let d=u[m];n[d]===void 0&&tt("ObjectLoader: Undefined material",d),p.push(n[d])}return p}return n[u]===void 0&&tt("ObjectLoader: Undefined material",u),n[u]}}function c(u){return s[u]===void 0&&tt("ObjectLoader: Undefined texture",u),s[u]}let h,f;switch(e.type){case"Scene":a=new li,e.background!==void 0&&(Number.isInteger(e.background)?a.background=new Re(e.background):a.background=c(e.background)),e.environment!==void 0&&(a.environment=c(e.environment)),e.fog!==void 0&&(e.fog.type==="Fog"?a.fog=new Br(e.fog.color,e.fog.near,e.fog.far):e.fog.type==="FogExp2"&&(a.fog=new al(e.fog.color,e.fog.density)),e.fog.name!==""&&(a.fog.name=e.fog.name)),e.backgroundBlurriness!==void 0&&(a.backgroundBlurriness=e.backgroundBlurriness),e.backgroundIntensity!==void 0&&(a.backgroundIntensity=e.backgroundIntensity),e.backgroundRotation!==void 0&&a.backgroundRotation.fromArray(e.backgroundRotation),e.environmentIntensity!==void 0&&(a.environmentIntensity=e.environmentIntensity),e.environmentRotation!==void 0&&a.environmentRotation.fromArray(e.environmentRotation);break;case"PerspectiveCamera":a=new rn(e.fov,e.aspect,e.near,e.far),e.focus!==void 0&&(a.focus=e.focus),e.zoom!==void 0&&(a.zoom=e.zoom),e.filmGauge!==void 0&&(a.filmGauge=e.filmGauge),e.filmOffset!==void 0&&(a.filmOffset=e.filmOffset),e.view!==void 0&&(a.view=Object.assign({},e.view)),a.updateProjectionMatrix();break;case"OrthographicCamera":a=new Ds(e.left,e.right,e.top,e.bottom,e.near,e.far),e.zoom!==void 0&&(a.zoom=e.zoom),e.view!==void 0&&(a.view=Object.assign({},e.view)),a.updateProjectionMatrix();break;case"AmbientLight":a=new Gl(e.color,e.intensity);break;case"DirectionalLight":a=new Xi(e.color,e.intensity),a.target=e.target||"";break;case"PointLight":a=new Ls(e.color,e.intensity,e.distance,e.decay);break;case"RectAreaLight":a=new Vl(e.color,e.intensity,e.width,e.height);break;case"SpotLight":a=new kl(e.color,e.intensity,e.distance,e.angle,e.penumbra,e.decay),a.target=e.target||"",e.map!==void 0&&(a.map=c(e.map));break;case"HemisphereLight":a=new Yr(e.color,e.groundColor,e.intensity);break;case"LightProbe":let u=new ro().fromArray(e.sh);a=new Hl(u,e.intensity);break;case"SkinnedMesh":h=o(e.geometry),f=l(e.material),a=new cl(h,f),e.bindMode!==void 0&&(a.bindMode=e.bindMode),e.bindMatrix!==void 0&&a.bindMatrix.fromArray(e.bindMatrix),e.skeleton!==void 0&&(a.skeleton=e.skeleton);break;case"Mesh":h=o(e.geometry),f=l(e.material),a=new _t(h,f);break;case"InstancedMesh":h=o(e.geometry),f=l(e.material);let p=e.count,m=e.instanceMatrix,v=e.instanceColor;a=new ki(h,f,p),a.instanceMatrix=new vn(new Float32Array(m.array),16),v!==void 0&&(a.instanceColor=new vn(new Float32Array(v.array),v.itemSize)),e.morphTexture!==void 0&&(a.morphTexture=c(e.morphTexture.uuid));break;case"BatchedMesh":h=o(e.geometry),f=l(e.material),a=new ul(e.maxInstanceCount,e.maxVertexCount,e.maxIndexCount,f),a.geometry=h,a.perObjectFrustumCulled=e.perObjectFrustumCulled,a.sortObjects=e.sortObjects,a._drawRanges=e.drawRanges,a._reservedRanges=e.reservedRanges,a._geometryInfo=e.geometryInfo.map(d=>{let _=null,w=null;return d.boundingBox!==void 0&&(_=new wn().fromJSON(d.boundingBox)),d.boundingSphere!==void 0&&(w=new xn().fromJSON(d.boundingSphere)),{...d,boundingBox:_,boundingSphere:w}}),a._instanceInfo=e.instanceInfo,a._availableInstanceIds=e.availableInstanceIds.slice().sort((d,_)=>d-_),a._availableGeometryIds=e.availableGeometryIds.slice().sort((d,_)=>d-_),a._nextIndexStart=e.nextIndexStart,a._nextVertexStart=e.nextVertexStart,a._geometryCount=e.geometryCount,a._maxInstanceCount=e.maxInstanceCount,a._maxVertexCount=e.maxVertexCount,a._maxIndexCount=e.maxIndexCount,a._geometryInitialized=e.geometryInitialized,a._matricesTexture=c(e.matricesTexture.uuid),a._indirectTexture=c(e.indirectTexture.uuid),e.colorsTexture!==void 0&&(a._colorsTexture=c(e.colorsTexture.uuid)),e.boundingSphere!==void 0&&(a.boundingSphere=new xn().fromJSON(e.boundingSphere)),e.boundingBox!==void 0&&(a.boundingBox=new wn().fromJSON(e.boundingBox));break;case"LOD":a=new ll;break;case"Line":a=new Gi(o(e.geometry),l(e.material));break;case"LineLoop":a=new fl(o(e.geometry),l(e.material));break;case"LineSegments":a=new gi(o(e.geometry),l(e.material));break;case"PointCloud":case"Points":a=new zr(o(e.geometry),l(e.material));break;case"Sprite":a=new ol(l(e.material)),e.center!==void 0&&a.center.fromArray(e.center);break;case"Group":a=new Jt;break;case"Bone":a=new Ga;break;default:a=new Ht}if(a.uuid=e.uuid,e.name!==void 0&&(a.name=e.name),e.pivot!==void 0&&(a.pivot=new Y().fromArray(e.pivot)),e.matrix!==void 0?(a.matrix.fromArray(e.matrix),e.matrixAutoUpdate!==void 0&&(a.matrixAutoUpdate=e.matrixAutoUpdate),a.matrixAutoUpdate&&(a.matrix.decompose(a.position,a.quaternion,a.scale),a.pivot!==null&&a.position.copy(a.pivot).applyMatrix4(a.matrix).sub(a.pivot))):(e.position!==void 0&&a.position.fromArray(e.position),e.rotation!==void 0&&a.rotation.fromArray(e.rotation),e.quaternion!==void 0&&a.quaternion.fromArray(e.quaternion),e.scale!==void 0&&a.scale.fromArray(e.scale)),e.matrixWorldAutoUpdate!==void 0&&(a.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate),e.up!==void 0&&a.up.fromArray(e.up),e.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),e.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=e.morphTargetInfluences.slice()),e.castShadow!==void 0&&(a.castShadow=e.castShadow),e.receiveShadow!==void 0&&(a.receiveShadow=e.receiveShadow),e.shadow&&(e.shadow.intensity!==void 0&&(a.shadow.intensity=e.shadow.intensity),e.shadow.bias!==void 0&&(a.shadow.bias=e.shadow.bias),e.shadow.normalBias!==void 0&&(a.shadow.normalBias=e.shadow.normalBias),e.shadow.radius!==void 0&&(a.shadow.radius=e.shadow.radius),e.shadow.autoUpdate!==void 0&&(a.shadow.autoUpdate=e.shadow.autoUpdate),e.shadow.blurSamples!==void 0&&(a.shadow.blurSamples=e.shadow.blurSamples),e.shadow.focus!==void 0&&(a.shadow.focus=e.shadow.focus),e.shadow.aspect!==void 0&&(a.shadow.aspect=e.shadow.aspect),e.shadow.mapSize!==void 0&&a.shadow.mapSize.fromArray(e.shadow.mapSize),e.shadow.mapType!==void 0&&(a.shadow.mapType=e.shadow.mapType),e.shadow.camera!==void 0&&(a.shadow.camera=this.parseObject(e.shadow.camera))),e.visible!==void 0&&(a.visible=e.visible),e.frustumCulled!==void 0&&(a.frustumCulled=e.frustumCulled),e.renderOrder!==void 0&&(a.renderOrder=e.renderOrder),e.static!==void 0&&(a.static=e.static),e.count!==void 0&&(a.count=e.count),e.userData!==void 0&&(a.userData=e.userData),e.layers!==void 0&&(a.layers.mask=e.layers),e.children!==void 0){let u=e.children;for(let p=0;p<u.length;p++)a.add(this.parseObject(u[p],t,n,s,r))}if(e.animations!==void 0){let u=e.animations;for(let p=0;p<u.length;p++){let m=u[p];a.animations.push(r[m])}}if(e.type==="LOD"){e.autoUpdate!==void 0&&(a.autoUpdate=e.autoUpdate),e.transition!==void 0&&(a.transition=e.transition);let u=e.levels;for(let p=0;p<u.length;p++){let m=u[p],v=a.getObjectByProperty("uuid",m.object);v!==void 0&&a.addLevel(v,m.distance,m.hysteresis)}}return a}bindSkeletons(e,t){Object.keys(t).length!==0&&e.traverse(function(n){if(n.isSkinnedMesh===!0&&n.skeleton!==void 0){let s=t[n.skeleton];s===void 0?tt("ObjectLoader: No skeleton found with UUID:",n.skeleton):n.bind(s,n.bindMatrix)}})}bindLightTargets(e){e.traverse(function(t){if(t.isDirectionalLight||t.isSpotLight){let n=t.target,s=e.getObjectByProperty("uuid",n);s!==void 0?t.target=s:t.target=new Ht}})}},h1={UVMapping:Ql,CubeReflectionMapping:Ci,CubeRefractionMapping:hs,EquirectangularReflectionMapping:ta,EquirectangularRefractionMapping:na},Ym={RepeatWrapping:wi,ClampToEdgeWrapping:$n,MirroredRepeatWrapping:La},Zm={NearestFilter:Yt,NearestMipmapNearestFilter:mo,NearestMipmapLinearFilter:jl,LinearFilter:$t,LinearMipmapNearestFilter:rf,LinearMipmapLinearFilter:us},pd=new WeakMap,vu=class extends Bn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&tt("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&tt("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Bi.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{pd.has(a)===!0?(s&&s(pd.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Bi.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),pd.set(l,c),Bi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Bi.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},zh,oo=class{static getContext(){return zh===void 0&&(zh=new(window.AudioContext||window.webkitAudioContext)),zh}static setContext(e){zh=e}},yu=class extends Bn{constructor(e){super(e)}load(e,t,n,s){let r=this,a=new Ai(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setResponseType("arraybuffer"),a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(l){try{let c=l.slice(0),h=oo.getContext(),f=e+"#decode";r.manager.itemStart(f),h.decodeAudioData(c,function(u){t(u),r.manager.itemEnd(f)}).catch(function(u){o(u),r.manager.itemEnd(f)})}catch(c){o(c)}},n,s);function o(l){s?s(l):ft(l),r.manager.itemError(e)}}},Jm=new gt,$m=new gt,Tr=new gt,Mu=class{constructor(){this.type="StereoCamera",this.aspect=1,this.eyeSep=.064,this.cameraL=new rn,this.cameraL.layers.enable(1),this.cameraL.matrixAutoUpdate=!1,this.cameraR=new rn,this.cameraR.layers.enable(2),this.cameraR.matrixAutoUpdate=!1,this._cache={focus:null,fov:null,aspect:null,near:null,far:null,zoom:null,eyeSep:null}}update(e){let t=this._cache;if(t.focus!==e.focus||t.fov!==e.fov||t.aspect!==e.aspect*this.aspect||t.near!==e.near||t.far!==e.far||t.zoom!==e.zoom||t.eyeSep!==this.eyeSep){t.focus=e.focus,t.fov=e.fov,t.aspect=e.aspect*this.aspect,t.near=e.near,t.far=e.far,t.zoom=e.zoom,t.eyeSep=this.eyeSep,Tr.copy(e.projectionMatrix);let s=t.eyeSep/2,r=s*t.near/t.focus,a=t.near*Math.tan(Ir*t.fov*.5)/t.zoom,o,l;$m.elements[12]=-s,Jm.elements[12]=s,o=-a*t.aspect+r,l=a*t.aspect+r,Tr.elements[0]=2*t.near/(l-o),Tr.elements[8]=(l+o)/(l-o),this.cameraL.projectionMatrix.copy(Tr),o=-a*t.aspect-r,l=a*t.aspect-r,Tr.elements[0]=2*t.near/(l-o),Tr.elements[8]=(l+o)/(l-o),this.cameraR.projectionMatrix.copy(Tr)}this.cameraL.matrix.copy(e.matrixWorld).multiply($m),this.cameraL.matrixWorldNeedsUpdate=!0,this.cameraR.matrix.copy(e.matrixWorld).multiply(Jm),this.cameraR.matrixWorldNeedsUpdate=!0}},Ta=-90,Aa=1,Jr=class extends Ht{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new rn(Ta,Aa,e,t);s.layers=this.layers,this.add(s);let r=new rn(Ta,Aa,e,t);r.layers=this.layers,this.add(r);let a=new rn(Ta,Aa,e,t);a.layers=this.layers,this.add(a);let o=new rn(Ta,Aa,e,t);o.layers=this.layers,this.add(o);let l=new rn(Ta,Aa,e,t);l.layers=this.layers,this.add(l);let c=new rn(Ta,Aa,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===ai)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Qs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let d=!1;e.isWebGLRenderer===!0?d=e.state.buffers.depth.getReversed():d=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,u,p),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Yl=class extends rn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},$r=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=u1.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function u1(){this._document.hidden===!1&&this.reset()}var Ar=new Y,md=new Wt,f1=new Y,Er=new Y,Cr=new Y,Su=class extends Ht{constructor(){super(),this.type="AudioListener",this.context=oo.getContext(),this.gain=this.context.createGain(),this.gain.connect(this.context.destination),this.filter=null,this.timeDelta=0,this._timer=new $r}getInput(){return this.gain}removeFilter(){return this.filter!==null&&(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination),this.gain.connect(this.context.destination),this.filter=null),this}getFilter(){return this.filter}setFilter(e){return this.filter!==null?(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination)):this.gain.disconnect(this.context.destination),this.filter=e,this.gain.connect(this.filter),this.filter.connect(this.context.destination),this}getMasterVolume(){return this.gain.gain.value}setMasterVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}updateMatrixWorld(e){super.updateMatrixWorld(e),this._timer.update();let t=this.context.listener;if(this.timeDelta=this._timer.getDelta(),this.matrixWorld.decompose(Ar,md,f1),Er.set(0,0,-1).applyQuaternion(md),Cr.set(0,1,0).applyQuaternion(md),t.positionX){let n=this.context.currentTime+this.timeDelta;t.positionX.linearRampToValueAtTime(Ar.x,n),t.positionY.linearRampToValueAtTime(Ar.y,n),t.positionZ.linearRampToValueAtTime(Ar.z,n),t.forwardX.linearRampToValueAtTime(Er.x,n),t.forwardY.linearRampToValueAtTime(Er.y,n),t.forwardZ.linearRampToValueAtTime(Er.z,n),t.upX.linearRampToValueAtTime(Cr.x,n),t.upY.linearRampToValueAtTime(Cr.y,n),t.upZ.linearRampToValueAtTime(Cr.z,n)}else t.setPosition(Ar.x,Ar.y,Ar.z),t.setOrientation(Er.x,Er.y,Er.z,Cr.x,Cr.y,Cr.z)}},Zl=class extends Ht{constructor(e){super(),this.type="Audio",this.listener=e,this.context=e.context,this.gain=this.context.createGain(),this.gain.connect(e.getInput()),this.autoplay=!1,this.buffer=null,this.detune=0,this.loop=!1,this.loopStart=0,this.loopEnd=0,this.offset=0,this.duration=void 0,this.playbackRate=1,this.isPlaying=!1,this.hasPlaybackControl=!0,this.source=null,this.sourceType="empty",this._startedAt=0,this._progress=0,this._connected=!1,this.filters=[]}getOutput(){return this.gain}setNodeSource(e){return this.hasPlaybackControl=!1,this.sourceType="audioNode",this.source=e,this.connect(),this}setMediaElementSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaNode",this.source=this.context.createMediaElementSource(e),this.connect(),this}setMediaStreamSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaStreamNode",this.source=this.context.createMediaStreamSource(e),this.connect(),this}setBuffer(e){return this.buffer=e,this.sourceType="buffer",this.autoplay&&this.play(),this}play(e=0){if(this.isPlaying===!0){tt("Audio: Audio is already playing.");return}if(this.hasPlaybackControl===!1){tt("Audio: this Audio has no playback control.");return}this._startedAt=this.context.currentTime+e;let t=this.context.createBufferSource();return t.buffer=this.buffer,t.loop=this.loop,t.loopStart=this.loopStart,t.loopEnd=this.loopEnd,t.onended=this.onEnded.bind(this),t.start(this._startedAt,this._progress+this.offset,this.duration),this.isPlaying=!0,this.source=t,this.setDetune(this.detune),this.setPlaybackRate(this.playbackRate),this.connect()}pause(){if(this.hasPlaybackControl===!1){tt("Audio: this Audio has no playback control.");return}return this.isPlaying===!0&&(this._progress+=Math.max(this.context.currentTime-this._startedAt,0)*this.playbackRate,this.loop===!0&&(this._progress=this._progress%(this.duration||this.buffer.duration)),this.source.stop(),this.source.onended=null,this.isPlaying=!1),this}stop(e=0){if(this.hasPlaybackControl===!1){tt("Audio: this Audio has no playback control.");return}return this._progress=0,this.source!==null&&(this.source.stop(this.context.currentTime+e),this.source.onended=null),this.isPlaying=!1,this}connect(){if(this.filters.length>0){this.source.connect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].connect(this.filters[e]);this.filters[this.filters.length-1].connect(this.getOutput())}else this.source.connect(this.getOutput());return this._connected=!0,this}disconnect(){if(this._connected!==!1){if(this.filters.length>0){this.source.disconnect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].disconnect(this.filters[e]);this.filters[this.filters.length-1].disconnect(this.getOutput())}else this.source.disconnect(this.getOutput());return this._connected=!1,this}}getFilters(){return this.filters}setFilters(e){return e||(e=[]),this._connected===!0?(this.disconnect(),this.filters=e.slice(),this.connect()):this.filters=e.slice(),this}setDetune(e){return this.detune=e,this.isPlaying===!0&&this.source.detune!==void 0&&this.source.detune.setTargetAtTime(this.detune,this.context.currentTime,.01),this}getDetune(){return this.detune}getFilter(){return this.getFilters()[0]}setFilter(e){return this.setFilters(e?[e]:[])}setPlaybackRate(e){if(this.hasPlaybackControl===!1){tt("Audio: this Audio has no playback control.");return}return this.playbackRate=e,this.isPlaying===!0&&this.source.playbackRate.setTargetAtTime(this.playbackRate,this.context.currentTime,.01),this}getPlaybackRate(){return this.playbackRate}onEnded(){this.isPlaying=!1,this._progress=0}getLoop(){return this.hasPlaybackControl===!1?(tt("Audio: this Audio has no playback control."),!1):this.loop}setLoop(e){if(this.hasPlaybackControl===!1){tt("Audio: this Audio has no playback control.");return}return this.loop=e,this.isPlaying===!0&&(this.source.loop=this.loop),this}setLoopStart(e){return this.loopStart=e,this}setLoopEnd(e){return this.loopEnd=e,this}getVolume(){return this.gain.gain.value}setVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}copy(e,t){return super.copy(e,t),e.sourceType!=="buffer"?(tt("Audio: Audio source type cannot be copied."),this):(this.autoplay=e.autoplay,this.buffer=e.buffer,this.detune=e.detune,this.loop=e.loop,this.loopStart=e.loopStart,this.loopEnd=e.loopEnd,this.offset=e.offset,this.duration=e.duration,this.playbackRate=e.playbackRate,this.hasPlaybackControl=e.hasPlaybackControl,this.sourceType=e.sourceType,this.filters=e.filters.slice(),this)}clone(e){return new this.constructor(this.listener).copy(this,e)}},Rr=new Y,Km=new Wt,d1=new Y,Pr=new Y,bu=class extends Zl{constructor(e){super(e),this.panner=this.context.createPanner(),this.panner.panningModel="HRTF",this.panner.connect(this.gain)}connect(){return super.connect(),this.panner.connect(this.gain),this}disconnect(){return super.disconnect(),this.panner.disconnect(this.gain),this}getOutput(){return this.panner}getRefDistance(){return this.panner.refDistance}setRefDistance(e){return this.panner.refDistance=e,this}getRolloffFactor(){return this.panner.rolloffFactor}setRolloffFactor(e){return this.panner.rolloffFactor=e,this}getDistanceModel(){return this.panner.distanceModel}setDistanceModel(e){return this.panner.distanceModel=e,this}getMaxDistance(){return this.panner.maxDistance}setMaxDistance(e){return this.panner.maxDistance=e,this}setDirectionalCone(e,t,n){return this.panner.coneInnerAngle=e,this.panner.coneOuterAngle=t,this.panner.coneOuterGain=n,this}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.hasPlaybackControl===!0&&this.isPlaying===!1)return;this.matrixWorld.decompose(Rr,Km,d1),Pr.set(0,0,1).applyQuaternion(Km);let t=this.panner;if(t.positionX){let n=this.context.currentTime+this.listener.timeDelta;t.positionX.linearRampToValueAtTime(Rr.x,n),t.positionY.linearRampToValueAtTime(Rr.y,n),t.positionZ.linearRampToValueAtTime(Rr.z,n),t.orientationX.linearRampToValueAtTime(Pr.x,n),t.orientationY.linearRampToValueAtTime(Pr.y,n),t.orientationZ.linearRampToValueAtTime(Pr.z,n)}else t.setPosition(Rr.x,Rr.y,Rr.z),t.setOrientation(Pr.x,Pr.y,Pr.z)}},wu=class{constructor(e,t=2048){this.analyser=e.context.createAnalyser(),this.analyser.fftSize=t,this.data=new Uint8Array(this.analyser.frequencyBinCount),e.getOutput().connect(this.analyser)}getFrequencyData(){return this.analyser.getByteFrequencyData(this.data),this.data}getAverageFrequency(){let e=0,t=this.getFrequencyData();for(let n=0;n<t.length;n++)e+=t[n];return e/t.length}},Jl=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let s,r,a;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,s=this.valueSize,r=e*s+s,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==s;++o)n[r+o]=n[o];a=t}else{a+=t;let o=t/a;this._mixBufferRegion(n,r,0,o,s)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,s=e*t+t,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=t*this._origIndex;this._mixBufferRegion(n,s,l,1-r,t)}a>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){o.setValue(n,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,s=n*this._origIndex;e.getValue(t,s);for(let r=n,a=s;r!==a;++r)t[r]=t[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,s,r){if(s>=.5)for(let a=0;a!==r;++a)e[t+a]=e[n+a]}_slerp(e,t,n,s){Wt.slerpFlat(e,t,e,t,e,n,s)}_slerpAdditive(e,t,n,s,r){let a=this._workIndex*r;Wt.multiplyQuaternionsFlat(e,a,e,t,e,n),Wt.slerpFlat(e,t,e,t,e,a,s)}_lerp(e,t,n,s,r){let a=1-s;for(let o=0;o!==r;++o){let l=t+o;e[l]=e[l]*a+e[n+o]*s}}_lerpAdditive(e,t,n,s,r){for(let a=0;a!==r;++a){let o=t+a;e[o]=e[o]+e[n+a]*s}}},Sp="\\[\\]\\.:\\/",p1=new RegExp("["+Sp+"]","g"),bp="[^"+Sp+"]",m1="[^"+Sp.replace("\\.","")+"]",g1=/((?:WC+[\/:])*)/.source.replace("WC",bp),x1=/(WCOD+)?/.source.replace("WCOD",m1),_1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",bp),v1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",bp),y1=new RegExp("^"+g1+x1+_1+v1+"$"),M1=["material","materials","bones","map"],kh=["__proto__","constructor","prototype"],Rd=class{constructor(e,t,n){let s=n||Vt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Vt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(p1,"")}static parseTrackName(e){let t=y1.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);M1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){tt("PropertyBinding: No target node found for track: "+this.path+".");return}if(kh.includes(n)||kh.includes(t.objectIndex)||kh.includes(s)||kh.includes(r)){ft("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ft("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ft("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ft("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ft("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){ft("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;ft("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){ft("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Vt.Composite=Rd;Vt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Vt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Vt.prototype.GetterByBindingType=[Vt.prototype._getValue_direct,Vt.prototype._getValue_array,Vt.prototype._getValue_arrayElement,Vt.prototype._getValue_toArray];Vt.prototype.SetterByBindingTypeAndVersioning=[[Vt.prototype._setValue_direct,Vt.prototype._setValue_direct_setNeedsUpdate,Vt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_array,Vt.prototype._setValue_array_setNeedsUpdate,Vt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_arrayElement,Vt.prototype._setValue_arrayElement_setNeedsUpdate,Vt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_fromArray,Vt.prototype._setValue_fromArray_setNeedsUpdate,Vt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Tu=class{constructor(){this.isAnimationObjectGroup=!0,this.uuid=Pi(),this._objects=Array.prototype.slice.call(arguments),this.nCachedObjects_=0;let e={};this._indicesByUUID=e;for(let n=0,s=arguments.length;n!==s;++n)e[arguments[n].uuid]=n;this._paths=[],this._parsedPaths=[],this._bindings=[],this._bindingsIndicesByPath={};let t=this;this.stats={objects:{get total(){return t._objects.length},get inUse(){return this.total-t.nCachedObjects_}},get bindingsPerObject(){return t._bindings.length}}}add(){let e=this._objects,t=this._indicesByUUID,n=this._paths,s=this._parsedPaths,r=this._bindings,a=r.length,o,l=e.length,c=this.nCachedObjects_;for(let h=0,f=arguments.length;h!==f;++h){let u=arguments[h],p=u.uuid,m=t[p];if(m===void 0){m=l++,t[p]=m,e.push(u);for(let v=0,d=a;v!==d;++v)r[v].push(new Vt(u,n[v],s[v]))}else if(m<c){o=e[m];let v=--c,d=e[v];t[d.uuid]=m,e[m]=d,t[p]=v,e[v]=u;for(let _=0,w=a;_!==w;++_){let E=r[_],b=E[v],C=E[m];E[m]=b,C===void 0&&(C=new Vt(u,n[_],s[_])),E[v]=C}}else e[m]!==o&&ft("AnimationObjectGroup: Different objects with the same UUID detected. Clean the caches or recreate your infrastructure when reloading scenes.")}this.nCachedObjects_=c}remove(){let e=this._objects,t=this._indicesByUUID,n=this._bindings,s=n.length,r=this.nCachedObjects_;for(let a=0,o=arguments.length;a!==o;++a){let l=arguments[a],c=l.uuid,h=t[c];if(h!==void 0&&h>=r){let f=r++,u=e[f];t[u.uuid]=h,e[h]=u,t[c]=f,e[f]=l;for(let p=0,m=s;p!==m;++p){let v=n[p],d=v[f],_=v[h];v[h]=d,v[f]=_}}}this.nCachedObjects_=r}uncache(){let e=this._objects,t=this._indicesByUUID,n=this._bindings,s=n.length,r=this.nCachedObjects_,a=e.length;for(let o=0,l=arguments.length;o!==l;++o){let c=arguments[o],h=c.uuid,f=t[h];if(f!==void 0)if(delete t[h],f<r){let u=--r,p=e[u],m=--a,v=e[m];f!==u&&(t[p.uuid]=f),e[f]=p,u!==m&&(t[v.uuid]=u),e[u]=v,e.pop();for(let d=0,_=s;d!==_;++d){let w=n[d],E=w[u],b=w[m];w[f]=E,w[u]=b,w.pop()}}else{let u=--a,p=e[u];f!==u&&(t[p.uuid]=f),e[f]=p,e.pop();for(let m=0,v=s;m!==v;++m){let d=n[m];d[f]=d[u],d.pop()}}}this.nCachedObjects_=r}subscribe_(e,t){let n=this._bindingsIndicesByPath,s=n[e],r=this._bindings;if(s!==void 0)return r[s];let a=this._paths,o=this._parsedPaths,l=this._objects,c=l.length,h=this.nCachedObjects_,f=new Array(c);s=r.length,n[e]=s,a.push(e),o.push(t),r.push(f);for(let u=h,p=l.length;u!==p;++u){let m=l[u];f[u]=new Vt(m,e,t)}return f}unsubscribe_(e){let t=this._bindingsIndicesByPath,n=t[e];if(n!==void 0){let s=this._paths,r=this._parsedPaths,a=this._bindings,o=a.length-1,l=a[o],c=s[o];t[c]=n,a[n]=l,a.pop(),r[n]=r[o],r.pop(),s[n]=s[o],s.pop()}}},$l=class{constructor(e,t,n=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=s;let r=t.tracks,a=r.length,o=new Array(a),l={endingStart:$s,endingEnd:$s};for(let c=0;c!==a;++c){let h=r[c].createInterpolant(null);o[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=tp,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let s=this._clip.duration,r=e._clip.duration,a=r/s,o=s/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let s=this._mixer,r=s.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=s._lendControlInterpolant(),this._timeScaleInterpolant=o);let l=o.parameterPositions,c=o.sampleValues;return l[0]=r,l[1]=r+n,c[0]=e/a,c[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let l=(e-r)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case ff:for(let h=0,f=l.length;h!==f;++h)l[h].evaluate(a),c[h].accumulateAdditive(o);break;case Fc:default:for(let h=0,f=l.length;h!==f;++h)l[h].evaluate(a),c[h].accumulate(s,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,s=this.time+e,r=this._loopCount,a=n===np;if(e===0)return r===-1?s:a&&(r&1)===1?t-s:s;if(n===ep){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),s>=t||s<0){let o=Math.floor(s/t);s-=t*o,r+=Math.abs(o);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this._loopCount=r,this.time=s;if(a&&(r&1)===1)return t-s}return s}_setEndings(e,t,n){let s=this._interpolantSettings,r=s.endingStart,a=s.endingEnd;if(n?(s.endingStart=Ks,s.endingEnd=Ks):(e?s.endingStart=this.zeroSlopeAtStart?Ks:$s:s.endingStart=Na,t?s.endingEnd=this.zeroSlopeAtEnd?Ks:$s:s.endingEnd=Na),s.endingStart!==r||s.endingEnd!==a){let o=this._interpolants;for(let l=0,c=o.length;l!==c;++l)o[l]._cachedIndex=0}}_scheduleFading(e,t,n){let s=this._mixer,r=s.time,a=this._weightInterpolant;a===null&&(a=s._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,l=a.sampleValues;return o[0]=r,l[0]=t,o[1]=r+e,l[1]=n,this}},S1=new Float32Array(1),Au=class extends oi{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,s=e._clip.tracks,r=s.length,a=e._propertyBindings,o=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName,h=c.get(l);h===void 0&&(h=new Map,c.set(l,h));for(let f=0;f!==r;++f){let u=s[f],p=u.name,m=h.get(p);if(m!==void 0)++m.referenceCount,a[f]=m;else{if(m=a[f],m!==void 0){m._cacheIndex===null&&(++m.referenceCount,this._addInactiveBinding(m,l,p));continue}let v=t&&t._propertyBindings[f].binding.parsedPath;m=new Jl(Vt.create(n,p,v),u.ValueTypeName,u.getValueSize()),++m.referenceCount,this._addInactiveBinding(m,l,p),a[f]=m}o[f].resultBuffer=m.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip.get(s);this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,n)}let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip=new Map,this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName=new Map,this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let s=this._actions,r=this._actionsByClip,a=r.get(t);if(a===void 0)a={knownActions:[e],actionByRoot:new Map},e._byClipCacheIndex=0,r.set(t,a);else{let o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=s.length,s.push(e),a.actionByRoot.set(n,e)}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],s=e._cacheIndex;n._cacheIndex=s,t[s]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,a=this._actionsByClip,o=a.get(r),l=o.knownActions,c=l[l.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),e._byClipCacheIndex=null;let f=o.actionByRoot,u=(e._localRoot||this._root).uuid;f.delete(u),l.length===0&&a.delete(r),this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let s=this._bindingsByRootAndName,r=this._bindings,a=s.get(t);a===void 0&&(a=new Map,s.set(t,a)),a.set(n,e),e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,s=n.rootNode.uuid,r=n.path,a=this._bindingsByRootAndName,o=a.get(s),l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),o.delete(r),o.size===0&&a.delete(s)}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new to(new Float32Array(2),new Float32Array(2),1,S1),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let s=t||this._root,r=s.uuid,a=typeof e=="string"?or.findByName(s,e):e,o=a!==null?a.uuid:e,l=this._actionsByClip.get(o),c=null;if(n===void 0&&(a!==null?n=a.blendMode:n=Fc),l!==void 0){let f=l.actionByRoot.get(r);if(f!==void 0&&f.blendMode===n)return f;c=l.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;let h=new $l(this,a,t,n);return this._bindAction(h,c),this._addInactiveAction(h,o,r),h}existingAction(e,t){let n=t||this._root,s=n.uuid,r=typeof e=="string"?or.findByName(n,e):e,a=r?r.uuid:e,o=this._actionsByClip.get(a);return o!==void 0&&o.actionByRoot.get(s)||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,s=this.time+=e,r=Math.sign(e),a=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(s,e,r,a);let o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0,this._actions[t]._loopCount=-1;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,s=this._actionsByClip,r=s.get(n);if(r!==void 0){let a=r.knownActions;for(let o=0,l=a.length;o!==l;++o){let c=a[o];this._deactivateAction(c);let h=c._cacheIndex,f=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,f._cacheIndex=h,t[h]=f,t.pop(),this._removeInactiveBindingsForAction(c)}s.delete(n)}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let a of n.values()){let o=a.actionByRoot.get(t);o!==void 0&&(this._deactivateAction(o),this._removeInactiveAction(o))}let s=this._bindingsByRootAndName,r=s.get(t);if(r!==void 0)for(let a of r.values())a.restoreOriginalState(),this._removeInactiveBinding(a)}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}},Eu=class extends za{constructor(e=1,t=1,n=1,s={}){super(e,t,s),this.isRenderTarget3D=!0,this.depth=n;for(let r=0;r<this.textures.length;r++){let a=new Ur(null,e,t,n);a.isRenderTargetTexture=!0,a.renderTarget=this,this.textures[r]=a}this._setTextureOptions(s)}},Cu=class i{constructor(e){this.value=e}clone(){return new i(this.value.clone===void 0?this.value:this.value.clone())}},b1=0,Ru=class extends oi{constructor(){super(),this.isUniformsGroup=!0,Object.defineProperty(this,"id",{value:b1++}),this.name="",this.usage=Oc,this.uniforms=[]}add(e){return this.uniforms.push(e),this}remove(e){let t=this.uniforms.indexOf(e);return t!==-1&&this.uniforms.splice(t,1),this}setName(e){return this.name=e,this}setUsage(e){return this.usage=e,this}dispose(){this.dispatchEvent({type:"dispose"})}copy(e){this.name=e.name,this.usage=e.usage;let t=e.uniforms;this.uniforms.length=0;for(let n=0,s=t.length;n<s;n++){let r=t[n];Array.isArray(r)?this.uniforms.push(r.map(a=>a.clone())):this.uniforms.push(r.clone())}return this}clone(){return new this.constructor().copy(this)}},Pu=class{constructor(e,t,n,s,r,a=!1){this.isGLBufferAttribute=!0,this.name="",this.buffer=e,this.type=t,this.itemSize=n,this.elementSize=s,this.count=r,this.normalized=a,this.version=0}set needsUpdate(e){e===!0&&this.version++}setBuffer(e){return this.buffer=e,this}setType(e,t){return this.type=e,this.elementSize=t,this}setItemSize(e){return this.itemSize=e,this}setCount(e){return this.count=e,this}},Qm=new gt,Iu=class{constructor(e,t,n=0,s=1/0){this.ray=new Es(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Fr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):ft("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Qm.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Qm),this}intersectObject(e,t=!0,n=[]){return Pd(e,this,n,t),n.sort(jm),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Pd(e[s],this,n,t);return n.sort(jm),n}};function jm(i,e){return i.distance-e.distance}function Pd(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Pd(r[a],e,t,!0)}}var Lu=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,tt("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}},Du=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=St(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(St(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},Nu=class{constructor(e=1,t=0,n=0){this.radius=e,this.theta=t,this.y=n}set(e,t,n){return this.radius=e,this.theta=t,this.y=n,this}copy(e){return this.radius=e.radius,this.theta=e.theta,this.y=e.y,this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+n*n),this.theta=Math.atan2(e,n),this.y=t,this}clone(){return new this.constructor().copy(this)}},Uu=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}},e0=new Ae,Kl=class{constructor(e=new Ae(1/0,1/0),t=new Ae(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=e0.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,e0).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},t0=new Y,Gh=new Y,Ea=new Y,Ca=new Y,gd=new Y,w1=new Y,T1=new Y,Fu=class{constructor(e=new Y,t=new Y){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){t0.subVectors(e,this.start),Gh.subVectors(this.end,this.start);let n=Gh.dot(Gh);if(n===0)return 0;let r=Gh.dot(t0)/n;return t&&(r=St(r,0,1)),r}closestPointToPoint(e,t,n){let s=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(s).add(this.start)}distanceSqToLine3(e,t=w1,n=T1){let s=10000000000000001e-32,r,a,o=this.start,l=e.start,c=this.end,h=e.end;Ea.subVectors(c,o),Ca.subVectors(h,l),gd.subVectors(o,l);let f=Ea.dot(Ea),u=Ca.dot(Ca),p=Ca.dot(gd);if(f<=s&&u<=s)return t.copy(o),n.copy(l),t.distanceToSquared(n);if(f<=s)r=0,a=p/u,a=St(a,0,1);else{let m=Ea.dot(gd);if(u<=s)a=0,r=St(-m/f,0,1);else{let v=Ea.dot(Ca),d=f*u-v*v;d!==0?r=St((v*p-m*u)/d,0,1):r=0,a=(v*r+p)/u,a<0?(a=0,r=St(-m/f,0,1)):a>1&&(a=1,r=St((v-m)/f,0,1))}}return t.copy(o).addScaledVector(Ea,r),n.copy(l).addScaledVector(Ca,a),t.distanceToSquared(n)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}},n0=new Y,Ou=class extends Ht{constructor(e,t){super(),this.light=e,this.matrixAutoUpdate=!1,this.color=t,this.type="SpotLightHelper";let n=new yt,s=[0,0,0,0,0,1,0,0,0,1,0,1,0,0,0,-1,0,1,0,0,0,0,1,1,0,0,0,0,-1,1];for(let a=0,o=1,l=32;a<l;a++,o++){let c=a/l*Math.PI*2,h=o/l*Math.PI*2;s.push(Math.cos(c),Math.sin(c),1,Math.cos(h),Math.sin(h),1)}n.setAttribute("position",new Ke(s,3));let r=new Pn({fog:!1,toneMapped:!1});this.cone=new gi(n,r),this.add(this.cone),this.update()}dispose(){super.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),this.parent?(this.parent.updateWorldMatrix(!0),this.matrix.copy(this.parent.matrixWorld).invert().multiply(this.light.matrixWorld)):this.matrix.copy(this.light.matrixWorld),this.matrixWorldNeedsUpdate=!0;let e=this.light.distance?this.light.distance:1e3,t=e*Math.tan(this.light.angle);this.cone.scale.set(t,t,e),n0.setFromMatrixPosition(this.light.target.matrixWorld),this.cone.lookAt(n0),this.color!==void 0?this.cone.material.color.set(this.color):this.cone.material.color.copy(this.light.color)}},Js=new Y,Vh=new gt,xd=new gt,Bu=class extends gi{constructor(e){let t=mg(e),n=new yt,s=[],r=[];for(let c=0;c<t.length;c++){let h=t[c];h.parent&&h.parent.isBone&&(s.push(0,0,0),s.push(0,0,0),r.push(0,0,0),r.push(0,0,0))}n.setAttribute("position",new Ke(s,3)),n.setAttribute("color",new Ke(r,3));let a=new Pn({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super(n,a),this.isSkeletonHelper=!0,this.type="SkeletonHelper",this.root=e,this.bones=t,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1;let o=new Re(255),l=new Re(65280);this.setColors(o,l)}updateMatrixWorld(e){let t=this.bones,n=this.geometry,s=n.getAttribute("position");xd.copy(this.root.matrixWorld).invert();for(let r=0,a=0;r<t.length;r++){let o=t[r];o.parent&&o.parent.isBone&&(Vh.multiplyMatrices(xd,o.matrixWorld),Js.setFromMatrixPosition(Vh),s.setXYZ(a,Js.x,Js.y,Js.z),Vh.multiplyMatrices(xd,o.parent.matrixWorld),Js.setFromMatrixPosition(Vh),s.setXYZ(a+1,Js.x,Js.y,Js.z),a+=2)}n.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(e)}setColors(e,t){let s=this.geometry.getAttribute("color");for(let r=0;r<s.count;r+=2)s.setXYZ(r,e.r,e.g,e.b),s.setXYZ(r+1,t.r,t.g,t.b);return s.needsUpdate=!0,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};function mg(i){let e=[];i.isBone===!0&&e.push(i);for(let t=0;t<i.children.length;t++)e.push(...mg(i.children[t]));return e}var zu=class extends _t{constructor(e,t,n){let s=new nn(t,4,2),r=new At({wireframe:!0,fog:!1,toneMapped:!1});super(s,r),this.light=e,this.color=n,this.type="PointLightHelper",this.matrix=this.light.matrixWorld,this.matrixAutoUpdate=!1,this.update()}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}update(){this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),this.color!==void 0?this.material.color.set(this.color):this.material.color.copy(this.light.color)}},A1=new Y,i0=new Re,s0=new Re,ku=class extends Ht{constructor(e,t,n){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="HemisphereLightHelper";let s=new Qa(t);s.rotateY(Math.PI*.5),this.material=new At({wireframe:!0,fog:!1,toneMapped:!1}),this.color===void 0&&(this.material.vertexColors=!0);let r=s.getAttribute("position"),a=new Float32Array(r.count*3);s.setAttribute("color",new Lt(a,3)),this.add(new _t(s,this.material)),this.update()}dispose(){super.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}update(){let e=this.children[0];if(this.color!==void 0)this.material.color.set(this.color);else{let t=e.geometry.getAttribute("color");i0.copy(this.light.color),s0.copy(this.light.groundColor);for(let n=0,s=t.count;n<s;n++){let r=n<s/2?i0:s0;t.setXYZ(n,r.r,r.g,r.b)}t.needsUpdate=!0}this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),e.lookAt(A1.setFromMatrixPosition(this.light.matrixWorld).negate())}},Gu=class extends gi{constructor(e=10,t=10,n=4473924,s=8947848){n=new Re(n),s=new Re(s);let r=t/2,a=e/t,o=e/2,l=[],c=[];for(let u=0,p=0,m=-o;u<=t;u++,m+=a){l.push(-o,0,m,o,0,m),l.push(m,0,-o,m,0,o);let v=u===r?n:s;v.toArray(c,p),p+=3,v.toArray(c,p),p+=3,v.toArray(c,p),p+=3,v.toArray(c,p),p+=3}let h=new yt;h.setAttribute("position",new Ke(l,3)),h.setAttribute("color",new Ke(c,3));let f=new Pn({vertexColors:!0,toneMapped:!1});super(h,f),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},Vu=class extends gi{constructor(e=10,t=16,n=8,s=64,r=4473924,a=8947848){r=new Re(r),a=new Re(a);let o=[],l=[];if(t>1)for(let f=0;f<t;f++){let u=f/t*(Math.PI*2),p=Math.sin(u)*e,m=Math.cos(u)*e;o.push(0,0,0),o.push(p,0,m);let v=f&1?r:a;l.push(v.r,v.g,v.b),l.push(v.r,v.g,v.b)}for(let f=0;f<n;f++){let u=f&1?r:a,p=e-e/n*f;for(let m=0;m<s;m++){let v=m/s*(Math.PI*2),d=Math.sin(v)*p,_=Math.cos(v)*p;o.push(d,0,_),l.push(u.r,u.g,u.b),v=(m+1)/s*(Math.PI*2),d=Math.sin(v)*p,_=Math.cos(v)*p,o.push(d,0,_),l.push(u.r,u.g,u.b)}}let c=new yt;c.setAttribute("position",new Ke(o,3)),c.setAttribute("color",new Ke(l,3));let h=new Pn({vertexColors:!0,toneMapped:!1});super(c,h),this.type="PolarGridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},r0=new Y,Hh=new Y,a0=new Y,Hu=class extends Ht{constructor(e,t,n){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="DirectionalLightHelper",t===void 0&&(t=1);let s=new yt;s.setAttribute("position",new Ke([-t,t,0,t,t,0,t,-t,0,-t,-t,0,-t,t,0],3));let r=new Pn({fog:!1,toneMapped:!1});this.lightPlane=new Gi(s,r),this.add(this.lightPlane),s=new yt,s.setAttribute("position",new Ke([0,0,0,0,0,1],3)),this.targetLine=new Gi(s,r),this.add(this.targetLine),this.update()}dispose(){super.dispose(),this.lightPlane.geometry.dispose(),this.lightPlane.material.dispose(),this.targetLine.geometry.dispose(),this.targetLine.material.dispose()}update(){this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),r0.setFromMatrixPosition(this.light.matrixWorld),Hh.setFromMatrixPosition(this.light.target.matrixWorld),a0.subVectors(Hh,r0),this.lightPlane.lookAt(Hh),this.color!==void 0?(this.lightPlane.material.color.set(this.color),this.targetLine.material.color.set(this.color)):(this.lightPlane.material.color.copy(this.light.color),this.targetLine.material.color.copy(this.light.color)),this.targetLine.lookAt(Hh),this.targetLine.scale.z=a0.length()}},Wh=new Y,cn=new Wi,Wu=class extends gi{constructor(e){let t=new yt,n=new Pn({color:16777215,vertexColors:!0,toneMapped:!1}),s=[],r=[],a={};o("n1","n2"),o("n2","n4"),o("n4","n3"),o("n3","n1"),o("f1","f2"),o("f2","f4"),o("f4","f3"),o("f3","f1"),o("n1","f1"),o("n2","f2"),o("n3","f3"),o("n4","f4"),o("p","n1"),o("p","n2"),o("p","n3"),o("p","n4"),o("u1","u2"),o("u2","u3"),o("u3","u1"),o("c","t"),o("p","c"),o("cn1","cn2"),o("cn3","cn4"),o("cf1","cf2"),o("cf3","cf4");function o(m,v){l(m),l(v)}function l(m){s.push(0,0,0),r.push(0,0,0),a[m]===void 0&&(a[m]=[]),a[m].push(s.length/3-1)}t.setAttribute("position",new Ke(s,3)),t.setAttribute("color",new Ke(r,3)),super(t,n),this.type="CameraHelper",this.camera=e,this.camera.updateProjectionMatrix&&this.camera.updateProjectionMatrix(),this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.pointMap=a,this.update();let c=new Re(16755200),h=new Re(16711680),f=new Re(43775),u=new Re(16777215),p=new Re(3355443);this.setColors(c,h,f,u,p)}setColors(e,t,n,s,r){let o=this.geometry.getAttribute("color");return o.setXYZ(0,e.r,e.g,e.b),o.setXYZ(1,e.r,e.g,e.b),o.setXYZ(2,e.r,e.g,e.b),o.setXYZ(3,e.r,e.g,e.b),o.setXYZ(4,e.r,e.g,e.b),o.setXYZ(5,e.r,e.g,e.b),o.setXYZ(6,e.r,e.g,e.b),o.setXYZ(7,e.r,e.g,e.b),o.setXYZ(8,e.r,e.g,e.b),o.setXYZ(9,e.r,e.g,e.b),o.setXYZ(10,e.r,e.g,e.b),o.setXYZ(11,e.r,e.g,e.b),o.setXYZ(12,e.r,e.g,e.b),o.setXYZ(13,e.r,e.g,e.b),o.setXYZ(14,e.r,e.g,e.b),o.setXYZ(15,e.r,e.g,e.b),o.setXYZ(16,e.r,e.g,e.b),o.setXYZ(17,e.r,e.g,e.b),o.setXYZ(18,e.r,e.g,e.b),o.setXYZ(19,e.r,e.g,e.b),o.setXYZ(20,e.r,e.g,e.b),o.setXYZ(21,e.r,e.g,e.b),o.setXYZ(22,e.r,e.g,e.b),o.setXYZ(23,e.r,e.g,e.b),o.setXYZ(24,t.r,t.g,t.b),o.setXYZ(25,t.r,t.g,t.b),o.setXYZ(26,t.r,t.g,t.b),o.setXYZ(27,t.r,t.g,t.b),o.setXYZ(28,t.r,t.g,t.b),o.setXYZ(29,t.r,t.g,t.b),o.setXYZ(30,t.r,t.g,t.b),o.setXYZ(31,t.r,t.g,t.b),o.setXYZ(32,n.r,n.g,n.b),o.setXYZ(33,n.r,n.g,n.b),o.setXYZ(34,n.r,n.g,n.b),o.setXYZ(35,n.r,n.g,n.b),o.setXYZ(36,n.r,n.g,n.b),o.setXYZ(37,n.r,n.g,n.b),o.setXYZ(38,s.r,s.g,s.b),o.setXYZ(39,s.r,s.g,s.b),o.setXYZ(40,r.r,r.g,r.b),o.setXYZ(41,r.r,r.g,r.b),o.setXYZ(42,r.r,r.g,r.b),o.setXYZ(43,r.r,r.g,r.b),o.setXYZ(44,r.r,r.g,r.b),o.setXYZ(45,r.r,r.g,r.b),o.setXYZ(46,r.r,r.g,r.b),o.setXYZ(47,r.r,r.g,r.b),o.setXYZ(48,r.r,r.g,r.b),o.setXYZ(49,r.r,r.g,r.b),o.needsUpdate=!0,this}update(){let e=this.geometry,t=this.pointMap,n=1,s=1,r,a;if(cn.projectionMatrixInverse.copy(this.camera.projectionMatrixInverse),this.camera.reversedDepth===!0)r=1,a=0;else if(this.camera.coordinateSystem===ai)r=-1,a=1;else if(this.camera.coordinateSystem===Qs)r=0,a=1;else throw new Error("THREE.CameraHelper.update(): Invalid coordinate system: "+this.camera.coordinateSystem);pn("c",t,e,cn,0,0,r),pn("t",t,e,cn,0,0,a),pn("n1",t,e,cn,-n,-s,r),pn("n2",t,e,cn,n,-s,r),pn("n3",t,e,cn,-n,s,r),pn("n4",t,e,cn,n,s,r),pn("f1",t,e,cn,-n,-s,a),pn("f2",t,e,cn,n,-s,a),pn("f3",t,e,cn,-n,s,a),pn("f4",t,e,cn,n,s,a),pn("u1",t,e,cn,n*.7,s*1.1,r),pn("u2",t,e,cn,-n*.7,s*1.1,r),pn("u3",t,e,cn,0,s*2,r),pn("cf1",t,e,cn,-n,0,a),pn("cf2",t,e,cn,n,0,a),pn("cf3",t,e,cn,0,-s,a),pn("cf4",t,e,cn,0,s,a),pn("cn1",t,e,cn,-n,0,r),pn("cn2",t,e,cn,n,0,r),pn("cn3",t,e,cn,0,-s,r),pn("cn4",t,e,cn,0,s,r),e.getAttribute("position").needsUpdate=!0}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};function pn(i,e,t,n,s,r,a){Wh.set(s,r,a).unproject(n);let o=e[i];if(o!==void 0){let l=t.getAttribute("position");for(let c=0,h=o.length;c<h;c++)l.setXYZ(o[c],Wh.x,Wh.y,Wh.z)}}var Xh=new wn,Xu=class extends gi{constructor(e,t=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),s=new Float32Array(24),r=new yt;r.setIndex(new Lt(n,1)),r.setAttribute("position",new Lt(s,3)),super(r,new Pn({color:t,toneMapped:!1})),this.object=e,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0&&Xh.setFromObject(this.object),Xh.isEmpty())return;let e=Xh.min,t=Xh.max,n=this.geometry.attributes.position,s=n.array;s[0]=t.x,s[1]=t.y,s[2]=t.z,s[3]=e.x,s[4]=t.y,s[5]=t.z,s[6]=e.x,s[7]=e.y,s[8]=t.z,s[9]=t.x,s[10]=e.y,s[11]=t.z,s[12]=t.x,s[13]=t.y,s[14]=e.z,s[15]=e.x,s[16]=t.y,s[17]=e.z,s[18]=e.x,s[19]=e.y,s[20]=e.z,s[21]=t.x,s[22]=e.y,s[23]=e.z,n.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(e){return this.object=e,this.update(),this}copy(e,t){return super.copy(e,t),this.object=e.object,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},qu=class extends gi{constructor(e,t=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),s=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],r=new yt;r.setIndex(new Lt(n,1)),r.setAttribute("position",new Ke(s,3)),super(r,new Pn({color:t,toneMapped:!1})),this.box=e,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(e){let t=this.box;t.isEmpty()||(t.getCenter(this.position),t.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(e))}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},Yu=class extends Gi{constructor(e,t=1,n=16776960){let s=n,r=[1,-1,0,-1,1,0,-1,-1,0,1,1,0,-1,1,0,-1,-1,0,1,-1,0,1,1,0],a=new yt;a.setAttribute("position",new Ke(r,3)),a.computeBoundingSphere(),super(a,new Pn({color:s,toneMapped:!1})),this.type="PlaneHelper",this.plane=e,this.size=t;let o=[1,1,0,-1,1,0,-1,-1,0,1,1,0,-1,-1,0,1,-1,0],l=new yt;l.setAttribute("position",new Ke(o,3)),l.computeBoundingSphere(),this.add(new _t(l,new At({color:s,opacity:.2,transparent:!0,depthWrite:!1,toneMapped:!1})))}updateMatrixWorld(e){this.position.set(0,0,0),this.scale.set(.5*this.size,.5*this.size,1),this.lookAt(this.plane.normal),this.translateZ(-this.plane.constant),super.updateMatrixWorld(e)}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}},o0=new Y,qh,_d,Zu=class extends Ht{constructor(e=new Y(0,0,1),t=new Y(0,0,0),n=1,s=16776960,r=n*.2,a=r*.2){super(),this.type="ArrowHelper",qh===void 0&&(qh=new yt,qh.setAttribute("position",new Ke([0,0,0,0,1,0],3)),_d=new rr(.5,1,5,1),_d.translate(0,-.5,0)),this.position.copy(t),this.line=new Gi(qh,new Pn({color:s,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new _t(_d,new At({color:s,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(e),this.setLength(n,r,a)}setDirection(e){if(e.y>.99999)this.quaternion.set(0,0,0,1);else if(e.y<-.99999)this.quaternion.set(1,0,0,0);else{o0.set(e.z,0,-e.x).normalize();let t=Math.acos(e.y);this.quaternion.setFromAxisAngle(o0,t)}}setLength(e,t=e*.2,n=t*.2){this.line.scale.set(1,Math.max(1e-4,e-t),1),this.line.updateMatrix(),this.cone.scale.set(n,t,n),this.cone.position.y=e,this.cone.updateMatrix()}setColor(e){this.line.material.color.set(e),this.cone.material.color.set(e)}copy(e){return super.copy(e,!1),this.line.copy(e.line),this.cone.copy(e.cone),this}dispose(){super.dispose(),this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}},Ju=class extends gi{constructor(e=1){let t=[0,0,0,e,0,0,0,0,0,0,e,0,0,0,0,0,0,e],n=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],s=new yt;s.setAttribute("position",new Ke(t,3)),s.setAttribute("color",new Ke(n,3));let r=new Pn({vertexColors:!0,toneMapped:!1});super(s,r),this.type="AxesHelper"}setColors(e,t,n){let s=new Re,r=this.geometry.attributes.color.array;return s.set(e),s.toArray(r,0),s.toArray(r,3),s.set(t),s.toArray(r,6),s.toArray(r,9),s.set(n),s.toArray(r,12),s.toArray(r,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},$u=class{constructor(){this.type="ShapePath",this.color=new Re,this.subPaths=[],this.currentPath=null,this.userData={}}moveTo(e,t){return this.currentPath=new rs,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,n,s){return this.currentPath.quadraticCurveTo(e,t,n,s),this}bezierCurveTo(e,t,n,s,r,a){return this.currentPath.bezierCurveTo(e,t,n,s,r,a),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(){function e(l,c){let h=!1,f=c.length;for(let u=0,p=f-1;u<f;p=u++){let m=c[u],v=c[p];m.y>l.y!=v.y>l.y&&l.x<(v.x-m.x)*(l.y-m.y)/(v.y-m.y)+m.x&&(h=!h)}return h}function t(l,c){let h=c.getCenter(new Ae);if(e(h,l))return h;let f=h.y,u=[],p=l.length;for(let m=0;m<p;m++){let v=l[m],d=l[(m+1)%p];if(v.y>f!=d.y>f){let _=v.x+(f-v.y)*(d.x-v.x)/(d.y-v.y);u.push(_)}}return u.length>1&&(u.sort((m,v)=>m-v),h.x=(u[0]+u[1])/2),h}let n=this.userData.style&&this.userData.style.fillRule||"nonzero";n!=="nonzero"&&n!=="evenodd"&&(tt('Fill-rule "'+n+'" is not supported, falling back to "nonzero".'),n="nonzero");let s=n==="nonzero"?(l=>l!==0):(l=>(l&1)!==0),r=[];for(let l of this.subPaths){let c=l.getPoints();if(c.length<3)continue;let h=bi.area(c);if(h===0)continue;let f=new Kl;for(let u=0;u<c.length;u++)f.expandByPoint(c[u]);r.push({subPath:l,points:c,boundingBox:f,interiorPoint:t(c,f),absArea:Math.abs(h),winding:h<0?-1:1,container:null,exclude:!1,role:null})}r.sort((l,c)=>c.absArea-l.absArea);for(let l=0;l<r.length;l++){let c=r[l],h=0;for(let f=l-1;f>=0;f--){let u=r[f];if(u.boundingBox.containsBox(c.boundingBox)&&e(c.interiorPoint,u.points)){c.container=u.exclude?u.container:u,h=u.winding,c.winding+=h;break}}s(c.winding)===s(h)&&(c.exclude=!0)}for(let l of r)l.exclude||(l.role=l.container===null||l.container.role==="hole"?"outer":"hole");let a=[],o=new Map;for(let l of r){if(l.exclude||l.role!=="outer")continue;let c=new On;c.curves=l.subPath.curves,a.push(c),o.set(l,c)}for(let l of r){if(l.exclude||l.role!=="hole")continue;let c=o.get(l.container);if(!c)continue;let h=new rs;h.curves=l.subPath.curves,c.holes.push(h)}return a}},Ku=class extends oi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}},ws=E1();function E1(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function C1(i){Math.abs(i)>65504&&tt("DataUtils.toHalfFloat(): Value out of range."),i=St(i,-65504,65504),ws.floatView[0]=i;let e=ws.uint32View[0],t=e>>23&511;return ws.baseTable[t]+((e&8388607)>>ws.shiftTable[t])}function R1(i){let e=i>>10;return ws.uint32View[0]=ws.mantissaTable[ws.offsetTable[e]+(i&1023)]+ws.exponentTable[e],ws.floatView[0]}var Qu=class{static toHalfFloat(e){return C1(e)}static fromHalfFloat(e){return R1(e)}};function P1(i,e){let t=i.image&&i.image.width?i.image.width/i.image.height:1;return t>e?(i.repeat.x=1,i.repeat.y=t/e,i.offset.x=0,i.offset.y=(1-i.repeat.y)/2):(i.repeat.x=e/t,i.repeat.y=1,i.offset.x=(1-i.repeat.x)/2,i.offset.y=0),i}function I1(i,e){let t=i.image&&i.image.width?i.image.width/i.image.height:1;return t>e?(i.repeat.x=e/t,i.repeat.y=1,i.offset.x=(1-i.repeat.x)/2,i.offset.y=0):(i.repeat.x=1,i.repeat.y=t/e,i.offset.x=0,i.offset.y=(1-i.repeat.y)/2),i}function L1(i){return i.repeat.x=1,i.repeat.y=1,i.offset.x=0,i.offset.y=0,i}function _f(i,e,t,n){let s=D1(n);switch(t){case hf:return i*e;case ic:return i*e/s.components*s.byteLength;case go:return i*e/s.components*s.byteLength;case Fs:return i*e*2/s.components*s.byteLength;case sc:return i*e*2/s.components*s.byteLength;case uf:return i*e*3/s.components*s.byteLength;case Qn:return i*e*4/s.components*s.byteLength;case rc:return i*e*4/s.components*s.byteLength;case xo:case _o:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case vo:case yo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case oc:case cc:return Math.max(i,16)*Math.max(e,8)/4;case ac:case lc:return Math.max(i,8)*Math.max(e,8)/2;case hc:case uc:case dc:case pc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case fc:case Mo:case mc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case gc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case xc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case _c:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case vc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case yc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Mc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Sc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case bc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case wc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Tc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ac:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ec:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Cc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Rc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Pc:case Ic:case Lc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Dc:case Nc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case So:case Uc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function D1(i){switch(i){case ti:case af:return{byteLength:1,components:1};case ia:case of:case tn:return{byteLength:2,components:1};case tc:case nc:return{byteLength:2,components:4};case _i:case ec:case Tn:return{byteLength:4,components:1};case lf:case cf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}var ju=class{static contain(e,t){return P1(e,t)}static cover(e,t){return I1(e,t)}static fill(e){return L1(e)}static getByteLength(e,t,n,s){return _f(e,t,n,s)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?tt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Og(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function N1(i){let e=new WeakMap;function t(l,c){let h=l.array,f=l.usage,u=h.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,h,f),l.onUploadCallback();let m;if(h instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=i.HALF_FLOAT;else if(h instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=i.SHORT;else if(h instanceof Uint32Array)m=i.UNSIGNED_INT;else if(h instanceof Int32Array)m=i.INT;else if(h instanceof Int8Array)m=i.BYTE;else if(h instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let f=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,f);else{u.sort(s);let p=0;for(let m=1;m<u.length;m++){let v=u[p],d=u[m];d.start<=v.start+v.count+1?v.count=Math.max(v.count,d.start+d.count-v.start):(++p,u[p]=d)}u.length=p+1;for(let m=0,v=u.length;m<v;m++){let d=u[m];i.bufferSubData(h,d.start*f.BYTES_PER_ELEMENT,f,d.start,d.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=e.get(l);(!f||f.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var U1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,F1=`#ifdef USE_ALPHAHASH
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
#endif`,O1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,B1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,z1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,k1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,G1=`#ifdef USE_AOMAP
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
#endif`,V1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,H1=`#ifdef USE_BATCHING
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
#endif`,W1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,X1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,q1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Y1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Z1=`#ifdef USE_IRIDESCENCE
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
#endif`,J1=`#ifdef USE_BUMPMAP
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
#endif`,$1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,K1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Q1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,j1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ev=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,tv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,nv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,iv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,sv=`#define PI 3.141592653589793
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
} // validated`,rv=`vec3 transformedNormal = objectNormal;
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
#endif`,av=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ov=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,lv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,cv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,hv="gl_FragColor = linearToOutputTexel( gl_FragColor );",uv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,fv=`#ifdef USE_ENVMAP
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
#endif`,dv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,pv=`#ifdef USE_ENVMAP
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
#endif`,mv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,gv=`#ifdef USE_ENVMAP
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
#endif`,xv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_v=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,vv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,yv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Mv=`#ifdef USE_GRADIENTMAP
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
}`,Sv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,bv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,wv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Tv=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Av=`#ifdef USE_ANISOTROPY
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
#endif`,Ev=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Cv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Rv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Pv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Iv=`PhysicalMaterial material;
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
#endif`,Lv=`uniform sampler2D dfgLUT;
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
}`,Dv=`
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
#endif`,Nv=`#if defined( RE_IndirectDiffuse )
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
#endif`,Uv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Fv=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Ov=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Bv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Gv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Vv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Hv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Wv=`#if defined( USE_POINTS_UV )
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
#endif`,Xv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,qv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Yv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Zv=`#if defined( USE_MORPHCOLORS )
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
#endif`,Jv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$v=`#ifdef USE_MORPHTARGETS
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
#endif`,Kv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,jv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ey=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ty=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ny=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,iy=`#ifdef USE_NORMALMAP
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
#endif`,sy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ry=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ay=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,oy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ly=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,cy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,hy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,uy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,fy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,py=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,my=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,gy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_y=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,yy=`float getShadowMask() {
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
}`,My=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Sy=`#ifdef USE_SKINNING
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
#endif`,by=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,wy=`#ifdef USE_SKINNING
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
#endif`,Ty=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ay=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ey=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Cy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ry=`#ifdef USE_TRANSMISSION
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
#endif`,Py=`#ifdef USE_TRANSMISSION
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
#endif`,Iy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ly=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ny=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Uy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Fy=`uniform sampler2D t2D;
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
}`,Oy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,By=`uniform float backgroundBlurriness;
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
}`,zy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ky=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gy=`#include <common>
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
}`,Vy=`#if DEPTH_PACKING == 3200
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
}`,Hy=`#define DISTANCE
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
}`,Wy=`#define DISTANCE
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
}`,Xy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,qy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yy=`uniform float scale;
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
}`,Zy=`uniform vec3 diffuse;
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
}`,Jy=`#include <common>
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
}`,$y=`uniform vec3 diffuse;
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
}`,Ky=`#define LAMBERT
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
}`,Qy=`#define LAMBERT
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
}`,jy=`#define MATCAP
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
}`,eM=`#define MATCAP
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
}`,tM=`#define NORMAL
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
}`,nM=`#define NORMAL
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
}`,iM=`#define PHONG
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
}`,sM=`#define PHONG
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
}`,rM=`#define STANDARD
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
}`,aM=`#define STANDARD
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
}`,oM=`#define TOON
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
}`,lM=`#define TOON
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
}`,cM=`uniform float size;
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
}`,hM=`uniform vec3 diffuse;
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
}`,uM=`#include <common>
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
}`,fM=`uniform vec3 color;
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
}`,dM=`uniform float rotation;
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
}`,pM=`uniform vec3 diffuse;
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
}`,Et={alphahash_fragment:U1,alphahash_pars_fragment:F1,alphamap_fragment:O1,alphamap_pars_fragment:B1,alphatest_fragment:z1,alphatest_pars_fragment:k1,aomap_fragment:G1,aomap_pars_fragment:V1,batching_pars_vertex:H1,batching_vertex:W1,begin_vertex:X1,beginnormal_vertex:q1,bsdfs:Y1,iridescence_fragment:Z1,bumpmap_pars_fragment:J1,clipping_planes_fragment:$1,clipping_planes_pars_fragment:K1,clipping_planes_pars_vertex:Q1,clipping_planes_vertex:j1,color_fragment:ev,color_pars_fragment:tv,color_pars_vertex:nv,color_vertex:iv,common:sv,defaultnormal_vertex:rv,displacementmap_pars_vertex:av,displacementmap_vertex:ov,emissivemap_fragment:lv,emissivemap_pars_fragment:cv,colorspace_fragment:hv,colorspace_pars_fragment:uv,envmap_fragment:fv,envmap_common_pars_fragment:dv,envmap_pars_fragment:pv,envmap_pars_vertex:mv,envmap_physical_pars_fragment:Av,envmap_vertex:gv,fog_vertex:xv,fog_pars_vertex:_v,fog_fragment:vv,fog_pars_fragment:yv,gradientmap_pars_fragment:Mv,lightmap_pars_fragment:Sv,lights_lambert_fragment:bv,lights_lambert_pars_fragment:wv,lights_pars_begin:Tv,lights_toon_fragment:Ev,lights_toon_pars_fragment:Cv,lights_phong_fragment:Rv,lights_phong_pars_fragment:Pv,lights_physical_fragment:Iv,lights_physical_pars_fragment:Lv,lights_fragment_begin:Dv,lights_fragment_maps:Nv,lights_fragment_end:Uv,lightprobes_pars_fragment:Fv,logdepthbuf_fragment:Ov,logdepthbuf_pars_fragment:Bv,logdepthbuf_pars_vertex:zv,logdepthbuf_vertex:kv,map_fragment:Gv,map_pars_fragment:Vv,map_particle_fragment:Hv,map_particle_pars_fragment:Wv,metalnessmap_fragment:Xv,metalnessmap_pars_fragment:qv,morphinstance_vertex:Yv,morphcolor_vertex:Zv,morphnormal_vertex:Jv,morphtarget_pars_vertex:$v,morphtarget_vertex:Kv,normal_fragment_begin:Qv,normal_fragment_maps:jv,normal_pars_fragment:ey,normal_pars_vertex:ty,normal_vertex:ny,normalmap_pars_fragment:iy,clearcoat_normal_fragment_begin:sy,clearcoat_normal_fragment_maps:ry,clearcoat_pars_fragment:ay,iridescence_pars_fragment:oy,opaque_fragment:ly,packing:cy,premultiplied_alpha_fragment:hy,project_vertex:uy,dithering_fragment:fy,dithering_pars_fragment:dy,roughnessmap_fragment:py,roughnessmap_pars_fragment:my,shadowmap_pars_fragment:gy,shadowmap_pars_vertex:_y,shadowmap_vertex:vy,shadowmask_pars_fragment:yy,skinbase_vertex:My,skinning_pars_vertex:Sy,skinning_vertex:by,skinnormal_vertex:wy,specularmap_fragment:Ty,specularmap_pars_fragment:Ay,tonemapping_fragment:Ey,tonemapping_pars_fragment:Cy,transmission_fragment:Ry,transmission_pars_fragment:Py,uv_pars_fragment:Iy,uv_pars_vertex:Ly,uv_vertex:Dy,worldpos_vertex:Ny,background_vert:Uy,background_frag:Fy,backgroundCube_vert:Oy,backgroundCube_frag:By,cube_vert:zy,cube_frag:ky,depth_vert:Gy,depth_frag:Vy,distance_vert:Hy,distance_frag:Wy,equirect_vert:Xy,equirect_frag:qy,linedashed_vert:Yy,linedashed_frag:Zy,meshbasic_vert:Jy,meshbasic_frag:$y,meshlambert_vert:Ky,meshlambert_frag:Qy,meshmatcap_vert:jy,meshmatcap_frag:eM,meshnormal_vert:tM,meshnormal_frag:nM,meshphong_vert:iM,meshphong_frag:sM,meshphysical_vert:rM,meshphysical_frag:aM,meshtoon_vert:oM,meshtoon_frag:lM,points_vert:cM,points_frag:hM,shadow_vert:uM,shadow_frag:fM,sprite_vert:dM,sprite_frag:pM},wo=class extends Xt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new sr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new yn(5,5,5),r=new Dt({name:"CubemapFromEquirect",uniforms:sa(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:fn,blending:cs});r.uniforms.tEquirect.value=t;let a=new _t(s,r),o=t.minFilter;return t.minFilter===us&&(t.minFilter=$t),new Jr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Mf=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Jr(1,10,null),this._boxMesh=new _t(new yn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Ci||e.mapping===hs?(this._cubemapMaterial===null&&(this._cubemapMaterial=xg(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=gg(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xg(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gg(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Sf(i,e,t){return new wo(i,{minFilter:us,generateMipmaps:e,type:tn,colorSpace:Ua,depthBuffer:t})}function To(i,e,t){return new Dt({name:i,uniforms:e,vertexShader:Et.cube_vert,fragmentShader:t,side:fn,blending:cs,depthTest:!1,depthWrite:!1})}function gg(i){return To(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function xg(i){return To(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var mM=256,_g=256,gM=512,Ap=class{constructor(e){this._cubeMapGenerator=new Mf(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Bc(6/r),16),mM),o=Math.min(2*a,_g),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Sf(a,!1,!1),n.texture.minFilter=$t);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=xM());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Ci||e.mapping===hs?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Bc(s),_g),gM);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Sf(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function xM(){return To("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var nt={common:{diffuse:{value:new Re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new wt},alphaMap:{value:null},alphaMapTransform:{value:new wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new wt}},envmap:{envMap:{value:null},envMapRotation:{value:new wt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new wt},normalScale:{value:new Ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Re(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new wt},alphaTest:{value:0},uvTransform:{value:new wt}},sprite:{diffuse:{value:new Re(16777215)},opacity:{value:1},center:{value:new Ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new wt},alphaMap:{value:null},alphaMapTransform:{value:new wt},alphaTest:{value:0}}},Zi={basic:{uniforms:Xn([nt.common,nt.specularmap,nt.envmap,nt.aomap,nt.lightmap,nt.fog]),vertexShader:Et.meshbasic_vert,fragmentShader:Et.meshbasic_frag},lambert:{uniforms:Xn([nt.common,nt.specularmap,nt.envmap,nt.aomap,nt.lightmap,nt.emissivemap,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.fog,nt.lights,{emissive:{value:new Re(0)},envMapIntensity:{value:1}}]),vertexShader:Et.meshlambert_vert,fragmentShader:Et.meshlambert_frag},phong:{uniforms:Xn([nt.common,nt.specularmap,nt.envmap,nt.aomap,nt.lightmap,nt.emissivemap,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.fog,nt.lights,{emissive:{value:new Re(0)},specular:{value:new Re(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Et.meshphong_vert,fragmentShader:Et.meshphong_frag},standard:{uniforms:Xn([nt.common,nt.envmap,nt.aomap,nt.lightmap,nt.emissivemap,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.roughnessmap,nt.metalnessmap,nt.fog,nt.lights,{emissive:{value:new Re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Et.meshphysical_vert,fragmentShader:Et.meshphysical_frag},toon:{uniforms:Xn([nt.common,nt.aomap,nt.lightmap,nt.emissivemap,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.gradientmap,nt.fog,nt.lights,{emissive:{value:new Re(0)}}]),vertexShader:Et.meshtoon_vert,fragmentShader:Et.meshtoon_frag},matcap:{uniforms:Xn([nt.common,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.fog,{matcap:{value:null}}]),vertexShader:Et.meshmatcap_vert,fragmentShader:Et.meshmatcap_frag},points:{uniforms:Xn([nt.points,nt.fog]),vertexShader:Et.points_vert,fragmentShader:Et.points_frag},dashed:{uniforms:Xn([nt.common,nt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Et.linedashed_vert,fragmentShader:Et.linedashed_frag},depth:{uniforms:Xn([nt.common,nt.displacementmap]),vertexShader:Et.depth_vert,fragmentShader:Et.depth_frag},normal:{uniforms:Xn([nt.common,nt.bumpmap,nt.normalmap,nt.displacementmap,{opacity:{value:1}}]),vertexShader:Et.meshnormal_vert,fragmentShader:Et.meshnormal_frag},sprite:{uniforms:Xn([nt.sprite,nt.fog]),vertexShader:Et.sprite_vert,fragmentShader:Et.sprite_frag},background:{uniforms:{uvTransform:{value:new wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Et.background_vert,fragmentShader:Et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new wt}},vertexShader:Et.backgroundCube_vert,fragmentShader:Et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Et.cube_vert,fragmentShader:Et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Et.equirect_vert,fragmentShader:Et.equirect_frag},distance:{uniforms:Xn([nt.common,nt.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Et.distance_vert,fragmentShader:Et.distance_frag},shadow:{uniforms:Xn([nt.lights,nt.fog,{color:{value:new Re(0)},opacity:{value:1}}]),vertexShader:Et.shadow_vert,fragmentShader:Et.shadow_frag}};Zi.physical={uniforms:Xn([Zi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new wt},clearcoatNormalScale:{value:new Ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new wt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new wt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new wt},sheen:{value:0},sheenColor:{value:new Re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new wt},transmissionSamplerSize:{value:new Ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new wt},attenuationDistance:{value:0},attenuationColor:{value:new Re(0)},specularColor:{value:new Re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new wt},anisotropyVector:{value:new Ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new wt}}]),vertexShader:Et.meshphysical_vert,fragmentShader:Et.meshphysical_frag};var vf={r:0,b:0,g:0},_M=new gt,Bg=new wt;Bg.set(-1,0,0,0,1,0,0,0,1);function vM(i,e,t,n,s,r){let a=new Re(0),o=s===!0?0:1,l,c,h=null,f=0,u=null,p=new WeakMap,m=null;function v(C){let y=C.isScene===!0?C.background:null;if(y&&y.isTexture){let x=y.mapping;(x===Ci||x===hs||x===ta||x===na)&&C.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=d(C):y=e.get(y)}return y}function d(C){let y=C.background,x=p.get(C);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},p.set(C,x));let T=C.backgroundBlurriness;if(x.texture!==y||x.version!==y.pmremVersion||x.blurriness!==T){let I=y.image;if(!(I&&(y.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;m===null&&(m=new Ap(i)),x.renderTarget=m.fromTexture(y,T,x.renderTarget),x.texture!==y&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),y.addEventListener("dispose",x.onTextureDispose),x.texture=y),x.version=y.pmremVersion,x.blurriness=T}return x.renderTarget.texture}function _(C){let y=!1,x=v(C);x===null?E(a,o):x&&x.isColor&&(E(x,1),y=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function w(C,y){let x=v(y);x&&x.isCubeTexture?(c===void 0&&(c=new _t(new yn(1,1,1),new Dt({name:"BackgroundCubeMaterial",uniforms:sa(Zi.backgroundCube.uniforms),vertexShader:Zi.backgroundCube.vertexShader,fragmentShader:Zi.backgroundCube.fragmentShader,side:fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,I,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(_M.makeRotationFromEuler(y.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Bg),c.material.toneMapped=Rt.getTransfer(x.colorSpace)!==zt,(h!==x||f!==x.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,f=x.version,u=i.toneMapping),c.layers.enableAll(),C.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new _t(new Ft(2,2),new Dt({name:"BackgroundMaterial",uniforms:sa(Zi.background.uniforms),vertexShader:Zi.background.vertexShader,fragmentShader:Zi.background.fragmentShader,side:Us,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=Rt.getTransfer(x.colorSpace)!==zt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||f!==x.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,f=x.version,u=i.toneMapping),l.layers.enableAll(),C.unshift(l,l.geometry,l.material,0,0,null))}function E(C,y){C.getRGB(vf,yp(i)),t.buffers.color.setClear(vf.r,vf.g,vf.b,y,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(C,y=1){a.set(C),o=y,E(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(C){o=C,E(a,o)},render:_,addToRenderList:w,dispose:b}}function yM(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(U,P,k,X,V){let j=!1,q=f(U,X,k,P);r!==q&&(r=q,c(r.object)),j=p(U,X,k,V),j&&m(U,X,k,V),V!==null&&e.update(V,i.ELEMENT_ARRAY_BUFFER),(j||a)&&(a=!1,b(U,P,k,X),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return i.createVertexArray()}function c(U){return i.bindVertexArray(U)}function h(U){return i.deleteVertexArray(U)}function f(U,P,k,X){let V=X.wireframe===!0,j=n[P.id];j===void 0&&(j={},n[P.id]=j);let q=U.isInstancedMesh===!0?U.id:0,D=j[q];D===void 0&&(D={},j[q]=D);let F=D[k.id];F===void 0&&(F={},D[k.id]=F);let J=F[V];return J===void 0&&(J=u(l()),F[V]=J),J}function u(U){let P=[],k=[],X=[];for(let V=0;V<t;V++)P[V]=0,k[V]=0,X[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:k,attributeDivisors:X,object:U,attributes:{},index:null}}function p(U,P,k,X){let V=r.attributes,j=P.attributes,q=0,D=k.getAttributes();for(let F in D)if(D[F].location>=0){let ne=V[F],ae=j[F];if(ae===void 0&&(F==="instanceMatrix"&&U.instanceMatrix&&(ae=U.instanceMatrix),F==="instanceColor"&&U.instanceColor&&(ae=U.instanceColor)),ne===void 0||ne.attribute!==ae||ae&&ne.data!==ae.data)return!0;q++}return r.attributesNum!==q||r.index!==X}function m(U,P,k,X){let V={},j=P.attributes,q=0,D=k.getAttributes();for(let F in D)if(D[F].location>=0){let ne=j[F];ne===void 0&&(F==="instanceMatrix"&&U.instanceMatrix&&(ne=U.instanceMatrix),F==="instanceColor"&&U.instanceColor&&(ne=U.instanceColor));let ae={};ae.attribute=ne,ne&&ne.data&&(ae.data=ne.data),V[F]=ae,q++}r.attributes=V,r.attributesNum=q,r.index=X}function v(){let U=r.newAttributes;for(let P=0,k=U.length;P<k;P++)U[P]=0}function d(U){_(U,0)}function _(U,P){let k=r.newAttributes,X=r.enabledAttributes,V=r.attributeDivisors;k[U]=1,X[U]===0&&(i.enableVertexAttribArray(U),X[U]=1),V[U]!==P&&(i.vertexAttribDivisor(U,P),V[U]=P)}function w(){let U=r.newAttributes,P=r.enabledAttributes;for(let k=0,X=P.length;k<X;k++)P[k]!==U[k]&&(i.disableVertexAttribArray(k),P[k]=0)}function E(U,P,k,X,V,j,q){q===!0?i.vertexAttribIPointer(U,P,k,V,j):i.vertexAttribPointer(U,P,k,X,V,j)}function b(U,P,k,X){v();let V=X.attributes,j=k.getAttributes(),q=P.defaultAttributeValues;for(let D in j){let F=j[D];if(F.location>=0){let J=V[D];if(J===void 0&&(D==="instanceMatrix"&&U.instanceMatrix&&(J=U.instanceMatrix),D==="instanceColor"&&U.instanceColor&&(J=U.instanceColor)),J!==void 0){let ne=J.normalized,ae=J.itemSize,pe=e.get(J);if(pe===void 0)continue;let ee=pe.buffer,Me=pe.type,De=pe.bytesPerElement,Ce=Me===i.INT||Me===i.UNSIGNED_INT||J.gpuType===ec;if(J.isInterleavedBufferAttribute){let ie=J.data,Ee=ie.isInterleavedBuffer===!0?ie.stride:ie.itemSize,qe=J.offset;if(ie.isInstancedInterleavedBuffer||ie.isInstancedBufferAttribute){for(let Be=0;Be<F.locationSize;Be++)_(F.location+Be,ie.meshPerAttribute);U.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let Be=0;Be<F.locationSize;Be++)d(F.location+Be);i.bindBuffer(i.ARRAY_BUFFER,ee);for(let Be=0;Be<F.locationSize;Be++)E(F.location+Be,ae/F.locationSize,Me,ne,Ee*De,(qe+ae/F.locationSize*Be)*De,Ce)}else{if(J.isInstancedBufferAttribute){for(let ie=0;ie<F.locationSize;ie++)_(F.location+ie,J.meshPerAttribute);U.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let ie=0;ie<F.locationSize;ie++)d(F.location+ie);i.bindBuffer(i.ARRAY_BUFFER,ee);for(let ie=0;ie<F.locationSize;ie++)E(F.location+ie,ae/F.locationSize,Me,ne,ae*De,ae/F.locationSize*ie*De,Ce)}}else if(q!==void 0){let ne=q[D];if(ne!==void 0)switch(ne.length){case 2:i.vertexAttrib2fv(F.location,ne);break;case 3:i.vertexAttrib3fv(F.location,ne);break;case 4:i.vertexAttrib4fv(F.location,ne);break;default:i.vertexAttrib1fv(F.location,ne)}}}}w()}function C(){I();for(let U in n){let P=n[U];for(let k in P){let X=P[k];for(let V in X){let j=X[V];for(let q in j)h(j[q].object),delete j[q];delete X[V]}}delete n[U]}}function y(U){if(n[U.id]===void 0)return;let P=n[U.id];for(let k in P){let X=P[k];for(let V in X){let j=X[V];for(let q in j)h(j[q].object),delete j[q];delete X[V]}}delete n[U.id]}function x(U){for(let P in n){let k=n[P];for(let X in k){let V=k[X];if(V[U.id]===void 0)continue;let j=V[U.id];for(let q in j)h(j[q].object),delete j[q];delete V[U.id]}}}function T(U){for(let P in n){let k=n[P],X=U.isInstancedMesh===!0?U.id:0,V=k[X];if(V!==void 0){for(let j in V){let q=V[j];for(let D in q)h(q[D].object),delete q[D];delete V[j]}delete k[X],Object.keys(k).length===0&&delete n[P]}}}function I(){M(),a=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:M,dispose:C,releaseStatesOfGeometry:y,releaseStatesOfObject:T,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:d,disableUnusedAttributes:w}}function MM(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let p=0;p<h;p++)u+=c[p];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function SM(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Qn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let T=x===tn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==ti&&x!==Tn&&!T&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(tt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&tt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&tt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),_=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=i.getParameter(i.MAX_SAMPLES),y=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:d,maxAttributes:_,maxVertexUniforms:w,maxVaryings:E,maxFragmentUniforms:b,maxSamples:C,samples:y}}function bM(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Un,o=new wt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let p=f.length!==0||u||n!==0||s;return s=u,n=f.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,p){let m=f.clippingPlanes,v=f.clipIntersection,d=f.clipShadows,_=i.get(f);if(!s||m===null||m.length===0||r&&!d)r?h(null):c();else{let w=r?0:n,E=w*4,b=_.clippingState||null;l.value=b,b=h(m,u,E,p);for(let C=0;C!==E;++C)b[C]=t[C];_.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,u,p,m){let v=f!==null?f.length:0,d=null;if(v!==0){if(d=l.value,m!==!0||d===null){let _=p+v*4,w=u.matrixWorldInverse;o.getNormalMatrix(w),(d===null||d.length<_)&&(d=new Float32Array(_));for(let E=0,b=p;E!==v;++E,b+=4)a.copy(f[E]).applyMatrix4(w,o),a.normal.toArray(d,b),d[b+3]=a.constant}l.value=d,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,d}}var vg=256,wM=3,TM=20,zg=256,kg=16,AM=3,EM=new Y,CM=new Re,Os=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Mf(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=EM}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,p=l.autoClearDepth,m=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(CM));let d=new Jr(n,s,h);return d.position.copy(o),d.update(l,e),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=p,l.autoClearStencil=m,e.background=v,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(vg,Bc(e))}_fromTexture(e,t){e.mapping===Ci||e.mapping===hs?this._setSize(e.image.length===0?vg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Sf(e,!1,!1),n=Math.log2(e)-wM;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Sf(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=RM(),this._integrationMaterial=PM());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/kg);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-AM)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(zg*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=IM());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function RM(){return To("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${zg}u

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
	`)}function PM(){return To("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:kg}},`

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
	`)}function IM(){return To("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${TM}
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
	`)}function LM(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,p=!1){return u==null?null:p?a(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===ta||p===na)if(e.has(u)){let m=e.get(u).texture;return o(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let v=new wo(m.height);return v.fromEquirectangularTexture(i,u),e.set(u,v),u.addEventListener("dispose",c),o(v.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,m=p===ta||p===na,v=p===Ci||p===hs;if(m||v){let d=t.get(u),_=d!==void 0?d.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==_)return n===null&&(n=new Os(i)),d=m?n.fromEquirectangular(u,d):n.fromCubemap(u,d),d.texture.pmremVersion=u.pmremVersion,t.set(u,d),d.texture;if(d!==void 0)return d.texture;{let w=u.image;return m&&w&&w.height>0||v&&w&&l(w)?(n===null&&(n=new Os(i)),d=m?n.fromEquirectangular(u):n.fromCubemap(u),d.texture.pmremVersion=u.pmremVersion,t.set(u,d),u.addEventListener("dispose",h),d.texture):null}}}return u}function o(u,p){return p===ta?u.mapping=Ci:p===na&&(u.mapping=hs),u}function l(u){let p=0,m=6;for(let v=0;v<m;v++)u[v]!==void 0&&p++;return p===m}function c(u){let p=u.target;p.removeEventListener("dispose",c);let m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function h(u){let p=u.target;p.removeEventListener("dispose",h);let m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function DM(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Fn("WebGLRenderer: "+n+" extension not supported."),s}}}function NM(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let d in m.attributes)e.remove(m.attributes[d]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let v=r.get(m);v&&(e.remove(v),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),t.memory.geometries++),v}function h(m){let v=m.attributes;for(let d in v)e.update(v[d],i.ARRAY_BUFFER)}function f(m){let v=m.index,d=m.attributes.position,_=0;if(d===void 0)return;let w=v!==null?v.count:d.count-1,E=d.count>=65535?nr:tr,b=new E(Math.ceil(w/3)*6,1),C=b.array;if(v!==null){let x=v.array;_=v.version;for(let T=0,I=0;T<w;T+=3){let M=x[T+0],U=x[T+1],P=x[T+2];C[I++]=M,C[I++]=U,C[I++]=U,C[I++]=P,C[I++]=P,C[I++]=M}}else{_=d.version;for(let x=0,T=0;x<w;x+=3){let I=x+0,M=x+1,U=x+2;C[T++]=I,C[T++]=M,C[T++]=M,C[T++]=U,C[T++]=U,C[T++]=I}}b.version=_;let y=r.get(m);y&&e.remove(y),r.set(m,b)}function u(m){let v=r.get(m);if(v){let d=m.index;d!==null&&v.version<d.version&&f(m)}else f(m);return r.get(m)}function p(){for(let m in s){let v=s[m].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:u,dispose:p}}function UM(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*a),t.update(u,n,1)}function c(f,u,p){p!==0&&(i.drawElementsInstanced(n,u,r,f*a,p),t.update(u,n,p))}function h(f,u,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,p);let v=0;for(let d=0;d<p;d++)v+=u[d];t.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function FM(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:ft("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function OM(i,e,t){let n=new WeakMap,s=new Ut;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==f){let I=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",I)};u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,d=o.morphAttributes.position||[],_=o.morphAttributes.normal||[],w=o.morphAttributes.color||[],E=0;p===!0&&(E=1),m===!0&&(E=2),v===!0&&(E=3);let b=o.attributes.position.count*E,C=1;b>e.maxTextureSize&&(C=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let y=new Float32Array(b*C*4*f),x=new Nr(y,b,C,f);x.type=Tn,x.needsUpdate=!0;let T=E*4;for(let M=0;M<f;M++){let U=d[M],P=_[M],k=w[M],X=b*C*4*M;for(let V=0;V<U.count;V++){let j=V*T;p===!0&&(s.fromBufferAttribute(U,V),y[X+j+0]=s.x,y[X+j+1]=s.y,y[X+j+2]=s.z,y[X+j+3]=0),m===!0&&(s.fromBufferAttribute(P,V),y[X+j+4]=s.x,y[X+j+5]=s.y,y[X+j+6]=s.z,y[X+j+7]=0),v===!0&&(s.fromBufferAttribute(k,V),y[X+j+8]=s.x,y[X+j+9]=s.y,y[X+j+10]=s.z,y[X+j+11]=k.itemSize===4?s.w:1)}}u={count:f,texture:x,size:new Ae(b,C)},n.set(o,u),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let v=0;v<c.length;v++)p+=c[v];let m=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function BM(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,u=e.get(c,f);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var zM={[co]:"LINEAR_TONE_MAPPING",[ho]:"REINHARD_TONE_MAPPING",[uo]:"CINEON_TONE_MAPPING",[hr]:"ACES_FILMIC_TONE_MAPPING",[po]:"AGX_TONE_MAPPING",[ur]:"NEUTRAL_TONE_MAPPING",[fo]:"CUSTOM_TONE_MAPPING"};function kM(i,e,t,n,s,r){let a=new Xt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new yt;h.setAttribute("position",new Ke([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ke([0,2,0,0,2,0],2));let f=new ar({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new _t(h,f),p=new Ds(-1,1,1,-1,0,1),m=null,v=null,d=!1,_,w=null,E=[],b=!1,C=performance.now();this.setSize=function(y,x){a.setSize(y,x),o!==null&&o.setSize(y,x),l!==null&&l.setSize(y,x);for(let T=0;T<E.length;T++){let I=E[T];I.setSize&&I.setSize(y,x)}},this.setEffects=function(y){E=y,b=E.length>0&&E[0].isRenderPass===!0;let x=a.width,T=a.height;E.length>0&&o===null&&(o=new Xt(x,T,{type:tn,depthBuffer:!1,stencilBuffer:!1}),l=new Xt(x,T,{type:tn,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&E.some(M=>M.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&c===null&&(c=new ss(x,T),r===!0&&(c.format=Yi,c.type=fr)),a.dispose(),a.depthTexture=I?c:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let M=0;M<E.length;M++){let U=E[M];U.setSize&&U.setSize(x,T),I&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(c)}},this.begin=function(y,x){if(d||y.toneMapping===qi&&E.length===0)return!1;if(w=x,x!==null){let T=x.width,I=x.height;(a.width!==T||a.height!==I)&&this.setSize(T,I)}return b===!1&&y.setRenderTarget(a),_=y.toneMapping,y.toneMapping=qi,!0},this.hasRenderPass=function(){return b},this.end=function(y){y.toneMapping=_,d=!0;let x=performance.now(),T=(x-C)/1e3;C=x;let I=a,M=o;for(let U=0;U<E.length;U++){let P=E[U];P.enabled!==!1&&(P.render(y,M,I,T),P.needsSwap!==!1&&(I=M,M=M===o?l:o))}if(m!==y.outputColorSpace||v!==y.toneMapping){m=y.outputColorSpace,v=y.toneMapping,f.defines={},Rt.getTransfer(m)===zt&&(f.defines.SRGB_TRANSFER="");let U=zM[v];U&&(f.defines[U]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=I.texture,y.setRenderTarget(w),y.render(u,p),w=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var Gg=new hn,Vg=new ss(1,1),Hg=new Wa(1),Wg=new Nr,Xg=new Ur,qg=new sr,yg=[],Mg=[],Sg=new Float32Array(16),bg=new Float32Array(9),wg=new Float32Array(4);function Ao(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=yg[s];if(r===void 0&&(r=new Float32Array(s),yg[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function An(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function En(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function bf(i,e){let t=Mg[e];t===void 0&&(t=new Int32Array(e),Mg[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function GM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function VM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(An(t,e))return;i.uniform2fv(this.addr,e),En(t,e)}}function HM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(An(t,e))return;i.uniform3fv(this.addr,e),En(t,e)}}function WM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(An(t,e))return;i.uniform4fv(this.addr,e),En(t,e)}}function XM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(An(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),En(t,e)}else{if(An(t,n))return;wg.set(n),i.uniformMatrix2fv(this.addr,!1,wg),En(t,n)}}function qM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(An(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),En(t,e)}else{if(An(t,n))return;bg.set(n),i.uniformMatrix3fv(this.addr,!1,bg),En(t,n)}}function YM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(An(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),En(t,e)}else{if(An(t,n))return;Sg.set(n),i.uniformMatrix4fv(this.addr,!1,Sg),En(t,n)}}function ZM(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function JM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(An(t,e))return;i.uniform2iv(this.addr,e),En(t,e)}}function $M(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(An(t,e))return;i.uniform3iv(this.addr,e),En(t,e)}}function KM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(An(t,e))return;i.uniform4iv(this.addr,e),En(t,e)}}function QM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function jM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(An(t,e))return;i.uniform2uiv(this.addr,e),En(t,e)}}function eS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(An(t,e))return;i.uniform3uiv(this.addr,e),En(t,e)}}function tS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(An(t,e))return;i.uniform4uiv(this.addr,e),En(t,e)}}function wf(i){return i.version===0&&(i.compareFunction=mf,i.needsUpdate=!0),i}function nS(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=wf(Vg):r=Gg,t.setTexture2D(e||r,s)}function iS(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Xg,s)}function sS(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=wf(Hg):r=qg,t.setTextureCube(e||r,s)}function rS(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Wg,s)}function aS(i){switch(i){case 5126:return GM;case 35664:return VM;case 35665:return HM;case 35666:return WM;case 35674:return XM;case 35675:return qM;case 35676:return YM;case 5124:case 35670:return ZM;case 35667:case 35671:return JM;case 35668:case 35672:return $M;case 35669:case 35673:return KM;case 5125:return QM;case 36294:return jM;case 36295:return eS;case 36296:return tS;case 35678:case 36198:case 36298:case 36306:case 35682:return nS;case 35679:case 36299:case 36307:return iS;case 35680:case 36300:case 36308:case 36293:return sS;case 36289:case 36303:case 36311:case 36292:return rS}}function oS(i,e){i.uniform1fv(this.addr,e)}function lS(i,e){let t=Ao(e,this.size,2);i.uniform2fv(this.addr,t)}function cS(i,e){let t=Ao(e,this.size,3);i.uniform3fv(this.addr,t)}function hS(i,e){let t=Ao(e,this.size,4);i.uniform4fv(this.addr,t)}function uS(i,e){let t=Ao(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function fS(i,e){let t=Ao(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function dS(i,e){let t=Ao(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function pS(i,e){i.uniform1iv(this.addr,e)}function mS(i,e){i.uniform2iv(this.addr,e)}function gS(i,e){i.uniform3iv(this.addr,e)}function xS(i,e){i.uniform4iv(this.addr,e)}function _S(i,e){i.uniform1uiv(this.addr,e)}function vS(i,e){i.uniform2uiv(this.addr,e)}function yS(i,e){i.uniform3uiv(this.addr,e)}function MS(i,e){i.uniform4uiv(this.addr,e)}function SS(i,e,t){let n=this.cache,s=e.length,r=bf(t,s);An(n,r)||(i.uniform1iv(this.addr,r),En(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=wf(Vg):a=Gg;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function bS(i,e,t){let n=this.cache,s=e.length,r=bf(t,s);An(n,r)||(i.uniform1iv(this.addr,r),En(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Xg,r[a])}function wS(i,e,t){let n=this.cache,s=e.length,r=bf(t,s);An(n,r)||(i.uniform1iv(this.addr,r),En(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=wf(Hg):a=qg;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function TS(i,e,t){let n=this.cache,s=e.length,r=bf(t,s);An(n,r)||(i.uniform1iv(this.addr,r),En(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Wg,r[a])}function AS(i){switch(i){case 5126:return oS;case 35664:return lS;case 35665:return cS;case 35666:return hS;case 35674:return uS;case 35675:return fS;case 35676:return dS;case 5124:case 35670:return pS;case 35667:case 35671:return mS;case 35668:case 35672:return gS;case 35669:case 35673:return xS;case 5125:return _S;case 36294:return vS;case 36295:return yS;case 36296:return MS;case 35678:case 36198:case 36298:case 36306:case 35682:return SS;case 35679:case 36299:case 36307:return bS;case 35680:case 36300:case 36308:case 36293:return wS;case 36289:case 36303:case 36311:case 36292:return TS}}var Ep=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=aS(t.type)}},Cp=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=AS(t.type)}},Rp=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},wp=/(\w+)(\])?(\[|\.)?/g;function Tg(i,e){i.seq.push(e),i.map[e.id]=e}function ES(i,e,t){let n=i.name,s=n.length;for(wp.lastIndex=0;;){let r=wp.exec(n),a=wp.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Tg(t,c===void 0?new Ep(o,i,e):new Cp(o,i,e));break}else{let f=t.map[o];f===void 0&&(f=new Rp(o),Tg(t,f)),t=f}}}var bo=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);ES(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Ag(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var CS=37297,RS=0;function PS(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Eg=new wt;function IS(i){Rt._getMatrix(Eg,Rt.workingColorSpace,i);let e=`mat3( ${Eg.elements.map(t=>t.toFixed(4))} )`;switch(Rt.getTransfer(i)){case Fa:return[e,"LinearTransferOETF"];case zt:return[e,"sRGBTransferOETF"];default:return tt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Cg(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+PS(i.getShaderSource(e),o)}else return r}function LS(i,e){let t=IS(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var DS={[co]:"Linear",[ho]:"Reinhard",[uo]:"Cineon",[hr]:"ACESFilmic",[po]:"AgX",[ur]:"Neutral",[fo]:"Custom"};function NS(i,e){let t=DS[e];return t===void 0?(tt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var yf=new Y;function US(){Rt.getLuminanceCoefficients(yf);let i=yf.x.toFixed(4),e=yf.y.toFixed(4),t=yf.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function FS(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(kc).join(`
`)}function OS(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function BS(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function kc(i){return i!==""}function Rg(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Pg(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var zS=/^[ \t]*#include +<([\w\d./]+)>/gm;function Pp(i){return i.replace(zS,kS)}function kS(i,e){let t=Et[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Pp(t)}var GS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ig(i){return i.replace(GS,VS)}function VS(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Lg(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var HS={[ls]:"SHADOWMAP_TYPE_PCF",[Kr]:"SHADOWMAP_TYPE_VSM"};function WS(i){return HS[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var XS={[hs]:"ENVMAP_MODE_REFRACTION"};function qS(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":XS[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var YS={[lo]:"ENVMAP_BLENDING_MULTIPLY",[Kd]:"ENVMAP_BLENDING_MIX",[Qd]:"ENVMAP_BLENDING_ADD"};function ZS(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":YS[i.combine]||"ENVMAP_BLENDING_NONE"}function JS(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=WS(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=qS(t),f=ZS(t),u=FS(t),p=OS(r),m=s.createProgram(),v,d,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(kc).join(`
`),v.length>0&&(v+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(kc).join(`
`),d.length>0&&(d+=`
`)):(v=[Lg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(kc).join(`
`),d=[Lg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==qi?"#define TONE_MAPPING":"",t.toneMapping!==qi?Et.tonemapping_pars_fragment:"",t.toneMapping!==qi?NS("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Et.colorspace_pars_fragment,LS("linearToOutputTexel",t.outputColorSpace),US(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(kc).join(`
`)),a=Pp(a),a=Rg(a,t),a=Pg(a,t),o=Pp(o),o=Rg(o,t),o=Pg(o,t),a=Ig(a),o=Ig(o),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,d=["#define varying in",t.glslVersion===gf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===gf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let w=_+v+a,E=_+d+o,b=Ag(s,s.VERTEX_SHADER,w),C=Ag(s,s.FRAGMENT_SHADER,E);s.attachShader(m,b),s.attachShader(m,C),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function y(M){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(m)||"",P=s.getShaderInfoLog(b)||"",k=s.getShaderInfoLog(C)||"",X=U.trim(),V=P.trim(),j=k.trim(),q=!0,D=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,b,C);else{let F=Cg(s,b,"vertex"),J=Cg(s,C,"fragment");ft("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+M.name+`
Material Type: `+M.type+`

Program Info Log: `+X+`
`+F+`
`+J)}else X!==""?tt("WebGLProgram: Program Info Log:",X):(V===""||j==="")&&(D=!1);D&&(M.diagnostics={runnable:q,programLog:X,vertexShader:{log:V,prefix:v},fragmentShader:{log:j,prefix:d}})}s.deleteShader(b),s.deleteShader(C),x=new bo(s,m),T=BS(s,m)}let x;this.getUniforms=function(){return x===void 0&&y(this),x};let T;this.getAttributes=function(){return T===void 0&&y(this),T};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(m,CS)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=RS++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=C,this}var $S=0,Ip=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Lp(e),t.set(e,n)),n}},Lp=class{constructor(e){this.id=$S++,this.code=e,this.usedTimes=0}};function KS(i){return i===Fs||i===Mo||i===So}function QS(i,e,t,n,s,r){let a=new Fr,o=new Ip,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,T,I,M,U,P){let k=M.fog,X=U.geometry,V=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?M.environment:null,j=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,q=e.get(x.envMap||V,j),D=u[x.type],F=n.precision;x.precision!==null&&(F=n.getMaxPrecision(x.precision),F!==x.precision&&tt("WebGLProgram.getParameters:",x.precision,"not supported, using",F,"instead."));let J=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,ne=J!==void 0?J.length:0,ae=0;X.morphAttributes.position!==void 0&&(ae=1),X.morphAttributes.normal!==void 0&&(ae=2),X.morphAttributes.color!==void 0&&(ae=3);let pe,ee,Me,De;if(D){let Ye=Zi[D];pe=Ye.vertexShader,ee=Ye.fragmentShader}else{pe=x.vertexShader,ee=x.fragmentShader;let Ye=o.getVertexShaderStage(x),pt=o.getFragmentShaderStage(x);o.update(x,Ye,pt),Me=Ye.id,De=pt.id}let Ce=i.getRenderTarget(),ie=i.state.buffers.depth.getReversed(),Ee=U.isInstancedMesh===!0,qe=U.isBatchedMesh===!0,Be=!!x.map,Ze=!!x.matcap,Je=!!q,ve=Je&&q.isPMREMTexture===!0,Ne=!!x.aoMap,fe=!!x.lightMap,se=!!x.bumpMap&&x.wireframe===!1,le=!!x.normalMap,oe=!!x.displacementMap,me=!!x.emissiveMap,Ie=!!x.metalnessMap,ze=!!x.roughnessMap,Ue=x.anisotropy>0,Q=x.clearcoat>0,et=x.diffuseRoughness>0,Ve=x.dispersion>0,Oe=x.retroreflectivity>0,Se=x.iridescence>0,mt=x.sheen>0,$e=x.transmission>0,rt=Ue&&!!x.anisotropyMap,Z=Q&&!!x.clearcoatMap,z=Q&&!!x.clearcoatNormalMap,ce=Q&&!!x.clearcoatRoughnessMap,Fe=et&&!!x.diffuseRoughnessMap,Te=Se&&!!x.iridescenceMap,Ge=Se&&!!x.iridescenceThicknessMap,ke=mt&&!!x.sheenColorMap,xe=mt&&!!x.sheenRoughnessMap,ge=!!x.specularMap,He=!!x.specularColorMap,ot=!!x.specularIntensityMap,te=$e&&!!x.transmissionMap,K=$e&&!!x.thicknessMap,ue=!!x.gradientMap,ye=!!x.alphaMap,Pe=x.alphaTest>0,We=!!x.alphaHash,ut=!!x.extensions,Le=qi;x.toneMapped&&(Ce===null||Ce.isXRRenderTarget===!0)&&(Le=i.toneMapping);let vt=ve?q.isCompressedCubeTexture?q.image[0].mipmaps:q.mipmaps:null,lt={shaderID:D,shaderType:x.type,shaderName:x.name,vertexShader:pe,fragmentShader:ee,defines:x.defines,customVertexShaderID:Me,customFragmentShaderID:De,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:F,batching:qe,batchingColor:qe&&U._colorsTexture!==null,instancing:Ee,instancingColor:Ee&&U.instanceColor!==null,instancingMorph:Ee&&U.morphTexture!==null,outputColorSpace:Ce===null?i.outputColorSpace:Ce.isXRRenderTarget===!0?Ce.texture.colorSpace:Rt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Be,matcap:Ze,envMap:Je,envMapMode:Je&&q.mapping,envMapPMREM:ve,envMapMaxLod:ve?vt.length-1:null,envMapSize:ve?vt[0].width:null,aoMap:Ne,lightMap:fe,bumpMap:se,normalMap:le,displacementMap:oe,emissiveMap:me,normalMapObjectSpace:le&&x.normalMapType===op,normalMapTangentSpace:le&&x.normalMapType===fs,packedNormalMap:le&&x.normalMapType===fs&&KS(x.normalMap.format),metalnessMap:Ie,roughnessMap:ze,anisotropy:Ue,anisotropyMap:rt,clearcoat:Q,clearcoatMap:Z,clearcoatNormalMap:z,clearcoatRoughnessMap:ce,diffuseRoughness:et,diffuseRoughnessMap:Fe,dispersion:Ve,retroreflection:Oe,iridescence:Se,iridescenceMap:Te,iridescenceThicknessMap:Ge,sheen:mt,sheenColorMap:ke,sheenRoughnessMap:xe,specularMap:ge,specularColorMap:He,specularIntensityMap:ot,transmission:$e,transmissionMap:te,thicknessMap:K,gradientMap:ue,opaque:x.transparent===!1&&x.blending===Qr&&x.alphaToCoverage===!1,alphaMap:ye,alphaTest:Pe,alphaHash:We,combine:x.combine,mapUv:Be&&p(x.map.channel),aoMapUv:Ne&&p(x.aoMap.channel),lightMapUv:fe&&p(x.lightMap.channel),bumpMapUv:se&&p(x.bumpMap.channel),normalMapUv:le&&p(x.normalMap.channel),displacementMapUv:oe&&p(x.displacementMap.channel),emissiveMapUv:me&&p(x.emissiveMap.channel),metalnessMapUv:Ie&&p(x.metalnessMap.channel),roughnessMapUv:ze&&p(x.roughnessMap.channel),anisotropyMapUv:rt&&p(x.anisotropyMap.channel),clearcoatMapUv:Z&&p(x.clearcoatMap.channel),clearcoatNormalMapUv:z&&p(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ce&&p(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Fe&&p(x.diffuseRoughnessMap.channel),iridescenceMapUv:Te&&p(x.iridescenceMap.channel),iridescenceThicknessMapUv:Ge&&p(x.iridescenceThicknessMap.channel),sheenColorMapUv:ke&&p(x.sheenColorMap.channel),sheenRoughnessMapUv:xe&&p(x.sheenRoughnessMap.channel),specularMapUv:ge&&p(x.specularMap.channel),specularColorMapUv:He&&p(x.specularColorMap.channel),specularIntensityMapUv:ot&&p(x.specularIntensityMap.channel),transmissionMapUv:te&&p(x.transmissionMap.channel),thicknessMapUv:K&&p(x.thicknessMap.channel),alphaMapUv:ye&&p(x.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(le||Ue),vertexNormals:!!X.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!X.attributes.uv&&(Be||ye),fog:!!k,useFog:x.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||X.attributes.normal===void 0&&le===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ie,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:X.attributes.position!==void 0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:ne,morphTextureStride:ae,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:P.filter(Ye=>Ye.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:Le,decodeVideoTexture:Be&&x.map.isVideoTexture===!0&&Rt.getTransfer(x.map.colorSpace)===zt,decodeVideoTextureEmissive:me&&x.emissiveMap.isVideoTexture===!0&&Rt.getTransfer(x.emissiveMap.colorSpace)===zt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===In,flipSided:x.side===fn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:ut&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ut&&x.extensions.multiDraw===!0||qe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return lt.vertexUv1s=l.has(1),lt.vertexUv2s=l.has(2),lt.vertexUv3s=l.has(3),l.clear(),lt}function v(x){let T=[];if(x.shaderID?T.push(x.shaderID):(T.push(x.customVertexShaderID),T.push(x.customFragmentShaderID)),x.defines!==void 0)for(let I in x.defines)T.push(I),T.push(x.defines[I]);return x.isRawShaderMaterial===!1&&(d(T,x),_(T,x)),T.push(x.customProgramCacheKey),T.join()}function d(x,T){x.push(T.precision),x.push(T.outputColorSpace),x.push(T.envMapMode),x.push(T.envMapPMREM),x.push(T.envMapMaxLod),x.push(T.envMapSize),x.push(T.mapUv),x.push(T.alphaMapUv),x.push(T.lightMapUv),x.push(T.aoMapUv),x.push(T.bumpMapUv),x.push(T.normalMapUv),x.push(T.displacementMapUv),x.push(T.emissiveMapUv),x.push(T.metalnessMapUv),x.push(T.roughnessMapUv),x.push(T.anisotropyMapUv),x.push(T.clearcoatMapUv),x.push(T.clearcoatNormalMapUv),x.push(T.clearcoatRoughnessMapUv),x.push(T.diffuseRoughnessMapUv),x.push(T.iridescenceMapUv),x.push(T.iridescenceThicknessMapUv),x.push(T.sheenColorMapUv),x.push(T.sheenRoughnessMapUv),x.push(T.specularMapUv),x.push(T.specularColorMapUv),x.push(T.specularIntensityMapUv),x.push(T.transmissionMapUv),x.push(T.thicknessMapUv),x.push(T.combine),x.push(T.fogExp2),x.push(T.sizeAttenuation),x.push(T.morphTargetsCount),x.push(T.numSunLights),x.push(T.numDirLights),x.push(T.numPointLights),x.push(T.numSpotLights),x.push(T.numSpotLightMaps),x.push(T.numHemiLights),x.push(T.numRectAreaLights),x.push(T.numSunLightShadows),x.push(T.numDirLightShadows),x.push(T.numPointLightShadows),x.push(T.numSpotLightShadows),x.push(T.numSpotLightShadowsWithMaps),x.push(T.numLightProbeGrids),x.push(T.shadowMapType),x.push(T.toneMapping),x.push(T.numClippingPlanes),x.push(T.numClipIntersection),x.push(T.depthPacking)}function _(x,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.diffuseRoughness&&a.enable(25),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function w(x){let T=u[x.type],I;if(T){let M=Zi[T];I=ps.clone(M.uniforms)}else I=x.uniforms;return I}function E(x,T){let I=h.get(T);return I!==void 0?++I.usedTimes:(I=new JS(i,T,x,s),c.push(I),h.set(T,I)),I}function b(x){if(--x.usedTimes===0){let T=c.indexOf(x);c[T]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function C(x){o.remove(x)}function y(){o.dispose()}return{getParameters:m,getProgramCacheKey:v,getUniforms:w,acquireProgram:E,releaseProgram:b,releaseShaderCache:C,programs:c,dispose:y}}function jS(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function eb(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Dg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Ng(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function o(u,p,m,v,d,_){let w=i[e];return w===void 0?(w={id:u.id,object:u,geometry:p,material:m,materialVariant:a(u),groupOrder:v,renderOrder:u.renderOrder,z:d,group:_},i[e]=w):(w.id=u.id,w.object=u,w.geometry=p,w.material=m,w.materialVariant=a(u),w.groupOrder=v,w.renderOrder=u.renderOrder,w.z=d,w.group=_),e++,w}function l(u,p,m,v,d,_,w){w.reversedDepth===!0&&(d=-d);let E=o(u,p,m,v,d,_);m.transmission>0?n.push(E):m.transparent===!0?s.push(E):t.push(E)}function c(u,p,m,v,d,_){let w=o(u,p,m,v,d,_);m.transmission>0?n.unshift(w):m.transparent===!0?s.unshift(w):t.unshift(w)}function h(u,p){t.length>1&&t.sort(u||eb),n.length>1&&n.sort(p||Dg),s.length>1&&s.sort(p||Dg)}function f(){for(let u=e,p=i.length;u<p;u++){let m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function tb(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Ng,i.set(n,[a])):s>=r.length?(a=new Ng,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function nb(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new Y,color:new Re};break;case"SpotLight":t={position:new Y,direction:new Y,color:new Re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Y,color:new Re,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Y,skyColor:new Re,groundColor:new Re};break;case"RectAreaLight":t={color:new Re,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return i[e.id]=t,t}}}function ib(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var sb=0;function rb(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function ab(i){let e=new nb,t=ib(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new Y,r=new gt,a=new gt;function o(c){let h=0,f=0,u=0,p=0,m=0,v=0,d=0,_=0,w=0,E=0,b=0,C=0,y=0,x=0,T=0,I=0;c.sort(rb);for(let U=0,P=c.length;U<P;U++){let k=c[U],X=k.color,V=k.intensity,j=k.distance,q=null;if(k.shadow&&k.shadow.map&&(k.shadow.map.texture.format===Fs?q=k.shadow.map.texture:q=k.shadow.map.depthTexture||k.shadow.map.texture),k.isAmbientLight)h+=X.r*V,f+=X.g*V,u+=X.b*V;else if(k.isSunLight){let D=e.get(k);if(D.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let F=k.shadow,J=t.get(k);J.shadowIntensity=F.intensity,J.shadowBias=F.bias,J.shadowNormalBias=F.normalBias,J.shadowRadius=F.radius,J.shadowMapSize.copy(F.mapSize).multiply(F.getFrameExtents()),n.sunShadow[m]=J,n.sunShadowMap[m]=q;let ne=F.getViewportCount();for(let ae=0;ae<ne;ae++)n.sunShadowMatrix[v+ae]=F.getMatrix(ae),n.sunShadowCascade[v+ae]=F._cascadeData[ae];v+=ne,m++}n.sun[p]=D,p++}else if(k.isDirectionalLight){let D=e.get(k);if(D.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let F=k.shadow,J=t.get(k);J.shadowIntensity=F.intensity,J.shadowBias=F.bias,J.shadowNormalBias=F.normalBias,J.shadowRadius=F.radius,J.shadowMapSize=F.mapSize,n.directionalShadow[d]=J,n.directionalShadowMap[d]=q,n.directionalShadowMatrix[d]=k.shadow.matrix,C++}n.directional[d]=D,d++}else if(k.isSpotLight){let D=e.get(k);D.position.setFromMatrixPosition(k.matrixWorld),D.color.copy(X).multiplyScalar(V),D.distance=j,D.coneCos=Math.cos(k.angle),D.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),D.decay=k.decay,n.spot[w]=D;let F=k.shadow;if(k.map&&(n.spotLightMap[T]=k.map,T++,F.updateMatrices(k),k.castShadow&&I++),n.spotLightMatrix[w]=F.matrix,k.castShadow){let J=t.get(k);J.shadowIntensity=F.intensity,J.shadowBias=F.bias,J.shadowNormalBias=F.normalBias,J.shadowRadius=F.radius,J.shadowMapSize=F.mapSize,n.spotShadow[w]=J,n.spotShadowMap[w]=q,x++}w++}else if(k.isRectAreaLight){let D=e.get(k);D.color.copy(X).multiplyScalar(V),D.halfWidth.set(k.width*.5,0,0),D.halfHeight.set(0,k.height*.5,0),n.rectArea[E]=D,E++}else if(k.isPointLight){let D=e.get(k);if(D.color.copy(k.color).multiplyScalar(k.intensity),D.distance=k.distance,D.decay=k.decay,k.castShadow){let F=k.shadow,J=t.get(k);J.shadowIntensity=F.intensity,J.shadowBias=F.bias,J.shadowNormalBias=F.normalBias,J.shadowRadius=F.radius,J.shadowMapSize=F.mapSize,J.shadowCameraNear=F.camera.near,J.shadowCameraFar=F.camera.far,n.pointShadow[_]=J,n.pointShadowMap[_]=q,n.pointShadowMatrix[_]=k.shadow.matrix,y++}n.point[_]=D,_++}else if(k.isHemisphereLight){let D=e.get(k);D.skyColor.copy(k.color).multiplyScalar(V),D.groundColor.copy(k.groundColor).multiplyScalar(V),n.hemi[b]=D,b++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=nt.LTC_FLOAT_1,n.rectAreaLTC2=nt.LTC_FLOAT_2):(n.rectAreaLTC1=nt.LTC_HALF_1,n.rectAreaLTC2=nt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let M=n.hash;(M.sunLength!==p||M.directionalLength!==d||M.pointLength!==_||M.spotLength!==w||M.rectAreaLength!==E||M.hemiLength!==b||M.numSunShadows!==m||M.numDirectionalShadows!==C||M.numPointShadows!==y||M.numSpotShadows!==x||M.numSpotMaps!==T)&&(n.sun.length=p,n.directional.length=d,n.spot.length=w,n.rectArea.length=E,n.point.length=_,n.hemi.length=b,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.directionalShadowMatrix.length=C,n.pointShadow.length=y,n.pointShadowMap.length=y,n.pointShadowMatrix.length=y,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+T-I,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=I,M.sunLength=p,M.directionalLength=d,M.pointLength=_,M.spotLength=w,M.rectAreaLength=E,M.hemiLength=b,M.numSunShadows=m,M.numDirectionalShadows=C,M.numPointShadows=y,M.numSpotShadows=x,M.numSpotMaps=T,n.version=sb++)}function l(c,h){let f=0,u=0,p=0,m=0,v=0,d=0,_=h.matrixWorldInverse;for(let w=0,E=c.length;w<E;w++){let b=c[w];if(b.isSunLight){let C=n.sun[f];C.direction.setFromMatrixPosition(b.matrixWorld),C.direction.transformDirection(_),f++}else if(b.isDirectionalLight){let C=n.directional[u];C.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(_),u++}else if(b.isSpotLight){let C=n.spot[m];C.position.setFromMatrixPosition(b.matrixWorld),C.position.applyMatrix4(_),C.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(_),m++}else if(b.isRectAreaLight){let C=n.rectArea[v];C.position.setFromMatrixPosition(b.matrixWorld),C.position.applyMatrix4(_),a.identity(),r.copy(b.matrixWorld),r.premultiply(_),a.extractRotation(r),C.halfWidth.set(b.width*.5,0,0),C.halfHeight.set(0,b.height*.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),v++}else if(b.isPointLight){let C=n.point[p];C.position.setFromMatrixPosition(b.matrixWorld),C.position.applyMatrix4(_),p++}else if(b.isHemisphereLight){let C=n.hemi[d];C.direction.setFromMatrixPosition(b.matrixWorld),C.direction.transformDirection(_),d++}}}return{setup:o,setupView:l,state:n}}function Ug(i){let e=new ab(i),t=[],n=[],s=[];function r(f){h.camera=f,t.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):t.push(f)}function o(f){n.push(f)}function l(){e.setup(t),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){e.setupView(t,f)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function ob(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Ug(i),e.set(s,[o])):r>=a.length?(o=new Ug(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var lb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,cb=`uniform sampler2D shadow_pass;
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
}`,hb=[new Y(1,0,0),new Y(-1,0,0),new Y(0,1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1)],ub=[new Y(0,-1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1),new Y(0,-1,0),new Y(0,-1,0)],Fg=new gt,zc=new Y,Tp=new Y;function fb(i,e,t){let n=new ns,s=new Ae,r=new Ae,a=new Ut,o=new ja,l=new eo,c={},h=t.maxTextureSize,f={[Us]:fn,[fn]:Us,[In]:In},u=new Dt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ae},radius:{value:4}},vertexShader:lb,fragmentShader:cb}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let m=new yt;m.setAttribute("position",new Lt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new _t(m,u),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ls;let _=this.type;this.render=function(y,x,T){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||y.length===0)return;this.type===Nd&&(tt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ls);let I=i.getRenderTarget(),M=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),P=i.state;P.setBlending(cs),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let k=_!==this.type;k&&x.traverse(function(X){X.material&&(Array.isArray(X.material)?X.material.forEach(V=>V.needsUpdate=!0):X.material.needsUpdate=!0)});for(let X=0,V=y.length;X<V;X++){let j=y[X],q=j.shadow;if(q===void 0){tt("WebGLShadowMap:",j,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let D=q.getFrameExtents();s.multiply(D),r.copy(q.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/D.x),s.x=r.x*D.x,q.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/D.y),s.y=r.y*D.y,q.mapSize.y=r.y));let F=i.state.buffers.depth.getReversed();if(q.camera._reversedDepth=F,q.map===null||k===!0){if(q.map!==null&&(q.map.depthTexture!==null&&(q.map.depthTexture.dispose(),q.map.depthTexture=null),q.map.dispose()),this.type===Kr){if(j.isPointLight){tt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}q.map=new Xt(s.x,s.y,{format:Fs,type:tn,minFilter:$t,magFilter:$t,generateMipmaps:!1}),q.map.texture.name=j.name+".shadowMap",q.map.depthTexture=new ss(s.x,s.y,Tn),q.map.depthTexture.name=j.name+".shadowMapDepth",q.map.depthTexture.format=zi,q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Yt,q.map.depthTexture.magFilter=Yt}else j.isPointLight?(q.map=new wo(s.x),q.map.depthTexture=new Wa(s.x,_i)):(q.map=new Xt(s.x,s.y),q.map.depthTexture=new ss(s.x,s.y,_i)),q.map.depthTexture.name=j.name+".shadowMap",q.map.depthTexture.format=zi,this.type===ls?(q.map.depthTexture.compareFunction=F?pf:df,q.map.depthTexture.minFilter=$t,q.map.depthTexture.magFilter=$t):(q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Yt,q.map.depthTexture.magFilter=Yt);q.camera.updateProjectionMatrix()}q.map.isWebGLCubeRenderTarget!==!0&&(q.map.width!==s.x||q.map.height!==s.y)&&q.map.setSize(s.x,s.y);let J=q.map.isWebGLCubeRenderTarget?6:q.getViewportCount();j.isPointLight!==!0&&q.updateMatrices(j,T);let ne=(q.camera.layers.mask&4294967294)!==0?q.camera.layers:T.layers;for(let ae=0;ae<J;ae++){let pe=q.getCamera(ae);if(j.isPointLight){let ee=q.camera,Me=q.matrix,De=j.distance||ee.far;De!==ee.far&&(ee.far=De,ee.updateProjectionMatrix()),zc.setFromMatrixPosition(j.matrixWorld),ee.position.copy(zc),Tp.copy(ee.position),Tp.add(hb[ae]),ee.up.copy(ub[ae]),ee.lookAt(Tp),ee.updateMatrixWorld(),Me.makeTranslation(-zc.x,-zc.y,-zc.z),Fg.multiplyMatrices(ee.projectionMatrix,ee.matrixWorldInverse),q._frustum.setFromProjectionMatrix(Fg,ee.coordinateSystem,ee.reversedDepth)}if(q.map.isWebGLCubeRenderTarget)i.setRenderTarget(q.map,ae),i.clear();else{ae===0&&(i.setRenderTarget(q.map),i.clear());let ee=q.getViewport(ae);a.set(r.x*ee.x,r.y*ee.y,r.x*ee.z,r.y*ee.w),P.viewport(a)}n=q.getFrustum(ae),b(x,T,pe,j,ne,this.type)}q.isPointLightShadow!==!0&&this.type===Kr&&w(q,T),q.needsUpdate=!1}_=this.type,d.needsUpdate=!1,i.setRenderTarget(I,M,U)};function w(y,x){let T=e.update(v);u.defines.VSM_SAMPLES!==y.blurSamples&&(u.defines.VSM_SAMPLES=y.blurSamples,p.defines.VSM_SAMPLES=y.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),y.mapPass===null?y.mapPass=new Xt(s.x,s.y,{format:Fs,type:tn}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),u.uniforms.shadow_pass.value=y.map.depthTexture,u.uniforms.resolution.value.set(y.map.width,y.map.height),u.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(x,null,T,u,v,null),p.uniforms.shadow_pass.value=y.mapPass.texture,p.uniforms.resolution.value.set(y.map.width,y.map.height),p.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(x,null,T,p,v,null)}function E(y,x,T,I){let M=null,U=T.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(U!==void 0)M=U;else if(M=T.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let P=M.uuid,k=x.uuid,X=c[P];X===void 0&&(X={},c[P]=X);let V=X[k];V===void 0&&(V=M.clone(),X[k]=V,x.addEventListener("dispose",C)),M=V}if(M.visible=x.visible,M.wireframe=x.wireframe,I===Kr?M.side=x.shadowSide!==null?x.shadowSide:x.side:M.side=x.shadowSide!==null?x.shadowSide:f[x.side],M.alphaMap=x.alphaMap,M.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,M.map=x.map,M.clipShadows=x.clipShadows,M.clippingPlanes=x.clippingPlanes,M.clipIntersection=x.clipIntersection,M.displacementMap=x.displacementMap,M.displacementScale=x.displacementScale,M.displacementBias=x.displacementBias,M.wireframeLinewidth=x.wireframeLinewidth,M.linewidth=x.linewidth,T.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let P=i.properties.get(M);P.light=T}return M}function b(y,x,T,I,M,U){if(y.visible===!1)return;if(y.layers.test(M)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&U===Kr)&&(!y.frustumCulled||y.intersectsFrustum(n))){y.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,y.matrixWorld);let X=e.update(y),V=y.material;if(Array.isArray(V)){let j=X.groups;for(let q=0,D=j.length;q<D;q++){let F=j[q],J=V[F.materialIndex];if(J&&J.visible){let ne=E(y,J,I,U);y.onBeforeShadow(i,y,x,T,X,ne,F),i.renderBufferDirect(T,null,X,ne,y,F),y.onAfterShadow(i,y,x,T,X,ne,F)}}}else if(V.visible){let j=E(y,V,I,U);y.onBeforeShadow(i,y,x,T,X,j,null),i.renderBufferDirect(T,null,X,j,y,null),y.onAfterShadow(i,y,x,T,X,j,null)}}let k=y.children;for(let X=0,V=k.length;X<V;X++)b(k[X],x,T,I,M,U)}function C(y){y.target.removeEventListener("dispose",C);for(let T in c){let I=c[T],M=y.target.uuid;M in I&&(I[M].dispose(),delete I[M])}}}function db(i,e){function t(){let te=!1,K=new Ut,ue=null,ye=new Ut(0,0,0,0);return{setMask:function(Pe){ue!==Pe&&!te&&(i.colorMask(Pe,Pe,Pe,Pe),ue=Pe)},setLocked:function(Pe){te=Pe},setClear:function(Pe,We,ut,Le,vt){vt===!0&&(Pe*=Le,We*=Le,ut*=Le),K.set(Pe,We,ut,Le),ye.equals(K)===!1&&(i.clearColor(Pe,We,ut,Le),ye.copy(K))},reset:function(){te=!1,ue=null,ye.set(-1,0,0,0)}}}function n(){let te=!1,K=!1,ue=null,ye=null,Pe=null;return{setReversed:function(We){if(K!==We){let ut=e.get("EXT_clip_control");We?ut.clipControlEXT(ut.LOWER_LEFT_EXT,ut.ZERO_TO_ONE_EXT):ut.clipControlEXT(ut.LOWER_LEFT_EXT,ut.NEGATIVE_ONE_TO_ONE_EXT),K=We;let Le=Pe;Pe=null,this.setClear(Le)}},getReversed:function(){return K},setTest:function(We){We?ie(i.DEPTH_TEST):Ee(i.DEPTH_TEST)},setMask:function(We){ue!==We&&!te&&(i.depthMask(We),ue=We)},setFunc:function(We){if(K&&(We=rg[We]),ye!==We){switch(We){case Ko:i.depthFunc(i.NEVER);break;case Qo:i.depthFunc(i.ALWAYS);break;case jo:i.depthFunc(i.LESS);break;case Lr:i.depthFunc(i.LEQUAL);break;case el:i.depthFunc(i.EQUAL);break;case tl:i.depthFunc(i.GEQUAL);break;case nl:i.depthFunc(i.GREATER);break;case il:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ye=We}},setLocked:function(We){te=We},setClear:function(We){Pe!==We&&(Pe=We,K&&(We=1-We),i.clearDepth(We))},reset:function(){te=!1,ue=null,ye=null,Pe=null,K=!1}}}function s(){let te=!1,K=null,ue=null,ye=null,Pe=null,We=null,ut=null,Le=null,vt=null;return{setTest:function(lt){te||(lt?ie(i.STENCIL_TEST):Ee(i.STENCIL_TEST))},setMask:function(lt){K!==lt&&!te&&(i.stencilMask(lt),K=lt)},setFunc:function(lt,Ye,pt){(ue!==lt||ye!==Ye||Pe!==pt)&&(i.stencilFunc(lt,Ye,pt),ue=lt,ye=Ye,Pe=pt)},setOp:function(lt,Ye,pt){(We!==lt||ut!==Ye||Le!==pt)&&(i.stencilOp(lt,Ye,pt),We=lt,ut=Ye,Le=pt)},setLocked:function(lt){te=lt},setClear:function(lt){vt!==lt&&(i.clearStencil(lt),vt=lt)},reset:function(){te=!1,K=null,ue=null,ye=null,Pe=null,We=null,ut=null,Le=null,vt=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},f={},u={},p=new WeakMap,m=[],v=null,d=!1,_=null,w=null,E=null,b=null,C=null,y=null,x=null,T=new Re(0,0,0),I=0,M=!1,U=null,P=null,k=null,X=null,V=null,j=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,D=0,F=i.getParameter(i.VERSION);F.indexOf("WebGL")!==-1?(D=parseFloat(/^WebGL (\d)/.exec(F)[1]),q=D>=1):F.indexOf("OpenGL ES")!==-1&&(D=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),q=D>=2);let J=null,ne={},ae=i.getParameter(i.SCISSOR_BOX),pe=i.getParameter(i.VIEWPORT),ee=new Ut().fromArray(ae),Me=new Ut().fromArray(pe);function De(te,K,ue,ye){let Pe=new Uint8Array(4),We=i.createTexture();i.bindTexture(te,We),i.texParameteri(te,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(te,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ut=0;ut<ue;ut++)te===i.TEXTURE_3D||te===i.TEXTURE_2D_ARRAY?i.texImage3D(K,0,i.RGBA,1,1,ye,0,i.RGBA,i.UNSIGNED_BYTE,Pe):i.texImage2D(K+ut,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Pe);return We}let Ce={};Ce[i.TEXTURE_2D]=De(i.TEXTURE_2D,i.TEXTURE_2D,1),Ce[i.TEXTURE_CUBE_MAP]=De(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ce[i.TEXTURE_2D_ARRAY]=De(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ce[i.TEXTURE_3D]=De(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ie(i.DEPTH_TEST),a.setFunc(Lr),le(!1),oe(ef),ie(i.CULL_FACE),fe(cs);function ie(te){h[te]!==!0&&(i.enable(te),h[te]=!0)}function Ee(te){h[te]!==!1&&(i.disable(te),h[te]=!1)}function qe(te,K){return te===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===K&&u[i.READ_FRAMEBUFFER]===K?!1:(i.bindFramebuffer(i.FRAMEBUFFER,K),u[i.DRAW_FRAMEBUFFER]=K,u[i.READ_FRAMEBUFFER]=K,!0):u[te]===K?!1:(i.bindFramebuffer(te,K),u[te]=K,!0)}function Be(te){return te===i.FRAMEBUFFER&&(te=i.DRAW_FRAMEBUFFER),u[te]||null}function Ze(te,K){let ue=m,ye=!1;if(te){ue=p.get(K),ue===void 0&&(ue=[],p.set(K,ue));let Pe=te.textures;if(ue.length!==Pe.length||ue[0]!==i.COLOR_ATTACHMENT0){for(let We=0,ut=Pe.length;We<ut;We++)ue[We]=i.COLOR_ATTACHMENT0+We;ue.length=Pe.length,ye=!0}}else ue[0]!==i.BACK&&(ue[0]=i.BACK,ye=!0);ye&&i.drawBuffers(ue)}function Je(te){return v!==te?(i.useProgram(te),v=te,!0):!1}let ve={[Ei]:i.FUNC_ADD,[Ud]:i.FUNC_SUBTRACT,[Fd]:i.FUNC_REVERSE_SUBTRACT};ve[Od]=i.MIN,ve[Bd]=i.MAX;let Ne={[zd]:i.ZERO,[ea]:i.ONE,[kd]:i.SRC_COLOR,[sf]:i.SRC_ALPHA,[qd]:i.SRC_ALPHA_SATURATE,[Wd]:i.DST_COLOR,[Vd]:i.DST_ALPHA,[Gd]:i.ONE_MINUS_SRC_COLOR,[cr]:i.ONE_MINUS_SRC_ALPHA,[Xd]:i.ONE_MINUS_DST_COLOR,[Hd]:i.ONE_MINUS_DST_ALPHA,[Yd]:i.CONSTANT_COLOR,[Zd]:i.ONE_MINUS_CONSTANT_COLOR,[Jd]:i.CONSTANT_ALPHA,[$d]:i.ONE_MINUS_CONSTANT_ALPHA};function fe(te,K,ue,ye,Pe,We,ut,Le,vt,lt){if(te===cs){d===!0&&(Ee(i.BLEND),d=!1);return}if(d===!1&&(ie(i.BLEND),d=!0),te!==jr){if(te!==_||lt!==M){if((w!==Ei||C!==Ei)&&(i.blendEquation(i.FUNC_ADD),w=Ei,C=Ei),lt)switch(te){case Qr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ei:i.blendFunc(i.ONE,i.ONE);break;case tf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case nf:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ft("WebGLState: Invalid blending: ",te);break}else switch(te){case Qr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ei:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case tf:ft("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case nf:ft("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ft("WebGLState: Invalid blending: ",te);break}E=null,b=null,y=null,x=null,T.set(0,0,0),I=0,_=te,M=lt}return}Pe=Pe||K,We=We||ue,ut=ut||ye,(K!==w||Pe!==C)&&(i.blendEquationSeparate(ve[K],ve[Pe]),w=K,C=Pe),(ue!==E||ye!==b||We!==y||ut!==x)&&(i.blendFuncSeparate(Ne[ue],Ne[ye],Ne[We],Ne[ut]),E=ue,b=ye,y=We,x=ut),(Le.equals(T)===!1||vt!==I)&&(i.blendColor(Le.r,Le.g,Le.b,vt),T.copy(Le),I=vt),_=te,M=!1}function se(te,K){te.side===In?Ee(i.CULL_FACE):ie(i.CULL_FACE);let ue=te.side===fn;K&&(ue=!ue),le(ue),te.blending===Qr&&te.transparent===!1?fe(cs):fe(te.blending,te.blendEquation,te.blendSrc,te.blendDst,te.blendEquationAlpha,te.blendSrcAlpha,te.blendDstAlpha,te.blendColor,te.blendAlpha,te.premultipliedAlpha),a.setFunc(te.depthFunc),a.setTest(te.depthTest),a.setMask(te.depthWrite),r.setMask(te.colorWrite);let ye=te.stencilWrite;o.setTest(ye),ye&&(o.setMask(te.stencilWriteMask),o.setFunc(te.stencilFunc,te.stencilRef,te.stencilFuncMask),o.setOp(te.stencilFail,te.stencilZFail,te.stencilZPass)),Ie(te.polygonOffset,te.polygonOffsetFactor,te.polygonOffsetUnits),te.alphaToCoverage===!0?ie(i.SAMPLE_ALPHA_TO_COVERAGE):Ee(i.SAMPLE_ALPHA_TO_COVERAGE)}function le(te){U!==te&&(te?i.frontFace(i.CW):i.frontFace(i.CCW),U=te)}function oe(te){te!==Ld?(ie(i.CULL_FACE),te!==P&&(te===ef?i.cullFace(i.BACK):te===Dd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ee(i.CULL_FACE),P=te}function me(te){te!==k&&(q&&i.lineWidth(te),k=te)}function Ie(te,K,ue){te?(ie(i.POLYGON_OFFSET_FILL),(X!==K||V!==ue)&&(X=K,V=ue,a.getReversed()&&(K=-K,ue=-ue),i.polygonOffset(K,ue))):Ee(i.POLYGON_OFFSET_FILL)}function ze(te){te?ie(i.SCISSOR_TEST):Ee(i.SCISSOR_TEST)}function Ue(te){te===void 0&&(te=i.TEXTURE0+j-1),J!==te&&(i.activeTexture(te),J=te)}function Q(te,K,ue){ue===void 0&&(J===null?ue=i.TEXTURE0+j-1:ue=J);let ye=ne[ue];ye===void 0&&(ye={type:void 0,texture:void 0},ne[ue]=ye),(ye.type!==te||ye.texture!==K)&&(J!==ue&&(i.activeTexture(ue),J=ue),i.bindTexture(te,K||Ce[te]),ye.type=te,ye.texture=K)}function et(){let te=ne[J];te!==void 0&&te.type!==void 0&&(i.bindTexture(te.type,null),te.type=void 0,te.texture=void 0)}function Ve(){try{i.compressedTexImage2D(...arguments)}catch(te){ft("WebGLState:",te)}}function Oe(){try{i.compressedTexImage3D(...arguments)}catch(te){ft("WebGLState:",te)}}function Se(){try{i.texSubImage2D(...arguments)}catch(te){ft("WebGLState:",te)}}function mt(){try{i.texSubImage3D(...arguments)}catch(te){ft("WebGLState:",te)}}function $e(){try{i.compressedTexSubImage2D(...arguments)}catch(te){ft("WebGLState:",te)}}function rt(){try{i.compressedTexSubImage3D(...arguments)}catch(te){ft("WebGLState:",te)}}function Z(){try{i.texStorage2D(...arguments)}catch(te){ft("WebGLState:",te)}}function z(){try{i.texStorage3D(...arguments)}catch(te){ft("WebGLState:",te)}}function ce(){try{i.texImage2D(...arguments)}catch(te){ft("WebGLState:",te)}}function Fe(){try{i.texImage3D(...arguments)}catch(te){ft("WebGLState:",te)}}function Te(te){return f[te]!==void 0?f[te]:i.getParameter(te)}function Ge(te,K){f[te]!==K&&(i.pixelStorei(te,K),f[te]=K)}function ke(te){ee.equals(te)===!1&&(i.scissor(te.x,te.y,te.z,te.w),ee.copy(te))}function xe(te){Me.equals(te)===!1&&(i.viewport(te.x,te.y,te.z,te.w),Me.copy(te))}function ge(te,K){let ue=c.get(K);ue===void 0&&(ue=new WeakMap,c.set(K,ue));let ye=ue.get(te);ye===void 0&&(ye=i.getUniformBlockIndex(K,te.name),i.uniformBlockBinding(K,ye,ye),ue.set(te,ye))}function He(te,K,ue){let Pe=c.get(K).get(te);l[Pe]!==ue&&(i.bindBufferBase(i.UNIFORM_BUFFER,Pe,ue),l[Pe]=ue)}function ot(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},J=null,ne={},u={},l={},p=new WeakMap,m=[],v=null,d=!1,_=null,w=null,E=null,b=null,C=null,y=null,x=null,T=new Re(0,0,0),I=0,M=!1,U=null,P=null,k=null,X=null,V=null,ee.set(0,0,i.canvas.width,i.canvas.height),Me.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ie,disable:Ee,bindFramebuffer:qe,getBoundFramebuffer:Be,drawBuffers:Ze,useProgram:Je,setBlending:fe,setMaterial:se,setFlipSided:le,setCullFace:oe,setLineWidth:me,setPolygonOffset:Ie,setScissorTest:ze,activeTexture:Ue,bindTexture:Q,unbindTexture:et,compressedTexImage2D:Ve,compressedTexImage3D:Oe,texImage2D:ce,texImage3D:Fe,pixelStorei:Ge,getParameter:Te,updateUBOMapping:ge,uniformBlockBinding:He,texStorage2D:Z,texStorage3D:z,texSubImage2D:Se,texSubImage3D:mt,compressedTexSubImage2D:$e,compressedTexSubImage3D:rt,scissor:ke,viewport:xe,reset:ot}}function pb(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ae,h=new WeakMap,f=new Set,u,p=new WeakMap,m=new Set,v=new FinalizationRegistry(Z=>m.delete(Z)),d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(Z,z){return d?new OffscreenCanvas(Z,z):Oa("canvas")}function w(Z,z,ce){let Fe=1,Te=rt(Z);if((Te.width>ce||Te.height>ce)&&(Fe=ce/Math.max(Te.width,Te.height)),Fe<1)if(typeof HTMLImageElement<"u"&&Z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&Z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&Z instanceof ImageBitmap||typeof VideoFrame<"u"&&Z instanceof VideoFrame){let Ge=Math.floor(Fe*Te.width),ke=Math.floor(Fe*Te.height);u===void 0&&(u=_(Ge,ke));let xe=z?_(Ge,ke):u;return xe.width=Ge,xe.height=ke,xe.getContext("2d").drawImage(Z,0,0,Ge,ke),tt("WebGLRenderer: Texture has been resized from ("+Te.width+"x"+Te.height+") to ("+Ge+"x"+ke+")."),xe}else return"data"in Z&&tt("WebGLRenderer: Image in DataTexture is too big ("+Te.width+"x"+Te.height+")."),Z;return Z}function E(Z){return Z.type===Tn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:Z.generateMipmaps}function b(Z){i.generateMipmap(Z)}function C(Z){return Z.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:Z.isWebGL3DRenderTarget?i.TEXTURE_3D:Z.isWebGLArrayRenderTarget||Z.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(Z,z,ce,Fe,Te,Ge=!1){if(Z!==null){if(i[Z]!==void 0)return i[Z];tt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+Z+"'")}let ke;Fe&&(ke=e.get("EXT_texture_norm16"),ke||tt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let xe=z;if(z===i.RED&&(ce===i.FLOAT&&(xe=i.R32F),ce===i.HALF_FLOAT&&(xe=i.R16F),ce===i.UNSIGNED_BYTE&&(xe=i.R8),ce===i.UNSIGNED_SHORT&&ke&&(xe=ke.R16_EXT),ce===i.SHORT&&ke&&(xe=ke.R16_SNORM_EXT)),z===i.RED_INTEGER&&(ce===i.UNSIGNED_BYTE&&(xe=i.R8UI),ce===i.UNSIGNED_SHORT&&(xe=i.R16UI),ce===i.UNSIGNED_INT&&(xe=i.R32UI),ce===i.BYTE&&(xe=i.R8I),ce===i.SHORT&&(xe=i.R16I),ce===i.INT&&(xe=i.R32I)),z===i.RG&&(ce===i.FLOAT&&(xe=i.RG32F),ce===i.HALF_FLOAT&&(xe=i.RG16F),ce===i.UNSIGNED_BYTE&&(xe=i.RG8),ce===i.UNSIGNED_SHORT&&ke&&(xe=ke.RG16_EXT),ce===i.SHORT&&ke&&(xe=ke.RG16_SNORM_EXT)),z===i.RG_INTEGER&&(ce===i.UNSIGNED_BYTE&&(xe=i.RG8UI),ce===i.UNSIGNED_SHORT&&(xe=i.RG16UI),ce===i.UNSIGNED_INT&&(xe=i.RG32UI),ce===i.BYTE&&(xe=i.RG8I),ce===i.SHORT&&(xe=i.RG16I),ce===i.INT&&(xe=i.RG32I)),z===i.RGB_INTEGER&&(ce===i.UNSIGNED_BYTE&&(xe=i.RGB8UI),ce===i.UNSIGNED_SHORT&&(xe=i.RGB16UI),ce===i.UNSIGNED_INT&&(xe=i.RGB32UI),ce===i.BYTE&&(xe=i.RGB8I),ce===i.SHORT&&(xe=i.RGB16I),ce===i.INT&&(xe=i.RGB32I)),z===i.RGBA_INTEGER&&(ce===i.UNSIGNED_BYTE&&(xe=i.RGBA8UI),ce===i.UNSIGNED_SHORT&&(xe=i.RGBA16UI),ce===i.UNSIGNED_INT&&(xe=i.RGBA32UI),ce===i.BYTE&&(xe=i.RGBA8I),ce===i.SHORT&&(xe=i.RGBA16I),ce===i.INT&&(xe=i.RGBA32I)),z===i.RGB&&(ce===i.UNSIGNED_SHORT&&ke&&(xe=ke.RGB16_EXT),ce===i.SHORT&&ke&&(xe=ke.RGB16_SNORM_EXT),ce===i.UNSIGNED_INT_5_9_9_9_REV&&(xe=i.RGB9_E5),ce===i.UNSIGNED_INT_10F_11F_11F_REV&&(xe=i.R11F_G11F_B10F)),z===i.RGBA){let ge=Ge?Fa:Rt.getTransfer(Te);ce===i.FLOAT&&(xe=i.RGBA32F),ce===i.HALF_FLOAT&&(xe=i.RGBA16F),ce===i.UNSIGNED_BYTE&&(xe=ge===zt?i.SRGB8_ALPHA8:i.RGBA8),ce===i.UNSIGNED_SHORT&&ke&&(xe=ke.RGBA16_EXT),ce===i.SHORT&&ke&&(xe=ke.RGBA16_SNORM_EXT),ce===i.UNSIGNED_SHORT_4_4_4_4&&(xe=i.RGBA4),ce===i.UNSIGNED_SHORT_5_5_5_1&&(xe=i.RGB5_A1)}return(xe===i.R16F||xe===i.R32F||xe===i.RG16F||xe===i.RG32F||xe===i.RGBA16F||xe===i.RGBA32F)&&e.get("EXT_color_buffer_float"),xe}function x(Z,z){let ce;return Z?z===null||z===_i||z===fr?ce=i.DEPTH24_STENCIL8:z===Tn?ce=i.DEPTH32F_STENCIL8:z===ia&&(ce=i.DEPTH24_STENCIL8,tt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):z===null||z===_i||z===fr?ce=i.DEPTH_COMPONENT24:z===Tn?ce=i.DEPTH_COMPONENT32F:z===ia&&(ce=i.DEPTH_COMPONENT16),ce}function T(Z,z){return E(Z)===!0||Z.isFramebufferTexture&&Z.minFilter!==Yt&&Z.minFilter!==$t?Math.log2(Math.max(z.width,z.height))+1:Z.mipmaps.length>0?Z.mipmaps.length:Z.isCompressedTexture&&Array.isArray(Z.image)?z.mipmaps.length:1}function I(Z){let z=new WeakRef(Z);n.get(Z).__ref=z,m.add(z),v.register(Z,z,z)}function M(Z){let z=n.get(Z).__ref;z!==void 0&&(m.delete(z),v.unregister(z))}function U(Z){k(Z.target)}function P(Z){X(Z.target)}function k(Z){Z.removeEventListener("dispose",U),M(Z),j(Z),Z.isVideoTexture&&h.delete(Z),Z.isHTMLTexture&&f.delete(Z)}function X(Z){Z.removeEventListener("dispose",P),M(Z),D(Z)}function V(){for(let Z of m){let z=Z.deref();z!==void 0&&(z.isRenderTarget===!0?X(z):k(z))}m.clear(),f.clear()}function j(Z){let z=n.get(Z);if(z.__webglInit===void 0)return;let ce=Z.source,Fe=p.get(ce);if(Fe){let Te=Fe[z.__cacheKey];Te.usedTimes--,Te.usedTimes===0&&q(Z),Object.keys(Fe).length===0&&p.delete(ce)}n.remove(Z)}function q(Z){let z=n.get(Z);i.deleteTexture(z.__webglTexture);let ce=Z.source,Fe=p.get(ce);delete Fe[z.__cacheKey],a.memory.textures--}function D(Z){let z=n.get(Z);z.__depthDisposeCallback&&z.__depthDisposeCallback();let ce=Z.depthTexture;if(ce&&ce.renderTarget===Z&&k(ce),Z.isWebGLCubeRenderTarget)for(let Te=0;Te<6;Te++){if(Array.isArray(z.__webglFramebuffer[Te]))for(let Ge=0;Ge<z.__webglFramebuffer[Te].length;Ge++)i.deleteFramebuffer(z.__webglFramebuffer[Te][Ge]);else i.deleteFramebuffer(z.__webglFramebuffer[Te]);z.__webglDepthbuffer&&i.deleteRenderbuffer(z.__webglDepthbuffer[Te])}else{if(Array.isArray(z.__webglFramebuffer))for(let Te=0;Te<z.__webglFramebuffer.length;Te++)i.deleteFramebuffer(z.__webglFramebuffer[Te]);else i.deleteFramebuffer(z.__webglFramebuffer);if(z.__webglDepthbuffer&&i.deleteRenderbuffer(z.__webglDepthbuffer),z.__webglMultisampledFramebuffer&&i.deleteFramebuffer(z.__webglMultisampledFramebuffer),z.__webglColorRenderbuffer)for(let Te=0;Te<z.__webglColorRenderbuffer.length;Te++)z.__webglColorRenderbuffer[Te]&&i.deleteRenderbuffer(z.__webglColorRenderbuffer[Te]);z.__webglDepthRenderbuffer&&i.deleteRenderbuffer(z.__webglDepthRenderbuffer)}let Fe=Z.textures;for(let Te=0,Ge=Fe.length;Te<Ge;Te++){let ke=n.get(Fe[Te]);ke.__webglTexture&&(i.deleteTexture(ke.__webglTexture),a.memory.textures--),n.remove(Fe[Te])}n.remove(Z)}let F=0;function J(){F=0}function ne(){return F}function ae(Z){F=Z}function pe(){let Z=F;return Z>=s.maxTextures&&tt("WebGLTextures: Trying to use "+(Z+1)+" texture units while this GPU supports only "+s.maxTextures),F+=1,Z}function ee(Z){let z=[];return z.push(Z.wrapS),z.push(Z.wrapT),z.push(Z.wrapR||0),z.push(Z.magFilter),z.push(Z.minFilter),z.push(Z.anisotropy),z.push(Z.internalFormat),z.push(Z.format),z.push(Z.type),z.push(Z.generateMipmaps),z.push(Z.mipmapsAutoUpdate),z.push(Z.premultiplyAlpha),z.push(Z.flipY),z.push(Z.unpackAlignment),z.push(Z.colorSpace),z.join()}function Me(Z,z){let ce=n.get(Z);if(Z.isVideoTexture&&mt(Z),Z.isRenderTargetTexture===!1&&Z.isExternalTexture!==!0&&Z.version>0&&ce.__version!==Z.version){let Fe=Z.image;if(Fe===null)tt("WebGLRenderer: Texture marked for update but no image data found.");else if(Fe.complete===!1)tt("WebGLRenderer: Texture marked for update but image is incomplete");else{fe(ce,Z,z);return}}else Z.isExternalTexture&&(ce.__webglTexture=Z.sourceTexture?Z.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,ce.__webglTexture,i.TEXTURE0+z)}function De(Z,z){let ce=n.get(Z);if(Z.isRenderTargetTexture===!1&&Z.version>0&&ce.__version!==Z.version){fe(ce,Z,z);return}else Z.isExternalTexture&&(ce.__webglTexture=Z.sourceTexture?Z.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,ce.__webglTexture,i.TEXTURE0+z)}function Ce(Z,z){let ce=n.get(Z);if(Z.isRenderTargetTexture===!1&&Z.version>0&&ce.__version!==Z.version){fe(ce,Z,z);return}t.bindTexture(i.TEXTURE_3D,ce.__webglTexture,i.TEXTURE0+z)}function ie(Z,z){let ce=n.get(Z);if(Z.version>0&&ce.__version!==Z.version){se(ce,Z,z);return}t.bindTexture(i.TEXTURE_CUBE_MAP,ce.__webglTexture,i.TEXTURE0+z)}let Ee={[wi]:i.REPEAT,[$n]:i.CLAMP_TO_EDGE,[La]:i.MIRRORED_REPEAT},qe={[Yt]:i.NEAREST,[mo]:i.NEAREST_MIPMAP_NEAREST,[jl]:i.NEAREST_MIPMAP_LINEAR,[$t]:i.LINEAR,[rf]:i.LINEAR_MIPMAP_NEAREST,[us]:i.LINEAR_MIPMAP_LINEAR},Be={[cp]:i.NEVER,[mf]:i.ALWAYS,[hp]:i.LESS,[df]:i.LEQUAL,[up]:i.EQUAL,[pf]:i.GEQUAL,[fp]:i.GREATER,[dp]:i.NOTEQUAL};function Ze(Z,z){let ce=z.magFilter,Fe=z.minFilter;if(z.type===Tn&&z.format!==zi&&z.format!==Yi&&e.has("OES_texture_float_linear")===!1&&((ce!==Yt||Fe!==Yt&&Fe!==mo)&&Fn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),ce=Yt,Fe=Fe!==Yt&&Fe!==$t&&z.mipmaps.length>0?mo:Yt),i.texParameteri(Z,i.TEXTURE_WRAP_S,Ee[z.wrapS]),i.texParameteri(Z,i.TEXTURE_WRAP_T,Ee[z.wrapT]),(Z===i.TEXTURE_3D||Z===i.TEXTURE_2D_ARRAY)&&i.texParameteri(Z,i.TEXTURE_WRAP_R,Ee[z.wrapR]),i.texParameteri(Z,i.TEXTURE_MAG_FILTER,qe[ce]),i.texParameteri(Z,i.TEXTURE_MIN_FILTER,qe[Fe]),z.compareFunction&&(i.texParameteri(Z,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(Z,i.TEXTURE_COMPARE_FUNC,Be[z.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(z.magFilter===Yt||z.minFilter!==jl&&z.minFilter!==us||z.type===Tn&&e.has("OES_texture_float_linear")===!1)return;if(z.anisotropy>1||n.get(z).__currentAnisotropy){let Te=e.get("EXT_texture_filter_anisotropic");i.texParameterf(Z,Te.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(z.anisotropy,s.getMaxAnisotropy())),n.get(z).__currentAnisotropy=z.anisotropy}}}function Je(Z,z){let ce=!1;Z.__webglInit===void 0&&(Z.__webglInit=!0,z.addEventListener("dispose",U),I(z));let Fe=z.source,Te=p.get(Fe);Te===void 0&&(Te={},p.set(Fe,Te));let Ge=ee(z);if(Ge!==Z.__cacheKey){Te[Ge]===void 0&&(Te[Ge]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,ce=!0),Te[Ge].usedTimes++;let ke=Te[Z.__cacheKey];ke!==void 0&&(Te[Z.__cacheKey].usedTimes--,ke.usedTimes===0&&q(z)),Z.__cacheKey=Ge,Z.__webglTexture=Te[Ge].texture}return ce}function ve(Z,z,ce){return Math.floor(Math.floor(Z/ce)/z)}function Ne(Z,z,ce,Fe){let Ge=Z.updateRanges;if(Ge.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,z.width,z.height,ce,Fe,z.data);else{Ge.sort((ot,te)=>ot.start-te.start);let ke=0;for(let ot=1;ot<Ge.length;ot++){let te=Ge[ke],K=Ge[ot],ue=te.start+te.count,ye=ve(K.start,z.width,4),Pe=ve(te.start,z.width,4);K.start<=ue+1&&ye===Pe&&ve(K.start+K.count-1,z.width,4)===ye?te.count=Math.max(te.count,K.start+K.count-te.start):(++ke,Ge[ke]=K)}Ge.length=ke+1;let xe=t.getParameter(i.UNPACK_ROW_LENGTH),ge=t.getParameter(i.UNPACK_SKIP_PIXELS),He=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,z.width);for(let ot=0,te=Ge.length;ot<te;ot++){let K=Ge[ot],ue=Math.floor(K.start/4),ye=Math.ceil(K.count/4),Pe=ue%z.width,We=Math.floor(ue/z.width),ut=ye,Le=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Pe),t.pixelStorei(i.UNPACK_SKIP_ROWS,We),t.texSubImage2D(i.TEXTURE_2D,0,Pe,We,ut,Le,ce,Fe,z.data)}Z.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,xe),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ge),t.pixelStorei(i.UNPACK_SKIP_ROWS,He)}}function fe(Z,z,ce){let Fe=i.TEXTURE_2D;(z.isDataArrayTexture||z.isCompressedArrayTexture)&&(Fe=i.TEXTURE_2D_ARRAY),z.isData3DTexture&&(Fe=i.TEXTURE_3D);let Te=Je(Z,z),Ge=z.source;t.bindTexture(Fe,Z.__webglTexture,i.TEXTURE0+ce);let ke=n.get(Ge);if(Ge.version!==ke.__version||Te===!0){if(t.activeTexture(i.TEXTURE0+ce),(typeof ImageBitmap<"u"&&z.image instanceof ImageBitmap)===!1){let Le=Rt.getPrimaries(Rt.workingColorSpace),vt=z.colorSpace===ds?null:Rt.getPrimaries(z.colorSpace),lt=z.colorSpace===ds||Le===vt?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,z.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt)}t.pixelStorei(i.UNPACK_ALIGNMENT,z.unpackAlignment);let ge=w(z.image,!1,s.maxTextureSize);ge=$e(z,ge);let He=r.convert(z.format,z.colorSpace),ot=r.convert(z.type),te=y(z.internalFormat,He,ot,z.normalized,z.colorSpace,z.isVideoTexture);Ze(Fe,z);let K,ue=z.mipmaps,ye=z.isVideoTexture!==!0,Pe=ke.__version===void 0||Te===!0,We=Ge.dataReady,ut=T(z,ge);if(z.isDepthTexture)te=x(z.format===Yi,z.type),Pe&&(ye?t.texStorage2D(i.TEXTURE_2D,1,te,ge.width,ge.height):t.texImage2D(i.TEXTURE_2D,0,te,ge.width,ge.height,0,He,ot,null));else if(z.isDataTexture)if(ue.length>0){ye&&Pe&&t.texStorage2D(i.TEXTURE_2D,ut,te,ue[0].width,ue[0].height);for(let Le=0,vt=ue.length;Le<vt;Le++)K=ue[Le],ye?We&&t.texSubImage2D(i.TEXTURE_2D,Le,0,0,K.width,K.height,He,ot,K.data):t.texImage2D(i.TEXTURE_2D,Le,te,K.width,K.height,0,He,ot,K.data);z.generateMipmaps=!1}else ye?(Pe&&t.texStorage2D(i.TEXTURE_2D,ut,te,ge.width,ge.height),We&&Ne(z,ge,He,ot)):t.texImage2D(i.TEXTURE_2D,0,te,ge.width,ge.height,0,He,ot,ge.data);else if(z.isCompressedTexture)if(z.isCompressedArrayTexture){ye&&Pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ut,te,ue[0].width,ue[0].height,ge.depth);for(let Le=0,vt=ue.length;Le<vt;Le++)if(K=ue[Le],z.format!==Qn)if(He!==null)if(ye){if(We)if(z.layerUpdates.size>0){let lt=_f(K.width,K.height,z.format,z.type);for(let Ye of z.layerUpdates){let pt=K.data.subarray(Ye*lt/K.data.BYTES_PER_ELEMENT,(Ye+1)*lt/K.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Le,0,0,Ye,K.width,K.height,1,He,pt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Le,0,0,0,K.width,K.height,ge.depth,He,K.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Le,te,K.width,K.height,ge.depth,0,K.data,0,0);else tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ye?We&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Le,0,0,0,K.width,K.height,ge.depth,He,ot,K.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Le,te,K.width,K.height,ge.depth,0,He,ot,K.data);z.layerUpdates.size>0&&z.clearLayerUpdates()}else{ye&&Pe&&t.texStorage2D(i.TEXTURE_2D,ut,te,ue[0].width,ue[0].height);for(let Le=0,vt=ue.length;Le<vt;Le++)K=ue[Le],z.format!==Qn?He!==null?ye?We&&t.compressedTexSubImage2D(i.TEXTURE_2D,Le,0,0,K.width,K.height,He,K.data):t.compressedTexImage2D(i.TEXTURE_2D,Le,te,K.width,K.height,0,K.data):tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ye?We&&t.texSubImage2D(i.TEXTURE_2D,Le,0,0,K.width,K.height,He,ot,K.data):t.texImage2D(i.TEXTURE_2D,Le,te,K.width,K.height,0,He,ot,K.data)}else if(z.isDataArrayTexture)if(ye){if(Pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ut,te,ge.width,ge.height,ge.depth),We)if(z.layerUpdates.size>0){let Le=_f(ge.width,ge.height,z.format,z.type);for(let vt of z.layerUpdates){let lt=ge.data.subarray(vt*Le/ge.data.BYTES_PER_ELEMENT,(vt+1)*Le/ge.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,vt,ge.width,ge.height,1,He,ot,lt)}z.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ge.width,ge.height,ge.depth,He,ot,ge.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,te,ge.width,ge.height,ge.depth,0,He,ot,ge.data);else if(z.isData3DTexture)ye?(Pe&&t.texStorage3D(i.TEXTURE_3D,ut,te,ge.width,ge.height,ge.depth),We&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ge.width,ge.height,ge.depth,He,ot,ge.data)):t.texImage3D(i.TEXTURE_3D,0,te,ge.width,ge.height,ge.depth,0,He,ot,ge.data);else if(z.isFramebufferTexture){if(Pe)if(ye)t.texStorage2D(i.TEXTURE_2D,ut,te,ge.width,ge.height);else{let Le=ge.width,vt=ge.height;for(let lt=0;lt<ut;lt++)t.texImage2D(i.TEXTURE_2D,lt,te,Le,vt,0,He,ot,null),Le>>=1,vt>>=1}}else if(z.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let Le=i.canvas;if(Le.getAttribute("content")!=="drawable"&&Le.setAttribute("content","drawable"),ge.hasAttribute("drawable")||ge.setAttribute("drawable",""),ge.parentNode!==Le){Le.appendChild(ge),f.add(z),Le.onpaint=pt=>{let sn=pt.changedElements;for(let ii of f)sn.includes(ii.image)&&(ii.needsUpdate=!0)},Le.requestPaint();return}let vt;try{vt=Le.getElementImageDefaultSize(ge)}catch(pt){if(pt.name!=="InvalidStateError")throw pt;Le.requestPaint();return}let lt=Math.ceil(vt.width),Ye=Math.ceil(vt.height);if(lt===0||Ye===0)return;(Pe||Z.__width!==lt||Z.__height!==Ye)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,lt,Ye,0,i.RGBA,i.UNSIGNED_BYTE,null),Z.__width=lt,Z.__height=Ye),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ge,{width:lt,height:Ye}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ue.length>0){if(ye&&Pe){let Le=rt(ue[0]);t.texStorage2D(i.TEXTURE_2D,ut,te,Le.width,Le.height)}for(let Le=0,vt=ue.length;Le<vt;Le++)K=ue[Le],ye?We&&t.texSubImage2D(i.TEXTURE_2D,Le,0,0,He,ot,K):t.texImage2D(i.TEXTURE_2D,Le,te,He,ot,K);z.generateMipmaps=!1}else if(ye){if(Pe){let Le=rt(ge);t.texStorage2D(i.TEXTURE_2D,ut,te,Le.width,Le.height)}We&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,He,ot,ge)}else t.texImage2D(i.TEXTURE_2D,0,te,He,ot,ge);E(z)&&z.mipmapsAutoUpdate===!0&&b(Fe),ke.__version=Ge.version,z.onUpdate&&z.onUpdate(z)}Z.__version=z.version}function se(Z,z,ce){if(z.image.length!==6)return;let Fe=Je(Z,z),Te=z.source;t.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+ce);let Ge=n.get(Te);if(Te.version!==Ge.__version||Fe===!0){t.activeTexture(i.TEXTURE0+ce);let ke=Rt.getPrimaries(Rt.workingColorSpace),xe=z.colorSpace===ds?null:Rt.getPrimaries(z.colorSpace),ge=z.colorSpace===ds||ke===xe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,z.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,z.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ge);let He=z.isCompressedTexture||z.image[0].isCompressedTexture,ot=z.image[0]&&z.image[0].isDataTexture,te=[];for(let Ye=0;Ye<6;Ye++)!He&&!ot?te[Ye]=w(z.image[Ye],!0,s.maxCubemapSize):te[Ye]=ot?z.image[Ye].image:z.image[Ye],te[Ye]=$e(z,te[Ye]);let K=te[0],ue=r.convert(z.format,z.colorSpace),ye=r.convert(z.type),Pe=y(z.internalFormat,ue,ye,z.normalized,z.colorSpace),We=z.isVideoTexture!==!0,ut=Ge.__version===void 0||Fe===!0,Le=Te.dataReady,vt=T(z,K);Ze(i.TEXTURE_CUBE_MAP,z);let lt;if(z.isDepthTexture){if(Pe=x(z.format===Yi,z.type),ut)if(We)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Pe,K.width,K.height);else for(let Ye=0;Ye<6;Ye++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ye,0,Pe,K.width,K.height,0,ue,ye,null)}else if(He){We&&ut&&t.texStorage2D(i.TEXTURE_CUBE_MAP,vt,Pe,K.width,K.height);for(let Ye=0;Ye<6;Ye++){lt=te[Ye].mipmaps;for(let pt=0;pt<lt.length;pt++){let sn=lt[pt];z.format!==Qn?ue!==null?We?Le&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ye,pt,0,0,sn.width,sn.height,ue,sn.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ye,pt,Pe,sn.width,sn.height,0,sn.data):tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):We?Le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ye,pt,0,0,sn.width,sn.height,ue,ye,sn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ye,pt,Pe,sn.width,sn.height,0,ue,ye,sn.data)}}}else{if(lt=z.mipmaps,We&&ut){lt.length>0&&vt++;let Ye=rt(te[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,vt,Pe,Ye.width,Ye.height)}for(let Ye=0;Ye<6;Ye++)if(ot){We?Le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ye,0,0,0,te[Ye].width,te[Ye].height,ue,ye,te[Ye].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ye,0,Pe,te[Ye].width,te[Ye].height,0,ue,ye,te[Ye].data);for(let pt=0;pt<lt.length;pt++){let ii=lt[pt].image[Ye].image;We?Le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ye,pt+1,0,0,ii.width,ii.height,ue,ye,ii.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ye,pt+1,Pe,ii.width,ii.height,0,ue,ye,ii.data)}}else{We?Le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ye,0,0,0,ue,ye,te[Ye]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ye,0,Pe,ue,ye,te[Ye]);for(let pt=0;pt<lt.length;pt++){let sn=lt[pt];We?Le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ye,pt+1,0,0,ue,ye,sn.image[Ye]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ye,pt+1,Pe,ue,ye,sn.image[Ye])}}}E(z)&&z.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),Ge.__version=Te.version,z.onUpdate&&z.onUpdate(z)}Z.__version=z.version}function le(Z,z,ce,Fe,Te,Ge){let ke=r.convert(ce.format,ce.colorSpace),xe=r.convert(ce.type),ge=y(ce.internalFormat,ke,xe,ce.normalized,ce.colorSpace),He=n.get(z),ot=n.get(ce);if(ot.__renderTarget=z,!He.__hasExternalTextures){let te=Math.max(1,z.width>>Ge),K=Math.max(1,z.height>>Ge);Te===i.TEXTURE_3D||Te===i.TEXTURE_2D_ARRAY?t.texImage3D(Te,Ge,ge,te,K,z.depth,0,ke,xe,null):t.texImage2D(Te,Ge,ge,te,K,0,ke,xe,null)}t.bindFramebuffer(i.FRAMEBUFFER,Z),Se(z)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Fe,Te,ot.__webglTexture,0,Oe(z)):(Te===i.TEXTURE_2D||Te>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Te<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Fe,Te,ot.__webglTexture,Ge),t.bindFramebuffer(i.FRAMEBUFFER,null)}function oe(Z,z,ce){if(i.bindRenderbuffer(i.RENDERBUFFER,Z),z.depthBuffer){let Fe=z.depthTexture,Te=Fe&&Fe.isDepthTexture?Fe.type:null,Ge=x(z.stencilBuffer,Te),ke=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Se(z)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Oe(z),Ge,z.width,z.height):ce?i.renderbufferStorageMultisample(i.RENDERBUFFER,Oe(z),Ge,z.width,z.height):i.renderbufferStorage(i.RENDERBUFFER,Ge,z.width,z.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ke,i.RENDERBUFFER,Z)}else{let Fe=z.textures;for(let Te=0;Te<Fe.length;Te++){let Ge=Fe[Te],ke=r.convert(Ge.format,Ge.colorSpace),xe=r.convert(Ge.type),ge=y(Ge.internalFormat,ke,xe,Ge.normalized,Ge.colorSpace);Se(z)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Oe(z),ge,z.width,z.height):ce?i.renderbufferStorageMultisample(i.RENDERBUFFER,Oe(z),ge,z.width,z.height):i.renderbufferStorage(i.RENDERBUFFER,ge,z.width,z.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function me(Z,z,ce){let Fe=z.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,Z),!(z.depthTexture&&z.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Te=n.get(z.depthTexture);Te.__renderTarget=z;let Ge=Fe?z.depthTexture.image[0]:z.depthTexture.image;(!Te.__webglTexture||Ge.width!==z.width||Ge.height!==z.height)&&(Ge.width=z.width,Ge.height=z.height,z.depthTexture.needsUpdate=!0),Fe?ie(z.depthTexture,0):Me(z.depthTexture,0);let ke=Te.__webglTexture,xe=Oe(z),ge=Fe?i.TEXTURE_CUBE_MAP_POSITIVE_X+ce:i.TEXTURE_2D,He=z.depthTexture.format===Yi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(z.depthTexture.format===zi)Se(z)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,He,ge,ke,0,xe):i.framebufferTexture2D(i.FRAMEBUFFER,He,ge,ke,0);else if(z.depthTexture.format===Yi)Se(z)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,He,ge,ke,0,xe):i.framebufferTexture2D(i.FRAMEBUFFER,He,ge,ke,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ie(Z){let z=n.get(Z),ce=Z.isWebGLCubeRenderTarget===!0;if(z.__boundDepthTexture!==Z.depthTexture){let Fe=Z.depthTexture;if(z.__depthDisposeCallback&&z.__depthDisposeCallback(),Fe){let Te=()=>{delete z.__boundDepthTexture,delete z.__depthDisposeCallback,Fe.removeEventListener("dispose",Te)};Fe.addEventListener("dispose",Te),z.__depthDisposeCallback=Te}z.__boundDepthTexture=Fe}if(Z.depthTexture&&!z.__autoAllocateDepthBuffer)if(ce)for(let Fe=0;Fe<6;Fe++)me(z.__webglFramebuffer[Fe],Z,Fe);else Z.texture.mipmaps.length>0?me(z.__webglFramebuffer[0],Z,0):me(z.__webglFramebuffer,Z,0);else if(ce){z.__webglDepthbuffer=[];for(let Fe=0;Fe<6;Fe++)if(t.bindFramebuffer(i.FRAMEBUFFER,z.__webglFramebuffer[Fe]),z.__webglDepthbuffer[Fe]===void 0)z.__webglDepthbuffer[Fe]=i.createRenderbuffer(),oe(z.__webglDepthbuffer[Fe],Z,!1);else{let Te=Z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ge=z.__webglDepthbuffer[Fe];i.bindRenderbuffer(i.RENDERBUFFER,Ge),i.framebufferRenderbuffer(i.FRAMEBUFFER,Te,i.RENDERBUFFER,Ge)}}else if(Z.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,z.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,z.__webglFramebuffer),z.__webglDepthbuffer===void 0)z.__webglDepthbuffer=i.createRenderbuffer(),oe(z.__webglDepthbuffer,Z,!1);else{let Te=Z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ge=z.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Ge),i.framebufferRenderbuffer(i.FRAMEBUFFER,Te,i.RENDERBUFFER,Ge)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ze(Z,z,ce){let Fe=n.get(Z);z!==void 0&&le(Fe.__webglFramebuffer,Z,Z.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ce!==void 0&&Ie(Z)}function Ue(Z){let z=Z.texture,ce=n.get(Z),Fe=n.get(z);Z.addEventListener("dispose",P),I(Z);let Te=Z.textures,Ge=Z.isWebGLCubeRenderTarget===!0,ke=Te.length>1;if(ke||(Fe.__webglTexture===void 0&&(Fe.__webglTexture=i.createTexture()),Fe.__version=z.version,a.memory.textures++),Ge){ce.__webglFramebuffer=[];for(let xe=0;xe<6;xe++)if(z.mipmaps.length>0){ce.__webglFramebuffer[xe]=[];for(let ge=0;ge<z.mipmaps.length;ge++)ce.__webglFramebuffer[xe][ge]=i.createFramebuffer()}else ce.__webglFramebuffer[xe]=i.createFramebuffer()}else{if(z.mipmaps.length>0){ce.__webglFramebuffer=[];for(let xe=0;xe<z.mipmaps.length;xe++)ce.__webglFramebuffer[xe]=i.createFramebuffer()}else ce.__webglFramebuffer=i.createFramebuffer();if(ke)for(let xe=0,ge=Te.length;xe<ge;xe++){let He=n.get(Te[xe]);He.__webglTexture===void 0&&(He.__webglTexture=i.createTexture(),a.memory.textures++)}if(Z.samples>0&&Se(Z)===!1){ce.__webglMultisampledFramebuffer=i.createFramebuffer(),ce.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglMultisampledFramebuffer);for(let xe=0;xe<Te.length;xe++){let ge=Te[xe];ce.__webglColorRenderbuffer[xe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ce.__webglColorRenderbuffer[xe]);let He=r.convert(ge.format,ge.colorSpace),ot=r.convert(ge.type),te=y(ge.internalFormat,He,ot,ge.normalized,ge.colorSpace,Z.isXRRenderTarget===!0),K=Oe(Z);i.renderbufferStorageMultisample(i.RENDERBUFFER,K,te,Z.width,Z.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,ce.__webglColorRenderbuffer[xe])}i.bindRenderbuffer(i.RENDERBUFFER,null),Z.depthBuffer&&(ce.__webglDepthRenderbuffer=i.createRenderbuffer(),oe(ce.__webglDepthRenderbuffer,Z,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Ge){t.bindTexture(i.TEXTURE_CUBE_MAP,Fe.__webglTexture),Ze(i.TEXTURE_CUBE_MAP,z);for(let xe=0;xe<6;xe++)if(z.mipmaps.length>0)for(let ge=0;ge<z.mipmaps.length;ge++)le(ce.__webglFramebuffer[xe][ge],Z,z,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ge);else le(ce.__webglFramebuffer[xe],Z,z,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0);E(z)?b(i.TEXTURE_CUBE_MAP):z.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,z.mipmaps.length-1),t.unbindTexture()}else if(ke){for(let xe=0,ge=Te.length;xe<ge;xe++){let He=Te[xe],ot=n.get(He),te=i.TEXTURE_2D;(Z.isWebGL3DRenderTarget||Z.isWebGLArrayRenderTarget)&&(te=Z.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(te,ot.__webglTexture),Ze(te,He),le(ce.__webglFramebuffer,Z,He,i.COLOR_ATTACHMENT0+xe,te,0),E(He)&&b(te)}t.unbindTexture()}else{let xe=i.TEXTURE_2D;if((Z.isWebGL3DRenderTarget||Z.isWebGLArrayRenderTarget)&&(xe=Z.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(xe,Fe.__webglTexture),Ze(xe,z),z.mipmaps.length>0)for(let ge=0;ge<z.mipmaps.length;ge++)le(ce.__webglFramebuffer[ge],Z,z,i.COLOR_ATTACHMENT0,xe,ge);else le(ce.__webglFramebuffer,Z,z,i.COLOR_ATTACHMENT0,xe,0);E(z)?b(xe):z.mipmaps.length>0&&i.texParameteri(xe,i.TEXTURE_MAX_LEVEL,z.mipmaps.length-1),t.unbindTexture()}Z.depthBuffer&&Ie(Z)}function Q(Z){let z=Z.textures;for(let ce=0,Fe=z.length;ce<Fe;ce++){let Te=z[ce];if(E(Te)&&Te.mipmapsAutoUpdate===!0){let Ge=C(Z),ke=n.get(Te).__webglTexture;t.bindTexture(Ge,ke),b(Ge),t.unbindTexture()}}}let et=[];function Ve(Z){if(Z.samples>0){if(Se(Z)===!1){let z=Z.textures,ce=Z.width,Fe=Z.height,Te=i.COLOR_BUFFER_BIT,Ge=Z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ke=n.get(Z),xe=z.length>1;if(xe)for(let He=0;He<z.length;He++)t.bindFramebuffer(i.FRAMEBUFFER,ke.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+He,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ke.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+He,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ke.__webglMultisampledFramebuffer),Z.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ke.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ke.__webglFramebuffer);for(let He=0;He<z.length;He++){if(Z.resolveDepthBuffer&&(Z.depthBuffer&&(Te|=i.DEPTH_BUFFER_BIT),Z.stencilBuffer&&Z.resolveStencilBuffer&&(Te|=i.STENCIL_BUFFER_BIT)),xe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ke.__webglColorRenderbuffer[He]);let ot=n.get(z[He]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ot,0)}i.blitFramebuffer(0,0,ce,Fe,0,0,ce,Fe,Te,i.NEAREST),l===!0&&(et.length=0,et.push(i.COLOR_ATTACHMENT0+He),Z.depthBuffer&&Z.storeMultisampledDepthBuffer===!1&&et.push(Ge),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,et))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),xe)for(let He=0;He<z.length;He++){t.bindFramebuffer(i.FRAMEBUFFER,ke.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+He,i.RENDERBUFFER,ke.__webglColorRenderbuffer[He]);let ot=n.get(z[He]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ke.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+He,i.TEXTURE_2D,ot,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ke.__webglMultisampledFramebuffer)}else if(Z.depthBuffer&&Z.storeMultisampledDepthBuffer===!1&&l){let z=Z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[z])}}}function Oe(Z){return Math.min(s.maxSamples,Z.samples)}function Se(Z){let z=n.get(Z);return Z.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&z.__useRenderToTexture!==!1}function mt(Z){let z=a.render.frame;h.get(Z)!==z&&(h.set(Z,z),Z.update())}function $e(Z,z){let ce=Z.colorSpace,Fe=Z.format,Te=Z.type;return Z.isCompressedTexture===!0||Z.isVideoTexture===!0||ce!==Ua&&ce!==ds&&(Rt.getTransfer(ce)===zt?(Fe!==Qn||Te!==ti)&&tt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ft("WebGLTextures: Unsupported texture color space:",ce)),z}function rt(Z){return typeof HTMLImageElement<"u"&&Z instanceof HTMLImageElement?(c.width=Z.naturalWidth||Z.width,c.height=Z.naturalHeight||Z.height):typeof VideoFrame<"u"&&Z instanceof VideoFrame?(c.width=Z.displayWidth,c.height=Z.displayHeight):(c.width=Z.width,c.height=Z.height),c}this.allocateTextureUnit=pe,this.resetTextureUnits=J,this.getTextureUnits=ne,this.setTextureUnits=ae,this.setTexture2D=Me,this.setTexture2DArray=De,this.setTexture3D=Ce,this.setTextureCube=ie,this.rebindTextures=ze,this.setupRenderTarget=Ue,this.updateRenderTargetMipmap=Q,this.updateMultisampleRenderTarget=Ve,this.setupDepthRenderbuffer=Ie,this.setupFrameBufferTexture=le,this.useMultisampledRTT=Se,this.dispose=V}function Yg(i,e){function t(n,s=ds){let r,a=Rt.getTransfer(s);if(n===ti)return i.UNSIGNED_BYTE;if(n===tc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===nc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===lf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===cf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===af)return i.BYTE;if(n===of)return i.SHORT;if(n===ia)return i.UNSIGNED_SHORT;if(n===ec)return i.INT;if(n===_i)return i.UNSIGNED_INT;if(n===Tn)return i.FLOAT;if(n===tn)return i.HALF_FLOAT;if(n===hf)return i.ALPHA;if(n===uf)return i.RGB;if(n===Qn)return i.RGBA;if(n===zi)return i.DEPTH_COMPONENT;if(n===Yi)return i.DEPTH_STENCIL;if(n===ic)return i.RED;if(n===go)return i.RED_INTEGER;if(n===Fs)return i.RG;if(n===sc)return i.RG_INTEGER;if(n===rc)return i.RGBA_INTEGER;if(n===xo||n===_o||n===vo||n===yo)if(a===zt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===xo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===_o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===xo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===_o)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===vo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===yo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ac||n===oc||n===lc||n===cc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ac)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===oc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===lc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===cc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===hc||n===uc||n===fc||n===dc||n===pc||n===Mo||n===mc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===hc||n===uc)return a===zt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===fc)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===dc)return r.COMPRESSED_R11_EAC;if(n===pc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Mo)return r.COMPRESSED_RG11_EAC;if(n===mc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===gc||n===xc||n===_c||n===vc||n===yc||n===Mc||n===Sc||n===bc||n===wc||n===Tc||n===Ac||n===Ec||n===Cc||n===Rc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===gc)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===xc)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===_c)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===vc)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===yc)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Mc)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Sc)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===bc)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===wc)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Tc)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ac)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ec)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Cc)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Rc)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Pc||n===Ic||n===Lc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Pc)return a===zt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ic)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Lc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Dc||n===Nc||n===So||n===Uc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Dc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Nc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===So)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Uc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===fr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var mb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,gb=`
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

}`,Dp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Xa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Dt({vertexShader:mb,fragmentShader:gb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new _t(new Ft(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Np=class extends oi{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,p=null,m=null,v=typeof XRWebGLBinding<"u",d=new Dp,_={},w=t.getContextAttributes(),E=null,b=null,C=[],y=[],x=new Ae,T=null,I=null,M=new rn;M.viewport=new Ut;let U=new rn;U.viewport=new Ut;let P=[M,U],k=new Yl,X=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let Me=C[ee];return Me===void 0&&(Me=new Or,C[ee]=Me),Me.getTargetRaySpace()},this.getControllerGrip=function(ee){let Me=C[ee];return Me===void 0&&(Me=new Or,C[ee]=Me),Me.getGripSpace()},this.getHand=function(ee){let Me=C[ee];return Me===void 0&&(Me=new Or,C[ee]=Me),Me.getHandSpace()};function j(ee){let Me=y.indexOf(ee.inputSource);if(Me===-1)return;let De=C[Me];De!==void 0&&(De.update(ee.inputSource,ee.frame,c||a),De.dispatchEvent({type:ee.type,data:ee.inputSource}))}function q(){s.removeEventListener("select",j),s.removeEventListener("selectstart",j),s.removeEventListener("selectend",j),s.removeEventListener("squeeze",j),s.removeEventListener("squeezestart",j),s.removeEventListener("squeezeend",j),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",D);for(let ee=0;ee<C.length;ee++){let Me=y[ee];Me!==null&&(y[ee]=null,C[ee].disconnect(Me))}X=null,V=null,d.reset();for(let ee in _)delete _[ee];if(e.setRenderTarget(E),p=null,u=null,f=null,s=null,b=null,pe.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(x.width,x.height,!1),I!==null){let ee=I.camera;ee.fov=I.fov,ee.zoom=I.zoom,ee.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){r=ee,n.isPresenting===!0&&tt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){o=ee,n.isPresenting===!0&&tt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ee){c=ee},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(ee){if(s=ee,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",j),s.addEventListener("selectstart",j),s.addEventListener("selectend",j),s.addEventListener("squeeze",j),s.addEventListener("squeezestart",j),s.addEventListener("squeezeend",j),s.addEventListener("end",q),s.addEventListener("inputsourceschange",D),w.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let De=null,Ce=null,ie=null;w.depth&&(ie=w.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,De=w.stencil?Yi:zi,Ce=w.stencil?fr:_i);let Ee={colorFormat:t.RGBA8,depthFormat:ie,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Ee),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),b=new Xt(u.textureWidth,u.textureHeight,{format:Qn,type:ti,depthTexture:new ss(u.textureWidth,u.textureHeight,Ce,void 0,void 0,void 0,void 0,void 0,void 0,De),stencilBuffer:w.stencil,colorSpace:e.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let De={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,De),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new Xt(p.framebufferWidth,p.framebufferHeight,{format:Qn,type:ti,colorSpace:e.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),pe.setContext(s),pe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function D(ee){for(let Me=0;Me<ee.removed.length;Me++){let De=ee.removed[Me],Ce=y.indexOf(De);Ce>=0&&(y[Ce]=null,C[Ce].disconnect(De))}for(let Me=0;Me<ee.added.length;Me++){let De=ee.added[Me],Ce=y.indexOf(De);if(Ce===-1){for(let Ee=0;Ee<C.length;Ee++)if(Ee>=y.length){y.push(De),Ce=Ee;break}else if(y[Ee]===null){y[Ee]=De,Ce=Ee;break}if(Ce===-1)break}let ie=C[Ce];ie&&ie.connect(De)}}function F(ee,Me){Me===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(Me.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(s===null)return;let Me=ee.near,De=ee.far;d.texture!==null&&(d.depthNear>0&&(Me=d.depthNear),d.depthFar>0&&(De=d.depthFar)),k.near=U.near=M.near=Me,k.far=U.far=M.far=De,(X!==k.near||V!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),X=k.near,V=k.far),k.layers.mask=ee.layers.mask|6,M.layers.mask=k.layers.mask&-5,U.layers.mask=k.layers.mask&-3;let Ce=ee.parent,ie=k.cameras;F(k,Ce);for(let Ee=0;Ee<ie.length;Ee++)F(ie[Ee],Ce);k.projectionMatrix.copy(M.projectionMatrix),k.projectionMatrixInverse.copy(M.projectionMatrixInverse),I===null&&ee.isPerspectiveCamera&&(I={camera:ee,fov:ee.fov,zoom:ee.zoom}),J(ee,k,Ce)};function J(ee,Me,De){De===null?ee.matrix.copy(Me.matrixWorld):(ee.matrix.copy(De.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(Me.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(Me.projectionMatrix),ee.projectionMatrixInverse.copy(Me.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=Dr*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(ee){l=ee,u!==null&&(u.fixedFoveation=ee),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=ee)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(k)},this.getCameraTexture=function(ee){return _[ee]};let ne=null;function ae(ee,Me){if(h=Me.getViewerPose(c||a),m=Me,h!==null){let De=h.views;p!==null&&(e.setRenderTargetFramebuffer(b,p.framebuffer),e.setRenderTarget(b));let Ce=!1;De.length!==k.cameras.length&&(k.cameras.length=0,Ce=!0);for(let Be=0;Be<De.length;Be++){let Ze=De[Be],Je=null;if(p!==null)Je=p.getViewport(Ze);else{let Ne=f.getViewSubImage(u,Ze);Je=Ne.viewport,Be===0&&(e.setRenderTargetTextures(b,Ne.colorTexture,Ne.depthStencilTexture),e.setRenderTarget(b))}let ve=P[Be];ve===void 0&&(ve=new rn,ve.layers.enable(Be),ve.viewport=new Ut,P[Be]=ve),ve.matrix.fromArray(Ze.transform.matrix),ve.matrix.decompose(ve.position,ve.quaternion,ve.scale),ve.projectionMatrix.fromArray(Ze.projectionMatrix),ve.projectionMatrixInverse.copy(ve.projectionMatrix).invert(),ve.viewport.set(Je.x,Je.y,Je.width,Je.height),Be===0&&(k.matrix.copy(ve.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),Ce===!0&&k.cameras.push(ve)}let ie=s.enabledFeatures;if(ie&&ie.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){f=n.getBinding();let Be=f.getDepthInformation(De[0]);Be&&Be.isValid&&Be.texture&&d.init(Be,s.renderState)}if(ie&&ie.includes("camera-access")&&v){e.state.unbindTexture(),f=n.getBinding();for(let Be=0;Be<De.length;Be++){let Ze=De[Be].camera;if(Ze){let Je=_[Ze];Je||(Je=new Xa,_[Ze]=Je);let ve=f.getCameraImage(Ze);Je.sourceTexture=ve}}}}for(let De=0;De<C.length;De++){let Ce=y[De],ie=C[De];Ce!==null&&ie!==void 0&&ie.update(Ce,Me,c||a)}ne&&ne(ee,Me),Me.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Me}),m=null}let pe=new Og;pe.setAnimationLoop(ae),this.setAnimationLoop=function(ee){ne=ee},this.dispose=function(){}}},xb=new gt,Zg=new wt;Zg.set(-1,0,0,0,1,0,0,0,1);function _b(i,e){function t(d,_){d.matrixAutoUpdate===!0&&d.updateMatrix(),_.value.copy(d.matrix)}function n(d,_){_.color.getRGB(d.fogColor.value,yp(i)),_.isFog?(d.fogNear.value=_.near,d.fogFar.value=_.far):_.isFogExp2&&(d.fogDensity.value=_.density)}function s(d,_,w,E,b){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?r(d,_):_.isMeshLambertMaterial?(r(d,_),_.envMap&&(d.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(r(d,_),f(d,_)):_.isMeshPhongMaterial?(r(d,_),h(d,_),_.envMap&&(d.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(r(d,_),u(d,_),_.isMeshPhysicalMaterial&&p(d,_,b)):_.isMeshMatcapMaterial?(r(d,_),m(d,_)):_.isMeshDepthMaterial?r(d,_):_.isMeshDistanceMaterial?(r(d,_),v(d,_)):_.isMeshNormalMaterial?r(d,_):_.isLineBasicMaterial?(a(d,_),_.isLineDashedMaterial&&o(d,_)):_.isPointsMaterial?l(d,_,w,E):_.isSpriteMaterial?c(d,_):_.isShadowMaterial?(d.color.value.copy(_.color),d.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function r(d,_){d.opacity.value=_.opacity,_.color&&d.diffuse.value.copy(_.color),_.emissive&&d.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(d.map.value=_.map,t(_.map,d.mapTransform)),_.alphaMap&&(d.alphaMap.value=_.alphaMap,t(_.alphaMap,d.alphaMapTransform)),_.bumpMap&&(d.bumpMap.value=_.bumpMap,t(_.bumpMap,d.bumpMapTransform),d.bumpScale.value=_.bumpScale,_.side===fn&&(d.bumpScale.value*=-1)),_.normalMap&&(d.normalMap.value=_.normalMap,t(_.normalMap,d.normalMapTransform),d.normalScale.value.copy(_.normalScale),_.side===fn&&d.normalScale.value.negate()),_.displacementMap&&(d.displacementMap.value=_.displacementMap,t(_.displacementMap,d.displacementMapTransform),d.displacementScale.value=_.displacementScale,d.displacementBias.value=_.displacementBias),_.emissiveMap&&(d.emissiveMap.value=_.emissiveMap,t(_.emissiveMap,d.emissiveMapTransform)),_.specularMap&&(d.specularMap.value=_.specularMap,t(_.specularMap,d.specularMapTransform)),_.alphaTest>0&&(d.alphaTest.value=_.alphaTest);let w=e.get(_),E=w.envMap,b=w.envMapRotation;E&&(d.envMap.value=E,d.envMapRotation.value.setFromMatrix4(xb.makeRotationFromEuler(b)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(Zg),d.reflectivity.value=_.reflectivity,d.ior.value=_.ior,d.refractionRatio.value=_.refractionRatio),_.lightMap&&(d.lightMap.value=_.lightMap,d.lightMapIntensity.value=_.lightMapIntensity,t(_.lightMap,d.lightMapTransform)),_.aoMap&&(d.aoMap.value=_.aoMap,d.aoMapIntensity.value=_.aoMapIntensity,t(_.aoMap,d.aoMapTransform))}function a(d,_){d.diffuse.value.copy(_.color),d.opacity.value=_.opacity,_.map&&(d.map.value=_.map,t(_.map,d.mapTransform))}function o(d,_){d.dashSize.value=_.dashSize,d.totalSize.value=_.dashSize+_.gapSize,d.scale.value=_.scale}function l(d,_,w,E){d.diffuse.value.copy(_.color),d.opacity.value=_.opacity,d.size.value=_.size*w,d.scale.value=E*.5,_.map&&(d.map.value=_.map,t(_.map,d.uvTransform)),_.alphaMap&&(d.alphaMap.value=_.alphaMap,t(_.alphaMap,d.alphaMapTransform)),_.alphaTest>0&&(d.alphaTest.value=_.alphaTest)}function c(d,_){d.diffuse.value.copy(_.color),d.opacity.value=_.opacity,d.rotation.value=_.rotation,_.map&&(d.map.value=_.map,t(_.map,d.mapTransform)),_.alphaMap&&(d.alphaMap.value=_.alphaMap,t(_.alphaMap,d.alphaMapTransform)),_.alphaTest>0&&(d.alphaTest.value=_.alphaTest)}function h(d,_){d.specular.value.copy(_.specular),d.shininess.value=Math.max(_.shininess,1e-4)}function f(d,_){_.gradientMap&&(d.gradientMap.value=_.gradientMap)}function u(d,_){d.metalness.value=_.metalness,_.metalnessMap&&(d.metalnessMap.value=_.metalnessMap,t(_.metalnessMap,d.metalnessMapTransform)),d.roughness.value=_.roughness,_.roughnessMap&&(d.roughnessMap.value=_.roughnessMap,t(_.roughnessMap,d.roughnessMapTransform)),_.envMap&&(d.envMapIntensity.value=_.envMapIntensity)}function p(d,_,w){d.ior.value=_.ior,_.diffuseRoughness>0&&(d.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=_.diffuseRoughnessMap,t(_.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),_.sheen>0&&(d.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),d.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(d.sheenColorMap.value=_.sheenColorMap,t(_.sheenColorMap,d.sheenColorMapTransform)),_.sheenRoughnessMap&&(d.sheenRoughnessMap.value=_.sheenRoughnessMap,t(_.sheenRoughnessMap,d.sheenRoughnessMapTransform))),_.clearcoat>0&&(d.clearcoat.value=_.clearcoat,d.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(d.clearcoatMap.value=_.clearcoatMap,t(_.clearcoatMap,d.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,t(_.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(d.clearcoatNormalMap.value=_.clearcoatNormalMap,t(_.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===fn&&d.clearcoatNormalScale.value.negate())),_.dispersion>0&&(d.dispersion.value=_.dispersion),_.retroreflectivity>0&&(d.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(d.iridescence.value=_.iridescence,d.iridescenceIOR.value=_.iridescenceIOR,d.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(d.iridescenceMap.value=_.iridescenceMap,t(_.iridescenceMap,d.iridescenceMapTransform)),_.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=_.iridescenceThicknessMap,t(_.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),_.transmission>0&&(d.transmission.value=_.transmission,d.transmissionSamplerMap.value=w.texture,d.transmissionSamplerSize.value.set(w.width,w.height),_.transmissionMap&&(d.transmissionMap.value=_.transmissionMap,t(_.transmissionMap,d.transmissionMapTransform)),d.thickness.value=_.thickness,_.thicknessMap&&(d.thicknessMap.value=_.thicknessMap,t(_.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=_.attenuationDistance,d.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(d.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(d.anisotropyMap.value=_.anisotropyMap,t(_.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=_.specularIntensity,d.specularColor.value.copy(_.specularColor),_.specularColorMap&&(d.specularColorMap.value=_.specularColorMap,t(_.specularColorMap,d.specularColorMapTransform)),_.specularIntensityMap&&(d.specularIntensityMap.value=_.specularIntensityMap,t(_.specularIntensityMap,d.specularIntensityMapTransform))}function m(d,_){_.matcap&&(d.matcap.value=_.matcap)}function v(d,_){let w=e.get(_).light;d.referencePosition.value.setFromMatrixPosition(w.matrixWorld),d.nearDistance.value=w.shadow.camera.near,d.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function vb(i,e,t,n){let s={},r={};function a(w,E){let b=E.program;n.uniformBlockBinding(w,b,s[w.id])}function o(w,E){let b=s[w.id];b===void 0&&(m(w),b=l(w),s[w.id]=b,w.addEventListener("dispose",d));let C=E.program;n.updateUBOMapping(w,C);let y=e.render.frame;r[w.id]!==y&&(c(w),r[w.id]=y)}function l(w){let E=i.createBuffer(),b=w.__size,C=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,b,C),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function c(w){let E=s[w.id],b=w.uniforms,C=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let y=0,x=b.length;y<x;y++){let T=b[y];if(Array.isArray(T))for(let I=0,M=T.length;I<M;I++)h(T[I],y,I,C);else h(T,y,0,C)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(w,E,b,C){if(u(w,E,b,C)===!0){let y=w.__offset,x=w.value;if(Array.isArray(x)){let T=0;for(let I=0;I<x.length;I++){let M=x[I],U=v(M,!0);f(M,w.__data,T),T+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,w.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,y,w.__data)}}function f(w,E,b){typeof w=="number"||typeof w=="boolean"?E[b]=w:w.isMatrix3?(E[b]=w.elements[0],E[b+1]=w.elements[1],E[b+2]=w.elements[2],E[b+3]=0,E[b+4]=w.elements[3],E[b+5]=w.elements[4],E[b+6]=w.elements[5],E[b+7]=0,E[b+8]=w.elements[6],E[b+9]=w.elements[7],E[b+10]=w.elements[8],E[b+11]=0):ArrayBuffer.isView(w)?E.set(w.subarray(0,E.length-b),b):w.toArray(E,b)}function u(w,E,b,C){let y=w.value,x=E+"_"+b;if(Array.isArray(y)){C[x]===void 0&&(C[x]=[]);let T=C[x],I=!1;for(let M=0;M<y.length;M++)p(y[M],T,M)===!0&&(I=!0);return I}return p(y,C,x)}function p(w,E,b){if(E[b]===void 0)return typeof w=="number"||typeof w=="boolean"?E[b]=w:ArrayBuffer.isView(w)?E[b]=w.slice():E[b]=w.clone(),!0;{let C=E[b];if(typeof w=="number"||typeof w=="boolean"){if(C!==w)return E[b]=w,!0}else{if(ArrayBuffer.isView(w))return!0;if(C.equals(w)===!1)return C.copy(w),!0}}return!1}function m(w){let E=w.uniforms,b=0,C=16;for(let x=0,T=E.length;x<T;x++){let I=Array.isArray(E[x])?E[x]:[E[x]];for(let M=0,U=I.length;M<U;M++){let P=I[M],k=Array.isArray(P.value)?P.value:[P.value],X=Array.isArray(E[x])||Array.isArray(P.value),V=b;for(let q=0,D=k.length;q<D;q++){let F=k[q],J=v(F,X),ne=b%C,ae=ne%J.boundary,pe=ne+ae;b+=ae,pe!==0&&C-pe<J.storage&&(b+=C-pe),q===0&&(V=b),b+=J.storage}let j=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new j((b-V)/Float32Array.BYTES_PER_ELEMENT),P.__offset=V}}let y=b%C;return y>0&&(b+=C-y),w.__size=b,w.__cache={},this}function v(w,E){let b={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(b.boundary=4,b.storage=4):w.isVector2?(b.boundary=8,b.storage=8):w.isVector3||w.isColor?(b.boundary=16,b.storage=12):w.isVector4?(b.boundary=16,b.storage=16):w.isMatrix3?(b.boundary=16,b.storage=48):w.isMatrix4?(b.boundary=16,b.storage=64):w.isTexture?tt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(w)?(b.boundary=16,b.storage=w.byteLength):tt("WebGLRenderer: Unsupported uniform value type.",w),E===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function d(w){let E=w.target;E.removeEventListener("dispose",d),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function _(){for(let w in s)i.deleteBuffer(s[w]);s={},r={}}return{bind:a,update:o,dispose:_}}var yb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ms=null;function Mb(){return ms===null&&(ms=new Kn(yb,16,16,Fs,tn),ms.name="DFG_LUT",ms.minFilter=$t,ms.magFilter=$t,ms.wrapS=$n,ms.wrapT=$n,ms.generateMipmaps=!1,ms.needsUpdate=!0),ms}var ra=class{constructor(e={}){let{canvas:t=pp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:p=ti}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let v=p,d=new Set([rc,sc,go]),_=new Set([ti,_i,ia,fr,tc,nc]),w=new Uint32Array(4),E=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},C=null,y=null,x=[],T=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=qi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,U=!1,P=null,k=null,X=null,V=null;this._outputColorSpace=bn;let j=0,q=0,D=null,F=-1,J=null,ne=new Ut,ae=new Ut,pe=null,ee=new Re(0),Me=0,De=t.width,Ce=t.height,ie=1,Ee=null,qe=null,Be=new Ut(0,0,De,Ce),Ze=new Ut(0,0,De,Ce),Je=!1,ve=new ns,Ne=new Va,fe=!1,se=!1,le=new gt,oe=new Y,me=new Ut,Ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ze=!1;function Ue(){return D===null?ie:1}let Q=n;function et(G,re){return t.getContext(G,re)}let Ve,Oe,Se,mt,$e,rt,Z,z,ce,Fe,Te,Ge,ke,xe,ge,He,ot,te,K,ue,ye,Pe,We;try{let G={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",vt,!1),t.addEventListener("webglcontextrestored",lt,!1),t.addEventListener("webglcontextcreationerror",Ye,!1),Q===null){let re="webgl2";if(Q=et(re,G),Q===null)throw et(re)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ut()}catch(G){throw t.removeEventListener("webglcontextlost",vt,!1),t.removeEventListener("webglcontextrestored",lt,!1),t.removeEventListener("webglcontextcreationerror",Ye,!1),ft("WebGLRenderer: "+G.message),G}function ut(){Ve=new DM(Q),Ve.init(),ye=new Yg(Q,Ve),Oe=new SM(Q,Ve,e,ye),Se=new db(Q,Ve),Oe.reversedDepthBuffer&&u&&Se.buffers.depth.setReversed(!0),k=Q.createFramebuffer(),X=Q.createFramebuffer(),V=Q.createFramebuffer(),mt=new FM(Q),$e=new jS,rt=new pb(Q,Ve,Se,$e,Oe,ye,mt),Z=new LM(M),z=new N1(Q),Pe=new yM(Q,z),ce=new NM(Q,z,mt,Pe),Fe=new BM(Q,ce,z,Pe,mt),te=new OM(Q,Oe,rt),ge=new bM($e),Te=new QS(M,Z,Ve,Oe,Pe,ge),Ge=new _b(M,$e),ke=new tb,xe=new ob(Ve),ot=new vM(M,Z,Se,Fe,m,l),He=new fb(M,Fe,Oe),We=new vb(Q,mt,Oe,Se),K=new MM(Q,Ve,mt),ue=new UM(Q,Ve,mt),mt.programs=Te.programs,M.capabilities=Oe,M.extensions=Ve,M.properties=$e,M.renderLists=ke,M.shadowMap=He,M.state=Se,M.info=mt}v!==ti&&(I=new kM(v,t.width,t.height,o,s,r));let Le=new Np(M,Q);this.xr=Le,this.getContext=function(){return Q},this.getContextAttributes=function(){return Q.getContextAttributes()},this.forceContextLoss=function(){let G=Ve.get("WEBGL_lose_context");G&&G.loseContext()},this.forceContextRestore=function(){let G=Ve.get("WEBGL_lose_context");G&&G.restoreContext()},this.getPixelRatio=function(){return ie},this.setPixelRatio=function(G){G===void 0||G===ie||(ie=G,this.setSize(De,Ce,!1))},this.getSize=function(G){return G.set(De,Ce)},this.setSize=function(G,re,_e=!0){if(Le.isPresenting){tt("WebGLRenderer: Can't change size while VR device is presenting.");return}De=G,Ce=re,t.width=Math.floor(G*ie),t.height=Math.floor(re*ie),_e===!0&&(t.style.width=G+"px",t.style.height=re+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,G,re)},this.getDrawingBufferSize=function(G){return G.set(De*ie,Ce*ie).floor()},this.setDrawingBufferSize=function(G,re,_e){De=G,Ce=re,ie=_e,t.width=Math.floor(G*_e),t.height=Math.floor(re*_e),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,G,re)},this.setEffects=function(G){if(v===ti){ft("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(G){for(let re=0;re<G.length;re++)if(G[re].isOutputPass===!0){tt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(G||[])},this.getCurrentViewport=function(G){return G.copy(ne)},this.getViewport=function(G){return G.copy(Be)},this.setViewport=function(G,re,_e,he){G.isVector4?Be.set(G.x,G.y,G.z,G.w):Be.set(G,re,_e,he),Se.viewport(ne.copy(Be).multiplyScalar(Ue()).round())},this.getScissor=function(G){return G.copy(Ze)},this.setScissor=function(G,re,_e,he){G.isVector4?Ze.set(G.x,G.y,G.z,G.w):Ze.set(G,re,_e,he),Se.scissor(ae.copy(Ze).multiplyScalar(Ue()).round())},this.getScissorTest=function(){return Je},this.setScissorTest=function(G){Se.setScissorTest(Je=G)},this.setOpaqueSort=function(G){Ee=G},this.setTransparentSort=function(G){qe=G},this.getClearColor=function(G){return G.copy(ot.getClearColor())},this.setClearColor=function(){ot.setClearColor(...arguments)},this.getClearAlpha=function(){return ot.getClearAlpha()},this.setClearAlpha=function(){ot.setClearAlpha(...arguments)},this.clear=function(G=!0,re=!0,_e=!0){let he=0;if(G){let de=!1;if(D!==null){let Qe=D.texture.format;de=d.has(Qe)}if(de){let Qe=D.texture.type,ct=_.has(Qe),je=ot.getClearColor(),st=ot.getClearAlpha(),xt=je.r,bt=je.g,Nt=je.b;ct?(w[0]=xt,w[1]=bt,w[2]=Nt,w[3]=st,Q.clearBufferuiv(Q.COLOR,0,w)):(E[0]=xt,E[1]=bt,E[2]=Nt,E[3]=st,Q.clearBufferiv(Q.COLOR,0,E))}else he|=Q.COLOR_BUFFER_BIT}re&&(he|=Q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),_e&&(he|=Q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),he!==0&&Q.clear(he)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(G){G.setRenderer(this),P=G},this.dispose=function(){t.removeEventListener("webglcontextlost",vt,!1),t.removeEventListener("webglcontextrestored",lt,!1),t.removeEventListener("webglcontextcreationerror",Ye,!1),I!==null&&I.dispose(),ot.dispose(),ke.dispose(),xe.dispose(),rt.dispose(),$e.dispose(),Z.dispose(),Fe.dispose(),ce.dispose(),Pe.dispose(),We.dispose(),Te.dispose(),Le.dispose(),Le.removeEventListener("sessionstart",Kc),Le.removeEventListener("sessionend",la),fi.stop()};function vt(G){G.preventDefault(),Ba("WebGLRenderer: Context Lost."),U=!0}function lt(){Ba("WebGLRenderer: Context Restored."),U=!1;let G=mt.autoReset,re=He.enabled,_e=He.autoUpdate,he=He.needsUpdate,de=He.type;ut(),mt.autoReset=G,He.enabled=re,He.autoUpdate=_e,He.needsUpdate=he,He.type=de}function Ye(G){ft("WebGLRenderer: A WebGL context could not be created. Reason: ",G.statusMessage)}function pt(G){let re=G.target;re.removeEventListener("dispose",pt),sn(re)}function sn(G){ii(G),$e.remove(G)}function ii(G){let re=$e.get(G).programs;re!==void 0&&(re.forEach(function(_e){Te.releaseProgram(_e)}),(G.isShaderMaterial||G.isNodeMaterial)&&Te.releaseShaderCache(G))}this.renderBufferDirect=function(G,re,_e,he,de,Qe){re===null&&(re=Ie);let ct=de.isMesh&&de.matrixWorld.determinantAffine()<0,je=Lx(G,re,_e,he,de);Se.setMaterial(he,ct);let st=_e.index,xt=1;if(he.wireframe===!0){if(st=ce.getWireframeAttribute(_e),st===void 0)return;xt=2}let bt=_e.drawRange,Nt=_e.attributes.position,dt=bt.start*xt,It=(bt.start+bt.count)*xt;Qe!==null&&(dt=Math.max(dt,Qe.start*xt),It=Math.min(It,(Qe.start+Qe.count)*xt)),st!==null?(dt=Math.max(dt,0),It=Math.min(It,st.count)):Nt!=null&&(dt=Math.max(dt,0),It=Math.min(It,Nt.count));let ln=It-dt;if(ln<0||ln===1/0)return;Pe.setup(de,he,je,_e,st);let Zt,qt=K;if(st!==null&&(Zt=z.get(st),qt=ue,qt.setIndex(Zt)),de.isMesh)he.wireframe===!0?(Se.setLineWidth(he.wireframeLinewidth*Ue()),qt.setMode(Q.LINES)):qt.setMode(Q.TRIANGLES);else if(de.isLine){let kn=he.linewidth;kn===void 0&&(kn=1),Se.setLineWidth(kn*Ue()),de.isLineSegments?qt.setMode(Q.LINES):de.isLineLoop?qt.setMode(Q.LINE_LOOP):qt.setMode(Q.LINE_STRIP)}else de.isPoints?qt.setMode(Q.POINTS):de.isSprite&&qt.setMode(Q.TRIANGLES);if(de.isBatchedMesh)if(Ve.get("WEBGL_multi_draw"))qt.renderMultiDraw(de._multiDrawStarts,de._multiDrawCounts,de._multiDrawCount);else{let kn=de._multiDrawStarts,ht=de._multiDrawCounts,Zn=de._multiDrawCount,Gt=st?z.get(st).bytesPerElement:1,_r=$e.get(he).currentProgram.getUniforms();for(let Gn=0;Gn<Zn;Gn++)_r.setValue(Q,"_gl_DrawID",Gn),qt.render(kn[Gn]/Gt,ht[Gn])}else if(de.isInstancedMesh)qt.renderInstances(dt,ln,de.count);else if(_e.isInstancedBufferGeometry){let kn=_e._maxInstanceCount!==void 0?_e._maxInstanceCount:1/0,ht=Math.min(_e.instanceCount,kn);qt.renderInstances(dt,ln,ht)}else qt.render(dt,ln)};function xr(G,re,_e,he){P!==null&&G.isNodeMaterial&&P.setObject(he,G),fe===!0&&ge.setState(G,_e,!1),G.transparent===!0&&G.side===In&&G.forceSinglePass===!1?(G.side=fn,G.needsUpdate=!0,on(G,re,he),G.side=Us,G.needsUpdate=!0,on(G,re,he),G.side=In):on(G,re,he)}this.compile=function(G,re,_e=null){_e===null&&(_e=G),P!==null&&P.renderStart(G,re,_e),y=xe.get(_e),y.init(re),T.push(y),_e.traverseVisible(function(de){de.isLight&&de.layers.test(re.layers)&&(y.pushLight(de),de.castShadow&&y.pushShadow(de))}),G!==_e&&G.traverseVisible(function(de){de.isLight&&de.layers.test(re.layers)&&(y.pushLight(de),de.castShadow&&y.pushShadow(de))}),y.setupLights(),P!==null&&P.updateLights(y.state.lightsArray),se=this.localClippingEnabled,fe=ge.init(this.clippingPlanes,se),fe===!0&&ge.setGlobalState(this.clippingPlanes,re),P!==null&&He.render(y.state.shadowsArray,_e,re);let he=new Set;return G.traverse(function(de){if(!(de.isMesh||de.isPoints||de.isLine||de.isSprite))return;let Qe=de.material;if(Qe)if(Array.isArray(Qe))for(let ct=0;ct<Qe.length;ct++){let je=Qe[ct];xr(je,_e,re,de),he.add(je)}else xr(Qe,_e,re,de),he.add(Qe)}),y=T.pop(),P!==null&&P.renderEnd(),he},this.compileAsync=function(G,re,_e=null){let he=this.compile(G,re,_e);return new Promise(de=>{function Qe(){if(he.forEach(function(ct){let st=$e.get(ct).currentProgram;(st===void 0||st.isReady())&&he.delete(ct)}),he.size===0){de(G);return}setTimeout(Qe,10)}Ve.get("KHR_parallel_shader_compile")!==null?Qe():setTimeout(Qe,10)})};let Hs=null;function $c(G){Hs&&Hs(G)}function Kc(){fi.stop()}function la(){fi.start()}let fi=new Og;fi.setAnimationLoop($c),typeof self<"u"&&fi.setContext(self),this.setAnimationLoop=function(G){Hs=G,Le.setAnimationLoop(G),G===null?fi.stop():fi.start()},Le.addEventListener("sessionstart",Kc),Le.addEventListener("sessionend",la),this.render=function(G,re){if(re!==void 0&&re.isCamera!==!0){ft("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;P!==null&&P.renderStart(G,re);let _e=Le.enabled===!0&&Le.isPresenting===!0,he=I!==null&&(D===null||_e)&&I.begin(M,D);if(G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),re.parent===null&&re.matrixWorldAutoUpdate===!0&&re.updateMatrixWorld(),Le.enabled===!0&&Le.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(Le.cameraAutoUpdate===!0&&Le.updateCamera(re),re=Le.getCamera()),G.isScene===!0&&G.onBeforeRender(M,G,re,D),y=xe.get(G,T.length),y.init(re),y.state.textureUnits=rt.getTextureUnits(),T.push(y),le.multiplyMatrices(re.projectionMatrix,re.matrixWorldInverse),re.isArrayCamera?Ne.setFromArrayCamera(re):ve.setFromProjectionMatrix(le,ai,re.reversedDepth),se=this.localClippingEnabled,fe=ge.init(this.clippingPlanes,se),C=ke.get(G,x.length),C.init(),x.push(C),this.info.render.frame++,Le.enabled===!0&&Le.isPresenting===!0){let ct=M.xr.getDepthSensingMesh();ct!==null&&Lo(ct,re,-1/0,M.sortObjects)}Lo(G,re,0,M.sortObjects),C.finish(),P!==null&&P.updateLights(y.state.lightsArray),M.sortObjects===!0&&C.sort(Ee,qe),ze=Le.enabled===!1||Le.isPresenting===!1||Le.hasDepthSensing()===!1,ze&&ot.addToRenderList(C,G),this.info.autoReset===!0&&this.info.reset(),fe===!0&&ge.beginShadows();let de=y.state.shadowsArray;if(He.render(de,G,re),fe===!0&&ge.endShadows(),(he&&I.hasRenderPass())===!1){let ct=C.opaque,je=C.transmissive;if(y.setupLights(),re.isArrayCamera){let st=re.cameras;if(je.length>0)for(let xt=0,bt=st.length;xt<bt;xt++){let Nt=st[xt];Mt(ct,je,G,Nt)}ze&&ot.render(G);for(let xt=0,bt=st.length;xt<bt;xt++){let Nt=st[xt];we(C,G,Nt,Nt.viewport)}}else je.length>0&&Mt(ct,je,G,re),ze&&ot.render(G),we(C,G,re)}D!==null&&q===0&&(rt.updateMultisampleRenderTarget(D),rt.updateRenderTargetMipmap(D)),he&&I.end(M),G.isScene===!0&&G.onAfterRender(M,G,re),Pe.resetDefaultState(),F=-1,J=null,T.pop(),T.length>0?(y=T[T.length-1],rt.setTextureUnits(y.state.textureUnits),fe===!0&&ge.setGlobalState(M.clippingPlanes,y.state.camera)):y=null,x.pop(),x.length>0?C=x[x.length-1]:C=null,P!==null&&P.renderEnd()};function Lo(G,re,_e,he){if(G.visible===!1)return;if(G.layers.test(re.layers)){if(G.isGroup)_e=G.renderOrder;else if(G.isLOD)G.autoUpdate===!0&&G.update(re);else if(G.isLight)y.pushLight(G),G.castShadow&&y.pushShadow(G);else if(G.isSprite){let ct=re.isArrayCamera?Ne:ve;if(!G.frustumCulled||G.intersectsFrustum(ct)){he&&me.setFromMatrixPosition(G.matrixWorld).applyMatrix4(le);let je=Fe.update(G),st=G.material;st.visible&&C.push(G,je,st,_e,me.z,null,re)}}else if(G.isMesh||G.isLine||G.isPoints){let ct=re.isArrayCamera?Ne:ve;if(!G.frustumCulled||G.intersectsFrustum(ct)){let je=Fe.update(G),st=G.material;if(he&&(G.boundingSphere!==void 0?(G.boundingSphere===null&&G.computeBoundingSphere(),me.copy(G.boundingSphere.center)):(je.boundingSphere===null&&je.computeBoundingSphere(),me.copy(je.boundingSphere.center)),me.applyMatrix4(G.matrixWorld).applyMatrix4(le)),Array.isArray(st)){let xt=je.groups;for(let bt=0,Nt=xt.length;bt<Nt;bt++){let dt=xt[bt],It=st[dt.materialIndex];It&&It.visible&&C.push(G,je,It,_e,me.z,dt,re)}}else st.visible&&C.push(G,je,st,_e,me.z,null,re)}}}let Qe=G.children;for(let ct=0,je=Qe.length;ct<je;ct++)Lo(Qe[ct],re,_e,he)}function we(G,re,_e,he){let{opaque:de,transmissive:Qe,transparent:ct}=G;y.setupLightsView(_e),fe===!0&&ge.setGlobalState(M.clippingPlanes,_e),he&&Se.viewport(ne.copy(he)),de.length>0&&Ct(de,re,_e),Qe.length>0&&Ct(Qe,re,_e),ct.length>0&&Ct(ct,re,_e),Se.buffers.depth.setTest(!0),Se.buffers.depth.setMask(!0),Se.buffers.color.setMask(!0),Se.setPolygonOffset(!1)}function Mt(G,re,_e,he){if((_e.isScene===!0?_e.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[he.id]===void 0){let dt=Ve.has("EXT_color_buffer_half_float")||Ve.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[he.id]=new Xt(1,1,{generateMipmaps:!0,type:dt?tn:ti,minFilter:us,samples:Math.max(4,Oe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Rt.workingColorSpace})}let Qe=y.state.transmissionRenderTarget[he.id],ct=he.viewport||ne;Qe.setSize(ct.z*M.transmissionResolutionScale,ct.w*M.transmissionResolutionScale);let je=M.getRenderTarget(),st=M.getActiveCubeFace(),xt=M.getActiveMipmapLevel();M.setRenderTarget(Qe),M.getClearColor(ee),Me=M.getClearAlpha(),Me<1&&M.setClearColor(16777215,.5),M.clear(),ze&&ot.render(_e);let bt=M.toneMapping;M.toneMapping=qi;let Nt=he.viewport;if(he.viewport!==void 0&&(he.viewport=void 0),y.setupLightsView(he),fe===!0&&ge.setGlobalState(M.clippingPlanes,he),Ct(G,_e,he),rt.updateMultisampleRenderTarget(Qe),rt.updateRenderTargetMipmap(Qe),Ve.has("WEBGL_multisampled_render_to_texture")===!1){let dt=!1;for(let It=0,ln=re.length;It<ln;It++){let Zt=re[It],{object:qt,geometry:kn,material:ht,group:Zn}=Zt;if(ht.side===In&&qt.layers.test(he.layers)){let Gt=ht.side;ht.side=fn,ht.needsUpdate=!0,si(qt,_e,he,kn,ht,Zn),ht.side=Gt,ht.needsUpdate=!0,dt=!0}}dt===!0&&(rt.updateMultisampleRenderTarget(Qe),rt.updateRenderTargetMipmap(Qe))}M.setRenderTarget(je,st,xt),M.setClearColor(ee,Me),Nt!==void 0&&(he.viewport=Nt),M.toneMapping=bt}function Ct(G,re,_e){let he=re.isScene===!0?re.overrideMaterial:null;for(let de=0,Qe=G.length;de<Qe;de++){let ct=G[de],{object:je,geometry:st,group:xt}=ct,bt=ct.material;bt.allowOverride===!0&&he!==null&&(bt=he),je.layers.test(_e.layers)&&si(je,re,_e,st,bt,xt)}}function si(G,re,_e,he,de,Qe){P!==null&&de.isNodeMaterial&&P.setObject(G,de),G.onBeforeRender(M,re,_e,he,de,Qe),G.modelViewMatrix.multiplyMatrices(_e.matrixWorldInverse,G.matrixWorld),G.normalMatrix.getNormalMatrix(G.modelViewMatrix),de.onBeforeRender(M,re,_e,he,G,Qe),de.transparent===!0&&de.side===In&&de.forceSinglePass===!1?(de.side=fn,de.needsUpdate=!0,M.renderBufferDirect(_e,re,he,de,G,Qe),de.side=Us,de.needsUpdate=!0,M.renderBufferDirect(_e,re,he,de,G,Qe),de.side=In):M.renderBufferDirect(_e,re,he,de,G,Qe),G.onAfterRender(M,re,_e,he,de,Qe)}function Cn(G){let re=0;for(let _e of G)_e.texture!==null&&re++;return re}function on(G,re,_e){re.isScene!==!0&&(re=Ie);let he=$e.get(G),de=y.state.lights,Qe=y.state.shadowsArray,ct=de.state.version,je=Te.getParameters(G,de.state,Qe,re,_e,y.state.lightProbeGridArray),st=Te.getProgramCacheKey(je),xt=he.programs;he.environment=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?re.environment:null,he.fog=re.fog;let bt=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap;he.envMap=Z.get(G.envMap||he.environment,bt),he.envMapRotation=he.environment!==null&&G.envMap===null?re.environmentRotation:G.envMapRotation,xt===void 0&&(G.addEventListener("dispose",pt),xt=new Map,he.programs=xt,he.programVariants=new Map);let Nt=xt.get(st);if(Nt!==void 0){if(he.currentProgram===Nt&&he.lightsStateVersion===ct)return kp(G,je),Nt}else je.uniforms=Te.getUniforms(G),P!==null&&G.isNodeMaterial&&P.build(G,_e,je),G.onBeforeCompile(je,M),Nt=Te.acquireProgram(je,st),xt.set(st,Nt),he.uniforms=je.uniforms;let dt=he.uniforms;return(!G.isShaderMaterial&&!G.isRawShaderMaterial||G.clipping===!0)&&(dt.clippingPlanes=ge.uniform),kp(G,je),he.needsLights=Nx(G),he.lightsStateVersion=ct,he.needsLights&&(dt.ambientLightColor.value=de.state.ambient,dt.sunLights.value=de.state.sun,dt.sunLightShadows.value=de.state.sunShadow,dt.directionalLights.value=de.state.directional,dt.directionalLightShadows.value=de.state.directionalShadow,dt.spotLights.value=de.state.spot,dt.spotLightShadows.value=de.state.spotShadow,dt.rectAreaLights.value=de.state.rectArea,dt.ltc_1.value=de.state.rectAreaLTC1,dt.ltc_2.value=de.state.rectAreaLTC2,dt.pointLights.value=de.state.point,dt.pointLightShadows.value=de.state.pointShadow,dt.hemisphereLights.value=de.state.hemi,dt.sunShadowMatrix.value=de.state.sunShadowMatrix,dt.sunShadowCascade.value=de.state.sunShadowCascade,dt.directionalShadowMatrix.value=de.state.directionalShadowMatrix,dt.spotLightMatrix.value=de.state.spotLightMatrix,dt.spotLightMap.value=de.state.spotLightMap,dt.pointShadowMatrix.value=de.state.pointShadowMatrix),he.numLightProbeGrids=Cn(y.state.lightProbeGridArray),he.currentProgram=Nt,he.uniformsList=null,Nt}function mn(G,re,_e,he,de){let Qe=$e.get(G),ct=Qe.currentProgram.id+","+he+","+de,je=Qe.programVariants.get(ct);return je===void 0?(je=on(G,re,_e),Qe.programVariants.set(ct,je)):(Qe.currentProgram=je,Qe.uniformsList=null,Qe.outputColorSpace=he,Qe.toneMapping=de),je}function Yn(G){if(G.uniformsList===null){let re=G.currentProgram.getUniforms();G.uniformsList=bo.seqWithValue(re.seq,G.uniforms)}return G.uniformsList}function kp(G,re){let _e=$e.get(G);_e.outputColorSpace=re.outputColorSpace,_e.batching=re.batching,_e.batchingColor=re.batchingColor,_e.instancing=re.instancing,_e.instancingColor=re.instancingColor,_e.instancingMorph=re.instancingMorph,_e.skinning=re.skinning,_e.morphTargets=re.morphTargets,_e.morphNormals=re.morphNormals,_e.morphColors=re.morphColors,_e.morphTargetsCount=re.morphTargetsCount,_e.numClippingPlanes=re.numClippingPlanes,_e.numIntersection=re.numClipIntersection,_e.vertexAlphas=re.vertexAlphas,_e.vertexTangents=re.vertexTangents,_e.toneMapping=re.toneMapping}function Lx(G,re,_e,he,de){re.isScene!==!0&&(re=Ie),rt.resetTextureUnits();let Qe=re.fog,ct=he.isMeshStandardMaterial||he.isMeshLambertMaterial||he.isMeshPhongMaterial?re.environment:null,je=D===null?M.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:Rt.workingColorSpace,st=he.isMeshStandardMaterial||he.isMeshLambertMaterial&&!he.envMap||he.isMeshPhongMaterial&&!he.envMap,xt=Z.get(he.envMap||ct,st),bt=he.vertexColors===!0&&!!_e.attributes.color&&_e.attributes.color.itemSize===4,Nt=!!_e.attributes.tangent&&(!!he.normalMap||he.anisotropy>0),dt=!!_e.morphAttributes.position,It=!!_e.morphAttributes.normal,ln=!!_e.morphAttributes.color,Zt=qi;he.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(Zt=M.toneMapping);let qt=_e.morphAttributes.position||_e.morphAttributes.normal||_e.morphAttributes.color,kn=qt!==void 0?qt.length:0,ht=$e.get(he),Zn=y.state.lights;if(fe===!0&&(se===!0||G!==J)){let jt=G===J&&he.id===F;ge.setState(he,G,jt)}let Gt=!1,_r=!1;he.version===ht.__version?ht.needsLights&&ht.lightsStateVersion!==Zn.state.version||de.isBatchedMesh&&ht.batching===!1||!de.isBatchedMesh&&ht.batching===!0||de.isBatchedMesh&&ht.batchingColor===!0&&de._colorsTexture===null||de.isBatchedMesh&&ht.batchingColor===!1&&de._colorsTexture!==null||de.isInstancedMesh&&ht.instancing===!1||!de.isInstancedMesh&&ht.instancing===!0||de.isSkinnedMesh&&ht.skinning===!1||!de.isSkinnedMesh&&ht.skinning===!0||de.isInstancedMesh&&ht.instancingColor===!0&&de.instanceColor===null||de.isInstancedMesh&&ht.instancingColor===!1&&de.instanceColor!==null||de.isInstancedMesh&&ht.instancingMorph===!0&&de.morphTexture===null||de.isInstancedMesh&&ht.instancingMorph===!1&&de.morphTexture!==null||ht.envMap!==xt||he.fog===!0&&ht.fog!==Qe||ht.numClippingPlanes!==void 0&&(ht.numClippingPlanes!==ge.numPlanes||ht.numIntersection!==ge.numIntersection)||ht.vertexAlphas!==bt||ht.vertexTangents!==Nt||ht.morphTargets!==dt||ht.morphNormals!==It||ht.morphColors!==ln||ht.morphTargetsCount!==kn||ht.numLightProbeGrids!==Cn(y.state.lightProbeGridArray)?Gt=!0:(ht.outputColorSpace!==je||ht.toneMapping!==Zt)&&(_r=!0):(Gt=!0,ht.__version=he.version);let Gn=ht.currentProgram;(Gt===!0||_r===!0)&&(Gn=_r===!0?mn(he,re,de,je,Zt):on(he,re,de),P&&he.isNodeMaterial&&P.onUpdateProgram(he,Gn,ht));let Qc=!1,Ws=!1,vr=!1,Bt=Gn.getUniforms(),Rn=ht.uniforms;if(Se.useProgram(Gn.program)&&(Qc=!0,Ws=!0,vr=!0),he.id!==F&&(F=he.id,Ws=!0),Qc||J!==G){Se.buffers.depth.getReversed()&&G.reversedDepth!==!0&&(G._reversedDepth=!0,G.updateProjectionMatrix()),Bt.setValue(Q,"projectionMatrix",G.projectionMatrix),Bt.setValue(Q,"viewMatrix",G.matrixWorldInverse);let Sn=Bt.map.cameraPosition;Sn!==void 0&&Sn.setValue(Q,oe.setFromMatrixPosition(G.matrixWorld)),Oe.logarithmicDepthBuffer&&Bt.setValue(Q,"logDepthBufFC",2/(Math.log(G.far+1)/Math.LN2)),(he.isMeshPhongMaterial||he.isMeshToonMaterial||he.isMeshLambertMaterial||he.isMeshBasicMaterial||he.isMeshStandardMaterial||he.isShaderMaterial)&&Bt.setValue(Q,"isOrthographic",G.isOrthographicCamera===!0),J!==G&&(J=G,Ws=!0,vr=!0)}if(ht.needsLights&&(Zn.state.sunShadowMap.length>0&&Bt.setValue(Q,"sunShadowMap",Zn.state.sunShadowMap,rt),Zn.state.directionalShadowMap.length>0&&Bt.setValue(Q,"directionalShadowMap",Zn.state.directionalShadowMap,rt),Zn.state.spotShadowMap.length>0&&Bt.setValue(Q,"spotShadowMap",Zn.state.spotShadowMap,rt),Zn.state.pointShadowMap.length>0&&Bt.setValue(Q,"pointShadowMap",Zn.state.pointShadowMap,rt)),de.isSkinnedMesh){Bt.setOptional(Q,de,"bindMatrix"),Bt.setOptional(Q,de,"bindMatrixInverse");let jt=de.skeleton;jt&&(jt.boneTexture===null&&jt.computeBoneTexture(),Bt.setValue(Q,"boneTexture",jt.boneTexture,rt))}de.isBatchedMesh&&(Bt.setOptional(Q,de,"batchingTexture"),Bt.setValue(Q,"batchingTexture",de._matricesTexture,rt),Bt.setOptional(Q,de,"batchingIdTexture"),Bt.setValue(Q,"batchingIdTexture",de._indirectTexture,rt),Bt.setOptional(Q,de,"batchingColorTexture"),de._colorsTexture!==null&&Bt.setValue(Q,"batchingColorTexture",de._colorsTexture,rt));let Li=_e.morphAttributes;if((Li.position!==void 0||Li.normal!==void 0||Li.color!==void 0)&&te.update(de,_e,Gn),(Ws||ht.receiveShadow!==de.receiveShadow)&&(ht.receiveShadow=de.receiveShadow,Bt.setValue(Q,"receiveShadow",de.receiveShadow)),(he.isMeshStandardMaterial||he.isMeshLambertMaterial||he.isMeshPhongMaterial)&&he.envMap===null&&re.environment!==null&&(Rn.envMapIntensity.value=re.environmentIntensity),Rn.dfgLUT!==void 0&&(Rn.dfgLUT.value=Mb()),Ws){if(Bt.setValue(Q,"toneMappingExposure",M.toneMappingExposure),ht.needsLights&&Dx(Rn,vr),Qe&&he.fog===!0&&Ge.refreshFogUniforms(Rn,Qe),Ge.refreshMaterialUniforms(Rn,he,ie,Ce,y.state.transmissionRenderTarget[G.id]),ht.needsLights&&ht.numLightProbeGrids>0){let jt=b,Sn=0;for(let Ki of y.state.lightProbeGridArray)Ki.texture!==null&&(jt.textures[Sn]=Ki.texture,jt.min[Sn]=Ki.boundingBox.min,jt.max[Sn]=Ki.boundingBox.max,jt.resolution[Sn]=Ki.resolution,jt.intensity[Sn]=Ki.intensity,Sn++);for(let Ki in jt)jt[Ki].length=Sn;Rn.probesSH.value=jt.textures,Rn.probesMin.value=jt.min,Rn.probesMax.value=jt.max,Rn.probesResolution.value=jt.resolution,Rn.probesIntensity.value=jt.intensity}bo.upload(Q,Yn(ht),Rn,rt)}if(he.isShaderMaterial&&he.uniformsNeedUpdate===!0&&(bo.upload(Q,Yn(ht),Rn,rt),he.uniformsNeedUpdate=!1),he.isSpriteMaterial&&Bt.setValue(Q,"center",de.center),Bt.setValue(Q,"modelViewMatrix",de.modelViewMatrix),Bt.setValue(Q,"normalMatrix",de.normalMatrix),Bt.setValue(Q,"modelMatrix",de.matrixWorld),he.uniformsGroups!==void 0){let jt=he.uniformsGroups;for(let Sn=0,Ki=jt.length;Sn<Ki;Sn++){let Vp=jt[Sn];We.update(Vp,Gn),We.bind(Vp,Gn)}}return Gn}function Dx(G,re){G.ambientLightColor.needsUpdate=re,G.sunLights.needsUpdate=re,G.sunLightShadows.needsUpdate=re,G.directionalLights.needsUpdate=re,G.directionalLightShadows.needsUpdate=re,G.pointLights.needsUpdate=re,G.pointLightShadows.needsUpdate=re,G.spotLights.needsUpdate=re,G.spotLightShadows.needsUpdate=re,G.rectAreaLights.needsUpdate=re,G.hemisphereLights.needsUpdate=re}function Nx(G){return G.isMeshLambertMaterial||G.isMeshToonMaterial||G.isMeshPhongMaterial||G.isMeshStandardMaterial||G.isShadowMaterial||G.isShaderMaterial&&G.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(G,re,_e){let he=$e.get(G);he.__autoAllocateDepthBuffer=G.resolveDepthBuffer===!1,he.__autoAllocateDepthBuffer===!1&&(he.__useRenderToTexture=!1),$e.get(G.texture).__webglTexture=re,$e.get(G.depthTexture).__webglTexture=he.__autoAllocateDepthBuffer?void 0:_e,he.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(G,re){let _e=$e.get(G);_e.__webglFramebuffer=re,_e.__useDefaultFramebuffer=re===void 0},this.setRenderTarget=function(G,re=0,_e=0){D=G,j=re,q=_e;let he=null,de=!1,Qe=!1;if(G){let je=$e.get(G);if(je.__useDefaultFramebuffer!==void 0){Se.bindFramebuffer(Q.FRAMEBUFFER,je.__webglFramebuffer),ne.copy(G.viewport),ae.copy(G.scissor),pe=G.scissorTest,Se.viewport(ne),Se.scissor(ae),Se.setScissorTest(pe),F=-1;return}else if(je.__webglFramebuffer===void 0)rt.setupRenderTarget(G);else if(je.__hasExternalTextures)rt.rebindTextures(G,$e.get(G.texture).__webglTexture,$e.get(G.depthTexture).__webglTexture);else if(G.depthBuffer){let bt=G.depthTexture;if(je.__boundDepthTexture!==bt){if(bt!==null&&$e.has(bt)&&(G.width!==bt.image.width||G.height!==bt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");rt.setupDepthRenderbuffer(G)}}let st=G.texture;(st.isData3DTexture||st.isDataArrayTexture||st.isCompressedArrayTexture)&&(Qe=!0);let xt=$e.get(G).__webglFramebuffer;G.isWebGLCubeRenderTarget?(Array.isArray(xt[re])?he=xt[re][_e]:he=xt[re],de=!0):G.samples>0&&rt.useMultisampledRTT(G)===!1?he=$e.get(G).__webglMultisampledFramebuffer:Array.isArray(xt)?he=xt[_e]:he=xt,ne.copy(G.viewport),ae.copy(G.scissor),pe=G.scissorTest}else ne.copy(Be).multiplyScalar(ie).round(),ae.copy(Ze).multiplyScalar(ie).round(),pe=Je;if(_e!==0&&(he=k),Se.bindFramebuffer(Q.FRAMEBUFFER,he)&&Se.drawBuffers(G,he),Se.viewport(ne),Se.scissor(ae),Se.setScissorTest(pe),de){let je=$e.get(G.texture);Q.framebufferTexture2D(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_CUBE_MAP_POSITIVE_X+re,je.__webglTexture,_e)}else if(Qe){let je=re;for(let st=0;st<G.textures.length;st++){let xt=$e.get(G.textures[st]);Q.framebufferTextureLayer(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0+st,xt.__webglTexture,_e,je)}}else if(G!==null&&_e!==0){let je=$e.get(G.texture);Q.framebufferTexture2D(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,je.__webglTexture,_e)}F=-1};function Gp(G){let re=$e.get(G);return(re.__readFormat!==G.format||re.__readType!==G.type)&&(re.__readFormat=G.format,re.__readType=G.type,re.__formatReadable=Oe.textureFormatReadable(G.format),re.__typeReadable=Oe.textureTypeReadable(G.type)),re}this.readRenderTargetPixels=function(G,re,_e,he,de,Qe,ct,je=0){if(!(G&&G.isWebGLRenderTarget)){ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let st=$e.get(G).__webglFramebuffer;if(G.isWebGLCubeRenderTarget&&ct!==void 0&&(st=st[ct]),Array.isArray(st)&&(st=st[0]),st){let xt=Se.getBoundFramebuffer(Q.READ_FRAMEBUFFER);Se.bindFramebuffer(Q.READ_FRAMEBUFFER,st);try{let bt=G.textures[je],Nt=bt.format,dt=bt.type;G.textures.length>1&&Q.readBuffer(Q.COLOR_ATTACHMENT0+je);let It=Gp(bt);if(It.__formatReadable===!1){ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(It.__typeReadable===!1){ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}re>=0&&re<=G.width-he&&_e>=0&&_e<=G.height-de&&Q.readPixels(re,_e,he,de,ye.convert(Nt),ye.convert(dt),Qe)}finally{Se.bindFramebuffer(Q.READ_FRAMEBUFFER,xt)}}},this.readRenderTargetPixelsAsync=async function(G,re,_e,he,de,Qe,ct,je=0){if(!(G&&G.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let st=$e.get(G).__webglFramebuffer;if(G.isWebGLCubeRenderTarget&&ct!==void 0&&(st=st[ct]),Array.isArray(st)&&(st=st[0]),st)if(re>=0&&re<=G.width-he&&_e>=0&&_e<=G.height-de){let xt=Se.getBoundFramebuffer(Q.READ_FRAMEBUFFER);Se.bindFramebuffer(Q.READ_FRAMEBUFFER,st);let bt=G.textures[je],Nt=bt.format,dt=bt.type;G.textures.length>1&&Q.readBuffer(Q.COLOR_ATTACHMENT0+je);let It=Gp(bt);if(It.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(It.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ln=Q.createBuffer();Q.bindBuffer(Q.PIXEL_PACK_BUFFER,ln),Q.bufferData(Q.PIXEL_PACK_BUFFER,Qe.byteLength,Q.STREAM_READ),Q.readPixels(re,_e,he,de,ye.convert(Nt),ye.convert(dt),0),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,null),Se.bindFramebuffer(Q.READ_FRAMEBUFFER,xt);let Zt=Q.fenceSync(Q.SYNC_GPU_COMMANDS_COMPLETE,0);return Q.flush(),await sg(Q,Zt,4),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,ln),Q.getBufferSubData(Q.PIXEL_PACK_BUFFER,0,Qe),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,null),Q.deleteBuffer(ln),Q.deleteSync(Zt),Qe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(G,re=null,_e=0){let he=Math.pow(2,-_e),de=Math.floor(G.image.width*he),Qe=Math.floor(G.image.height*he),ct=re!==null?re.x:0,je=re!==null?re.y:0;rt.setTexture2D(G,0),Se.activeTexture(Q.TEXTURE0),Q.copyTexSubImage2D(Q.TEXTURE_2D,_e,0,0,ct,je,de,Qe),Se.unbindTexture()},this.copyTextureToTexture=function(G,re,_e=null,he=null,de=0,Qe=0){let ct,je,st,xt,bt,Nt,dt,It,ln,Zt=G.isCompressedTexture?G.mipmaps[Qe]:G.image;if(_e!==null)ct=_e.max.x-_e.min.x,je=_e.max.y-_e.min.y,st=_e.isBox3?_e.max.z-_e.min.z:1,xt=_e.min.x,bt=_e.min.y,Nt=_e.isBox3?_e.min.z:0;else{let Bt=Math.pow(2,-de);ct=Math.floor(G.width*Bt),je=Math.floor(G.height*Bt),G.isDataArrayTexture?st=Zt.depth:G.isData3DTexture?st=Math.floor(Zt.depth*Bt):st=1,xt=0,bt=0,Nt=0}he!==null?(dt=he.x,It=he.y,ln=he.z):(dt=0,It=0,ln=0);let qt=ye.convert(re.format),kn=ye.convert(re.type),ht;re.isData3DTexture?(rt.setTexture3D(re,0),ht=Q.TEXTURE_3D):re.isDataArrayTexture||re.isCompressedArrayTexture?(rt.setTexture2DArray(re,0),ht=Q.TEXTURE_2D_ARRAY):(rt.setTexture2D(re,0),ht=Q.TEXTURE_2D),Se.activeTexture(Q.TEXTURE0),Se.pixelStorei(Q.UNPACK_FLIP_Y_WEBGL,re.flipY),Se.pixelStorei(Q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,re.premultiplyAlpha),Se.pixelStorei(Q.UNPACK_ALIGNMENT,re.unpackAlignment);let Zn=Se.getParameter(Q.UNPACK_ROW_LENGTH),Gt=Se.getParameter(Q.UNPACK_IMAGE_HEIGHT),_r=Se.getParameter(Q.UNPACK_SKIP_PIXELS),Gn=Se.getParameter(Q.UNPACK_SKIP_ROWS),Qc=Se.getParameter(Q.UNPACK_SKIP_IMAGES);Se.pixelStorei(Q.UNPACK_ROW_LENGTH,Zt.width),Se.pixelStorei(Q.UNPACK_IMAGE_HEIGHT,Zt.height),Se.pixelStorei(Q.UNPACK_SKIP_PIXELS,xt),Se.pixelStorei(Q.UNPACK_SKIP_ROWS,bt),Se.pixelStorei(Q.UNPACK_SKIP_IMAGES,Nt);let Ws=G.isDataArrayTexture||G.isData3DTexture,vr=re.isDataArrayTexture||re.isData3DTexture;if(G.isDepthTexture){let Bt=$e.get(G),Rn=$e.get(re),Li=$e.get(Bt.__renderTarget),jt=$e.get(Rn.__renderTarget);Se.bindFramebuffer(Q.READ_FRAMEBUFFER,Li.__webglFramebuffer),Se.bindFramebuffer(Q.DRAW_FRAMEBUFFER,jt.__webglFramebuffer);for(let Sn=0;Sn<st;Sn++)Ws&&(Q.framebufferTextureLayer(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,$e.get(G).__webglTexture,de,Nt+Sn),Q.framebufferTextureLayer(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,$e.get(re).__webglTexture,Qe,ln+Sn)),Q.blitFramebuffer(xt,bt,xt+ct,bt+je,dt,It,dt+ct,It+je,Q.DEPTH_BUFFER_BIT,Q.NEAREST);Se.bindFramebuffer(Q.READ_FRAMEBUFFER,null),Se.bindFramebuffer(Q.DRAW_FRAMEBUFFER,null)}else if(de!==0||G.isRenderTargetTexture||$e.has(G)){let Bt=$e.get(G),Rn=$e.get(re);Se.bindFramebuffer(Q.READ_FRAMEBUFFER,X),Se.bindFramebuffer(Q.DRAW_FRAMEBUFFER,V);for(let Li=0;Li<st;Li++)Ws?Q.framebufferTextureLayer(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Bt.__webglTexture,de,Nt+Li):Q.framebufferTexture2D(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,Bt.__webglTexture,de),vr?Q.framebufferTextureLayer(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Rn.__webglTexture,Qe,ln+Li):Q.framebufferTexture2D(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,Rn.__webglTexture,Qe),de!==0?Q.blitFramebuffer(xt,bt,xt+ct,bt+je,dt,It,dt+ct,It+je,Q.COLOR_BUFFER_BIT,Q.NEAREST):vr?Q.copyTexSubImage3D(ht,Qe,dt,It,ln+Li,xt,bt,ct,je):Q.copyTexSubImage2D(ht,Qe,dt,It,xt,bt,ct,je);Se.bindFramebuffer(Q.READ_FRAMEBUFFER,null),Se.bindFramebuffer(Q.DRAW_FRAMEBUFFER,null)}else vr?G.isDataTexture||G.isData3DTexture?Q.texSubImage3D(ht,Qe,dt,It,ln,ct,je,st,qt,kn,Zt.data):re.isCompressedArrayTexture?Q.compressedTexSubImage3D(ht,Qe,dt,It,ln,Zt.width,Zt.height,st,qt,Zt.data):Q.texSubImage3D(ht,Qe,dt,It,ln,ct,je,st,qt,kn,Zt):G.isDataTexture?Q.texSubImage2D(Q.TEXTURE_2D,Qe,dt,It,ct,je,qt,kn,Zt.data):G.isCompressedTexture?Q.compressedTexSubImage2D(Q.TEXTURE_2D,Qe,dt,It,Zt.width,Zt.height,qt,Zt.data):Q.texSubImage2D(Q.TEXTURE_2D,Qe,dt,It,ct,je,qt,kn,Zt);Se.pixelStorei(Q.UNPACK_ROW_LENGTH,Zn),Se.pixelStorei(Q.UNPACK_IMAGE_HEIGHT,Gt),Se.pixelStorei(Q.UNPACK_SKIP_PIXELS,_r),Se.pixelStorei(Q.UNPACK_SKIP_ROWS,Gn),Se.pixelStorei(Q.UNPACK_SKIP_IMAGES,Qc),Qe===0&&re.generateMipmaps===!0&&re.mipmapsAutoUpdate===!0&&Q.generateMipmap(ht),Se.unbindTexture()},this.initRenderTarget=function(G){$e.get(G).__webglFramebuffer===void 0&&rt.setupRenderTarget(G)},this.initTexture=function(G){G.isCubeTexture?rt.setTextureCube(G,0):G.isData3DTexture?rt.setTexture3D(G,0):G.isDataArrayTexture||G.isCompressedArrayTexture?rt.setTexture2DArray(G,0):rt.setTexture2D(G,0),Se.unbindTexture()},this.resetState=function(){j=0,q=0,D=null,Se.reset(),Pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Rt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Rt._getUnpackColorSpace()}};var Eo={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var vi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Sb=new Ds(-1,1,1,-1,0,1),Up=class extends yt{constructor(){super(),this.setAttribute("position",new Ke([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ke([0,2,0,0,2,0],2))}},bb=new Up,dr=class{constructor(e){this._mesh=new _t(bb,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Sb)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var pr=class extends vi{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Dt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ps.clone(e.uniforms),this.material=new Dt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new dr(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Gc=class extends vi{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Tf=class extends vi{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Co=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new Ae);this._width=n.width,this._height=n.height,t=new Xt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:tn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new pr(Eo),this.copyPass.material.blending=cs,this.timer=new $r}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Gc!==void 0&&(a instanceof Gc?n=!0:a instanceof Tf&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Ae);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Ro=class extends vi{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Re}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var Jg={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Re(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var mr=class i extends vi{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new Ae(e.x,e.y):new Ae(256,256),this.clearColor=new Re(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Xt(r,a,{type:tn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let f=new Xt(r,a,{type:tn,depthBuffer:!1});f.texture.name="UnrealBloomPass.h"+h,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let u=new Xt(r,a,{type:tn,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+h,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),a=Math.round(a/2)}let o=Jg;this.highPassUniforms=ps.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Dt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Ae(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new Y(1,1,1),new Y(1,1,1),new Y(1,1,1),new Y(1,1,1),new Y(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=ps.clone(Eo.uniforms),this.blendMaterial=new Dt({uniforms:this.copyUniforms,vertexShader:Eo.vertexShader,fragmentShader:Eo.fragmentShader,premultipliedAlpha:!0,blending:ei,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Re,this._oldClearAlpha=1,this._basic=new At,this._fsQuad=new dr(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Ae(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(n*n))/n);let s=[],r=[];for(let a=1;a<e;a+=2){let o=t[a],l=a+1<e?t[a+1]:0,c=o+l;s.push((a*o+(a+1)*l)/c),r.push(c)}return new Dt({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new Ae(.5,.5)},direction:{value:new Ae(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new Dt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};mr.BlurDirectionX=new Ae(1,0);mr.BlurDirectionY=new Ae(0,1);var Vc={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Po=class extends vi{constructor(){super(),this.isOutputPass=!0,this.uniforms=ps.clone(Vc.uniforms),this.material=new ar({name:Vc.name,uniforms:this.uniforms,vertexShader:Vc.vertexShader,fragmentShader:Vc.fragmentShader}),this._fsQuad=new dr(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Rt.getTransfer(this._outputColorSpace)===zt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===co?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===ho?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===uo?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===hr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===po?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===ur?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===fo&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};function Af(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new yt;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let f=i[h],u=0,p=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in f.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(f.attributes[m]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in f.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[m].length!==i[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;a[m]===void 0&&(a[m]=[]),a[m].push(f.morphAttributes[m]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=f.index.count;else if(f.attributes.position!==void 0)m=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,h),c+=m}}if(t){let h=0,f=[];for(let u=0;u<i.length;++u){let p=i[u].index;for(let m=0;m<p.count;++m)f.push(p.getX(m)+h);h+=i[u].attributes.position.count}l.setIndex(f)}for(let h in r){let f=$g(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in a){let f=a[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<f;++u){let p=[];for(let v=0;v<a[h].length;++v)p.push(a[h][v][u]);let m=$g(p);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}}return l}function $g(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=h.isInterleavedBufferAttribute?Tn:h.gpuType;if(s===-1&&(s=f),s!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new Lt(a,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let f=l/t;for(let u=0,p=h.count;u<p;u++)for(let m=0;m<t;m++){let v=h.getComponent(u,m);o.setComponent(u+f,m,v)}}else a.set(h.array,l);l+=h.count*t}return s!==void 0&&(o.gpuType=s),o}var jg=new Float64Array(1),Kg=new Int32Array(jg.buffer);function ex(i,e=1e-4){e=Math.max(e,Number.EPSILON);let t=i.getIndex(),n=Object.values(i.attributes),s=0;for(let y of n)s+=y.itemSize;let r=n.length>0?n[0].count:0,a=t?t.count:r,o=e*.5,l=Math.pow(10,Math.log10(1/e)),c=o*l,h=new Float64Array(r*s),f=0;for(let y of n){let x=y.itemSize;for(let T=0;T<r;T++)for(let I=0;I<x;I++){let M=Math.trunc(y.getComponent(T,I)*l+c)+0;h[T*s+f+I]=M===M?M:.5}f+=x}let u=1;for(;u<r*2;)u<<=1;let p=u-1,m=new Uint32Array(u).fill(4294967295),v=new Uint32Array(r).fill(4294967295),d=new Uint32Array(r),_=new Uint32Array(a),w=0;for(let y=0;y<a;y++){let x=t?t.getX(y):y,T=v[x];if(T===4294967295){let I=x*s,M=-2128831035;for(let P=0;P<s;P++)jg[0]=h[I+P],M^=Kg[0]^Kg[1],M=Math.imul(M,2654435761),M^=M>>>16;M=Math.imul(M,2246822507),M^=M>>>13,M=Math.imul(M,3266489909),M^=M>>>16;let U=M&p;for(;;){let P=m[U];if(P===4294967295){d[w]=x,T=w++,m[U]=x;break}let k=P*s,X=!0;for(let V=0;V<s;V++)if(h[k+V]!==h[I+V]){X=!1;break}if(X){T=v[P];break}U=U+1&p}v[x]=T}_[y]=T}let E=d.subarray(0,w),b=new Map,C=i.clone();for(let y in i.attributes)C.setAttribute(y,Qg(i.attributes[y],E,b));for(let y in i.morphAttributes)C.morphAttributes[y]=i.morphAttributes[y].map(x=>Qg(x,E,b));return C.setIndex(w>65535?new nr(_.buffer,1):new tr(_,1)),C}function Qg(i,e,t=new Map){let n=i.isInterleavedBufferAttribute,s=n?i.data:i,r=n?s.stride:i.itemSize,a=n?t.get(s):void 0;if(a===void 0){let l=new s.array.constructor(e.length*r);for(let c=0;c<e.length;c++)for(let h=0;h<r;h++)l[c*r+h]=s.array[e[c]*r+h];a=n?new s.constructor(l,r,s.meshPerAttribute):new i.constructor(l,i.itemSize,i.normalized,i.meshPerAttribute),a.setUsage(s.usage),n&&t.set(s,a)}let o=n?new i.constructor(a,i.itemSize,i.offset,i.normalized):a;return o.name=i.name,n||(o.gpuType=i.gpuType),o}var Ef=class{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let t=0;t<512;t++)this.perm[t]=this.p[t&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let n,s,r,a=.5*(Math.sqrt(3)-1),o=(e+t)*a,l=Math.floor(e+o),c=Math.floor(t+o),h=(3-Math.sqrt(3))/6,f=(l+c)*h,u=l-f,p=c-f,m=e-u,v=t-p,d,_;m>v?(d=1,_=0):(d=0,_=1);let w=m-d+h,E=v-_+h,b=m-1+2*h,C=v-1+2*h,y=l&255,x=c&255,T=this.perm[y+this.perm[x]]%12,I=this.perm[y+d+this.perm[x+_]]%12,M=this.perm[y+1+this.perm[x+1]]%12,U=.5-m*m-v*v;U<0?n=0:(U*=U,n=U*U*this._dot(this.grad3[T],m,v));let P=.5-w*w-E*E;P<0?s=0:(P*=P,s=P*P*this._dot(this.grad3[I],w,E));let k=.5-b*b-C*C;return k<0?r=0:(k*=k,r=k*k*this._dot(this.grad3[M],b,C)),70*(n+s+r)}noise3d(e,t,n){let s,r,a,o,c=(e+t+n)*.3333333333333333,h=Math.floor(e+c),f=Math.floor(t+c),u=Math.floor(n+c),p=1/6,m=(h+f+u)*p,v=h-m,d=f-m,_=u-m,w=e-v,E=t-d,b=n-_,C,y,x,T,I,M;w>=E?E>=b?(C=1,y=0,x=0,T=1,I=1,M=0):w>=b?(C=1,y=0,x=0,T=1,I=0,M=1):(C=0,y=0,x=1,T=1,I=0,M=1):E<b?(C=0,y=0,x=1,T=0,I=1,M=1):w<b?(C=0,y=1,x=0,T=0,I=1,M=1):(C=0,y=1,x=0,T=1,I=1,M=0);let U=w-C+p,P=E-y+p,k=b-x+p,X=w-T+2*p,V=E-I+2*p,j=b-M+2*p,q=w-1+3*p,D=E-1+3*p,F=b-1+3*p,J=h&255,ne=f&255,ae=u&255,pe=this.perm[J+this.perm[ne+this.perm[ae]]]%12,ee=this.perm[J+C+this.perm[ne+y+this.perm[ae+x]]]%12,Me=this.perm[J+T+this.perm[ne+I+this.perm[ae+M]]]%12,De=this.perm[J+1+this.perm[ne+1+this.perm[ae+1]]]%12,Ce=.6-w*w-E*E-b*b;Ce<0?s=0:(Ce*=Ce,s=Ce*Ce*this._dot3(this.grad3[pe],w,E,b));let ie=.6-U*U-P*P-k*k;ie<0?r=0:(ie*=ie,r=ie*ie*this._dot3(this.grad3[ee],U,P,k));let Ee=.6-X*X-V*V-j*j;Ee<0?a=0:(Ee*=Ee,a=Ee*Ee*this._dot3(this.grad3[Me],X,V,j));let qe=.6-q*q-D*D-F*F;return qe<0?o=0:(qe*=qe,o=qe*qe*this._dot3(this.grad3[De],q,D,F)),32*(s+r+a+o)}noise4d(e,t,n,s){let r=this.grad4,a=this.simplex,o=this.perm,l=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20,h,f,u,p,m,v=(e+t+n+s)*l,d=Math.floor(e+v),_=Math.floor(t+v),w=Math.floor(n+v),E=Math.floor(s+v),b=(d+_+w+E)*c,C=d-b,y=_-b,x=w-b,T=E-b,I=e-C,M=t-y,U=n-x,P=s-T,k=I>M?32:0,X=I>U?16:0,V=M>U?8:0,j=I>P?4:0,q=M>P?2:0,D=U>P?1:0,F=k+X+V+j+q+D,J=a[F][0]>=3?1:0,ne=a[F][1]>=3?1:0,ae=a[F][2]>=3?1:0,pe=a[F][3]>=3?1:0,ee=a[F][0]>=2?1:0,Me=a[F][1]>=2?1:0,De=a[F][2]>=2?1:0,Ce=a[F][3]>=2?1:0,ie=a[F][0]>=1?1:0,Ee=a[F][1]>=1?1:0,qe=a[F][2]>=1?1:0,Be=a[F][3]>=1?1:0,Ze=I-J+c,Je=M-ne+c,ve=U-ae+c,Ne=P-pe+c,fe=I-ee+2*c,se=M-Me+2*c,le=U-De+2*c,oe=P-Ce+2*c,me=I-ie+3*c,Ie=M-Ee+3*c,ze=U-qe+3*c,Ue=P-Be+3*c,Q=I-1+4*c,et=M-1+4*c,Ve=U-1+4*c,Oe=P-1+4*c,Se=d&255,mt=_&255,$e=w&255,rt=E&255,Z=o[Se+o[mt+o[$e+o[rt]]]]%32,z=o[Se+J+o[mt+ne+o[$e+ae+o[rt+pe]]]]%32,ce=o[Se+ee+o[mt+Me+o[$e+De+o[rt+Ce]]]]%32,Fe=o[Se+ie+o[mt+Ee+o[$e+qe+o[rt+Be]]]]%32,Te=o[Se+1+o[mt+1+o[$e+1+o[rt+1]]]]%32,Ge=.6-I*I-M*M-U*U-P*P;Ge<0?h=0:(Ge*=Ge,h=Ge*Ge*this._dot4(r[Z],I,M,U,P));let ke=.6-Ze*Ze-Je*Je-ve*ve-Ne*Ne;ke<0?f=0:(ke*=ke,f=ke*ke*this._dot4(r[z],Ze,Je,ve,Ne));let xe=.6-fe*fe-se*se-le*le-oe*oe;xe<0?u=0:(xe*=xe,u=xe*xe*this._dot4(r[ce],fe,se,le,oe));let ge=.6-me*me-Ie*Ie-ze*ze-Ue*Ue;ge<0?p=0:(ge*=ge,p=ge*ge*this._dot4(r[Fe],me,Ie,ze,Ue));let He=.6-Q*Q-et*et-Ve*Ve-Oe*Oe;return He<0?m=0:(He*=He,m=He*He*this._dot4(r[Te],Q,et,Ve,Oe)),27*(h+f+u+p+m)}_dot(e,t,n){return e[0]*t+e[1]*n}_dot3(e,t,n,s){return e[0]*t+e[1]*n+e[2]*s}_dot4(e,t,n,s,r){return e[0]*t+e[1]*n+e[2]*s+e[3]*r}};var Bs=`
vec3 h33(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.xxy+p.yxx)*p.zyx)*2.-1.;}
float gn(vec3 p){vec3 i=floor(p),f=p-i,u=f*f*f*(f*(f*6.-15.)+10.);
 return mix(mix(mix(dot(h33(i),f),dot(h33(i+vec3(1,0,0)),f-vec3(1,0,0)),u.x),mix(dot(h33(i+vec3(0,1,0)),f-vec3(0,1,0)),dot(h33(i+vec3(1,1,0)),f-vec3(1,1,0)),u.x),u.y),
 mix(mix(dot(h33(i+vec3(0,0,1)),f-vec3(0,0,1)),dot(h33(i+vec3(1,0,1)),f-vec3(1,0,1)),u.x),mix(dot(h33(i+vec3(0,1,1)),f-vec3(0,1,1)),dot(h33(i+vec3(1,1,1)),f-vec3(1,1,1)),u.x),u.y),u.z);}
float fbm(vec3 p,int n){float s=0.,a=.5;for(int i=0;i<8;i++){if(i>=n)break;s+=a*gn(p);p=p*2.03+17.1;a*=.5;}return s;}
`;function Hc(i){return()=>{i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var tx=i=>{let e=i()*2-1,t=i()*6.283,n=Math.sqrt(1-e*e);return[Math.cos(t)*n,Math.sin(t)*n,e]};function Cf(i,e,t){let n=Hc(e),s=new Ef({random:n}),r=new Vi(1,t);r.deleteAttribute("uv"),r.deleteAttribute("normal"),r=ex(r,1e-5);let a=r.attributes.position,o=Array.from({length:i?0:15},()=>({n:tx(n),w:.13+n()**2*.42,d:.5+n()*.5})),l=Array.from({length:i===1?20:i===2?13:7},()=>({n:tx(n),d:i===1?.74+n()*.2:i===2?.8+n()*.18:.84+n()*.14})),c=[1+n()*.18,.86+n()*.16,.84+n()*.16],h=(u,p,m,v,d)=>{let _=0,w=.5;for(let E=0;E<d;E++)_+=w*s.noise3d(u*v+9*E,p*v,m*v),v*=2.1,w*=.5;return _};for(let u=0;u<a.count;u++){let p=a.getX(u),m=a.getY(u),v=a.getZ(u),d=1;i!==1&&(d+=h(p,m,v,1.15,3)*(i?.3:.42));for(let _ of l){let w=p*_.n[0]+m*_.n[1]+v*_.n[2];if(w>.05){let E=_.d/w;d>E&&(d=i===1?E:E+(d-E)*(i?.22:.34))}}for(let _ of o){let w=Math.acos(Math.min(1,p*_.n[0]+m*_.n[1]+v*_.n[2]))/_.w;if(w<1.5){let E=w<1?w*w-1:0,b=Math.exp(-((w-1.02)**2)*26);d+=_.w*_.d*(E*.33+b*.1)}}i!==1?d+=h(p+5,m,v,5,3)*(i?.035:.07):d+=h(p,m,v,3,2)*.018,a.setXYZ(u,p*d*c[0],m*d*c[1],v*d*c[2])}r.computeBoundingSphere();let f=1.07/r.boundingSphere.radius;return r.scale(f,f,f),r.computeVertexNormals(),r}var wb=[{color:"#8d7467",roughness:.93,metalness:.04,vein:[3.4,.95,.18],low:[.16,.1,.1],envMapIntensity:.55},{color:"#a9dcf5",roughness:.3,metalness:0,clearcoat:.6,clearcoatRoughness:.22,vein:[.35,1.7,2.6],low:[.1,.32,.55],envMapIntensity:1.15},{color:"#ffbf45",roughness:.3,metalness:1,vein:[3.2,2.1,.6],low:[.5,.24,.05],envMapIntensity:1.35}];function nx(i,e){let{vein:t,low:n,...s}=wb[i],r=new en(s);return r.userData.time={value:0},r.onBeforeCompile=a=>{a.uniforms.uTime=r.userData.time,a.uniforms.uVein={value:new Y(...t)},a.uniforms.uLow={value:new Y(...n)},a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
attribute float aSeed;varying vec3 vO;varying float vSeed;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vO=position;vSeed=aSeed;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vO;varying float vSeed;uniform float uTime;uniform vec3 uVein,uLow;float gH,gVein,gEdge;${Bs}
vec3 bumped(vec3 p,vec3 n,float h){vec3 a=dFdx(p),b=dFdy(p),r1=cross(b,n),r2=cross(n,a);float d=dot(a,r1);vec3 g=sign(d)*(dFdx(h)*r1+dFdy(h)*r2);return normalize(abs(d)*n-g);}`).replace("#include <color_fragment>",`#include <color_fragment>
vec3 op=vO+vSeed*7.3;
float n1=fbm(op*2.1,3),n2=fbm(op*7.,${e});
${i===0?`gH=n2*.9+fbm(op*22.,${Math.max(1,e-2)})*.35;
diffuseColor.rgb=mix(uLow,diffuseColor.rgb*1.25,smoothstep(-.42,.34,n1+n2*.7));
diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.62,.38,.25),smoothstep(.05,.4,n1)*.55);
float v=1.-abs(gn(op*1.55+vec3(n2)*.7))*9.;gVein=smoothstep(.45,1.,v)*smoothstep(-.1,.25,gn(op*1.1+30.));`:i===1?`gH=n2*.16;
diffuseColor.rgb=mix(uLow,diffuseColor.rgb,smoothstep(-.35,.3,n1+n2*.4));
float v=1.-abs(gn(op*2.3+vec3(n1)*.9))*13.;gVein=smoothstep(.55,1.,v)*.5;`:`gH=n2*.55+fbm(op*11.,2)*.15;
diffuseColor.rgb=mix(uLow,diffuseColor.rgb,smoothstep(-.4,.15,n1+n2*.5));
float v=1.-abs(gn(op*1.9+vec3(n2)*.5))*11.;gVein=smoothstep(.6,1.,v)*.55;`}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=clamp(roughnessFactor+n2*${i?".35":".2"},.05,1.);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
normal=bumped(-vViewPosition,normal,gH*${i===0?"3.4":i===1?"2.":"1.3"});gEdge=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=uVein*gVein*(.75+.35*sin(uTime*2.+vSeed*9.+vO.x*3.))${i===1?"+vec3(.08,.3,.5)*gEdge+vec3(.02,.1,.17)":i===2?"+vec3(.5,.26,.05)*gEdge":"+vec3(.1,.045,.03)*gEdge"};`)},r.customProgramCacheKey=()=>`stone${i}-${e}`,r}function Rf(i,e,t){let n=i.clone(),s=new ki(n,e,t);return n.setAttribute("aSeed",s.userData.seed=new vn(new Float32Array(t),1)),s.userData.seed.setUsage(Ri),s.instanceMatrix.setUsage(Ri),s.frustumCulled=!1,s.count=0,s}var Wc=[{a:"#c8401c",b:"#14808c",c:"#ffae52",base:"#0a0512",sun:"#ffe2c0",rim:"#ff7a3c",planet:["#ffd9a0","#c9653a","#5c1f1c"],air:"#ff9a5a"},{a:"#1c63d8",b:"#7a2fc4",c:"#6ff0e0",base:"#040818",sun:"#e6f2ff",rim:"#5f8cff",planet:["#d8f4ff","#3f8fc8","#12306a"],air:"#7ac8ff"},{a:"#a8248c",b:"#d8601c",c:"#ff7aa8",base:"#0c0414",sun:"#ffe0ea",rim:"#ff5fb0",planet:["#ffd0e6","#a03c9c","#2c1058"],air:"#ff8ad0"}],Tb=new Ft(2,2),zs=i=>new Re(i);function ix(i,e){return new Dt({depthWrite:!1,depthTest:!1,side:In,uniforms:{A:{value:zs(i.a)},B:{value:zs(i.b)},C:{value:zs(i.c)},D:{value:zs(i.base)},S:{value:zs(i.sun)},ratio:{value:1.6}},vertexShader:e?"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}":"varying vec3 d;uniform float ratio;void main(){d=vec3(position.x*ratio,position.y,1.3);gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec3 d;uniform vec3 A,B,C,D,S;${Bs}
float star(vec3 p,float f,float k){p*=f;vec3 i=floor(p),q=p-i-.5;vec3 h=h33(i);float m=step(k,abs(h.x));return m*smoothstep(.16+.1*h.y,0.,length(q+h*.28))*(1.+2.5*h.z*h.z);}
void main(){vec3 p=${e?"normalize(d)*1.6":"d*1.05"};
 vec3 w=vec3(fbm(p*1.3,5),fbm(p*1.3+9.,5),fbm(p*1.3+23.,5));
 float n=fbm(p*1.5+w*1.9,7),m=fbm(p*1.1-w*1.5+40.,6),dust=fbm(p*3.+w*2.4+80.,6);
 float a=smoothstep(-.08,.5,n),b=smoothstep(-.02,.48,m),core=smoothstep(.16,.55,n+m*.55);
 vec3 c=D*1.1+A*a*a*.95+B*b*b*.9+C*pow(core,2.4)*.95;
 c*=1.-.72*smoothstep(-.02,.34,dust)*(1.-core*.5);
 c+=A*.18*pow(1.-abs(n),14.)*a;
 float s=star(p+3.,58.,.9)*.9+star(p,104.,.86)*.4;
 c+=mix(vec3(1.),mix(S,vec3(.7,.84,1.),step(0.,gn(p*30.))),.6)*s*(1.-.6*smoothstep(.1,.4,dust));
 ${e?"c*=1.6;float l=max(0.,dot(normalize(d),normalize(vec3(-.55,.62,.56))));c+=S*(pow(l,40.)*6.+pow(l,5.)*.6);float k=max(0.,dot(normalize(d),normalize(vec3(.8,-.45,.2))));c+=A*pow(k,7.)*2.6;":"c*=.82;"}
 gl_FragColor=vec4(c,1.);}`})}function sx(i,e){let t=new Xt(e,Math.round(e/1.6),{type:tn,depthBuffer:!1,generateMipmaps:!1}),n=new Wi,s=new Os(i),r=[],a=ix(Wc[0],!1),o=new li,l=new _t(Tb,a);return l.frustumCulled=!1,o.add(l),{texture:t.texture,paint(c,h){let f=Wc[c],u=a.uniforms;u.ratio.value=h,u.A.value.set(f.a),u.B.value.set(f.b),u.C.value.set(f.c),u.D.value.set(f.base),u.S.value.set(f.sun);let p=i.getRenderTarget();if(i.setRenderTarget(t),i.render(o,n),i.setRenderTarget(p),!r[c]){let m=new li,v=new _t(new nn(10,48,32),ix(f,!0));m.add(v),r[c]=s.fromScene(m,0,.1,100),v.geometry.dispose(),v.material.dispose()}return r[c].texture},dispose(){a.dispose(),t.dispose(),r.forEach(c=>c?.dispose()),s.dispose()}}}function rx(i){let e=new Jt,t=new Y(-.62,.55,.56).normalize(),n={time:{value:0},L:{value:t},c1:{value:zs("#fff")},c2:{value:zs("#fff")},c3:{value:zs("#fff")},air:{value:zs("#fff")},R:{value:i},N:{value:new Y},O:{value:new Y}},s=new un(1.12,.34,0),r=new _t(new nn(i,96,64),new Dt({uniforms:n,vertexShader:"varying vec3 n,o,w;void main(){o=position;n=normalize(mat3(modelMatrix)*normal);vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}",fragmentShader:`varying vec3 n,o,w;uniform float time,R;uniform vec3 L,c1,c2,c3,air,N,O;${Bs}
void main(){vec3 p=o/R;float t=time*.01;vec3 q=vec3(p.x*cos(t)-p.z*sin(t),p.y,p.x*sin(t)+p.z*cos(t));
 float w1=fbm(q*vec3(2.,5.,2.),5),w2=fbm(q*vec3(4.,14.,4.)+w1*2.,5),b=p.y*9.+w1*2.2+w2*1.1;
 vec3 c=mix(c2,c1,smoothstep(-.7,.9,sin(b)));c=mix(c,c3,smoothstep(.2,1.,sin(b*.53+1.7))*.75);c*=.86+.5*w2;
 vec2 e=(vec2(atan(q.z,q.x),p.y)-vec2(-1.2,-.28))*vec2(1.,2.1);float spot=exp(-dot(e,e)*18.);c=mix(c,c3*1.5+c2*.3,spot*.85);
 vec3 m=normalize(n);float l=dot(m,L),day=smoothstep(-.12,.5,l);
 float s=dot(O-w,N)/dot(L,N);float ring=0.;if(s>0.){float d=length(w+L*s-O)/R;ring=smoothstep(1.3,1.36,d)*smoothstep(2.35,2.25,d)*(.75+.25*sin(d*17.));}
 c*=day*1.25*(1.-ring*.5);
 float f=pow(1.-max(0.,dot(m,normalize(cameraPosition-w))),3.2);c+=air*f*smoothstep(-.25,.6,l)*1.5;
 gl_FragColor=vec4(c,1.);}`})),a=new _t(new nn(i*1.13,64,48),new Dt({uniforms:n,transparent:!0,depthWrite:!1,side:fn,blending:ei,vertexShader:"varying vec3 n,w;void main(){n=normalize(mat3(modelMatrix)*normal);vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}",fragmentShader:"varying vec3 n,w;uniform vec3 L,air;void main(){vec3 v=normalize(cameraPosition-w);float f=pow(clamp(dot(normalize(n),-v)*2.1,0.,1.),3.);gl_FragColor=vec4(air*f*(.15+.85*smoothstep(-.5,.7,dot(normalize(n),L)))*.9,1.);}"})),o=new Wr(i*1.3,i*2.35,160,1),l=new _t(o,new Dt({uniforms:n,transparent:!0,depthWrite:!1,side:In,vertexShader:"varying vec3 o,w;void main(){o=position;vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}",fragmentShader:`varying vec3 o,w;uniform float R;uniform vec3 L,c1,c2,O;${Bs}
void main(){float d=length(o)/R;float a=.5+.5*gn(vec3(d*38.,1.,2.))*1.6;a*=.6+.8*(.5+gn(vec3(d*9.,5.,1.)));a*=smoothstep(1.3,1.36,d)*smoothstep(2.35,2.2,d)*(1.-.85*exp(-pow((d-1.86)*34.,2.)));
 vec3 q=w-O;float al=dot(q,L);float sh=al<0.?smoothstep(.94,1.05,length(q-L*al)/R):1.;
 gl_FragColor=vec4(mix(c2,c1,.5+gn(vec3(d*20.,9.,3.)))*(.1+1.15*sh),clamp(a,0.,1.)*.82);}`}));return l.rotation.copy(s),r.rotation.set(s.x-1.5708,s.y,0),l.renderOrder=2,a.renderOrder=1,e.add(r,a,l),{group:e,time:n.time,theme(c){let h=Wc[c];n.c1.value.set(h.planet[0]),n.c2.value.set(h.planet[1]),n.c3.value.set(h.planet[2]),n.air.value.set(h.air)},settle(){e.updateMatrixWorld(!0),n.N.value.set(0,0,1).transformDirection(l.matrixWorld),n.O.value.setFromMatrixPosition(e.matrixWorld)}}}var zn=i=>[1,-1].map(i),Kt=(i,e,t,n,s=0,r=0,a=0)=>(i.applyMatrix4(new gt().compose(new Y(e,t,n),new Wt().setFromEuler(new un(s,r,a)),new Y(1,1,1))),i),ks=i=>Af(i.map(e=>{let t=e.index?e.toNonIndexed():e;for(let n of Object.keys(t.attributes))/^(position|normal|uv)$/.test(n)||t.deleteAttribute(n);return t})),Fp=(i,e,t)=>{let n=new On;return i.forEach((s,r)=>r?n.lineTo(...s):n.moveTo(...s)),n.closePath(),new hi(n,{depth:e,bevelEnabled:!0,bevelThickness:t,bevelSize:t,bevelSegments:3,curveSegments:10})},Pf=(i,e,t,n=24,s=!1)=>new Ti(i,e,t,n,1,s).rotateZ(-Math.PI/2);function ax(i){let e=document.createElement("canvas"),t=e.getContext("2d");e.width=e.height=256,t.fillStyle="#808080",t.fillRect(0,0,256,256);let n=i,s=()=>(n=n*16807%2147483647)/2147483647;for(let a=0;a<900;a++){let o=118+s()*24|0;t.fillStyle=`rgba(${o},${o},${o},.5)`,t.fillRect(s()*256,s()*256,1+s()*9,1)}t.strokeStyle="#303030",t.lineWidth=2;for(let a=0;a<15;a++){let o=(s()*16|0)*16,l=(s()*16|0)*16;t.strokeRect(o,l,16+(s()*5|0)*16,16+(s()*3|0)*16)}t.fillStyle="#404040";for(let a=0;a<60;a++)t.beginPath(),t.arc((s()*32|0)*8+4,(s()*32|0)*8+4,1.1,0,7),t.fill();let r=new is(e);return r.wrapS=r.wrapT=wi,r.anisotropy=8,r}var Ab={vertexShader:"varying vec2 u;varying vec3 o;void main(){u=uv;o=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}"};function If(){let i=new Jt,e=ax(7),t=new en({color:"#f1ecea",metalness:.25,roughness:.34,clearcoat:.8,clearcoatRoughness:.18,bumpMap:e,bumpScale:1.6}),n=new en({color:"#d8232f",metalness:.35,roughness:.3,clearcoat:1,clearcoatRoughness:.1,bumpMap:e,bumpScale:1.2}),s=new Ot({color:"#3a3c48",metalness:.9,roughness:.36}),r=new en({color:"#06283a",metalness:.2,roughness:.03,clearcoat:1,envMapIntensity:2.4,emissive:"#0a5a78",emissiveIntensity:.35}),a=new At({color:new Re(3.4,1.5,.5)}),o=new At({color:new Re(.5,2.6,3.4)}),l=(b,C=40)=>new Ps(b.map(y=>new Ae(y[1],y[0])),C).rotateZ(-Math.PI/2),c=l([[-18,0],[-18,4.6],[-16,5.8],[-8,7],[1,7.2],[9,6.3],[16,4.7],[20,3.5]]);c.scale(1,1.08,.8);let h=l([[19.6,3.6],[23,2.7],[26.5,1.5],[29,.4],[29.4,0]]);h.scale(1,1.08,.8);let f=l([[-12.4,6.5],[-12.4,6.95],[-9.6,7.2],[-9.6,6.8]]);f.scale(1,1.08,.82);let u=b=>{let C=Fp([[10,0],[-7,18.5],[-16,18.5],[-13,0]],1,.55);return b<0&&(C.scale(1,-1,1),C.index||p(C)),Kt(C,0,b*5,-1.6,b*-.1,0,0)},p=b=>{for(let C of Object.values(b.attributes))for(let y=0;y<C.count;y+=3)for(let x=0;x<C.itemSize;x++){let T=C.getComponent(y+1,x);C.setComponent(y+1,x,C.getComponent(y+2,x)),C.setComponent(y+2,x,T)}},m=b=>{let C=Fp([[3.4,7],[-4.6,16],[-7.6,16],[-.4,7]],.3,.12);return b<0&&(C.scale(1,-1,1),p(C)),Kt(C,0,b*5,.1,b*-.1,0,0)},v=b=>Kt(Fp([[-4,0],[-13,9],[-18,9],[-15,0]],.5,.25).rotateX(Math.PI/2),0,b*5.2+.3,3,b*-.34,0,0),d=(b,C,y=!0)=>{let x=new _t(b,C);return x.castShadow=x.receiveShadow=y,i.add(x),x};d(ks([c,...zn(b=>Kt(Pf(2.1,2.5,21,20),-4,b*24,-3.6)),...zn(m)]),t),d(ks([h,f,...zn(u),...zn(v)]),n),d(ks([...zn(b=>Kt(Pf(3.5,4.3,12,28),-15,b*8.4,.2)),...zn(b=>Kt(new xi(4,.7,10,28).rotateY(Math.PI/2),-21,b*8.4,.2)),...zn(b=>Kt(Pf(.9,1.1,11,12),11,b*24,-3.6)),...zn(b=>Kt(new yn(7,2.4,1.6),1,b*8,.6,b*-.3)),...zn(b=>Kt(Pf(1.1,1.1,9,10),5,b*6.6,-3)),Kt(new yn(6,5,2),-12,0,5),Kt(new yn(2,7,1),-15.5,0,5.4),Kt(new Ti(.25,.25,7,6).rotateX(Math.PI/2),-12,1.6,9)]),s);let _=new nn(1,36,24);_.scale(9.4,4.7,4.9),d(Kt(_,5.4,0,3.2),r),d(ks([Kt(new xi(1,.07,8,40).scale(9.7,5,6),5.4,0,3.7),Kt(new yn(.7,9,.7),2,0,7.4)]),s),d(ks(zn(b=>Kt(new Gr(3.3,24).rotateY(-Math.PI/2),-20.6,b*8.4,.2))),a,!1),d(ks([...zn(b=>Kt(new yn(5,.5,.4),-8,b*24,-1.1)),...zn(b=>Kt(new nn(.8,10,8),16.8,b*24,-3.6)),Kt(new yn(4,.6,.4),-3.5,0,5.9)]),o,!1);let w=new Dt({...Ab,uniforms:{time:{value:0},power:{value:0}},transparent:!0,depthWrite:!1,blending:ei,side:In,fragmentShader:"varying vec2 u;varying vec3 o;uniform float time,power;float h(float x){return fract(sin(x*91.7)*437.5);}void main(){float k=1.-u.y;float n=.75+.25*sin(k*38.-time*60.)*(1.-k)+.1*sin(time*97.+u.x*25.);float a=pow(1.-k,1.5)*smoothstep(0.,.05,k)*n;vec3 c=mix(vec3(4.5,1.1,.2),vec3(3.6,3.1,2.6),pow(1.-k,3.));gl_FragColor=vec4(c*a*(.35+power),1.);}"}),E=zn(b=>{let C=[];for(let y of[3.1,1.7]){let x=new rr(y,1,20,8,!0).translate(0,.5,0).rotateZ(Math.PI/2),T=new _t(x,w);T.position.set(-20.4,b*8.4,.2),T.userData.k=y>2?1:.6,i.add(T),C.push(T)}return C}).flat();return i.userData={jets:E,fire:w},i}function ox(){let i=new Jt,e=ax(31),t=new en({color:"#4f9c2c",metalness:.75,roughness:.3,clearcoat:.7,clearcoatRoughness:.2,bumpMap:e,bumpScale:2}),n=new Ot({color:"#1a2a20",metalness:.9,roughness:.35}),s=new At({color:new Re(5,.5,.3)}),r=new At({color:new Re(1.1,3.4,.5)}),a=new On;a.moveTo(0,17),a.quadraticCurveTo(18,16,40,-6),a.quadraticCurveTo(20,-4,13,-14),a.quadraticCurveTo(5,-9,0,-22),a.quadraticCurveTo(-5,-9,-13,-14),a.quadraticCurveTo(-20,-4,-40,-6),a.quadraticCurveTo(-18,16,0,17);let o=new hi(a,{depth:2,bevelEnabled:!0,bevelThickness:3,bevelSize:2,bevelOffset:-2,bevelSegments:6,curveSegments:20}),l=o.attributes.position;for(let u=0;u<l.count;u++)l.setZ(u,l.getZ(u)*(1-Math.abs(l.getX(u))/62)+Math.abs(l.getX(u))*-.16);o.computeVertexNormals();let c=(u,p)=>{let m=new _t(u,p);return m.castShadow=m.receiveShadow=p!==s&&p!==r,i.add(m),m};c(o,t);let h=new nn(1,32,20);h.scale(13,14,8),c(Kt(h,0,2,2),t),c(ks([...zn(u=>Kt(new nn(5.4,20,14),u*8.5,6,6)),...zn(u=>Kt(new Ti(.7,1,16,10),u*15,-7,1,0,0,u*.35)),Kt(new xi(11.5,1,10,48),0,1,6)]),n);let f=c(ks(zn(u=>Kt(new nn(3.9,18,12),u*8.9,6.4,8.4))),s);return c(ks([...zn(u=>Kt(new yn(17,.7,.6),u*22,2.5,-.2,0,u*.16,u*-.52)),Kt(new nn(2,14,10),0,-18,2)]),r),i.userData={eye:s},i}var Xc=new Y;function Ii(i,e,t,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Xc.copy(e),Xc[n]=0,Xc.normalize();let c=.5*a/(a+o),h=1-Xc.angleTo(i)/l;return Math.sign(Xc[t])===1?h*c:o/(a+o)+c+c*(1-h)}var Lf=class i extends yn{constructor(e=1,t=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new Y,c=new Y,h=new Y(e,t,n).divideScalar(2).subScalar(r),f=this.attributes.position.array,u=this.attributes.normal.array,p=this.attributes.uv.array,m=f.length/6,v=new Y,d=.5/a;for(let _=0,w=0;_<f.length;_+=3,w+=2)switch(l.fromArray(f,_),c.copy(l),c.x-=Math.sign(c.x)*d,c.y-=Math.sign(c.y)*d,c.z-=Math.sign(c.z)*d,c.normalize(),f[_+0]=h.x*Math.sign(l.x)+c.x*r,f[_+1]=h.y*Math.sign(l.y)+c.y*r,f[_+2]=h.z*Math.sign(l.z)+c.z*r,u[_+0]=c.x,u[_+1]=c.y,u[_+2]=c.z,Math.floor(_/m)){case 0:v.set(1,0,0),p[w+0]=Ii(v,c,"z","y",r,n),p[w+1]=1-Ii(v,c,"y","z",r,t);break;case 1:v.set(-1,0,0),p[w+0]=1-Ii(v,c,"z","y",r,n),p[w+1]=1-Ii(v,c,"y","z",r,t);break;case 2:v.set(0,1,0),p[w+0]=1-Ii(v,c,"x","z",r,e),p[w+1]=Ii(v,c,"z","x",r,n);break;case 3:v.set(0,-1,0),p[w+0]=1-Ii(v,c,"x","z",r,e),p[w+1]=1-Ii(v,c,"z","x",r,n);break;case 4:v.set(0,0,1),p[w+0]=1-Ii(v,c,"x","y",r,e),p[w+1]=1-Ii(v,c,"y","x",r,t);break;case 5:v.set(0,0,-1),p[w+0]=Ii(v,c,"x","y",r,e),p[w+1]=1-Ii(v,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var aa=Math.PI*2,Ln=(i,e,t)=>Math.max(0,Math.min(1,(i-e)/(t-e))),Dn=(i,e,t)=>Math.max(e,Math.min(t,i)),yi=(i,e,t)=>i+(e-i)*t,gr=i=>i*i*(3-2*i),be=(i=1,e=24)=>new nn(i,e,Math.ceil(e*.66)),it=(i,e,t,n=1,s=3)=>new Lf(i,e,t,s,Math.min(n,i/2.01,e/2.01,t/2.01)),Qt=(i,e,t)=>new yn(i,e,t),Pt=(i,e,t,n="y",s=20)=>{let r=new Ti(e,i,t,s);return n==="x"&&r.rotateZ(-Math.PI/2),n==="z"&&r.rotateX(Math.PI/2),r},Mn=(i,e,t="y",n=20)=>Pt(i,.001,e,t,n),kt=(i,e,t=40)=>new xi(i,e,10,t),dn=(i,e,t="y")=>{let n=new Cs(i,e,6,16);return t==="x"&&n.rotateZ(Math.PI/2),t==="z"&&n.rotateX(Math.PI/2),n},gs=(i,e=40)=>new Ps(i.map(t=>new Ae(...t)),e),Mi=i=>{let e=new On;return i(e),e},Nn=(i,e,t=1,n=12)=>new hi(i,{depth:Math.max(.01,e-t*2),bevelEnabled:t>0,bevelThickness:t,bevelSize:t,bevelOffset:-t,bevelSegments:3,curveSegments:n}).translate(0,0,t),Gs=(i,e,t=5)=>Mi(n=>{for(let s=0;s<t*2;s++){let r=s*Math.PI/t+Math.PI/2,a=s%2?e:i;n[s?"lineTo":"moveTo"](Math.cos(r)*a,Math.sin(r)*a)}n.closePath()});var Eb=new un,Cb=new Wt,Rb=new gt,Pb=new Y,Ib=new Y;function lx(i){if(!i.length)return null;let e=i.map(([t,n,s=[0,0,0],r=[0,0,0],a=1])=>{let o=t.index?t.toNonIndexed():t.clone(),l=Array.isArray(a)?a:[a,a,a];o.applyMatrix4(Rb.compose(Pb.set(...s),Cb.setFromEuler(Eb.set(...r)),Ib.set(...l))),l[0]*l[1]*l[2]<0&&Lb(o);for(let u of Object.keys(o.attributes))u!=="position"&&u!=="normal"&&u!=="uv"&&o.deleteAttribute(u);let c=Array.isArray(n)?new Re(...n):new Re(n),h=o.attributes.position.count,f=new Float32Array(h*3);for(let u=0;u<h;u++)f[u*3]=c.r,f[u*3+1]=c.g,f[u*3+2]=c.b;return o.setAttribute("color",new Lt(f,3)),o});return Af(e)}function Lb(i){for(let e of Object.values(i.attributes))for(let t=0;t<e.count;t+=3)for(let n=0;n<e.itemSize;n++){let s=e.getComponent(t+1,n);e.setComponent(t+1,n,e.getComponent(t+2,n)),e.setComponent(t+2,n,s)}}var Tt=i=>[1,-1].flatMap(e=>{let t=i(e);return Array.isArray(t[0])?t:[t]}),Xe=i=>({solid:lx(i.filter(e=>!Array.isArray(e[1]))),glow:lx(i.filter(e=>Array.isArray(e[1])))});function xs(i,e,t,n=2){let s=document.createElement("canvas"),r=s.getContext("2d");return s.width=Math.ceil(i*n),s.height=Math.ceil(e*n),r.scale(n,n),t(r),s}function cx(i,e){return xs(40,40,t=>{t.fillStyle="#fff",t.beginPath(),t.arc(20,20,19.4,0,7),t.fill(),t.fillStyle=e,t.beginPath(),t.arc(20,20,17.6,0,7),t.fill(),t.translate(20,20),t.fillStyle=t.strokeStyle="#140c20",t.lineWidth=3.4,t.lineCap=t.lineJoin="round",t.beginPath();let n=(...s)=>{s.forEach((r,a)=>a?t.lineTo(...r):t.moveTo(...r))};if(i==="triple"){for(let s of[-7,0,7])n([s*.5,8],[s,-9]);t.stroke()}else if(i==="shield")t.moveTo(0,-11),t.lineTo(9,-7),t.quadraticCurveTo(9,6,0,11),t.quadraticCurveTo(-9,6,-9,-7),t.fill();else if(i==="slow")n([-7,-10],[7,-10],[-7,10],[7,10]),t.closePath(),t.fill();else if(i==="life")t.moveTo(0,10),t.bezierCurveTo(-18,-2,-8,-13,0,-4),t.bezierCurveTo(8,-13,18,-2,0,10),t.fill();else if(i==="wide"||i==="big")n([-11,0],[11,0]),t.moveTo(-6,-5),n([-6,-5],[-11,0],[-6,5]),n([6,-5],[11,0],[6,5]),t.stroke();else if(i==="tiny")n([-12,0],[-4,0]),n([-8,-4],[-4,0],[-8,4]),n([12,0],[4,0]),n([8,-4],[4,0],[8,4]),t.stroke();else if(i==="multi"||i==="twin"){for(let[s,r]of i==="twin"?[[-5.5,0],[5.5,0]]:[[0,-6],[-6.5,5],[6.5,5]])t.moveTo(s+4.6,r),t.arc(s,r,4.6,0,7);t.fill()}else i==="fire"?(t.moveTo(0,-13),t.bezierCurveTo(3,-5,10,-2,8,6),t.bezierCurveTo(6,13,-6,13,-8,6),t.bezierCurveTo(-9,1,-5,-1,-5,-5),t.bezierCurveTo(-2,-4,-1,-7,0,-13),t.fill()):i==="bomb"?(t.arc(-1,3,8,0,7),t.fill(),t.beginPath(),t.moveTo(4,-4),t.quadraticCurveTo(7,-11,11,-8),t.stroke()):i==="speed"&&(t.moveTo(3,-12),t.lineTo(-7,2),t.lineTo(-1,2),t.lineTo(-3,12),t.lineTo(7,-3),t.lineTo(1,-3),t.closePath(),t.fill())},3)}var Df=[{dpr:2,msaa:4,shadow:2048,bloom:.5},{dpr:1.5,msaa:4,shadow:1024,bloom:.5},{dpr:1.25,msaa:2,shadow:1024,bloom:.4},{dpr:1,msaa:2,shadow:0,bloom:.33},{dpr:.8,msaa:0,shadow:0,bloom:.25}],Op=i=>{i.debug.onShaderError=(e,t,n,s)=>{i.userBroken=!0,console.warn("3D:",e.getProgramInfoLog(t),e.getShaderInfoLog(n),e.getShaderInfoLog(s))}},qn=()=>new Promise(i=>setTimeout(i)),qc=(i=0,e=0,t=0)=>new Y(i,e,t);function hx({canvas:i,w:e,h:t,phone:n,calm:s,tier:r=0},a={}){let o=a.far??900,l=[],c=new ra({canvas:i,antialias:!1,alpha:!1,stencil:!1,powerPreference:"high-performance"});c.toneMapping=a.tone??ur,c.toneMappingExposure=a.exposure??1,c.shadowMap.type=ls,c.info.autoReset=!1,Op(c);let h=new li,f=new rn(40,e/t,80,o+3200),u=new Xi("#fff",2.6),p=new Xi("#9fc0ff",.7),m=new Yr("#fff","#556",.5),v=[];h.add(u,u.target,p,m),u.position.set(-.5,.62,1),p.position.set(.8,-.5,.5);let d={T:Ji,scene:h,camera:f,renderer:c,sun:u,rim:p,sky:m,w:e,h:t,phone:n,calm:s,FAR:o,eye:a.eye??[0,0],sway:a.sway??.05,time:0,dt:0,X:se=>se-d.w/2,Y:se=>d.h/2-se},_=new Os(c),w=null;d.light=({top:se="#9fc4ff",side:le="#56608a",floor:oe="#2a2438",glow:me="#fff",power:Ie=.8,sun:ze="#fff2dc",bright:Ue=2.6,rim:Q="#9fc0ff",edge:et=.7}={})=>{let Ve=mt=>({value:new Re(mt)}),Oe=new _t(new nn(10,40,24),new Dt({side:fn,uniforms:{a:Ve(se),b:Ve(le),d:Ve(oe),g:Ve(me)},vertexShader:"varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 p;uniform vec3 a,b,d,g;float win(vec3 q,vec3 c,vec3 u,vec2 s){vec3 n=normalize(c),r=normalize(cross(u,n)),t=cross(n,r);float k=dot(q,n);if(k<=0.)return 0.;vec2 e=vec2(dot(q,r),dot(q,t))/k;vec2 f=smoothstep(s,s*.82,abs(e));return f.x*f.y;}void main(){vec3 q=normalize(p);float y=q.y*.5+q.z*.5;vec3 c=mix(b,a,smoothstep(-.05,.75,y));c=mix(c,d,smoothstep(.05,-.6,y));c+=g*(win(q,vec3(-.7,.7,.75),vec3(0.,1.,0.),vec2(.34,.22))*7.+win(q,vec3(.85,.35,.5),vec3(0.,1.,0.),vec2(.16,.4))*3.2+win(q,vec3(.1,-.8,.6),vec3(0.,0.,1.),vec2(.5,.07))*1.5);gl_FragColor=vec4(c,1.);}"})),Se=new li;Se.add(Oe),w?.dispose(),w=_.fromScene(Se,.015,.1,50),Oe.geometry.dispose(),Oe.material.dispose(),h.environment=w.texture,h.environmentIntensity=Ie*.62,u.color.set(ze),u.intensity=Ue*.74,p.color.set(Q),p.intensity=et,m.color.set(se),m.groundColor.set(oe)},d.shade=(se,le,oe,me,Ie=[-.5,.62,1])=>{let ze=(se+oe)/2,Ue=(le+me)/2,Q=Math.hypot(oe-se,me-le)/2*1.04,et=qc(...Ie).normalize();u.target.position.set(ze,Ue,0),u.position.set(ze,Ue,0).addScaledVector(et,Q*2),Object.assign(u.shadow.camera,{left:-Q,right:Q,top:Q,bottom:-Q,near:Q*.3,far:Q*4}),u.shadow.camera.updateProjectionMatrix(),u.shadow.bias=-4e-4,u.shadow.normalBias=Q/400,u.shadow.radius=3},d.shade(-e/2,-t/2,e/2,t/2,a.sunAt),d.paint=({rough:se=.45,metal:le=0,coat:oe=0,env:me=1,color:Ie="#fff",...ze}={})=>{let Ue=new(oe?en:Ot)({color:Ie,vertexColors:!0,roughness:se,metalness:le,envMapIntensity:me,...oe?{clearcoat:oe,clearcoatRoughness:.12}:{},...ze});return Ue.onBeforeCompile=Q=>{Q.vertexShader=Q.vertexShader.replace("#include <common>",`#include <common>
#ifdef USE_INSTANCING
attribute float aGlow;
#endif
varying float vGlow;`).replace("#include <begin_vertex>",`#include <begin_vertex>
#ifdef USE_INSTANCING
vGlow=aGlow;
#else
vGlow=0.;
#endif`),Q.fragmentShader=Q.fragmentShader.replace("#include <common>",`#include <common>
varying float vGlow;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=(diffuseColor.rgb*.8+.2)*vGlow;`)},Ue};let E=new At({vertexColors:!0}),b=new gt,C=new Wt,y=new un(0,0,0,"ZXY"),x=qc(),T=qc(),I=new Re("#fff"),M=(se,le)=>{se.clearUpdateRanges(),se.addUpdateRange(0,le*se.itemSize),se.needsUpdate=!0};d.pool=(se,le,oe,{cast:me=!0,take:Ie=!0,order:ze=0}={})=>{se.isBufferGeometry&&(se={solid:se,glow:null});let Ue=[];for(let[et,Ve]of[[se.solid,oe??(d.plain??=d.paint())],[se.glow,E]])if(et){!et.attributes.color&&Ve.vertexColors&&et.setAttribute("color",new Lt(new Float32Array(et.attributes.position.count*3).fill(1),3));let Oe=new ki(et,Ve,le);Oe.instanceMatrix.setUsage(Ri),Oe.instanceColor=new vn(new Float32Array(le*3).fill(1),3),Oe.instanceColor.setUsage(Ri),Oe.geometry.setAttribute("aGlow",Oe.userData.glow=new vn(new Float32Array(le),1)),Oe.frustumCulled=!1,Oe.castShadow=me&&Ve!==E,Oe.receiveShadow=Ie&&Ve!==E,Oe.renderOrder=ze,Oe.count=0,h.add(Oe),Ue.push(Oe)}let Q={list:Ue,n:0,max:le,begin(){return Q.n=0,Q},put(et,Ve,Oe=0,Se=0,mt=0,$e=0,rt=1,Z=rt,z=rt,ce=null,Fe=0){if(Q.n>=le)return-1;b.compose(x.set(et,Ve,Oe),C.setFromEuler(y.set(Se,mt,$e)),T.set(rt,Z,z));let Te=ce??I,Ge=Q.n++;for(let ke of Ue)ke.setMatrixAt(Ge,b),ke.instanceColor.setXYZ(Ge,Te.r,Te.g,Te.b),ke.userData.glow.setX(Ge,Fe);return Ge},end(){for(let et of Ue)et.count=Q.n,et.visible=Q.n>0,Q.n&&(M(et.instanceMatrix,Q.n),M(et.instanceColor,Q.n),M(et.userData.glow,Q.n))}};return Q},d.add=(se,le,oe=[0,0,0],{cast:me=!0,take:Ie=!0}={})=>{se.isBufferGeometry&&(se={solid:se});let ze=new Jt;for(let[Ue,Q]of[[se.solid,le??(d.plain??=d.paint())],[se.glow,E]])if(Ue){!Ue.attributes.color&&Q.vertexColors&&Ue.setAttribute("color",new Lt(new Float32Array(Ue.attributes.position.count*3).fill(1),3));let et=new _t(Ue,Q);et.castShadow=me&&Q!==E,et.receiveShadow=Ie,ze.add(et)}return ze.position.set(...oe),ze.rotation.order="ZXY",h.add(ze),ze},d.lamp=(se="#ffb060",le=220,oe=1.6)=>{let me=new Ls(se,0,le,oe);return h.add(me),me};let U={};d.tint=se=>U[se]??=new Re(se.length===9?se.slice(0,7):se),d.picture=(se,{mip:le=!0,loop:oe=!1}={})=>{let me=new is(se);return me.colorSpace=bn,me.anisotropy=8,me.generateMipmaps=le,le||(me.minFilter=$t),oe&&(me.wrapS=wi),me},d.sheet=(se,le,[oe,me,Ie,ze],{order:Ue=-10,grow:Q=1,loop:et=!1,bright:Ve=1,clear:Oe=!0,fade:Se=1}={})=>{let mt=(o-le)/o,$e=new _t(new Ft(1,1),new At({map:se.isTexture?se:d.picture(se,{loop:et}),color:new Re(Ve,Ve,Ve),transparent:Oe,opacity:Se,depthWrite:!1}));return $e.scale.set(Ie*mt*Q,ze*mt*Q,1),$e.position.set(d.eye[0]+(oe+Ie/2-d.w/2-d.eye[0])*mt,d.eye[1]+(d.h/2-me-ze/2-d.eye[1])*mt,le),$e.renderOrder=Ue,$e.frustumCulled=!1,h.add($e),$e},d.under=(se,le,oe,me=qc())=>{let Ie=(o-oe)/o;return me.set(d.eye[0]+(se-d.eye[0])*Ie,d.eye[1]+(le-d.eye[1])*Ie,oe)},d.atlas=(se,le,oe,{rough:me=.5,over:Ie=!0,round:ze=0}={})=>{let Ue=Math.max(1,Math.floor(4096/le)),Q=Math.ceil(se.length/Ue),et=document.createElement("canvas");et.width=Math.min(Ue,se.length)*le,et.height=Q*oe;let Ve=et.getContext("2d");se.forEach((mt,$e)=>Ve.drawImage(mt,$e%Ue*le,($e/Ue|0)*oe,le,oe));let Oe=d.picture(et),Se=Math.min(Ue,se.length);return{map:Oe,cells:se.length,box:mt=>[mt%Se/Se,1-((mt/Se|0)+1)/Q,1/Se,1/Q],dispose(){Oe.dispose()}}};let P=(se,le)=>(se.onBeforeCompile=oe=>{oe.vertexShader=oe.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aCell;attribute float aGlow;varying float vGlow;`+(le?"varying vec3 vFlat;varying vec4 vCell;":"")).replace("#include <uv_vertex>",le?`#include <uv_vertex>
vFlat=position;vCell=aCell;vGlow=aGlow;`:`#include <uv_vertex>
vMapUv=uv*aCell.zw+aCell.xy;vGlow=aGlow;`),oe.fragmentShader=oe.fragmentShader.replace("#include <common>",`#include <common>
varying float vGlow;`+(le?"varying vec3 vFlat;varying vec4 vCell;":"")),le&&(oe.fragmentShader=oe.fragmentShader.replace("#include <map_fragment>","vec2 fu=clamp(vFlat.xy*.5+.5,.004,.996);diffuseColor*=texture2D(map,fu*vCell.zw+vCell.xy);")),oe.fragmentShader=oe.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=diffuseColor.rgb*vGlow;`)},se.customProgramCacheKey=()=>"cell"+!!le,se);d.decals=(se,le,{rough:oe=.5,coat:me=0,geo:Ie=new Ft(1,1),flat:ze=!1,lift:Ue=!0,cast:Q=!1,clear:et=!0,order:Ve=1}={})=>{let Oe=P(new(me?en:Ot)({map:se.map,transparent:et,roughness:oe,...me?{clearcoat:me,clearcoatRoughness:.1}:{},depthWrite:!et,polygonOffset:Ue,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),ze),Se=d.pool(Ie,le,Oe,{cast:Q,order:Ve}),mt=new vn(new Float32Array(le*4),4);mt.setUsage(Ri),Se.list[0].geometry.setAttribute("aCell",mt);let $e=Se.put,rt=Se.end;return Se.atlas=se,Se.mat=Oe,Se.cell=(Z,...z)=>{let ce=$e(...z);return ce>=0&&mt.setXYZW(ce,...Se.atlas.box(Z)),ce},Se.end=()=>{rt(),Se.n&&M(mt,Se.n)},Se.use=Z=>{Se.atlas.dispose(),Se.atlas=Z,Oe.map=Z.map},Se};let k=n?420:900,X=new Ns;X.index=new Lt(new Uint16Array([0,1,2,2,1,3]),1),X.setAttribute("position",new Ke([-1,-1,0,1,-1,0,-1,1,0,1,1,0],3));let V=se=>{let le=new vn(new Float32Array(k*4),4);return le.setUsage(Ri),X.setAttribute(se,le),le},j=V("p"),q=V("s"),D=V("c");X.instanceCount=0;let F=0,J=new _t(X,new Dt({transparent:!0,depthWrite:!1,blending:jr,blendSrc:ea,blendDst:cr,blendEquation:Ei,vertexShader:"attribute vec4 p,s,c;varying vec2 u;varying vec4 k;varying vec2 q;void main(){u=position.xy;k=c;q=vec2(p.w,s.w);float a=cos(s.z),b=sin(s.z);vec2 d=position.xy*s.xy;gl_Position=projectionMatrix*viewMatrix*vec4(p.xyz+vec3(d.x*a-d.y*b,d.x*b+d.y*a,0.),1.);}",fragmentShader:"varying vec2 u;varying vec4 k;varying vec2 q;void main(){float d=length(u);if(d>1.)discard;if(q.x<.5){float f=exp(-d*d*4.2)*(1.-d);gl_FragColor=vec4((k.rgb*f*1.5+vec3(1.)*exp(-d*d*34.)*1.3)*k.a,0.);}else if(q.x>3.5){float f=pow(1.-d,2.2);gl_FragColor=vec4(k.rgb*f*k.a,0.);}else if(q.x<1.5){float f=exp(-u.y*u.y*9.)*pow(1.-abs(u.x),1.2);gl_FragColor=vec4((k.rgb*f*2.+vec3(1.)*pow(f,5.)*2.)*k.a,0.);}else if(q.x<2.5){float w=q.y,e=(d-(1.-w))/w;float f=exp(-e*e*7.)+.09*smoothstep(.1,1.,d)*(1.-smoothstep(.97,1.,d));gl_FragColor=vec4(k.rgb*f*1.9*k.a,0.);}else{float f=pow(1.-d,1.5);gl_FragColor=vec4(k.rgb*.45*f*k.a,f*k.a*.55);}}"}));J.frustumCulled=!1,J.renderOrder=20,h.add(J),d.spark=(se,le,oe,me,Ie,ze,Ue,Q,et,Ve=0)=>{if(F>=k)return;let Oe=F++*4;j.array[Oe]=le,j.array[Oe+1]=oe,j.array[Oe+2]=me,j.array[Oe+3]=se,q.array[Oe]=Ie,q.array[Oe+1]=ze,q.array[Oe+2]=Ue,q.array[Oe+3]=Ve,D.array[Oe]=Q.r,D.array[Oe+1]=Q.g,D.array[Oe+2]=Q.b,D.array[Oe+3]=et},d.halo=(se,le,oe,me,Ie,ze)=>d.spark(4,se,le,oe,me,me,0,d.tint(Ie),ze);let ne=new WeakMap,ae=se=>{let le=ne.get(se);return le||ne.set(se,le={vz:Math.random()*2-1,a:Math.random()*6,b:Math.random()*6}),le};d.soul=ae;let pe=null,ee=null;d.effects=(se,le=14)=>{if(se){pe??=d.pool(new Vi(1,0),n?90:220,d.paint({rough:.5,metal:.1})),ee??=[d.lamp("#ffb060",340),d.lamp("#ffb060",340)],pe.begin();for(let oe of se.list){let me=ae(oe),Ie=1-oe.age/oe.life,ze=d.X(oe.x),Ue=d.Y(oe.y),Q=le+Math.abs(me.vz)*oe.age*(60+Math.hypot(oe.vx,oe.vy)*.5),et=d.tint(oe.color);if(oe.kind==="streak"){let Ve=Math.hypot(oe.vx,oe.vy)*.06+oe.r;d.spark(1,ze,Ue,Q,Ve,oe.r*.7,Math.atan2(-oe.vy,oe.vx),et,Math.min(1,Ie*1.6))}else if(oe.kind==="smoke")d.spark(3,ze,Ue,Q*.6,oe.r*1.25,oe.r*1.25,0,et,Ie*.8);else if(oe.kind==="glow"){let Ve=oe.r*(.5+Ie)*1.7;d.spark(0,ze,Ue,Q,Ve,Ve,0,et,Math.min(1,Ie*1.6))}else{let Ve=oe.r*.66*Math.min(1,Ie*2.4),Oe=oe.kind==="bit"||oe.kind==="pic"?.16:1;pe.put(ze,Ue,Q,me.a+oe.a,me.b+oe.a*.7,oe.a,Ve,Ve,Ve*Oe,oe.kind==="pic"?I:et)}}pe.end();for(let oe of ee)oe.intensity=0;for(let oe of se.rings){let me=oe.age/oe.life,Ie=oe.size*(1-(1-me)**3);d.spark(2,d.X(oe.x),d.Y(oe.y),le+4,Ie*1.1,Ie*1.1,0,d.tint(oe.color),(1-me)*.9,Math.min(.9,.12+(1-me)*.3))}se.rings.slice(-2).forEach((oe,me)=>{let Ie=1-oe.age/oe.life;ee[me].position.set(d.X(oe.x),d.Y(oe.y),50),ee[me].color.copy(d.tint(oe.color)),ee[me].intensity=Ie*Ie*oe.size*14})}},d.gifts=se=>{let le=new en({transparent:!0,opacity:.1,roughness:.05,clearcoat:1,envMapIntensity:1.3,depthWrite:!1}),oe=Object.fromEntries(Object.keys(se).map(Ie=>[Ie,d.picture(cx(Ie,se[Ie]))])),me=Array.from({length:8},()=>{let Ie=new Jt,ze=new _t(be(17,32),le),Ue=new _t(new Ft(27,27),new At({alphaTest:.5,color:new Re(1.15,1.15,1.15),map:Object.values(oe)[0]})),Q=new _t(kt(20,1.1,56),new Ot({metalness:1,roughness:.2}));return ze.renderOrder=4,Q.castShadow=!0,Ie.add(Ue,ze,Q),Ie.userData={i:Ue,h1:Q},Ie.visible=!1,h.add(Ie),Ie});return{begin(){for(let Ie of me)Ie.visible=!1;this.n=0},put(Ie,ze,Ue,Q=24,et=1){let Ve=me[this.n++];if(!Ve)return;let Oe=d.time,Se=d.tint(se[Ie]);Ve.visible=!0,Ve.position.set(ze,Ue,Q+Math.sin(Oe*2.4+ze)*3),Ve.scale.setScalar(et),Ve.userData.i.material.map=oe[Ie],Ve.userData.h1.material.color.copy(Se),Ve.userData.h1.material.emissive.copy(Se).multiplyScalar(.6),Ve.userData.h1.rotation.set(Oe*1.3+ze,Oe*1.9,0),d.spark(4,ze,Ue,Q-18,50*et,50*et,0,Se,.7)}}};let Me=new Dt({transparent:!0,depthWrite:!1,blending:ei,uniforms:{time:{value:0},tint:{value:new Re("#6fe9ff")}},vertexShader:"varying vec3 n,v,o;void main(){o=position;n=normalize(normalMatrix*normal);vec4 q=modelViewMatrix*vec4(position,1.);v=normalize(-q.xyz);gl_Position=projectionMatrix*q;}",fragmentShader:"varying vec3 n,v,o;uniform float time;uniform vec3 tint;float hex(vec2 p){p*=vec2(1.1547,1.);vec2 r=vec2(1.,1.7320508),h=r*.5,a=mod(p,r)-h,b=mod(p-h,r)-h;vec2 g=abs(dot(a,a)<dot(b,b)?a:b);return .5-max(dot(g,normalize(vec2(1.,1.7320508))),g.x);}void main(){float f=pow(1.-max(0.,dot(normalize(n),v)),2.4);vec3 q=normalize(o);float e=1.-smoothstep(.0,.07,hex(vec2(atan(q.y,q.x)*3.82,q.z*5.5)));float w=pow(.5+.5*sin(q.y*3.+q.x*2.-time*3.2),10.);gl_FragColor=vec4(tint*(f*1.7+e*(.1+.75*w+f*.8)+.03),1.);}"}),De=null;d.shell=(se,le=0,oe=0,me=0,Ie=33,ze="#6fe9ff")=>{if(!De){if(!se)return;De=new _t(be(1,48),Me),De.renderOrder=5,h.add(De)}De.visible=se,se&&(De.position.set(le,oe,me),De.scale.setScalar(Ie),De.rotation.set(d.time*.5,d.time*.7,0),Me.uniforms.tint.value.copy(d.tint(ze)))},d.water=({x:se,y:le,w:oe,h:me,z:Ie=0,deep:ze="#0a4a78",light:Ue="#3fc6e8",foam:Q="#dffcff",scale:et=1,flow:Ve=[0,0]})=>{let Oe={time:{value:0},a:{value:new Re(ze)},b:{value:new Re(Ue)},c:{value:new Re(Q)},L:{value:qc(-.45,.6,.66).normalize()},dim:{value:1},go:{value:new Ae(...Ve)},s:{value:et}};v.push(Oe.time);let Se=new _t(new Ft(oe,me),new Dt({uniforms:Oe,vertexShader:"varying vec3 w,l;varying mat3 mm;void main(){vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;l=position;mm=mat3(modelMatrix);gl_Position=projectionMatrix*viewMatrix*q;}",fragmentShader:`varying vec3 w,l;varying mat3 mm;uniform float time,dim,s;uniform vec3 a,b,c,L;uniform vec2 go;${Bs}
float hh(vec2 p){p+=go*time;return gn(vec3(p*.021*s,time*.35))*1.+gn(vec3(p*.05*s+4.,time*.6))*.5+gn(vec3(p*.11*s,time*.9))*.22;}
void main(){vec2 p=l.xy;float e=1.5,h0=hh(p);vec3 n=normalize(mm*vec3(h0-hh(p+vec2(e,0.)),h0-hh(p+vec2(0.,e)),e*.085));vec3 v=normalize(cameraPosition-w);
vec3 k=mix(a,b,smoothstep(-.7,.9,h0));float f=pow(1.-max(0.,dot(n,v)),3.);k=mix(k,b*1.35,f*.7);float sp=pow(max(0.,dot(reflect(-L,n),v)),70.);k+=c*sp*1.5;float ca=1.-abs(gn(vec3((p+go*time)*.032*s+h0*.5,time*.5)))*5.;k+=b*pow(max(0.,ca),3.)*.35;gl_FragColor=vec4(k*dim,1.);}`}));return Se.position.set(se,le,Ie),h.add(Se),Se.userData.U=Oe,Se},d.sky3=(se,le=-1400,oe=1024,me={})=>{let Ie=new Xt(oe,Math.round(oe*t/e),{type:tn,depthBuffer:!1}),ze=new li,Ue=new _t(new Ft(2,2),new Dt({uniforms:me,depthTest:!1,vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 u;const float R=${(e/t).toFixed(4)};${Bs}${se}`}));Ue.frustumCulled=!1,ze.add(Ue);let Q=new Wi,et=d.sheet(Ie.texture,le,[0,0,e,t],{grow:1.3,clear:!1}),Ve=et.userData.paint=()=>{let Oe=c.getRenderTarget();c.setRenderTarget(Ie),c.render(ze,Q),c.setRenderTarget(Oe)};return l.push(Ie,Ue.material,Ue.geometry),Ve(),et},d.drop=se=>{h.remove(se),se.geometry.dispose(),se.material.map?.dispose(),se.material.dispose()};let Ce=null,ie=null,Ee=null,qe=null,Be=null,Ze=[1,1],Je=0,ve=0,Ne=0,fe={uniforms:{tDiffuse:{value:null},hit:{value:0},dark:{value:a.dark??.55},time:{value:0}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"varying vec2 u;uniform sampler2D tDiffuse;uniform float hit,time,dark;void main(){vec2 d=u-.5;float r=dot(d,d);vec2 o=d*r*hit*.05;vec3 c=hit>.01?vec3(texture2D(tDiffuse,u+o).r,texture2D(tDiffuse,u).g,texture2D(tDiffuse,u-o).b):texture2D(tDiffuse,u).rgb;c*=1.-r*dark;c+=(fract(sin(dot(u+fract(time),vec2(12.9898,78.233)))*43758.5453)-.5)*.006;gl_FragColor=vec4(c,1.);}"};return d.setTier=se=>{r=Dn(se,0,Df.length-1),Be=Df[r];let le=Be.shadow&&!(n&&r>2);(c.shadowMap.enabled!==!!le||u.castShadow!==!!le)&&(c.shadowMap.enabled=u.castShadow=!!le,h.traverse(oe=>{oe.material&&(oe.material.needsUpdate=!0)})),le&&(u.shadow.mapSize.set(Be.shadow,Be.shadow),u.shadow.map?.dispose(),u.shadow.map=null),Ce?.dispose(),ie?.dispose(),Ee?.dispose(),qe?.dispose(),Ce=new Co(c,new Xt(4,4,{type:tn,samples:Be.msaa})),Ce.addPass(new Ro(h,f)),Ce.addPass(ie=new mr(new Ae(4,4),a.bloom??.26,.45,1.12)),Ce.addPass(Ee=new pr(fe)),Ce.addPass(qe=new Po),d.resize(...Ze)},d.resize=(se,le)=>{if(!(se>=1&&le>=1)||(Ze=[se,le],!Ce))return;let oe=Math.min(Be.dpr,devicePixelRatio||1);c.setPixelRatio(oe),c.setSize(se,le,!1),Ce.setPixelRatio(oe),Ce.setSize(se,le),ie.setSize(se*oe*Be.bloom,le*oe*Be.bloom)},d.look=(se,le,oe=0)=>{let me=s?1:1-Math.exp(-d.dt*2.4),Ie=s?0:se*d.w*d.sway*2+Math.sin(d.time*.3)*d.w*.006,ze=s?0:le*d.h*d.sway*2+Math.cos(d.time*.37)*d.h*.006;Je+=(Ie-Je)*me,ve+=(ze-ve)*me;let Ue=oe*1.5,Q=Ue?(Math.random()-.5)*Ue:0,et=Ue?(Math.random()-.5)*Ue:0,Ve=d.eye[0]+Je,Oe=d.eye[1]+ve,Se=f.near/o,mt=1-Ue*.002,$e=d.w/2*mt,rt=d.h/2*mt;f.position.set(Ve,Oe,o),f.projectionMatrix.makePerspective((-$e-Ve+Q)*Se,($e-Ve+Q)*Se,(rt-Oe+et)*Se,(-rt-Oe+et)*Se,f.near,f.far),f.projectionMatrixInverse.copy(f.projectionMatrix).invert(),f.updateMatrixWorld(),Ne=Math.max(oe*.06,Ne-d.dt*2)},d.begin=se=>{d.dt=Dn(se-d.time,0,.05),d.time=se,F=0},d.finish=()=>{for(let se of v)se.value=d.time;if(Me.uniforms.time.value=d.time,Ee.uniforms.time.value=d.time,Ee.uniforms.hit.value=Ne,X.instanceCount=F,F)for(let se of[j,q,D])M(se,F);J.visible=F>0,c.info.reset(),Ce.render(d.dt)},d.warm=async()=>{let se=[];h.traverse(oe=>{oe.visible||(se.push(oe),oe.visible=!0)}),c.setRenderTarget(Ce.renderTarget1);let le;try{le=c.compileAsync(h,f)}finally{c.setRenderTarget(null),se.forEach(oe=>oe.visible=!1)}await le},d.dispose=()=>{Ce?.dispose(),ie?.dispose(),Ee?.dispose(),qe?.dispose(),l.forEach(se=>se.dispose()),w?.dispose(),_.dispose(),h.traverse(se=>{se.geometry?.dispose(),se.material&&(se.material.map?.dispose(),se.material.dispose())}),c.dispose()},Object.defineProperty(d,"tier",{get:()=>r}),d.start=()=>{d.setTier(r)},d}var Bp=[{dpr:2,msaa:4,shadow:2048,bloom:.5},{dpr:1.5,msaa:4,shadow:1024,bloom:.5},{dpr:1.25,msaa:2,shadow:0,bloom:.4},{dpr:1,msaa:2,shadow:0,bloom:.33},{dpr:.8,msaa:0,shadow:0,bloom:.25}],Yc=()=>new Promise(i=>setTimeout(i)),Nf=(i,e,t)=>new Y(i,e,t),oa=(i,e,t)=>Math.max(e,Math.min(t,i)),ui=620;async function ux({canvas:i,W:e,H:t,phone:n,calm:s,art:r,colors:a,tier:o=0}){let l=new ra({canvas:i,antialias:!1,alpha:!1,stencil:!1,powerPreference:"high-performance"});l.toneMapping=hr,l.toneMappingExposure=1.12,l.shadowMap.type=ls,l.info.autoReset=!1,Op(l);let c=new li,h=new rn(40,e/t,60,3200),f=[l];c.fog=new Br("#000",ui+60,ui+860);let u=new Xi("#fff",3.6);u.position.set(-420,380,330),c.add(u,u.target),u.shadow.bias=-6e-4,u.shadow.normalBias=1.2,Object.assign(u.shadow.camera,{left:-e*.62,right:e*.62,top:t*.72,bottom:-t*.72,near:60,far:1300});let p=new Xi("#fff",1.7);p.position.set(380,-260,-120),c.add(p);let m=(K,ue)=>{let ye=new Ls(K,0,ue,1.6);return ye.position.z=26,c.add(ye),ye},v=m("#ff8a3c",170),d=m("#ffc070",210),_=[m("#ffb060",420),m("#ffb060",420)],w=m("#8dff3c",240),E=sx(l,n?1280:2560),b=new _t(new Ft(1,1),new At({map:E.texture,fog:!1,depthWrite:!1}));b.position.z=-1500,b.renderOrder=-10,c.add(b);{let K=(ui+1500)/ui*1.16;b.scale.set(e*K,t*K,1)}await Yc();let C=rx(e>t?205:190);c.add(C.group);let y=new Dt({transparent:!0,depthWrite:!1,blending:ei,uniforms:{time:{value:0},px:{value:1}},vertexShader:"attribute vec4 a;attribute vec3 tint;uniform float time,px;varying vec3 c;varying float big;void main(){vec4 q=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*q;big=step(2.6,a.x);gl_PointSize=px*a.x*(big>.5?6.:1.9);c=tint*(.55+.45*sin(time*a.y+a.z))*(big>.5?1.7:1.3);}",fragmentShader:"varying vec3 c;varying float big;void main(){vec2 p=gl_PointCoord*2.-1.;float d=length(p),s=exp(-d*d*(big>.5?28.:5.));if(big>.5)s+=.55*exp(-abs(p.x)*26.)*max(0.,1.-abs(p.y))*max(0.,1.-abs(p.y))+.55*exp(-abs(p.y)*26.)*max(0.,1.-abs(p.x))*max(0.,1.-abs(p.x));gl_FragColor=vec4(c*s*smoothstep(1.,.7,d),1.);}"});{let K=Hc(5),ue=n?420:1100,ye=[],Pe=[],We=[];for(let vt=0;vt<ue;vt++){let lt=-1120-K()*330,Ye=(ui-lt)/ui*1.2;ye.push((K()-.5)*e*Ye,(K()-.5)*t*Ye,lt),Pe.push(vt%46?.6+K()**3*1.9:3.2+K()*2,.6+K()*3,K()*6.3,0);let pt=[[1,1,1],[.72,.85,1],[1,.84,.66]][K()*3|0];We.push(...pt)}let ut=new yt;ut.setAttribute("position",new Ke(ye,3)),ut.setAttribute("a",new Ke(Pe,4)),ut.setAttribute("tint",new Ke(We,3));let Le=new zr(ut,y);Le.frustumCulled=!1,c.add(Le)}let x=[0,1,2].map(K=>nx(K,n?3:5)),T=[],I=[];for(let K=0;K<3;K++)for(let ue=0;ue<4;ue++){await Yc();let ye=Rf(Cf(K,K*40+ue*11+1,n?15:27),x[K],40);ye.castShadow=ye.receiveShadow=!0,(T[K]??=[])[ue]=ye,c.add(ye)}for(let K=0;K<3;K++){await Yc();let ue=Rf(Cf(0,200+K*7,n?6:11),x[0],24);I.push(ue),c.add(ue)}let M=(()=>{let K=Hc(77);return Array.from({length:n?18:40},(ue,ye)=>({f:ye%3,x:K()-.5,y:K()-.5,z:-400-K()*230,s:6+K()**2*30,v:.002+K()*.006,w:Nf(K()-.5,K()-.5,K()-.5).normalize(),q:K()*6.3,spin:(K()-.5)*.7,seed:K()}))})(),U=Cf(1,9,1),P=Rf(U,new Ot({roughness:.55,metalness:.25}),n?90:220);P.instanceColor=new vn(new Float32Array(P.instanceMatrix.count*3),3),P.castShadow=!n,c.add(P),await Yc();let k=[If()];for(let K=0;K<3;K++){let ue=k[0].clone(!0);ue.userData={jets:ue.children.filter(ye=>ye.material===k[0].userData.fire),fire:k[0].userData.fire},k.push(ue)}k.forEach(K=>{K.visible=!1,K.rotation.order="ZXY",c.add(K)});let X=ox();X.visible=!1,c.add(X);let V=new Dt({transparent:!0,depthWrite:!1,blending:ei,uniforms:{time:{value:0},tint:{value:new Re("#6fe9ff")},mode:{value:0}},vertexShader:"varying vec3 n,v,o;void main(){o=position;n=normalize(normalMatrix*normal);vec4 q=modelViewMatrix*vec4(position,1.);v=normalize(-q.xyz);gl_Position=projectionMatrix*q;}",fragmentShader:`varying vec3 n,v,o;uniform float time,mode;uniform vec3 tint;
float hex(vec2 p){p*=vec2(1.1547,1.);p.x+=.0;vec2 r=vec2(1.,1.7320508),h=r*.5,a=mod(p,r)-h,b=mod(p-h,r)-h;vec2 g=dot(a,a)<dot(b,b)?a:b;g=abs(g);return .5-max(dot(g,normalize(vec2(1.,1.7320508))),g.x);}
void main(){float f=pow(1.-max(0.,dot(normalize(n),v)),2.4);vec3 q=normalize(o);float e=1.-smoothstep(.0,.07,hex(vec2(atan(q.y,q.x)*3.82,q.z*5.5)));float sweep=pow(.5+.5*sin(q.y*3.+q.x*2.-time*3.2),10.);
 vec3 c=tint*(f*1.7+e*(.1+.75*sweep+f*.8)*mode+.03);gl_FragColor=vec4(c*(mode>.5?1.:.55+.45*sin(time*24.)),1.);}`}),j=Array.from({length:4},()=>{let K=new _t(new nn(33,48,32),V);return K.visible=!1,c.add(K),K}),q=(K,ue,ye)=>{let Pe=new ki(K,ue,ye);return Pe.frustumCulled=!1,Pe.count=0,c.add(Pe),Pe},D=q(new Cs(1.7,17,4,10).rotateZ(Math.PI/2),new At({color:new Re(6,3.4,1.3)}),64),F=q(new Vi(5,3),new At({color:new Re(2.2,5,1)}),24),J=new en({color:"#fff",transparent:!0,opacity:.07,roughness:.05,metalness:0,clearcoat:1,envMapIntensity:2.2,depthWrite:!1}),ne=Array.from({length:4},()=>{let K=new Jt,ue=new _t(new nn(17,40,28),J),ye=new _t(new Ft(27,27),new At({alphaTest:.5,color:new Re(1.5,1.5,1.5)})),Pe=new _t(new xi(20,1.1,10,60),new Ot({metalness:1,roughness:.2}));return ye.renderOrder=3,ue.renderOrder=4,K.add(ye,ue,Pe),K.userData={icon:ye,hoop:Pe},K.visible=!1,c.add(K),K}),ae={};for(let K of Object.keys(r))ae[K]=new is(r[K]),ae[K].colorSpace=bn;let pe=n?420:900,ee=new Ns;ee.index=new Lt(new Uint16Array([0,1,2,2,1,3]),1),ee.setAttribute("position",new Ke([-1,-1,0,1,-1,0,-1,1,0,1,1,0],3));let Me=(K,ue)=>{let ye=new vn(new Float32Array(pe*ue),ue);return ye.setUsage(Ri),ee.setAttribute(K,ye),ye},De=Me("p",4),Ce=Me("s",4),ie=Me("c",4);ee.instanceCount=0;let Ee=new _t(ee,new Dt({transparent:!0,depthWrite:!1,blending:jr,blendSrc:ea,blendDst:cr,blendEquation:Ei,vertexShader:"attribute vec4 p,s,c;varying vec2 u;varying vec4 k;varying vec2 q;void main(){u=position.xy;k=c;q=vec2(p.w,s.w);float a=cos(s.z),b=sin(s.z);vec2 d=position.xy*s.xy;gl_Position=projectionMatrix*viewMatrix*vec4(p.xyz+vec3(d.x*a-d.y*b,d.x*b+d.y*a,0.),1.);}",fragmentShader:"varying vec2 u;varying vec4 k;varying vec2 q;void main(){float d=length(u);if(d>1.)discard;if(q.x<.5){float f=exp(-d*d*4.2)*(1.-d);gl_FragColor=vec4((k.rgb*f*1.5+vec3(1.)*exp(-d*d*34.)*1.3)*k.a,0.);}else if(q.x>3.5){float f=pow(1.-d,2.2);gl_FragColor=vec4(k.rgb*f*k.a,0.);}else if(q.x<1.5){float f=exp(-u.y*u.y*9.)*pow(1.-abs(u.x),1.2);gl_FragColor=vec4((k.rgb*f*2.+vec3(1.)*pow(f,5.)*2.)*k.a,0.);}else if(q.x<2.5){float w=q.y,e=(d-(1.-w))/w;float f=exp(-e*e*7.)+.09*smoothstep(.1,1.,d)*(1.-smoothstep(.97,1.,d));gl_FragColor=vec4(k.rgb*f*1.9*k.a,0.);}else{float f=pow(1.-d,1.5);gl_FragColor=vec4(k.rgb*.35*f*k.a,f*k.a*.55);}}"}));Ee.frustumCulled=!1,Ee.renderOrder=6,c.add(Ee);let qe=null,Be=null,Ze=null,Je=[1,1],ve={uniforms:{tDiffuse:{value:null},slow:{value:0},hit:{value:0},time:{value:0}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"varying vec2 u;uniform sampler2D tDiffuse;uniform float slow,hit,time;void main(){vec2 d=u-.5;float r=dot(d,d);vec2 o=d*r*(.006+hit*.05+slow*.012);vec3 c=vec3(texture2D(tDiffuse,u+o).r,texture2D(tDiffuse,u).g,texture2D(tDiffuse,u-o).b);c=mix(c,vec3(dot(c,vec3(.3,.55,.15)))*vec3(.72,.55,1.25)*1.15,slow*.3);c*=1.-r*.75;c+=(fract(sin(dot(u+fract(time),vec2(12.9898,78.233)))*43758.5453)-.5)*.006;gl_FragColor=vec4(c,1.);}"},Ne,fe;function se(K){o=oa(K,0,Bp.length-1),Ze=Bp[o];let ue=Ze.shadow&&!n;(l.shadowMap.enabled!==!!ue||u.castShadow!==!!ue)&&(l.shadowMap.enabled=u.castShadow=!!ue,c.traverse(ye=>{ye.material&&(ye.material.needsUpdate=!0)})),ue&&(u.shadow.mapSize.set(Ze.shadow,Ze.shadow),u.shadow.map?.dispose(),u.shadow.map=null),qe?.dispose(),Be?.dispose(),Ne?.dispose(),fe?.dispose(),qe=new Co(l,new Xt(4,4,{type:tn,samples:Ze.msaa})),qe.addPass(new Ro(c,h)),qe.addPass(Be=new mr(new Ae(4,4),.46,.5,1.05)),qe.addPass(Ne=new pr(ve)),qe.addPass(fe=new Po),le(...Je)}function le(K,ue){if(!(K>=1&&ue>=1)||(Je=[K,ue],!qe))return;let ye=Math.min(Ze.dpr,devicePixelRatio||1);l.setPixelRatio(ye),l.setSize(K,ue,!1),qe.setPixelRatio(ye),qe.setSize(K,ue),Be.setSize(K*ye*Ze.bloom,ue*ye*Ze.bloom),y.uniforms.px.value=ue*ye/t*(e>t?1:.8)}let oe=new gt,me=new Wt,Ie=new Wt,ze=Nf(0,0,0),Ue=Nf(1,1,1),Q=new Re,et=new WeakMap,Ve={},Oe=K=>Ve[K]??=new Re(K.length===9?K.slice(0,7):K),Se=K=>{let ue=et.get(K);return ue||et.set(K,ue={w:Nf(Math.random()-.5,Math.random()-.5,(Math.random()-.5)*.6).normalize(),q:new Wt().setFromEuler(new un(Math.random()*6,Math.random()*6,Math.random()*6)),seed:Math.random(),vz:Math.random()*2-1,born:ce}),ue},mt=-1,$e=0,rt=0,Z=0,z=0,ce=0,Fe=0,Te=0,Ge=0,ke=K=>K-e/2,xe=K=>t/2-K;function ge(K,ue,ye,Pe,We,ut,Le,vt,lt,Ye=0){if(Te>=pe)return;let pt=Te++*4;De.array[pt]=ue,De.array[pt+1]=ye,De.array[pt+2]=Pe,De.array[pt+3]=K,Ce.array[pt]=We,Ce.array[pt+1]=ut,Ce.array[pt+2]=Le,Ce.array[pt+3]=Ye,ie.array[pt]=vt.r,ie.array[pt+1]=vt.g,ie.array[pt+2]=vt.b,ie.array[pt+3]=lt}function He(K,ue,ye){for(let Pe of K.x<ue?[0,e]:K.x>e-ue?[0,-e]:[0])for(let We of K.y<ue?[0,t]:K.y>t-ue?[0,-t]:[0])ye(ke(K.x+Pe),xe(K.y+We))}function ot(K,ue,ye){let Pe=ye.time,We=oa(Pe-Fe,0,.05);Fe=Pe,ce=Pe,Te=0;let ut=Math.floor((K.level-1)/3)%3;ut!==mt&&te(ut);let Le=s?1:1-Math.exp(-We*2.2),vt=s?0:ke(K.x)*.3+Math.sin(Pe*.13)*14,lt=s?0:xe(K.y)*.3+Math.cos(Pe*.17)*10;$e+=(vt-$e)*Le,rt+=(lt-rt)*Le;let Ye=ye.shake*1.5,pt=Ye?(Math.random()-.5)*Ye:0,sn=Ye?(Math.random()-.5)*Ye:0,ii=h.near,xr=ii/ui,Hs=1-Ye*.002;h.position.set($e,rt,ui),h.projectionMatrix.makePerspective((-e/2*Hs-$e+pt)*xr,(e/2*Hs-$e+pt)*xr,(t/2*Hs-rt+sn)*xr,(-t/2*Hs-rt+sn)*xr,ii,h.far),h.projectionMatrixInverse.copy(h.projectionMatrix).invert(),h.updateMatrixWorld(),b.position.x=$e*.72,b.position.y=rt*.72,y.uniforms.time.value=C.time.value=V.uniforms.time.value=ve.uniforms.time.value=k[0].userData.fire.uniforms.time.value=Pe,Ne&&(Ne.uniforms.time.value=Pe,Ne.uniforms.slow.value=oa(K.slow,0,1),Ge=Math.max(ye.shake*.06,Ge-We*2),Ne.uniforms.hit.value=Ge),x.forEach(we=>we.userData.time.value=Pe);for(let we of T)for(let Mt of we)Mt.count=0;let $c=(we,Mt,Ct,si,Cn,on,mn,Yn)=>{we.count>=we.instanceMatrix.count||(me.setFromAxisAngle(Yn.w,mn).multiply(Yn.q),we.setMatrixAt(we.count,oe.compose(ze.set(Ct,si,Cn),me,Ue.setScalar(on))),we.userData.seed.array[we.count++]=Yn.seed)};for(let we of K.rocks){let Mt=Se(we),Ct=s?1:oa((Pe-Mt.born)*5,.35,1),si=Oe(a[we.kind][0]);He(we,we.r*1.2,(Cn,on)=>{$c(T[we.kind][we.shape],we,Cn,on,0,we.r*1.08*Ct,s?0:we.a*1.6,Mt),we.kind===2&&ge(4,Cn,on,-we.r,we.r*2.3,we.r*2.3,0,si,.55+.1*Math.sin(Pe*3+Mt.seed*9))})}for(let we of T)for(let Mt of we)Mt.visible=Mt.count>0,Mt.instanceMatrix.needsUpdate=Mt.userData.seed.needsUpdate=!0;I.forEach(we=>we.count=0);for(let we of M){let Mt=(ui-we.z)/ui*1.35;ze.set(0,0,0),$c(I[we.f],we,((we.x+Pe*we.v+1.5)%1-.5)*e*Mt,we.y*t*Mt,we.z,we.s,we.q+Pe*we.spin,we.soul??={w:we.w,q:new Wt,seed:we.seed})}I.forEach(we=>we.instanceMatrix.needsUpdate=we.userData.seed.needsUpdate=!0);let Kc=Math.atan2(Math.sin(K.a-z),Math.cos(K.a-z));z=K.a,Z+=(oa(We?Kc/We*.13:0,-1,1)-Z)*(1-Math.exp(-We*9)),k.forEach(we=>we.visible=!1),j.forEach(we=>we.visible=!1);let la=0;K.over||He(K,36,(we,Mt)=>{let Ct=k[la];Ct.visible=!0,Ct.position.set(we,Mt,0),Ct.rotation.set(Z,s?0:-K.thrust*.1,-K.a),Ct.scale.setScalar(1.14);let si=(9+K.thrust*34)*(s?1:.88+Math.random()*.24);for(let mn of Ct.userData.jets)mn.scale.set(si*mn.userData.k,1,1);if(K.shield||K.safe>0){let mn=j[la];mn.visible=!0,mn.position.set(we,Mt,0),mn.rotation.set(Pe*.5,Pe*.7,0),mn.scale.setScalar(K.shield?1:.9),V.uniforms.mode.value=K.shield?1:0,V.uniforms.tint.value.set(K.shield?"#6fe9ff":"#ffd9a0")}let Cn=we-Math.cos(K.a)*27,on=Mt+Math.sin(K.a)*27;ge(4,Cn-Math.cos(K.a)*6,on+Math.sin(K.a)*6,-4,20+K.thrust*26,15+K.thrust*13,-K.a,Oe("#ff7a2c"),.4+K.thrust*.6),la++}),k[0].userData.fire.uniforms.power.value=.35+K.thrust*.75,v.position.set(ke(K.x)-Math.cos(K.a)*34,xe(K.y)+Math.sin(K.a)*34,18),v.intensity=K.over?0:120+K.thrust*620;let fi=ye.run&&!K.over?oa((K.cool-.15)/.085,0,1):0;d.position.set(ke(K.x)+Math.cos(K.a)*46,xe(K.y)-Math.sin(K.a)*46,20),d.intensity=fi*1100,fi&&ge(0,d.position.x-Math.cos(K.a)*8,d.position.y+Math.sin(K.a)*8,4,17*fi,17*fi,0,Oe("#ffd166"),fi),D.count=F.count=0,Ue.setScalar(1);for(let we of K.shots){if(D.count>=64)break;let Mt=ke(we.x),Ct=xe(we.y);me.setFromAxisAngle(ze.set(0,0,1),-we.a),D.setMatrixAt(D.count++,oe.compose(ze.set(Mt,Ct,0),me,Ue)),ge(1,Mt-Math.cos(we.a)*12,Ct+Math.sin(we.a)*12,0,34,9,-we.a,Oe("#ff9a40"),.8)}for(let we of K.bolts){if(F.count>=24)break;let Mt=ke(we.x),Ct=xe(we.y);F.setMatrixAt(F.count++,oe.compose(ze.set(Mt,Ct,0),me.identity(),Ue.setScalar(1+Math.sin(Pe*20)*.14))),ge(0,Mt,Ct,0,25,25,0,Oe("#8dff3c"),.9)}if(Ue.setScalar(1),D.instanceMatrix.needsUpdate=F.instanceMatrix.needsUpdate=!0,D.visible=D.count>0,F.visible=F.count>0,X.visible=!!K.foe,w.intensity=0,K.foe){let we=K.foe,Mt=oa((.5-we.cool)/.5,0,1);X.position.set(ke(we.x),xe(we.y),6),X.scale.setScalar(1.12),X.rotation.set(-.32+Math.sin(we.t*1.7)*.22,we.dir*.3,Math.sin(we.t*1.7)*-.14),X.userData.eye.color.setRGB(3+Mt*9+Math.max(0,we.flash)*8,.5+Math.max(0,we.flash)*8,.3+Math.max(0,we.flash)*8),ge(4,X.position.x,X.position.y,-18,84,62,0,Oe("#7dff3c"),.5),Mt&&ge(0,X.position.x,X.position.y+6,16,14+Mt*26,14+Mt*26,0,Oe("#ff4a3c"),Mt),we.flash>0&&ge(0,X.position.x,X.position.y,20,56,46,0,Oe("#ffffff"),Math.min(1,we.flash)),w.position.set(X.position.x,X.position.y-30,46),w.intensity=420}ne.forEach((we,Mt)=>{let Ct=K.gifts[Mt];if(!(we.visible=!!Ct&&(Ct.t>2.5||(Pe*8|0)%2===1||s)))return;let Cn=Oe(ye.gifts[Ct.kind]),{icon:on,hoop:mn}=we.userData;if(we.position.set(ke(Ct.x),xe(Ct.y),8+Math.sin(Pe*2.4)*4),on.material.map!==ae[Ct.kind]){let Yn=!on.material.map;on.material.map=ae[Ct.kind],Yn&&(on.material.needsUpdate=!0)}mn.material.color.copy(Cn),mn.material.emissive.copy(Cn).multiplyScalar(.6),mn.rotation.set(Pe*1.3,Pe*1.9,0),ge(4,we.position.x,we.position.y,-14,52,52,0,Cn,.9)}),P.count=0;for(let we of ue.list){let Mt=Se(we),Ct=1-we.age/we.life,si=ke(we.x),Cn=xe(we.y),on=Mt.vz*we.age*(70+Math.hypot(we.vx,we.vy)*.5),mn=Oe(we.color);if(we.kind==="streak"){let Yn=Math.hypot(we.vx,we.vy)*.06+we.r;ge(1,si,Cn,on,Yn,we.r*.7,Math.atan2(-we.vy,we.vx),mn,Math.min(1,Ct*1.6))}else if(we.kind==="smoke")ge(3,si,Cn,on*.4-8,we.r*1.25,we.r*1.25,0,mn,Ct*.8);else if(we.kind==="glow"){let Yn=we.r*(.5+Ct)*1.7;ge(0,si,Cn,on,Yn,Yn,0,mn,Math.min(1,Ct*1.6))}else if(P.count<P.instanceMatrix.count){let Yn=we.r*.62*Math.min(1,Ct*2.4);me.setFromAxisAngle(Mt.w,we.a*1.4),P.setMatrixAt(P.count,oe.compose(ze.set(si,Cn,on),me,Ue.setScalar(Yn))),P.setColorAt(P.count++,mn),Ue.setScalar(1)}}P.visible=P.count>0,P.instanceMatrix.needsUpdate=P.instanceColor.needsUpdate=!0,_.forEach(we=>we.intensity=0);let Lo=ue.rings.slice(-2);for(let we of ue.rings){let Mt=we.age/we.life,Ct=we.size*(1-(1-Mt)**3);ge(2,ke(we.x),xe(we.y),2,Ct*1.1,Ct*1.1,0,Oe(we.color),(1-Mt)*.9,Math.min(.9,.12+(1-Mt)*.3)),Mt<.35&&ge(0,ke(we.x),xe(we.y),6,we.size*(.5+Mt),we.size*(.5+Mt),0,Oe(we.color),(1-Mt/.35)*.45)}Lo.forEach((we,Mt)=>{let Ct=1-we.age/we.life;_[Mt].position.set(ke(we.x),xe(we.y),45),_[Mt].color.copy(Oe(we.color)),_[Mt].intensity=Ct*Ct*we.size*48}),ee.instanceCount=Te;for(let we of[De,Ce,ie])we.clearUpdateRanges(),we.addUpdateRange(0,Te*4),we.needsUpdate=!0;Ee.visible=Te>0,l.info.reset(),qe.render(We)}function te(K){mt=K;let ue=Wc[K];c.environment=E.paint(K,e/t),c.environmentIntensity=.85,u.color.set(ue.sun),p.color.set(ue.rim),c.fog.color.set(ue.base).lerp(new Re(ue.a),.12),C.theme(K);let ye=e>t,Pe=ye?[[.44,.3,-880],[-.5,-.34,-820],[.5,-.3,-860]]:[[.42,.36,-900],[-.46,.3,-880],[.46,-.34,-900]],[We,ut,Le]=Pe[K];C.group.position.set(We*e*(ui-Le)/ui,ut*t*(ui-Le)/ui,Le),C.settle()}return se(o),await Yc(),{render:ot,resize:le,setTier:se,get broken(){return!!l.userBroken},get tier(){return o},last:Bp.length-1,renderer:l,async warm(K){te(Math.floor((K.level-1)/3)%3);let ue=[];c.traverse(Pe=>{Pe.visible||(ue.push(Pe),Pe.visible=!0)}),l.setRenderTarget(qe.renderTarget1);let ye;try{ye=l.compileAsync(c,h)}finally{l.setRenderTarget(null),ue.forEach(Pe=>Pe.visible=!1)}await ye},dispose(){qe.dispose(),Be.dispose(),Ne.dispose(),fe.dispose(),E.dispose(),c.traverse(K=>{K.geometry?.dispose(),K.material&&K.material.dispose()}),l.dispose()}}}var Db=`uniform vec3 gA,gB,gC,gD;uniform float gS;
float star(vec3 p,float f,float k){p*=f;vec3 i=floor(p),q=p-i-.5;vec3 h=h33(i);return step(k,abs(h.x))*smoothstep(.16+.1*h.y,0.,length(q+h*.28))*(1.+2.5*h.z*h.z);}
void main(){vec3 p=vec3((u.x-.5)*R*2.2,(u.y-.5)*2.2,gS);vec3 w=vec3(fbm(p*1.3,5),fbm(p*1.3+9.,5),fbm(p*1.3+23.,5));float n=fbm(p*1.5+w*1.9,6),m=fbm(p*1.1-w*1.5+40.,6),e=fbm(p*3.+w*2.4+80.,5);
float a=smoothstep(-.08,.5,n),b=smoothstep(-.02,.48,m),c=smoothstep(.16,.55,n+m*.55);vec3 k=gD+gA*a*a+gB*b*b+gC*pow(c,2.4);k*=1.-.7*smoothstep(-.02,.34,e)*(1.-c*.5);k+=vec3(.9,.95,1.)*(star(p+3.,58.,.9)*.9+star(p,104.,.86)*.4);gl_FragColor=vec4(k*.8,1.);}`,fx={eye:[0,-190],sway:.07,dark:.8,bloom:.42,async build(i){let{X:e,Y:t}=i;i.light({top:"#8fb0ff",side:"#3a2a70",floor:"#150c30",power:.75,sun:"#fff",bright:2.8,rim:"#ff6ac8",edge:1.3});let n=[[[.05,.12,.5],[.3,.06,.42],[.35,.8,.9],[.008,.012,.045],1.3],[[.35,.05,.32],[.5,.16,.05],[1,.5,.6],[.03,.008,.04],4.7],[[.02,.28,.26],[.05,.1,.5],[.6,1,.6],[.005,.02,.035],8.1]],s=Object.fromEntries(["gA","gB","gC","gD"].map(y=>[y,{value:new Y}]));s.gS={value:0};let r=null,a=-1,o=(y,x,T,I)=>[[be(I,14),"#fff",[y,x,T]],[be(I*.55,10),"#1a0830",[y,x-.4,T+I*.62]]],l=[Xe([[be(12,26),"#ff6ac0",[0,3,0],[0,0,0],[1,.92,.9]],[kt(10.5,2.2,24),"#c93a98",[0,-3,0],[1.571,0,0]],...[-8,-3,3,8].map((y,x)=>[dn(1.9,9),"#ff9ad6",[y,-11-(x%3?2:0),0],[0,0,y*.03]]),...Tt(y=>o(y*4.6,4,9.4,3)),[be(3,12),[2.4,.9,1.9],[0,13,4]]]),Xe([[be(9.5,24),"#9a6bff",[0,1,0],[0,0,0],[1,1.05,.9]],...Tt(y=>[Nn(Mi(x=>{x.moveTo(0,6),x.lineTo(y*13,10),x.lineTo(y*12,1),x.lineTo(y*8,-1),x.lineTo(y*5,-7),x.lineTo(0,-3)}),2.6,.8),"#5d35c9",[y*7,0,-2],[0,y*.28,0]]),...Tt(y=>[Mn(2.6,7),"#d9c2ff",[y*5,11,1],[0,0,y*-.3]]),[be(4.6,18),"#fff",[0,2,7.4]],[be(2.6,12),[2.6,.5,1.2],[0,1.6,10.6]]]),Xe([[be(11,24),"#2cc6ee",[0,0,0],[0,0,0],[1.15,.72,.85]],[Nn(Gs(6,3,4),2,.6),"#0a6a98",[0,3,8.4]],...Tt(y=>[[dn(1.5,7),"#1a8fc0",[y*13,-3,0],[0,0,y*.8]],[dn(1.5,7),"#1a8fc0",[y*11.5,-8,0],[0,0,y*.35]],[be(4,14),"#8ff2ff",[y*16,6,2],[0,0,0],[1,1.2,.8]],[Mn(2,5),"#e6fdff",[y*17,11,2]],...o(y*4.2,6,7,2.6)])]),Xe([[gs([[0,-4],[8,-4],[15,-.6],[15.4,.6],[8,4],[0,4.6]],36),"#4fce78",[0,-2,0],[.45,0,0]],[be(7.4,24),"#c8ffe0",[0,3.5,2],[0,0,0],[1,.9,1]],...[0,1,2,3,4,5,6].map(y=>{let x=Math.PI+(y+.5)/7*Math.PI;return[be(1.5,8),y%2?[2.6,2,.5]:[.6,2.6,1.4],[Math.cos(x)*13,-2+Math.sin(x)*6.2,6.4]]}),...o(0,4.5,7.6,2.8)])],c=[];for(let y of l)await qn(),c.push(i.pool(y,50,i.paint({rough:.3,coat:.8})));let h=i.pool(kt(19,1,40),12,new At({color:new Re(.7,1.9,2.4)}),{cast:!1}),f=i.add(Xe([[gs([[0,-10],[34,-12],[62,-3],[64,1],[38,9],[20,13],[0,14]],56),"#7a3fc0",[0,0,0],[.62,0,0]],[gs([[40,-9],[66,-2],[66,2],[40,6]],56),"#3a2070",[0,0,0],[.62,0,0]],[be(20,30),"#c9a0ff",[0,11,9],[0,0,0],[1,.8,1]],...Tt(y=>[[Mn(5,22),"#ffd9f2",[y*34,20,0],[0,0,y*-.5]],[dn(4,16),"#54309a",[y*48,-8,8],[0,0,y*.5]]]),...[-27,0,27].flatMap(y=>[[Pt(6,7.4,16),"#2a1850",[y,-24,14]],[kt(6.4,1.6,24),"#e0b0ff",[y,-32,14],[1.571,0,0]]])]),i.paint({rough:.25,metal:.35,coat:1})),u=i.pool(be(1,12),16,new At,{cast:!1,take:!1}),p=i.lamp("#ff5c8a",260),m=If();m.rotation.order="ZXY",i.scene.add(m);let v=i.pool(dn(2,15),60,new At({color:new Re(5,3,1.1)}),{cast:!1,take:!1}),d=i.pool(be(5,14),60,new At({color:new Re(5,.8,1.3)}),{cast:!1,take:!1}),_=i.pool(dn(.55,9),60,new At({color:"#cfe4ff"}),{cast:!1,take:!1}),w=i.gifts(GIFTS),E=i.lamp("#58b8ff",200),b=i.lamp("#ffc070",220),C=0;return{frame(y,x){let T=Math.floor((S.level-1)/5)%3;if(T!==a){a=T;let V=n[a];["gA","gB","gC","gD"].forEach((j,q)=>s[j].value.set(...V[q])),s.gS.value=V[4],r?r.userData.paint():r=i.sky3(Db,-1300,1024,s)}tense=!!S.boss&&run,i.look((S.x-240)/480,0,x.shake),_.begin();for(let V=0;V<46;V++){let j=-60-V%7*110,q=(900-j)/900,D=1+V%3;_.put((V*137%480-240)*q*1.2,(290-(V*89+y*75*D)%620)*q,j,0,0,0,1,calm?.3:D*.8,1)}_.end();let I=calm?0:Math.max(0,S.enter)**2*-260;c.forEach(V=>V.begin()),h.begin();for(let V of S.foes){let j=V.y+I+Math.sin(y*3+V.x/40)*2.4,q=Math.sin(y*5+V.x*.05+V.kind);c[V.kind].put(e(V.x),t(j),8+(I?I*-.6:0),.12+q*.12,q*.34*(V.kind===1?1.5:1),S.dir*-.06+q*.05,1.08+(V.kind?0:q*.05),1.08-(V.kind?0:q*.06),1.08,null,Math.max(0,V.flash)*2.4),i.halo(e(V.x),t(j),-14,34,COLORS[V.kind],.32),V.hp>1&&h.put(e(V.x),t(j),8,Math.sin(y*2)*.5,y*2,0)}if(c.forEach(V=>V.end()),h.end(),u.begin(),f.visible=!!S.boss,p.intensity=0,S.boss){let V=S.boss,j=V.y+I,q=Ln(V.cool??1,.5,0),D=V.hp<V.max*.4;f.position.set(e(V.x),t(j),10-I*.5),f.rotation.set(Math.sin(y*1.3)*.08+Math.max(0,V.flash)*.08,Math.cos(V.t*.8)*.3,Math.cos(V.t*.8)*-.06);for(let F=0;F<9;F++){let J=Math.PI+(F+.5)/9*Math.PI,ne=((y*8|0)+F)%3===0?1:.25;u.put(e(V.x)+Math.cos(J)*58,t(j)+Math.sin(J)*30,36+Math.sin(J)*-10,0,0,0,2.7,2.7,2.7,Io.setRGB(...D?[4*ne,.5*ne,.6*ne]:F%2?[4*ne,2.6*ne,.6*ne]:[.6*ne,2.4*ne,4*ne]))}for(let F of[-27,0,27])u.put(e(V.x+F),t(j+34),20,0,0,0,3+q*3,3+q*3,3+q*3,Io.setRGB(1.5+q*5,.4,1+q));i.halo(e(V.x),t(j),-20,130,D?"#ff3c5c":"#b048e0",.5),p.position.set(e(V.x),t(j+50),50),p.intensity=300+q*2600+Math.max(0,V.flash)*1500}u.end(),v.begin();for(let V of S.shots)v.put(e(V.x),t(V.y),2,0,0,Math.atan2(-V.vx,500)),i.spark(1,e(V.x),t(V.y+12),2,30,8,1.571,i.tint("#ffb040"),.7);v.end(),d.begin();for(let V of S.bombs){let j=1+Math.sin(y*20+V.x)*.15;d.put(e(V.x),t(V.y),2,0,0,0,j),i.spark(0,e(V.x),t(V.y),2,24,24,0,i.tint("#ff3560"),.9),i.spark(1,e(V.x),t(V.y-16),0,26,8,1.571,i.tint("#ff4d8d"),.6)}d.end(),w.begin();for(let V of S.gifts)w.put(V.kind,e(V.x),t(V.y));let M=m.visible=!S.over&&(S.safe<=0||calm||(y*12|0)%2===1),U=e(S.x),P=t(SHIP_Y);C+=(S.lean*.95-C)*(1-Math.exp(-i.dt*12)),m.position.set(U,P,4),m.rotation.set(-C,-.14,Math.PI/2-S.lean*.1),m.scale.setScalar(1.12);let k=26+Math.sin(y*45)*4;for(let V of m.userData.jets)V.scale.set(k*V.userData.k,1,1);m.userData.fire.uniforms.time.value=y,m.userData.fire.uniforms.power.value=.8,E.position.set(U,P-40,20),E.intensity=S.over?0:420,M&&i.halo(U,P-32,-4,34,"#4fc8ff",.7);let X=run&&!S.over?Ln(S.cool,.24,.36):0;b.position.set(U,P+46,24),b.intensity=X*1300,X&&i.spark(0,U,P+36,4,18*X,18*X,0,i.tint("#ffd166"),X),i.shell(S.shield&&!S.over,U,P,4,36),i.effects(x.box)},hud(){let y=S.boss;return y&&(rounded(g,116,13,248,15,7.5,"#fff5"),rounded(g,118,15,244,11,5.5,"#12082c"),rounded(g,120,17,Math.max(6,240*y.hp/y.max),7,3.5,"#ff5a6e"),rounded(g,122,18,Math.max(3,236*y.hp/y.max),2,1,"#fff8")),S.triple>0&&(rounded(g,10,H-14,94,8,4,"#fff4"),rounded(g,12,H-12.5,90,5,2.5,"#0b0e24"),rounded(g,12,H-12.5,90*S.triple/9,5,2.5,"#ffd166")),!!y||S.triple>0}}}},Io=new Re,Nb=new Re,dx={eye:[0,-330],sway:.05,sunAt:[-.62,.5,1],async build(i){let{X:e,Y:t}=i;i.light({top:"#bfe6ff",side:"#9fc49a",floor:"#3a5a2a",bright:3});let n=i.add(new Ft(600,600),new Ot({map:i.picture(field),roughness:.95,color:"#dfe8dc"}),[0,0,0],{cast:!1});i.add(new Ft(1400,1400),new Ot({color:"#24633a",roughness:1}),[0,0,-1.5],{cast:!1});let s=M=>M*30+15,r=i.pool(Xe([[it(5,5,24,1.6),"#a8703c",[0,0,11]],[Mn(4,5,"z",4),"#8a5528",[0,0,25],[0,0,.785]]]),90,i.paint({rough:.8})).begin(),a=i.pool(it(600,2.6,4,1),10,i.paint({rough:.8,color:"#b87f48"})).begin();for(let M=0;M<=20;M++)for(let U of[-1,1]){let P=-300+M*30;r.put(P,U*303,-2),r.put(U*303,P,-2)}for(let M of[-1,1])for(let U of[8,16])a.put(0,M*303,U),a.put(M*303,0,U,0,0,1.571);r.end(),a.end();let o=dice(44),l=i.pool(Xe([-.5,-.2,.15,.45].map((M,U)=>[Mn(1.1,9+U%2*3,"z",4),U%2?"#7fd070":"#4aa556",[M*4,(U%3-1)*1.2,4],[0,M,0]])),i.phone?130:320,i.paint({rough:.9}),{cast:!i.phone}).begin(),c=i.pool(Xe([...[0,1,2,3,4].map(M=>[be(2,10),"#fff",[Math.cos(M*1.257)*2.6,Math.sin(M*1.257)*2.6,5],[0,0,0],[1,1,.5]]),[be(1.6,10),"#ffc93d",[0,0,5.8]],[Pt(.4,.4,5,"z",5),"#3c8a40",[0,0,2.5]]]),70,i.paint({rough:.7})).begin();for(let M=0;M<(i.phone?130:320);M++)l.put(o()*596-298,o()*596-298,0,0,0,o()*6,.45+o()*.4);for(let M=0;M<46;M++)c.put(o()*580-290,o()*580-290,0,0,0,o()*6,.7+o()*.4,void 0,void 0,i.tint(["#ffffff","#ffb0dc","#b6c8ff","#ffe08a"][M%4]));l.end(),c.end(),await qn();let h=i.pool(be(1,i.phone?12:16),2600,i.paint({rough:.32,coat:.7})),f=i.pool(Nn(Mi(M=>{M.moveTo(1,0),M.lineTo(0,.62),M.lineTo(-1,0),M.lineTo(0,-.62)}),.3,.08),420,i.paint({rough:.3,coat:1}),{cast:!1}),u=i.add(Xe([[be(1,32),"#7fd84c",[1,0,0],[0,0,0],[17,14,10]],[be(1,24),"#d8f7a0",[3,0,-4],[0,0,0],[14,11,6]],...Tt(M=>[[be(6.2,20),"#7fd84c",[1,M*8.4,7]],[be(5.4,20),"#ffffff",[3,M*8.8,9]],[be(.9,8),"#20502a",[16.4,M*3,4]]])]),i.paint({rough:.28,coat:.9})),p=i.add(Xe([[be(1,24),"#63bb3c",[0,0,0],[0,0,0],[15,11,4]],[be(1,20),"#c8324e",[0,0,1.6],[0,0,0],[13,9,3.4]]]),i.paint({rough:.35,coat:.6})),m=Tt(M=>[i.add(Xe([[be(3,14),"#0e1f16"],[be(1,8),"#fff",[1,-1.1,2.3]]]),i.paint({rough:.1}))]).flat(),v=i.add(Xe([[Qt(12,1.5,.7),"#ff4d6d",[6,0,0]],[Qt(6,1.3,.7),"#ff4d6d",[14,2,0],[0,0,.7]],[Qt(6,1.3,.7),"#ff4d6d",[14,-2,0],[0,0,-.7]]])),d=[Nn(Mi(M=>{M.moveTo(0,0),M.quadraticCurveTo(4,5,11,3),M.quadraticCurveTo(7,-3,0,0)}),1,.3),"#5cc94a",[1,0,14.6],[.5,-.4,.6]],_=[Pt(.8,.6,7,"z",8),"#6a4424",[0,0,13]],w=M=>gs(M,30).rotateX(Math.PI/2),E=[Xe([[w([[0,-9],[5,-9.6],[10,-5],[11.4,2],[9,8],[4,9.6],[0,7.4]]),"#e0203a"],_,d]),Xe([[be(11,30),"#ff8a1c"],[be(1.5,8),"#5cae3a",[0,0,10.6]],d]),Xe([[w([[0,-9],[7,-9],[10.6,-4],[9,3],[5,8],[3.6,11],[0,12.4]]),"#c4dc3a"],[Pt(.8,.6,6,"z",8),"#6a4424",[0,0,15]],[d[0],"#5cc94a",[1,0,16],[.5,-.4,.6]]]),Xe([[w([[0,-11],[4,-8],[8.6,0],[10,5],[7,9],[0,9.6]]),"#f0264e"],...[...Array(16)].map((M,U)=>[be(.8,6),"#ffe9a0",[Math.cos(U*2.4)*(9.4-U%4*1.3),Math.sin(U*2.4)*(9.4-U%4*1.3),5-U%4*4]]),[Nn(Gs(9,3.4,6),1.6,.5),"#4fb648",[0,0,9]]])].map(M=>i.add(M,i.paint({rough:.25,coat:1}))),b=i.add(Xe([[w([[0,-9],[5,-9.6],[10,-5],[11.4,2],[9,8],[4,9.6],[0,7.4]]),"#ffc02e"],_,d]),i.paint({rough:.18,metal:.9})),C=i.lamp("#ffd84d",200),y=i.lamp("#a8ff8a",260),x=0,T=0,I=[["#fff2dc",2.1,.5],["#ffb070",1.9,.4],["#8aa4ff",.6,.16],["#ffb8d8",1.7,.38]];return{frame(M,U){x+=(S.eaten/9-x)*(calm?1:1-Math.exp(-i.dt*1.2));let P=I[Math.floor(x)%4],k=I[(Math.floor(x)+1)%4],X=x%1,V=1-Ln(yi(P[2],k[2],X),.16,.38);i.sun.color.copy(i.tint(P[0])).lerp(i.tint(k[0]),X),i.sun.intensity=yi(P[1],k[1],X),i.scene.environmentIntensity=yi(P[2],k[2],X),i.sky.intensity=.5*(1-V*.7);let j=S.over||!S.moved?1:Math.min(1,clock/stepTime()),q=fe=>[e(fe[0]*30+15),t(fe[1]*30+15)],D=(fe,se)=>{let[le,oe]=q(fe),[me,Ie]=q(se);return[le+(me-le)*j,oe+(Ie-oe)*j]},F=S.body,J=[D(F[1],F[0]),...F.slice(1).map(q)];if(J.push(D(S.tail,F.at(-1))),slip){let fe=slip.t/.09;J[0][0]+=slip.x*fe*30,J[0][1]-=slip.y*fe*30}let ne=J.length,[ae,pe]=J[0];i.look(ae/600,pe/600,U.shake),h.begin(),f.begin();let ee=gulps.map(fe=>(M-fe)*14),Me=ne>180?1/5:1/7,De=(fe,se)=>[(fe[0]+se[0])/2,(fe[1]+se[1])/2];for(let fe=0;fe<ne-1;fe++){let se=fe?De(J[fe-1],J[fe]):J[0],le=J[fe],oe=fe<ne-2?De(J[fe],J[fe+1]):J[ne-1];for(let me=0;me<.999;me+=Me){let Ie=(1-me)**2,ze=2*me*(1-me),Ue=me*me,Q=se[0]*Ie+le[0]*ze+oe[0]*Ue,et=se[1]*Ie+le[1]*ze+oe[1]*Ue,Ve=fe+me-.5,Oe=11.6-8*Ln(Ve,ne-6,ne-1.2);for(let $e of ee)Oe+=4.6*Math.exp(-((Ve-$e)**2)*1.2);let Se=Math.sin(Ve*2.1)*.5+.5,mt=Ve/ne;Io.setHSL(S.over?.2:.26+mt*.2,S.over?.2:.72,.46-mt*.1+Se*.07),h.put(Q,et,Oe*.86+Math.sin(M*7-Ve*.9)*.5,0,0,0,Oe,Oe,Oe*.86,Io)}if(fe&&fe<ne-2){let[me,Ie]=J[fe],ze=J[fe-1],Ue=11.6-8*Ln(fe,ne-6,ne-1.2);f.put(me,Ie,Ue*1.66,0,0,Math.atan2(ze[1]-Ie,ze[0]-me),Ue*.62,Ue*.62,2,i.tint(fe%2?"#fff08a":"#1c7a4a"))}}h.end(),f.end();let Ce=(fe,se)=>Math.atan2(Math.sin(fe-se),Math.cos(fe-se)),ie=Math.atan2(-S.dir[1],S.dir[0]),Ee=S.queue[0],qe=ie+(Ee&&!S.over?Ce(Math.atan2(-Ee[1],Ee[0]),ie)*.45:0);T+=Ce(qe,T)*(run?1-Math.exp(-i.dt*32):1);let Be=S.gold||S.food,[Ze,Je]=Be?q(Be):[0,0],ve=S.over?0:Ln(Math.hypot(Ze-ae,Je-pe),85,25);u.position.set(ae,pe,13),u.scale.setScalar(1.1),u.rotation.set(0,-ve*.34,T),p.position.set(ae+Math.cos(T)*3,pe+Math.sin(T)*3,7),p.rotation.set(0,ve*.5,T),p.visible=ve>.02;let Ne=Be?Math.atan2(Je-pe,Ze-ae)-T:0;if(m.forEach((fe,se)=>{let le=se?-1:1,oe=3+Math.cos(Ne)*2.4,me=le*8.8+Math.sin(Ne)*2.4;fe.position.set(ae+Math.cos(T)*oe-Math.sin(T)*me,pe+Math.sin(T)*oe+Math.cos(T)*me,25.4),fe.scale.set(1,1,S.over||!calm&&M%3.7<.12?.1:1)}),v.visible=!S.over&&ve<.1&&(calm||M%1.6<.35),v.position.set(ae+Math.cos(T)*15,pe+Math.sin(T)*15,10),v.rotation.set(0,Math.sin(M*30)*.12,T),E.forEach((fe,se)=>fe.visible=!!S.food&&se===S.eaten%4),S.food){let fe=E[S.eaten%4],[se,le]=q(S.food),oe=M-(S.foodAt??-9),me=calm||oe>.4?1:1.15*Math.sin(Math.min(1,oe/.3)*2);fe.position.set(se,le,13+Math.abs(Math.sin(M*2.5))*5),fe.rotation.set(0,Math.sin(M*1.3)*.2,M*.9),fe.scale.setScalar(1.12*Math.max(.05,me)),i.halo(se,le,3,34,FRUIT[S.eaten%4][1],.38)}if(b.visible=!!S.gold,C.intensity=0,S.gold){let[fe,se]=q(S.gold);b.position.set(fe,se,17+Math.sin(M*4)*3),b.rotation.set(0,.2,M*2),b.scale.setScalar(1.25),C.position.set(fe,se,40),C.intensity=900,i.halo(fe,se,4,60,"#ffd84d",.8),i.spark(2,fe,se,6,30,30,0,i.tint("#fff3b0"),.9*S.goldT/40+.1,.14)}if(y.position.set(ae,pe,60),y.intensity=V*900,V>.05)for(let fe=0;fe<16;fe++)i.spark(0,(fe*97+Math.sin(M*.5+fe)*40)%600-300,(fe*173+Math.cos(M*.4+fe*2)*40)%600-300,30+fe%4*10,8,8,0,i.tint("#e6ff8a"),V*Math.max(0,Math.sin(M*2+fe*1.7)));gulps=gulps.filter(fe=>(M-fe)*14<ne),i.effects(U.box)}}}},mx={eye:[0,-158],sway:.03,far:800,dark:.35,async build(i){let{X:e,Y:t}=i;i.eye[1]=t(SEA)+46,i.light({top:"#bfe4ff",side:"#c8dcf0",floor:"#2a78b0",bright:3.1,sun:"#fff0d0"}),i.shade(-W/2,-H/2,W/2,H/2,[-.55,.5,1]);let n=skyArt.map((M,U)=>i.sheet(M,-1900,[0,0,W,H],{grow:1.16,order:-30+U,fade:U?0:1})),s=(M,U,P,k,X,V=1)=>{let j=M.width/M.height*k,q=i.picture(M,{loop:!0}),D=i.sheet(q,U,[W/2-W*.9,P,W*1.8,k],{order:X,fade:V});return q.repeat.x=W*1.8/(M.w??j),D.userData.run=F=>{q.offset.x=F/(M.w??j)},D},r=s(cloudLayer,-1300,0,CLOUD,-20),a=s(farLayer,-760,SEA-186,190,-18,.9),o=s(nearLayer,-380,SEA-184,190,-16),l=i.water({x:0,y:0,w:W*5,h:2500,deep:"#0a4f92",light:"#35b4e6",scale:.7,flow:[20,0]});l.rotation.x=-Math.PI/2,l.position.set(0,t(SEA+8),-800),l.renderOrder=-15,await qn();let c=M=>{let U=new On;for(let P=0;P<=160;P++){let k=P/160*aa,X=24.5-2.4*Math.abs(Math.sin(k*10))**.6;U[P?"lineTo":"moveTo"](Math.cos(k)*X,Math.sin(k)*X)}return new hi(U,{depth:M,bevelEnabled:!1}).rotateX(Math.PI/2)},h=i.pool(Xe([[c(560),"#f4ead8",[0,-24,0]],[it(WIDE,9,WIDE,1.6),"#fff8ea",[0,-4.5,0]],[gs([[24,-24],[25,-19],[30.5,-11],[30.5,-9],[0,-9]],44),"#f6ecda"],[kt(25.4,1.3,48),"#e0c890",[0,-25,0],[1.571,0,0]],...[-1,1].map(M=>[kt(5,2,24),"#fff3da",[M*25,-12,24]])]),16,i.paint({rough:.42,coat:.25})),f=i.pool(be(1,8),420,i.paint({rough:.7})),u=new Jt,p=["#9a5f34","#7a4524","#f3dcb4"],m=(M,U)=>{let P=i.add(M,U);return u.add(P),P},v=i.paint({rough:.75});m(Xe([[be(1,32),p[0],[0,0,0],[0,0,0],[17,15,14]],[be(1,28),p[2],[3,-4,1],[0,0,0],[13.6,11.6,13.4]],...Tt(M=>[[be(7.6,24),"#ffe9c4",[8.6,5.4,M*6.4],[0,0,0],[.8,1,1]],[be(5.6,22),"#ffffff",[11.2,5.6,M*7]],[be(3.1,16),"#20140c",[15,5.6,M*7.8]],[be(1,8),"#fff",[17.3,7,M*7.4]],[Mn(3.6,9),p[1],[1,15,M*8],[M*.35,0,.3]],[dn(1.6,3),"#f0a030",[1,-15,M*5]],...[-2,2].map(U=>[dn(1.1,3,"x"),"#f0a030",[4,-17,M*5+U]])]),[Mn(3,7,"x",12),"#f5a623",[18,1.5,0]],...[-1,0,1].map(M=>[dn(2.6,8,"x"),p[1],[-17,-1+M*1,M*4],[0,M*.25,-.25]]),...[0,1,2,3,4].map(M=>[be(1.5,8),"#c98f58",[14-M%2*1.6,-5-(M/2|0)*4,(M%3-1)*4.4]]),[kt(13,2.7,36),"#e83c5c",[2,-6.5,0],[1.4,0,.25]]]),v);let d=M=>{let U=m(Xe([[be(1,24),p[1],[-3,-7,M*2],[0,0,0],[10,12,3.4]],...[0,1,2,3].map(P=>[dn(2.3,9),P%2?"#8a5230":"#5f3318",[-9+P*4.4,-15-(P===1||P===2?2:0),M*2.4],[0,0,-.3+P*.14]])]),v);return U.position.set(-1,3,M*13),U},_=[d(1),d(-1)];i.scene.add(u),u.rotation.order="ZXY";let w=i.pool(it(7,6,2.2,1),10,i.paint({rough:.8,color:"#e83c5c"})),E=i.pool(Xe([[Pt(14,14,3.4,"z",40),"#ffc52e"],[kt(13,1.6,44),"#fff0a0",[0,0,1.4]],[kt(13,1.6,44),"#fff0a0",[0,0,-1.4]],[Nn(Gs(7.4,3.4),5.4,.6),"#fff3b0",[0,0,-2.7]]]),30,i.paint({rough:.2,metal:.85})),b=i.gifts(GIFTS),C=[i.lamp("#ffb040",260),i.lamp("#ffb040",260),i.lamp("#ffb040",260)],y=i.lamp("#fff0c0",200),x=0,T=.5,I=["#fff0d0","#ffae78","#7f95ff","#ffc2c8"];return{frame(M,U){let P=i.dt;was=amb,S.sky+=Math.max(-P*.5,Math.min(P*.5,S.level-1-S.sky)),calm&&(S.sky=S.level-1);let k=Math.floor(S.sky)%4,X=S.sky%1,V=(k+1)%4,j=ee=>[0,.22,.7,.2][ee],q=yi(j(k),j(V),X);tense=S.lives===1&&run,n.forEach((ee,Me)=>{ee.visible=Me===k||Me===V&&X>.01,ee.material.opacity=Me===V?X:1,ee.renderOrder=Me===V?-29:-30}),i.sun.color.copy(i.tint(I[k])).lerp(i.tint(I[V]),X),i.sun.intensity=2.1*(1-q*.8),i.scene.environmentIntensity=.42*(1-q*.8),i.sky.intensity=.5*(1-q*.7);for(let ee of[r,a,o])ee.material.color.setScalar(1-q*.72).lerp(Nb.set("#8090ff"),q*.12);l.userData.U.dim.value=1-q*.72,r.userData.run(S.far*.08+M*5),a.userData.run(S.far*.14),o.userData.run(S.far*.32),l.userData.U.go.value.set(0,0),l.position.x=0,l.userData.U.go.value.x=26,i.look(0,(H/2-S.y)/H,U.shake),h.begin(),f.begin();let D=0;C.forEach(ee=>ee.intensity=0);for(let ee of S.cols){if(ee.x>W+80||ee.x<-80)continue;let Me=t(ee.y-ee.gap/2),De=t(ee.y+ee.gap/2),Ce=e(ee.x);h.put(Ce,De,0),h.put(Ce,Me,0,Math.PI,0,0);for(let ie=0;ie<20;ie++){let Ee=ie*11,qe=ee.n*1.7+ie*.42;for(let[Be,Ze]of[[De-26,-1],[Me+26,1]])if(ie%2||Ze<0){let Je=f.put(Ce+Math.sin(qe)*25,Be+Ze*Ee,Math.cos(qe)*25,0,0,qe,4.4,3.2,2.4,i.tint(ie%7===3?"#ff7ab0":ie%2?"#3f9a48":"#6cc45a"))}}if(q>.25&&D<3){let ie=C[D++];ie.position.set(Ce,(Me+De)/2,60),ie.intensity=q*1500}if(q>.25)for(let ie of[Me+14,De-14])i.spark(0,Ce,ie,36,30,30,0,i.tint("#ffb040"),q)}h.end(),f.end(),E.begin();for(let ee of S.coins)if(ee.x<W+20){let Me=t(ee.y)+Math.sin(M*3+ee.x*.02)*2;E.put(e(ee.x),Me,0,0,M*3.4+ee.x*.012,0),i.halo(e(ee.x),Me,-10,28,"#ffd040",.3)}E.end(),b.begin();for(let ee of S.gifts)ee.x<W+30&&b.put(ee.kind,e(ee.x),t(ee.y)+Math.sin(M*2.6)*5,6);if(tumble&&(tumble.vy+=900*P,tumble.a+=P*9,tumble.y<H+60)){let ee=tumble.y;tumble.y+=tumble.vy*P,ee<SEA&&tumble.y>=SEA&&splash()}let F=tumble?tumble.y:S.y,J=S.ready?0:Math.max(-.42,Math.min(1,S.vy/620));x+=(J-x)*(1-Math.exp(-P*(J<x?22:7))),u.visible=F<H+50&&!(S.safe>0&&!tumble&&!calm&&(M*14|0)%2);let ne=e(BX),ae=t(F);u.position.set(ne,ae,4),u.scale.setScalar(1.22),u.rotation.set(.12,-.5,tumble?-tumble.a:-x);let pe=S.wing>0?Math.sin((1-S.wing)*9.4)*1.5*S.wing:Math.sin(M*6)*.2;if(_.forEach((ee,Me)=>{let De=Me?-1:1;ee.rotation.set(De*(-.5-pe),0,0)}),w.begin(),u.visible)for(let ee=1;ee<8;ee++)w.put(ne-12-ee*5.4,ae-4+Math.sin(M*13-ee*.9)*ee*.8+x*ee*4,4-ee,0,Math.sin(M*9-ee)*.3,Math.cos(M*13-ee*.9)*.25);if(w.end(),y.position.set(ne+20,ae,60),y.intensity=200+q*1100,i.shell(S.shield&&!tumble,ne,ae,4,32,"#8ff0ff"),q>.4)for(let ee=0;ee<20;ee++)i.spark(0,((ee*137-S.far*.32)%(W+60)+W+60)%(W+60)-W/2-30,t(SEA-20-ee*23%62),-300,7,7,0,i.tint("#ffc860"),q*.7);i.effects(U.box,10)},hud(){if(!(S.ready&&run))return!1;g.globalAlpha=.6+Math.sin(amb*5)*.4,g.fillStyle="#fff",g.strokeStyle="#0a3a6e",g.lineWidth=5,g.lineJoin="round",g.textAlign="center",g.font="900 24px system-ui,sans-serif";let M=phone?"\u0386\u03B3\u03B3\u03B9\u03BE\u03B5!":"\u039A\u03B5\u03BD\u03CC \u03AE \u03BA\u03BB\u03B9\u03BA!";return g.strokeText(M,BX+20,S.y-50),g.fillText(M,BX+20,S.y-50),g.globalAlpha=1,!0}}}},gx={eye:[0,-250],sway:.06,dark:.7,bloom:.4,async build(i){let{X:e,Y:t}=i;i.light({top:"#a8c0ff",side:"#7a5aa8",floor:"#2a1440",bright:2.7,rim:"#ff8ad0",edge:1});let n=null,s=-1,r=-9,a=50,o=i.pool(Xe([[it(BW-1.5,BH-1.5,20,4.5,4),"#fff",[0,0,2]],[it(BW-13,BH-11,4,2,2),"#fff",[0,0,11.4]]]),60,i.paint({rough:.18,coat:1})),l=i.pool(Xe([[it(BW-1.5,BH-1.5,21,3,3),"#c9d4e8",[0,0,2]],[Qt(BW-12,2.2,2),"#7f8ca8",[0,4.6,12.6]],[Qt(BW-12,2.2,2),"#7f8ca8",[0,-4.6,12.6]],...Tt(d=>Tt(_=>[be(1.9,10),"#f6fbff",[d*22,_*6.4,12.6]]))]),60,i.paint({rough:.25,metal:.9})),c=i.pool(Xe([[Qt(18,1.2,1),"#26304a",[-4,1,13.2],[0,0,.5]],[Qt(14,1.2,1),"#26304a",[7,-1,13.2],[0,0,-.7]],[Qt(9,1,1),"#26304a",[1,4,13.2],[0,0,1.3]]]),60),h=i.add(Xe([...Tt(d=>[[it(7,640,34,3),"#3a3f6a",[d*(W/2+2),0,2]],[Qt(1.6,640,2),[.5,2.1,3],[d*(W/2-1.4),0,20]]]),[it(W+12,7,34,3),"#3a3f6a",[0,H/2+2,2]],[Qt(W,1.6,2),[.5,2.1,3],[0,H/2-1.4,20]]]),i.paint({rough:.3,metal:.7})),f=i.pool(Xe([[dn(8,84,"x"),"#eef2ff",[0,0,0],[0,0,0],[1,1,1.25]],[it(60,10,8,3),"#ff6a4c",[0,1,8]],...Tt(d=>[[Pt(8.6,8.6,9,"x",28),"#3b4468",[d*37,0,0],[0,0,0],[1,1,1.25]],[Pt(4,5.4,8),"#3b4468",[d*40,-9,0]],[be(3.4,14),[1,2.6,3.4],[d*40,-13.4,0]],[Qt(3,12,2),[3.2,1.9,.8],[d*27,0,10.4]]])]),1,i.paint({rough:.2,metal:.3,coat:1})),u=i.pool(be(8,24),40,new Ot({color:"#fff4dc",roughness:.2,emissive:"#ffb45c",emissiveIntensity:1.7})),p=i.gifts(KINDS),m=[i.lamp("#ffb45c",260),i.lamp("#ffb45c",260)],v=i.lamp("#6fe9ff",160);return{frame(d,_){s!==S.level&&(s=S.level,n&&i.drop(n),n=i.sheet(sprite(480,600,Ub(S.level),2),-420,[0,0,W,H],{grow:1.12,clear:!1}),r=d),tense=S.bricks.length<8&&run,i.look((S.px-240)/480,0,_.shake);let w=calm?9:d-r,E=d*260%1500-200;o.begin(),l.begin(),c.begin();for(let T of S.bricks){let I=(T.y-52)/26*.07+T.x/480*.25,M=Ln(w,I,I+.5);if(!M)continue;let U=1-(1-M)**3,P=e(T.x+BW/2),k=t(T.y+BH/2),X=(1-U)*420,V=(1-U)*2.4,j=Math.max(0,T.flash),q=Math.max(0,1-Math.abs(T.x+T.y-E)/46)*.35*!calm+j*2.2;T.hard?(l.put(P,k,X-j*6,V,V*.6,0,1,1,1,null,q),T.hp<2&&c.put(P,k,X-j*6,V,V*.6,0)):(Io.setHSL(T.hue/360,.88,.52),o.put(P,k,X-j*6,V,V*.6,0,1,1,1,Io,q))}o.end(),l.end(),c.end(),p.begin();for(let T of S.gifts)p.put(T.kind,e(T.x),t(T.y),14);S.press=Math.max(0,(S.press||0)-i.dt*6),a+=(half()-a)*(calm?1:1-Math.exp(-i.dt*15));let b=e(S.px),C=t(PADDLE_Y+8+S.press*5),y=Dn((S.px-(this.last??S.px))*.03,-.3,.3);this.last=S.px,this.roll=(this.roll??0)+(y-(this.roll??0))*.2,f.begin(),f.put(b,C,2,-.1,this.roll,-this.roll*.3,a/50,1-S.press*.12,1,S.wide>0?i.tint("#8dffc0"):null,S.press*.6+(S.wide>0&&S.wide<3&&(d*6|0)%2?.5:0)),f.end(),v.position.set(b,C-26,20),v.intensity=420;for(let T of[-1,1])i.spark(0,b+T*a*.8,C-20,0,13,16+Math.sin(d*50+T)*3,0,i.tint("#6fe9ff"),.8);i.halo(b,C,-10,a*1.4,S.wide>0?"#5ee6a0":"#ff8a5c",.3+S.press*.5);let x=S.slow>0?"#c79bff":"#ffb45c";u.mat??=u.list[0].material,u.mat.emissive.set(x),u.begin(),m.forEach(T=>T.intensity=0),S.balls.forEach((T,I)=>{let M=e(T.x),U=t(T.y);if(u.put(M,U,4,0,0,0),i.halo(M,U,0,52,x,.55),calm||T.trail.forEach(([P,k],X)=>i.spark(0,e(P),t(k),2,4+X*1.1,4+X*1.1,0,i.tint(x),X/18)),I<2&&(m[I].color.set(x),m[I].position.set(M,U,34),m[I].intensity=1300),T.stuck>0)for(let P=0;P<6;P++)i.spark(0,M,U+20+(P*13+d*30)%78,4,4,4,0,i.tint("#ffffff"),.6)}),u.end(),i.effects(_.box)}}}},Ub=()=>paintPlace,xx={eye:[30,-230],sway:.05,sunAt:[-.5,.55,1],dark:.5,async build(i){let{X:e,Y:t}=i,n=e(X0+150),s=t(Y0+270);i.light({top:"#ffe0b0",side:"#a8744a",floor:"#3a2016",bright:2.8,sun:"#ffe6c0",rim:"#ff9a50",edge:.9}),i.add(new Ft(W,H),new Ot({map:i.picture(wallArt),roughness:.85,color:"#cfc2b4"}),[0,0,-30],{cast:!1});let r=i.paint({rough:.75}),a=i.paint({rough:.25,metal:.9});i.add(Xe([...Tt(_=>[it(12,560,56,3),"#8a5a3a",[n+_*157,s,-4]]),[it(326,12,56,3),"#8a5a3a",[n,s-277,-4]],[it(326,12,56,3),"#8a5a3a",[n,s+277,-4]]]),r),i.add(Xe([...Tt(_=>[[it(4,552,4,1.4),"#ffc85a",[n+_*153,s,25]],[be(9,24),"#ffc85a",[n+_*157,s+277,26]],[be(9,24),"#ffc85a",[n+_*157,s-277,26]]]),...Tt(_=>[it(310,4,4,1.4),"#ffc85a",[n,s+_*273,25]])]),a),await qn();let o=(_,w)=>{let E=_/2,b=_*.31,C=_*.44,y=(P,k)=>[[P-k,P],[P,P-k],[P,k-P],[P-k,-P],[k-P,-P],[-P,k-P],[-P,P-k],[k-P,P]],x=[[y(E,4),0],[y(E,4),w*.5],[y(C,4),w*.68],[y(b,3),w]],T=[],I=(...P)=>P.forEach(k=>T.push(...k)),M=(P,k)=>[...x[P][0][k%8],x[P][1]];for(let P=0;P<3;P++)for(let k=0;k<8;k++){let X=M(P,k),V=M(P,k+1),j=M(P+1,k),q=M(P+1,k+1);I(X,j,V),I(V,j,q)}for(let P=1;P<7;P++)I(M(3,0),M(3,P+1),M(3,P));let U=new yt;return U.setAttribute("position",new Ke(T,3)),U.setAttribute("uv",new Ke(new Float32Array(T.length/3*2),2)),U.computeVertexNormals(),U},l=i.pool(Xe([[o(29,27),"#fff",[0,0,-18]]]),260,i.paint({rough:.07,metal:.05,coat:1,env:1.5,emissive:"#ffffff",emissiveIntensity:.03})),c=i.pool(be(7,14),60,new At({color:new Re(5,2.2,.6)}),{cast:!1,take:!1}),h=_=>{let w=[];for(let[E,b,C,y]of[[0,13,28,2],[0,-13,28,2],[13,0,2,28],[-13,0,2,28]])w.push([Qt(C*_,y*_,2),"#fff",[E*_,b*_,0]]);return Xe(w)},f=i.pool(h(1),8,new At({transparent:!0,opacity:.85,vertexColors:!0}),{cast:!1,take:!1}),u=[i.lamp("#ff8a30",190),i.lamp("#ff8a30",190)],p=i.lamp("#ff9a40",260),m=GEMS.map(_=>new Re(_)),v=new Re("#5a4a44");p.position.set(e(SIDE+41),t(430),50);let d=(_,w,E,b)=>{let[C,y]=SHAPES[_.k],x=y.map(P=>P[0]),T=y.map(P=>P[1]),I=(Math.min(...x)+Math.max(...x)+1)/2,M=(Math.min(...T)+Math.max(...T)+1)/2,U=b/30;y.forEach(([P,k],X)=>l.put(e(w)+(P+.5-I)*b,t(E)-(k+.5-M)*b,4,0,Math.sin(i.time*.9+E)*.18,0,U,U,U,X===_.fire?i.tint("#ff7a2c"):m[_.k],X===_.fire?.8:.1))};return{frame(_,w){let E=i.dt;was=amb,typeof dirty<"u"&&dirty&&paintPile(),i.look(S.p?(S.vx-3.5)/12:0,0,w.shake),l.begin(),c.begin(),f.begin();let b=0;u.forEach(y=>y.intensity=0);let C=(y,x)=>{if(c.put(y,x,10,0,0,0,1+Math.sin(_*9+y)*.14),i.spark(0,y,x,16,24,24,0,i.tint("#ff8a30"),.6),b<2){let T=u[b++];T.position.set(y,x,34),T.intensity=700}};ashes&&(ashes+=E*22);for(let y=0;y<ROWS;y++){slide[y]&&(slide[y]=calm?0:Math.max(0,slide[y]-E*(6+(1-Math.min(1,slide[y]))*14)));let x=S.clear?.rows.includes(y),T=x?S.clear.t/.36:0,I=ashes&&y>ROWS-1-ashes;for(let M=0;M<COLS;M++){let U=S.grid[y][M];if(!U)continue;let P=U>FIRE,k=e(X0+(M+.5)*30),X=t(Y0+(y+.5-slide[y])*30),V=1,j=0,q=0,D=.05;if(x){let F=Math.max(0,T*1.7-Math.abs(M-4.5)*.13);if(V=Math.max(0,1-F),j=F*90,q=F*3,D=.4+F*3,!V)continue}l.put(k,X,j,q,q*.7,0,V,V,V,I?v:m[(P?U-FIRE:U)-1],I?0:D),P&&!I&&!x&&C(k,X)}x&&i.spark(1,n,t(Y0+(y+.5)*30),30,330*Math.min(1,T*2.4),26,0,i.tint("#ffe2a0"),1-T)}if(S.p&&!S.over){let y=S.p.y;for(;fits(S.p.x,y+1);)y++;let x=m[S.p.k],T=S.p.n/2;if(y>S.p.y)for(let[j,q]of S.p.cells)f.put(e(X0+(S.p.x+j+.5)*30),t(Y0+(y+q+.5)*30),6,0,0,0,.94,.94,1,x);let I=calm?1:1-Math.exp(-E*34);S.vx+=(S.p.x-S.vx)*I,S.vy+=(S.p.y-S.vy)*I,S.spin=(S.spin||0)*(1-I*.7);let M=S.rest>.02?.5+.5*Math.sin(S.rest*26):0,U=e(X0+(S.vx+T)*30),P=t(Y0+(S.vy+T)*30),k=Math.sin(S.spin),X=Math.cos(S.spin),V=Dn((S.p.x-S.vx)*.35,-.5,.5);S.p.cells.forEach(([j,q],D)=>{let F=(j+.5-T)*30,J=-(q+.5-T)*30,ne=U+F*X-J*k,ae=P+F*k+J*X,pe=D===S.p.fire;l.put(ne,ae,7,0,V,S.spin,1,1,1,pe?i.tint("#ff7a2c"):x,.16+M*.6+(pe?.5:0)),i.phone||i.halo(ne,ae,-6,30,GEMS[S.p.k],.22),pe&&C(ne,ae)})}for(let y of streaks){y.age+=E;let x=1-y.age/.26;if(!(x<=0))for(let[T,I]of y.cells){let M=e(X0+(T+.5)*30),U=(y.n+1)*15;i.spark(1,M,t(Y0+I*30)+U,10,U*1.2,16,1.571,i.tint(GEMS[y.k]),x*.7),i.spark(0,M,t(Y0+(I+.5)*30),22,26,26,0,i.tint("#ffffff"),x*.5)}}streaks=streaks.filter(y=>y.age<.26),S.next.slice(0,3).forEach((y,x)=>d(y,SIDE+41,66+x*68,x?17:19.5)),S.hold&&!S.held&&d(S.hold,SIDE+41,310,18),l.end(),c.end(),f.end(),p.intensity=700+Math.sin(_*13)*90+Math.sin(_*29)*60;for(let y=0;y<6;y++){let x=(_*1.3+y/6)%1;i.spark(0,e(SIDE+41)+Math.sin(_*5+y*2.1)*12*x,t(462-x*50),20+x*10,24*(1-x)+5,30*(1-x)+6,0,i.tint(y%2?"#ffb040":"#ff5a20"),(1-x)*.8)}i.effects(w.box,24)}}}};var _x=new Re,pw=new Re,Fb=(i,e,t,n,s=2)=>i.picture(xs(e,t,n,s)),vx={eye:[0,-300],sway:.05,dark:.7,bloom:.42,async build(i){let{X:e,Y:t}=i,n=(x,T)=>[e(x*30+15),t(T*30+15)];i.light({top:"#8f9cff",side:"#4a4a90",floor:"#1a1638",power:.6,bright:2.1,sun:"#dfe4ff",rim:"#ff8ad0",edge:.8});let s=new en({roughness:.32,metalness:.2,clearcoat:.6,clearcoatRoughness:.2,bumpMap:Fb(i,60,60,x=>{x.fillStyle="#888",x.fillRect(0,0,60,60),x.strokeStyle="#222",x.lineWidth=1.5,x.strokeRect(0,0,30,30),x.strokeRect(30,30,30,30),x.strokeRect(0,30,30,30),x.strokeRect(30,0,30,30)}),bumpScale:2});s.bumpMap.wrapS=s.bumpMap.wrapT=wi,s.bumpMap.repeat.set(7.5,7.5),i.add(new Ft(450,450),s,[0,0,0],{cast:!1}),i.add(new Ft(1200,1200),new At({color:"#05060f"}),[0,0,-3],{cast:!1,take:!1});let r=i.paint({rough:.28,metal:.25,coat:.8}),a=i.pool(Pt(8.4,7.4,19,"z",28),230,r),o=i.pool(it(30,15.6,19,2),460,r),l=new At({color:"#fff"}),c=i.pool(it(30,2,1.6,.6,1),460,l,{cast:!1,take:!1}),h=i.pool(Pt(1.5,1.5,1.6,"z",12),230,l,{cast:!1,take:!1}),f=i.pool(be(3.3,14),230,new Ot({color:"#ffd98a",roughness:.25,metalness:.6,emissive:"#ffb040",emissiveIntensity:.7})),u=i.pool(Nn(Gs(11,5),5,1.4),8,new Ot({color:"#ffc830",roughness:.2,metalness:.8,emissive:"#ff9a10",emissiveIntensity:.8}));await qn();let p=()=>i.add(Xe([[be(1,32),"#6fe08a",[0,0,0],[0,0,0],[11.4,11,11]],[be(1,24),"#d8ffc8",[2.4,0,-1],[0,0,0],[9.8,9.2,9.6]],...Tt(x=>[[be(3.9,18),"#fff",[6.4,x*4.4,6.4]],[be(2.1,12),"#102418",[8.6,x*4.2,8.2]],[be(.7,6),"#fff",[9.6,x*3.4,9.6]],[be(1,12),"#3fae62",[-1,x*7,-9],[0,0,0],[5,3,2.4]],[be(1.4,8),"#ff9a9a",[8.4,x*6.6,2]],[Nn(Mi(T=>{T.moveTo(0,0),T.quadraticCurveTo(-1,7,-9,9),T.quadraticCurveTo(-8,1,0,0)}),1.2,.4),"#3fc25a",[-1,x*.4,12],[x*-.3,-.5,x>0?0:1.9]]]),[Pt(.8,.8,5,"z",8),"#2f8a44",[-.6,0,11]],[Qt(.8,5,1),"#1d5a34",[11,0,0]]]),i.paint({rough:.3,coat:.8})),m=[p(),p()],v=i.pool(Xe([[be(1,28),"#fff",[0,0,1],[0,0,0],[11,10.6,11.4]],...Tt(x=>[[Mn(2.7,8,"z",14),"#fff3d8",[-1,x*6.6,13],[x*-.45,-.2,0]],[be(3.6,16),"#ffffff",[7.4,x*4.2,5.4]],[be(1,10),"#dddddd",[-3,x*6,-8.6],[0,0,0],[5,3.6,3]]]),[Nn(Mi(x=>{x.moveTo(-5,1.6);for(let T=0;T<5;T++)x.lineTo(-4+T*2,-1.8),x.lineTo(-3+T*2,1.6)}),1,.1),"#fff",[10.6,0,-2.6],[1.571,1.571,0]]]),10,i.paint({rough:.32,coat:.7})),d=i.pool(be(1.9,12),24,i.paint({rough:.15,color:"#1a0c18"})),_=i.pool(it(1.6,6,1.8,.6,1),24,i.paint({rough:.5,color:"#2a1020"})),w=i.lamp("#8df5a8",190,1.3),E=Array.from({length:2},()=>i.lamp("#ffd24a",130)),b=0,C=null,y=0;return{frame(x,T){if(b!==S.level){b=S.level;let q=theme(),D=maze(),F=(J,ne)=>ne>=0&&ne<N&&J>=0&&J<N&&D[ne][J]==="#";r.color.set(q.wall).multiplyScalar(1.9),s.color.set(q.floor).multiplyScalar(2.2),l.color.set(q.edge).multiplyScalar(2.1);for(let J of[a,o,c,h])J.begin();for(let J=0;J<N;J++)for(let ne=0;ne<N;ne++)if(F(ne,J)){let[ae,pe]=n(ne,J);a.put(ae,pe,9.5),h.put(ae,pe,19.6),F(ne+1,J)&&(o.put(ae+15,pe,9.5),c.put(ae+15,pe,19.6)),F(ne,J+1)&&(o.put(ae,pe-15,9.5,0,0,1.571),c.put(ae,pe-15,19.6,0,0,1.571))}for(let J of[a,o,c,h])J.end()}let I=S.power>0,M=Math.sin(x*4),[U,P]=place(S.hero),k=n(U,P);tense=I&&run,i.look((U-7)/15,(7-P)/15,T.shake),f.begin(),u.begin();let X=0;E.forEach(q=>q.intensity=0);for(let q=0;q<N;q++)for(let D=0;D<N;D++){let F=S.dots[q][D];if(!F)continue;let[J,ne]=n(D,q);if(F===1){let ae=Math.max(0,Math.sin(x*3-(D+q)*.45));f.put(J,ne,6+ae*3,0,0,0,1+ae*.3)}else if(u.put(J,ne,13+M*2,.5,x*2+D,.2,1.05+M*.08,1.05+M*.08,1),i.halo(J,ne,4,38,"#ffd24a",.7),X<2){let ae=E[X++];ae.position.set(J,ne,26),ae.intensity=320}}f.end(),u.end(),w.position.set(k[0],k[1],46),w.color.copy(i.tint(I?"#ffc04a":"#9dffb8")),w.intensity=S.over?0:I?900:420,i.halo(k[0],k[1],2,I?120:80,I?"#ffb83c":theme().edge,I?.5:.25);let V=Math.atan2(-S.face[1],S.face[0]);y+=Math.atan2(Math.sin(V-y),Math.cos(V-y))*(1-Math.exp(-i.dt*20));let j=(S.hero.dx||S.hero.dy)&&run?Math.abs(Math.sin(x*11)):0;m.forEach((q,D)=>{let F=D?U+(U<7?N:-N):U;q.visible=!S.over&&(D===0||U<.6||U>N-1.6);let[J,ne]=n(F,P);q.position.set(J,ne,11+j*4),q.rotation.set(Math.sin(x*11)*.1*j,-.5,y),q.scale.set(1.08+j*.05,1.08,1.08-j*.07)}),v.begin(),d.begin(),_.begin();for(let q of S.bots){if(q.out>.5)continue;let[D,F]=place(q),J=I,ne=J&&S.power<2&&(x*6|0)%2,ae=q.out>0?1-q.out*2:1,pe=q.dx||q.dy?Math.atan2(-q.dy,q.dx):-1.571,ee=Math.abs(Math.sin(x*8+q.i)),Me=J?i.tint(ne?"#ffffff":"#3f6cff"):i.tint(MONSTERS[q.i]);q.turn3=(q.turn3??pe)+Math.atan2(Math.sin(pe-(q.turn3??pe)),Math.cos(pe-(q.turn3??pe)))*(1-Math.exp(-i.dt*14));for(let De of D<.6?[0,N]:D>N-1.6?[0,-N]:[0]){let[Ce,ie]=n(D+De,F),Ee=q.turn3,qe=11+ee*2.4,Be=Math.cos(Ee),Ze=Math.sin(Ee),Je=Math.cos(-.45),ve=Math.sin(-.45);v.put(Ce,ie,qe,Math.sin(x*8+q.i)*.08,-.45,Ee,ae*1.06,ae*(1.06+ee*.03),ae*(1.06-ee*.04),Me,J?.25:.06);for(let Ne of[-1,1]){let se=Ne*4.2,le=6.2,oe=10.4*Je+le*ve,me=-10.4*ve+le*Je;if(d.put(Ce+(oe*Be-se*Ze)*ae,ie+(oe*Ze+se*Be)*ae,qe+me*ae,0,0,0,J?.7*ae:ae),!J){let Ie=9.6*Je+10.4*ve,ze=-9.6*ve+10.4*Je;_.put(Ce+(Ie*Be-se*Ze)*ae,ie+(Ie*Ze+se*Be)*ae,qe+ze*ae,0,0,Ee+Ne*.5,ae)}}i.halo(Ce,ie,2,28,J?"#5f8cff":MONSTERS[q.i],.32)}}v.end(),d.end(),_.end(),i.effects(T.box)},hud(){return S.power>0?(rounded(g,160,438,130,10,5,"#fff6"),rounded(g,162,440,126,6,3,"#1a0f05"),rounded(g,162,440,126*S.power/POWER,6,3,"#ffd24a"),!0):!1}}}},yx={eye:[0,-260],sway:.05,dark:.6,async build(i){let{X:e,Y:t}=i;flat&&(i.eye[1]=-330),i.light({top:"#cfe0ff",side:"#55689a",floor:"#1a2040",bright:2.9,sun:"#fff8ea"});let n=W/2,s=H/2,r=b=>xs(W,H,C=>{let y=C.createLinearGradient(0,0,W,H);y.addColorStop(0,"#1d6fd0"),y.addColorStop(1,"#0f4aa0"),C.fillStyle=y,C.fillRect(0,0,W,H),C.drawImage(clouds(90,90,7,30,x=>[255,255,255,Ln(x,.4,.8)*26]),0,0,W,H),C.strokeStyle="#f4f8ff",C.lineWidth=5,C.strokeRect(MARGIN,MARGIN,W-MARGIN*2,H-MARGIN*2),C.lineWidth=2.5,C.beginPath(),flat?(C.moveTo(MARGIN,H/2),C.lineTo(W-MARGIN,H/2)):(C.moveTo(W/2,MARGIN),C.lineTo(W/2,H-MARGIN)),C.stroke(),C.textAlign="center",C.textBaseline="middle",C.font=`900 ${B*.25}px system-ui,sans-serif`;for(let x of[0,1]){let[T,I]=xy(x?A*.27:A*.73,B/2);C.save(),C.translate(T,I),x&&mode===3&&!flat&&C.rotate(Math.PI),C.globalAlpha=.5,C.fillStyle=COLOR[x],C.strokeStyle="#fff",C.lineWidth=2,C.fillText(b[x],0,4),C.globalAlpha=.28,C.strokeText(b[x],0,4),C.restore()}},2),a=new en({map:i.picture(r([0,0])),roughness:.5,clearcoat:.25,clearcoatRoughness:.4,envMapIntensity:.5});i.add(new Ft(W,H),a,[0,0,0],{cast:!1}),i.add(Xe([[it(W+14,9,14,2),"#e9eef8",[0,s+3,-4]],[it(W+14,9,14,2),"#e9eef8",[0,-s-3,-4]],[it(9,H+14,14,2),"#e9eef8",[n+3,0,-4]],[it(9,H+14,14,2),"#e9eef8",[-n-3,0,-4]]]),i.paint({rough:.3,metal:.5}));let o=xs(256,32,b=>{b.strokeStyle="#ffffffd0",b.lineWidth=1;for(let C=0;C<=64;C++)b.beginPath(),b.moveTo(C*4,0),b.lineTo(C*4,32),b.stroke();for(let C=0;C<=8;C++)b.beginPath(),b.moveTo(0,C*4),b.lineTo(256,C*4),b.stroke();b.fillStyle="#fff",b.fillRect(0,0,256,4)},3),l=flat?H:W,c=i.picture(o),h=i.add(new Ft(l,27).rotateX(Math.PI/2),new Ot({map:c,transparent:!0,side:In,alphaTest:.25,roughness:.8}),[0,0,14]),f=i.add(Xe([[Qt(l,4.4,3),"#ffffff",[0,0,27]],...Tt(b=>[[Pt(3.4,3.4,34,"z",16),"#2a3350",[b*l/2,0,16]],[be(4.2,16),"#ffd24a",[b*l/2,0,34]]])]),i.paint({rough:.25,metal:.7}));flat&&(h.rotation.z=f.rotation.z=Math.PI/2),await qn();let u=b=>i.pool(Xe([[Pt(53,53,7,"y",64),"#c98a4a",[0,0,0],[0,0,0],[1,1,.42]],[Pt(51,51,9.4,"y",64),b,[0,0,0],[0,0,0],[1,1,.41]],[it(15,10,34,4),"#a8652e",[0,-1,-24]],[kt(53,1.6,64).rotateX(Math.PI/2),"#f2d9b0",[0,0,0],[0,0,0],[1,1,.42]]]),1,i.paint({rough:.42,coat:.4})),p=[u("#e8283f"),u("#1f7fe0")],m=i.pool(Xe([[be(R,32),"#fff6e0"],[kt(R*.99,.5,40),"#e8a050",[0,0,0],[.6,.3,0]]]),6,i.paint({rough:.35,coat:.3})),v=i.gifts(GIFTS),d=i.lamp("#ffe0b0",190),_=i.add(Xe([[Nn(Mi(b=>{b.moveTo(16,0),b.lineTo(-9,-13),b.lineTo(-3,0),b.lineTo(-9,13)}),6,1.4),"#fff"]]),i.paint({rough:.3,emissive:"#ffffff",emissiveIntensity:.3})),w="0,0,1",E=b=>{let C=Ln(b.va>0?b.a:A-b.a,b.va>0?b.from:A-b.from,A-EDGE-R);return Math.abs(Math.sin(C*Math.PI*1.5))*(C<.667?1:.55)};return{frame(b,C){S.cheer=Math.max(0,(S.cheer||0)-i.dt*.7);let y=S.points.join()+","+mode;y!==w&&(w=y,a.map.dispose(),a.map=i.picture(r(S.points)));let x=S.balls[0],T=x?xy(x.a,x.b):[W/2,H/2];if(i.look((T[0]-W/2)/W,(H/2-T[1])/H,C.shake),S.pads.forEach((I,M)=>{let U=Math.sin(I.swing*3.14)*16,[P,k]=xy(ends[M]+(M?-U:U)+(M?-6:6),I.b),X=I.size/107,V=Dn(I.v/3200,-.35,.35),j=flat?M?-1.571:1.571:M?Math.PI:0,q=p[M];if(q.begin(),q.put(e(P),t(k),15,-.5-I.swing*.5,0,j+V*(flat?-1:M?1:-1)*.6,X,1,1,null,(I.fire?.8:0)+I.swing*.25+(I.big>0&&I.big<2.5&&(b*8|0)%2?.4:0)),q.end(),i.halo(e(P),t(k),1,I.size*.6,I.fire?"#ff8a30":COLOR[M],I.fire?.9:.3+I.swing*.4),I.fire&&run&&Math.random()<.5){let D=I.b+(Math.random()-.5)*I.size,F=xy(ends[M],D);box.add({x:F[0],y:F[1],vx:Math.random()*40-20,vy:Math.random()*40-20,r:9,life:.4,color:pick(["#ff9a3c","#ffd27a"]),fall:0})}}),m.begin(),d.intensity=0,S.balls.forEach((I,M)=>{let[U,P]=xy(I.a,I.b),k=R+E(I)*46,X=I.fire?"#ff8a30":COLOR[I.by];m.put(e(U),t(P),k,b*9,I.spin*.01,0),I.trail.forEach(([V,j],q)=>{let[D,F]=xy(V,j),J=(q+1)/I.trail.length;i.spark(0,e(D),t(F),k*.9,R*(I.fire?2.6:1.5)*J,R*(I.fire?2.6:1.5)*J,0,i.tint(X),J*(I.fire?.6:.25))}),I.fire&&i.halo(e(U),t(P),k,50,"#ffb040",1),M||(d.position.set(e(U),t(P),k+20),d.color.copy(i.tint(I.fire?"#ff9a40":"#ffe8c0")),d.intensity=I.fire?1400:260)}),m.end(),v.begin(),S.gift&&(S.gift.t>2||(b*8|0)%2||calm)){let[I,M]=xy(S.gift.a,S.gift.b);v.put(S.gift.kind,e(I),t(M),26)}if(_.visible=S.wait>0&&S.wait<1.3&&run&&!S.over,_.visible){let I=S.to===0?1:-1,[M,U]=xy(A/2+I*(56+Math.sin(b*9)*6),B/2),P=1-S.wait%.43/.43;_.position.set(e(M),t(U),12),_.rotation.set(0,0,flat?I>0?Math.PI:0:I*-Math.PI/2),_.children[0].material.color.copy(i.tint(COLOR[S.to]));let[k,X]=xy(A/2,B/2);i.spark(2,e(k),t(X),30,16+P*44,16+P*44,0,i.tint(COLOR[S.to]),1-P,.2)}i.effects(C.box,18)},hud(){if(!(S.rally>3&&run&&S.wait<=0))return!1;let[b,C]=flat?[A/2,34]:[W-46,A/2-20];return g.globalAlpha=.9,g.textAlign="center",g.font="900 20px system-ui,sans-serif",g.fillStyle="#ffe27a",g.strokeStyle="#0009",g.lineWidth=4,g.lineJoin="round",g.strokeText("\xD7"+S.rally,b,C),g.fillText("\xD7"+S.rally,b,C),g.globalAlpha=1,!0}}}},Mx={eye:[0,-330],sway:.04,sunAt:[-.55,.45,1],async build(i){let{X:e,Y:t}=i,n=D=>t(mid(D));i.light({top:"#bfe2ff",side:"#a8c8a0",floor:"#3a5a30",bright:3.1,sun:"#fff2d8"});let s=i.picture(land),r=(D,F,J,ne)=>{let ae=new Ft(W,F-D),pe=ae.attributes.uv;for(let ee=0;ee<4;ee++)pe.setY(ee,1-(pe.getY(ee)>.5?D:F)/H);return i.add(ae,new Ot({map:s,roughness:ne}),[0,t((D+F)/2),J],{cast:!1})};i.add(new Ft(1500,1500),new Ot({color:"#3f8a34",roughness:1}),[0,0,-12],{cast:!1}),r(240,280,0,.95),r(280,480,-4,.8),r(480,H,0,.95);let a=i.water({x:0,y:t(120),w:W+200,h:240,z:-9,deep:"#0b5f86",light:"#2fbfd6",scale:1.5,flow:[6,0]}),o=i.paint({rough:.9});i.add(Xe([[it(W+200,5,10,1.5),"#5f9e3a",[0,t(241),-4]],[it(W+200,5,7,1.5),"#d8cfc0",[0,t(280),-2]],[it(W+200,5,7,1.5),"#d8cfc0",[0,t(480),-2]],...[0,1,2,3,4,5].map(D=>{let F=D?NESTS[D-1]+30:-60,J=D<5?NESTS[D]-30:W+60;return[it(J-F,44,20,5),"#57a83e",[e((F+J)/2),t(16),-1]]})]),o);let l=dice(12),c=i.pool(Xe([-.5,-.2,.15,.45].map((D,F)=>[Mn(1.1,10+F%2*3,"z",4),F%2?"#8fd860":"#5cb044",[D*4,(F%3-1)*1.2,4],[0,D,0]])),190,o).begin(),h=i.pool(Xe([...[0,1,2,3,4].map(D=>[be(2,8),"#fff",[Math.cos(D*1.257)*2.6,Math.sin(D*1.257)*2.6,6],[0,0,0],[1,1,.5]]),[be(1.6,8),"#ffc93d",[0,0,6.8]],[Pt(.4,.4,6,"z",5),"#3c8a40",[0,0,3]]]),60,o).begin();for(let D=0;D<150;D++){let F=D%3;c.put(l()*(W+40)-W/2-20,t(F===0?244+l()*32:F===1?486+l()*46:l()*30-4),F===2?9:0,0,0,l()*6,.5+l()*.4)}for(let D=0;D<44;D++)h.put(l()*W-W/2,D%2?t(246+l()*28):t(486+l()*42),0,0,0,l()*6,.7+l()*.4,void 0,void 0,i.tint(["#ffffff","#ff9ac8","#ffe08a","#b8c8ff"][D%4]));c.end(),h.end(),await qn();let f=i.paint({rough:.85}),u=i.pool(Xe([[Pt(15,15,1,"x",28),"#8a5a34"],...[0,1,2,3,4,5,6].map(D=>{let F=D*.9;return[Qt(.96,2,1.2),D%2?"#6a4226":"#a06c40",[0,Math.cos(F)*15,Math.sin(F)*15],[F+1.571,0,0]]})]),20,f),p=i.pool(Xe([[Pt(14.6,14.6,1.6,"x",28),"#e0b078"],[kt(9,.9,28).rotateY(1.571),"#b07a46",[.9,0,0]],[kt(4.6,.8,24).rotateY(1.571),"#b07a46",[.9,0,0]]]),40,f),m=i.pool(be(1,10),60,o),v=i.pool(Xe([[be(1,26),"#2f8a5a",[0,0,2],[0,0,0],[15.5,14,9]],...[0,1,2,3,4,5].map(D=>[Pt(4.6,3.6,2,"z",6),"#1d6a44",[Math.cos(D*1.047)*8.6,Math.sin(D*1.047)*8,8],[Math.sin(D*1.047)*-.5,Math.cos(D*1.047)*.5,0]]),[Pt(5,4,2,"z",6),"#1d6a44",[0,0,10.6]],[kt(14.6,1.8,36),"#c8e07a",[0,0,0],[0,0,0],[1,.92,1]],[be(5,18),"#8fd060",[17.5,0,3]],...Tt(D=>[[be(1.2,8),"#101a10",[20.6,D*2.6,5.4]],[be(1,12),"#7cc050",[9,D*13,-1],[0,0,D*.7],[6,3,1.6]],[be(1,12),"#7cc050",[-9,D*12,-1],[0,0,D*-.7],[5,2.6,1.6]]])]),40,i.paint({rough:.4,coat:.4})),d=(D,F,J=5.4)=>[[Pt(J,J,4.4,"y",22),"#15171c",[D,F,J-1]],[Pt(J*.55,J*.55,4.8,"y",16),"#c8ced8",[D,F,J-1]]],_=(D,F=13,J)=>D.flatMap(ne=>Tt(ae=>d(ne,ae*F,J))),w=(D,F=9,J=8)=>Tt(ne=>[[be(2,10),[3.4,2.9,1.8],[D,ne*F,J]],[Qt(1,4,2.4),[2.6,.15,.1],[-D,ne*F,J]]]),E="#16283c",b=(D,F=[])=>Xe([[it(50,25,11,4.5,4),D,[0,0,8]],[it(28,21,11,5,4),D,[-3,0,17]],[it(29,18,8,3),E,[-3,0,16.6]],[it(23,21.6,6,2),E,[-3,0,17]],..._([-15,15]),...w(25),...F]),C=i.paint({rough:.18,metal:.25,coat:1}),y={car:["#ff4a5c","#3f8cff","#b06bff"].map(D=>b(D,[[Qt(44,3,.6),"#fff",[0,0,13.6]]])),taxi:["#ffc21f","#ffc21f","#ffc21f"].map(D=>b(D,[[it(8,12,5,1.6),"#fff",[-3,0,24]],...[-16,-8,0,8,16].flatMap(F=>Tt(J=>[Qt(4,.6,3),"#111",[F,J*12.6,9]]))])),tractor:["#3fae4a","#e0503a","#3f7fd0"].map(D=>Xe([[it(28,14,13,3),D,[10,0,13]],[it(18,17,18,3),D,[-10,0,19]],[it(16,18,9,2),E,[-10,0,22]],[Pt(1.4,1.4,12,"z",10),"#333",[14,4,24]],..._([-13],13,10),..._([16],11,5.4),...w(24,5,13)])),truck:["#e8643c","#3c9ad8","#7a5acc"].map(D=>Xe([[it(24,28,24,4),D,[38,0,16]],[it(9,25,10,2),E,[46,0,21]],[it(68,29,3,1),"#6a4a30",[-14,0,8]],...[-10,0,10].map(F=>[Pt(6,6,60,"x",18),"#a8703c",[-15,F,15]]),...[-5,5].map(F=>[Pt(6,6,60,"x",18),"#b87c44",[-15,F,24.6]]),..._([-36,-20,36],14,6.4),...w(50,10,9)])),bus:["#f0902c","#2cb0a0","#d84c7c"].map(D=>Xe([[it(114,31,28,5,4),D,[0,0,18]],[Qt(104,31.6,9),E,[0,0,22]],[it(4,27,14,1),E,[56,0,21]],[Qt(96,32,2),"#fff",[0,0,12]],...[-30,0,30].map(F=>[it(18,14,4,1.5),"#f4f4f4",[F,0,33]]),..._([-38,36],15,6.6),...w(57,11,9)]))},x={};for(let D in y)await qn(),x[D]=y[D].map(F=>i.pool(F,8,C));let T=i.paint({rough:.28,coat:.8}),I=new Jt,M=D=>{let F=i.add(D,T);return I.add(F),F};I.rotation.order="ZXY",i.scene.add(I),M(Xe([[be(1,28),"#6fd044",[0,-1,7],[0,0,0],[11,13,7.6]],[be(1,22),"#eaffb8",[0,1,4],[0,0,0],[9,11.4,5.4]],...Tt(D=>[[be(4.4,18),"#6fd044",[D*5.6,8.4,12.4]],[be(3.5,16),"#fff",[D*5.9,9.6,13.6]],[be(1.9,12),"#14201a",[D*6,11.4,15]],[be(.6,6),"#fff",[D*5.4,12.6,16.2]],[be(1.6,8),"#ff9a8a",[D*7,10.6,7]],[be(1,12),"#58b834",[D*9.6,7,3],[0,0,0],[3,5,2.6]]]),...[-5,0,5].map((D,F)=>[be(1,10),"#4a9e2e",[D,-5-F%2*3,13],[0,0,0],[2,2,1]])]));let U=Tt(D=>{let F=M(Xe([[be(1,14),"#58b834",[D*2,-4,0],[0,0,D*.5],[4,8,3.4]],[be(1,12),"#58b834",[D*3,-11,-1],[0,0,D*-.5],[5,2.6,1.6]]]));return F.position.set(D*8.4,-4,4.4),[F]}).flat(),P=i.pool(Xe([[Nn(Mi(D=>{D.moveTo(0,0),D.absarc(0,0,21,.25,aa-.25),D.lineTo(0,0)}),3,1,30),"#4fb848"],[kt(19,.8,36),"#9be07a",[0,0,3]]]),5,i.paint({rough:.5,coat:.3})),k=i.pool(Xe([[be(1,22),"#7fdc4a",[0,0,7],[0,0,0],[11,11,8]],...Tt(D=>[[be(4,14),"#fff",[D*5,-5,14]],[be(2,10),"#14201a",[D*5,-7.6,15.4]]]),...[-5,0,5].map(D=>[Mn(2.4,7,"z",8),"#ffd24a",[D,1,18]]),[kt(6,1.3,20),"#ffd24a",[0,1,15]]]),5,T),X=i.add(Xe([[be(1,12),"#28324a",[0,0,0],[0,0,0],[3,4.6,3]],...Tt(D=>[[be(1.7,10),"#ff4a5c",[D*1.7,-3.8,1.4]],[be(1,10),"#dff6ff",[D*5,1,2],[0,0,D*.5],[5,2.4,.5]]])]),T),V=i.pool(Xe([0,1].flatMap(D=>[...Array(7)].map((F,J)=>{let ne=J/7*aa+D*.45,ae=6-D*2.4;return[be(1,10),D?"#ffd0ea":"#ff8ac4",[Math.cos(ne)*ae,Math.sin(ne)*ae,3+D*2.4],[0,0,ne],[5,2.6,1.6]]})).concat([[be(2.6,12),"#ffd24a",[0,0,6]]])),10,i.paint({rough:.5})),j=[i.lamp("#ffe9a0",200),i.lamp("#ffe9a0",200),i.lamp("#ffe9a0",200)],q=i.lamp("#e8ff9a",170);return{frame(D,F){let J=i.dt;was=amb,dusk+=Math.max(-J*.5,Math.min(J*.5,(S.level%2?0:1)-dusk));let ne=dusk;i.sun.intensity=2.15-ne*1.55,i.sun.color.copy(i.tint("#fff2d8")).lerp(i.tint("#8aa0ff"),ne),i.scene.environmentIntensity=.46-ne*.32,i.sky.intensity=.5-ne*.3,a.userData.U.dim.value=1-ne*.6;let[ae,pe]=where();i.look((ae-220)/440,(268-pe)/536,F.shake),u.begin(),p.begin(),m.begin(),v.begin();for(let ie in x)x[ie].forEach(Ee=>Ee.begin());j.forEach(ie=>ie.intensity=0);let ee=0;for(let ie of S.things){if(ie.x>W+60||ie.x+ie.len<-60)continue;let Ee=n(ie.r);ie.dip=Math.max(0,(ie.dip||0)-J*3);let qe=e(ie.x+ie.len/2);if(ie.kind==="log"){let Be=-3-ie.dip*4+Math.sin(D*2+ie.n*2)*1.2,Ze=Math.sin(D*.8+ie.n)*.12;u.put(qe,Ee,Be,Ze,0,0,ie.len,1,1);for(let Je of[-1,1])p.put(qe+Je*ie.len/2,Ee,Be,0,Je>0?0:Math.PI,0);for(let Je=0;Je<3;Je++)m.put(qe+((Je*53+ie.n*31)%100/100-.5)*ie.len*.8,Ee+(Je-1)*5,Be+13,0,0,0,7,4,2.4,i.tint("#6fb84a"))}else if(ie.kind==="turtle"){let Be=afloat(ie),Ze=Math.round(ie.len/39);for(let Je=0;Je<Ze;Je++)v.put(e(ie.x+19.5+Je*39),Ee,-3-(1-Be)*22-ie.dip*4+Math.sin(D*2.4+Je)*1.2,Math.sin(D*3+Je)*.08,0,Math.PI+Math.sin(D*2+Je)*.06,1);if(ie.dive&&Be<1&&Be>0)for(let Je=0;Je<Ze;Je++)i.spark(2,e(ie.x+19.5+Je*39),Ee,0,14+(1-Be)*10,14+(1-Be)*10,0,i.tint("#e6ffff"),(1-Be)*.7,.15)}else{let Be=Math.sign(ie.v);x[ie.kind][ie.look].put(qe,Ee,-4+Math.abs(Math.sin(D*24+ie.n))*.5,0,0,Be>0?0:Math.PI,1.02);let Ze=e(Be>0?ie.x+ie.len:ie.x);if(ne>.05&&(i.spark(4,Ze+Be*42,Ee,4,64,22,0,i.tint("#ffe9a0"),ne*.7),ee<3&&ie.r%2)){let Je=j[ee++];Je.position.set(Ze+Be*34,Ee,20),Je.intensity=ne*900}}}u.end(),p.end(),m.end(),v.end();for(let ie in x)x[ie].forEach(Ee=>Ee.end());P.begin(),k.begin(),V.begin(),S.nests.forEach((ie,Ee)=>{let qe=e(NESTS[Ee]),Be=t(21),Ze=-5+Math.sin(D*2+Ee);P.put(qe,Be,Ze,0,0,Ee*1.3,1),ie?k.put(qe,Be,Ze+3,0,0,Math.sin(D*2+Ee)*.1):i.halo(qe,Be,0,28,"#e8ff9a",.3),V.put(qe+17,Be-11,Ze+2,0,0,Ee,.62)});for(let ie=0;ie<5;ie++)V.put(e((ie*97+30)%W),t(60+ie*37%170+(ie%2?18:-18)),-8,0,0,ie,.5);P.end(),k.end(),V.end(),X.visible=S.fly.at>=0&&!S.nests[S.fly.at],X.visible&&(X.position.set(e(NESTS[S.fly.at])+Math.sin(D*5)*6,t(19)+Math.cos(D*7)*4,16),X.rotation.set(0,Math.sin(D*60)*.3,0),i.halo(X.position.x,X.position.y,12,22,"#8ff0ff",.7));let Me=ghost&&(S.dead>0||S.over),De=S.hop?Math.min(1,S.hop.t/HOP):0,Ce=Math.sin(De*3.14);if(S.nudge=Math.max(0,(S.nudge||0)-J*6),I.visible=!0,Me){let ie=Math.min(1,D-ghost.at);I.position.set(e(ghost.x)+Math.sin(ie*9)*7,t(ghost.y)+ie*20,ghost.how==="water"?6-ie*40:10+ie*60),I.rotation.set(ie*3,0,ie*7),I.scale.setScalar(1.1*(1-ie*.7)),I.visible=ie<1}else S.over?I.visible=!1:(I.position.set(e(ae)+Math.sin(S.nudge*12)*3*S.nudge,t(pe),Ce*24+(river(S.r)&&!S.hop?9:0)+Math.sin(D*5)*.4),I.rotation.set(Ce*-.25,0,-S.face),I.scale.set(1.1,1.1+Ce*.22,1.1));if(U.forEach((ie,Ee)=>{ie.rotation.z=(Ee?1:-1)*(-.1-Ce*.2),ie.scale.y=1+Ce*.9}),q.position.set(e(ae),t(pe),50),q.intensity=S.over?0:130+ne*900,ne>.1)for(let ie=0;ie<12;ie++)i.spark(0,(ie*97+Math.sin(D*.6+ie)*22+W)%W-W/2,t(60+ie*61%200),30,7,7,0,i.tint("#e8ff7a"),ne*Math.max(0,Math.sin(D*1.7+ie*2)));i.effects(F.box,12)},hud(){let D=Math.max(0,S.time/TIME),F=S.time<10;return rounded(g,90,H-13,260,9,4.5,"#06180ecc"),rounded(g,92,H-11,256*D,5,2.5,F?(amb*6|0)%2?"#ff4a5c":"#ffb0b8":"#c6f56a"),rounded(g,94,H-10.5,Math.max(0,252*D),1.6,.8,"#fff9"),!0}}}},Sx={eye:[0,-330],sway:.04,sunAt:[-.55,.5,1],dark:.5,async build(i){let{X:e,Y:t}=i,n=(M,U)=>[e(px(M)),t(px(U))],s=[{light:{top:"#cfe0ff",side:"#b8a890",floor:"#6a5436",sun:"#fff0d0",bright:3},floor:["#dcc390","#cdb27c"],stone:"#a8b0c4",wall:"#7f88a0"},{light:{top:"#cff0ff",side:"#9cc890",floor:"#3a6a30",sun:"#fff6d8",bright:3.1},floor:["#8ed05a","#7cc04c"],stone:"#c8c0b0",wall:"#8a8274"},{light:{top:"#a878a0",side:"#6a3040",floor:"#3a1410",sun:"#ffb080",bright:2,power:.5,rim:"#ff5a20",edge:1.6},floor:["#5a4450","#4c3844"],stone:"#7a6070",wall:"#4a3644"}],r=new Ot({roughness:.9}),a=i.paint({rough:.7}),o=i.paint({rough:.75}),l=i.paint({rough:.7});i.add(new Ft(W-28,H-28),r,[0,0,0],{cast:!1}),i.add(new Ft(1500,1500),new Ot({color:"#1c1a24",roughness:1}),[0,0,-2],{cast:!1});let c=i.pool(Xe([[it(37,37,26,5),"#fff",[0,0,12]],[it(29,29,5,2.4),"#e8ecf6",[0,0,26]],[Pt(5,4,3,"z",20),"#c8ccd8",[0,0,29]],...Tt(M=>Tt(U=>[be(2,8),"#8a90a4",[M*11.5,U*11.5,28]]))]),60,a),h=i.pool(Xe([[it(35,35,31,2),"#c98a4c",[0,0,15.5]],...Tt(M=>[[it(36.6,6,33,1.4),"#8f5a2a",[0,M*15,15.6]],[it(6,36.6,33,1.4),"#8f5a2a",[M*15,0,15.6]]]),[it(38,5.4,2.4,.8),"#a8703a",[0,0,31],[0,0,.785],[.86,1,1]],[it(38,5.4,2.4,.8),"#a8703a",[0,0,31],[0,0,-.785],[.86,1,1]],...Tt(M=>Tt(U=>[be(1.5,8),"#f0d8a0",[M*15,U*15,32.4]]))]),100,l),f=i.pool(Xe([[it(39,22,34,4),"#fff",[0,0,14]],[it(16,20,12,3),"#e4e8f4",[0,0,35]]]),90,o).begin();for(let M=0;M<COLS+2;M++)for(let U of[-1,1])f.put(e(O+(M-.5)*40),U*(H/2-1));for(let M=0;M<ROWS;M++)for(let U of[-1,1])f.put(U*(W/2-1),t(px(M)),0,0,0,1.571);f.end(),await qn();let u=i.pool(Xe([[be(13.4,32),"#20222e",[0,0,13]],[Pt(4.6,4.6,5,"z",20),"#70788e",[0,4,25.4],[-.28,0,0]],[dn(1,6,"z"),"#d8b070",[1,6.6,31],[-.4,.25,0]],...Tt(M=>[[be(2.6,12),"#fff",[M*4.6,-11,16]],[be(1.3,8),"#111",[M*4.6,-13,16.6]]])]),12,i.paint({rough:.12,metal:.3,coat:1})),p=(M,U,P,k)=>Tt(X=>[[be(P,14),"#fff",[X*k,M,U]],[be(P*.55,10),"#160a18",[X*k,M-P*.62,U+P*.2]]]),m=[Xe([[be(1,28),"#5fd0ff",[0,0,10],[0,0,0],[14,13,13]],[kt(11,3.4,30),"#3fb0e8",[0,0,2.6]],...p(-11,13,4,4.8),[be(1,10),"#e6fbff",[-5,-5,21],[0,0,0],[3.4,2.4,1.6]]]),Xe([[be(9.6,26),"#a06bff",[0,0,14]],...Tt(M=>[[Nn(Mi(U=>{U.moveTo(0,5),U.lineTo(M*9,9),U.lineTo(M*19,4),U.lineTo(M*14,0),U.lineTo(M*12,-6),U.lineTo(M*7,-2),U.lineTo(0,-5)}),2,.7),"#6a3fd0",[M*7,1,14],[.5,M*-.25,0]],[Mn(3,8,"z",10),"#a06bff",[M*5,2,24]],[Mn(1.1,3.4,"z",8),"#fff",[M*2.4,-9.4,9],[Math.PI,0,0]]]),...p(-7.6,16,3.2,3.6)]),Xe([[be(1,28),"#ff6a2c",[0,0,11],[0,0,0],[12.5,12,12]],...[[0,1,24,6],[-6,2,21,4.6],[6,2,21,4.6],[0,8,18,5]].map(([M,U,P,k])=>[Mn(k,k*2.4,"z",12),[3.4,1.5,.25],[M,U,P]]),...Tt(M=>[[be(3.4,14),[3,2.6,1.2],[M*4.6,-9.4,13.4]],[be(1.7,8),"#2a0a04",[M*4.4,-12.4,13.6]],[Qt(6,1.6,1.6),"#6a1a08",[M*4.8,-11,17.6],[0,M*-.4,0]]])])].map(M=>i.pool(M,12,i.paint({rough:.25,coat:.9}))),v=i.paint({rough:.45,coat:.3}),d=new Jt,_=(M,U=[0,0,0])=>{let P=i.add(M,v,U);return d.add(P),P};d.rotation.order="ZXY",i.scene.add(d),_(Xe([[it(17,13,16,5),"#3f7fd8",[0,0,13]],[Qt(17.6,2,2.4),"#5a3a20",[0,-5.8,9]],[be(9.4,26),"#ffd8b0",[0,-.6,26]],...p(-8.4,27,2.2,3.6),[be(1,10),"#ff9a80",[0,-9.8,24],[0,0,0],[2,1.6,1.5]],[be(1,24),"#ffc22c",[0,1,30],[0,0,0],[11,11.4,8]],[kt(10.6,1.4,32),"#e09a14",[0,.6,29]],[Pt(3.6,3.6,3,"y",18),"#8890a0",[0,-10.6,33.6]],[Pt(2.7,2.7,1,"y",16),[5,4.4,2.8],[0,-12.4,33.6]],[it(11,6,11,2.4),"#8a5a30",[0,7.6,15]]]));let w=[...Tt(M=>[_(Xe([[dn(3,6,"z"),"#3f7fd8",[0,0,-3]],[be(3.3,12),"#fff3d8",[0,0,-9]]]),[M*10.4,0,19])]).flat(),...Tt(M=>[_(Xe([[dn(3.4,4,"z"),"#2a3a6a",[0,0,-2]],[it(7,10,5,2),"#5a3a22",[0,-1.6,-6]]]),[M*4.4,0,8])]).flat()],E=i.gifts(GIFTS),b=i.lamp("#ffe6a8",190),C=[i.lamp("#ff8a30",260),i.lamp("#ff8a30",260),i.lamp("#ff8a30",260)],y=i.lamp("#ffb040",110),x=-1,T=null,I=0;return{frame(M,U){if(typeof dirty<"u"&&dirty||T!==S.map){dirty=!1,T=S.map;let D=place();if(D!==x){x=D;let F=s[D];i.light(F.light),a.color.set(F.stone),o.color.set(F.wall),r.map?.dispose(),r.map=i.picture(xs(W-28,H-28,J=>{for(let ae=0;ae<ROWS;ae++)for(let pe=0;pe<COLS;pe++)J.fillStyle=F.floor[(pe+ae)%2],J.fillRect(pe*40,ae*40,40,40);J.drawImage(clouds(100,100,5+D,26,ae=>[0,0,0,Ln(ae,.42,.8)*60]),0,0,W,H);let ne=dice(8);for(let ae=0;ae<260;ae++)J.fillStyle=ae%2?"#ffffff1e":"#0000001c",J.beginPath(),J.arc(ne()*W,ne()*H,1+ne()*2,0,7),J.fill()},2)),r.needsUpdate=!0}c.begin(),h.begin(),S.map.forEach((F,J)=>F.forEach((ne,ae)=>{let[pe,ee]=n(ae,J);ne===1&&c.put(pe,ee),ne===2&&h.put(pe,ee,0,0,0,((ae*7+J*3)%3-1)*.03)})),c.end(),h.end()}let[P,k]=n(S.x,S.y);i.look(P/W,k/H,U.shake),E.begin();for(let D of S.gifts){let[F,J]=n(D.x,D.y);E.put(D.kind,F,J,20,.92)}u.begin(),y.intensity=0;for(let D of S.bombs){let[F,J]=n(D.x,D.y),ne=Ln(D.t,1,0),ae=1+Math.sin((FUSE-D.t)*(7+ne*16))*(.06+ne*.08),pe=calm?1:Math.min(1,(M-D.born)*7);_x.setRGB(1+ne*5,1,1),u.put(F,J,0,0,0,0,ae*pe,ae*pe,pe*(2-ae),_x,ne*(.5+Math.sin(M*22)*.5)*1.5),i.spark(0,F+2,J+10,36*pe,13+Math.sin(M*40)*4,13+Math.sin(M*40)*4,0,i.tint("#ffd050"),1),ne&&i.halo(F,J,2,44,"#ff3a20",ne*.7),y.position.set(F,J,46),y.intensity=260,run&&Math.random()<.35&&box.add({x:px(D.x)+2,y:px(D.y)-12,vx:Math.random()*60-30,vy:-Math.random()*60,r:3,life:.3,color:"#ffe27a",fall:120})}u.end(),C.forEach(D=>D.intensity=0);let X=0;for(let D of S.fire){let F=D.t/BURN,[J,ne]=n(D.x,D.y),ae=Math.min(1,(1-F)*9+.4)*(.5+Math.min(1,F*2.2)*.5),pe=Math.min(1,F*2.4);for(let ee=0;ee<3;ee++){let Me=M*9+ee*2.1+D.x*3+D.y;i.spark(3,J+Math.sin(Me)*7,ne+Math.cos(Me*1.3)*7,10+ee*9,23*ae,23*ae,0,i.tint("#a02c08"),pe*.5),i.spark(0,J+Math.sin(Me*1.7)*8,ne+Math.cos(Me)*8,14+ee*9,(25-ee*4)*ae,(25-ee*4)*ae,0,i.tint(["#ff5a14","#ff9a2c","#ffe08a"][ee]),pe)}if(D.kind==="mid"&&X<3){let ee=C[X++];ee.position.set(J,ne,46),ee.intensity=pe*1100}}m.forEach(D=>D.begin());for(let D of S.beasts){let[F,J]=spot(D),[ne,ae]=n(F,J),pe=D.dx||D.dy?Math.atan2(-D.dy,D.dx)+1.571:0;D.turn3=(D.turn3??pe)+Math.atan2(Math.sin(pe-(D.turn3??pe)),Math.cos(pe-(D.turn3??pe)))*(1-Math.exp(-i.dt*9));let ee=Math.sin(M*7+D.p),Me=Dn(Math.atan2(Math.sin(D.turn3),Math.cos(D.turn3)),-1.2,1.2);m[D.kind].put(ne,ae,D.kind===1?8+Math.sin(M*6+D.p)*4:0,D.kind===1?.1:0,D.kind===1?Math.sin(M*14+D.p)*.25:0,Me,1+(D.kind?0:ee*.09),1+(D.kind?0:ee*.09),1-(D.kind?0:ee*.12),null,D.kind===2?.3:.04),i.halo(ne,ae,1,32,BEASTS[D.kind].color,D.kind===2?.6:.25)}m.forEach(D=>D.end());let V=ghost&&M-ghost.at<1.2&&(S.dead>0||S.over);d.visible=V||!S.over&&!(S.dead>0)&&!(S.safe>0&&S.wait<=0&&!calm&&(M*12|0)%2);let j=[0,1.571,Math.PI,-1.571][S.face];I+=Math.atan2(Math.sin(j-I),Math.cos(j-I))*(1-Math.exp(-i.dt*18));let q=S.going&&run?Math.sin(S.walk*1.6):0;if(V){let D=(M-ghost.at)/1.2;d.position.set(e(ghost.x),t(ghost.y),D*90),d.rotation.set(D*2,0,D*8),d.scale.setScalar(1-D)}else d.position.set(P,k,Math.abs(q)*2.4),d.rotation.set(0,q*.06,I),d.scale.setScalar(1.02);if(w.forEach((D,F)=>{let J=F%2?-1:1;D.rotation.x=q*(F<2?.8:-.8)*J,S.wait>0&&F<2&&(D.rotation.x=-2.6+Math.sin(M*12)*.3)}),b.position.set(P+Math.sin(I)*30,k-Math.cos(I)*30,40),b.intensity=S.over?0:x===2?900:200,i.shell(S.shield&&!S.over&&!V,P,k,16,26,"#c79bff"),x===2)for(let D=0;D<12;D++){let F=(M*.3+D*.13)%1;i.spark(0,(D*79+Math.sin(M+D)*9)%W-W/2,-H/2+F*H*.9,20+F*60,9*(1-F)+2,9*(1-F)+2,0,i.tint("#ff8a30"),Math.sin(F*3.14))}i.effects(U.box,16)}}}};var Vs=new Re,bx=new Re,ni=new Y,$i=(i,e)=>{let t=e.getBoundingClientRect();return{x:t.left+t.width/2-i.w/2,y:i.h/2-t.top-t.height/2,w:t.width,h:t.height,left:t.left-i.w/2,top:i.h/2-t.top}},Zc=(i,{from:e=0,near1:t=-420,far:n=-1300,bright:s=1}={})=>[...document.querySelectorAll("#bg canvas")].slice(e,-1).map((r,a)=>i.sheet(r,a?t:n,[0,0,i.w,i.h],{grow:a?1.07:1.2,clear:a>0,order:-20+a,bright:s})),Jc=(i,e,t=18,n=7,s=8)=>{if(!i.phone)for(let r=0;r<t;r++){let a=(r*.137+i.time*s/i.h*(.4+r%5*.2))%1;i.spark(0,r*197.3%i.w-i.w/2+Math.sin(i.time*.4+r)*24,(a-.5)*i.h,40+r%4*30,n,n,0,i.tint(e),.5*Math.max(0,Math.sin(a*3.14))*(.5+.5*Math.sin(i.time*1.6+r*2)))}},zp=(i,e,t,n,s=96,r="900 66px 'Segoe UI',system-ui,-apple-system,Roboto,sans-serif")=>e.map(a=>xs(s,s,o=>{o.font=r,o.textAlign="center",o.textBaseline="alphabetic",n&&(o.strokeStyle=n,o.lineWidth=5,o.lineJoin="round",o.strokeText(a,s/2,s*.74)),o.fillStyle=t,o.fillText(a,s/2,s*.74)},1)),wx={eye:[0,-260],sway:.05,far:1200,dark:.6,bloom:.45,async build(i){i.light({top:"#b8a8ff",side:"#5a3a9a",floor:"#1c0f3a",bright:2.2,sun:"#efe6ff",rim:"#ff6ac8",edge:1.1,power:.7}),Zc(i);let e=100,t=i.paint({rough:.22,metal:.2,coat:1}),n=i.add(Xe([[it(344,344,30,22,6),"#43289a",[0,0,-17]],[it(330,330,10,16,4),"#2a1766",[0,0,-3]]]),t),s=i.pool(Xe([[it(100,100,12,13,5),"#fff",[0,0,0]]]),9,i.paint({rough:.16,metal:.1,coat:1})),r=i.pool(Pt(1,1,1,"x",10),8,new At,{cast:!1,take:!1}),a=i.pool(dn(5.2,62,"x"),20,new At({color:new Re(.12,1.25,2.9)}),{cast:!0,take:!1}),o=i.pool(dn(8.4,62,"x"),20,new en({color:"#8fe8ff",transparent:!0,opacity:.24,roughness:.05,clearcoat:1,depthWrite:!1}),{cast:!1,order:3}),l=i.pool(kt(28,5.2,64),10,new At({color:new Re(3,.16,1.35)}),{take:!1}),c=i.pool(kt(28,8.4,64),10,new en({color:"#ffb0e0",transparent:!0,opacity:.24,roughness:.05,clearcoat:1,depthWrite:!1}),{cast:!1,order:3}),h=Array.from({length:i.phone?3:5},()=>i.lamp("#62e8ff",260,1.4)),f=Array(9).fill(-9),u=Array(9).fill(""),p=0,m=0;return{busy:()=>i.time<m,frame(v,d){let _=$i(i,$("board")),w=_.w/340;i.look(d.px,d.py),n.position.set(_.x,_.y,0),n.scale.setScalar(w);let E=line(S.b),b=over();s.begin(),a.begin(),o.begin(),l.begin(),c.begin(),r.begin();let C=0;h.forEach(y=>y.intensity=0);for(let y=0;y<9;y++){let x=S.b[y],T=_.x+(y%3-1)*108*w,I=_.y-((y/3|0)-1)*108*w,M=E?.includes(y),U=d.hover===$("board").children[y]&&!x&&!b&&myTurn();x!==u[y]&&(u[y]=x,f[y]=x?v:-9,m=v+.8);let P=calm?1:Ln(v-f[y],0,.42),k=1-(1-P)**3;if(s.put(T,I,4*w+(U?4:0),0,0,0,w,w,w,M?i.tint("#c98a1c"):i.tint(U?"#4a36b8":"#20145c"),M?.1+Math.sin(v*6)*.08:U?.2:0),!x)continue;let X=(22+(M?10+Math.sin(v*5+y)*5:0)+(1-k)*160)*w,V=w*(M?1.06:b?.94:1),j=(1-k)*4+Math.sin(v*1.3+y)*.05,q=b&&!M?.35:1,D=Vs.setRGB(q,q,q);if(x==="X")for(let F of[1,-1]){let J=F*.785;a.put(T,I,X,j,j*.6,J,V,V,V,D),o.put(T,I,X,j,j*.6,J,V)}else l.put(T,I,X,j,j*.7,0,V,V,V,D),c.put(T,I,X,j,j*.7,0,V);if(i.halo(T,I,X-10,78*w,x==="X"?"#29c8ff":"#ff3fae",.42*q),C<h.length){let F=h[C++];F.color.copy(i.tint(x==="X"?"#4fd8ff":"#ff5abc")),F.position.set(T,I,70*w),F.intensity=420*w*q}}for(let y=0;y<2;y++){let x=(v*.16+y*.5)%1*4,T=x|0,I=(x%1-.5)*320*w,M=170*w,[U,P,k]=[[I,M,0],[M,-I,1.571],[-I,-M,0],[-M,I,1.571]][T];r.put(_.x+U,_.y+P,6*w,0,0,k,46*w,1.8*w,1.8*w,bx.setRGB(...y?[4,.9,2.6]:[.7,3,4])),i.halo(_.x+U,_.y+P,8,40*w,y?"#ff7ec8":"#62e8ff",.6)}for(let y of[s,a,o,l,c,r])y.end();Jc(i,"#b9a0ff")}}}},Tx={eye:[0,-220],sway:.05,far:1200,dark:.55,async build(i){i.light({top:"#c8d4ff",side:"#8a6ab0",floor:"#2a1a40",bright:2.8,sun:"#fff0d8",rim:"#ffb060",edge:.8}),Zc(i);let e=new On;e.moveTo(-356/2+20,-306/2),e.lineTo(356/2-20,-306/2),e.quadraticCurveTo(356/2,-306/2,356/2,-306/2+20),e.lineTo(356/2,306/2-20),e.quadraticCurveTo(356/2,306/2,356/2-20,306/2),e.lineTo(-356/2+20,306/2),e.quadraticCurveTo(-356/2,306/2,-356/2,306/2-20),e.lineTo(-356/2,-306/2+20),e.quadraticCurveTo(-356/2,-306/2,-356/2+20,-306/2);for(let v=0;v<6;v++)for(let d=0;d<7;d++){let _=new rs;_.absarc((d-3)*50,(2.5-v)*50,20.5,0,aa,!0),e.holes.push(_)}let t=new hi(e,{depth:9,bevelEnabled:!0,bevelThickness:2.4,bevelSize:2,bevelSegments:3,curveSegments:22}),n=i.paint({rough:.2,metal:.15,coat:1,color:"#2f62f0"}),s=[i.add(t,n),i.add(t.clone(),n)],r=i.add(Xe([[it(350,300,6,2),"#121f58"]]),i.paint({rough:.7})),a=i.add(Xe(Tt(v=>[[it(22,336,60,8),"#1c3fb8",[v*186,-8,-4]],[it(46,20,130,8),"#1c3fb8",[v*186,-172,0]],[be(13,24),"#ffd24a",[v*186,166,-4]]])),i.paint({rough:.2,metal:.2,coat:1}));await qn();let o=v=>Xe([[Pt(21.4,21.4,9,"z",52),v,[0,0,0]],[kt(18.4,2.3,52),"#fff",[0,0,4.4]],[kt(18.4,2.3,52),"#fff",[0,0,-4.4]],[Nn(Gs(12,5.4),12.4,1),"#fff",[0,0,-6.2]]]),l=i.paint({rough:.24,metal:.35,coat:.9}),c=[i.pool(o("#ffffff"),90,l)],h=[null,"#ff3350","#ffc21f"],f=Array.from({length:42},()=>null),u=[],p=i.lamp("#fff2c0",260),m=0;return{busy:()=>i.time<m||u.length>0,frame(v,d){let _=$i(i,$("discs")),w=_.w/7,E=w/50,b=_.x,C=_.top,y=M=>[_.left+(M%7+.5)*w,C-((M/7|0)+.5)*w],x=C-3*w;i.look(d.px,d.py),s[0].position.set(b,x,7*E),s[1].position.set(b,x,-18*E),r.position.set(b,x,-25*E),a.position.set(b,x,0);for(let M of[...s,r,a])M.scale.setScalar(E);let T=c[0],I=i.dt;T.begin(),p.intensity=0;for(let M=0;M<42;M++){let U=S.b[M],[P,k]=y(M),X=f[M];if(X&&!U&&(u.push({c:X.c,x:P,y:X.y,v:0,w:M%7*.03}),f[M]=X=null),U&&!X&&(X=f[M]={c:U,y:calm?k:C+w*.7,v:0,r:0},m=v+1.3),!X)continue;X.c=U,(X.y>k||X.v)&&(X.v-=3600*E*I,X.y+=X.v*I,X.y<=k&&(X.y=k,X.v=Math.abs(X.v)>260*E?-X.v*.3:0));let V=S.win?.includes(M),j=S.win&&!V?.42:1;Vs.copy(i.tint(h[U])).multiplyScalar(j),T.put(P,X.y,(V?10+Math.sin(v*6+M)*5:0)*E,0,V?Math.sin(v*3)*.5:0,(k-X.y)*.01,E,E,E,Vs,V?.5+Math.sin(v*6)*.3:0),V&&(i.halo(P,X.y,10*E,46*E,h[U],.8),p.color.copy(i.tint(h[U])),p.position.set(P,X.y,60*E),p.intensity=1600*E)}for(let M=u.length-1;M>=0;M--){let U=u[M];if((U.w-=I)<0&&(U.v-=3e3*E*I,U.y+=U.v*I),U.y<-i.h/2-60){u.splice(M,1);continue}T.put(U.x,U.y,0,0,0,U.y*.01,E,E,E,i.tint(h[U.c]))}if(myTurn()){let M=_.left+(aim+.5)*w;this.hx=calm?M:(this.hx??M)+(M-(this.hx??M))*(1-Math.exp(-I*18)),T.put(this.hx,C+w*.42+Math.sin(v*4.5)*3*E,2,0,Math.sin(v*2.2)*.7,0,E*.74,E*.74,E*.74,i.tint(h[S.p]),.2)}T.end(),Jc(i,"#ffd9a0")}}}},Ax={eye:[0,-300],sway:.035,far:1200,dark:.5,async build(i){i.light({top:"#bff4ff",side:"#4aa8c8",floor:"#0c3a50",bright:2.7,sun:"#fdfbe8",rim:"#60e0ff",edge:.8}),Zc(i);let e=484,t=i.pool(Xe([[it(94,94,64,20,4),"#fff",[0,0,30]],[be(1,14),"#ffffff",[-22,24,60],[0,0,0],[13,8,3.4]]]),e,i.paint({rough:.1,metal:.05,coat:1,env:1.2})),n=i.pool(it(95,95,14,9,2),e,i.paint({rough:.92})),s=i.pool(it(1,1,1,.02,1),5,i.paint({rough:.3,metal:.5,coat:.5})),r=i.pool(be(1,20),4,i.paint({rough:.2,metal:.8})),a=["","#1769c9","#177a3c","#cf2338","#6b2fb0","#a4460a","#08717a","#a3175f","#39404f"],o=i.decals(i.atlas([1,2,3,4,5,6,7,8].map(d=>zp(i,[String(d)],a[d],"#fff8e0")[0]),96,96),e,{rough:.7}),l=i.pool(Xe([[Pt(30,26,8,"z",30),"#f2c25a",[0,0,4]],[Pt(4,3.4,92,"z",12),"#c98a4a",[-14,-4,52]],[be(7,14),"#ffd24a",[-14,-4,100]],[it(52,7,34,3),"#ff2f50",[14,-4,78]]]),110,i.paint({rough:.35,coat:.6})),c=i.pool(Xe([[be(30,30),"#39425e",[0,0,32]],...[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[.7,.7,0],[-.7,.7,0],[.7,-.7,0],[-.7,-.7,0],[0,0,1]].map(([d,_,w])=>[be(6.4,12),"#8d9bc0",[d*33,_*33,32+w*33]]),[be(8,16),[4,.4,.5],[0,-18,54]]]),110,i.paint({rough:.25,metal:.7}));await qn();let h=i.lamp("#ff8a3c",420),f=[],u=[],p=0,m=null,v=null;return{busy:()=>i.time<p,frame(d,_){if(!cells[0])return;if(m!==S){m=S;for(let F=0;F<S.w*S.h;F++)f[F]=S.open[F]?1:0,u[F]=S.flag[F]?1:0;p=d+.5}let w=$i(i,cells[0]),E=$i(i,cells[S.w+1]),b=E.x-w.x,C=w.y-E.y,y=w.w/96,x=$i(i,$("board")),T=$i(i,$("wrap"));i.look(_.px,_.py);let I=x.h>T.h+2,M=x.w>T.w+2,U=M||I;U&&(v??=[new Un(new Y(1,0,0)),new Un(new Y(-1,0,0)),new Un(new Y(0,1,0)),new Un(new Y(0,-1,0))],v[0].constant=-T.left+1,v[1].constant=T.left+T.w+1,v[2].constant=-(T.top-T.h)+1,v[3].constant=T.top+1);let P=[t,n,s,r,o,l,c];for(let F of P)for(let J of F.list)!!J.material.clippingPlanes!==U&&(J.material.clippingPlanes=U?v:null,J.material.needsUpdate=!0);i.renderer.localClippingEnabled=U;for(let F of P)F.begin();let k=x.w,X=x.h,V=7;s.put(x.x,x.y,-12,0,0,0,k-4,X-4,18,i.tint("#0e4a60"));for(let F of[-1,1]){s.put(x.x+F*(k/2-V/2),x.y,4,0,0,0,V,X,30*y+14,i.tint("#3fc0d8")),s.put(x.x,x.y+F*(X/2-V/2),4,0,0,0,k,V,30*y+14,i.tint("#3fc0d8"));for(let J of[-1,1])r.put(x.x+F*(k/2-4),x.y+J*(X/2-4),18,0,0,0,9,9,9,i.tint("#ffe08a"))}h.intensity=0;let j=S.over==="lost",q=[...$("board").querySelectorAll(".h,.hm")].map(F=>[cells.indexOf(F),F.classList.contains("h")]),D=_.hover?.closest?.(".c");for(let F=0;F<S.w*S.h;F++){let J=F%S.w,ne=F/S.w|0,ae=w.x+J*b,pe=w.y-ne*C;if(U&&(pe>T.top+60||pe<T.top-T.h-60||ae<T.left-60||ae>T.left+T.w+60))continue;let ee=j&&S.mine[F]&&!S.flag[F],Me=S.open[F]||ee?1:0,De=Math.hypot(J-cur%S.w,ne-(cur/S.w|0));f[F]!==Me&&((u[F]===void 0||f[F]===0&&Me)&&(f["d"+F]??=d+(calm?0:Math.min(.42,De*.028))),d>(f["d"+F]??0)&&(f[F]=calm?Me:Dn(f[F]+(Me-f[F]>0?1:-1)*i.dt*4.6,0,1),f[F]===Me&&delete f["d"+F]),p=d+.3);let Ce=f[F],ie=(J+ne)%2;if(Ce<1){let qe=Math.sin(d*1.4+J*.55+ne*.4)*1.4,Be=q.find(Je=>Je[0]===F),Ze=D===cells[F]&&!S.over;Vs.set(ie?"#1f86cc":"#33a4e2").lerp(bx.set("#8ff0ff"),.1+.1*Math.sin(d*.9+J*.8-ne*.6)),Be&&Vs.set(Be[1]?"#3fe07a":"#ff9a3c"),t.put(ae,pe,(qe+(Ze?5:0)+Ce*40)*y,Ce*2.2,Ce*1.4,0,y*(1-Ce),y*(1-Ce),y*(1-Ce*.5),Vs,Be?.5+Math.sin(d*7)*.4:Ze?.16:0)}if(Ce>0){n.put(ae,pe,2*y,0,0,0,y,y,y,i.tint(F===S.boom&&j?"#ff6a3c":ie?"#ecd29c":"#f6e2b4"),F===S.boom&&j?.7:0);let qe=S.num?.[F];S.open[F]&&qe&&o.cell(qe-1,ae,pe,9.8*y,0,0,0,70*y*gr(Ce))}let Ee=S.flag[F]?1:0;if(u[F]=calm?Ee:Dn((u[F]??0)+(Ee?1:-1)*i.dt*5,0,1),u[F]>0){u[F]<1&&(p=d+.3);let qe=gr(u[F]);l.put(ae,pe,(62+(1-qe)*120)*y,-.25,0,Math.sin(d*2+F)*.07,y*.66*qe)}if(ee){let qe=F===S.boom?1.25:1;c.put(ae,pe,8*y,0,0,F,y*.95*qe*gr(Ce)),F===S.boom&&(h.position.set(ae,pe,90*y),h.intensity=2600*y,i.halo(ae,pe,30*y,130*y,"#ff7a2c",.8))}}for(let F of P)F.end();Jc(i,"#d8fbff",24,8,26)}}}},Ex={eye:[0,-260],sway:.04,far:1200,dark:.55,async build(i){i.light({top:"#c8f0ff",side:"#4a7ab8",floor:"#101c3a",bright:2.6,sun:"#f4fbff",rim:"#7affc8",edge:.9}),Zc(i);let e=[...ALPHABET],t=[...zp(i,e,"#33230f",null),...zp(i,e,"#ffffff","#00000050")],n=i.pool(Xe([[it(96,96,34,18,5),"#fff",[0,0,0]]]),34,i.paint({rough:.22,coat:.9})),s=i.pool(it(98,98,10,18,3),34,i.paint({rough:.5,metal:.2})),r=i.decals(i.atlas(t,96,96),34,{rough:.4}),a=i.add(Xe([[it(1,1,1,.04,3),"#fff"]]),i.paint({rough:.18,metal:.3,coat:1,color:"#2a5a90"})),o=i.lamp("#74f0ab",420),l=Array.from({length:30},()=>({look:"",letter:"",t:-9,from:""})),c=0,h=!0,f={full:"#f6dfae",g:"#2fc878",y:"#ffbe3a",x:"#566080"};return{busy:()=>i.time<c,frame(u,p){let m=$("grid"),v=$i(i,m),d=m.children;if(!d.length)return;let _=$i(i,d[0].children[0]),w=$i(i,d[1].children[1]),E=w.x-_.x,b=_.y-w.y,C=m.querySelector(".t").offsetWidth,y=C/98;i.look(p.px,p.py),a.position.set(v.x,v.y,-16),a.scale.set(v.w,v.h,22),n.begin(),s.begin(),r.begin(),o.intensity=0;let x=v.left+2+11+C/2,T=v.top-2-11-C/2,I=C+6;for(let M=0;M<30;M++){let U=M/5|0,P=M%5,k=d[U].children[P],X=k.classList,V=X.contains("g")?"g":X.contains("y")?"y":X.contains("x")?"x":X.contains("full")?"full":"",j=l[M],q=k.textContent;(j.look!==V||j.letter!==q)&&(j.from=j.look,j.old=j.letter,j.look=V,j.letter=q,j.t=h?-9:u+(/[gyx]/.test(V)&&V!=="full"?P*.16:0),c=Math.max(c,j.t+.9));let D=x+P*I,F=T-U*I,J=u-j.t,ne=V&&V!=="full";s.put(D,F,-7,0,0,0,y,y,1,i.tint("#0c1e3c"));let ae=V,pe=q,ee=0,Me=14*y,De=1;if(ne&&!calm){let ie=Ln(J,0,.5);ie<.5&&(ae=j.from&&!/^[gyx]$/.test(j.from)?j.from:"full",pe=q),ee=ie<.5?-ie*Math.PI:(1-ie)*Math.PI,Me+=Math.sin(ie*Math.PI)*52*y}else if(V==="full"&&!calm){let ie=Ln(J,0,.2);De=1+(1-ie)*.4,Me+=(1-gr(ie))*70*y}if(d[U].classList.contains("dance")){let ie=(u*1.1-P*.1)%1.6;Me+=Math.max(0,Math.sin(ie*6.28))*(ie<.5?50*y:0)}let Ce=d[U].classList.contains("no")?Math.sin(u*60)*5:0;if(Ce&&(c=u+.3),ae){let ie=ae==="g"?.12:0;n.put(D+Ce,F,Me,ee,0,0,y*De,y*De,y,i.tint(f[ae]),ie);let Ee=e.indexOf(pe);if(Ee>=0){let qe=17.6*y;r.cell(ae==="full"||ae==="y"?Ee:Ee+24,D+Ce,F-Math.sin(ee)*qe,Me+Math.cos(ee)*qe,ee,0,0,84*y*De)}ae==="g"&&J>.5&&i.halo(D,F,2,70*y,"#4fdb8d",.22)}}h=!1,n.end(),s.end(),r.end(),won()&&(o.position.set(v.x,T-(S.rows.length-1)*I,90),o.intensity=2200),Jc(i,"#9ff5e0",22,8)}}}},Cx={eye:[0,10],sway:.035,far:560,dark:.5,cover:"scene",async build(i){let{X:e,Y:t}=i;i.light({top:"#ffc0d8",side:"#a86aa8",floor:"#2a3a3a",bright:2.9,sun:"#ffe0b0",rim:"#8a7aff",edge:1}),i.sky3("void main(){vec3 a=vec3(.05,.03,.2),b=vec3(.3,.08,.32),c=vec3(.95,.28,.3),d=vec3(1.3,.62,.28);float y=u.y+fbm(vec3(u*2.5,1.),4)*.07;vec3 k=mix(d,c,smoothstep(.12,.34,y));k=mix(k,b,smoothstep(.3,.62,y));k=mix(k,a,smoothstep(.55,1.,y));float cl=smoothstep(.02,.5,fbm(vec3(u.x*3.,u.y*9.,4.),5))*smoothstep(.95,.4,u.y)*smoothstep(.1,.35,u.y);k+=vec3(.9,.4,.4)*cl*.45;vec3 q=vec3(u*vec2(70.,46.),2.);vec3 h=h33(floor(q));float s=step(.9,abs(h.x))*smoothstep(.2,0.,length(fract(q.xy)-.5+h.yz*.25));k+=s*smoothstep(.55,.85,u.y)*1.5;gl_FragColor=vec4(k,1.);}",-900);let n=i.add(be(15,40),new Ot({color:"#ffe9b0",emissive:"#ffd890",emissiveIntensity:.9,roughness:1,bumpMap:i.picture(clouds(128,64,4,14,P=>[P*255,P*255,P*255,255])),bumpScale:4}),[-95,58,-220],{cast:!1}),s=(P,k,X,V,j)=>{let q=dice(V),D=[q()*6,q()*6,q()*6],F=Mi(J=>{J.moveTo(-420,-160);for(let ne=-420;ne<=420;ne+=10)J.lineTo(ne,k+j*(.55*Math.sin(ne/75+D[0])+.3*Math.sin(ne/32+D[1])+.1*Math.sin(ne/13+D[2])));J.lineTo(420,-160)});return i.add(Nn(F,40,6,4),i.paint({rough:.95,color:X}),[0,0,P],{cast:!1}),J=>k+j*(.55*Math.sin(J/75+D[0])+.3*Math.sin(J/32+D[1])+.1*Math.sin(J/13+D[2]))};s(-330,-38,"#5a2f66",4,20);let r=s(-170,-62,"#3a4a5a",9,12);s(-60,-78,"#2f7a4c",15,6);let a=i.paint({rough:.95});i.add(new Ft(700,200).rotateX(-Math.PI/2),new Ot({color:"#3f9a54",roughness:1}),[0,-82,30],{cast:!1});let o=i.pool(Xe([[Pt(2.4,1.6,12),"#4a2c20",[0,6,0]],[Mn(12,18,"y",9),"#1f6a48",[0,17,0]],[Mn(9.6,16,"y",9),"#2a8055",[0,26,0]],[Mn(6.6,13,"y",9),"#3a9a66",[0,34,0]]]),14,a).begin();[[-150,1.2],[-118,.9],[150,1.3],[122,.8],[-60,.6],[78,.65]].forEach(([P,k],X)=>o.put(P,X<4?-82:r(P),X<4?-14-X*6:-140,0,X,0,k)),o.end();let l=i.add(Xe([[be(1,30),"#e8b84a",[0,0,0],[0,0,0],[34,17,24]],...[...Array(26)].map((P,k)=>[Pt(.5,.5,15,"x",5),k%2?"#ffe08a":"#c8922e",[Math.cos(k*2.4)*24,4+k%5*3,Math.sin(k*2.4)*18+6],[k,k*.7,k*1.3]])]),a,[0,-84,8]);await qn();let c=["#ff4a5c","#ffb52e","#3fc8ff","#7fdc4a","#c07aff","#ff7ac0"],h=i.pool(Xe([[be(1,32),"#fff",[0,0,0],[0,0,0],[13,15.6,13]],[Mn(2.6,4,"y",12),"#fff",[0,-16,0]],[be(1,12),"#ffffff",[-4.6,6,10],[0,0,.5],[2.2,4,1.2]]]),8,i.paint({rough:.12,coat:1,env:1.3})),f=i.pool(Pt(.32,.32,1,"y",5),8,i.paint({rough:.8,color:"#fff3e0"})),u=new Jt,p=i.paint({rough:.5,coat:.2}),m=(P,k=[0,0,0])=>{let X=i.add(P,p,k);return u.add(X),X};i.scene.add(u),u.rotation.order="ZXY";let v=m(Xe([[be(1,30),"#ffd9b0",[0,0,0],[0,0,0],[11.4,11.4,10.6]],[be(1,26),"#7a441f",[0,2.6,-2],[0,0,0],[12,11,10.6]],[be(1,14),"#7a441f",[-3,9.6,6.6],[0,0,.3],[7,3.4,4]],...Tt(P=>[[be(2.4,14),"#ffd9b0",[P*11.2,-1,0]],[be(1.7,8),"#ff9a88",[P*6.6,-3.6,8.4]]]),[be(1.4,8),"#f8bf90",[0,-2,10.8]]]),[0,25,0]),d=m(Xe(Tt(P=>[[be(2.5,14),"#fff",[P*4,.6,9]],[be(1.4,10),"#3a2413",[P*4,.6,11]]])),[0,25,0]),_=[Xe([[kt(3,.75,20),"#8a2435",[0,-4.4,9.6],[-.2,0,0],[1,.55,1]]]),Xe([[be(1,12),"#8a2435",[0,-5.6,9.2],[0,0,0],[2.2,2.8,1.4]]]),Xe([[be(1,14),"#8a2435",[0,-5.2,8.9],[0,0,0],[4.4,3,1.8]],[Qt(6,1.3,1),"#fff",[0,-3.8,10.1]]])].map(P=>m(P,[0,25,0]));m(Xe([[dn(7.6,9),"#3fa6e8",[0,7,0]],[kt(7.8,1.5,24),"#fff",[0,6,0],[1.571,0,0]],[kt(7.8,1.5,24),"#fff",[0,11,0],[1.571,0,0]],[kt(6,2.2,24),"#ff5a5a",[0,15,0],[1.571,0,0]],[dn(6.4,2),"#33489a",[0,0,0]]]));let w=(P,k,X,V)=>m(Xe([[dn(2.7,P),k,[0,-P/2,0]],...X(-P-1.5)]),V),E=Tt(P=>[w(10,"#3fa6e8",k=>[[be(3,14),"#ffd9b0",[0,k,0]]],[P*7.6,12,0])]).flat(),b=Tt(P=>[w(9,"#33489a",k=>[[it(6.4,4.4,10,2),"#e8344a",[0,k,2]]],[P*3.8,-3,0])]).flat(),C=Array(6).fill(-9),y=6,x=0,T=0,I=0,M=null,U=null;return{busy:()=>i.time<T,frame(P,k){let X=Math.min(6,wrong()),V=6-X;if((V>y||M!==S.word+S.cat)&&(C.fill(-9),M=S.word+S.cat),V<y){for(let ie=V;ie<y;ie++)C[ie]=P;T=P+1.4}y=V,U!==S.done&&(U=S.done,I=P,T=P+3),i.look(k.px,k.py);let j=S.done==="won",q=S.done==="lost",D=P-I,F=q?-72:j?20+Math.sin(P*2)*6:-44+V*6.5;x=calm?F:q?Math.max(F,x-190*i.dt*Ln(D,.05,.3)):x+(F-x)*(1-Math.exp(-i.dt*2.2));let J=Math.sin(P*1.1)*(q?0:7),ne=6+J,ae=x+Math.sin(P*1.7)*(q?0:2.4),pe=q&&x<=-71.5;u.position.set(ne,ae,12),u.rotation.set(pe?-.5:0,Math.sin(P*.8)*.35,q&&!pe?Math.sin(P*20)*.2:Math.sin(P*1.1+.6)*.1),u.scale.setScalar(.92);let ee=pe?2.2+Math.sin(P*3)*.2:q?2.4+Math.sin(P*24)*.5:3;E.forEach((ie,Ee)=>{let qe=Ee?-1:1;ie.rotation.z=j?qe*(2.5+Math.sin(P*9)*.3):Ee&&!q&&!pe?-.5+Math.sin(P*2)*.15:qe*ee*1}),b.forEach((ie,Ee)=>{ie.rotation.x=Math.sin(P*(j?9:2.2)+Ee*3.14)*(j?.7:.28)-(pe?1.2:0)}),_.forEach((ie,Ee)=>ie.visible=Ee===(j?2:X>3&&!pe||q&&!pe?1:0)),d.scale.y=P%3.9<.12?.1:X>3&&!S.done?1.15:1,tense=X>=5&&!S.done;let Me=ne+7.6*.92+1,De=ae+27,Ce=[[0,44],[-19,36],[19,37],[-10,62],[11,63],[0,26]];h.begin(),f.begin();for(let ie=0;ie<6;ie++){let Ee=P-C[ie],[qe,Be]=Ce[ie],Ze=ie>=V,Je=Me+qe*1.05+Math.sin(P*1.4+ie)*3+J*.6,ve=De+Be+Math.sin(P*1.9+ie*2)*2,Ne=2+(ie%3-1)*15;if(Ze){if(Ee<.5){i.spark(2,Je,ve,Ne,12+Ee*90,12+Ee*90,0,i.tint(c[ie]),1-Ee*2,.25);for(let Ue=0;Ue<9;Ue++){let Q=Ue*.7;i.spark(1,Je+Math.cos(Q)*Ee*120,ve+Math.sin(Q)*Ee*120-Ee*Ee*80,Ne+6,9,4,Q,i.tint(c[ie]),1-Ee*2)}}continue}let fe=1+Math.sin(P*2.2+ie)*.015;h.put(Je,ve,Ne,0,0,Math.sin(P*1.4+ie)*.1-qe*.006,fe,fe,fe,i.tint(c[ie]),.05);let se=Je+qe*.02,le=ve-17,oe=Me-se,me=De-le,Ie=12-Ne,ze=Math.hypot(oe,me);f.put((se+Me)/2,(le+De)/2,(Ne+12)/2,Math.atan2(Ie,-ze),0,Math.atan2(oe,-me),1,ze,1)}h.end(),f.end(),i.halo(-95,58,-215,52,"#ffdf9a",.6);for(let ie=0;ie<12;ie++)i.spark(0,ie*53.7%300-150+Math.sin(P*.5+ie)*10,-74+ie*17%50+Math.sin(P*.8+ie*2)*6,30,3,3,0,i.tint("#ffe98a"),Math.max(0,Math.sin(P*1.4+ie*1.9))*.9);i.sun.intensity=2.9-X*.2+(j?1:0)}}}},Rx={eye:[0,-240],sway:.03,far:1300,dark:.5,async build(i){i.light({top:"#fff0d8",side:"#8a8a70",floor:"#123a28",bright:2.7,sun:"#fff2dc",rim:"#ffd9a0",edge:.4,power:.7});let e=[...document.querySelectorAll("#bg canvas")].slice(0,-1),t=e.map((u,p)=>i.add(new Ft(i.w,i.h),new Ot({map:i.picture(u),roughness:.95,transparent:p>0,color:"#e8f0e8"}),[0,0,-2+p*.6],{cast:!1})),n=1.5,s=i.pool(it(1,1,1,.05,2),54,i.paint({rough:.5,color:"#fdf8ec"})),r=()=>i.atlas([...faces,backArt],156,222),a=i.decals(r(),54,{rough:.34,coat:.35,clear:!0,order:1}),o=i.pool(it(1,1,1,.2,2),60,i.paint({rough:.3,metal:.9,color:"#e8c060"})),l=Array.from({length:52},()=>null),c=i.lamp("#fff2d0",900,1.2);c.position.set(0,i.h*.2,420);let h=at.painted,f=0;return{busy:()=>i.time<f||!!grab||!!auto,frame(u,p){h!==at.painted&&(h=at.painted,a.use(r()));let m=$i(i,$("table")),v=at.w,d=at.h;c.intensity=500,i.look(p.px,p.py),o.begin();let _=(E,b,C,y)=>i.under(m.left+E+v/2,m.top-b-d/2,C,y);for(let E of PILES){if(E==="w")continue;let[b,C]=spot(E),y=spots[E].classList.contains("goal");_(b,C,0,ni);let x=y?i.tint("#fff2a0"):null,T=y?.9:0,I=2;for(let M of[-1,1])o.put(ni.x+M*(v/2-I/2),ni.y,.2,0,0,0,I,d-6,1.2,x,T),o.put(ni.x,ni.y+M*(d/2-I/2),.2,0,0,0,v-6,I,1.2,x,T)}o.end(),s.begin(),a.begin();let w={};for(let E of PILES)S.p[E].forEach((b,C)=>{w[b]=.8+C*(E==="s"||E[0]==="f"?.7:n*.9)});for(let E=0;E<52;E++){let b=cards[E],C=b.style;if(C.display==="none"||C.visibility==="hidden"){l[E]=null;continue}let y=/translate3d\((-?[\d.]+)px, ?(-?[\d.]+)px/.exec(C.transform);if(!y)continue;let x=+y[1],T=+y[2],I=b.classList,M=I.contains("live"),U=I.contains("down")?1:0,P=l[E];if(P||(P=l[E]={x,y:T,z:w[E]??1,f:U,at:0,tx:x,ty:T,lift:0}),P.tx!==x||P.ty!==T){P.tx=x,P.ty=T;let Ce=/(\d+)ms/.exec(C.transition);P.at=u+(Ce&&!M?Ce[1]/1e3:0),f=Math.max(f,P.at+.7)}if(P.f!==U&&(f=Math.max(f,u+.5)),M||calm)P.x=x,P.y=T;else if(u>=P.at){let Ce=1-Math.exp(-i.dt*13);P.x+=(x-P.x)*Ce,P.y+=(T-P.y)*Ce,Math.abs(x-P.x)+Math.abs(T-P.y)<.4&&(P.x=x,P.y=T)}let k=Math.hypot(x-P.x,T-P.y),X=M?34+(w[E]??0):u<P.at?1+(52-E)*.1:(w[E]??1)+Math.min(46,k*.35);P.z+=(X-P.z)*(calm?1:1-Math.exp(-i.dt*16)),u>=P.at&&(P.f=calm?U:P.f+Dn(U-P.f,-i.dt*5.5,i.dt*5.5));let V=P.f*Math.PI,j=Math.sin(V)*v*.5,q=I.contains("hint"),D=I.contains("no")?Math.sin(u*50)*3:0;(q||D)&&(f=u+.3);let F=P.z+j+(q?6+Math.sin(u*8)*4:0);_(P.x+D,P.y,F,ni);let J=M?-.1:0,ne=V+(M?Dn((x-(P.px??x))*.02,-.3,.3):0),ae=Math.cos(ne),pe=Math.sin(ne);P.px=x,s.put(ni.x,ni.y,F,J,ne,0,v,d,n,null,q?.35:0);let ee=n/2+.12,Me=ae>0?E:52,De=ae>0?1:-1;a.cell(Me,ni.x+pe*ee*De,ni.y,F+ae*ee*De,J,ae>0?ne:ne+Math.PI,0,v,d,1,null,q?.25:0)}s.end(),a.end()}}}},Px={eye:[0,0],sway:0,far:1500,dark:.5,async build(i){i.light({top:"#ffeccc",side:"#6a8a7a",floor:"#123a30",bright:2.7,sun:"#fff0d4",rim:"#ff9a5a",edge:.7,power:.75}),i.eye[0]=.125*i.FAR/.42,i.eye[1]=-i.eye[0],Zc(i,{near1:-160,far:-420});let e=()=>i.atlas(faces,150,200),t=i.pool(Xe([[it(1,1,.6,.09,3),"#fffaee",[0,0,.2]],[it(.995,.995,.44,.09,3),"#17936a",[0,0,-.28]]]),150,i.paint({rough:.2,coat:1})),n=i.decals(e(),150,{rough:.25,coat:.8}),s=at.art,r=faces,a=0,o=i.lamp("#ffd28a",700,1.3),l=[];return{busy:()=>i.time<a||!!deal0||pairsFlying.length>0,frame(c,h){if(r!==faces&&(r=faces,n.use(e())),!at.w||!S||!B)return;let f=performance.now(),{w:u,h:p,d:m}=at,v=u*.42,d=$i(i,$("table"));i.eye[0]=m*i.FAR/v,i.eye[1]=-m*i.FAR/v,i.look(0,0),t.begin(),n.begin(),o.position.set(-i.w*.15,i.h*.2,380),o.intensity=420;let _=deal0?f-deal0.t:1e9,w=Ob()&&!S.won,E=(b,C,y,x,T,I,M,U,P,k)=>{let X=x+v*.5*U;i.under(C,y,X,ni),t.put(ni.x,ni.y,x,T,I,M,u*.975*U,p*.975*U,v*U,P,k);let V=v*.503*U,j=Math.sin(I)*V,q=-Math.sin(T)*V,D=Math.cos(T)*Math.cos(I)*V;n.cell(b,ni.x+j,ni.y+q,x+D,T,I,M,u*.93*U,p*.93*U,1,P,k*.5)};for(let b=0;b<S.t.length;b++){let C=S.t[b];if(C===NONE){l[b]=0;continue}let[y,x,T]=B.slots[b],I=at.x+y*u,M=at.y+x*p,U=T*v+v*.5,P=1,k=0;if(_<1300){let J=Dn((_-(deal0.mix?(y*37+x*61)%260:T*170+(y+x)*16))/340,0,1);if(!J)continue;P=1-(1-J)**3,U+=(1-P)*360,k=(1-P)*2}let X=b===chosen,V=h.hoverTile===b&&freeNow[b],j=X?1:V?.35:0;l[b]=calm?j:(l[b]??0)+(j-(l[b]??0))*(1-Math.exp(-i.dt*18)),Math.abs(j-l[b])>.02&&(a=c+.2),U+=l[b]*v*.7;let q=d.left+I+u/2-T*m,D=d.top-M-p/2+T*m;if(shaky?.i===b){let J=(f-shaky.t)/260;J<1&&(q+=Math.sin(J*19)*(1-J)*u*.09,a=c+.3)}let F=w&&!freeNow[b]&&_>1250;Vs.set(X?"#ffe08a":F?"#8f9c9a":"#ffffff"),E(C,q-l[b]*m*.5,D+l[b]*m*.5,U,k*.6,k,X?Math.sin(c*5)*.02:0,1,Vs,X?.16+Math.sin(c*6)*.06:V?.08:0),X&&i.halo(q,D,U+v,u*1.1,"#ffd070",.35)}for(let b of pairsFlying){let C=Dn((f-b.t)/300,0,1);if(C>=1)continue;let y=gr(C);for(let[x,T,I]of[[b.P,b.ka,-b.side],[b.Q,b.kb,b.side]]){let M=x[0]+(b.M[0]+I*u*.5-x[0])*y+u/2-i.w/2,U=i.h/2-(x[1]+(b.M[1]-x[1])*y+p/2);E(T,M,U,v*(B.floors+1)+Math.sin(C*3.14)*70,Math.sin(C*3.14)*-.5,I*(1-Math.cos(C*6.28))*.3,I*Math.sin(C*3.14)*.2,1.06,Vs.set("#fff2c8"),.2)}}t.end(),n.end(),Jc(i,"#ffe9a0",16,7)}}}},Ob=()=>lamp,Ix={eye:[0,-105],sway:.05,far:1100,dark:0,cover:"machine",async build(i){i.light({top:"#ffe0b8",side:"#a85a8a",floor:"#2a1030",bright:2.6,sun:"#fff0d0",rim:"#b98aff",edge:1.1});let e=$("machine").getBoundingClientRect(),t=[...document.querySelectorAll("#bg canvas")].slice(0,-1),n=xs(i.w,i.h,j=>{let q=innerWidth/e.width;for(let D of t){let F=D.getBoundingClientRect();j.drawImage(D,F.left-e.left,F.top-e.top,F.width,F.height)}},1);i.sheet(n,0,[0,0,i.w,i.h],{clear:!1,order:-30}).material.depthTest=!1;let s=j=>j-i.w/2,r=j=>i.h/2-j,{cx:a,cy:o,R:l,base:c,show:h,box:f,d:u}=L,p=i.paint({rough:.2,metal:.95}),m=s(a),v=r(o),d=Array.from({length:80},(j,q)=>{let[D,F,J]=TINT[q/10|0];return xs(64,64,ne=>{ne.fillStyle=F,ne.fillRect(0,0,64,64),ne.fillStyle="#fff",ne.beginPath(),ne.arc(32,32,17,0,7),ne.fill(),ne.fillStyle="#1c1030",ne.font="900 20px system-ui,sans-serif",ne.textAlign="center",ne.fillText(q+1,32,39.4)},1.5)}),_=i.decals(i.atlas(d,96,96),130,{rough:.16,coat:1,geo:be(1,26),flat:!0,lift:!1,cast:!0,clear:!1,order:0});i.add(Xe([[gs([[0,-l*1.02],[l*.2,-l*1.02],[l*.34,-l*.95],[l*.52,-l*.86],[l*.4,-l-c*.1],[l*.34,-l-c*.4],[l*.8,-l-c*.74],[l*.92,-l-c*.8],[l*.92,-l-c],[0,-l-c]],64),"#ffc640",[m,v,-l*.1]],[gs([[l*.9,-l-c*.8],[l*.935,-l-c*.83],[l*.935,-l-c*.92],[l*.9,-l-c*.95]],64),"#a8183c",[m,v,-l*.1]],[kt(l*1.02,l*.034,90),"#ffd24a",[m,v,0]],[gs([[0,l*1.14],[l*.1,l*1.1],[l*.2,l*1.02],[l*.2,l*.97],[0,l*.97]],40),"#ffd24a",[m,v,0]],...Tt(j=>[[be(l*.1,28),"#ffd24a",[m+j*l*1.02,v,0]],[be(l*.055,18),"#e0284a",[m+j*l*1.1,v,l*.03]]])]),p),await qn();let w=i.add(be(l*.99,56),new Ot({color:"#3a2278",side:fn,roughness:.5,metalness:.3}),[m,v,0],{cast:!1}),E=new en({color:"#fff",transparent:!0,opacity:.1,roughness:.02,clearcoat:1,envMapIntensity:1.8,depthWrite:!1}),b=new _t(be(l,64),E);b.position.set(m,v,0),b.renderOrder=6,i.scene.add(b);let[C,y,x,T]=f,I=L.side?5:10,M=i.pool(Xe([[kt(.43,.05,30),"#fff",[0,0,0]]]),20,p).begin(),U=i.pool(Pt(.42,.42,.06,"z",30),20,i.paint({rough:.5}),{cast:!1}).begin();i.add(Xe([[it(x+16,T+12,14,10),"#2a1450",[s(C+x/2),r(y+T/2),-12]]]),i.paint({rough:.3,metal:.2,coat:.8}));for(let j=0;j<20;j++){let[q,D]=L.slot(j);M.put(s(q),r(D),-3,0,0,0,u,u,u,i.tint(j===19?"#ffd24a":"#8a6ac8")),U.put(s(q),r(D),-5,0,0,0,u,u,u,i.tint(j===19?"#7a4c08":"#1a0c36"))}M.end(),U.end(),L.side&&i.add(Xe([[kt(h.r*1.12,h.r*.09,60),"#ffd24a",[s(h.x),r(h.y),0]]]),p);let P=i.add(Xe([[Nn(Gs(u*.26,u*.12),u*.1,u*.02),"#ffd84a"]]),p,[s(L.slot(19)[0]),r(L.slot(19)[1]),0]),k=i.lamp("#ffe0a0",l*5,1.2),X=i.lamp("#b8a0ff",l*2.6,1.3);k.position.set(m,v+l,l*2),X.position.set(m,v+l*.4,l*.5);let V=(j,q,D,F,J,ne,ae=0)=>_.cell(j-1,q,D,F,-.06,0,ne,J,J,J,null,ae);return{busy:()=>busy||wind>0||moving.length>0,frame(j,q){i.look(q.px,q.py),k.intensity=l*7,X.intensity=l*(2+wind*5),_.begin();for(let D of balls){let F=Math.sqrt(Math.max(0,1-D.x*D.x-D.y*D.y))*.5*(D.z?1:-1);V(D.n,m+D.x*l*.96,v-D.y*l*.96,F*l*.8,L.r,-D.a)}if(draw20){for(let D=0;D<seen;D++)if(!moving.some(F=>F.i===D)){let[F,J]=L.slot(D),ne=draw20[D],ae=picks.has(ne);V(ne,s(F),r(J),u*.2,u*.42,ae?Math.sin(j*4)*.2:0,ae?.2:0),ae&&(i.halo(s(F),r(J),0,u*.95,"#ff6a90",.7),i.spark(2,s(F),r(J),u*.5,u*.5,u*.5,0,i.tint("#fff3a0"),.8,.14))}}P.visible=!(draw20&&seen>19),P.rotation.y=j*1.5;for(let D of moving){let[F,J]=L.slot(D.i),ne=D.t,ae=o+l*1.05;if(!(ne<0))if(ne<1){let pe=gr(Dn(ne,0,1)),ee=pe*(1-pe)*4;V(D.n,s(yi(a,h.x,pe)),r(yi(ae,h.y,pe)+ee*l*.12),ee*l*.5+pe*h.r*.6,yi(L.r,h.r*.97,pe),-(1-pe)*5)}else if(ne<1.55+D.hold){let pe=1+Math.sin((ne-1)*9)*.03;picks.has(D.n)&&i.halo(s(h.x),r(h.y),0,h.r*2,"#ffd050",.9),V(D.n,s(h.x),r(h.y),h.r*.6,h.r*.97*pe,Math.sin(j*5)*.08,.06)}else{let pe=gr(Dn((ne-1.55-D.hold)/.7,0,1));V(D.n,s(yi(h.x,F,pe)),r(yi(h.y,J,pe)-Math.sin(pe*3.14)*u*.5),yi(h.r*.6,u*.2,pe)+Math.sin(pe*3.14)*u,yi(h.r,u*.42,pe),-pe*6.283)}}if(_.end(),wind>.1)for(let D=0;D<10;D++){let F=(j*1.6+D*.1)%1;i.spark(1,m+Math.sin(D*2.4)*l*.3,v-l*.8+F*l*1.3,l*.2,l*.16,5,1.571,i.tint("#9fd0ff"),wind*.3*Math.sin(F*3.14))}for(let D of[.25,.7])i.halo(m-l*.4,v+l*.5*D,l,l*.2,"#ffffff",.1)}}}};var Bb={amyna:fx,fidaki:dx,koukouvagia:mx,touvla:gx,stoiva:xx,lavyrinthos:vx,pingpong:yx,vatrachaki:Mx,vomves:Sx,triliza:wx,tessera:Tx,narkalieftis:Ax,lexi:Ex,kremala:Cx,pasientza:Rx,mahjong:Px,kino:Ix};globalThis.Deep={async make(i,e){if(i==="asteroeideis")return ux(e);let t=Bb[i],n=hx({canvas:e.canvas,w:e.W,h:e.H,phone:e.phone,calm:e.calm,tier:e.tier},t),s=await t.build(n);n.start();let r=a=>{n.begin(a.time),s.frame(a.time,a)};return{render(a){r(a),n.finish()},hud:s.hud,busy:s.busy,resize:n.resize,setTier:n.setTier,get tier(){return n.tier},last:Df.length-1,renderer:n.renderer,get broken(){return!!n.renderer.userBroken},st:n,async warm(a){r(a),await n.warm()},dispose:n.dispose}}};})();

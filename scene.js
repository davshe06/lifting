// The 3D world: a grassy bald above the Blue Ridge, a trainer who demonstrates each move, a dog and four bosses.
const World=(()=>{
const T=THREE,V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),cl=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,t)=>a+(b-a)*t;
let R,S,C,box,rig,fig,dog,boss,sun,hemi,sky,ridges=[],ground,grass,leaves,blooms,snow,stars,mist=[];
let clock=0,last=0,raf=0,on=true,tod=.3,todT=.3,season='summer',drag={x:0,y:0},look={},mode='home',cur=null,phase=null,side=1,punch=null,cheer=0;
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
const mat=(c,o={})=>new T.MeshStandardMaterial({color:c,roughness:.85,...o});
const mesh=(g,m,p)=>{const o=new T.Mesh(g,m);o.castShadow=true;o.receiveShadow=true;p&&p.add(o);return o};
const hex=c=>{const n=parseInt(c.slice(1),16);return[(n>>16)/255,(n>>8&255)/255,(n&255)/255]};
const mixv=(a,b,t)=>a.map((v,i)=>lerp(v,b[i],t));

/* light through the day: dawn, morning, midday, golden hour, dusk */
const DAY=[
{t:'#5f83c4',h:'#ffd0ae',s:'#ffb27a',near:'#31506a',far:'#a9aecb',mist:'#e9c9c4',sun:[-.75,.2,-.62],si:2.1,hi:.75,star:0},
{t:'#3f7fcb',h:'#d9ecf6',s:'#fff0cf',near:'#24574f',far:'#8fb3d4',mist:'#cfe3ee',sun:[-.55,.55,-.35],si:2.7,hi:.95,star:0},
{t:'#2f74c6',h:'#cfe6f5',s:'#ffffff',near:'#285d4c',far:'#86aed3',mist:'#c9dff0',sun:[-.25,.85,.35],si:2.9,hi:1.05,star:0},
{t:'#4a72b5',h:'#ffd79a',s:'#ffc163',near:'#34505f',far:'#b59fb4',mist:'#f0c7a2',sun:[.7,.28,-.6],si:2.6,hi:.8,star:0},
{t:'#1f2c5e',h:'#f08f86',s:'#ff8f6b',near:'#1c2c48',far:'#7f6c9c',mist:'#b77f9b',sun:[.8,.12,-.55],si:1.5,hi:.7,star:1}];
function dayAt(x){x=cl(x,0,1)*(DAY.length-1);const i=Math.min(DAY.length-2,Math.floor(x)),k=x-i,a=DAY[i],b=DAY[i+1],o={};
 for(const q of['t','h','s','near','far','mist'])o[q]=mixv(hex(a[q]),hex(b[q]),k);for(const q of['si','hi','star'])o[q]=lerp(a[q],b[q],k);o.sun=mixv(a.sun,b.sun,k);return o}
function applyDay(){const d=dayAt(tod),f=season==='autumn'?[.62,.30,.16]:season==='winter'?[.62,.70,.80]:null;
 const u=sky.material.uniforms;u.t.value=d.t;u.h.value=d.h;u.s.value=d.s;u.d.value.set(...d.sun).normalize();u.star.value=d.star;
 ridges.forEach((r,i)=>{const k=i/(ridges.length-1);let c=mixv(d.near,d.far,Math.pow(k,.75));if(f)c=mixv(c,f,.42*(1-k));r.material.uniforms.a.value=c;r.material.uniforms.b.value=mixv(c,d.mist,.72)});
 sun.color.setRGB(...d.s,T.SRGBColorSpace);sun.intensity=d.si;sun.position.set(d.sun[0]*14,Math.max(4,d.sun[1]*14),Math.abs(d.sun[2])*9+3);
 hemi.color.setRGB(...mixv(d.t,[1,1,1],.55),T.SRGBColorSpace);hemi.intensity=d.hi;mist.forEach(m=>m.material.color.setRGB(...d.mist,T.SRGBColorSpace));S.fog.color.setRGB(...d.h,T.SRGBColorSpace)}

function buildLand(){
 sky=new T.Mesh(new T.SphereGeometry(900,40,24),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms:{t:{value:[0,0,0]},h:{value:[0,0,0]},s:{value:[0,0,0]},d:{value:V()},star:{value:0},time:{value:0}},
 vertexShader:'varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`varying vec3 p;uniform vec3 t,h,s,d;uniform float star,time;
 float r(vec2 q){return fract(sin(dot(q,vec2(12.98,78.23)))*43758.5);}
 float n(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(r(i),r(i+vec2(1,0)),f.x),mix(r(i+vec2(0,1)),r(i+vec2(1,1)),f.x),f.y);}
 float fb(vec2 q){return n(q)*.5+n(q*2.1)*.27+n(q*4.3)*.15+n(q*8.7)*.08;}
 void main(){vec3 q=normalize(p);float y=max(q.y,0.);vec3 c=mix(h,t,pow(smoothstep(0.,.75,y),.6));
 float g=max(dot(q,d),0.);c+=s*(pow(g,6.)*.22+pow(g,48.)*.35);c=mix(c,vec3(1.),smoothstep(.9992,.9997,g)*.9);
 if(q.y>.02){vec2 u=q.xz/(q.y+.18)*1.5+time*.004;float k=smoothstep(.52,.86,fb(u*vec2(1.,1.7)))*smoothstep(.02,.22,q.y);c=mix(c,mix(vec3(1.),h,.35)+s*.12,k*.62);}
 vec2 w=floor(q.xz/(q.y+.4)*130.);c+=star*step(.9965,r(w))*smoothstep(.15,.5,q.y)*.9;
 gl_FragColor=vec4(c,1.);}`}));S.add(sky);
 // layered ridges, each a ring with its own skyline
 const L=[[70,-19,7],[105,-20,10],[150,-20,13],[215,-20,17],[300,-18,22],[410,-15,27],[540,-10,30]];
 L.forEach(([rad,base,amp],li)=>{const N=360,p=[],uv=[],ix=[],ph=[...Array(9)].map(()=>rnd()*6.28);
  for(let i=0;i<=N;i++){const a=i/N*Math.PI*2;let h=Math.sin(a*3+ph[0])*.35+Math.sin(a*5+ph[1])*.3+(1-Math.abs(Math.sin(a*4+ph[2])))*.5+Math.sin(a*11+ph[3])*.13+Math.sin(a*19+ph[4])*.07+Math.sin(a*43+ph[5])*.03;
   if(li<2)h+=Math.abs(Math.sin(a*170+ph[6]))*.05+rnd()*.03;const y=base+h*amp;
   p.push(Math.cos(a)*rad,y,Math.sin(a)*rad,Math.cos(a)*rad*.86,y-rad*.34,Math.sin(a)*rad*.86);uv.push(0,1,0,0);if(i<N){const k=i*2;ix.push(k,k+1,k+2,k+1,k+3,k+2)}}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ix);
  const m=new T.Mesh(g,new T.ShaderMaterial({side:T.DoubleSide,uniforms:{a:{value:[0,0,0]},b:{value:[0,0,0]}},vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 u;uniform vec3 a,b;void main(){gl_FragColor=vec4(mix(b,a,smoothstep(.25,1.,u.y)),1.);}'}));S.add(m);ridges.push(m)});
 // drifting valley mist
 const cv=document.createElement('canvas');cv.width=256;cv.height=64;const x=cv.getContext('2d');for(let i=0;i<34;i++){const X=40+rnd()*176,Y=22+rnd()*20,r=12+rnd()*20,g=x.createRadialGradient(X,Y,0,X,Y,r);g.addColorStop(0,'rgba(255,255,255,.2)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,256,64)}
 const tx=new T.CanvasTexture(cv);for(let i=0;i<16;i++){const m=new T.Sprite(new T.SpriteMaterial({map:tx,transparent:true,opacity:.55,depthWrite:false}));const a=i/16*6.28+rnd()*.3,r=85+rnd()*150;m.position.set(Math.cos(a)*r,-15-rnd()*9,Math.sin(a)*r);m.scale.set(70+rnd()*70,10+rnd()*8,1);m.userData.a=a;m.userData.r=r;S.add(m);mist.push(m)}
 // the bald
 const g=new T.CircleGeometry(26,72,0,Math.PI*2);const gg=new T.RingGeometry(.01,24,80,26);gg.rotateX(-Math.PI/2);const p=gg.attributes.position,col=[];
 for(let i=0;i<p.count;i++){const X=p.getX(i),Z=p.getZ(i),r=Math.hypot(X,Z),a=Math.atan2(Z,X);const e=10.5+Math.sin(a*3+1)*1.6+Math.sin(a*7)*.7;let y=r<2.7?-.07:-.05+(Math.sin(X*.9)*Math.cos(Z*.7)*.09+Math.sin(X*2.3+Z)*.03)*cl((r-3)/2,0,1);if(r>e)y-=Math.pow(r-e,1.7)*.55;p.setY(i,y);const v=.85+.3*rnd();col.push(v,v,v)}
 gg.setAttribute('color',new T.Float32BufferAttribute(col,3));gg.computeVertexNormals();ground=mesh(gg,mat('#54753a',{vertexColors:true,roughness:1}),S);ground.castShadow=false;g.dispose();
 const blade=new T.BufferGeometry();blade.setAttribute('position',new T.Float32BufferAttribute([-.018,0,0,.018,0,0,.03,.2,.02,.0,0,-.018,.0,0,.018,-.03,.16,.0],3));blade.computeVertexNormals();
 const NB=3600;grass=new T.InstancedMesh(blade,mat('#86a659',{side:T.DoubleSide,roughness:1}),NB);const M=new T.Matrix4(),Q=new T.Quaternion(),E=new T.Euler();
 for(let i=0;i<NB;i++){const a=rnd()*6.28,r=2.5+Math.sqrt(rnd())*8.3,s=.6+rnd()*1.1;E.set(0,rnd()*6.28,(rnd()-.5)*.5);M.compose(V(Math.cos(a)*r,-.02,Math.sin(a)*r),Q.setFromEuler(E),V(s,s,s));grass.setMatrixAt(i,M);const c=new T.Color().setHSL(.2+rnd()*.07,.35,.45+rnd()*.3);grass.setColorAt(i,c)}grass.receiveShadow=true;S.add(grass);
 // deck and mat
 const deck=new T.Group();for(let i=0;i<13;i++){const b=mesh(new T.BoxGeometry(4.3,.06,.27),mat(['#9b7a55','#8d6d4b','#a58460'][i%3]),deck);b.position.set(0,-.035,-1.74+i*.29);b.castShadow=false}S.add(deck);
 const mt=mesh(new T.BoxGeometry(2.7,.02,1.7),mat('#2c3336',{roughness:.95}),S);mt.position.y=.004;mt.castShadow=false;
 // rocks
 for(let i=0;i<17;i++){const r=.18+rnd()*.55,o=new T.IcosahedronGeometry(r,1),q=o.attributes.position;const w={};for(let j=0;j<q.count;j++){const k=[q.getX(j),q.getY(j),q.getZ(j)].map(v=>v.toFixed(3)).join();const f=w[k]??=(.78+rnd()*.42);q.setXYZ(j,q.getX(j)*f*1.3,q.getY(j)*f*.75,q.getZ(j)*f)}o.computeVertexNormals();const a=rnd()*6.28,d=5+rnd()*5.5,m=mesh(o,mat('#85888a',{flatShading:true}),S);m.position.set(Math.cos(a)*d,r*.18,Math.sin(a)*d);m.rotation.y=rnd()*6}
 // firs and rhododendron
 const cone=(()=>{const gs=[];for(let i=0;i<6;i++){const c=new T.ConeGeometry(.86-i*.125,.95,9,1,true);c.translate(0,.75+i*.5,0);gs.push(c)}const pos=[],nor=[];gs.forEach(c=>{const n=c.toNonIndexed();pos.push(...n.attributes.position.array);nor.push(...n.attributes.normal.array)});const o=new T.BufferGeometry();o.setAttribute('position',new T.Float32BufferAttribute(pos,3));o.setAttribute('normal',new T.Float32BufferAttribute(nor,3));return o})();
 const spots=[];[[2.55,8],[3.0,9.5],[.35,9],[.75,10.5],[5.2,9.5],[4.75,11],[1.9,11]].forEach(([a,r])=>{for(let i=0;i<4;i++)spots.push([a+(rnd()-.5)*.36,r+(rnd()-.5)*2.2,.6+rnd()*.65])});
 leaves=new T.InstancedMesh(cone,mat('#2f5a45',{side:T.DoubleSide,flatShading:true}),spots.length);leaves.castShadow=true;const tr=new T.InstancedMesh(new T.CylinderGeometry(.06,.1,.9,6),mat('#5b4636'),spots.length);
 spots.forEach(([a,r,s],i)=>{const y=r>11?-.5:0;E.set(0,rnd()*6,0);M.compose(V(Math.cos(a)*r,y,Math.sin(a)*r),Q.setFromEuler(E),V(s,s*1.15,s));leaves.setMatrixAt(i,M);leaves.setColorAt(i,new T.Color().setScalar(.8+rnd()*.4));M.compose(V(Math.cos(a)*r,y+.3*s,Math.sin(a)*r),Q,V(s,s,s));tr.setMatrixAt(i,M)});S.add(leaves,tr);
 const bush=[],fl=[];for(let i=0;i<20;i++){const a=rnd()*6.28,r=6.2+rnd()*3.6;for(let k=0;k<5;k++){const X=Math.cos(a)*r+(rnd()-.5)*.8,Z=Math.sin(a)*r+(rnd()-.5)*.8,s=.26+rnd()*.24;bush.push([X,s*.6,Z,s]);for(let j=0;j<5;j++){const u=rnd()*6.28,v=.25+rnd()*.7;fl.push([X+Math.cos(u)*Math.sqrt(1-v*v)*s,s*.6+v*s*.95,Z+Math.sin(u)*Math.sqrt(1-v*v)*s])}}}
 const bm=new T.InstancedMesh(new T.IcosahedronGeometry(1,1),mat('#3a6446',{flatShading:true}),bush.length);bm.castShadow=true;bush.forEach(([X,y,Z,s],i)=>{M.compose(V(X,y,Z),Q.identity(),V(s,s*.85,s));bm.setMatrixAt(i,M)});S.add(bm);
 blooms=new T.InstancedMesh(new T.IcosahedronGeometry(.06,0),mat('#d9478c',{emissive:'#5a0f34',emissiveIntensity:.35}),fl.length);fl.forEach(([X,y,Z],i)=>{const s=.7+rnd()*.7;M.compose(V(X,y,Z),Q,V(s,s*.8,s));blooms.setMatrixAt(i,M);blooms.setColorAt(i,new T.Color().setHSL(.9+rnd()*.05,.7,.55+rnd()*.2))});S.add(blooms);
 const sp=[];for(let i=0;i<700;i++)sp.push((rnd()-.5)*22,rnd()*9,(rnd()-.5)*22);const sg=new T.BufferGeometry();sg.setAttribute('position',new T.Float32BufferAttribute(sp,3));snow=new T.Points(sg,new T.PointsMaterial({color:'#fff',size:.055,transparent:true,opacity:.9,depthWrite:false}));snow.visible=false;S.add(snow)}

/* geometry helpers for the body */
function lathe(rs,len){const pts=[];const n=rs.length-1;for(let i=0;i<=n;i++)pts.push(new T.Vector2(rs[i],-len*i/n));const c=new T.SplineCurve(pts).getPoints(14).map(p=>new T.Vector2(Math.max(.001,p.x),p.y));return new T.LatheGeometry(c.reverse(),18)}
function loft(rings,seg=26){const p=[],ix=[];rings.forEach(([y,w,d,o=0])=>{for(let i=0;i<=seg;i++){const a=i/seg*6.2832,c=Math.cos(a),s=Math.sin(a);const k=.82;p.push(o+Math.sign(c)*Math.pow(Math.abs(c),k)*d,y,Math.sign(s)*Math.pow(Math.abs(s),k)*w)}});const n=seg+1;for(let r=0;r<rings.length-1;r++)for(let i=0;i<seg;i++){const a=r*n+i;ix.push(a,a+n,a+1,a+1,a+n,a+n+1)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(ix);g.computeVertexNormals();return g}
const UA=.3,FA=.27,TH=.44,SH=.44,TOR=.5;
const _x=V(),_y=V(),_z=V(),_m=new T.Matrix4();
function bone(o,a,b,front){_y.subVectors(a,b).normalize();_x.copy(front).addScaledVector(_y,-front.dot(_y));if(_x.lengthSq()<1e-5)_x.set(_y.y,-_y.x,.01);_x.normalize();_z.crossVectors(_x,_y);_m.makeBasis(_x,_y,_z);o.position.copy(a);o.quaternion.setFromRotationMatrix(_m)}
function ik(a,t,l1,l2,pole){const d=t.clone().sub(a);let L=d.length();const mx=(l1+l2)*.998;if(L>mx){d.multiplyScalar(mx/L);L=mx}const n=d.clone().normalize(),q=(l1*l1-l2*l2+L*L)/(2*L),h=Math.sqrt(Math.max(0,l1*l1-q*q));const p=pole.clone().addScaledVector(n,-pole.dot(n));if(p.lengthSq()<1e-6)p.set(0,0,1);p.normalize();return{mid:a.clone().addScaledVector(n,q).addScaledVector(p,h),end:a.clone().add(d),pole:p}}

function makeFig(){const g=new T.Group(),f={g,seg:{},pat:{}};
 const skin=mat('#c98f6b',{roughness:.6}),shirt=mat('#2f6b5b',{roughness:.9}),shorts=mat('#3c4348',{roughness:.95}),boot=mat('#54382a'),sock=mat('#c9c5b8'),sole=mat('#22211f'),hair=mat('#4a3324'),glow=new T.MeshStandardMaterial({color:'#ff3f8e',emissive:'#ff2f82',emissiveIntensity:.7,roughness:.5,transparent:true,opacity:.88});
 Object.assign(f,{skin,shirt,shorts,boot,glow,hair});
 f.torso=new T.Group();g.add(f.torso);
 mesh(loft([[.02,.150,.108],[.1,.148,.104],[.2,.156,.112],[.3,.178,.124,.004],[.38,.194,.13,.008],[.45,.194,.118,.004],[.505,.155,.092],[.54,.085,.07],[.555,.055,.058]]),shirt,f.torso);
 mesh(loft([[-.11,.02,.02],[-.1,.12,.09],[-.04,.168,.122,-.006],[.02,.16,.116],[.07,.152,.11]]),shorts,f.torso);
 mesh(loft([[.05,.154,.112],[.075,.153,.111]]),mat('#2a2d2f'),f.torso);
 const neck=mesh(new T.CylinderGeometry(.05,.058,.13,14),skin,f.torso);neck.position.y=.585;
 f.head=new T.Group();f.head.position.y=.63;f.torso.add(f.head);
 const sk=mesh(new T.SphereGeometry(.1,24,18),skin,f.head);sk.scale.set(1.02,1.24,.86);sk.position.set(.012,.1,0);
 const jaw=mesh(new T.SphereGeometry(.07,16,12),skin,f.head);jaw.scale.set(.95,.8,.9);jaw.position.set(.035,.035,0);
 const nose=mesh(new T.SphereGeometry(.016,8,8),skin,f.head);nose.scale.set(1.2,1.4,.8);nose.position.set(.114,.09,0);
 for(const s of[-1,1]){const e=mesh(new T.SphereGeometry(.0095,8,8),mat('#22201e',{roughness:.3}),f.head);e.position.set(.102,.113,s*.034);const b=mesh(new T.BoxGeometry(.008,.007,.03),hair,f.head);b.position.set(.103,.135,s*.034);const r=mesh(new T.SphereGeometry(.02,8,8),skin,f.head);r.scale.set(.7,1.2,.5);r.position.set(-.002,.095,s*.088)}
 f.hairM=mesh(new T.SphereGeometry(.107,26,18,0,6.3,0,1.62),hair,f.head);f.hairM.scale.set(1.09,1.24,.93);f.hairM.position.set(.006,.108,0);f.hairM.rotation.z=.42;
 const beard=mesh(new T.SphereGeometry(.074,18,14,0,6.3,1.75,1.4),mat('#6e4d38'),f.head);beard.scale.set(.97,.86,.93);beard.position.set(.034,.04,0);
 const hat=new T.Group();f.head.add(hat);f.hat=hat;
 for(const s of['R','L']){
  const ua=new T.Group(),fa=new T.Group(),th=new T.Group(),sh=new T.Group(),ft=new T.Group(),hd=new T.Group();g.add(ua,fa,th,sh,ft,hd);
  mesh(lathe([.05,.058,.054,.043],UA),skin,ua);mesh(new T.SphereGeometry(.06,16,12),shirt,ua);mesh(lathe([.06,.068,.064,.061],UA*.52),shirt,ua);mesh(new T.SphereGeometry(.043,12,10),skin,ua).position.y=-UA;
  mesh(lathe([.043,.049,.038,.028],FA),skin,fa);
  const palm=mesh(new T.SphereGeometry(.043,14,10),skin,hd);palm.scale.set(.62,1.05,1);palm.position.y=-.045;const th2=mesh(new T.SphereGeometry(.017,8,8),skin,hd);th2.scale.set(1,1.8,1);th2.position.set(.022,-.035,-.022*(s==='R'?1:-1));
  mesh(lathe([.088,.093,.077,.058],TH),skin,th);mesh(new T.SphereGeometry(.09,16,12),shorts,th);mesh(lathe([.092,.103,.101,.098],TH*.56),shorts,th);mesh(new T.SphereGeometry(.058,14,12),skin,th).position.y=-TH;
  mesh(lathe([.056,.066,.05,.038],SH),skin,sh);const so=mesh(lathe([.05,.045,.043],.13),sock,sh);so.position.y=-SH+.14;
  const bt=mesh(new T.SphereGeometry(.06,16,12),boot,ft);bt.scale.set(1.15,.95,.86);bt.position.set(-.012,-.015,0);const vamp=mesh(new T.SphereGeometry(.055,16,12),boot,ft);vamp.scale.set(2.1,.8,.88);vamp.position.set(.085,-.042,0);const cuff=mesh(new T.CylinderGeometry(.05,.054,.07,14),boot,ft);cuff.position.set(-.012,.03,0);const sl=mesh(new T.CapsuleGeometry(.042,.18,4,12),sole,ft);sl.rotation.z=Math.PI/2;sl.scale.set(.42,1,1);sl.position.set(.055,-.078,0);
  f.seg[s]={ua,fa,th,sh,ft,hd};
  const P=(k,par,r,sc,pos)=>{const m=mesh(new T.SphereGeometry(r,16,12),glow,par);m.scale.set(...sc);m.position.set(...pos);m.castShadow=false;m.visible=false;(f.pat[k]??=[]).push(m)};
  P('quads',th,.07,[.72,2.5,1.05],[.052,-.22,0]);P('hams',th,.066,[.72,2.5,1.05],[-.052,-.24,0]);P('adductors',th,.055,[1,2.3,.7],[0,-.2,s==='R'?-.055:.055]);P('calves',sh,.05,[.75,2,1],[-.034,-.13,0]);P('ankles',sh,.045,[1.05,.9,1.05],[0,-.4,0]);
  P('arms',ua,.05,[1.12,2,1.12],[0,-.16,0]);P('grip',fa,.044,[1.08,2.2,1.08],[0,-.1,0]);P('shoulders',ua,.068,[1.04,1.02,1.04],[0,-.012,0]);
  const z=s==='R'?1:-1;P('glutes',f.torso,.085,[.82,1.0,.92],[-.075,-.03,z*.08]);P('chest',f.torso,.075,[.62,.8,1.12],[.092,.375,z*.082]);P('back',f.torso,.09,[.55,1.55,.85],[-.082,.32,z*.095]);
  if(z>0){P('core',f.torso,.075,[.55,1.65,1.25],[.078,.17,0])}}
 f.pack=new T.Group();f.torso.add(f.pack);f.gl={R:null,L:null};
 g.traverse(o=>{if(o.isMesh)o.frustumCulled=false});return f}

function dress(l){look=l;const f=fig,it=id=>GEAR.find(g=>g.id===id)||{};const sh=it(l.shirt);f.shirt.color.set(sh.c||'#2f6b5b');f.shirt.map=null;
 if(sh.plaid){const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');x.fillStyle='#b3261e';x.fillRect(0,0,64,64);x.fillStyle='rgba(15,12,12,.55)';x.fillRect(0,0,32,64);x.fillRect(0,0,64,32);const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.colorSpace=T.SRGBColorSpace;t.repeat.set(4,3);f.shirt.map=t;f.shirt.color.set('#fff');f.torso.children[0].geometry.attributes.uv||(()=>{const g=f.torso.children[0].geometry,p=g.attributes.position,u=[];for(let i=0;i<p.count;i++)u.push(Math.atan2(p.getZ(i),p.getX(i))/6.28,p.getY(i)*2);g.setAttribute('uv',new T.Float32BufferAttribute(u,2))})()}f.shirt.needsUpdate=true;
 const h=f.hat;h.clear();const ht=it(l.hat);f.hairM.scale.set(1.03,1.2,.9);if(ht.c){const m=mat(ht.c);if(ht.id==='beanie'){const a=mesh(new T.SphereGeometry(.117,20,14,0,6.3,0,1.5),m,h);a.scale.set(1.03,1.22,.95);a.position.set(-.004,.112,0);a.rotation.z=.2;const b=mesh(new T.TorusGeometry(.107,.018,8,24),m,h);b.rotation.set(Math.PI/2,.2,0);b.position.set(0,.125,0);b.scale.set(1.03,.95,1.4);mesh(new T.IcosahedronGeometry(.035,1),mat('#f0e6d6'),h).position.set(-.03,.262,0)}
  else if(ht.id==='rimebeanie'){const M=mat(ht.c,{metalness:.1,roughness:.15,emissive:'#4fa9e0',emissiveIntensity:.35});for(let i=0;i<9;i++){const a=i/9*6.283,s=mesh(new T.ConeGeometry(.024,.1+(i%2)*.06,5),M,h);s.position.set(Math.cos(a)*.1,.2+(i%2)*.02,Math.sin(a)*.086)}const b=mesh(new T.TorusGeometry(.1,.014,8,24),M,h);b.rotation.x=Math.PI/2;b.scale.y=.88;b.position.y=.155}
  else{const cr=mesh(new T.SphereGeometry(.113,20,12,0,6.3,0,1.5),m,h);cr.scale.set(1.05,ht.id==='brim'?1.25:1.05,.93);cr.position.set(-.002,.13,0);if(ht.id==='brim'){const b=mesh(new T.CylinderGeometry(.205,.215,.012,28),m,h);b.position.y=.14;const w=mesh(new T.CylinderGeometry(.118,.12,.028,24),mat('#4b3825'),h);w.scale.z=.9;w.position.y=.158}else{const b=mesh(new T.CylinderGeometry(.09,.09,.01,20,1,false,0,Math.PI),m,h);b.position.set(.085,.135,0);b.scale.set(1.0,1,.95);b.rotation.z=-.12}}}
 f.pack.clear();const pk=it(l.pack);if(pk.cape){const g=new T.PlaneGeometry(.5,.95,8,8);const p=g.attributes.position;for(let i=0;i<p.count;i++){const y=(.475-p.getY(i))/.95;p.setX(i,p.getX(i)*(.75+y*.6));p.setZ(i,-Math.cos(p.getX(i)*9)*.03*y-y*.14)}g.computeVertexNormals();const m=mesh(g,mat(pk.c,{side:T.DoubleSide,emissive:'#1b2466',emissiveIntensity:.3}),f.pack);m.rotation.y=Math.PI/2;m.position.set(-.13,.06,0)}
 else{const m=mat(pk.c||'#48615a');const b=mesh(loft([[0,.06,.05],[.01,.14,.08],[.12,.155,.095],[.34,.15,.09],[.45,.12,.075],[.48,.04,.03]]),m,f.pack);b.position.set(-.205,.05,0);const pc=mesh(loft([[0,.05,.02],[.01,.1,.045],[.14,.1,.045],[.17,.04,.02]]),m,f.pack);pc.position.set(-.3,.1,0);const rl=mesh(new T.CapsuleGeometry(.05,.24,4,12),mat('#d8a24a'),f.pack);rl.rotation.x=Math.PI/2;rl.position.set(-.21,.57,0);for(const z of[-1,1]){const s=mesh(new T.TorusGeometry(.16,.013,6,18,3.3),mat('#2a2f30'),f.pack);s.position.set(-.03,.36,z*.1);s.rotation.z=-1.55;s.scale.set(1.1,.95,1)}}
 const gl=it(l.hands);for(const s of['R','L']){const hd=f.seg[s].hd;f.gl[s]&&hd.remove(f.gl[s]);f.gl[s]=null;if(gl.c){const m=new T.Group();const a=mesh(gl.big?new T.IcosahedronGeometry(.062,1):new T.SphereGeometry(.047,12,10),mat(gl.c,{flatShading:!!gl.big}),m);a.position.y=-.045;if(!gl.big)a.scale.set(.72,1.05,1.02);const c=mesh(new T.CylinderGeometry(gl.big?.052:.036,gl.big?.06:.036,gl.big?.09:.04,gl.big?8:14),mat(gl.c),m);c.position.y=.02;hd.add(m);f.gl[s]=m}}
 const d=it(l.dog);dog.ban.visible=!!d.c;if(d.c)dog.ban.children.forEach(m=>m.material.color.set(d.c));
 season=l.season||'summer';ground.material.color.set(season==='winter'?'#e9f0f6':season==='autumn'?'#8d7436':'#54753a');grass.visible=true;grass.material.color.set(season==='winter'?'#c9d2cf':season==='autumn'?'#b08443':'#6d8f45');blooms.visible=season==='summer';leaves.material.color.set(season==='winter'?'#6f8f8b':'#2f5a45');snow.visible=season==='winter';applyDay()}

/* pose resolution */
const L6=(a,b,t)=>a===b?a:a.map((v,i)=>typeof v==='string'?v:lerp(v,b[i]??0,t));
function blend(a,b,t){const g=(k,d)=>L6(a[k]??d,b[k]??d,t),n=(k,d=0)=>lerp(a[k]??d,b[k]??d,t);
 const A=(p,k)=>p[k+'L']??p[k],o={x:n('x'),y:n('y',.97),z:n('z'),lean:n('lean'),roll:n('roll'),yaw:n('yaw'),fb:a.fb};
 const pair=(k,d)=>{const pa=a[k]??d,pb=b[k]??d,mir=(p,v)=>!p[k+'L']&&k==='h'&&v[0]==='w'?[v[0],v[1],v[2],-v[3]]:v,la=mir(a,A(a,k)??d),lb=mir(b,A(b,k)??d);o[k]=pa[0]===pb[0]||typeof pa[0]!=='string'?L6(pa,pb,t):(t<.5?pa:pb);o[k+'L']=la[0]===lb[0]||typeof la[0]!=='string'?L6(la,lb,t):(t<.5?la:lb)};
 pair('h',DOWN);pair('f',[0,.09,.13]);pair('kp',[1,0,.1]);pair('ep',[-1,-.25,.35]);return o}
const eul=new T.Euler(),q1=new T.Quaternion(),q2=new T.Quaternion();
function setPose(f,p){const D=Math.PI/180,pel=V(p.x||0,p.y,p.z||0);
 const Q=new T.Quaternion().setFromAxisAngle(V(0,1,0),(p.yaw||0)*D).multiply(q1.setFromAxisAngle(V(0,0,1),-(p.lean||0)*D)).multiply(q2.setFromAxisAngle(V(1,0,0),(p.roll||0)*D));
 const ax=v=>v.applyQuaternion(Q),up=ax(V(0,1,0)),fw=ax(V(1,0,0)),sd=ax(V(0,0,1));
 f.torso.position.copy(pel);f.torso.quaternion.copy(Q);const hl=cl(p.lean||0,-95,95);f.head.rotation.z=p.headz??(hl>20?cl((hl-15)*.45,0,38)*D:hl<-60?-.18:0);
 const sm=pel.clone().addScaledVector(up,.46);const J=f.J={};
 for(const s of['R','L']){const z=s==='R'?1:-1,h=s==='R'?p.h:p.hL,ft=s==='R'?p.f:p.fL,kp=s==='R'?p.kp:p.kpL,ep=s==='R'?p.ep:p.epL,g=f.seg[s];
  const sh=sm.clone().addScaledVector(sd,z*.2);let t;if(h[0]==='s')t=sm.clone().addScaledVector(fw,h[1]).addScaledVector(up,h[2]).addScaledVector(sd,z*(.2+h[3]));else if(h[0]==='d')t=sh.clone().add(V(h[1],h[2],0)).addScaledVector(sd,z*h[3]);else t=V(h[1],h[2],h[3]);
  const e=ik(sh,t,UA,FA,V(ep[0],ep[1],z*ep[2]));bone(g.ua,sh,e.mid,fw);bone(g.fa,e.mid,e.end,e.mid.clone().sub(sh).negate());const hv=e.end.clone().sub(e.mid).normalize();bone(g.hd,e.end,e.end.clone().add(hv),fw);J['h'+s]=e.end.clone().addScaledVector(hv,.05);J['s'+s]=sh;J['d'+s]=hv;
  const hp=pel.clone().addScaledVector(sd,z*.095).addScaledVector(up,-.03);const zf=p.fb?ft[2]:z*Math.abs(ft[2])*(ft[2]<0&&s==='R'?-1:1);const an=V(ft[0],ft[1],zf);const k=ik(hp,an,TH,SH,V(kp[0],kp[1],z*kp[2]));bone(g.th,hp,k.mid,k.pole);bone(g.sh,k.mid,k.end,k.pole);
  g.ft.position.copy(k.end);if(p.fb)g.ft.quaternion.copy(Q);else{eul.set(0,-z*(ft[4]||0)*D+(p.fy||0),-(ft[3]||0)*D,'YXZ');g.ft.quaternion.setFromEuler(eul)}J['a'+s]=k.end}
 J.sm=sm;J.up=up;J.fw=fw;J.pel=pel;J.Q=Q}

/* props */
const metal=()=>mat('#c9ced1',{metalness:.7,roughness:.3}),blk=()=>mat('#23272a',{roughness:.6}),steel=()=>mat('#33393d',{roughness:.45,metalness:.3});
let props=[],holder;
const bx=(w,h,d,m,p,x=0,y=0,z=0)=>{const o=mesh(new T.BoxGeometry(w,h,d),m,p);o.position.set(x,y,z);return o},cy=(r,l,m,p,x=0,y=0,z=0)=>{const o=mesh(new T.CylinderGeometry(r,r,l,16),m,p);o.position.set(x,y,z);return o};
function line(m,r=.008){const o=mesh(new T.CylinderGeometry(r,r,1,6),m,holder);return(a,b)=>{const d=b.clone().sub(a);o.position.copy(a).addScaledVector(d,.5);o.scale.set(1,Math.max(.001,d.length()),1);o.quaternion.setFromUnitVectors(V(0,1,0),d.normalize())}}
function buildProps(ex){holder.traverse(o=>{o.geometry?.dispose()});holder.clear();props=[];const mid=J=>J.hR.clone().add(J.hL).multiplyScalar(.5);
 for(const[k,...a]of ex?.props||[]){const g=new T.Group();holder.add(g);
  if(k==='db'){const m=blk();for(const s of[-1,1]){const h=mesh(new T.CylinderGeometry(.068,.068,.1,6),m,g);h.rotation.x=Math.PI/2;h.position.z=s*.115}const b=cy(.015,.15,metal(),g);b.rotation.x=Math.PI/2;if(a[1]!=='z')g.userData.r=1;props.push(J=>{g.position.copy(J['h'+a[0]]);g.rotation.set(0,a[1]==='z'?0:Math.PI/2,0)})}
  if(k==='kb'){const m=blk(),b=mesh(new T.SphereGeometry(.105,20,16),m,g);b.position.y=-.15;const h=mesh(new T.TorusGeometry(.058,.016,10,20,Math.PI*1.25),m,g);h.rotation.set(0,Math.PI/2,0);h.rotation.z=-.4;h.position.y=-.03;const st=mesh(new T.TorusGeometry(.024,.008,6,14),mat('#e88a2e'),g);st.position.set(0,-.056,.052);props.push(J=>{const c=mid(J);g.position.copy(c);if(ex.id==='swing')g.quaternion.setFromUnitVectors(V(0,-1,0),c.clone().sub(J.sm).normalize());else g.position.y+=.03})}
  if(k==='cable'){const L=line(blk(),.006),A=V(...a[0]);props.push(J=>L(A,a[1]==='M'?mid(J):J['h'+a[1]]));if(!ex.props.some(p=>p[0]==='rope')){const b=cy(.016,.13,blk(),g);props.push(J=>{g.position.copy(a[1]==='M'?mid(J):J['h'+a[1]])})}}
  if(k==='rope'){const l1=line(blk(),.014),l2=line(blk(),.014);const an=V(...ex.props.find(p=>p[0]==='cable')[1]);props.push(J=>{const m=mid(J),d=an.clone().sub(m).normalize(),c=m.clone().addScaledVector(d,.16);l1(c,J.hR);l2(c,J.hL)})}
  if(k==='tower'){const[x,z,h]=a,m=steel(),fz=Math.abs(z)>1,dx=fz?0:Math.sign(x)*.28,dz=fz?Math.sign(z)*.28:0;bx(.09,2.2,.09,m,g,x,1.1,z);bx(.09,2.2,.09,m,g,x+dx*1.6,1.1,z+dz*1.6);bx(fz?.12:.6,.08,fz?.6:.12,m,g,x+dx*.8,2.2,z+dz*.8);bx(fz?.5:.75,.05,fz?.75:.5,m,g,x+dx*.8,.03,z+dz*.8);bx(.14,.17,.14,blk(),g,x,h,z);const pl=metal();for(let i=0;i<9;i++)bx(.2,.045,.2,blk(),g,x+dx,.18+i*.052,z+dz);cy(.012,1.9,pl,g,x+dx,1.1,z+dz)}
  if(k==='frame'){const m=steel();for(const z of[-.95,.95]){bx(.09,2.4,.09,m,g,a[0]+.25,1.2,z);bx(.4,.05,.12,m,g,a[0]+.25,.03,z)}const b=cy(.022,1.95,metal(),g,a[0],2.38,0);b.rotation.x=Math.PI/2;for(const z of[-.95,.95])bx(.34,.08,.08,m,g,a[0]+.12,2.38,z)}
  if(k==='trx'){const y=mat('#f2c21a'),L1=line(blk(),.012),L2=line(blk(),.012),L3=line(y,.014),A=V(...a[0]),B=A.clone().add(V(0,-.35,0));const feet=a[1]==='F';const hs=[0,1].map(()=>{const h=cy(.017,.13,blk(),g);h.rotation.x=0;return h});props.push(J=>{const r=feet?J.aR:J.hR,l=feet?J.aL:J.hL;const dir=r.clone().add(l).multiplyScalar(.5).sub(A);const b=A.clone().addScaledVector(dir.normalize(),.35);L3(A,b);L1(b,r);L2(b,l);hs[0].position.copy(r);hs[1].position.copy(l);hs.forEach(h=>h.rotation.x=feet?Math.PI/2:0)})}
  if(k==='bench'){const[x,z,ang]=a,p=mat('#22262a',{roughness:.45}),m=steel();if(!ang){bx(1.15,.09,.28,p,g,x,.44,z);bx(.08,.4,.3,m,g,x-.4,.2,z);bx(.08,.4,.3,m,g,x+.4,.2,z);bx(1,.05,.08,m,g,x,.05,z)}else{bx(.4,.08,.3,p,g,x+.12,.36,z);const b=bx(.85,.08,.29,p,g);const r=ang*Math.PI/180;b.rotation.z=-r;b.position.set(x-.12-Math.cos(r)*.36,.38+Math.sin(r)*.36,z);bx(.07,.34,.3,m,g,x+.2,.17,z);bx(.07,.6,.07,m,g,x-.42,.3,z);bx(.9,.05,.08,m,g,x-.1,.04,z);bx(.08,.04,.5,m,g,x-.5,.03,z)}}
  if(k==='box'){const[x,y,z,w,h,d]=a;bx(w,h,d,mat('#8b6a48'),g,x,y,z);bx(w+.02,.02,d+.02,blk(),g,x,y+h/2,z)}
  if(k==='post'){cy(.025,1.5,steel(),g,a[0],.75,a[1]);cy(.14,.03,steel(),g,a[0],.02,a[1])}
  if(k==='swiss'){const b=mesh(new T.SphereGeometry(.27,28,20),mat('#4c93d8',{roughness:.35}),g);props.push(J=>{b.position.set((J.aR.x+J.aL.x)/2+.0,.27,0);b.rotation.z=-b.position.x/.27})}
  if(k==='slam'){const b=mesh(new T.IcosahedronGeometry(.13,2),blk(),g);b.material.flatShading=true;props.push(J=>g.position.copy(mid(J)))}
  if(k==='bosu'){const b=mesh(new T.SphereGeometry(.31,26,12,0,6.3,0,Math.PI/2),mat('#3f79b8',{roughness:.4}),g);b.scale.y=.56;cy(.33,.035,blk(),g,0,.02,0)}
  if(k==='sand'){const m=blk(),b=mesh(new T.CapsuleGeometry(.125,.42,6,16),m,g);b.rotation.x=Math.PI/2;const y=mat('#f2c21a');for(const z of[-.16,.16]){const r=mesh(new T.TorusGeometry(.127,.008,6,20),y,g);r.position.z=z}props.push(J=>{g.position.copy(J.sm).addScaledVector(J.fw,.25).addScaledVector(J.up,-.17)})}
  if(k==='bar'){const b=cy(.02,1.9,metal(),g,0,2.33,0);b.rotation.x=Math.PI/2;for(const z of[-.95,.95])bx(.09,2.4,.09,steel(),g,0,1.2,z)}
  if(k==='latbar'){const L=line(metal(),.016),Lc=line(blk(),.006);props.push(J=>{const d=J.hR.clone().sub(J.hL).normalize();L(J.hR.clone().addScaledVector(d,.1),J.hL.clone().addScaledVector(d,-.1));Lc(mid(J),V(.1,2.24,0))})}
  if(k==='latmachine'){const m=steel(),p=mat('#22262a',{roughness:.45});bx(.34,.08,.32,p,g,-.02,.46,0);bx(.08,.42,.1,m,g,0,.21,0);bx(1.2,.06,.1,m,g,.35,.03,0);bx(.1,2.3,.1,m,g,.92,1.15,0);bx(.95,.08,.1,m,g,.5,2.28,0);const r=cy(.07,.44,p,g,.3,.74,0);r.rotation.x=Math.PI/2;bx(.05,.5,.05,m,g,.42,.5,0);for(let i=0;i<14;i++)bx(.24,.05,.2,blk(),g,1.12,.15+i*.056,0)}
  if(k==='legmachine'){const m=steel(),p=mat('#22262a',{roughness:.45});bx(.46,.09,.4,p,g,.06,.52,0);const b=bx(.09,.62,.36,p,g,-.24,.86,0);b.rotation.z=.2;bx(.09,.5,.3,m,g,-.05,.25,0);bx(.8,.05,.5,m,g,.05,.03,0);bx(.24,1.2,.3,mat('#2c3236'),g,-.0,.6,-.52);for(const z of[-.3,.3])cy(.018,.18,metal(),g,.02,.55,z);const L=line(m,.022),r=cy(.055,.42,p,g);r.rotation.x=Math.PI/2;props.push(J=>{const q=J.aR.clone();q.z=0;const kx=V(.44,.62,-.24);const d=q.clone().sub(V(.44,.62,0));q.add(V(.05,.09,0));r.position.copy(q);L(kx,q.clone().setZ(-.2))})}
  if(k==='bag'){const b=new T.Group();g.add(b);b.position.set(.98,2.5,0);const c=cy(.18,1.15,mat('#1e2123',{roughness:.4}),b,0,-1.2,0);c.geometry=new T.CylinderGeometry(.18,.18,1.15,26);const w=mesh(new T.CylinderGeometry(.183,.183,.12,26,1,true),mat('#d9d9d6'),b);w.position.y=-.86;for(const z of[-.1,.1]){const l=cy(.007,.62,metal(),b,0,-.33,z*.5);l.rotation.x=z*1.6}const m=steel();for(const z of[-.95,.95])bx(.09,2.5,.09,m,g,1.85,1.25,z);const t=cy(.025,2,metal(),g,.98,2.5,0);t.rotation.x=Math.PI/2;for(const z of[-.95,.95])bx(.95,.07,.07,m,g,1.4,2.5,z);props.push(()=>{b.rotation.z=(punch?.sway||0);b.rotation.x=(punch?.sx||0)})}
  if(k==='ropes'){const m=blk(),n=26,ln=['R','L'].map(()=>[...Array(n)].map(()=>line(m,.019)));bx(.12,.3,.12,steel(),g,3.6,.15,0);props.push(J=>{['R','L'].forEach((s,si)=>{let a=J['h'+s];for(let i=1;i<=n;i++){const t=i/n,b=V(lerp(J['h'+s].x,3.6,t),lerp(J['h'+s].y,.1,Math.pow(t,.6))+Math.sin(t*16-clock*13+si*Math.PI)*.17*(1-t)*Math.min(1,t*5),lerp(J['h'+s].z,0,t));b.y=Math.max(.02,b.y);ln[si][i-1](a,b);a=b}})})}}
 for(const k in fig.pat)fig.pat[k].forEach(m=>m.visible=!!ex?.m?.includes(k)&&mode!=='home');fig.pack.visible=mode==='home';fig.hat.visible=true}

/* moves that are functions of time */
function walkPose(ex){const t=clock*6.2,s=Math.sin(t),c=Math.cos(t);const a=st({y:.945+Math.abs(c)*.018,lean:1,h:ex.h,f:[s*.2,.09+Math.max(0,c)*.13,.09,Math.max(0,c)*22],fL:[-s*.2,.09+Math.max(0,-c)*.13,.09,Math.max(0,-c)*22]});return blend(a,a,0)}
function ropesPose(){const s=Math.sin(clock*13)*.17;const a=st({y:.76,x:-.08,lean:24,f:[0,.09,.22,0,10],kp:[1,0,.3],h:['s',.36,-.24+s,-.02],hL:['s',.36,-.24-s,-.02]});return blend(a,a,0)}
function bagPose(){const P=punch||(punch={q:[],t:0,sway:0,sx:0,v:0});const bob=Math.sin(clock*5)*.012;let r=['s',.2,.05,-.06],l=['s',.26,.07,-.04],yaw=-24,lean=4,y=.88+bob;const n=P.now;if(n){const k=Math.sin(Math.min(1,(clock-n.t)/.26)*Math.PI),m=n.m,mx=(a,b)=>a.map((v,i)=>typeof v==='string'?v:lerp(v,b[i],k));
  if(m==='Jab'||m==='Double jab')l=mx(l,['s',.55,.06,-.18]),yaw+=-8*k;else if(m==='Cross')r=mx(r,['s',.56,.05,-.2]),yaw=lerp(yaw,26,k);else if(m==='Hook')l=mx(l,['s',.42,.05,-.02]),yaw=lerp(yaw,22,k);else{r=mx(r,['s',.46,-.26,-.16]);y-=.1*k;lean+=12*k;yaw=lerp(yaw,18,k)}
  if(!n.hit&&clock-n.t>.12){n.hit=1;P.v+=1.5;P.vx=(P.vx||0)+(m==='Hook'?1.1:0)}if(clock-n.t>.3)P.now=null}
 if(!P.now&&P.q.length&&clock>=P.t){P.now={m:P.q.shift(),t:clock};P.t=clock+.36}
 const dt=.016;P.v+=(-P.sway*22-P.v*1.7)*dt;P.sway+=P.v*dt;P.vx=(P.vx||0)+(-(P.sx||0)*22-(P.vx||0)*1.7)*dt;P.sx=(P.sx||0)+P.vx*dt;
 const a=st({x:.3,y,lean,yaw,h:r,hL:l,f:[.05,.12,.18,22,-20],fL:[.52,.09,.12,0,20],ep:[-.3,-1,.3]});return blend(a,a,0)}
function homePose(){const b=Math.sin(clock*1.5)*.006;const w=cheer>0?Math.min(1,cheer):0;const a=st({y:.965+b,lean:0,h:['w',.24,1.02,.36],hL:['w',.2,1.02,-.34],f:[.1,.09,.13,0,12],fL:[-.08,.09,.13,0,14]}),c=st({y:.94+Math.abs(Math.sin(clock*7))*.05*w,h:['d',.12,.52,.16]});return blend(a,c,w)}

/* dog */
function makeDog(){const g=new T.Group(),m=mat('#dcae6b',{roughness:.95}),l=mat('#ecca93',{roughness:.95}),k=mat('#2a211d',{roughness:.4});const e=(r,s,p,mt=m,par=g)=>{const o=mesh(new T.SphereGeometry(r,18,14),mt,par);o.scale.set(...s);o.position.set(...p);return o};
 const b=e(.17,[1.0,1.5,.92],[-.05,.32,0]);b.rotation.z=-.42;e(.15,[1.05,1.15,.95],[.09,.42,0],l);e(.15,[1.15,.85,1.1],[-.15,.15,0]);
 for(const z of[-1,1]){const f=mesh(new T.CapsuleGeometry(.038,.3,4,10),m,g);f.position.set(.14,.18,z*.075);e(.05,[1.4,.65,1],[.17,.03,z*.075],l);e(.1,[1.35,.9,.6],[-.06,.13,z*.13]);e(.05,[1.6,.65,1],[.05,.035,z*.15],l)}
 const h=new T.Group();h.position.set(.12,.64,0);g.add(h);e(.115,[1.05,.95,.95],[0,.02,0],m,h);e(.065,[1.45,.8,.95],[.115,-.02,0],l,h);e(.02,[1,.8,1.2],[.205,.005,0],k,h);const tg=e(.028,[1.5,.35,1],[.16,-.07,0],mat('#e0788a'),h);for(const z of[-1,1]){e(.013,[1,1,1],[.092,.05,z*.045],k,h);const r=e(.055,[.75,1.5,.4],[-.02,-.01,z*.108],mat('#c79450'),h);r.rotation.x=z*.2}
 const n=e(.1,[1,1.4,.95],[.07,.52,0]);n.rotation.z=-.4;const t=new T.Group();t.position.set(-.28,.1,0);g.add(t);const tl=mesh(new T.CapsuleGeometry(.04,.26,4,10),l,t);tl.rotation.z=1.25;tl.position.set(-.13,.05,0);
 const ban=new T.Group();g.add(ban);const bm=mat('#c62f3b');const r=mesh(new T.TorusGeometry(.115,.02,8,22),bm,ban);r.rotation.set(1.35,.45,0);r.position.set(.075,.535,0);const c=mesh(new T.ConeGeometry(.09,.15,3),bm,ban);c.rotation.set(Math.PI,.52,.0);c.scale.z=.3;c.position.set(.2,.44,0);
 return{g,h,t,ban,tg}}

/* bosses: one rock rig, four skins */
const SK=[{c:'#878d90',e:'#ffb340',x:'#5d6467'},{c:'#5f7d4a',e:'#e6ff6a',x:'#3f5a36'},{c:'#b9dbef',e:'#3bd0ff',x:'#83b6d8'},{c:'#4b5277',e:'#ffe45c',x:'#30365a'}];
function chunk(r,sq,m,par,sd){let s=sd;const q=()=>(s=(s*16807)%2147483647)/2147483647;const g=new T.IcosahedronGeometry(r,2),p=g.attributes.position,w={};for(let j=0;j<p.count;j++){const k=[p.getX(j),p.getY(j),p.getZ(j)].map(v=>v.toFixed(2)).join();const f=w[k]??=(.84+q()*.3);p.setXYZ(j,p.getX(j)*f*sq[0],p.getY(j)*f*sq[1],p.getZ(j)*f*sq[2])}g.computeVertexNormals();return mesh(g,m,par)}
function setBoss(skin){if(boss){S.remove(boss.g);boss=null}if(skin==null)return;const s=SK[skin],g=new T.Group(),m=mat(s.c,{flatShading:true,roughness:skin===2?.25:.95}),d=mat(s.x,{flatShading:true}),ey=new T.MeshBasicMaterial({color:s.e});const body=new T.Group();g.add(body);
 chunk(1.5,[1,1.1,1.15],m,body,11).position.y=1.6;chunk(1.25,[.95,.8,1.5],d,body,23).position.y=2.75;const head=new T.Group();head.position.set(.55,3.75,0);body.add(head);chunk(.72,[1,.95,1.05],m,head,37);chunk(.5,[.8,.42,1.35],d,head,41).position.set(.35,.3,0);const jw=chunk(.5,[.9,.4,1.1],d,head,43);jw.position.set(.3,-.42,0);
 const eye=new T.Group();eye.position.set(.68,.05,0);head.add(eye);
 for(const z of[-1,1]){const e=mesh(new T.SphereGeometry(.13,12,10),ey,eye);e.position.set(0,0,z*.27);e.castShadow=false}
 const arms=[-1,1].map(z=>{const a=new T.Group();a.position.set(.1,3.0,z*1.7);body.add(a);chunk(.55,[.9,1.3,.9],m,a,51+z).position.y=-.5;chunk(.62,[1,1.25,1],d,a,61+z).position.set(.35,-1.6,0);chunk(.5,[1.1,.9,1.1],m,a,71+z).position.set(.6,-2.4,0);return a});
 if(skin===1)for(let i=0;i<26;i++){const l=mesh(new T.ConeGeometry(.09,.5,5),mat(i%3?'#79a84e':'#9bc65f'),body);const a=i*2.4,y=2.6+(i%7)*.2;l.position.set(Math.cos(a)*1.1,y,Math.sin(a)*1.6);l.rotation.set(Math.sin(a)*.7,0,-Math.cos(a)*.7)}
 if(skin===2)for(let i=0;i<15;i++){const l=mesh(new T.ConeGeometry(.14,.9+(i%3)*.35,5),mat('#dff3ff',{roughness:.1,emissive:'#6ec7f0',emissiveIntensity:.25}),body);const a=i*2.4;l.position.set(Math.cos(a)*.95-.3,3.1+(i%4)*.18,Math.sin(a)*1.5);l.rotation.set(Math.sin(a)*.6,0,-Math.cos(a)*.6)}
 if(skin===3){for(let i=0;i<14;i++){const c=mesh(new T.IcosahedronGeometry(.55+(i%3)*.18,1),mat('#69719e',{transparent:true,opacity:.9}),body);const a=i/14*6.28;c.position.set(Math.cos(a)*1.3-.9,3.4+Math.sin(i*2)*.5,Math.sin(a)*1.9)}}
 S.add(g);boss={g,body,head,arms,eye,mats:[m,d],off:[0,0],hp:1,hit:0,rise:0,dead:0,skin,az:null}}

function tick(now){raf=on?requestAnimationFrame(tick):0;const dt=Math.min(.05,(now-last)/1000||.016);last=now;step(dt);render()}
function step(dt){clock+=dt;tod+=(todT-tod)*Math.min(1,dt*.8);if(Math.abs(todT-tod)>.002)applyDay();sky.material.uniforms.time.value=clock;if(cheer>0)cheer-=dt*.6;
 mist.forEach((m,i)=>{m.userData.a+=dt*.0016*(1+i%3);m.position.x=Math.cos(m.userData.a)*m.userData.r;m.position.z=Math.sin(m.userData.a)*m.userData.r});
 if(snow.visible){const p=snow.geometry.attributes.position;for(let i=0;i<p.count;i++){let y=p.getY(i)-dt*(.5+i%5*.12);if(y<0)y+=9;p.setY(i,y);p.setX(i,p.getX(i)+Math.sin(clock+i)*dt*.15)}p.needsUpdate=true}
 let po;if(mode==='home'||!cur)po=homePose();else if(cur.walk)po=walkPose(cur);else if(cur.fn==='ropes')po=ropesPose();else if(cur.fn==='bag')po=bagPose();else{const ph=phase?phase():phaseAt(cur,clock%1e4);let a=cur.a,b=cur.b;po=blend(a,b,ph.p*ph.p*(3-2*ph.p));if(cur.alt&&ph.rep%2){for(const k of['h','f','kp','ep']){const q=po[k];po[k]=po[k+'L'];po[k+'L']=q}}}
 setPose(fig,po);rig.scale.z=side<0&&mode!=='home'?-1:1;props.forEach(f=>f(fig.J));fig.glow.emissiveIntensity=.55+Math.sin(clock*4)*.3;
 dog.t.rotation.y=Math.sin(clock*(cheer>0?16:7))*.5;dog.h.rotation.z=Math.sin(clock*.7)*.07;dog.h.rotation.y=Math.sin(clock*.43)*.35;dog.tg.position.y=-.07+Math.sin(clock*8)*.004;dog.g.position.y=cheer>0?Math.abs(Math.sin(clock*9))*.12:0;
 camera(dt);
 if(boss){const b=boss;b.rise=Math.min(1,b.rise+dt*.5);if(b.dead)b.dead+=dt;b.hit=Math.max(0,b.hit-dt*1.6);const a=camAz+Math.PI+.2;if(b.az==null)b.az=a;let da=((a-b.az+Math.PI)%(6.283)+6.283)%6.283-Math.PI;b.az+=da*Math.min(1,dt*2);const r=12.5;b.g.position.set(Math.sin(b.az)*r,-6*(1-b.rise*b.rise*(3-2*b.rise))-1.75-(b.dead?b.dead*b.dead*2.2:0),Math.cos(b.az)*r);b.g.rotation.y=Math.atan2(b.g.position.z,-b.g.position.x);
  // every nine seconds it rears up and slams the ledge
  b.t=(b.t||0)+dt;const at=b.dead?0:b.t%9,up=at>7.4&&at<8.5?Math.sin((at-7.4)/1.1*Math.PI/2):at>=8.5&&at<8.68?1-(at-8.5)/.18:0;if(at>=8.68&&!b.slam){b.slam=1;debris(b,6,-.4);if(!calm)shake=.5}if(at<7)b.slam=0;
  const j=Math.sin(b.hit*26)*b.hit;b.body.rotation.set(j*.1,0,b.hit*.2-up*.12+(b.dead?b.dead*.28:0));b.body.position.x=-b.hit*.9;b.body.position.y=Math.sin(b.t*1.3)*.07;b.head.rotation.y=Math.sin(b.t*.6)*.22+j*.35;b.head.rotation.z=b.hit*.35;b.eye.scale.setScalar(1+b.hit*.9+up*.5);
  b.arms.forEach((m,i)=>{if(b.hp<(i?.3:.62)&&!b.off[i]){b.off[i]=.001;debris(b,9,2)}if(b.off[i]){b.off[i]+=dt;m.position.y=3-b.off[i]*b.off[i]*6;m.rotation.x=b.off[i]*2*(i?1:-1);m.visible=b.off[i]<1.6}else{m.rotation.z=Math.sin(b.t*1.1+i*2)*.14+b.hit*.6+up*2.3}});
  if(b.dead>2.6)setBoss(null)}
 for(let i=bits.length;i--;){const q=bits[i];q.v.y-=9*dt;q.o.position.addScaledVector(q.v,dt);q.o.rotation.x+=dt*6;q.o.rotation.z+=dt*4;q.life-=dt;if(q.life<=0){S.remove(q.o);bits.splice(i,1)}}
 if(shake>0){shake=Math.max(0,shake-dt*1.6);C.position.y+=Math.sin(clock*70)*.035*shake;C.position.x+=Math.cos(clock*61)*.025*shake}}
const bits=[],bitG=new T.IcosahedronGeometry(.16,0),calm=matchMedia('(prefers-reduced-motion: reduce)').matches;let shake=0;
function debris(b,n,h){const m=b.mats[0];for(let i=0;i<n;i++){const o=new T.Mesh(bitG,m);o.scale.setScalar(.5+Math.random()*1.3);o.position.copy(b.g.position).add(V((Math.random()-.5)*1.6,2.4+h*.4+Math.random(),(Math.random()-.5)*2.4));const out=V(-b.g.position.x,0,-b.g.position.z).normalize();S.add(o);bits.push({o,v:out.multiplyScalar(1.4+Math.random()*2.4).add(V((Math.random()-.5)*3,2+Math.random()*3.4,(Math.random()-.5)*3)),life:1.5})}}
let camAz=0,camEl=.2,camD=4,tgt=V(0,.9,0);
function camera(dt,snap){let az,el,d,t,low=false;const asp=C.aspect;if(mode==='home'){az=(-72)*Math.PI/180+drag.x+Math.sin(clock*.12)*.05;el=.13+drag.y;d=asp<1?4.0:3.7;t=V(.3,1.12,.32)}else{az=(cur?.az??30)*Math.PI/180*1+drag.x;el=.16+drag.y;low=cur?.a&&Math.max(cur.a.y,cur.b.y)<.62;const tall=cur&&(cur.props||[]).some(p=>['frame','bar','bag','latmachine'].includes(p[0]));d=low?3.1:tall?4.9:3.75;if(/^push/.test(cur?.id))d+=.55;d*=cl(1.25/asp,1,1.45);t=V(cur?.id==='pushup'||cur?.id==='pushtest'?-.2:cur?.id==='pushfeet'?-.3:cur?.fn==='bag'?.55:cur?.id==='ropes'?.5:cur?.id==='hamcurl'?.1:cur?.id==='bodysaw'?-.25:0,low?.42:tall?1.32:.98,0)}
 if(boss&&mode!=='home'&&!boss.dead){const k=cur?.a?.lean>60||cur?.b?.lean>80?.12:.5;d*=1.16;t.y+=low?.55:.34;t.x-=Math.cos(camAz)*k;t.z+=Math.sin(camAz)*k}
 const k=snap?1:1-Math.pow(.002,dt);camAz+=(((az-camAz+Math.PI)%6.2832+6.2832)%6.2832-Math.PI)*k;camEl=lerp(camEl,cl(el,.02,1.2),k);camD=lerp(camD,d,k);tgt.lerp(t,k);C.position.set(tgt.x+Math.sin(camAz)*Math.cos(camEl)*camD,Math.max(.25,tgt.y+Math.sin(camEl)*camD),tgt.z+Math.cos(camAz)*Math.cos(camEl)*camD);C.lookAt(tgt)}
function render(){R.render(S,C)}
function resize(){if(!box)return;const w=box.clientWidth,h=box.clientHeight;if(!w||!h)return;R.setSize(w,h,false);C.aspect=w/h;C.fov=mode==='home'?46:38;C.updateProjectionMatrix();if(!on)render()}
/* rep timing shared by the demo and the live set */
function phaseAt(ex,s,tempo){const[e,h,c,t]=tempo||ex.t,tot=e+h+c+t,rep=Math.floor(s/tot);let x=s-rep*tot;const E={d:e,l:ex.first==='e'?'Lower':'Return'},CN={d:c,l:ex.fast?'Drive':'Lift'};const o=ex.first==='e'?[[e,0,1,'Lower'],[h,1,1,'Hold'],[c,1,0,ex.fast?'Drive':'Lift'],[t,0,0,'Ready']]:[[c,0,1,ex.fast?'Drive':'Pull'],[t,1,1,'Hold'],[e,1,0,'Slow'],[h,0,0,'Ready']];
 for(const[d,a,b,l]of o){if(x<d)return{p:lerp(a,b,x/d),l,left:d-x,rep,tot,d};x-=d}return{p:o[3][2],l:'Ready',left:0,rep,tot,d:0}}
return{
 init(el){box=el;const cv=el.querySelector('canvas');R=new T.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance',preserveDrawingBuffer:!!window.TEST});R.setPixelRatio(Math.min(window.TEST?1:2,devicePixelRatio||1));R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=.86;
  S=new T.Scene();S.fog=new T.Fog('#fff',30,400);C=new T.PerspectiveCamera(42,1,.05,1500);hemi=new T.HemisphereLight('#fff','#6d7a4e',.9);sun=new T.DirectionalLight('#fff',2.5);sun.castShadow=true;sun.shadow.mapSize.set(1536,1536);const c=sun.shadow.camera;c.left=c.bottom=-6;c.right=c.top=6;c.near=1;c.far=40;sun.shadow.bias=-.0006;sun.shadow.normalBias=.02;S.add(hemi,sun);const fill=new T.DirectionalLight('#dfe9ff',.55);fill.position.set(4,3,9);S.add(fill);
  buildLand();rig=new T.Group();S.add(rig);fig=makeFig();rig.add(fig.g);holder=new T.Group();rig.add(holder);dog=makeDog();dog.g.position.set(.25,0,1.02);S.add(dog.g);
  const poles=new T.Group();rig.add(poles);this.poles=poles;for(const z of[.36,-.34]){const p=cy(.009,1.08,metal(),poles,z>0?.26:.22,.54,z);cy(.018,.13,blk(),poles,z>0?.26:.22,1.03,z)}
  dress({shirt:'spruce',hat:'nohat',pack:'packgreen',hands:'barehand',dog:'nobandana',season:'summer'});this.home(true);
  let pd=null;el.addEventListener('pointerdown',e=>{if(e.target!==cv)return;pd=[e.clientX,e.clientY,drag.x,drag.y];cv.setPointerCapture(e.pointerId)});el.addEventListener('pointermove',e=>{if(!pd)return;drag.x=pd[2]-(e.clientX-pd[0])*.008;drag.y=cl(pd[3]+(e.clientY-pd[1])*.005,-.12,.9)});for(const n of['pointerup','pointercancel'])el.addEventListener(n,()=>pd=null);
  const roz=new ResizeObserver(resize);roz.observe(el);resize();document.addEventListener('visibilitychange',()=>{const v=!document.hidden;if(v&&on&&!raf){last=performance.now();raf=requestAnimationFrame(tick)}else if(!v){cancelAnimationFrame(raf);raf=0}});if(window.TEST)on=false;else raf=requestAnimationFrame(tick)},
 home(snap){mode='home';cur=null;side=1;phase=null;drag={x:0,y:0};this.poles.visible=true;dog.g.visible=true;dog.g.position.set(.25,0,1.02);dog.g.rotation.y=0;buildProps(null);resize();if(snap)camera(1,true)},
 demo(ex,s=1,ph=null,snap){const same=cur===ex;mode='demo';cur=ex;side=s;phase=ph;if(!same){drag={x:0,y:0};clock=Math.floor(clock)+1;punch=null}this.poles.visible=false;dog.g.visible=true;const a=(ex.az||30)*Math.PI/180;const far=(ex.props||[]).some(p=>['frame','bag','ropes','bar','tower','latmachine','legmachine'].includes(p[0]))?2.5:2.05;dog.g.position.set(Math.sin(a+2.45)*far,0,Math.cos(a+2.45)*far);dog.g.rotation.y=Math.atan2(-Math.cos(a),Math.sin(a))+.5;if(!same)buildProps(ex);resize();if(snap)camera(1,true)},
 turn(x){drag.x=x},setPhase(p){phase=p},setSide(s){side=s},hit(q){if(!punch)punch={q:[],t:0,sway:0,sx:0,v:0};punch.q=q.flatMap(m=>m==='Double jab'?['Jab','Jab']:[m]);punch.t=clock},
 time(x,snap){todT=x;if(snap){tod=x;applyDay()}},dress,cheer(){cheer=2},setBoss,bossHit(){if(boss&&!boss.dead){boss.hit=1;debris(boss,8,1)}},bossHp(f,quiet){if(!boss)return;boss.hp=f;if(quiet){boss.off=[f<.62?9:0,f<.3?9:0]}},bossDie(){if(boss)boss.dead=.01},bossUp(){return!!boss},phaseAt,
 pause(v){on=!v;if(v){cancelAnimationFrame(raf);raf=0}else if(!raf&&!window.TEST){last=performance.now();raf=requestAnimationFrame(tick)}},
 _t:{step,render,camera:()=>camera(1,true),fig:()=>fig,set clock(v){clock=v},setPh(p){phase=()=>({p,rep:0,l:''})},boss:()=>boss}}
})();

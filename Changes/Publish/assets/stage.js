(()=>{
const T=THREE,host=document.querySelector('#scene'),A=true,renderer=new T.WebGLRenderer({alpha:true,antialias:true}),scene=new T.Scene(),cam=new T.OrthographicCamera(-5,5,5,-5,.1,100),root=new T.Group()
host.append(renderer.domElement);cam.position.z=22;scene.add(root)
const tau=Math.PI*2,clamp=x=>Math.max(0,Math.min(1,x)),smooth=x=>clamp(x)**2*(3-2*clamp(x))
function shape(points,r){
 const s=new T.Shape()
 points.forEach(([x,y],i)=>{const to=j=>{let [u,v]=points[(i+j+points.length)%points.length],k=r/Math.hypot(u-x,v-y);return [x+k*(u-x),y+k*(v-y)]}
 s[i?'lineTo':'moveTo'](...to(-1));s.quadraticCurveTo(x,y,...to(1))})
 s.closePath();return s
}
const extrude=(s,d,b)=>new T.ExtrudeGeometry(s,{depth:d,bevelThickness:b,bevelSize:b,bevelSegments:6,curveSegments:8})
const mat=(c,m=.42,r=.29)=>new T.MeshStandardMaterial({color:c,metalness:m,roughness:r})
function mesh(g,m,parent=root,x=0,y=0,z=0){const o=new T.Mesh(g,m);parent.add(o);o.position.set(x,y,z);return o}
function light(c,p,x,y,z){let l=new T.DirectionalLight(c,p);scene.add(l);l.position.set(x,y,z);return l}
light(0xdcedff,2.15,-4,6,6);light(0x629fff,1.7,4,-4,1);light(0xffd8bf,.8,-2,1,4);scene.add(new T.HemisphereLight(0xeaf4ff,0x778bbb,.7))
const lamp=new T.PointLight(0xc0e9ff,22,8);scene.add(lamp)
function tex(n,fn){let c=document.createElement('canvas');c.width=c.height=n;fn(c.getContext('2d'),n);let t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t}
const env=tex(512,c=>{c.fillStyle='#212a40';c.fillRect(0,0,512,512);for(let [x,y,w,h,col] of [[0,20,512,90,'#637696'],[0,116,512,20,'white'],[20,155,115,122,'#c1d9ff'],[195,100,23,320,'white'],[340,128,124,70,'#fff'],[0,310,512,30,'#336ec9']]){c.fillStyle=col;c.fillRect(x,y,w,h)}})
env.mapping=T.EquirectangularReflectionMapping;scene.environment=env
const glow=tex(128,c=>{let g=c.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'white');g.addColorStop(.28,'#ffffff60');g.addColorStop(1,'#ffffff00');c.fillStyle=g;c.fillRect(0,0,128,128)})
function halo(color,size,parent){let s=new T.Sprite(new T.SpriteMaterial({map:glow,color,transparent:true,blending:T.AdditiveBlending,depthWrite:false}));s.scale.setScalar(size);parent.add(s);return s}
const parts=[],paths=['M-19 17V-7L0 -18 19 -7V17H-19 M-11 17V-3H11V17 M-10 4H10M-10 11H10','M0 -21 21 -10 0 1 -21 -10Z M-21 0 0 11 21 0 M-21 10 0 21 21 10','M-17 17V3H-11V17Z M-3 17V-6H3V17Z M11 17V-17H17V17Z','M-8 -21H8Q12 -21 12 -17V17Q12 21 8 21H-8Q-12 21 -12 17V-17Q-12 -21 -8 -21 M-2 14H2','M-12 -14H12Q19 -14 19 -7V5Q19 12 12 12H-3L-13 19V12Q-19 12 -19 5V-7Q-19 -14 -12 -14Z M-8 -1h.2M0 -1h.2M8 -1h.2','M-17 5V0A17 17 0 0 1 17 0V9Q17 18 5 18H1M-17 0H-10V11H-17ZM17 0H10V11H17Z']
function icon(i,p,z,size=.87){
 const t=tex(256,c=>{c.translate(128,128);c.scale(4.5,-4.5);c.scale(1,-1);c.lineJoin=c.lineCap='round';c.lineWidth=3.6;c.strokeStyle=i===1?'#101c30':'#f4fbff';c.shadowColor='#011435';c.shadowOffsetY=6;c.shadowBlur=6;c.stroke(new Path2D(paths[i]))})
 mesh(new T.PlaneGeometry(size,size),new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false}),p,0,0,z)
}
paths[1]='M-19 -17H-13L-6 9H13L19 -9H-10 M-5 16h1 M11 16h1'
paths[3]='M-18 -12H5V11H-18Z M5 -6H13L20 3V11H5 M-8 14a4 4 0 1 0 0 .1 M12 14a4 4 0 1 0 0 .1'
const square=(r)=>shape([[-r,-r],[r,-r],[r,r],[-r,r]],.26)
if(A){
 const geom=extrude(shape([[1.32,0],[-.66,1.143],[-.66,-1.143]],.19),.32,.069)
 const materials=[mat(0x253755),mat(0x314565),mat(0x192b48),mat(0xff690e,.14,.23),mat(0x087def,.23,.24)]
 for(let j=-6;j<=6;j++)for(let i=-3;i<=3;i++){
 const flip=(i+j)%2!==0,x=i*2.25+(flip?.75:0),y=j*1.299
 const id={'0,0':1,'0,-2':4,'-1,0':0,'1,-1':2,'1,1':3,'0,2':5}[[i,j]]
 const group=new T.Group();root.add(group);group.position.set(x,y,0)
 const tile=mesh(geom,materials[id===1?3:id===4?4:Math.abs(i*3+j+2)%3],group)
 if(flip)tile.rotation.z=Math.PI
 if(id!=null)icon(id,group,.4)
 parts.push({group,x,y,id})
 }
}
let sx=0,sy=0,width,height,px=0,py=0,hover=false,small=false,time=0,prev=0,paused=matchMedia('(prefers-reduced-motion:reduce)').matches,scroll=0
function resize(){
 width=host.clientWidth;height=host.clientHeight;small=innerWidth<=800
 const h=small?Math.max(height<751?17:14,7.5*height/width):Math.max(8.1,12*height/width)
 cam.top=h/2;cam.bottom=-h/2;cam.right=h*width/height/2;cam.left=-cam.right;cam.updateProjectionMatrix()
 renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));renderer.setSize(width,height,false)
}
const pointer=new T.Vector2(),ray=new T.Raycaster(),plane=new T.Plane(),hit=new T.Vector3(),normal=new T.Vector3()
const q=s=>document.querySelector(s),film=q('.film'),screen=q('.screen'),open=q('.opening'),end=q('.explain'),watch=q('#watch')
const mix=(a,b,f)=>a+(b-a)*f
const articles=[...end.querySelectorAll('article')],buttons=[...end.querySelectorAll('button')]
let pos=0,run=0,distance=0,active=true,over=false,current=-1
const world=new T.Scene()
world.add(new T.HemisphereLight(0xeaf4ff,0x587297,1.35))
for(const [color,power,x,y,z] of [[0xffffff,2.5,-5,7,6],[0x65bfff,3,5,4,-4],[0xffaa76,1.2,4,-2,3]]){
 const light=new T.DirectionalLight(color,power);light.position.set(x,y,z);world.add(light)
}
function industry(scene,i){
 const camera=new T.OrthographicCamera(-5,5,3.4,-3.4,.01,90)
camera.position.z=22
const root=new T.Group();scene.add(root)
const PI=Math.PI,TAU=2*PI,clamp=x=>Math.min(1,Math.max(0,x)),ease=x=>clamp(x)**2*(3-2*clamp(x)),loops=[]
let tilt=.24,yaw=-.36,zoom=1,phase=0,stage=0,description=''
function add(g,parent,x=0,y=0,z=0){parent.add(g);g.position.set(x,y,z);return g}
const group=(p=root,...v)=>add(new T.Group(),p,...v),material=(c,m=.36,r=.28)=>new T.MeshStandardMaterial({color:c,roughness:r,metalness:m})
const ink=material(0x122744),steel=material(0x49749f,.68),white=material(0xd4e9ff),azure=material(0x1976dd),orange=material(0xff7121,.14),aqua=material(0x4ed4ff,.17),dark=material(0x071528),ice=new T.MeshBasicMaterial({color:0x9beaff}),hot=new T.MeshBasicMaterial({color:0xffae5b})
const mesh=(p,geo,m,...v)=>add(new T.Mesh(geo,m),p,...v)
const geos=new Map()
function slab(p,x,y,z,w,h,d,m,r=.055){
 r=Math.min(r,w*.21,h*.21,d*.38)
 const key=[w,h,d,r].join()
 if(!geos.has(key)){
 const a=w/2-r,b=h/2-r,k=r*.85,s=new T.Shape()
 s.moveTo(-a+k,-b);s.lineTo(a-k,-b);s.quadraticCurveTo(a,-b,a,-b+k);s.lineTo(a,b-k);s.quadraticCurveTo(a,b,a-k,b);s.lineTo(-a+k,b);s.quadraticCurveTo(-a,b,-a,b-k);s.lineTo(-a,-b+k);s.quadraticCurveTo(-a,-b,-a+k,-b)
 geos.set(key,new T.ExtrudeGeometry(s,{depth:d-2*r,bevelThickness:r,bevelSize:r,bevelSegments:3,curveSegments:4}).center())
 }
 return mesh(p,geos.get(key),m,x,y,z)
}
function tube(p,points,m,r=.025){
 const curve=new T.CatmullRomCurve3(points.map(a=>new T.Vector3(...a)),false,'catmullrom',.08)
 return mesh(p,new T.TubeGeometry(curve,Math.max(points.length*4,20),r,8,false),m)
}
const rod=(p,x,y,z,r,h,m)=>mesh(p,new T.CylinderGeometry(r,r,h,36),m,x,y,z)
const dot=(p,x,y,z,r,m)=>mesh(p,new T.SphereGeometry(r,20,14),m,x,y,z)
const ring=(p,x,y,z,r,m,w=.035)=>mesh(p,new T.TorusGeometry(r,w,10,64),m,x,y,z)
function print(p,str,x,y,z,w,color='#d9f4ff',bg=''){
 const c=document.createElement('canvas');c.width=768;c.height=128
 const ctx=c.getContext('2d');if(bg){ctx.fillStyle=bg;ctx.fillRect(0,0,768,128)}
 ctx.fillStyle=color;ctx.font='600 85px Arial';ctx.textAlign='center';ctx.textBaseline='middle'
 const width=Math.max(ctx.measureText(str).width,100);ctx.fillText(str,384,66,746)
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4
 const ratio=Math.min(width,746)/768
 return mesh(p,new T.PlaneGeometry(w/ratio,w/(ratio*6)),new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false}),x,y,z)
}
function ground(w=6.5,d=3.2){
 slab(root,0,-1.69,0,w,.38,d,ink,.15)
 slab(root,0,-1.5,0,w-.13,.038,d-.13,steel)
 slab(root,0,-1.64,d/2,w*.74,.024,.018,ice)
}
function parcel(p,x,y,z,s=1,m=orange){
 const g=group(p,x,y,z);g.scale.setScalar(s)
 slab(g,0,0,0,1,.88,.97,m);slab(g,0,.443,0,.19,.013,.95,white)
 slab(g,0,.27,.49,.19,.32,.01,white);slab(g,-.24,-.14,.49,.32,.19,.014,white)
 for(let j=0;j<6;j++)slab(g,-.36+j*.046,-.14,.504,j%2?.014:.024,.13,.012,ink)
 return g
}
function scan(p,x,y,z,w,range){
 const g=slab(p,x,y,z,w,.035,.03,hot)
 loops.push(t=>g.position.y=y+range*Math.sin(1.8*t));return g
}
function check(p,x,y,z,s=1){
 const g=group(p,x,y,z);g.scale.setScalar(s)
 rod(g,0,0,0,.39,.1,azure).rotation.x=PI/2
 tube(g,[[-.19,0,.08],[-.05,-.13,.08],[.2,.14,.08]],ice,.043)
 return g
}
function till(p,x,y,z,txt='₹ 1,200'){
 const g=group(p,x,y,z)
 slab(g,0,.11,0,2,.22,1.17,ink)
 slab(g,0,.7,0,.36,1.2,.3,steel)
 const f=group(g,0,1.72,0);f.rotation.x=-.14
 slab(f,0,0,0,2.72,1.94,.25,steel,.12);slab(f,0,0,.13,2.55,1.78,.04,dark)
 print(f,txt,0,.21,.17,1.78)
 for(let j=0;j<3;j++)slab(f,j*.73-.73,-.45,.17,.58,.22,.06,j===2?orange:azure)
 return g
}
function slip(p,x,y,z,title='INVOICE'){
 const g=group(p,x,y,z)
 slab(g,0,0,0,1.66,2.52,.075,white)
 print(g,title,0,.9,.05,1.16,'#15314e')
 for(let j=0;j<5;j++)slab(g,j%2?-.15:0,.52-j*.19,.05,j%2?.97:1.27,.052,.025,steel)
 for(let j=0;j<23;j++)slab(g,-.54+j*.048,-.87,.05,.012+(j%3)*.011,.29,.02,dark)
 return g
}
// Local coordinates share the same floor, y = -1.48, in all four studios.
const alloy=material(0x9bb7d9,.51,.27),rubber=material(0x07132a,.13,.56)
const jade=new T.MeshBasicMaterial({color:0x69ffce})
function deck(){
 ground(6.65,3.45)
 for(const x of [-3,3]){
  slab(root,x,-1.62,1.735,.34,.07,.03,hot)
  for(let j=0;j<4;j++)slab(root,x*.88+j*.12-.18,-1.46,1.4,.05,.02,.28,orange).rotation.y=.38
 }
 slab(root,0,-1.92,0,5.96,.12,3.08,dark)
 slab(root,0,-1.845,0,6.12,.05,3.11,azure)
}
function factory(){
 deck()
 const rollers=group(root,0,-.76,.65)
 for(const z of [-.74,.74]){
  slab(rollers,0,-.23,z,6.26,.47,.14,steel)
  slab(rollers,0,-.16,z+.08,6.16,.055,.025,ice)
  for(const x of [-2.61,2.61])slab(rollers,x,-.52,z,.3,.47,.18,ink)
 }
 for(let j=-9;j<=9;j++)rod(rollers,j*.33,0,0,.143,1.44,alloy).rotation.x=PI/2
 // The shoulder and elbow solve for the torch tip on the workpiece.
 const arm=group(root,-2.22,0,.65)
 rod(arm,0,-.54,-1.46,.48,1.89,ink)
 slab(arm,0,.45,-.72,.56,.35,1.54,steel)
 rod(arm,0,.33,-1.46,.51,.13,orange)
 rod(arm,0,-1.31,-1.46,.63,.28,steel)
 const upper=group(arm,0,.55,0),fore=group(upper,1.89,0,0),tool=group(fore,1.74,0,0)
 for(const [link,length] of [[upper,1.89],[fore,1.74]]){
  slab(link,length/2,0,0,length,.46,.46,orange,.1)
  slab(link,length/2,0,.24,length*.62,.14,.04,ink)
  rod(link,0,0,0,.35,.62,ink).rotation.x=PI/2
  rod(link,0,0,.32,.24,.09,alloy).rotation.x=PI/2
  rod(link,0,0,.37,.11,.04,azure).rotation.x=PI/2
  tube(link,[[0,.3,0],[.35,.44,0],[length-.36,.4,0],[length,.19,0]],rubber,.055)
 }
 rod(tool,0,0,0,.26,.56,steel).rotation.x=PI/2
 rod(tool,0,-.25,0,.16,.56,ink)
 rod(tool,0,-.59,0,.084,.25,hot)
 const weld=add(new T.PointLight(0x74eaff,2,2),tool,0,-.69,.15)
 const sparks=Array.from({length:16},(_,j)=>slab(tool,0,0,0,.026,.13,.025,j%3?hot:ice))
 const pieces=[-1,0,1,2].map(()=>{
  const g=group(root)
  rod(g,0,0,0,.56,.22,steel)
  rod(g,0,.21,0,.39,.21,alloy)
  rod(g,0,.32,0,.21,.025,dark)
  for(let j=0;j<8;j++)rod(g,.46*Math.sin(j*PI/4),.114,.46*Math.cos(j*PI/4),.049,.046,ink)
  return g
 })
 for(const x of [1.9,2.36])slab(root,x,-.06,-.46,.09,2.6,.18,steel)
 slab(root,2.12,1.35,-.4,1.42,.94,.2,ink)
 const lights=Array.from({length:5},(_,j)=>slab(root,1.68+j*.22,1.35,-.28,.135,.43,.04,j===4?jade:azure))
 loops.push(t=>{
  const q=(t*.31)%1,advance=ease(q/.35)
  pieces.forEach((g,j)=>{
   const x=(j-2+advance)*1.98
   g.position.set(x,-.49,.65)
   g.scale.setScalar(.001+ease((3.11-Math.abs(x))/.91))
  })
  const work=ease((q-.28)/.14)-ease((q-.79)/.17)
  const dx=1.94+.51*work+.15*Math.sin(q*12)*work,dy=1.14-1.13*work
  const b=-Math.acos((dx*dx+dy*dy-1.89**2-1.74**2)/(2*1.89*1.74))
  const a=Math.atan2(dy,dx)-Math.atan2(1.74*Math.sin(b),1.89+1.74*Math.cos(b))
  upper.rotation.z=a;fore.rotation.z=b;tool.rotation.z=-a-b
  weld.intensity=work>.98?1.8+.8*Math.sin(t*35):0
  sparks.forEach((s,j)=>{
   const r=(t*2.7+j*.39)%1,theta=j*2.4
   s.visible=work>.98
   s.position.set(Math.cos(theta)*r*.76,-.7+.75*r-1.1*r*r,Math.sin(theta)*r*.6)
   s.rotation.z=-Math.cos(theta);s.scale.y=1-r
  })
  lights.forEach((l,j)=>l.scale.y=.28+.19*j+.13*Math.sin(t*3+j))
 })
}
function studio(){
 yaw=-.18;tilt=.1
 // Size variants swing out from a shared garment rail.
 rod(root,0,2.16,-.48,.065,6.02,alloy).rotation.z=PI/2
 for(const x of [-3,3])dot(root,x,2.16,-.48,.12,orange)
 const tops=[white,orange,azure].map((fabric,j)=>{
  const g=group(root)
  tube(g,[[0,1.57,0],[0,1.93,0],[.15,2.14,0],[0,2.31,0],[-.15,2.16,0]],alloy,.038)
  tube(g,[[-1.36,1.05,0],[0,1.66,0],[1.36,1.05,0]],alloy,.073)
  const shape=new T.Shape()
  shape.moveTo(-.5,1.47);shape.bezierCurveTo(-.4,.88,.4,.88,.5,1.47)
  for(const [x,y] of [[1.25,1.21],[2.02,.24],[1.35,-.19],[1.04,.23],[1.12,-1.87],[-1.12,-1.87],[-1.04,.23],[-1.35,-.19],[-2.02,.24],[-1.25,1.21]])shape.lineTo(x,y)
  shape.closePath()
  mesh(g,new T.ExtrudeGeometry(shape,{depth:.16,bevelSize:.07,bevelThickness:.07,bevelSegments:4}),fabric)
  tube(g,[[-.54,1.5,.25],[-.38,1.13,.25],[0,.99,.25],[.38,1.13,.25],[.54,1.5,.25]],j===0?azure:white,.065)
  for(const sign of [-1,1])tube(g,[[1.34*sign,-.09,.25],[1.94*sign,.29,.25]],alloy,.025)
  slab(g,.54,.32,.25,.64,.66,.04,j===2?ink:steel)
  slab(g,.54,.55,.28,.61,.045,.02,white)
  return g
 })
 const front=tops[2]
 const hem=Array.from({length:18},(_,j)=>slab(front,j*.117-1,-1.72,.25,.074,.022,.02,white))
 const needle=group(front)
 rod(needle,0,.43,0,.021,.86,white)
 slab(needle,0,.9,0,.13,.32,.12,orange)
 const tag=group(front,-.55,1.51,.33)
 tube(tag,[[0,0,0],[0,-.65,.07]],white,.018)
 slab(tag,0,-1.05,.08,.64,.92,.06,white)
 print(tag,'M',0,-.92,.12,.24,'#163662')
 for(let j=-5;j<=5;j++)slab(tag,j*.043,-1.28,.12,j%2?.016:.031,.14,.012,rubber)
 loops.push(t=>{
  const fan=.33+.67*ease(phase*.94)
  tops.forEach((g,j)=>{
   const dir=[-1,1,0][j]
   g.position.set(dir*1.16*fan,-.06,-.88+.52*j)
   g.rotation.set(.02*Math.cos(t+j),-dir*.38*fan+.055*Math.sin(t+j),.045*Math.sin(t*1.35+j))
  })
  tag.rotation.z=-.26+.15*Math.cos(2*t)
  const q=t*.23%1
  needle.position.set(-1+2*clamp(q*1.4),-1.72+.07*Math.cos(t*32),.32)
  needle.visible=q<.73
  hem.forEach((s,j)=>s.visible=j<q*25)
 })
}
function freight(){
 deck();yaw=-.44;tilt=.27
 const truck=group(root,0,0,.45)
 slab(truck,0,-.82,0,5.87,.29,1.52,ink)
 slab(truck,-.72,-.63,0,4.44,.13,1.65,alloy)
 for(const side of [-1,1]){
  for(const x of [-2.32,-1.34,2.15]){
   rod(truck,x,-1.09,.73*side,.39,.26,rubber).rotation.x=PI/2
   rod(truck,x,-1.09,.88*side,.21,.065,alloy).rotation.x=PI/2
   rod(truck,x,-1.09,.92*side,.085,.02,ink).rotation.x=PI/2
  }
  for(let k=0;k<7;k++)slab(truck,k*.6-2.6,-.77,.78*side,.32,.07,.02,k%2?hot:white)
 }
 slab(truck,2.2,.17,0,1.38,1.68,1.52,azure,.16)
 slab(truck,2.2,.43,0,1.43,.73,1.55,dark,.13)
 slab(truck,2.2,.93,0,1.5,.19,1.64,white)
 slab(truck,2.92,-.43,0,.08,.46,1.36,ink)
 for(const z of [-.58,.58])slab(truck,2.99,-.51,z,.055,.16,.24,ice)
 for(const x of [-2.77,1.04])slab(root,x,.17,-1.37,.18,3.32,.25,steel)
 slab(root,-.86,1.91,-1.37,4.21,.26,.28,orange)
 function coil(x){
  const g=group(truck,x,.064,0)
  const ringShape=new T.Shape()
  ringShape.absarc(0,0,.62,0,TAU,false)
  const hole=new T.Path();hole.absarc(0,0,.29,0,TAU,true);ringShape.holes.push(hole)
  mesh(g,new T.ExtrudeGeometry(ringShape,{depth:1.14,bevelEnabled:false,curveSegments:28}),alloy,0,0,-.57)
  for(let j=0;j<6;j++)ring(g,0,0,.575,.31+j*.055,steel,.014)
  for(const z of [-.33,.33])ring(g,0,0,z,.62,azure,.042)
  return g
 }
 coil(-2.18);coil(-.85)
 const load=coil(.48),hoist=group(root,.48,1.89,0)
 slab(hoist,0,0,-.54,.36,.31,1.9,ink)
 const cable=rod(hoist,0,0,.39,.033,1,alloy)
 const magnet=slab(hoist,0,0,.39,.69,.16,.59,orange)
 loops.push(t=>{
  const q=t*.16%1,f=ease(q*2.5)-ease((q-.85)/.15)
  const drive=ease((q-.61)/.14)-ease((q-.75)/.13)
  load.position.y=.064+.98*(1-f)
  magnet.position.y=-.15-(1.89-load.position.y-.85)*(1-ease((q-.45)/.14)+ease((q-.88)/.1))
  cable.position.y=magnet.position.y/2;cable.scale.y=-magnet.position.y
  truck.position.x=.69*drive
 })
}
function storeFront(){
 ground(6.6,3.5)
 slab(root,0,.26,-1.49,5.88,3.56,.18,ink)
 for(let j=-5;j<=5;j++){
  const x=j*.55,m=j%2?azure:white
  slab(root,x,1.91,-.94,.55,.15,1.46,m).rotation.x=.23
  rod(root,x,1.72,-.24,.273,.15,m).rotation.x=PI/2
 }
 for(let j=0;j<3;j++){
  slab(root,0,j*.73-.58,-1.12,5.64,.07,.51,steel)
  for(let k=-5;k<=5;k++)slab(root,k*.48,j*.73-.29,-1.12,.34,.48,.32,[azure,alloy,orange,white][(j+k+8)%4])
 }
 slab(root,0,-.98,.58,6,1.01,1.81,steel)
 slab(root,0,-.46,.58,6.18,.14,1.95,ink)
 slab(root,0,-.78,1.49,5.8,.049,.019,ice)
 const pos=till(root,-1.48,-.4,.25,'₹ 1,200');pos.scale.setScalar(.66)
 const printer=group(root,1.94,-.16,.63)
 slab(printer,0,0,0,1.28,.51,.88,ink)
 slab(printer,0,.263,0,1.07,.02,.12,steel)
 const bill=slip(printer,0,.3,0,'PAID')
 const item=parcel(root,0,-.024,1.1,.78)
 const laser=slab(root,0,0,1.51,.88,.019,.02,hot)
 const done=check(pos,1.17,2.47,.4)
 loops.push(t=>{
  const q=t*.23%1
  item.position.x=-2.1+2.1*ease(q*4)+.94*ease((q-.55)*4)
  item.scale.setScalar(.001+.77*ease(q*10)*(1-ease((q-.86)*8)))
  laser.visible=q>.2&&q<.57;laser.position.y=.28-.58*clamp((q-.2)*2.8)
  const f=ease((q-.5)*4)*(1-ease((q-.89)*10))
  bill.scale.set(.55,.001+.56*f,.55);bill.position.y=.27+.64*f
  done.scale.setScalar(.01+.89*f)
 })
}
;[factory,studio,freight,storeFront][i]()

 let clock=0,previous=0
 return (u,t,w,h,show,offset)=>{
 root.visible=show>0
 if(!root.visible)return
 phase=u*3;stage=Math.round(phase)
 const size=Math.min(small?w*.11:span*.066,h*(small?.045:.094))
 root.position.set((small?0:span*.249)+offset*size*4.1,small?-h*.088:h*.025,0)
 root.rotation.set(tilt+.06*Math.cos(u*3)+sy*.07,yaw-.16+.42*u+sx*.16+(1-show)*.8,0)
 root.scale.setScalar(size*show)
 clock+=Math.min(.06,t-previous);previous=t
 loops.forEach(fn=>fn(clock+u*2.28,stage))
 }
}
const camera2=new T.OrthographicCamera(-1,1,1,-1,1,6000)
camera2.position.z=3000
let span
const models=articles.map(()=>null)
function layout(){
 resize()
 span=q('.cin-wrap').clientWidth
 Object.assign(camera2,{left:-width/2,right:width/2,top:height/2,bottom:-height/2})
 camera2.updateProjectionMatrix()
 distance=film.offsetHeight-screen.offsetHeight
 q('#guide').style.top=(distance*.325+76)+'px'
}
buttons.forEach((b,i)=>b.onclick=()=>{
 run=0
 scrollTo({top:film.getBoundingClientRect().top+scrollY+distance*(.325+i*.195),behavior:'smooth'})
})
function draw(t,p,dt){
 const phase=(a,b)=>smooth((p-a)/(b-a)),fly=phase(.025,.225),first=1-phase(.095,.178)
 open.style.clipPath='inset(-50px -60px '+(100*(1-first))+'% -60px)';open.style.opacity=Math.sqrt(first);open.style.translate='0 '+(-44*(1-first))+'px';open.inert=first<.5
 end.style.opacity=Math.sqrt(phase(.17,.215));end.inert=p<.194
 q('.cin-bar i').style.transform='scaleX('+p+')'
 screen.style.setProperty('--veil',first)
 sx=mix(sx,hover?px:.35*Math.sin(t*.6),Math.min(1,dt*4))
 sy=mix(sy,hover?py:.4*Math.cos(t*.75),Math.min(1,dt*4))
 if(p<.25){
 const x=small?0:cam.right*.465,y=small?-cam.top*((height<751?.56:.46)-.28*fly):0
 lamp.position.set(x+sx*3.8,y+sy*3,3.6)
 root.position.set(x,y,0)
 root.rotation.set((-.43+sy*.08)*(1-fly),(.21+sx*.11)*(1-fly),-.15+.6*fly)
 root.updateMatrixWorld()
 normal.set(0,0,1).applyQuaternion(root.quaternion);plane.setFromNormalAndCoplanarPoint(normal,root.position)
 pointer.set(sx,sy);ray.setFromCamera(pointer,cam);ray.ray.intersectPlane(plane,hit);root.worldToLocal(hit)
 for(const {group:g,x:a,y:b,id} of parts){
 const d=Math.hypot(a-hit.x,b-hit.y)
 const k=phase(.025,.249-.011*Math.min(8,Math.hypot(a,b)))
 g.position.set(a*(1-k),b*(1-k),(id===1?.23:.03)+.08*Math.cos(1.7*t-a-b)+(hover?.8:.32)*Math.exp(-.62*d*d))
 g.rotation.y=k*1.45;g.scale.setScalar(Math.max(.001,1-k))
 }
 renderer.render(scene,cam)
 }
 if(p>.145){
 const f=(p-.23)/.195,i=Math.max(0,Math.min(3,Math.floor(f))),u=clamp(f-i)
 if(current!==i){
 current=i
 articles.forEach((a,j)=>{a.inert=i!==j;buttons[j].setAttribute('aria-pressed',i===j)})
 }
 buttons[i].style.setProperty('--amount',u)
 models.forEach((render,j)=>{
 const local=f-j
 const enter=j?smooth((local+.16)/.32):phase(.126,.246)
 const exit=j===3?0:smooth((local-.84)/.32)
 if(!render&&enter>exit)render=models[j]=industry(world,j)
 if(render)render(clamp(local),t,width,height,enter-exit,j===0?-exit:1-enter-exit)
 })
 renderer.autoClear=p>=.25
 renderer.clearDepth()
 renderer.render(world,camera2)
 renderer.autoClear=true

 }
}
const travel=()=>Math.max(0,-film.getBoundingClientRect().top)
function stop(){run=0}
watch.onclick=()=>{
 if(run){stop();return}
 if(pos>.975){window.scrollTo({top:0,behavior:'instant'});pos=0}
 run=performance.now()-pos*26500
}
for(let name of ['wheel','touchstart','keydown'])addEventListener(name,stop,{passive:true})
screen.onpointermove=e=>{const r=screen.getBoundingClientRect();px=(e.clientX-r.left)/width*2-1;py=1-(e.clientY-r.top)/height*2;hover=true}
screen.onpointerleave=()=>hover=false
function tick(now){
 const dt=Math.min(.07,(now-prev)/1000);prev=now
 if(active&&!document.hidden){
 if(run){const f=clamp((now-run)/26500);window.scrollTo({top:distance*f,behavior:'instant'});if(f===1)stop()}
 pos=mix(pos,clamp(travel()/Math.max(distance,1)),1-Math.exp(-dt*7.8))
 const label=run?'Pause　Ⅱ':pos>.975?'Replay　↻':pos>.02?'Continue　▷':'Play the journey　▷'
 if(watch.textContent!==label)watch.textContent=label
 time+=dt;draw(time,pos,dt)
 }
 requestAnimationFrame(tick)
}
if(paused)film.classList.add('still')
else{
 layout();document.fonts.ready.then(layout);addEventListener('resize',layout)
 new IntersectionObserver(([e])=>active=e.isIntersecting).observe(film)
 pos=clamp(travel()/distance);draw(0,pos,1);requestAnimationFrame(tick)
}
new IntersectionObserver(([e])=>document.body.classList.toggle('in-film',e.isIntersecting)).observe(film)

})()
(()=>{
'use strict'
const page=document.body.dataset.page,hero=document.querySelector('.pg-hero')
if(!hero||!window.THREE)return
const $=(s,el=hero)=>el.querySelector(s),T=THREE,reduce=matchMedia('(prefers-reduced-motion: reduce)').matches
let renderer
try{renderer=new T.WebGLRenderer({alpha:true,antialias:true,powerPreference:'low-power'})}catch{return}
const brief=!!document.querySelector("main[data-brief]")
const scene=new T.Scene(),camera=new T.OrthographicCamera(-5,5,3.4,-3.4,.01,90)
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
function light(c,p,...v){add(new T.DirectionalLight(c,p),scene,...v)}
light(0xffffff,2.6,-5,7,6);light(0x67baff,2.9,5,4,-4);light(0xffbf94,1.1,4,-2,3)
scene.add(new T.HemisphereLight(0xdceeff,0x6d92d4,1.05))
const luminous=add(new T.PointLight(0x83cdff,9,9),scene,2,1,4)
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
function checkout(mode){
 ground();const terminal=till(root,-1.2,-1.46,-.32,mode==='offer'?'OFFER':mode==='busy'?'BILLED':'₹ 1,200')
 const roll=group(root,1.37,-.6,.24)
 slab(roll,0,-.41,0,1.95,.88,1.55,ink,.12);slab(roll,0,.05,0,1.86,.09,.26,dark)
 const ticket=slip(roll,0,1.1,0,mode==='offer'?'DISCOUNT':'RECEIPT')
 if(['sale','retail'].includes(mode)){
 const panel=group(terminal,0,1.72,.39)
 slab(panel,0,0,0,2.28,.72,.05,dark)
 const prices=['1 × SHIRT','OFFER','PAID',mode==='sale'?'SYNCED':'REORDER'].map(v=>print(panel,v,0,0,.04,1.72))
 loops.push((t,k)=>{prices.forEach((v,i)=>v.visible=i===k);panel.rotation.x=-.14})
}
 const item=parcel(root,-.64,-1,1,.88)
 const ok=check(terminal,1.18,2.44,.32)
 loops.push((t,k)=>{
 const f=brief?.045+.21*ease(phase-1):(t*.19)%1
 ticket.scale.y=.03+.97*(ease(f*3)-ease((f-.87)*8));ticket.position.y=ticket.scale.y*1.25
 item.position.x=brief?-1.8+1.54*ease(phase): -1.38+.7*Math.sin(t*1.2)
 ok.scale.setScalar(.02+.98*(k===2?1:ease(3*f)))
 })
 if(mode==='busy'||mode==='festive'){
 for(let n=0;n<3;n++){const bag=parcel(root,-2.55+n*.55,-1.18,1,.53,n===1?azure:white);loops.push(t=>bag.position.y=-1.18+.08*Math.sin(t*2+n))}
 }
 if(mode==='offer'||mode==='festive'){
 const tag=group(root,-2.44,.96,.68);slab(tag,0,0,0,1.05,1.18,.12,orange);print(tag,'%',0,0,.08,.52)
 loops.push(t=>{tag.rotation.z=.24+.13*Math.sin(t);tag.scale.setScalar(.4+.8*ease(phase)-.52*ease(phase-1))})
 }
 if(mode==='retail'){scan(root,-1.42,-.98,1.5,1.99,.28)}
}
function rack(mode){
 tilt=.34;ground(6.8,3.7)
 const bin=group(root,0,0,-.7)
 for(let j=0;j<4;j++)slab(bin,j*2-3,.14,0,.105,3.3,.92,ink)
 for(let j=0;j<4;j++)slab(bin,0,-1.4+j*1.06,0,6.15,.09,1.15,steel)
 for(let j=0;j<9;j++){
 if([0,4,8].includes(j))continue
 parcel(bin,j%3*2-2,-.9+Math.floor(j/3)*1.06,0,.93,j%2?white:azure)
 }
 const carton=parcel(bin,0,.13,0,.95)
 const lift=slab(root,0,-.38,1.13,1.6,.14,1.23,orange)
 const post=slab(root,.79,0,1.13,.09,3.2,.13,steel)
 if(mode==='scan')scan(root,0,0,1.77,1.4,.46)
 if(mode==='reorder'||mode==='purchase'){
 const label=slip(root,2,.6,1.05,mode==='purchase'?'PO 104':'REORDER');loops.push(()=>label.scale.setScalar(.001+.85*ease(phase-1)))
 }
 loops.push((t,k)=>{
 const q=brief?phase/2:(1-Math.cos(t*1.04))*.5
 carton.position.z=1.82*ease(2*q)
 carton.position.y=.13-1.02*ease(2*q-1)
 lift.position.y=carton.position.y-.495
 if(mode==='wms'){carton.rotation.y=phase*.15;carton.position.x=ease(phase-2)*1.72;lift.position.x=carton.position.x;post.position.x=carton.position.x+.79}
 })
}
function belt(mode){
 tilt=.31;ground(7,3.5)
 slab(root,0,-.83,0,6.6,.53,1.62,ink)
 for(let i=0;i<16;i++)rod(root,i*.4-3,-.54,0,.175,1.6,steel).rotation.x=PI/2
 slab(root,0,.27,-1.03,.64,3.52,.41,azure);slab(root,0,-1.22,0,6.38,.5,1.4,steel)
 slab(root,0,2.04,0,.77,.5,2.56,ink)
 const press=group(root,0,1.2,0);rod(press,0,.37,0,.19,1.16,steel);slab(press,0,-.15,0,1.32,.29,1.46,orange)
 if(mode==='parts'){
 const inspector=check(root,2.4,.89,.45)
 loops.push(()=>inspector.scale.setScalar(.001+1.48*ease(phase-2)))
}
for(let j=0;j<3;j++){
 const g=group(root)
 if(mode==='sink'){
 slab(g,0,-.27,0,1.59,.15,1.19,steel)
 for(let m of [-1,1]){slab(g,.74*m,-.07,0,.11,.45,1.18,white);slab(g,0,-.07,m*.54,1.4,.45,.11,white)}
 rod(g,0,-.18,0,.11,.03,dark)
 }else{rod(g,0,-.12,0,.57,.45,steel);rod(g,0,.18,0,.34,.24,white);rod(g,0,.31,0,.16,.02,ink)}
 loops.push(t=>{if(brief){g.position.x=(phase-1)*2.35;g.visible=j===0;g.scale.y=.25+.75*ease(phase);return}const q=t*.5%1;g.position.x=((j+Math.floor(t*.5)+ease(q*1.9)+1)%3-1)*2.35;g.scale.setScalar(clamp((3.5-Math.abs(g.position.x))*1.15))})
 }
 loops.push(t=>press.position.y=brief?1.23-.69*Math.sin(PI*phase/2):1.23-.64*Math.sin(PI*clamp((t*.5%1-.53)*2.12)))
}
function garment(mode){
 const g=group(root);const shape=new T.Shape()
 shape.moveTo(-.57,1.86);shape.bezierCurveTo(-.5,1.18,.5,1.18,.57,1.86)
 for(const [x,y] of [[1.37,1.61],[2.31,.38],[1.45,-.17],[1.18,.24],[1.28,-1.84],[-1.28,-1.84],[-1.18,.24],[-1.45,-.17],[-2.31,.38],[-1.37,1.61]])shape.lineTo(x,y)
 shape.closePath()
 const cloth=mesh(g,new T.ExtrudeGeometry(shape,{depth:.18,bevelSize:.09,bevelThickness:.09,bevelSegments:6}),azure)
 const geo=cloth.geometry,attr=geo.attributes.position
 for(let j=0;j<attr.count;j++)attr.setZ(j,attr.getZ(j)+.11*Math.sin(attr.getX(j)*6+attr.getY(j)*.35))
 geo.computeVertexNormals()
 tube(g,[[-.67,1.85,.34],[-.46,1.43,.34],[0,1.3,.34],[.46,1.43,.34],[.67,1.85,.34]],ice,.045)
 slab(g,.65,.37,.37,.66,.67,.055,steel)
 for(let i=0;i<15;i++)slab(g,i*.16-1.1,-1.68,.37,.09,.022,.02,ice)
 const thread=group(root,-2.38,-.96,.4)
 for(let i of [-.68,.68])rod(thread,0,i,0,.5,.09,white)
 for(let i=0;i<22;i++)rod(thread,0,-.61+i*.058,0,.41,.058,orange)
 tube(root,[[-2.04,-1.42,.59],[-1.93,-1.93,.84],[-1.46,-2,.82],[-1.04,-1.68,.43]],hot,.023)
 const tag=group(g,1.34,.26,.69);slab(tag,0,0,0,.75,1,.08,orange);print(tag,mode==='line'?'QC':'M',0,0,.06,.37)
 const needle=rod(g,0,-1.2,.46,.026,.96,white)
 const carton=parcel(root,1.3,-.83,.94,1.6)
 loops.push((t,k)=>{tag.rotation.z=.29+.13*Math.sin(1.6*t);needle.position.x=.92*Math.sin(.96*t);needle.position.y=-1.21+.13*Math.sin(t*11);needle.visible=brief?k===1:k===2;if(brief)tag.scale.setScalar(.001+ease(phase-1));carton.scale.setScalar(.001+1.48*ease((phase-2.1)/.9));g.position.y=.13*Math.sin(t)+.88*ease(phase-2.1);g.scale.setScalar(.97-.48*ease(phase-2.1))})
}
function device(p,x,y,z,phone=false){
 const g=group(p,x,y,z),w=phone?2.42:5,h=phone?4.6:3.2
 slab(g,0,0,0,w,h,.29,steel,.14);slab(g,0,0,.15,w-.15,h-.15,.055,dark)
 if(phone){slab(g,0,h*.44,.19,.64,.12,.04,steel);slab(g,0,-2,.19,.66,.045,.02,ice)}
 else{slab(g,0,-1.93,0,.65,1,.24,steel);slab(g,0,-2.35,0,2.4,.16,1.3,steel)}
 return g
}
function conversation(mode){
 yaw=-.26;tilt=.1
 const phone=mode!=='ai',g=device(root,0,0,0,phone)
 if(!phone)g.position.y=.31
 if(mode==='mobile'){
 for(let j=0;j<29;j++)slab(g,-.83+.058*j,.5,.21,.015+.012*(j%3),.91,.03,white)
 scan(g,0,.5,.27,2,.52);const labels=['SCAN ITEM','PRICE','SIZE','STOCK'].map(a=>print(g,a,0,1.49,.2,1.48));loops.push((t,k)=>labels.forEach((el,i)=>el.visible=k===i))
 const item=parcel(root,1.45,-.98,1,1.8),ok=check(root,2.07,-.32,1.95)
 loops.push((t,k)=>{item.rotation.y=.44+.18*Math.sin(t);ok.scale.setScalar(.88+.18*Math.sin(t*2))})
 return
 }
 const texts=mode==='support'?['New ticket','Assigned','Resolved']:mode==='bot'?['Order 104','In transit','Track order']:['Stock check','Chennai','24 available']
 for(let i=0;i<3;i++){
 const row=group(g,i===1?.88:-.68,.98-i*.94,.49+i*.11)
 slab(row,0,0,0,3.28,.79,.23,i===0?azure:ink,.1)
 dot(row,-1.32,0,.13,.085,i===2?hot:ice);print(row,texts[i],.05,0,.13,Math.min(2.28,texts[i].length*.19))
 loops.push((t,k)=>{const f=ease((t%8-i*1.1)*1.3);row.visible=mode==='support'||i<=k;row.position.x=(i===1?.88:-.68)*(1+.6*(1-f));row.scale.setScalar(.66+.34*f);row.position.z=.41+.22*Math.cos(t*.93-i)+.25*(k===i)})
 }
 const verified=check(g,1,-1.54,.82);loops.push((t,k)=>verified.visible=mode==='support'||k===3)
}
function chart(mode){
 const screen=device(root,-.2,.34,-.34)
 print(screen,mode==='bi'?'NEXATIV BI':mode==='budget'?'BUDGET':mode==='steel'?'MARGIN':'SALES',-1.44,1.12,.2,1.16)
 for(let i=0;i<4;i++)slab(screen,0,i*.52-1.15,.19,4.27,.014,.01,steel)
 if(mode==='bi'){
  // Illustrative comparisons. Each view uses a fixed series so the data does
  // not drift while someone reads the graph.
  const views=[
   ['SALES',[.32,.47,.36,.69,.52,.83,.94]],
   ['MARGIN',[.87,.76,.86,.55,.6,.41,.33]],
   ['STOCK',[.46,.77,.51,.93,.43,.64,.31]],
   ['CASH',[.25,.33,.62,.43,.78,.71,.95]]
  ]
  const tabs=views.map(([label])=>print(screen,label,1.54,1.12,.2,.82))
  const marks=views[0][1].map((_,i)=>{
   const x=-1.8+i*.6
   return {bar:slab(screen,x,0,.27,.37,1,.16,azure),
    point:dot(screen,x,0,.43,.067,i===6?orange:aqua),
    line:i?slab(screen,x,0,.41,1,.045,.045,aqua):null}
  })
  loops.push((time,k)=>{
   tabs.forEach((el,i)=>el.visible=i===k)
   const lo=Math.floor(phase),hi=Math.min(3,lo+1)
   let previous=0
   marks.forEach(({bar,point,line},i)=>{
    const reveal=reduce?1:ease((time-i*.102)/.8)
    const h=1.95*reveal*(views[lo][1][i]+(views[hi][1][i]-views[lo][1][i])*(phase-lo))
    bar.scale.y=Math.max(.001,h)
    bar.position.y=-1.15+h/2
    const y=point.position.y=-1.15+h
    point.scale.setScalar(reveal)
    if(line){
     line.position.set(point.position.x-.3,(previous+y)/2,.41)
     line.rotation.z=Math.atan2(y-previous,.6)
     line.scale.x=Math.hypot(.6,y-previous)
     line.visible=reveal>0
    }
    previous=y
   })
  })
  return
 }
 if(mode==='steel'){
  // Sales broken into material cost, freight and the remaining margin.
  const bands=[[1.08,azure,'COST'],[.31,orange,'FREIGHT'],[.53,ice,'MARGIN']]
  let base=-1.13
  for(const [i,[height,mat,label]] of bands.entries()){
   const y=base
   const band=slab(screen,-.93,y+height/2,.4,1.67,height,.22,mat)
   const key=print(screen,label,1.04,y+height/2,.27,1.3)
   loops.push(()=>{const amount=i===0?1:ease(phase-i+1);band.scale.y=.001+amount;band.position.y=y+amount*height/2;key.visible=amount>.55})
   base+=height+.036
  }
 }else for(let j=0;j<7;j++){
 const bar=slab(screen,-1.78+j*.575,0,.44,.37,1,.48,j===6?orange:azure)
 loops.push((t,k)=>{const h=brief?.08+(.34+.21*j)*ease(3+phase*2-j*.88):.42+.21*j+.35*Math.sin(t*1.2+j*1.45+phase);bar.scale.y=h;bar.position.y=-1.16+h/2})
 }
 if(mode==='budget')slab(screen,0,.19,.77,4.32,.038,.045,hot)
 if(mode==='steel')for(let n=0;n<3;n++){const bar=group(root,1.68,-1.72+n*.34,1.08);bar.rotation.y=.48;slab(bar,0,0,0,2.52,.24,.1,steel);for(let y of [-.14,.14])slab(bar,0,y,0,2.52,.075,.45,white)}
 if(mode==='incentive'||mode==='budget')coins(root,2,-1.83,1.1)

}
function coins(p,x,y,z){
 const g=group(p,x,y,z)
 for(let i=0;i<6;i++){const c=rod(g,0,i*.144,0,.66,.13,orange);loops.push(t=>{if(i===5)c.position.y=.72+.32*(1+Math.sin(t*1.55))})}
 const coin=group(g,0,1.89,0);rod(coin,0,0,0,.64,.16,orange).rotation.x=PI/2;ring(coin,0,0,.084,.55,hot,.023);print(coin,'₹',0,0,.11,.46)
 loops.push(t=>coin.rotation.y=.52*Math.sin(t*.98))
}
function documents(mode){
 const flags={rebate:['SCHEME','PURCHASE','REBATE'],supplier:['REQUEST','QUOTE','APPROVED'],cases:['RETAIL','FACTORY','TRADE'],careers:['SKILLS','PROJECTS','PROFILE']}
 const items=flags[mode]
 items.forEach((name,i)=>{
 const g=slip(root,(i-1)*1.73,0,i===1?.52:0,name)
 g.rotation.z=(1-i)*.14
 loops.push(t=>{const focus=1-ease(Math.abs(phase-i));g.position.y=brief?-.28+.62*focus:.26*Math.cos(t*1.2-i*1.3);if(brief){g.scale.setScalar(.8+.36*focus);g.position.z=.72*focus};g.rotation.y=.14*Math.sin(t+i)})
 })
 if(mode==='rebate')coins(root,1.6,-1.85,1.23)
 else{const ok=check(root,1.99,-.89,1.22,1.45);loops.push(t=>ok.scale.setScalar((brief?ease(phase-1):1)*(1.42+.17*Math.sin(t*2))))}
}
function shop(p,x,y,z,s=1){
 const g=group(p,x,y,z);g.scale.setScalar(s)
 slab(g,0,.85,0,2.2,1.8,1.36,white)
 slab(g,0,.66,.7,1.93,1.28,.07,ink)
 for(let i=0;i<3;i++)slab(g,-.62+i*.62,.66,.76,.55,1.15,.04,azure)
 for(let i=0;i<7;i++){const awning=slab(g,-1.02+i*.34,1.58,.88,.34,.52,.65,i%2?white:orange);awning.rotation.x=.37}
 slab(g,0,1.98,0,2.34,.16,1.54,steel)
 return g
}
function clientSites(){
 tilt=.27;yaw=-.19;ground(7.1,3.4)
 const sites=[shop(root,-2.31,-1.42,0,.84),group(root,0,-1.42,0),group(root,2.31,-1.42,0)]
 const atelier=sites[1],factory=sites[2]
 for(const side of [-1,1])rod(atelier,side*.95,1.2,0,.052,2.4,steel)
 slab(atelier,0,2.43,0,2.05,.11,.13,ice)
 for(let i=0;i<3;i++){
 const tee=group(atelier,(i-1)*.36,0,.27-i*.27),m=[azure,white,orange][i]
 tube(tee,[[0,2.42,0],[0,2.14,0],[-.45,1.89,0]],steel,.034)
 slab(tee,0,1.21,0,.93,1.41,.14,m)
 for(const side of [-1,1])slab(tee,side*.52,1.68,0,.39,.57,.14,m).rotation.z=side*.69
 }
 slab(factory,0,.78,0,1.98,1.56,1.42,steel)
 for(let i=0;i<3;i++){
 slab(factory,i*.62-.62,1.65,0,.69,.32,1.44,white).rotation.z=.33
 slab(factory,i*.62-.62,.84,.73,.42,.86,.04,azure)
 }
 for(let x of [-.54,.07]){rod(factory,x,2,-.42,.18,1.16,steel);rod(factory,x,2.53,-.42,.19,.13,orange)}
 sites.forEach((site,i)=>{
 const led=slab(root,(i-1)*2.31,-1.37,1.28,1.78,.06,.13,azure)
 loops.push(()=>{const focus=1-ease(Math.abs(phase-i));site.scale.setScalar((i===0?.9:1)*(.75+.25*focus));site.position.z=focus*.62;led.material=focus>.5?hot:steel})
 })
}
function network(mode){
 tilt=.38;yaw=-.21;ground(7,4)
 const base=group(root,0,-1.43,-.83)
 if(mode==='clients')shop(base,0,0,0,1.26)
 else{
 for(let i=0;i<3;i++){rod(base,0,.36+i*.65,0,1.13,.6,azure);rod(base,0,.69+i*.65,0,1.12,.034,ice);dot(base,.14,.34+i*.65,1.13,.072,hot)}
 print(base,'SAP',0,2.38,.05,1.29)
 }
 for(let i of [-1,1]){
 if(i<0)shop(root,-2.27,-1.46,.74,.75)
 else if(mode==='products')device(root,2.3,-.26,.8,true).scale.setScalar(.55)
 else parcel(root,2.21,-.8,.76,1.46,white)
 const path=[[i*2.15,.26,.7],[i*2.12,1.9,.63],[i*.52,1.9,-.6],[i*.52,1.31,-.6]]
 const curve=tube(root,path,steel,.036).geometry.parameters.path
 const pulse=dot(root,0,0,0,.118,hot)
 loops.push(t=>pulse.position.copy(curve.getPointAt((t*.24+(i>0?.5:0))%1)))
 }
 if(mode==='products'){till(root,.13,-1.45,1.18,'POS').scale.setScalar(.58);print(root,'24',2.3,-.26,.92,.49)}
 if(mode==='sap'){const labels=['ORDER','STOCK','DELIVERY','INVOICE'].map(a=>print(base,a,1.34,2.56,1.25,1.21));loops.push((t,k)=>labels.forEach((el,i)=>el.visible=k===i))}
}
function locationScene(mode){
 if(mode==='contact'){
 const g=group(root)
 slab(g,0,-.38,0,4.45,2.5,.42,azure,.17)
 tube(g,[[-2.13,.76,.23],[0,-.63,.28],[2.13,.76,.23]],ice,.047)
 const mail=slip(root,0,.7,-.32,'DEMO')
 mail.scale.setScalar(1.4);const sent=check(g,1.88,-1.26,.37,1.36)
 loops.push(t=>{mail.position.y=.83-1.12*ease(phase);g.rotation.z=-.12*ease(phase-1);sent.scale.setScalar(1.36*ease(phase-1));sent.position.y=-1.22+.09*Math.sin(t)})
 }else{
 ground(6.6,3.4)
 for(let j=0;j<6;j++){
 const x=-2.65+j*1.06,h=[1.4,2.3,1.06,1.68,2.12,1.23][j]
 const tower=group(root,x,-1.42,-.41)
 slab(tower,0,h/2,0,.92,h,1.16,steel)
 loops.push(()=>{tower.scale.y=.48+.52*ease(.8+phase-j*.22)})
 for(let i=0;i<h-.38;i+=.43)slab(tower,0,i+.25,.595,.56,.105,.04,ice)
 }
 const pin=group(root,0,1.24,.83);ring(pin,0,0,0,.61,orange,.21)
 mesh(pin,new T.ConeGeometry(.44,1,32),orange,0,-.88,0).rotation.x=PI
 loops.push(t=>{pin.position.x=(phase-1)*2.12;pin.position.y=1.28+.34*Math.sin(phase*PI)+.09*Math.sin(1.4*t)})
 for(let i=0;i<3;i++){
 const desk=slab(root,(i-1)*2.12,-1.37,1.14,1.86,.09,.55,azure)
 loops.push(()=>desk.material=Math.abs(i-phase)<.5?orange:azure)
 }
 }
}
// Four-stop dioramas. Every part is positioned from the current chapter,
// so changing direction midway through assembly reverses the same motion.
const workflows={
 'manufacturing-erp':machine,'apparel-erp':atelier,'retail-erp':branches,
 'sap-b1':ledger,'nexativ-pos':billing,'wms-integration':warehouse,
 'nexativ-ai':assistant,'nexativ-app':catalogue,'chatbot-development':messages,
 'support':ticket
}
const mint=new T.MeshBasicMaterial({color:0x58f5c6}),paper=material(0xe3ecff,.14,.54)
function step(n){return ease(phase-n+1)}
function line(x,y,z,w,mat=ice){return slab(root,x,y,z,w,.025,.025,mat)}
function monitor(x,y,z,w,lines){
 const g=group(root,x,y,z)
 slab(g,0,0,0,w,.66,.12,ink,.08)
 const labels=lines.map((s,j)=>print(g,s,0,0,.076,Math.min(w-.32,s.length*.172),j===3?'#7cffe1':'#e2f6ff'))
 loops.push((t,k)=>labels.forEach((l,i)=>l.visible=i===k))
 return g
}
function stripe(g,x,y,z,count=23){
 for(let i=0;i<count;i++)slab(g,x+(i-count/2)*.052,y,z,i%3?.023:.046,.42,.014,dark)
}
function wheel(g,x,y,z,r=.3){
 rod(g,x,y,z,r,.19,dark).rotation.x=PI/2
 rod(g,x,y,z+.1,r*.56,.04,steel).rotation.x=PI/2
}
function machine(){
 tilt=.3;yaw=-.32
 ground(5.8,4.15)
 const base=group(root,0,-1.32,0)
 slab(base,0,0,0,3.4,.26,2.56,steel)
 for(const x of [-1.34,1.34])for(const z of [-.91,.91]){
  rod(base,x,.16,z,.135,.11,dark)
  rod(base,x,.22,z,.075,.12,white)
 }
 const spindle=group(root)
 rod(spindle,0,0,0,.31,1.98,alloyMetal())
 rod(spindle,0,-.81,0,.98,.32,ink)
 const gear=group(root)
 rod(gear,0,0,0,1.02,.4,orange)
 for(let i=0;i<16;i++){
  const a=i*PI/8
  slab(gear,1.066*Math.sin(a),0,1.066*Math.cos(a),.22,.38,.28,orange,.03).rotation.y=a
  if(i%2===0)rod(gear,.7*Math.sin(a),.2,.7*Math.cos(a),.121,.025,ink)
 }
 rod(gear,0,.24,0,.44,.105,steel)
 const cover=group(root)
 rod(cover,0,0,0,1.2,.24,azure)
 rod(cover,0,.18,0,.74,.18,steel)
 rod(cover,0,.29,0,.49,.12,dark)
 const bolts=[]
 for(let i=0;i<6;i++){
  const a=i*PI/3
  const bolt=group(cover,Math.sin(a)*.96,.15,Math.cos(a)*.96)
  rod(bolt,0,-.13,0,.052,.25,steel)
  mesh(bolt,new T.CylinderGeometry(.11,.11,.11,6),paper)
  bolts.push(bolt)
 }
 for(const x of [-2.35,2.35]){
  slab(root,x,-.24,-.52,.16,2.5,.22,steel)
  slab(root,x,1.05,-.52,.42,.55,.46,ink)
  slab(root,x,1.05,-.28,.28,.25,.025,ice)
 }
 const laser=slab(root,0,.3,0,4.7,.026,2.6,new T.MeshBasicMaterial({color:0x69ffff,transparent:true,opacity:.22,depthWrite:false}))
 const pass=check(root,1.52,1.28,.61,1.2)
 loops.push(t=>{
  spindle.position.y=.41-.51*step(1)
  gear.position.y=1.14-1.37*step(2)
  gear.rotation.y=t*.74
  cover.position.y=1.96-1.72*step(2)
  bolts.forEach((b,i)=>{b.position.y=.17+(.39+.11*Math.cos(t+i))*(1-step(2));b.rotation.y=t*2})
  laser.visible=phase>2.28;laser.position.y=.1+.72*Math.sin(t*3)
  pass.scale.setScalar(.001+1.14*step(3))
 })
}
function alloyMetal(){return material(0xa1b9d4,.54,.25)}
function atelier(){
 tilt=.08;yaw=-.14
 const roll=group(root,-2.39,-.36,-.46)
 rod(roll,0,0,0,.54,3.56,azure)
 for(const side of [-1,1])rod(roll,0,side*1.8,0,.21,.17,paper)
 for(let j=0;j<6;j++)ring(roll,0,1.8,0,.2+j*.06,steel,.012).rotation.x=PI/2
 const fabric=group(root,-2.35,-.35,.03)
 slab(fabric,1.97,0,0,3.94,3.54,.06,azure)
 for(let i=0;i<14;i++)slab(fabric,i*.28+.14,0,.038,.015,3.52,.01,steel)
 const cutter=group(root)
 rod(cutter,0,0,.26,.36,.085,white).rotation.x=PI/2
 slab(cutter,.18,.48,.34,.19,1.02,.16,orange).rotation.z=-.4
 const shirt=group(root,.06,.02,.24)
 const pattern=new T.Shape()
 pattern.moveTo(-.54,1.61);pattern.bezierCurveTo(-.46,.94,.46,.94,.54,1.61)
 for(const [x,y] of [[1.25,1.32],[2.04,.32],[1.38,-.09],[1.05,.3],[1.12,-1.76],[-1.12,-1.76],[-1.05,.3],[-1.38,-.09],[-2.04,.32],[-1.25,1.32]])pattern.lineTo(x,y)
 pattern.closePath()
 // Trace the same pattern on the roll that becomes the sewn garment.
 const outline=pattern.getSpacedPoints(256).map(v=>new T.Vector3(2.16+.79*v.x,.79*v.y,.09))
 const chalk=new T.Line(new T.BufferGeometry().setFromPoints(outline),new T.LineDashedMaterial({color:0xf4fdff,dashSize:.10,gapSize:.046}))
 chalk.computeLineDistances()
 fabric.add(chalk)
 mesh(shirt,new T.ExtrudeGeometry(pattern,{depth:.11,bevelSize:.06,bevelThickness:.06,bevelSegments:4}),azure)
 tube(shirt,[[-.57,1.59,.23],[-.31,1.14,.23],[0,1.09,.23],[.31,1.14,.23],[.57,1.59,.23]],white,.055)
 slab(shirt,.53,.3,.23,.65,.67,.044,ink)
 const stitches=Array.from({length:18},(_,j)=>slab(shirt,-.97+j*.113,-1.6,.21,.074,.024,.02,white))
 const pin=rod(shirt,0,-1.18,.32,.026,.89,white)
 const tag=group(shirt,-.58,1.4,.34)
 tube(tag,[[0,0,0],[0,-.6,0]],white,.018)
 slab(tag,0,-1.06,0,.77,1,.08,orange)
 print(tag,'M',0,-1,.05,.32,'#132546')
 const box=parcel(root,1.36,-.88,.55)
 monitor(.08,2.15,0,3.07,['Style 06 · S M L','Lot 24 · Cut','Line 02 · Sew','Pack · 3 sizes'])
 loops.push(t=>{
  const sew=step(2),pack=step(3)
  roll.rotation.y=t;roll.position.x=-2.39-1.4*sew;roll.scale.setScalar(1-sew)
  fabric.scale.x=.001+1-sew
  cutter.visible=stage===1
  const along=t*41%256,index=Math.floor(along)
  cutter.position.copy(outline[index]).lerp(outline[index+1],along-index)
  cutter.position.x=-2.35+cutter.position.x*fabric.scale.x
  cutter.position.y-=.35
  cutter.rotation.z=.16*Math.sin(t*2)
  shirt.scale.setScalar(.001+(.92-.42*pack)*sew);shirt.position.x=-1.2*pack
  pin.visible=stage===2;pin.position.x=.97*Math.sin(t*1.87);pin.position.y=-1.17+.074*Math.sin(t*32)
  stitches.forEach((s,i)=>s.visible=stage===3||s.position.x<pin.position.x)
  tag.rotation.z=-.31+.09*Math.sin(t*2)
  box.scale.setScalar(.001+2*pack);box.position.y=-.36+.11*Math.sin(t)
 })
}
function branches(){
 tilt=.26;yaw=-.22
 ground(6.8,4.1)
 for(const x of [-1.92,1.92]){
  shop(root,x,-1.46,-.71,1.12)
  slab(root,x,.85,-.7,2.54,.12,1.58,steel)
 }
 const stock=monitor(-1.92,1.43,-.35,2.5,['Stock  6','10% off','Stock  5','Reorder'])
 monitor(1.92,1.43,-.35,2.5,['Stock  12','Stock  12','Stock  12','Transfer  3'])
 for(let j=0;j<11;j++)line(j*.57-2.85,-1.462,1.18,.31,white)
 const van=group(root,0,-1.18,1.05)
 slab(van,.16,.35,0,1.32,.94,.83,paper)
 slab(van,-.78,.21,0,.64,.68,.79,orange)
 slab(van,-.78,.34,.405,.45,.24,.02,ink)
 for(const x of [-.72,.54])wheel(van,x,-.05,.37,.23)
 const alert=ring(root,-1.92,.5,-.72,1.42,hot,.045)
 alert.rotation.x=PI/2
 loops.push(t=>{
  stock.position.y=1.43+.06*Math.sin(t*2)
  alert.visible=stage===2;alert.scale.setScalar(.8+.22*Math.sin(t*2))
  van.position.x=1.74-3.42*step(3);van.scale.setScalar(.66+.3*step(3))
 })
}
function shipment(){
 tilt=.28;yaw=-.39;ground(6.9,3.6)
 const g=group(root,0,0,.25)
 slab(g,-.08,-.78,0,5.88,.2,1.63,steel)
 slab(g,2.1,.08,0,1.34,1.52,1.45,azure)
 slab(g,2.12,.29,0,1.39,.64,1.49,dark)
 slab(g,2.1,.84,0,1.43,.16,1.56,paper)
 for(const x of [-2.33,-1.36,2.14])wheel(g,x,-1.09,.79,.38)
 const coils=[-2.16,-.82,.52].map(x=>{
  const coil=group(g,x,0,0)
  rod(coil,0,0,0,.62,1.32,white).rotation.x=PI/2
  rod(coil,0,0,.66,.31,.03,dark).rotation.x=PI/2
  for(let i=0;i<6;i++)ring(coil,0,0,.676,.32+i*.055,steel,.012)
  for(const z of [-.49,.49])ring(coil,0,0,z,.62,azure,.043)
  return coil
 })
 monitor(0,1.94,-.54,4.41,['3 coils reserved','Purchase ₹98,000','Freight ₹4,000','Margin ₹18,000'])
 loops.push(t=>{
  g.position.x=.62*step(3)
  coils.forEach((c,j)=>c.position.y=-.05+(.42+.32*Math.sin(t*2+j))*(1-step(1)))
 })
}
function warehouse(){
 tilt=.24;yaw=-.29
 ground(6.83,4.15)
 const rack=group(root,0,0,-.85)
 for(let i=0;i<4;i++){
  slab(rack,0,-1.35+i*1.08,0,6.31,.11,1.22,steel)
  slab(rack,2.02*i-3.03,.24,0,.12,3.43,1.16,azure)
 }
 for(let i=0;i<9;i++){
  if(i===5)continue
  parcel(rack,i%3*2-2,-.88+Math.floor(i/3)*1.08,0,.92,i%2?white:alloyMetal())
 }
 const bin=slab(rack,2,.2,-.56,1.89,.93,.055,azure)
 const load=parcel(root,-2,-.72,1,.96)
 const lift=group(root)
 slab(lift,0,-.52,0,1.43,.16,1.23,orange)
 for(const x of [-.62,.62])slab(lift,x,-.46,0,.1,.04,1.3,white)
 const reader=slab(root,0,0,0,1.23,.044,.02,ice)
 monitor(0,2.34,-.6,3.5,['Receive · 48','Store · B3','Pick · 48','Dispatch · 48'])
 loops.push(t=>{
  const x=-2+4*step(1)-2.28*step(3),y=-.76+.96*step(1)-.92*step(3)
  const z=1.08-1.93*(ease((phase-.62)/.38)-ease((phase-1)/.38))
  load.position.set(x,y,z);lift.position.set(x,y,Math.max(.45,z))
  reader.position.set(x,y+.34*Math.cos(t*3),z+.5);reader.visible=stage===0||stage===2
  bin.material=stage===1?mint:azure
 })
}
function ledger(){
 yaw=-.15;tilt=.13
 const docs=['ORDER','RESERVED','DELIVERY','INVOICE'].map((label,i)=>{
  const g=group(root)
  slab(g,0,0,0,2.19,2.96,.095,white)
  slab(g,0,1.09,.05,2.19,.56,.028,azure)
  print(g,label,0,1.09,.08,1.32)
  print(g,'#1048',-.42,.43,.07,.83,'#173253')
  for(let j=0;j<3;j++)slab(g,-.12,.05-j*.24,.072,1.51-.18*j,.062,.023,steel)
  stripe(g,-.15,-.98,.07)
  check(g,.79,-.87,.23,.81)
  return g
 })
 monitor(0,2,0,4.64,['Sales · 12 units','12 units allocated','12 units delivered','Invoice · ₹24,000'])
 loops.push(t=>docs.forEach((g,i)=>{
  const d=i-phase
  g.position.set(Math.tanh(d)*2.26,-.21+.075*Math.sin(t*1.5+i),.44-Math.abs(d)*.81)
  g.rotation.set(-.06,Math.tanh(d)*-.47,-.065*d)
  g.scale.setScalar(.001+clamp(1-Math.abs(d)*.32))
 }))
}
function billing(){
 yaw=-.22;tilt=.23;ground()
 const pos=till(root,-1.26,-1.47,-.53,'')
 const display=group(pos,0,1.92,-.0)
 const totals=['₹ 2,000','− ₹200','₹ 1,800','POSTED'].map(s=>print(display,s,0,0,.218,1.77))
 const headset=group(root,-1,-.88,.95)
 const band=mesh(headset,new T.TorusGeometry(.69,.083,10,48,PI),orange)
 for(const x of [-.68,.68]){slab(headset,x,-.22,0,.29,.74,.55,ink);slab(headset,x*1.19,-.22,0,.12,.5,.36,orange)}
 const laser=slab(root,0,-.84,1.27,1.87,.035,.03,ice)
 const printer=group(root,1.59,-.99,.19)
 slab(printer,0,0,0,2.03,.92,1.47,ink);slab(printer,0,.46,0,1.82,.07,.35,steel)
 const receipt=slip(printer,0,1.55,0,'₹1,800')
 const mark=check(root,2.47,1.26,.48)
 loops.push((t,k)=>{
  totals.forEach((g,i)=>g.visible=i===k)
  headset.position.x=-1.5+.97*step(1)
  laser.visible=k===0;laser.position.set(headset.position.x,-.84+.54*Math.sin(3*t),1.28)
  const v=.025+.92*step(2)
  receipt.scale.y=v;receipt.position.y=.48+1.12*v
  mark.scale.setScalar(.01+step(3))
 })
}
function catalogue(){
 tilt=.06;yaw=-.19
 const g=device(root,0,0,0,true)
 const screen=group(g,0,0,.21)
 const lines=group(screen);slab(lines,0,.1,.01,1.92,.77,.025,paper);stripe(lines,.03,.11,.035,32)
 const beam=slab(lines,0,0,.07,1.91,.035,.02,hot)
 const labels=['SCAN','₹ 1,200','NAVY · M','9 IN STOCK'].map(s=>print(screen,s,0,1.35,.06,1.45))
 const sizes=['S','M','L'].map((s,i)=>{
  const b=group(screen,(i-1)*.61,-1.04,.05)
  slab(b,0,0,0,.49,.49,.05,i===1?orange:steel)
  print(b,s,0,0,.045,.19)
  return b
 })
 const sample=group(screen,0,.1,.05)
 slab(sample,0,0,0,.96,1.21,.09,azure)
 for(const x of [-.54,.54])slab(sample,x,.33,0,.48,.55,.08,azure).rotation.z=x*1.03
 slab(sample,.21,.16,.068,.23,.24,.04,ink)
 const rows=['Chennai    5','Coimbatore    4'].map((s,i)=>{
  const b=group(root,1.71,.38-i*.92,.8)
  slab(b,0,0,0,2.82,.75,.16,ink)
  print(b,s,0,0,.11,2.17)
  return b
 })
 loops.push((t,k)=>{
  beam.position.y=.23*Math.sin(t*3)
  labels.forEach((l,i)=>l.visible=i===k)
  lines.visible=k===0;sample.scale.setScalar(.001+step(1))
  sizes.forEach(s=>s.scale.setScalar(.001+step(2)))
  g.position.x=-1.31*step(3)
  rows.forEach((r,i)=>r.scale.setScalar(.001+ease((phase-2-i*.23)*1.3)))
 })
}
function assistant(){
 yaw=-.14;tilt=.08
 const screen=device(root,0,.32,-.13)
 const rows=['Stock in Chennai?','Access checked','24 units available','View branch stock'].map((s,i)=>{
  const g=group(screen,i===0?.71:-.52,.99-.65*i,.28)
  slab(g,0,0,0,3.39,.52,.1,i===0?azure:ink)
  print(g,s,0,0,.071,Math.min(2.7,s.length*.141),i===2?'#81ffdd':'#ffffff')
  return g
 })
 const pulse=Array.from({length:15},(_,i)=>slab(root,2.1+i*.08-1,-1.24,.58,.039,1,.055,ice))
 loops.push(t=>{
  rows.forEach((r,i)=>{r.scale.setScalar(i?.001+step(i):1);r.position.z=.28+.12*Math.exp(-4*(phase-i)**2)})
  pulse.forEach((s,i)=>s.scale.y=.13+.31*(1+Math.sin(i*.62+t*4))*Math.sin(PI*i/15))
 })
}
function messages(){
 tilt=.12;yaw=-.25
 const phone=device(root,-1.76,0,0,true)
 for(const [i,s] of ['Stock?','8 units'].entries()){
  const b=group(phone,0,.89-1.71*i,.28)
  slab(b,0,0,0,1.92,.73,.12,i?ink:azure)
  print(b,s,0,0,.09,1.18)
  if(i)loops.push(()=>b.scale.setScalar(.001+step(3)))
 }
 for(let i=0;i<3;i++){rod(root,1.88,-.73+i*.63,-.3,1.03,.54,azure);rod(root,1.88,-.44+i*.63,-.3,1,.048,ice)}
 print(root,'SAP',1.88,1.28,0,1.09)
 const route=[[-.62,.88,.07],[.21,.88,.07],[.38,0,.07],[.91,0,.07]]
 tube(root,route,steel,.046)
 const curve=new T.CatmullRomCurve3(route,false,'catmullrom',.08),signal=dot(root,0,0,0,.126,hot)
 const lock=check(root,.09,-.65,.3)
 loops.push(t=>{
  signal.position.copy(curve.getPoint(stage>1?1-(t*.65%1):t*.65%1))
  lock.scale.setScalar(.001+.91*step(1))
 })
}
function ticket(){
 yaw=-.16;tilt=.14
 const g=group(root)
 slab(g,0,0,0,4.24,3.56,.17,paper)
 slab(g,0,1.23,.12,4.24,1.1,.08,azure)
 print(g,'Ticket 1048',0,1.21,.18,2.81)
 const stages=['Posting error','Assigned','Test passed','Closed'].map((label,i)=>{
  const row=group(g,0,.31-i*.55,.16)
  print(row,label,-.21,0,.01,label.length*.17,'#0a2340')
  dot(row,1.53,0,0,.117,i===0?orange:azure)
  return row
 })
 const ok=check(root,2,-1.27,.37)
 loops.push(t=>{
  g.rotation.z=.04*Math.sin(t)
  stages.forEach((s,i)=>s.scale.setScalar(i?.001+step(i):1))
  ok.scale.setScalar(.001+step(3)*1.5)
 })
}

const scenes={
 'trading-erp':[shipment,'trade','Steel order costs and dispatch'],
'apparel-erp':[garment,'style','Style, stitching and dispatch'],
'retail-erp':[checkout,'retail','A sale at the counter'],
'manufacturing-erp':[belt,'parts','Components on the production line'],
'sap-b1':[network,'sap','Store and warehouse records flow into SAP'],
'power-bi':[chart,'bi','Illustrative branch comparison'],
'wms-integration':[rack,'wms','Bin transfer and stock validation'],
'chatbot-development':[conversation,'bot','Example order enquiry'],
'nexativ-app':[conversation,'mobile','A mobile stock check'],
'nexativ-pos':[checkout,'sale','A receipt posts to SAP'],
'nexativ-ai':[conversation,'ai','An example stock lookup'],
'products':[network,'products','Store, mobile and SAP working together'],
'about':[locationScene,'office','Based in Chennai'],
'careers':[documents,'careers','Skills, projects and experience'],
'support':[conversation,'support','From ticket to resolution'],
'contact':[locationScene,'contact','Request a walkthrough'],
'clients':[clientSites,'clients','From retail counter to warehouse'],
'blog':[rack,'scan','Scanning a bin before transfer'],
'case-studies':[documents,'cases','Explore projects by industry'],
'apparel-manufacturing-production-management':[garment,'line','Stitching and quality inspection'],
'apparel-retail-capex-opex-automation':[chart,'budget','Spending against a budget threshold'],
'apparel-retail-festive-billing-nexativ-pos':[checkout,'festive','Festive offers at checkout'],
'karnataka-electronics-retail-rol-automation':[rack,'reorder','Replenishment at the reorder point'],
'karnataka-electronics-retail-vendor-rebates':[documents,'rebate','Matching a purchase to a rebate scheme'],
'kerala-electronics-retail-fast-pos':[checkout,'busy','Peak-hour billing'],
'kerala-electronics-retail-promotions':[checkout,'offer','Discounts applied at the counter'],
'steel-sink-manufacturing-routing':[belt,'sink','Forming a steel sink'],
'steel-trading-profitability-sap-b1':[chart,'steel','Margin tracking for steel orders'],
'tamil-nadu-electronics-retail-rol-po-portal':[rack,'purchase','From low stock to a purchase order'],
'tamil-nadu-electronics-retail-sales-incentives':[chart,'incentive','Sales performance and incentives'],
'tamil-nadu-electronics-retail-supplier-portal':[documents,'supplier','From supplier quote to approval']
}
const [build,mode,caption]=scenes[page]
if(workflows[page])workflows[page]()
else build(mode)
zoom=['shirt','style','line','app','mobile','support','ai','bot','sale','retail','festive','busy','offer','cases','careers','rebate','supplier','office'].includes(mode)?1.11:1.02
const holder=document.createElement('div');holder.className='cin-object'
const canvas=renderer.domElement;canvas.setAttribute('role','img');canvas.setAttribute('aria-label',caption)
holder.append(canvas)
const art=$('.mx-art')
if(art){
 art.querySelector('.schematic').hidden=true
 art.querySelector('.schematic').style.display='none'
 art.prepend(holder)
 const sync=()=>{stage=+art.dataset.phase||0}
 sync();new MutationObserver(sync).observe(art,{attributes:true,attributeFilter:['data-phase']})
}else{
 const grid=$('.feature-spread,.report-grid')
 if(grid){
 const extra=grid.lastElementChild;grid.append(holder)
 extra.classList.add('cin-breakdown')
 if(grid.classList.contains('wrap')){extra.classList.add('wrap');grid.after(extra)}
 else grid.after(extra)
 }else $('.pg-grid>div').insertBefore(holder,$('.film-panel'))
 const label=document.createElement('div');label.className='cin-label';label.textContent=caption;holder.append(label)
}
const hold=document.createElement('button')
hold.type='button';hold.className='cin-hold';if(!art)holder.append(hold)
let paused=reduce,visible=true,clock=0,last=0,px=0,py=0,rx=0,ry=0,drift=0,frame=0
function status(){hold.textContent=paused?'▶':'Ⅱ';hold.setAttribute('aria-label',paused?'Play 3D animation':'Pause 3D animation')}
function schedule(){if(visible&&!document.hidden&&!frame)frame=requestAnimationFrame(render)}
function render(now){
 frame=0
 const dt=Math.min(.06,(now-last)/1000);last=now
 if(!paused)clock+=dt
 const k=1-Math.exp(-dt*5)
 phase+=(stage-phase)*(reduce||paused?1:k)
 rx+=(px-rx)*k;ry+=(py-ry)*k
 const fraction=art?Number(hero.dataset.travel||0):0
 drift+=(fraction-drift)*k
 const a=reduce||paused?1:ease(clock/1.12)
 const bob=reduce?0:Math.sin(clock*.8)
 root.rotation.set(tilt+ry*.14+.035*bob,yaw+.15*Math.sin(clock*.52)+rx*.36+(reduce?0:drift*.27)+phase*.055-.7*(1-a),.025*bob)
 root.position.y=.085*bob-.38*(1-a)
 root.scale.setScalar(zoom*(.81+.19*a))
 luminous.position.x=2+rx*3
 loops.forEach(fn=>fn(clock+(art&&!reduce?drift*2.5:0),stage))
 renderer.render(scene,camera)
 if(!paused)schedule()
}
function size(){
 const w=holder.clientWidth,h=holder.clientHeight
 if(!w||!h)return
 const range=Math.max(6.18,8.5*h/w)
 camera.top=range/2;camera.bottom=-range/2;camera.left=-range*w/(2*h);camera.right=-camera.left;camera.updateProjectionMatrix()
 renderer.setPixelRatio(Math.min(1.8,devicePixelRatio));renderer.setSize(w,h,false);schedule()
}
if(art){
 hero.addEventListener('motionstate',e=>{paused=e.detail;schedule()})
 const toggle=$('.mx-toggle')
 
}
status();hold.onclick=()=>{paused=!paused;status();schedule()}
hero.addEventListener('phasechange',e=>{stage=e.detail;if(paused){phase=stage;schedule()}})
holder.onpointermove=e=>{if(!reduce){const r=holder.getBoundingClientRect();px=(e.clientX-r.left)/r.width*2-1;py=(e.clientY-r.top)/r.height*2-1}}
holder.onpointerleave=()=>px=py=0
new ResizeObserver(size).observe(holder)
new IntersectionObserver(([e])=>{visible=e.isIntersecting;schedule()}).observe(holder)
document.addEventListener('visibilitychange',schedule);addEventListener('pageshow',schedule)
size()
})()

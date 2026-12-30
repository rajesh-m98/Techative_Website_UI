(()=>{
const nav=document.querySelector('.nx-tabs'),tabs=[...nav.children],panels=[...document.querySelectorAll('.nx-slides article')]
const [prev,next,auto]=document.querySelectorAll('.walk-controls button')
let current=0,timer
function stop(){
 clearInterval(timer)
 timer=null
 auto.textContent='Play examples'
}
function select(i,manual=true){
 if(manual) stop()
 current=(i+tabs.length)%tabs.length
 if(manual&&walk.classList.contains('pinned')){
  const rect=walk.getBoundingClientRect()
  if(rect.top<=77&&rect.bottom>=innerHeight-1){
   step=current
   scrollTo({top:scrollY+rect.top-76+(rect.height-walk.firstElementChild.offsetHeight)*current/4,behavior:'instant'})
  }
 }
 nav.style.setProperty('--step',current)
 tabs.forEach((t,k)=>{
 t.setAttribute('aria-pressed',k===current)
 panels[k].inert=k!==current
 })
}
prev.onclick=()=>select(current-1)
next.onclick=()=>select(current+1)
auto.onclick=()=>{
 if(timer)return stop()
 auto.textContent='Pause'
 select(current+1,false)
 timer=setInterval(()=>select(current+1,false),6400)
}
tabs.forEach((t,i)=>{
 t.onclick=()=>select(i)
 t.onkeydown=e=>{
 if(!['ArrowLeft','ArrowRight'].includes(e.key))return
 e.preventDefault()
 select(i+(e.key==='ArrowRight'?1:-1))
 tabs[current].focus()
 }
})
const io=new IntersectionObserver(entries=>entries.forEach(e=>{
 e.target.classList.toggle("nx-active",e.isIntersecting)
 if(e.isIntersecting)e.target.classList.add('nx-visible')
 else if(e.target.contains(auto))stop()
}))
document.querySelectorAll('.nx').forEach(s=>io.observe(s))

const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const clamp=x=>Math.min(1,Math.max(0,x))
const story=document.querySelector('.service-story'),walk=nav.closest('.walk')
const cards=[...document.querySelectorAll('.terminal')].map(node=>[node,...node.dataset.pos.split(' ').map(Number)])
const wires=[...document.querySelectorAll('.wire')],rows=[...document.querySelectorAll('.service-list a')]
const chip=document.querySelector('.processor')
function assemble(p){
 const stage=Math.round(p*3)
 rows.forEach((a,i)=>a.classList.toggle('lit',stage===i))
 cards.forEach(([node,x,y,dx,dy,r],i)=>{
  const t=clamp((p*3-[0,0,.55,.55,1.45,2.2][i]+.2)/.91)
  const loose=1-t*t*(3-2*t)
  node.setAttribute('transform',`translate(${x+dx*loose} ${y+dy*loose}) rotate(${r*loose})`)
  node.lastElementChild.style.opacity=t
  const [base,line,pulse]=wires[i].children
  base.style.opacity=t
  line.style.strokeDashoffset=1-t
  pulse.style.opacity=clamp(5*t-4)
 })
 chip.style.transform='scale('+(.65+.35*clamp(p*3))+')'
}
let frame=0,progress=-1,step=-1
function update(){
 frame=0
 function position(el){
  const rect=el.getBoundingClientRect()
  if(el.classList.contains('pinned'))return clamp((76-rect.top)/(rect.height-el.firstElementChild.offsetHeight))
  return clamp((innerHeight-rect.top)/(innerHeight+rect.height))
 }
 if(story){
  const target=reduced.matches?1:position(story)
  progress=progress<0||Math.abs(target-progress)<.0005?target:progress+.14*(target-progress)
  assemble(progress)
  if(progress!==target)schedule()
 }
 walk.style.setProperty('--arrival',clamp((walk.getBoundingClientRect().top-95)/innerHeight))
 if(walk.classList.contains('pinned')){
  const i=Math.round(position(walk)*4)
  if(step!==i){step=i;select(i,false);stop()}
 }
}
function schedule(){if(!frame)frame=requestAnimationFrame(update)}
function setup(){
 if(story&&!rows.some(a=>a.classList.contains("lit")))assemble(0)
 for(const el of [story,walk]){
  if(!el)continue
  el.style.setProperty('--travel',el===walk?'200svh':'155svh')
  el.classList.add('pinned')
  const box=el.firstElementChild
  if(getComputedStyle(box).position!=='sticky'||[...box.children].some(child=>child.offsetTop+child.offsetHeight>box.clientHeight+1))el.classList.remove('pinned')
 }
 schedule()
}
setup()
document.fonts.ready.then(setup)
addEventListener('resize',setup)
addEventListener('scroll',schedule,{passive:true})
reduced.addEventListener('change',setup)
})()

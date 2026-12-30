(()=>{
 const $=(s,n=document)=>n.querySelector(s)
 const main=$('main[data-brief]'),hero=$('.pg-hero'),grid=$('.pg-grid',hero)
 if(!main||!grid)return
 const page=document.body.dataset.page,reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
 const [list,...copy]=JSON.parse(main.dataset.brief)
 const art=$('.cin-object',hero),wrap=$('.wrap',hero)
 const section=hero.nextElementSibling
 if(page==='contact'){
  const form=$('.cform'),lead=$('.lead',hero)
  lead.textContent='Call +91 97888 82076 or email info@techative.in for a free SAP Business One or Nexativ demo with our Chennai team.'
  $('.ct-grid').append(form)
  $('.film-panel',hero)?.remove()
 }
 if(!art){
  // Keep normal navigation and the contact form usable without WebGL.
  if(page==='clients'||page==='about'||page==='case-studies')grid.classList.add('feature-spread')
  return
 }
 grid.append(art)
 const more=document.createElement('section')
 more.className='brief-more'
 const rows=document.createElement('div');rows.className='wrap';more.append(rows)
 hero.after(more)
 for(const el of hero.querySelectorAll('.pstats,.cin-breakdown'))rows.append(el)
 if(!rows.children.length)more.remove()
 const track=document.createElement('div')
 track.className='brief-track'
 hero.before(track);track.append(hero)
 const caption=$('.cin-label',art)
 caption.remove()
 const strip=document.createElement('div')
 strip.className='brief-control'
 strip.innerHTML='<div class="brief-keys"></div><div class="brief-note"></div><a class="brief-skip"></a>'
 wrap.append(strip)
 const note=$('.brief-note',strip),skip=$('.brief-skip',strip)
 const target=page==='case-studies'?$('.filters'):page==='contact'?$('.ct-grid'):page==='clients'?$('.lw-grid'):page==='about'?$('.story-grid'):$('.art-grid')
 if(!target.id)target.id='overview'
 skip.href='#'+target.id
 skip.textContent=({'case-studies':'Browse all projects',clients:'See clients',about:'Our approach',contact:'Contact details'})[page]||'Read the study'
 skip.append(' ↓')
 if($('.story-link',hero))$('.story-link',hero).remove()
 let current=-1,distance=0,frame=0
 const buttons=list.split('|').map((s,i)=>{
  const b=document.createElement('button')
  b.innerHTML='<small>0'+(i+1)+'</small>'+s
  $('.brief-keys',strip).append(b)
  b.onclick=()=>{
   if(distance)scrollTo({top:scrollY+track.getBoundingClientRect().top+distance*[0,.5,.95][i],behavior:'instant'})
   show(i)
  }
  return b
 })
 function show(i){
  if(i===current)return
  current=i
  buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===i)))
  note.textContent=copy[i]
  if(!reduced)note.animate([{opacity:.3,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:370})
  hero.dispatchEvent(new CustomEvent('phasechange',{detail:i}))
  if(!distance)strip.style.setProperty('--travel',(i+1)/3)
 }
 const outline=[...main.querySelectorAll('.mx-outline a')]
 const headings=[...main.querySelectorAll('.art-grid .prose h2')]
 function reading(){
  if(!outline.length)return
  const mid=innerHeight*.5
  const points=headings.map(h=>h.getBoundingClientRect().top)
  const end=$('.art-grid .prose').getBoundingClientRect().bottom
  outline.forEach((a,i)=>{
   const ratio=Math.max(0,Math.min(1,(mid-points[i])/Math.max(1,(points[i+1]??end)-points[i])))
   a.style.setProperty('--read',ratio)
   if(ratio>0&&ratio<1)a.setAttribute('aria-current','location')
   else a.removeAttribute('aria-current')
  })
 }
 const tiles=[...main.querySelectorAll('.lw,.phil-grid>*,.rel,.ct-list>a,.prose h2,.tbl-wrap')]
 const reveal=new IntersectionObserver(entries=>entries.forEach(e=>{
  if(!e.isIntersecting)return
  const tile=e.target
  if(!reduced)tile.animate([{opacity:.45,translate:'0 20px'},{opacity:1,translate:'0 0'}],{duration:520,delay:Math.min(4,Math.floor(tile.getBoundingClientRect().left/220))*45,easing:'ease-out'})
  reveal.unobserve(tile)
 }),{rootMargin:'0px 0px -3%'})
 tiles.forEach(el=>reveal.observe(el))
 const filters=$('.filters')
 if(filters){
  const status=document.createElement('p');status.className='brief-total';status.setAttribute('role','status');filters.after(status)
  const update=()=>{
   const cards=[...document.querySelectorAll('#cs-list [data-cat]:not(.hide)')]
   status.textContent=cards.length+' '+(cards.length===1?'project':'projects')
   if(!reduced)cards.forEach((c,i)=>c.animate([{opacity:.3,transform:'translateY(10px)'},{opacity:1,transform:'none'}],{duration:350,delay:i*36}))
  }
  filters.addEventListener('click',update);update()
 }
 function read(){
  frame=0
  reading()
  if(!distance)return
  const p=Math.min(1,Math.max(0,-track.getBoundingClientRect().top/distance))
  strip.style.setProperty('--travel',.12+.88*p)
  show(p<.27?0:p<.71?1:2)
 }
 function size(){
  track.classList.remove('fixed-story')
  if(!reduced&&hero.offsetHeight<=innerHeight+1&&innerHeight>=610)track.classList.add('fixed-story')
  distance=track.offsetHeight-hero.offsetHeight
  read()
 }
 show(0);size()
 addEventListener('scroll',()=>{if(!frame)frame=requestAnimationFrame(read)},{passive:true})
 document.fonts.ready.then(size);addEventListener('resize',size)
})()

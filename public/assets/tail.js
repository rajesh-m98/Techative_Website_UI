(()=>{
const one=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s))
const clamp=n=>Math.max(0,Math.min(1,n))
const motion=matchMedia('(prefers-reduced-motion: no-preference)')
const glyph=id=>`<svg aria-hidden="true"><use href="#i-${id}"/></svg>`
const chart=(box,content,cls)=>`<svg class="${cls}" viewBox="0 0 ${box}" aria-hidden="true">${content}</svg>`

// Route only the sources used by the selected sample question.
const grid=one('.bot-grid'),sources=all('.srcs .src')
grid.insertAdjacentHTML('beforeend',chart('100 100',sources.map(()=>'<g><path pathLength="1"/><path/></g>').join(''),'routes'))
const routes=all('.routes g')
function routeLayout(){
 const r=grid.getBoundingClientRect(),chat=one('.chat').getBoundingClientRect()
 const lines=one('.routes')
 lines.setAttribute('viewBox',`0 0 ${r.width} ${r.height}`)
 sources.forEach((s,i)=>{
  const b=s.getBoundingClientRect(),x=b.right-r.left,y=b.top-r.top+b.height/2
  const end=chat.left-r.left,mid=(end+x)/2
  for(const path of routes[i].children)path.setAttribute('d',`M${x},${y} C${mid},${y} ${mid},64 ${end},64`)
 })
}
const mobileSources=document.createElement('div')
mobileSources.className='route-summary'
one('.prompts').after(mobileSources)
function routeState(){
 const names=sources.filter(s=>s.matches('.on,.done')).map(s=>s.textContent.trim())
 mobileSources.textContent=names.join('  ·  ')
 mobileSources.classList.toggle('ready',sources.some(s=>s.matches('.done')))
 sources.forEach((s,i)=>{
  routes[i].classList.toggle('moving',s.matches('.on,.done'))
  routes[i].classList.toggle('answered',s.matches('.done'))
 })
}
const sourceWatch=new MutationObserver(routeState)
sources.forEach(s=>sourceWatch.observe(s,{attributes:true,attributeFilter:['class']}))
new ResizeObserver(routeLayout).observe(grid)
routeState()

// Each client stays selected until the reader scrolls or chooses another logo.
const stories=one('#stories'),voices=one('#acc'),wrap=stories.querySelector('.wrap')
wrap.append(one('.flowlinks'))
const entries=Array.from(voices.children)
const choices=entries.map(el=>el.querySelector('button'))
const rail=document.createElement('div')
rail.className='voice-rail'
choices.forEach((button,i)=>{
 button.className='voice-key'
 button.querySelector('.vt').remove()
 button.setAttribute('aria-controls','voice-'+i)
 rail.append(button)
 const entry=entries[i]
 entry.id='voice-'+i
 entry.className='voice'
 entry.querySelector('.body').className='voice-body'
 entry.querySelector('.tmr').remove()
 entry.querySelector('.lg2').remove()
 entry.querySelector('.top').insertAdjacentHTML('afterbegin','<span class="voice-num">0'+(i+1)+' / 05</span>')
})
voices.before(rail)
let storyStep=-1
function showStory(n){
 entries.forEach((e,i)=>{
  e.inert=n!==i
  e.classList.toggle('now',n===i)
  choices[i].setAttribute('aria-pressed',n===i)
  choices[i].removeAttribute('aria-expanded')
 })
 rail.style.setProperty('--story',n)
}
choices.forEach((button,i)=>button.addEventListener('click',()=>{
 storyStep=i
 showStory(i)
 if(stories.classList.contains('hold')){
  const r=stories.getBoundingClientRect()
  scrollTo({top:scrollY+r.top-76+i*(r.height-wrap.offsetHeight)/4,behavior:'instant'})
 }
}))
showStory(0)

// A field of people builds alongside the existing daily user count.
const people=Array.from({length:60},(_,i)=>{
 const x=12+i%10*26,y=10+Math.floor(i/10)*26
 return `<g transform="translate(${x} ${y})"><circle r="4"/><path d="M-8 13Q-8 5 0 5T8 13Z"/></g>`
})
one('.b-award').insertAdjacentHTML('afterbegin',chart('260 160',people.join(''),'people'))
const crowd=all('.people g')

// A five-layer 3D drawing builds with the five delivery stages.
const layers=['target','play','layers','erp','loop'].map((id,i)=>{
 const y=220-i*40
 return `<g class="tier" transform="translate(0 ${y})"><g>
 <path d="M28 0L166 53L304 0V10L166 64L28 10Z" fill="#163b78" stroke="#4389ea"/>
 <path d="M28 0L166 -54L304 0L166 54Z" fill="url(#layerBlue)" stroke="#72d8ff" stroke-width="2"/>
 <path d="M48 0L166 -46L284 0L166 46Z" stroke="#b9efff" opacity=".5" fill="none" stroke-dasharray="3 5"/>
 <use href="#i-${id}" x="145" y="-22" width="42" height="42" fill="none" stroke="white" stroke-width="1.5"/>
 <path d="M284 8H350" stroke="#72d8ff" stroke-dasharray="3 4"/><text x="360" y="14" fill="white" font-size="18">0${i+1}</text>
 </g></g>`
})
one('.how-meter').insertAdjacentHTML('beforebegin',chart('400 300','<defs><linearGradient id="layerBlue"><stop stop-color="#1446a9"/><stop offset="1" stop-color="#249aef"/></linearGradient></defs>'+layers.join(''),'blueprint'))
const stageArt=one('.blueprint')
const side=one('.how-side')
const stageDock=document.createElement('div')
stageDock.className='stage-dock'
side.after(stageDock)
const tiers=all('.tier'),steps=all('.steps-list .step')

// FAQ chapter links follow the question being read.
const questions=all('#faqList details')
one('.faq-grid>div').insertAdjacentHTML('beforeend','<nav class="chapters" aria-label="Question topics">'+['SAP Business One','Warehouse integration','Nexativ AI'].map((t,i)=>`<button type="button"><span>0${i+1}</span>${t}${glyph('down')}</button>`).join('')+'</nav>')
const topics=all('.chapters button')
const chapterLines=questions.map((q,i)=>`<rect x="${14+i*39}" y="14" width="32" height="5" rx="2.5"/>`)
one('.chapters').insertAdjacentHTML('beforeend',chart('338 32',chapterLines.join(''),'reading-track'))
const segments=all('.reading-track rect')
const bookPage='<path d="M160 40Q102 13 24 25V137Q104 125 160 152Z" fill="url(#sheet)" stroke="#bfd3ec"/>'
const inkLines=[74,87,100,113].map((y,i)=>`<path d="M46 ${y}q35 -5 ${i===3?52:87} 4" stroke="#b1c9e6" stroke-width="4" stroke-linecap="round"/>`).join('')
one('.chapters').insertAdjacentHTML('beforeend',chart('320 176',`
 <defs><linearGradient id="sheet"><stop stop-color="#fff"/><stop offset=".87" stop-color="#f5faff"/><stop offset="1" stop-color="#d5e5fa"/></linearGradient></defs>
 <path d="M12 35Q90 21 160 51Q230 21 308 35V151Q239 138 160 165Q81 138 12 151Z" fill="#1a54bb"/>
 <path d="M18 30Q90 17 160 45Q230 17 302 30V144Q239 131 160 159Q81 131 18 144Z" fill="#b0cdf4"/>
 ${bookPage}${inkLines}
 <path d="M46 56q30 -4 54 0" stroke="#1766d3" stroke-width="7" stroke-linecap="round"/>
 <g transform="translate(320 0) scale(-1 1)">${bookPage}${inkLines}</g>
 <path d="M261 24V68L270 61L280 68V24Z" fill="#ff9047"/>
 <g class="leaf">${bookPage}${inkLines}</g>
 `,'handbook'))
const leaf=one('.leaf')
let lastRead=-1
topics.forEach((b,i)=>b.onclick=()=>{
 const item=questions[[0,3,5][i]]
 item.open=true
 item.scrollIntoView({behavior:motion.matches?'smooth':'instant',block:'center'})
 item.querySelector('summary').focus({preventScroll:true})
})
questions.forEach(item=>item.addEventListener('toggle',schedule))

// The sample workflow responds to the industry selected in the callback form.
const industry=one('#f-ind'),route=one('.demo-route')
const selectedWorkflow=document.createElement('small')
selectedWorkflow.className='selected-workflow'
selectedWorkflow.setAttribute('aria-live','polite')
industry.closest('.row2').after(selectedWorkflow)
const workflows={
 Retail:['Scan item','Apply offer','Post sale'],
 Manufacturing:['Check stock','Issue materials','Record output'],
 Apparel:['Select style','Check sizes','Find stock'],
 Trading:['Purchase cost','Add freight','Check margin'],
 Other:['Sales order','Delivery','Invoice']
}
function preview(){
 const key=industry.value||'Other'
 selectedWorkflow.textContent=industry.value?workflows[key].join(' → '):''
 const symbols={Retail:['box','cart','rupee'],Manufacturing:['box','layers','erp'],Apparel:['layers','target','pin'],Trading:['cart','box','trend'],Other:['cart','box','rupee']}
 route.innerHTML=workflows[key].map((name,i)=>`<span>${glyph(symbols[key][i])}${name}</span>`).join('')
 if(motion.matches)Array.from(route.children).forEach((el,i)=>el.animate([{opacity:.2,transform:'translateY(12px)'},{opacity:1,transform:'none'}],{duration:520,delay:i*110,fill:'backwards'}))
}
industry.addEventListener('change',preview)
preview()

// Return to the opening geometry at the foot of the page.
const footer=one('.ftr')
footer.querySelector('.ftr-bot').insertAdjacentHTML('beforebegin','<a href="#hero-h" class="return-home" aria-label="Back to top">'+chart('120 100',Array.from({length:4},(_,row)=>Array.from({length:7-row*2},(_,col)=>{
 const x=15+row*13+col*13,y=12+row*22
 return `<g transform="translate(${x} ${y})"><path d="M-12 0H12L0 20Z" transform="${col%2?'translate(0 20) rotate(180)':''}" fill="${row===3?'#ff9447':['#2e6cd7','#5ac7fa','#3088f6'][(col+row)%3]}"/></g>`
}).join('')).join(''),'seal')+'Back to top ↑</a>')
one('.return-home').onclick=e=>{e.preventDefault();scrollTo({top:0,behavior:motion.matches?'smooth':'instant'});one('header .logo').focus({preventScroll:true})}
const cornerObserver=new IntersectionObserver(items=>items.forEach(e=>e.target.classList.toggle('in-view',e.isIntersecting)))
all('#ai-demo,#how,#faq,#contact,.ftr').forEach(s=>cornerObserver.observe(s))
const facets=all('.seal g')
let frame=0
function schedule(){if(!frame)frame=requestAnimationFrame(paint)}
function setup(){
 if(innerWidth<=1024)stageDock.append(stageArt)
 else side.querySelector('.how-meter').before(stageArt)
 stories.classList.toggle('hold',motion.matches&&innerHeight>710)
 if(wrap.scrollHeight>innerHeight-74)stories.classList.remove('hold')
 routeLayout()
 schedule()
}
function paint(){
 frame=0
 if(grid.getBoundingClientRect().top>innerHeight)return
 const vh=innerHeight
 const progress=(el,start=.95,end=.35)=>motion.matches?clamp((vh*start-el.getBoundingClientRect().top)/(vh*(start-end))):1
 const sr=stories.getBoundingClientRect()
 if(stories.classList.contains('hold')){
  const n=Math.round(4*clamp((76-sr.top)/(sr.height-wrap.offsetHeight)))
  if(n!==storyStep){storyStep=n;showStory(n)}
 }
 const count=progress(one('.people'),.94,.32)
 crowd.forEach((el,i)=>el.style.opacity=.1+.9*clamp(count*8-i*.115))
 const n=steps.filter(s=>s.classList.contains('on')).length
 tiers.forEach((g,i)=>g.classList.toggle('built',i<Math.max(1,n)))
 const idx=questions.reduce((n,q,i)=>q.getBoundingClientRect().top<vh*.48?i:n,0)
 if(idx!==lastRead){
  if(lastRead>=0&&motion.matches&&innerWidth>1024){
   leaf.getAnimations().forEach(a=>a.cancel())
   leaf.animate([{transform:'perspective(520px) rotateY(180deg)',opacity:0},{opacity:1,offset:.18},{opacity:1,offset:.78},{transform:'perspective(520px) rotateY(0deg)',opacity:0}],{duration:570,direction:idx>lastRead?'normal':'reverse',easing:'ease-in-out'})
  }
  lastRead=idx
 }
 segments.forEach((s,i)=>s.classList.toggle('read',i<=idx))
 topics.forEach((t,i)=>t.classList.toggle('reading',i===(idx<3?0:idx<5?1:2)))
 const p=progress(route,.94,.47)
 grid.style.setProperty('--source-flow',progress(grid,.98,.4))
 route.style.setProperty('--joined',p)
 const f=progress(one('.return-home'),1,.83)
 facets.forEach((el,i)=>{
  const a=1-clamp(f*2-i/16)
  el.style.translate=(a*(i%2?-130:130))+'px '+(-a*(i%5)*10)+'px'
  el.style.opacity=1-a
 })
}
setup()
addEventListener('scroll',schedule,{passive:true})
addEventListener('resize',setup)
motion.addEventListener('change',setup)
document.fonts.ready.then(setup)
})()

(()=>{
const $=(s,n=document)=>n.querySelector(s),all=(s,n=document)=>[...n.querySelectorAll(s)],page=document.body.dataset.page,hero=$('.pg-hero'),reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
const panels={
products:[["chat", "Nexativ AI", "Ask a question about SAP data", "products/nexativ-ai"], ["pos", "Nexativ POS", "Bill and update stock at checkout", "products/nexativ-pos"], ["wms", "Nexativ WMS", "Track goods from receipt to dispatch", "services/wms-integration"], ["phone", "Nexativ App", "Check prices and availability on the go", "products/nexativ-app"], ["trend", "Nexativ BI", "Analyse sales, margins and stock", "services/power-bi"]],
about:[['pin','Based in Chennai','Working with businesses across India'],['users','Consultants and engineers','One team from discovery to launch'],['support','After go-live','Support for everyday operations']],
clients:[['pos','Retail','Checkout, promotions and replenishment','industries/retail-erp'],['layers','Apparel','Buyer orders and production tracking','industries/apparel-erp'],['box','Manufacturing','Material planning and quality checks','industries/manufacturing-erp']],
careers:[['users','Consulting','Map workflows with the people who use them'],['erp','Engineering','Connect SAP to the tools teams rely on'],['support','Support','Resolve issues across stores and warehouses']],
support:[['support','Client portal','Open or track a ticket','https://support.techative.in/'],['phone','Call us','+91 97888 82076','tel:+919788882076'],['mail','Email support','info@techative.in','mailto:info@techative.in']],
blog:[['box','01   Match item codes','Check how units and cartons are recorded'],['wms','02   Trace stock','Compare quantities across bins'],['loop','03   Test returns','Keep damaged goods out of saleable stock']],
'case-studies':[['pos','Checkout and billing','See how stores handled peak demand','insights/case-studies/kerala-electronics-retail-fast-pos'],['trend','Stock planning','Explore automated replenishment','insights/case-studies/karnataka-electronics-retail-rol-automation'],['layers','Production','Follow an apparel line','insights/case-studies/apparel-manufacturing-production-management']]
}
const linkBase=$('header .logo').getAttribute('href').replace('index.html','')
function panel(items){
 const el=document.createElement('div');el.className='film-panel'
 items.forEach(([icon,h,copy,href],i)=>{
 const row=document.createElement(href?'a':'div')
 if(href)row.href=href.includes(':')?href:linkBase+href+'/index.html'
 row.className='rowitem';row.style.setProperty('--delay',.18+i*.22+'s')
 row.innerHTML='<svg aria-hidden="true"><use href="#i-'+icon+'"/></svg><div><strong></strong><small></small></div><i></i>'+(href?'↗':'')
 $('strong',row).textContent=h;$('small',row).textContent=copy;el.append(row)
 })
 return el
}
if(panels[page]&&!hero.matches(".mx-hero")){
 let grid=$('.pg-grid',hero)
 if(!grid){
 grid=$('.wrap',hero);const col=document.createElement('div');col.append(...grid.children);grid.append(col)
 }
 grid.classList.add('feature-spread');grid.append(panel(panels[page]))
}
if($('.art-grid')){
 const grid=$('.pg-grid',hero),kpis=$('.kpi-row',grid)
 grid.classList.add('report-grid')
 if(kpis){
 kpis.classList.remove('rv')
 all('span',kpis).forEach((row,i)=>{row.style.setProperty('--delay',.25+i*.22+'s');const b=$('b',row);if(b)b.textContent=b.textContent.split(' · ')[0]})
 grid.append(kpis)
 }else grid.append(panel(all('.prose h2').slice(0,3).map((h,i)=>[['target','layers','trend'][i],h.textContent,'Chapter 0'+(i+1),'#'+h.id])))
 $('.art-grid').id='read'
 grid.firstElementChild.insertAdjacentHTML('beforeend','<a class="story-link" href="#read">Read the case study　↓</a>')
 all('.film-panel a',grid).forEach((a,i)=>a.href='#'+all('.prose h2')[i].id)
 $('.mx-outline').setAttribute('aria-label','Case study chapters')
}
if(page==='contact'){
 const box=$('.pg-grid>div')
 $('.lead',box).textContent='Tell us which part of your business you want to see in SAP. We’ll tailor the walkthrough to that task.'
 box.append(panel([['phone','Talk to a consultant','+91 97888 82076','tel:+919788882076'],['mail','Email us','info@techative.in','mailto:info@techative.in']]))
}
if(page==='blog')$('.lead',hero).textContent='Start with three checks to run before connecting a warehouse to SAP Business One.'
if(page==='products')$('.lead',hero).textContent='Connect checkout, warehouse operations, mobile stock checks, analytics and AI to SAP Business One.'
if(page==='clients'||page==='about'||page==='case-studies'){
 const stats=$('.pstats',hero)
 if(stats)stats.classList.add('report-stats')
}
if(hero){
 const progress=document.createElement('div');progress.className='cin-progress';document.body.append(progress)
 const chapters=all('.prose h2'),links=all('.mx-outline a')
 const art=$('.mx-art,.film-panel,.kpi-row,.cform',hero)
 let busy=false
 function render(){
 busy=false
 const y=scrollY,h=innerHeight
 progress.style.transform='scaleX('+Math.min(1,y/Math.max(1,document.documentElement.scrollHeight-h))+')'
 if(!reduced&&art&&!hero.matches(".mx-hero")&&y<hero.offsetHeight&&innerWidth>940){
 const amount=Math.min(1,y/h)
 art.style.translate='0 '+(-amount*70)+'px'
 art.style.rotate='y '+(-amount*12)+'deg'
 }
 if(chapters.length){
 const current=chapters.filter(h=>h.getBoundingClientRect().top<innerHeight*.5).length-1
 links.forEach((l,i)=>l.classList.toggle('reading',i===current))
 }
 }
 addEventListener('scroll',()=>{if(!busy){busy=true;requestAnimationFrame(render)}},{passive:true});render()
 if(art&&!reduced&&matchMedia('(pointer:fine)').matches){
 hero.onpointermove=e=>{
 const x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5
 art.style.transform='rotateX('+(-y*6)+'deg) rotateY('+(x*7)+'deg)'
 }
 hero.onpointerleave=()=>art.style.transform=''
 }
}
const details={
'apparel-erp':['A buyer orders one style in three sizes. The approved colour and size breakdown follows the order into production.','Record the roll issued to the cutting table. Each bundle keeps its link to the original lot.','Compare cut quantities with stitched output to see which line is waiting for work.','Scan the packed cartons against the order to catch missing sizes before shipment.'],
'retail-erp':['The cashier scans a shirt. The barcode identifies the correct size and selling price.','A promotion applies to this item. The cashier sees the discount before taking payment.','The completed bill records the payment and reduces available stock at this store.','With five left here and twelve at the other branch, the manager requests a transfer of three units.'],
'manufacturing-erp':['A new order calls for 40 units. The bill of materials tells the planner which components are needed.','The warehouse records the quantities issued, keeping each component tied to its production order.','Record the parts fitted to the assembly so the production team can compare actual usage with the plan.','Record the inspection result so accepted units can move to dispatch.'],
'wms-integration':['A delivery arrives. Scan the supplier barcode and compare the quantity against the purchase order.','Scan the destination bin so the next picker knows exactly where to go.','Check the picked item against the order before sealing the carton.','Confirm dispatch and update available stock in SAP Business One.'],
'power-bi':['Start with branch sales. Compare locations to find where revenue changed.','Check product margins to see whether discounts affected the result.','Look at stock age to identify items that have stopped moving.','Review unpaid invoices alongside collections to plan the next follow-up.'],
'sap-b1':['Record the quantity and price the customer agreed to. The warehouse can now see the order.','Compare available stock with committed quantities before promising a delivery date.','Confirm what left the warehouse and keep the delivery linked to the order.','Create the invoice from the delivery so finance can trace the balance back to the sale.'],
'nexativ-pos':['Read the item barcode to retrieve the right product and price.','Apply the active store promotion and show the customer their saving.','Record the payment against the bill before the next customer arrives.','Send the transaction to SAP Business One so stock and finance reflect the same sale.'],
'nexativ-ai':['A sales associate checks the Chennai store before promising a customer an item.','The assistant checks which locations the signed-in employee can access.','The result shows which branch has stock and how many units are available.','Review the branch breakdown before directing the customer to a store.'],
'chatbot-development':['A customer asks about stock availability in a chat.','Confirm the user can access the requested information before looking it up.','Read the permitted quantity from SAP Business One for the selected location.','Send the answer back in the conversation where the customer asked.'],
'nexativ-app':['Scan the barcode to look up a shirt.','Check its current price in SAP.','Select the size and colour your customer wants.','Find the closest branch with stock available.']
}
details['trading-erp']=['A customer orders three steel coils for ₹1,20,000. Reserve the coils against the sales order before promising dispatch.','The three coils cost ₹98,000. Comparing that with the selling price leaves ₹22,000 before freight.','Allocate ₹4,000 for freight. The remaining ₹18,000 represents 15% of the selling price.','Release the coils against the order and link the invoice to the delivery. Finance can trace the margin back to the shipment.']
details.support=['Note the SAP module, the action that failed and the exact error. Leave passwords and sensitive data out of the ticket.','The support team reviews the posting issue and assigns the request to a consultant.','The consultant checks the entry and tests the proposed correction before handing it back.','Repeat the posting and confirm the result. Use the ticket history to follow up if the issue returns.']
if(details[page]){
 const names={
 'manufacturing-erp':['Plan the assembly','Issue components','Fit the parts','Inspect the unit'],
 'apparel-erp':['Define the style','Cut the fabric','Stitch the bundle','Pack by size'],
 'trading-erp':['Reserve three coils','Match the purchase','Account for freight','Release the order'],
 'retail-erp':['Look up the item','Apply the offer','Post the sale','Replenish the store'],
 'wms-integration':['Receive the cartons','Assign bin B3','Pick against the order','Confirm dispatch'],
 'sap-b1':['Record the order','Reserve stock','Post the delivery','Raise the invoice'],
 'power-bi':['Compare sales','Check margins','Review ageing stock','Follow up on cash'],
 'nexativ-pos':['Scan the headphones','Apply 10% off','Collect ₹1,800','Update SAP'],
 "nexativ-app":['Identify the item','Check the price','Select the size','Find nearby stock'],
 'nexativ-ai':['Ask about stock','Check permissions','Read the balance','Compare branches'],
 'chatbot-development':['Receive a question','Verify access','Read SAP stock','Reply in chat'],
 support:['Report an issue','Assign the ticket','Test the correction','Confirm the fix']
 }
 const grid=$('.mx-grid'),art=$('.mx-art'),left=grid.firstElementChild
 const track=document.createElement('div'),story=document.createElement('div')
 track.className='chapter-track journey';hero.before(track);track.append(hero)
 const stats=$('.pstats',hero)
 if(stats){const section=document.createElement('div');section.className='journey-stats';track.after(section);const note=stats.nextElementSibling;section.append(stats);if(note?.matches("p.lead")){note.classList.add("wrap");section.append(note)};stats.classList.add('wrap')}
 const original=document.createElement('div');original.className='initial-copy';original.append(...left.children);left.append(original)
 story.className='stage-copy';left.classList.add('chapter-left');left.append(story)
 const buttons=all('.mx-rail button:not(.mx-toggle)'),toggle=$('.mx-toggle'),rail=$('.mx-rail')
 const more=document.createElement('button')
 more.className='journey-next';more.textContent='Skip walkthrough ↓'
 rail.after(more)
 const limit=n=>Math.min(1,Math.max(0,n))
 let selected=-2,frame=0,play=0,position=0,distance=0,manual=-1,stopped=reduced
 const progress=i=>.20+i*.226
 function controls(){
  toggle.textContent=play?'Ⅱ':'▶'
  toggle.setAttribute('aria-label',play?'Pause walkthrough':'Play walkthrough')
  hero.dispatchEvent(new CustomEvent('motionstate',{detail:stopped}))
 }
 function stop(){
  if(play){play=0;stopped=true;controls()}
 }
 function select(i){
  if(selected===i)return
  selected=i;manual=i
  original.inert=i>=0;story.inert=i<0
  if(i>=0){
   story.innerHTML='<div class="kicker">Example workflow　/　0'+(i+1)+'</div><h2></h2><p></p>'
   $('h2',story).textContent=names[page][i]
   $('p',story).textContent=details[page][i]
  }
  hero.runStage(i)
  track.classList.toggle('reading-step',i>=0)
 }
 function jump(i){
  stop();manual=i;position=progress(i)
  if(distance){
   scrollTo({top:scrollY+track.getBoundingClientRect().top+distance*progress(i),behavior:'instant'})
  }
  select(i)
 }
 buttons.forEach((button,i)=>{
  button.onclick=()=>jump(i)
  button.onkeydown=e=>{
   if(!['ArrowRight','ArrowLeft'].includes(e.key))return
   e.preventDefault()
   const n=(i+(e.key==='ArrowRight'?1:3))%4
   jump(n);buttons[n].focus({preventScroll:true})
  }
 })
 more.onclick=()=>{
  stop()
  const dest=track.nextElementSibling
  dest.setAttribute('tabindex','-1')
  dest.focus({preventScroll:true})
  dest.scrollIntoView({behavior:reduced?'instant':'smooth'})
 }
 toggle.onclick=()=>{
  if(play){stop();return}
  stopped=false
  if(position>.94)position=0
  play=performance.now()-position*21600;controls();schedule()
 }
 function schedule(){if(!frame)frame=requestAnimationFrame(update)}
 function update(now){
  frame=0
  const r=track.getBoundingClientRect()
  if(play){
   position=limit((now-play)/21600)
   if(distance)scrollTo({top:scrollY+r.top+distance*position,behavior:'instant'})
   if(position>=1)stop()
   else schedule()
  }else if(distance)position=limit(-r.top/distance)
  const idx=position<.105?-1:Math.min(3,Math.floor((position-.105)/.222))
  if(distance||play)select(idx)
  else select(manual)
  const pct=distance||play?position:manual<0?0:progress(manual)
  hero.dataset.travel=pct.toFixed(4)
  track.style.setProperty('--journey',pct)
  buttons.forEach((button,i)=>button.style.setProperty('--part',limit((pct-.105-i*.222)/.222)))
  track.classList.toggle('onscreen',r.bottom>90&&r.top<innerHeight)
 }
 function size(){
  track.classList.remove('pinned')
  if(!reduced&&hero.offsetHeight<=innerHeight+2&&innerHeight>=620)track.classList.add('pinned')
  distance=Math.max(0,track.offsetHeight-hero.offsetHeight)
  schedule()
 }
 for(const ev of ['wheel','touchstart','keydown'])addEventListener(ev,stop,{passive:true})
 if(reduced)toggle.hidden=true
 controls();select(-1);size()
 document.fonts.ready.then(size);addEventListener('load',size)
 addEventListener('resize',size);addEventListener('scroll',schedule,{passive:true})
}

// Each pair follows the capability list in reading order.
if(details[page] && $('.mx-chapters')){
 const examples={
 "manufacturing-erp":["layers Parts list|erp Job #1048","box Low stock|cart Purchase order","send Work issued|check Goods received","layers 100 kg input|box 3 kg scrap","rupee Labour + parts|target Unit cost","stamp QC passed|send Dispatch"],
 "apparel-erp":["layers Style A12|erp Cut plan","send 80 issued|box 76 returned","target Seam defect|pin Batch 24","layers 120 m roll|box 8 m left","layers Indigo|box S · M · L","rupee Order cost|trend Margin"],
 "retail-erp":["pos Till sale|erp SAP invoice","pin Store A · 5|send Transfer 3","stamp 10% offer|pos ₹1,800 paid","cart 100 ordered|rupee Rebate due","send Store B|pin Store A","box 50 on record|target 49 counted"],
 "trading-erp":["box 3 coils|stamp Reserved","cart Purchase|rupee ₹98,000","send ₹4,000 freight|trend 15% margin","send Delivery|erp Invoice"],
 "wms-integration":["erp SAP order|wms Pick list","target Barcode|pin Bin B3","layers Pick wave|send Dispatch","stamp Oldest lot|box First pick","box 48 counted|check 48 on record","wms Warehouse A|send 3PL partner"],
 "sap-b1":["users Sales team|erp Process map","layers Test order|check Go live","cart Purchase|stamp Approval","layers Old records|erp SAP data","erp Invoices|trend Sales report","users Finance role|shield Access rules"],
 "nexativ-pos":["pos Bill #1048|erp SAP invoice","target Scan item|pos Add to bill","pin Store A|box 5 available","stamp 10% offer|pos ₹1,800 paid","box 24 expected|target 23 counted","pos Till totals|trend Daily report"],
 "nexativ-app":["target Scan tag|rupee ₹2,000","layers Navy|box Size M","pin Chennai|box 8 available"],
 "nexativ-ai":["chat Stock check|box 24 units","chat Overdue bills|erp 3 invoices","loop Last order|cart New draft","phone Request|stamp Approved","users Sales role|shield Own branch","chat WhatsApp|erp SAP reply"],
 "chatbot-development":["chat Stock check|box 24 units","phone Request|stamp Approved","users User role|shield Access check"],
 "power-bi":["trend Sales|rupee Margin","erp SAP data|trend Report","box Stock age|target 90+ days","erp Invoices|rupee Cash due","loop Refresh|trend New totals","users Branch lead|shield Local sales"],
 support:["support Issue|erp Ticket #1048","erp Ticket #1048|check In review","phone Contact|users Consultant"]
 }[page]
 const panel=$('.mx-chapters'),head=$('.sec-h',panel),items=all('article',panel),keys=all('.mx-index button',panel)
 const diagram=document.createElement('div')
 diagram.className='transfer';diagram.setAttribute('aria-hidden','true');head.append(diagram)
 const node=s=>{
  const i=s.indexOf(' ')
  return '<span><svg viewBox="0 0 24 24"><use href="#i-'+s.slice(0,i)+'"/></svg>'+s.slice(i+1)+'</span>'
 }
 let active=-1,frame=0
 function activate(n){
  if(active===n)return
  active=n
  items.forEach((el,i)=>{
   el.classList.toggle('current',i===n)
   keys[i].classList.toggle('current',i===n)
   keys[i].setAttribute('aria-current',String(i===n))
  })
  const [a,b]=examples[n].split('|')
  const path=page==='power-bi'?['M0 41L25 19 50 29 76 11 100 16 130 4','M0 42H21V33H58V18H96V6H130','M0 5L32 15 65 31 98 36 130 42','M0 20L25 38 62 13 86 33 130 9','M0 38L30 33 60 32 60 17 100 16 130 6','M0 33L30 24 60 35 100 12 130 7'][n]:'M0 24H26C46 24 38 7 59 7H73C94 7 84 24 106 24H130'
  diagram.innerHTML=node(a)+'<svg class="signal" viewBox="0 0 130 48"><path d="'+path+'"/><path pathLength="1" d="'+path+'"/></svg>'+node(b)+'<small>Example · 0'+(n+1)+'</small>'
 }
 const sequences=all('.xsteps,.mods,.adv-grid,.rel-grid,.res-grid,.cta-band')
 function read(){
  frame=0
  const r=panel.getBoundingClientRect()
  if(r.bottom>0&&r.top<innerHeight){
   // Follow layout coordinates so entrance transforms never select the adjacent row.
   const mid=scrollY+(innerHeight+78)/2
   const n=items.findIndex(a=>{
    let bottom=a.offsetHeight
    for(let el=a;el;el=el.offsetParent)bottom+=el.offsetTop
    return bottom>mid
   })
   activate(n<0?items.length-1:n)
  }
  if(!reduced)for(const el of sequences){
   const rect=el.getBoundingClientRect()
   if(rect.top>innerHeight||rect.bottom<0)continue
   el.style.setProperty('--draw',Math.max(0,Math.min(1,(innerHeight-rect.top)/(innerHeight*.45))))
  }
 }
 const schedule=()=>{if(!frame)frame=requestAnimationFrame(read)}
 keys.forEach((key,i)=>key.addEventListener('click',()=>activate(i)))
 activate(0);read()
 addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule)
}

if(!reduced){
 let n=0
 all('.screen h1 span,.pg-hero h1').forEach(h=>{
 const label=h.textContent.trim();if(h.matches('h1'))h.setAttribute('aria-label',label);h.replaceChildren()
 for(const word of label.split(/\s+/)){
 const span=document.createElement('span');span.className='reel-word';if(h.matches('h1'))span.setAttribute('aria-hidden','true');span.style.setProperty('--d',n++*.075+'s')
 const i=document.createElement('i');i.textContent=word;span.append(i);h.append(span,' ')
 }
 })
 const io=new IntersectionObserver(es=>es.forEach(e=>{
 if(!e.isIntersecting)return
 e.target.animate([{opacity:0,transform:'perspective(1100px) translateY(34px) rotateX(-5deg)'},{opacity:1,transform:'none'}],{duration:1050,delay:80*(+e.target.dataset.cin||0),easing:'cubic-bezier(.16,.78,.22,1)',fill:'backwards'})
 io.unobserve(e.target)
 }))
 all('.adv-grid,.phil-grid,.lw-grid,.rel-grid,.cap-grid,.res-grid,.prose,.ct-list,.faq-list,.mods,.xsteps').forEach(g=>[...g.children].forEach((el,i)=>{el.dataset.cin=i%4;io.observe(el)}))
}
})()

(()=>{
const $=(s,el=document)=>el.querySelector(s), all=(s,el=document)=>Array.from(el.querySelectorAll(s))
const main=$('main'),page=document.body.dataset.page,hero=$('.pg-hero'),motion=matchMedia('(prefers-reduced-motion: reduce)')
const routes={
 'support':['chat','Get help with your SAP system','Open the client portal to submit a request or check a ticket. Follow a sample posting issue below.','Report|Assign|Resolve|Confirm','Capture the posting error.|Route the request to support.|Test the corrected entry.|Confirm the result.'],
 'trading-erp':['chart','Check the margin before dispatch','Follow a steel order through stock reservation, purchase costing, freight and dispatch in SAP Business One.','Reserve|Cost|Freight|Dispatch','Reserve three steel coils.|Compare sales with purchase cost.|Deduct the transport charge.|Release the shipment.'],
 'apparel-erp':['shirt','From fabric to finished garment.','Follow each buyer order through cutting, stitching, quality checks and dispatch in SAP Business One.','Style|Cutting|Stitching|Dispatch','Approve the colour and size matrix.|Issue fabric by roll and batch.|Track work in progress by line.|Match packed cartons to the buyer order.'],
 'retail-erp':['pos','Every counter. One inventory.','Follow a sale from the first scan to a stock transfer between stores.','Scan|Offer|Payment|Transfer','Identify the item and selling price.|Apply eligible promotions at checkout.|Post the invoice to SAP Business One.|Request stock from the other branch.'],
 'manufacturing-erp':['plant','From raw material to dispatch.','See how a production order connects material planning, assembly and inspection.','Plan|Issue|Build|Inspect','Calculate parts from the bill of materials.|Issue components to the production order.|Compare the assembly with the parts list.|Record quality checks before dispatch.'],
 'sap-b1':['network','One order across every team.','See how SAP Business One carries a customer order through sales, inventory, fulfilment and finance.','Sales|Inventory|Delivery|Finance','Confirm a sales order.|Check available quantities.|Record the goods leaving your warehouse.|Post the invoice to the ledger.'],
 'power-bi':['chart','See what changed. Find out why.','Explore sales, margins and stock across branches with Nexativ BI connected to SAP Business One.','Sales|Margins|Stock|Cash flow','Compare sales across locations.|Find items with shrinking margins.|Check stock by age and branch.|Track collections and overdue balances.'],
 'wms-integration':['plant','Every scan has a destination.','Nexativ WMS keeps warehouse movements and SAP inventory aligned, from the receiving dock to the dispatch bay.','Receive|Store|Pick|Ship','Scan incoming items against the order.|Confirm the bin and batch.|Validate quantities as you pick.|Update SAP when the shipment leaves.'],
 'nexativ-pos':['pos','Keep the queue moving.','Connect billing, promotions and stock to SAP Business One at every counter.','Scan|Discount|Collect|Sync','Add items to the bill.|Check eligible offers.|Record the customer payment.|Update SAP with the sale.'],
 'nexativ-ai':['chat','Ask your SAP data.','Check stock, look up orders and review approvals from the conversation you’re already in.','Ask|Check|Reply|Act','Ask for available stock.|Check access permissions.|Review the answer by branch.|Choose your next action.'],
 'chatbot-development':['chat','Connect chat to SAP.','Bring order enquiries, stock checks and approvals into the channels your team uses.','Message|Verify|Query|Reply','Receive a customer question.|Verify the user’s access.|Look up the authorised SAP record.|Respond in the original channel.'],
 'nexativ-app':['phone','Find the right size.','Check an item’s price, size and availability across branches from your phone.','Scan|Price|Size|Stock','Scan the barcode.|Check the current price.|Choose the right size.|Compare stock across branches.']
}
function diagram(kind){
 const line=(d,c='#87defd',w=2,cls='')=>`<path class="${cls}" d="${d}" stroke="${c}" stroke-width="${w}" fill="none"/>`
 const box=(x,y,w,h,r=8,fill='#102e51')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="#7fceff"/>`
 const label=(x,y,t)=>`<text x="${x}" y="${y}" fill="#bce6ff" font-size="12" font-family="monospace" text-anchor="middle">${t}</text>`
 const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
 const shirt='M194 43 Q240 76 286 43 L346 66 397 147 341 183 316 147 320 307 Q240 321 160 307 L164 147 139 183 83 147 134 66Z'
 const cube='<path fill="#225693" d="M-35 -17 0 -36 35 -17V22L0 41 -35 22Z"/><path fill="#66cffa" d="M-35 -17 0 -36 35 -17 0 2Z"/><path fill="#3783c4" d="M0 2 35 -17V22L0 41Z"/>'+line('M-35 -17 0 -36 35 -17V22L0 41 -35 22Z M-35 -17 0 2 35 -17 M0 2V41','#b2edff',1.5)+line('M-17 -26 17 -8V5','#ffaf67',7)
 const barcode=repeat(34,i=>line('M'+(174+4*i)+' 143v56','#bceaff',i%3+1))
 let art=''
 if(kind==='shirt')art=`<path d="${shirt}" fill="url(#fabric)"/><path d="${shirt}" fill="url(#weave)"/>`+line(shirt,'#94e1ff',2.4,'trace')+line('M188 46Q240 114 292 46M194 43Q240 101 286 43 M134 66Q174 98 164 147M346 66Q306 98 316 147 M90 137l56 36M390 137l-56 36 M160 296Q240 309 320 296 M262 129h37v39l-18 12-19-12Z','#caf4ff',1.8,'seam')+line('M158 330H322M160 325v10M320 325v10M62 44V308M56 44h12M56 308h12M240 18V327','#6c9cc2',1,'measure')+line('M280 145L357 91H442M166 236H92L44 200','#ffb363',1.4,'trace')+'<circle cx="280" cy="145" r="4" fill="#ffae5e"/><circle cx="166" cy="236" r="4" fill="#ffae5e"/>'+label(414,81,'01')+label(35,191,'02')
 if(kind==='shirt'){
 const pattern=art
 art='<g class="garment phase0">'+pattern+'</g>'
 const panel='M172 47Q240 109 308 47L329 60Q296 110 316 143L319 302Q240 315 161 302L164 143Q184 110 151 60Z'
 const sleeve='M128 63L73 86 33 160 93 190 120 148Q148 116 128 63Z'
 const fabric=d=>'<path d="'+d+'" fill="url(#fabric)" stroke="#a2e7ff" stroke-width="2"/><path d="'+d+'" fill="url(#weave)"/>'
 art+='<g class="garment phase1">'+fabric(panel)+'<g class="piece">'+fabric(sleeve)+'</g><g transform="translate(480 0) scale(-1 1)"><g class="piece">'+fabric(sleeve)+'</g></g>'+line('M143 34V322M337 34V322','#ffa05e',2,'seam')+label(85,245,'01')+label(240,190,'02')+label(395,245,'03')+'</g>'
 art+='<g class="garment phase2">'+pattern+line('M160 293Q240 306 320 293 M164 147Q175 100 134 66M316 147Q303 98 346 66','#ffb461',4,'seam')+'<g class="needle"><circle cx="164" cy="293" r="8" fill="#ff9635"/>'+line('M164 293l24 -60','#fff',3)+'</g></g>'
 art+='<g class="garment phase3"><g transform="translate(240 170) scale(3.3)">'+cube+'</g><g transform="translate(106 52) scale(.34)">'+fabric(shirt)+'</g><g transform="translate(170 132) scale(.55)">'+barcode+'</g><circle cx="344" cy="250" r="34" fill="#ff9a47"/>'+line('M329 249l11 12 20 -23','#092035',5)+'</g>'
 }
 if(kind==='plant')art=line('M34 237H443M34 272H443M78 272v43M405 272v43','#7ecaff',4)+repeat(12,i=>`<circle cx="${46+i*35}" cy="255" r="11" fill="#0f3156" stroke="#78cbff"/>`)+line('M150 234V70H330V234 M161 234V82H319V234','#699cc6',4)+box(214,71,52,38)+repeat(3,i=>`<g transform="translate(${-30+i*167} 192)"><g class="belt">${cube}</g></g>`)+line('M190 210 228 109H252L290 210','#ffa562',2,'seam')
 if(kind==='pos'||kind==='phone')art=box(133,22,214,300,22)+box(147,43,186,249,10,'#07192e')+label(240,87,kind==='pos'?'NEXATIV POS':'NEXATIV APP')+line('M170 111H310M170 230H310M220 306H260')+barcode+label(240,264,'ITEM   /   001')+line('M161 147H320','#ff9848',4,'laser')
 if(kind==='chart')art=repeat(5,i=>line('M45 '+(58+i*55)+'H436','#33557a',1))+repeat(9,i=>`<rect class="column" style="animation-delay:-${i*.31}s" x="${56+i*42}" y="${270-[76,118,98,178,122,168,148,201,184][i]}" width="24" height="${[76,118,98,178,122,168,148,201,184][i]}" rx="4" fill="url(#fabric)"/>`)+line('M55 214 106 171 152 182 193 126 232 154 283 82 317 109 360 49 408 68','#ffae64',4,'trace')+label(240,310,'ILLUSTRATIVE DATA')
 if(kind==='network')art=repeat(6,i=>`<g transform="rotate(${60*i} 240 174)">${line('M240 174V56','#73ceff',2,'seam')}<g transform="translate(240 52) scale(.55) rotate(${-60*i})">${cube}</g></g>`)+`<g transform="translate(240 174) scale(1.35)">${cube}</g>`
 if(kind==='chat')art=box(52,48,280,65,20)+label(192,86,'Stock at the Chennai store?')+'<g class="reply">'+box(139,139,280,95,20,'#195786')+label(279,180,'24 units available')+label(279,204,'Updated just now')+'</g>'+label(240,295,'EXAMPLE CONVERSATION')
 return `<svg class="schematic" viewBox="0 0 480 350" aria-hidden="true"><defs><linearGradient id="fabric" x2=".85" y2="1"><stop stop-color="#98eeff"/><stop offset=".36" stop-color="#3389cf"/><stop offset="1" stop-color="#123361"/></linearGradient><pattern id="weave" width="5" height="5" patternUnits="userSpaceOnUse"><path d="M0 5L5 0" stroke="#fff" opacity=".19"/></pattern></defs>${art}</svg>`
}
const data=routes[page]
if(data){
 const [kind,h,desc,names,captions]=data,steps=names.split('|'),copy=captions.split('|')
 const wrap=$('.wrap',hero),intro=$('.pg-grid>div',wrap)||wrap
 const title=$('h1',hero),lead=$('.lead',hero)
 title.textContent=h;lead.textContent=desc
 const grid=document.createElement('div');grid.className='mx-grid'
 const left=document.createElement('div')
 left.append(...intro.children)
 grid.append(left)
 const right=document.createElement('div');right.className='mx-art'
 right.innerHTML=diagram(kind)+'<div class="mx-caption"></div>'
 grid.append(right)
 $('.pg-grid',wrap)?.remove()
 wrap.prepend(grid)
 const rail=document.createElement('div');rail.className='mx-rail'
 rail.innerHTML=steps.map((s,i)=>`<button><small>0${i+1}</small>${s}</button>`).join('')+'<button class="mx-toggle"></button>'
 grid.after(rail)
 hero.runStage=i=>{
 const n=Math.max(0,i)
 right.dataset.phase=n
 $('.mx-caption',right).textContent=copy[n]
 all('button:not(.mx-toggle)',rail).forEach((btn,j)=>btn.setAttribute('aria-pressed',j===n))
 hero.dispatchEvent(new CustomEvent('phasechange',{detail:n}))
 }
 hero.runStage(0)
  hero.classList.add('mx-hero')
 if(page.startsWith('nexativ-')){
 hero.classList.add('product-stage')
 const logo=document.createElement('img')
 logo.className='mx-brand';logo.alt=page.replace('-',' ')
 logo.src='../../assets/nexativ/'+(page==='nexativ-app'?'nexativ-logo':page)+'_on-dark.png'
 $('.eyebrow',left)?.replaceWith(logo)
 }
 if(['sap-b1','power-bi','wms-integration','chatbot-development'].includes(page))hero.classList.add('service-stage')
 const points=$('.pp-grid,.feat-grid,.cap-grid',main)
 if(points){
 const holder=points.parentElement
 holder.classList.add('mx-chapters')
 if(!$('.sec-h',holder))holder.insertAdjacentHTML('afterbegin','<div class="sec-h"><span class="eyebrow">Capabilities</span><h2>How your team uses it</h2></div>')
 const head=$('.sec-h',holder)
 head.insertAdjacentHTML('beforeend','<div class="mx-index"></div>')
 all('article',points).forEach((a,i)=>{
 const btn=document.createElement('button');btn.textContent=String(i+1).padStart(2,'0');btn.setAttribute('aria-label',btn.textContent+' '+$('h3,h2',a).textContent)
 $('.mx-index',head).append(btn)
 btn.onclick=()=>a.scrollIntoView({block:'center',behavior:motion.matches?'instant':'smooth'})

 })
 }
}
if(hero&&!data){
 const casePage=$('.art-grid')
 if(casePage){
 const aside=$('.aside'),nav=document.createElement('nav');nav.className='mx-outline'
 all('.prose h2').forEach((h,i)=>{h.id=h.id||'chapter-'+i;const link=document.createElement('a');link.href='#'+h.id;link.textContent=h.textContent;nav.append(link)})
 aside.prepend(nav)
 }
 if(page==='contact'){
 const grid=$('.ct-grid'),form=$('form',grid)
 $('.pg-hero .wrap').append(form)
 }
 if(false){
 $('.wrap',hero).insertAdjacentHTML('beforeend','<div class="mx-orbit">'+diagram('network')+'</div>')
 }
}
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('arrived');observer.unobserve(e.target)}}),{rootMargin:'0px 0px -5%'})
all('.mx-sectors a,.mx-deck,.adv-grid,.cta-band,.prose h2,.tq,.mx-chapters article,.mx-outline,.art-grid .aside,.phil-grid,.mods,.ct-grid,.rel-grid,.xsteps,.lw-grid').forEach(el=>{el.classList.add('mx-reveal');observer.observe(el)})

})();
(()=>{
const hero=document.querySelector('.hero'),svg=document.querySelector('#keys')
if(!svg)return
const gradients={
 graphite:['#98adc6','#627890','#3c526f','#26374e','#14243a'],
 dusk:['#667d99','#405671','#2c3d56','#182c46','#101927'],
 blue:['#8ae7ff','#4dbdff','#228eee','#1269cc','#16428f'],
 amber:['#ffe4b3','#ffa257','#fa8036','#ef661f','#d6520b'],
 edge:['#eeffff','#91afc7','#344459','#152436','#06101c'],
 brass:['#ffd590','#ea7e29','#bf4e0c','#9c3707','#471a06'],
 azure:['#85dcff','#268ddd','#0c58af','#09377d','#08225a']
}
const icons={
'1,2':'M0 -21 21 -10 0 1 -21 -10Z M-21 0 0 11 21 0 M-21 10 0 21 21 10',
'0,1':'M-19 17V-7L0 -18 19 -7V17H-19 M-11 17V-3H11V17 M-10 4H10M-10 11H10',
'2,3':'M-17 17V3H-11V17Z M-3 17V-6H3V17Z M11 17V-17H17V17Z',
'2,1':'M-8 -21H8Q12 -21 12 -17V17Q12 21 8 21H-8Q-12 21 -12 17V-17Q-12 -21 -8 -21 M-2 14H2',
'1,4':'M-12 -14H12Q19 -14 19 -7V5Q19 12 12 12H-3L-13 19V12Q-19 12 -19 5V-7Q-19 -14 -12 -14Z M-8 -1h.2M0 -1h.2M8 -1h.2',
'1,0':'M-17 5V0A17 17 0 0 1 17 0V9Q17 18 5 18H1M-17 0H-10V11H-17ZM17 0H10V11H17Z',
'0,3':'M-17 -16H17V6H-17Z M0 6V15 M-11 16H11 M-8 -7H8',
'2,5':'M0 -20 18 -10 0 0 -18 -10Z M-18 -10V10L0 20 18 10V-10 M0 0V20'
}
svg.innerHTML='<defs>'+Object.entries(gradients).map(([name,colors])=>'<linearGradient id="'+name+'" x2=".23" y2="1">'+colors.map((v,i)=>'<stop offset="'+[0,.18,.47,.84,1][i]+'" stop-color="'+v+'"/>').join('')+'</linearGradient>').join('')+
`<linearGradient id="glaze" x2=".16" y2="1"><stop stop-color="#fff" stop-opacity=".25"/><stop offset=".35" stop-color="#fff" stop-opacity="0"/><stop offset=".8" stop-color="#fff" stop-opacity=".04"/><stop offset="1" stop-opacity=".17"/></linearGradient>
<path id="keycap" d="M-47 -68Q-47 -85 -32 -76L82 -8Q96 0 82 8L-32 76Q-47 85 -47 68Z"/>
</defs><g id="keyboard" transform="translate(54 54) rotate(-9 225 180) skewX(-4)"></g>`
const board=svg.querySelector('#keyboard'),keys=[]
for(let r=-2;r<=7;r++)for(let c=-1;c<5;c++){
 const flip=(r+c)%2===0?1:-1,x=c*150+(flip===1?50:100),y=r*90,id=[c,r].join(),icon=icons[id],hot=id==='1,2',cool=id==='1,4',color=hot?'amber':cool?'blue':r<=1&&c>0?'graphite':'dusk',edge=hot?'brass':cool?'azure':'edge'
 const g=document.createElementNS(svg.namespaceURI,'g')
 g.setAttribute('transform','translate('+x+' '+y+')')
 const use=(fill,dy,scale=1)=>'<use href="#keycap" transform="translate(0 '+dy+') scale('+scale+')" fill="'+fill+'"/>'
 g.innerHTML=`<g class="tile"><g transform="scale(${flip} 1)">
 ${use('#01050c',16,1.035)}${use('url(#'+edge+')',13)}${use('url(#'+edge+')',7)}${use('url(#'+edge+')',2)}
 <use href="#keycap" fill="url(#${color})" stroke="url(#${edge})" stroke-width="3"/>
 <use href="#keycap" transform="scale(.964)" fill="url(#glaze)" stroke="#fff" stroke-opacity=".14" stroke-width="1.5"/>
 </g>${icon?`<path d="${icon}" stroke="${hot?'#202b3c':'#e4f1ff'}" stroke-width="3.6" fill="none" stroke-linejoin="round" stroke-linecap="round" style="filter:drop-shadow(0px 2px 1px #0008)"/>`:''}</g>`
 board.append(g)
 keys.push({el:g.firstChild,x,y,lift:hot?13:cool?7:0})
}
let frame
const reduced=matchMedia('(prefers-reduced-motion:reduce)')
function draw(e){
 const pt=e&&new DOMPoint(e.clientX,e.clientY).matrixTransform(board.getScreenCTM().inverse())
 for(const k of keys){
 const f=pt?Math.max(0,1-Math.hypot(k.x-pt.x,k.y-pt.y)/176)**1.45:0
 if(k.last===f)continue
 k.last=f
 k.el.style.transform='translateY('+(-k.lift-(reduced.matches?0:f*23))+'px)'
 k.el.style.filter=f?'brightness('+(1+f*.65)+')':''
 }
}
function update(e){cancelAnimationFrame(frame);frame=requestAnimationFrame(()=>draw(e))}
hero.addEventListener('pointermove',update)
hero.addEventListener('pointerdown',update)
for(const type of ['pointerleave','pointercancel','pointerup'])hero.addEventListener(type,e=>{if(type!=='pointerup'||e.pointerType!=='mouse')update(null)})
draw()
})()

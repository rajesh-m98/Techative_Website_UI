(()=>{
const curtain=document.getElementById('curtain')
if(matchMedia('(prefers-reduced-motion: reduce)').matches)return
const clear=()=>{curtain.className='';document.documentElement.style.removeProperty('--departing')}
const arrive=()=>{curtain.className='unfolding';setTimeout(clear,920)}
if(curtain.className==='unfolding')setTimeout(clear,920)
window.addEventListener('pageshow',e=>{if(e.persisted)arrive()})
let navigating=false
addEventListener('pagehide',()=>{navigating=false;clear()})
document.addEventListener('click',e=>{
 const a=e.target.closest('a[href]')
 if(e.defaultPrevented||!a||a.target||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button||a.hasAttribute('download')||a.protocol!==location.protocol||a.host!==location.host||a.pathname===location.pathname||!a.pathname.endsWith('/index.html'))return
 e.preventDefault()
 if(navigating)return
 navigating=true;curtain.className='closing'
 const main=document.querySelector('main')
 main.animate([{opacity:1},{opacity:.62}],{duration:620,easing:'ease-in-out'})
 setTimeout(()=>{
 try{sessionStorage.setItem('techative-arrival',a.pathname)}catch{}
 location.assign(a.href)
 setTimeout(()=>{navigating=false;clear()},2000)
 },675)
})
const observer=new IntersectionObserver(entries=>{
 for(const e of entries){
 if(!e.isIntersecting)continue
 const section=e.target
 observer.unobserve(section)
 section.animate([{clipPath:'inset(0 3% 0 3% round 42px)',transform:'translateY(44px)'},{clipPath:'inset(0 0 0 0 round 0px)',transform:'translateY(0px)'}],{duration:1180,easing:'cubic-bezier(.16,.84,.18,1)'})
 }
},{rootMargin:'0px 0px -3%'})
document.querySelectorAll('main>section:not(.pg-hero,.film,.nx,.prob,.how),.prose .tbl-wrap,.prose blockquote').forEach(s=>observer.observe(s))
})()

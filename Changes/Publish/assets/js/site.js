/* Techative site · shared script for subpages (draft 5) */
(()=>{
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- header: mega menus + mobile drawer ---------- */
const hdr=$('#hdr');
const navLis=$$('#nav > li').filter(li=>li.querySelector('.mega'));
let closeT,openedAt=0;
function openMenu(li){navLis.forEach(x=>{const on=x===li;if(on&&!x.classList.contains('on'))openedAt=performance.now();x.classList.toggle('on',on);$('.nav-btn',x).setAttribute('aria-expanded',on)});hdr.classList.toggle('open',!!li)}
navLis.forEach(li=>{
  li.addEventListener('mouseenter',()=>{clearTimeout(closeT);openMenu(li)});
  li.addEventListener('mouseleave',()=>{closeT=setTimeout(()=>openMenu(null),160)});
  $('.nav-btn',li).addEventListener('click',()=>openMenu(li.classList.contains('on')&&performance.now()-openedAt>400?null:li));
  li.addEventListener('focusout',e=>{if(!li.contains(e.relatedTarget))openMenu(null)});
});
addEventListener('keydown',e=>{if(e.key==='Escape')openMenu(null)});
$$('.mega a').forEach(a=>a.addEventListener('click',()=>openMenu(null)));
const mb=$('#menuBtn'),dr=$('#drawer');
if(mb&&dr){
  mb.addEventListener('click',()=>{const o=dr.classList.toggle('open');mb.setAttribute('aria-expanded',o);hdr.classList.toggle('open',o)});
  $$('a',dr).forEach(a=>a.addEventListener('click',()=>{dr.classList.remove('open');mb.setAttribute('aria-expanded','false');hdr.classList.remove('open')}));
}

/* ---------- split headings ---------- */
$$('.split').forEach(el=>{
  let i=0;el.setAttribute('aria-label',el.textContent.replace(/\s+/g,' ').trim());
  const walk=n=>[...n.childNodes].forEach(c=>{
    if(c.nodeType===3){const f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(t=>{if(!t)return;if(/^\s+$/.test(t)){f.appendChild(document.createTextNode(t));return}
      const w=document.createElement('span');w.className='w';w.setAttribute('aria-hidden','true');const s=document.createElement('span');s.style.setProperty('--i',i++);s.textContent=t;w.appendChild(s);f.appendChild(w)});c.replaceWith(f)}
    else if(c.nodeType===1)walk(c)});
  walk(el);
});

/* ---------- reveal + count-up ---------- */
function countUp(el){const to=parseFloat(el.dataset.to),dec=(el.dataset.to.split('.')[1]||'').length;if(reduce)return;const t0=performance.now(),d=1500;
  const f=t=>{const p=Math.min(1,(t-t0)/d);el.textContent=(to*(1-Math.pow(1-p,3))).toFixed(dec);if(p<1)requestAnimationFrame(f)};el.textContent=(0).toFixed(dec);requestAnimationFrame(f)}
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;e.target.classList.add('in');io.unobserve(e.target);$$('.count',e.target).forEach(countUp)}),{threshold:.12,rootMargin:'0px 0px -40px'});
$$('.rv,.split,.pstats,.res').forEach(el=>io.observe(el));
/* stagger grids */
$$('[data-stagger]').forEach(g=>[...g.children].forEach((c,i)=>{c.classList.add('rv');c.style.transitionDelay=(i%6*0.07)+'s';io.observe(c)}));

/* ---------- process steps: the line fills while the section crosses the screen ---------- */
const steps=$$('.xsteps');
function stepScroll(){steps.forEach(s=>{const r=s.getBoundingClientRect(),vh=innerHeight;const p=Math.max(0,Math.min(1,(vh*.8-r.top)/(vh*.55)));s.style.setProperty('--sp',reduce?1:p.toFixed(3));
  const items=$$('.xstep',s);items.forEach((it,i)=>it.classList.toggle('on',reduce||p>=i/(items.length-1)-0.02))})}

/* ---------- scroll progress + header ---------- */
const prog=$('#progress');
function onScroll(){hdr.classList.toggle('scrolled',scrollY>20);const h=document.documentElement.scrollHeight-innerHeight;if(prog)prog.style.setProperty('--sp',h>0?scrollY/h:0);stepScroll()}
let tk=false;addEventListener('scroll',()=>{if(!tk){tk=true;requestAnimationFrame(()=>{tk=false;onScroll()})}},{passive:true});
addEventListener('resize',onScroll);onScroll();

/* ---------- filters (case studies) ---------- */
$$('.filters').forEach(f=>{const list=$(f.dataset.for);if(!list)return;
  $$('button',f).forEach(b=>b.addEventListener('click',()=>{$$('button',f).forEach(x=>x.setAttribute('aria-pressed',x===b));const k=b.dataset.f;
    $$('[data-cat]',list).forEach(c=>c.classList.toggle('hide',k!=='all'&&!c.dataset.cat.split(' ').includes(k)))}))});

/* ---------- contact form (draft: nothing is sent) ---------- */
$$('form.cform').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();if(!f.reportValidity())return;f.classList.add('done');const s=$('.sent',f);if(s)s.focus()}));
})();

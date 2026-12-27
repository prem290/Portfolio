'use strict';
const $=selector=>document.querySelector(selector);
const icon=name=>`<svg class="icon" aria-hidden="true"><use href="#${name}"/></svg>`;
const themeButton=$('.theme');
function themeLabel(){
  const dark=document.documentElement.dataset.theme==='dark';
  themeButton.innerHTML=icon(dark?'sun':'moon');
  themeButton.setAttribute('aria-label',dark?'Switch to light mode':'Switch to dark mode');
}
themeLabel();
themeButton.addEventListener('click',()=>{
  const root=document.documentElement;
  root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';
  try{localStorage.setItem('prem-theme',root.dataset.theme)}catch{}
  themeLabel();
});

const menuButton=$('.menu'),nav=$('#nav');
function showMenu(open){
  nav.classList.toggle('open',open);
  menuButton.setAttribute('aria-expanded',String(open));
  menuButton.setAttribute('aria-label',open?'Close navigation':'Open navigation');
  menuButton.innerHTML=icon(open?'close':'menu');
}
menuButton.onclick=(event)=>{
  const open=!nav.classList.contains('open');
  showMenu(open);
  if(open&&event.detail===0)nav.querySelector('a').focus();
};
document.addEventListener('click',event=>{
  if(nav.classList.contains('open')&&!event.composedPath().includes(menuButton))showMenu(false);
});
document.addEventListener('keydown',event=>{
  if(event.key==='Escape'&&nav.classList.contains('open')){
    showMenu(false);
    menuButton.focus();
  }
});
document.addEventListener('focusin',event=>{
  if(nav.classList.contains('open')&&!nav.contains(event.target)&&!menuButton.contains(event.target))showMenu(false);
});
const desktop=matchMedia('(min-width:761px)');
desktop.onchange=()=>showMenu(false);
const links=[...nav.querySelectorAll('a')];
const sections=links.map(a=>$(a.hash));
let frame;
function reflectSection(){
  frame=null;
  const edge=$('header').offsetHeight+Math.min(innerHeight*.22,160);
  const end=window.scrollY+innerHeight>=document.documentElement.scrollHeight-4;
  const index=end?links.length-1:Math.max(0,sections.findLastIndex(s=>s.getBoundingClientRect().top<=edge));
  links.forEach((a,i)=>{
    if(i===index)a.setAttribute('aria-current','location');
    else a.removeAttribute('aria-current');
  });
}
function scheduleUpdate(){if(!frame)frame=requestAnimationFrame(reflectSection)}
addEventListener('scroll',scheduleUpdate,{passive:true});
addEventListener('resize',scheduleUpdate);
addEventListener('load',scheduleUpdate);
document.querySelectorAll('details').forEach(detail=>detail.addEventListener('toggle',scheduleUpdate));

const tags=p=>`<div class="tags">${p.tech.map(s=>'<span>'+s+'</span>').join('')}</div>`;
const repo=(p,style,label)=>`<a class="${style}" href="https://github.com/prem290/${p.repo}" target="_blank" rel="noopener" aria-label="${label} for ${p.name}">${icon('github')}${label}</a>`;
$('#cards').innerHTML=projects.map((p,i)=>`
  <article class="card">
    <button class="cover" data-detail="${i}" aria-label="Explore ${p.name}">${artwork(i,'thumb')}</button>
    <h3>${p.name}</h3>
    <p>${p.summary}</p>
    ${tags(p)}
    <div class="card-actions">
      <button class="text-link" data-detail="${i}" aria-label="View details for ${p.name}">View details</button>
      ${repo(p,'text-link','Source code')}
    </div>
  </article>`).join('');
const dialog=$('#project');
function openProject(i){
  const p=projects[i];
  $('#project-title').textContent=p.name;
  $('#project-body').innerHTML=`
    <div class="cover">${artwork(i,'detail')}</div>
    <div class="detail">
      <small>Interface illustration with sample data</small>
      <p>${p.blurb}</p>
      ${tags(p)}
      <h3>My work</h3>
      <p>${p.build}</p>
      <h3>${p.prompt}</h3>
      <div class="steps">
        <div class="step-tabs" role="group" aria-label="${p.prompt}">
          ${p.steps.map(([label])=>`<button>${label}</button>`).join('')}
        </div>
        <div id="explanation" aria-live="polite"></div>
      </div>
      ${repo(p,'btn primary','View on GitHub')}
    </div>`;
  const buttons=[...dialog.querySelectorAll('.step-tabs button')];
  function select(step){
    buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(step===j)));
    if(p.spots){
      const spots=p.spots.filter(s=>step===0||(step===1?s[2]==='Available':s[3]));
      $('#explanation').innerHTML=`<ul class="spots">${spots.map(([name,distance,status,ev])=>`<li><strong>${name}</strong><span>${distance} · ${status}${ev?' · EV':''}</span></li>`).join('')}</ul>`;
    }else{
      $('#explanation').innerHTML=`<p>${p.steps[step][1]}</p>`;
    }
  }
  buttons.forEach((b,j)=>b.onclick=()=>select(j));
  select(0);
  dialog.showModal();
  $('#project-body').scrollTop=0;
}
document.querySelectorAll('[data-detail]').forEach(b=>{
  b.setAttribute('aria-haspopup','dialog');
  b.onclick=()=>openProject(Number(b.dataset.detail));
});
dialog.addEventListener('click',event=>{
  if(event.target!==dialog)return;
  const r=dialog.getBoundingClientRect();
  if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close();
});
let clearMessage;
$('#copy-email').addEventListener('click',async()=>{
  const link=$('.email a');
  try{
    await navigator.clipboard.writeText(link.textContent);
    $('#copied').textContent='Email copied';
    $('#copy-email').innerHTML=icon('check');
  }catch{
    const range=document.createRange();
    range.selectNodeContents(link);
    const selection=window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    $('#copied').textContent='Email selected. Use Copy to save it.';
  }
  clearTimeout(clearMessage);
  clearMessage=setTimeout(()=>{
    $('#copied').textContent='';
    $('#copy-email').innerHTML=icon('copy');
  },3200);
});

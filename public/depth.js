'use strict';
(() => {
  const art=document.querySelector('.art');
  const scene=art.querySelector('.scene');
  const root=document.documentElement;
  const toggle=art.querySelector('.motion');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const touch=matchMedia('(hover: none), (pointer: coarse)');
  const dialog=document.querySelector('#project');
  const {PI,sin,cos,abs,min,max,exp}=Math;
  const clamp=(v,limit=1)=>max(-limit,min(v,limit));
  const round=n=>+n.toFixed(2);
  const track=side=>{
    const g=art.querySelector('.track.'+side);
    return {g,paths:[...g.querySelectorAll('path')],beads:g.querySelector('.satellites')};
  };
  const front=track('front'),back=track('back');
  const meridians=scene.querySelector('.meridians'),latitudes=scene.querySelector('.latitudes');
  const beads=[11.5,9,7.2].map((r,i)=>{
    const node=document.createElementNS('http://www.w3.org/2000/svg','g');
    node.innerHTML=`<circle cy="1.6" r="${r+.4}" fill="#113c94" opacity=".22"/><circle r="${r}" fill="url(#${i===1?'silver':'blue'}-glass)"/><ellipse cx="${-r*.33}" cy="${-r*.48}" rx="${r*.24}" ry="${r*.12}" fill="#fff" opacity=".9" transform="rotate(-26)"/>`;
    return node;
  });
  const tiles=[...art.querySelectorAll('.tech')];
  for(const tile of tiles){
    const sides=document.createDocumentFragment();
    for(let z=-7;z<4;z++){
      const layer=document.createElement('span');
      layer.className='side';
      layer.style.setProperty('--z',z+'px');
      sides.append(layer);
    }
    tile.prepend(sides);
  }
  let latitude='';
  for(let i=-4;i<=4;i++){
    const a=PI*i/10,h=round(214*sin(a)),w=round(214*cos(a));
    latitude+=`M-${w} ${h}Q0 ${round(h+27*cos(a))} ${w} ${h}`;
  }
  latitudes.setAttribute('d',latitude);
  let heroVisible=false,paused=false,enabled=false;
  let clock=0,spin=0,speed=0,drag=null,px=0,py=0,tx=0,ty=0,scroll=0;
  let last=0,queued=0,gridTime=-1;
  try{paused=localStorage.getItem('prem-motion')==='off'}catch{}
  // Project a circular orbit from a camera at z=1660. The far semicircle
  // passes behind the globe and the near semicircle in front of the portrait.
  function drawHero(dt){
    const ease=1-exp(-dt*6.6);
    px+=(tx-px)*ease;py+=(ty-py)*ease;
    if(!drag){
      spin+=speed*dt;
      speed*=exp(-dt*3.8);
    }
    const flow=clock*.43+spin+scroll*.86;
    const roll=-30+sin(clock*.52)*3.6+px*7+scroll*5;
    const r=278,b=107+py*17+sin(clock*.61)*8;
    const k=Math.sqrt(r*r-b*b)/1660;
    const rx=round(r/Math.sqrt(1-k*k)),ry=round(b/(1-k*k));
    for(const half of [front,back]){
      half.g.setAttribute('transform',`rotate(${round(roll)})`);
      const side=half===front?1:-1;
      const d=`M${r*side} 0A${rx} ${ry} 0 ${side===1?1:0} 1 ${-r*side} 0`;
      half.paths.forEach(path=>path.setAttribute('d',d));
    }
    beads.forEach((node,i)=>{
      const a=flow+.5+2*PI*i/3;
      const lens=1/(1-k*sin(a));
      const layer=(sin(a)>0?front:back).beads;
      if(node.parentNode!==layer)layer.append(node);
      node.setAttribute('transform',`translate(${round(r*cos(a)*lens)} ${round(b*sin(a)*lens)}) rotate(${-round(roll)}) scale(${lens.toFixed(3)})`);
    });
    // Only the visible half of each longitude is drawn.
    if(clock-gridTime>.055||gridTime<0||drag||!enabled){
      gridTime=clock;
      let path='';
      for(let i=0;i<12;i++){
        const a=i*PI/12+clock*.048+px*.13+scroll*.21+spin*.23;
        const w=round(214*sin(((a%PI)+PI)%PI-PI/2));
        if(abs(w)<.01)path+='M0 -214V214';
        else path+=`M0 -214A${abs(w)} 214 0 0 ${w>0?1:0} 0 214`;
      }
      meridians.setAttribute('d',path);
    }
    tiles.forEach((tile,i)=>{
      const a=clock*.9+[0,2.2,4.5][i];
      const d=[1.18,.97,1.4][i];
      const state={
        tx:round(d*(px*13+sin(a)*6+scroll*(i===1?10:-9)))+'px',
        ty:round(d*(py*11+cos(a)*9-scroll*16))+'px',
        pitch:round([20,16,22][i]+sin(a)*9-py*15)+'deg',
        yaw:round([26,-28,24][i]+cos(a)*9+px*17)+'deg',
        twist:round(sin(a*.81)*6+px*3)+'deg'
      };
      for(const [k,v] of Object.entries(state))tile.style.setProperty('--'+k,v);
    });
  }

  // Project cards have independent perspective and pointer positions.
  const panels=[...document.querySelectorAll('.card .cover')].map((button,index)=>{
    const state={button,index,visible:false,panel:button.querySelector('.depth-window'),x:0,y:0,t:0,goalX:0,goalY:0,goalT:0,active:false};
    function hover(x,y,t){
      if(!enabled)return;
      state.goalX=x;state.goalY=y;state.goalT=t;state.active=true;run();
    }
    button.addEventListener('pointermove',e=>{
      if(e.pointerType==='touch'||!enabled)return;
      const rect=button.getBoundingClientRect();
      hover(clamp(2*(e.clientX-rect.left)/rect.width-1),clamp(2*(e.clientY-rect.top)/rect.height-1),1);
    });
    button.addEventListener('pointerleave',()=>hover(0,0,0));
    button.addEventListener('pointercancel',()=>hover(0,0,0));
    button.addEventListener('focus',()=>{if(button.matches(':focus-visible'))hover(0,-.4,.6)});
    button.addEventListener('blur',()=>hover(0,0,0));
    return state;
  });
  function renderCard(c,dt){
    const ease=1-exp(-dt*11);
    let moving=false;
    for(const axis of ['x','y','t']){
      const target=c['goal'+axis.toUpperCase()];
      const diff=target-c[axis];
      if(abs(diff)<.002)c[axis]=target;
      else{c[axis]+=ease*diff;moving=true}
    }
    const {x,y,t}=c;
    const effect={tip:-y*7+'deg',turn:x*8+'deg',lift:t*13+'px',x:x*9+'px',y:y*6-t*6+'px',zoom:1+.035*t,gx:50+x*46+'%',gy:50+y*48+'%',gleam:.68*t};
    for(const [key,value] of Object.entries(effect))c.panel.style.setProperty('--'+key,value);
    c.active=moving;
  }
  function viewChange(){
    if(!enabled)return;
    if(heroVisible){
      const r=art.getBoundingClientRect();
      scroll=clamp(((innerHeight-r.height)*.5-r.top)/max(innerHeight*.65,1));
    }
    if(touch.matches||innerWidth<=760){
      panels.forEach(c=>{
        if(!c.visible)return;
        const rect=c.button.getBoundingClientRect();
        const p=clamp((rect.top+rect.height/2-innerHeight*.5)/max(innerHeight*.55,1));
        c.goalX=(c.index%2?-1:1)*p*.38;
        c.goalY=-p*.95;
        c.goalT=(1-abs(p))*.5;
        c.active=true;
      });
    }
    run();
  }
  function tick(now){
    queued=0;
    if(!enabled||document.hidden||dialog.open){last=0;return}
    if(last && now-last<1000/50){queued=requestAnimationFrame(tick);return}
    const dt=last?min(.05,(now-last)/1000):.016;
    last=now;
    if(heroVisible){clock+=dt;drawHero(dt)}
    panels.forEach(c=>{if(c.visible&&c.active)renderCard(c,dt)});
    if(heroVisible||panels.some(c=>c.visible&&c.active))run();
    else last=0;
  }
  function run(){
    if(enabled&&!queued&&!document.hidden&&!dialog.open)queued=requestAnimationFrame(tick);
  }
  const visible=new IntersectionObserver(entries=>{
    for(const entry of entries){
      if(entry.target===art)heroVisible=entry.isIntersecting;
      else {
        const card=panels.find(c=>c.button===entry.target);
        card.visible=entry.isIntersecting;
        if(!card.visible){card.goalX=card.goalY=card.goalT=0;card.active=true}
      }
    }
    viewChange();
  });
  visible.observe(art);
  panels.forEach(p=>visible.observe(p.button));

  const hero=document.querySelector('.hero');
  hero.addEventListener('pointermove',e=>{
    if(!enabled||e.pointerType==='touch'&&!drag)return;
    const a=art.getBoundingClientRect();
    tx=clamp((e.clientX-a.left-a.width*.5)/(.65*a.width));
    ty=clamp((e.clientY-a.top-a.height*.5)/(.62*a.height));
    if(drag&&drag.id===e.pointerId){
      const delta=(e.clientX-drag.x)/a.width*PI*1.9;
      spin+=delta;
      speed=clamp(delta*1000/max(10,e.timeStamp-drag.stamp),4);
      drag.x=e.clientX;drag.stamp=e.timeStamp;
    }
  },{passive:true});
  hero.addEventListener('pointerleave',()=>{if(!drag)tx=ty=0});
  scene.addEventListener('pointerdown',e=>{
    if(!enabled||!e.isPrimary||e.button!==0)return;
    drag={id:e.pointerId,x:e.clientX,stamp:e.timeStamp};
    scene.setPointerCapture(e.pointerId);art.classList.add('dragging');speed=0;
  });
  scene.addEventListener('lostpointercapture',e=>{
    if(!drag||drag.id!==e.pointerId)return;
    if(e.timeStamp-drag.stamp>90)speed=0;
    drag=null;tx=ty=0;art.classList.remove('dragging');
  });
  function motion(){
    enabled=!paused&&!reduced.matches;
    root.dataset.motion=enabled?'on':'off';
    toggle.hidden=reduced.matches;
    toggle.title=enabled?'Pause 3D effects':'Play 3D effects';
    toggle.setAttribute('aria-label',toggle.title);
    toggle.querySelector('path').setAttribute('d',enabled?'M8 5v14M16 5v14':'M7 4l12 8-12 8Z');
    if(!enabled){
      cancelAnimationFrame(queued);queued=last=0;speed=tx=ty=0;
      panels.forEach(c=>{
        c.x=c.y=c.t=c.goalX=c.goalY=c.goalT=0;
        c.panel.removeAttribute('style');c.active=false;
      });
    }
    viewChange();
  }
  toggle.addEventListener('click',()=>{
    paused=!paused;
    try{localStorage.setItem('prem-motion',paused?'off':'on')}catch{}
    motion();
  });
  reduced.addEventListener('change',motion);
  document.addEventListener('visibilitychange',()=>{last=0;run()});
  dialog.addEventListener('close',()=>{last=0;viewChange()});
  addEventListener('scroll',viewChange,{passive:true});
  addEventListener('resize',viewChange);
  drawHero(0);motion();
})();

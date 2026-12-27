// Project illustrations use sample data and keep their labels as SVG text.
const projects = [
  {
    name:'Multi-Agent Financial Research System',
    summary:'AI agents extract revenue, profit and cash flow from company reports.',
    repo:'multi-agent-financial-research-system',
    tech:['Python','FastAPI','LLMs','REST APIs'],
    blurb:'At Infosys Springboard, my team built a system that extracts revenue, net profit and cash flow from company reports for comparison.',
    build:'I helped build the backend and connect the agents through REST APIs. We agreed on a common format for the data so the dashboard could display the results from different reports consistently.',
    prompt:'How a report moves through the system',
    steps:[
      ['Extract','An agent identifies the company and fiscal year, then extracts figures such as revenue, net profit and cash flow.'],
      ['Structure','The backend passes these figures between agents in a shared JSON format. Each record includes a document ID so it can be traced to its source.'],
      ['Display','The dashboard presents key metrics and financial ratios together. If an earnings figure is missing, the interface flags it as unavailable.']
    ]
  },
  {
    name:'RankMind AI',
    summary:'An SEO assistant that uses past experiments to suggest the next website change.',
    repo:'RankMind-AI-SEO-Agent',
    tech:['React','TypeScript','FastAPI','Hindsight'],
    blurb:'An SEO assistant that remembers previous website changes and uses the results of past experiments to suggest what to try next.',
    build:'I worked on a dashboard and API that connect ranking history with a searchable memory of SEO experiments. A recommendation can point back to the specific experiment that informed it.',
    prompt:'How the assistant uses memory',
    steps:[
      ['Record','When an experiment ends, the app stores the change, its context and the observed movement in click-through rate or search position.'],
      ['Recall','Hindsight retrieves similar experiments for the site and topic. The agent can review what the team has already tried.'],
      ['Suggest','The assistant cites relevant experiment IDs in its suggestions. A ranking change is treated as an observation, since several factors could have caused it.']
    ]
  },
  {
    name:'Olist E-Commerce Sales Analysis',
    summary:'Six charts show how customers shop and rate orders on a Brazilian marketplace.',
    repo:'ECommerce-Sales-Analysis',
    tech:['Python','Pandas','Matplotlib','Seaborn'],
    blurb:'I combined Brazilian marketplace data into a KPI dashboard and six charts to compare revenue, order values and customer reviews.',
    build:'I joined order, product and customer records, handled missing values, standardised category labels and grouped sales by month. The analysis compares what customers bought, where they ordered from and how they rated their orders.',
    prompt:'Findings from the dataset',
    steps:[
      ['Products','Health and beauty generated the highest total revenue among the product categories in the analysis.'],
      ['Regions','São Paulo recorded the highest revenue of the Brazilian states in the dataset.'],
      ['Reviews','The most common rating was five stars. I plotted the whole distribution so readers could also see lower ratings.']
    ]
  },
  {
    name:'Smart Parking System',
    summary:'A parking search prototype with filters for availability and EV charging.',
    repo:'smart-Praking-System',
    tech:['React','JavaScript','Vite','CSS'],
    blurb:'A React prototype for finding parking by location, availability and EV charging. Drivers can compare distance and hourly rates using sample listings.',
    build:'I built a searchable dashboard with sample parking locations. The same filtered list drives the results as visitors type a location or choose a filter. The prototype uses mock data and has no connection to live parking sensors.',
    prompt:'Try the sample parking filters',
    steps:[
      ['All spots',''],['Available',''],['EV charging','']
    ],
    spots:[
      ['Downtown Center A','1.2 km','Available',false],
      ['Tech Park B','2.5 km','Occupied',true],
      ['City Mall Garage','3.1 km','Available',true],
      ['Westside Market','0.8 km','Available',false],
      ['Airport Long Term','12 km','Reserved',false],
      ['Central Station','4.2 km','Available',true]
    ]
  }
];
const each=(n,cb)=>Array.from({length:n},(_,i)=>cb(i)).join('');
function artwork(id,context) {
  const key=context+id;
  const isDark=id===0;
  const color=['#30e0c5','#7c56ed','#f78736','#1d69ee'][id];
  const ink=isDark?'#e6f1f7':'#1e2540', sub=isDark?'#95aabd':'#68708b';
  const panel=isDark?'#15263a':'#ffffff',line=isDark?'#294157':'#e5e7f2';
  const bg=[['#0c1b38','#047f8b'],['#e6dfff','#a094ff'],['#fff0cb','#ffae78'],['#ceeffb','#92b9ff']][id];
  const heading=['Financial Research','RankMind AI','Olist Sales','Smart Parking'][id];
  const views=[
    ['Overview','Documents','Analysis','Reports'],
    ['Overview','Keywords','Experiments','Memory'],
    ['Overview','Categories','Regions','Reviews'],
    ['Find parking','Locations','EV charging','Map']
  ][id];
  const cards=[
    [['Revenue','$24.8M'],['Net profit','$4.16M'],['Cash flow','$2.7M']],
    [['Organic traffic','124,850'],['Top 10 keywords','684'],['Citations','87']],
    [['Orders','8,431'],['Categories','72'],['Avg. review','4.2 / 5']]
  ][id];
  const labels=['Financial overview','SEO overview','Sales overview','Find parking'];
  const t=(x,y,str,size=16,fill=ink,bold=600)=>`<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" font-weight="${bold}" letter-spacing="-.35">${str}</text>`;
  const rect=(x,y,w,h,r,fill,stroke='none')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}"/>`;
  const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
  const icons=['M0 0h5v5H0zM9 0h5v5H9zM0 9h5v5H0zM9 9h5v5H9z','M1 1h12v13H1zM4 5h6M4 9h4','M0 13h15M2 9v1M7 2v8M12 5v5','M0 8 7 1l7 7-7 7z'];
  const curve=['M0 88 13 82 25 83 40 60 57 68 68 55 81 65 88 56 110 52 121 30 134 41 156 37 172 45 183 32 197 40 215 34 225 22 238 26 247 14 257 22 267 20 280 11 295 17 310 12 324 1',
  'M0 83Q20 79 30 64T64 57Q81 69 110 45T160 35T210 40T248 25T293 17T324 5'][id];
  const plot= id===3?'':id===2? each(12,i=>{const h=[22,37,36,60,52,70,65,59,81,65,91,85][i];return rect(i*27,96-h,17,h,4,i%3===0?'#f8b46b':color)}):`<path d="${curve}V98H0Z" fill="url(#area${key})"/><path d="${curve}" fill="none" stroke="${color}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>`;
  const data= id===3? `
    ${rect(200,83,311,38,9,'#f4f7fa',line)}${t(222,107,'Search locations',15,sub,400)}${rect(526,83,207,38,9,color)}${t(558,107,'Available spots',15,'white')}
    ${rect(200,137,295,232,12,'#e5edf5')}
    <g stroke="white" fill="none" stroke-width="12"><path d="M204 194L489 286M200 302L396 139M224 357L477 160M252 139L368 368M202 259L331 278L411 368M411 138L486 343M323 137L397 193L494 207"/></g>
    <path d="M312 287L387 233L440 245L430 203" stroke="${color}" stroke-width="5" stroke-linecap="round" fill="none"/>
    ${[[291,177],[429,199],[266,315],[368,269]].map(([x,y])=>dot(x,y,17,'white')+dot(x,y,14,color)+t(x-5,y+6,'P',16,'white')).join('')}
    ${each(3,i=>rect(512,137+83*i,222,73,10,panel,line)+t(526,164+i*83,['Downtown Center A','City Mall Garage','Central Station'][i],16)+dot(533,188+83*i,4,'#15b888')+t(545,193+i*83,'Available',14,sub,400))}
  `:`
    ${cards.map(([label,value],i)=>`<g transform="translate(${200+i*182} 83)">${rect(0,0,171,90,11,panel,line)}${t(14,28,label,14,sub,500)}${t(14,64,value,23)}
     <path d="M113 61l10-12 8 6 7-10 7 3 10-15" fill="none" stroke="${color}" stroke-width="2.7" stroke-linecap="round" stroke-linejoin="round"/></g>`).join('')}
    ${rect(200,188,363,198,12,panel,line)}
    ${t(217,219,['Revenue trend','Organic performance','Monthly revenue'][id],17)}
    <g transform="translate(219 240)">${each(5,i=>`<path d="M0 ${i*24}h324" stroke="${line}"/>`)}${plot}</g>
    ${rect(576,188,159,198,12,panel,line)}
    ${t(594,219,['Metrics','SEO health','Reviews'][id],17)}
    <g fill="none" stroke-width="13"><circle cx="655" cy="293" r="45" stroke="${line}"/><circle cx="655" cy="293" r="45" stroke="${color}" stroke-dasharray="210 300" stroke-linecap="round" transform="rotate(-90 655 293)"/></g>
    ${t(636,301,['6/6','76','4.2'][id],22)}
  `;
  const screen=context==='thumb';
  const frame=`<svg viewBox="0 0 960 492" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" style="font-family:Inter,Arial,sans-serif">
  `;
  return `${screen?'<span class="depth-window">':''}${frame}
    <defs>
     <linearGradient id="bg${key}" x1="0" y1="0" x2="1" y2=".8"><stop stop-color="${bg[0]}"/><stop offset="1" stop-color="${bg[1]}"/></linearGradient>
     <linearGradient id="area${key}" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${color}" stop-opacity=".49"/><stop offset="1" stop-color="${color}" stop-opacity=".04"/></linearGradient>
     <filter id="blur${key}" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="21"/></filter>
    </defs>
    ${rect(0,0,960,492,0,'url(#bg'+key+')')}
    <g opacity="${isDark?.24:.44}" fill="none" stroke="${isDark?'#76fff4':'white'}">
    ${each(26,i=>id%2?`<path d="M${-120+i*16} 520Q${20+i*7} ${6+i*7} ${1070-i*15} -30"/>`:`<path d="M-10 ${300+i*12}C180 ${140+i*10} 490 ${380-i*12} 990 ${-75+i*15}"/>`)}
    </g>
    ${screen?'</svg><span class="dashboard">'+frame:''}
    <g transform="translate(${id%2?106:97} 64) rotate(${id%2?4:-4} 380 210)">
     <g filter="url(#blur${key})" opacity=".32">${rect(-4,20,772,433,25,isDark?'#001c21':'#36305e')}</g>
     ${rect(-5,-5,770,438,23,isDark?'#5fb6b988':'#ffffff80')}
     ${rect(0,0,760,428,19,isDark?'#0e1c2e':'#f8f9fd',isDark?'#79dad1':'#fff')}
     <path d="M179 0H19Q0 0 0 19V409Q0 428 19 428H179Z" fill="${isDark?'#111f33':'#ffffff'}"/>
     <path d="M179 0v428" stroke="${line}"/>
     ${rect(17,30,28,28,8,color)}
     <path d="M24 49l6-7 5 4 5-8" fill="none" stroke="${isDark?'#0e2331':'white'}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
     ${t(52,50,heading,id===0?12:16)}
     ${rect(12,84,155,38,8,isDark?'#193c48':'#eef0ff')}
     ${views.map((v,i)=>`<g transform="translate(27 ${96+i*45})"><path d="${icons[i]}" fill="none" stroke="${i?sub:color}" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>${t(28,13,v,15,i?sub:color,i?400:600)}</g>`).join('')}
     ${t(200,54,labels[id],26)}${rect(585,28,108,29,7,panel,line)}${t(598,47,'Sample data',14,sub,500)}${dot(720,43,16,color)}
     ${t(709,48,'MP',13,isDark?'#13233a':'white')}
     ${data}
     ${dot(31,390,12,line)}${rect(55,384,80,11,5,line)}
    </g>
  </svg>${screen?'</span></span>':''}`;
}


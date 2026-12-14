const $=s=>document.querySelector(s), el=id=>document.getElementById(id)
const art={folder:'mac-folder',secret:'mac-secret',internet:'mac-safari',mail:'mac-mail',note:'mac-note',trash:'mac-trash',computer:'mac-finder'}
const ico=id=>'<svg aria-hidden="true" class="ico"><use href="#sym-'+(art[id]||id)+'"/></svg>'
const ext=(url,body,attr='')=>'<a href="'+url+'" target="_blank" rel="noopener noreferrer" '+attr+'>'+body+'</a>'
const routes={
 home:['About me','user','Jean Menezes'],
 pc:['Computer','computer','Personal folders'],
 projects:['Projects','folder','6 projects'],
 secret:['Secret project','secret','A clue for your next trip'],
 career:['Experience','work','My career'],
 contact:['Contact','mail','Get in touch'],
 web:['Safari','internet','Social profiles and music'],
 note:['Readme.txt','note','Notes'],
 spotify:['Spotify','spotify','Song’s on me',el('playlistLink').href],
 trash:['Trash','trash','0 items'],
 github:['GitHub','github','jeanmenezesmagalhaes','https://github.com/jeanmenezesmagalhaes'],
 linkedin:['LinkedIn','linkedin','Jean Menezes','https://www.linkedin.com/in/jean-magalhaes/'],
 x:['X','x','@jean_menezes_','https://x.com/jean_menezes_']
}
const projects=[
 ['Sidemed','Health','The 2024 floods in Rio Grande do Sul inspired Sidemed, a digital health passport.','https://www.sidemed.com.br/','sidemed-icon.png'],
 ['Dito','Career','Mac app that finds jobs across dozens of sites, tailors your resume to the ATS without inventing anything, and prepares every application.','','dito-icon.png'],
 ['Orbit','Productivity','Email, calendar and an AI assistant in one native Mac app.','https://github.com/jeanmenezesmagalhaes/homebrew-orbit','orbit-icon.png'],
 ['Mission Surf','Site','Research, audit and a new website for a Pacific Beach surf shop open since 1968.','https://mission-surf.vercel.app/','mission-surf-icon.svg'],
 ['Adscendo','Agency','Studio building fast websites and apps for small businesses, made to be found on Google and ChatGPT.','https://adscendo.pro/','adscendo-icon.png'],
]
const social=['github','linkedin','x'], quick=['projects','career','contact']
const menu=['home',...quick,'secret','web','note','pc','trash','spotify',...social]
function item(id,cls='',detail=false){
 const [name,icon,desc,url]=routes[id]
 const body=(cls==='q'?glyph(id):ico(icon))+'<span>'+name+(detail?'<small>'+desc+'</small>':'')+'</span>'
 const attr='class="'+cls+'" title="'+name+(url?' (new tab)':'')+'"'
 return url?ext(url,body,attr):'<button '+attr+' data-id="'+id+'">'+body+'</button>'
}
function list(arr,cls='',details=false){return arr.map(id=>item(id,cls,details)).join('')}
function socials(){return '<div class="socials">'+list(social,'aeroButton')+'</div>'}
// One bio for About me and Readme.txt, so both always say the same thing.
const bio=['I’m a Product Manager, and for more than five years I’ve been building digital products in healthcare, B2B SaaS and AI, from early-stage startups to enterprise platforms with clients all over the world.',
 'I started far from product, in logistics, and little by little technology and the idea of solutions that scale kept pulling me in. In 2021 I got my first direct shot at digital products, and since then I’ve been building technology solutions for the real world.',
 'These days most of my work is in generative AI. At Sidemed, which I co-founded, I use LLMs and agents in the product and built evals that check health information is correct before it reaches users. I’m also a Senior Product Manager at Konnect Insights.',
 'I left a clue here about a <button class="secretLink" data-id="secret">secret project</button>.'
].map(text=>'<p>'+text+'</p>').join('')
const profile='<div class="profile"><div class="portrait"><img src="jean.png" alt="Jean Menezes"></div><div class="about"><h1>Jean Menezes</h1><div class="job">Product Manager <span>·</span> Co-founder of '+ext('https://www.sidemed.com.br/','Sidemed')+'</div><div class="place"><svg viewBox="0 0 20 22" aria-hidden="true"><path d="M10 21Q2 12 2 8A8 8 0 1 1 18 8Q18 12 10 21Z" fill="#66839d"/><circle cx="10" cy="8" r="3.4" fill="white"/></svg>Porto Alegre, RS, Brazil</div><div class="bio">'+bio+'</div>'+socials()+'</div></div>'
const win=el('win'),desk=el('desktop'),popup=el('popup'),page=el('page'),input=$('#search input')
el('icons').innerHTML=list(['projects','secret'],'shortcut')
let current='home',historyIds=['home'],pos=0,closed=false
const paths={
 home:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="9.5" r="3"/><path d="M6 18q6-9 12 0"/>',
 projects:'<path d="M2 7q0-2 2-2h6l2 2h8q2 0 2 2v9q0 2-2 2H4q-2 0-2-2ZM2 10h20"/>',
 career:'<rect x="2" y="7" width="20" height="14" rx="3"/><path d="M8 7V4h8v3M2 12q10 4 20 0M12 13v3"/>',
 contact:'<rect x="2" y="5" width="20" height="14" rx="2.5"/><path d="m3 7 9 7 9-7"/>',
 secret:'<rect x="5" y="10" width="14" height="11" rx="3"/><path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3"/>',
 note:'<rect x="4" y="3" width="16" height="18" rx="3"/><path d="M4 8h16M8 12h8M8 16h6"/>',
 trash:'<path d="M4 6h16M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7M14 10v7"/>',
 search:'<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/>',
 wifi:'<path d="M2 8q10-9 20 0M5 12q7-6 14 0M8 16q4-4 8 0M11 19q1-1 2 0" stroke-width="2.7"/>',
 controls:'<rect x="2" y="3" width="20" height="7" rx="3.5"/><rect x="2" y="14" width="20" height="7" rx="3.5"/><circle cx="6" cy="6.5" r="1.3" fill="currentColor"/><circle cx="18" cy="17.5" r="1.3" fill="currentColor"/>',
 side:'<rect x="2" y="4" width="20" height="16" rx="3"/><path d="M9 4v16M5 8h1m-1 4h1"/>'
}
function glyph(id){
 return '<svg class="glyph" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+paths[id]+'</svg>'
}
const shortcut=(id)=>'<button data-id="'+id+'">'+glyph(id)+routes[id][0]+'</button>'
function macSetup(){
 prepareWindowStyles()
 document.querySelector('meta[name="theme-color"]').content='#536d8a'
 el('pinned').setAttribute('aria-label','Dock')
 el('menubar').innerHTML=`<button data-popup="apple" aria-label="Apple menu" aria-haspopup="true" aria-expanded="false" title="Social profiles and Apple menu">${ico('mac-logo')}</button>
 <button data-popup="finder" class="finderName">Finder</button>
 <button class="optional" data-popup="file">File</button>
 <button class="optional" data-popup="go">Go</button>
 <button class="optional" data-popup="window">Window</button>
 <button class="optional" data-id="note">Help</button>
 <a class="langSwitch" hreflang="pt-BR" href="index.html?lang=pt" aria-label="Mudar para português" title="Português">PT</a>
 <button class="network" data-popup="net" aria-label="Connections">${glyph('wifi')}</button>
 <button data-popup="spot" aria-label="Search Spotlight">${glyph('search')}</button>
 <button data-popup="control" class="optional" aria-label="Control Center">${glyph('controls')}</button>
 <time id="macTime"></time>`
 el('sidebar').innerHTML='<strong>Favorites</strong>'+['home',...quick].map(shortcut).join('')+'<strong>Desktop</strong>'+['secret','note','trash'].map(shortcut).join('')
 el('titlebar').insertAdjacentHTML('afterbegin','<button id="sideToggle" aria-label="Show sidebar" data-popup="favorites">'+glyph('side')+'</button>')
 el('search').querySelector('svg').outerHTML=glyph('search')
 el('arrows').querySelectorAll('button').forEach(b=>b.innerHTML='<svg viewBox="0 0 24 24"><path d="M15 4L7 12L15 20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>')
}
function macDock(){
 const apps=['home','web','contact','note','projects','spotify','github','linkedin','x','trash']
 const pins=apps.map(id=>{
  const [name,icon,,url]=routes[id]
  let pic=ico(id==='home'?'mac-finder':icon)
  let active=shelf.has(id)||!closed&&(id===current||id==='home'&&['career','secret','pc'].includes(current))
  let attr='class="dockIcon '+(active?'opened':'')+'" aria-label="'+name+'" data-label="'+name+'"'
  return url?ext(url,pic,attr):'<button '+attr+' data-pin="'+id+'">'+pic+'</button>'
 }).join('')
 const dock=el('pinned')
 const before=Array.from(dock.querySelectorAll(':scope > .dockIcon'),node=>node.getBoundingClientRect())
 const changing=Number(dock.style.getPropertyValue('--window-count'))!==shelf.size
 dock.innerHTML=pins
 mountShelf()
 if(changing && !reduceMotion.matches && before.length){
   const apps=dock.querySelectorAll(':scope > .dockIcon')
   const after=Array.from(apps,n=>n.getBoundingClientRect())
   apps.forEach((node,i)=>{
     const dx=before[i].left-after[i].left+(before[i].width-after[i].width)/2
     node.animate([{transform:'translateX('+dx+'px) scale('+before[i].width/after[i].width+')'},{transform:'none'}],
       {duration:225,easing:'cubic-bezier(.2,.7,.3,1)'})
   })
 }
 el('sidebar').querySelectorAll('button').forEach(b=>b.classList.toggle('chosen',b.dataset.id===current))
}
function macMenu(id){
 let data={
  apple:[...social,'home','note'],finder:['home','pc','trash'],file:['projects','secret','note'],go:['home','projects','career','contact','web'],favorites:['home',...quick,'secret','note','trash'],control:['web','contact','spotify','pc'],window:[],spot:[]
 }
 if(!data[id])return false
 if(id==='apple')$('#menubar [data-popup="apple"]').setAttribute('aria-expanded','true')
 const actions='<button class="mItem" data-action="toggle">'+(win.hidden?'Show window':'Minimize')+'</button><button class="mItem" data-action="zoom">'+(win.classList.contains('full')?'Restore':'Maximize')+'</button>'
 popup.innerHTML=list(data[id],'row')+(id==='window'?actions:'')
 const trigger=document.querySelector('[data-popup="'+id+'"]')
 const r=trigger.getBoundingClientRect()
 popup.style.setProperty('--left',Math.max(5,Math.min(innerWidth-232,r.left))+'px')
 if(id==='favorites')popup.style.setProperty('--below',r.bottom+3+'px')
 if(id==='spot'){
   popup.innerHTML='<label class="spotField">'+glyph('search')+'<input id="lookup" type="search" aria-label="Buscar" placeholder="Spotlight search" autocomplete="off"></label><div id="matches"></div>'
   const search=el('lookup')
   search.oninput=()=>{
    const value=norm(search.value.trim())
    let matches=searchRoutes(value)
    el('matches').innerHTML=(value?list(matches,'row')+projects.map((p,i)=>norm(p.join(' ')).includes(value)?projectRow(p,i):'').join(''):list(['home',...quick,'secret'],'row'))||'<p>No results</p>'
   }
   search.oninput();search.focus()
   search.onkeydown=e=>{if(e.key==='Enter')el('matches').querySelector('button,a')?.click()}
 }
 return true
}
macSetup()

const escapeHTML=s=>s.replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';')
const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()
const jobs=[
 ['Sidemed',[['Co-founder','May 2025 – present']],'Remote · Brazil',[
  'Users in 17+ countries with ~80% retention and zero marketing spend.',
  'Built on LLMs (Claude) and RAG, with guardrails and evals to keep clinical information accurate.',
  'Named the most promising startup in southern Brazil (2025) and accepted into PUCRS Startup Garage.']],
 ['Konnect Insights',[['Senior Product Manager','Feb 2025 – present']],'Remote · US',[
  'Led the platform’s localization into Portuguese and Spanish for Latin America.',
  'Enabled USD 250K+ in regional expansion opportunities.',
  'Assessed technical feasibility for enterprise deals with AT&amp;T, PagBank, Tokio Marine and Drogaria Araujo.']],
 ['Newsis · Ecore Group',[['Product Manager','Mar 2022 – Jun 2025'],['Associate Product Manager','Mar 2021 – Mar 2022']],'Rio Grande do Sul',[
  'Delivered a multi-tenant B2B SaaS chat platform end to end for 40+ companies.',
  'Scaled the platform from zero to 10M+ messages and R$400K+ MRR through chatbot automation.',
  'Contributed to 30% annual revenue growth, from R$700K to R$2M.',
  'Built KPIs across Unicontrol’s 30 franchise units and grew revenue by R$100K in the first year.']],
 ['Creare Sistemas',[['Purchasing & Financial Control Intern','Jul 2020 – Mar 2021']],'Canoas, RS',[
  'Negotiated with national suppliers and managed financial data in SAP Business One.']],
 ['Cheveste Technology',[['Logistics & Supply Chain Management','Feb 2019 – May 2020']],'Canoas, RS',[
  'Improved inventory accuracy by R$375K by redesigning receiving and return processes.']]
]

const keywords={
 spotify:'music listen soundtrack playlist',
 home:'product technology product manager design artificial intelligence sidemed porto alegre',
 career:'resume work career education PUCRS PUC-RS sidemed floods canoas porto alegre konnect insights saas health artificial intelligence newsis ecore unicontrol creare cheveste',
 secret:'Tom travel',contact:'e-mail email jeanmenezesmagalhaes@icloud.com'
}
function searchRoutes(value){
 const term=norm(value.trim())
 return menu.filter(id=>norm(routes[id].join(' ')+' '+(keywords[id]||'')).includes(term))
}
const projectRow=p=>{
 const body='<img class="app" src="'+p[4]+'" alt="" width="44" height="44"><div><h3>'+p[0]+'</h3><span>'+p[2]+'</span></div>'
 return p[3]?ext(p[3],body,'class="project"'):'<div class="project static">'+body+'</div>'
}
const audience = {
 linkedin:'2.6K followers',
 github:'View profile',
 x:'64 followers'
}
function safariContent(){
 const cards=['linkedin','github','x'].map(id=>{
   const [name,icon,handle,url]=routes[id]
   const label=audience[id]||handle
   return ext(url,ico(icon)+'<strong>'+name+'</strong><span data-count="'+id+'">'+label+'</span>',
     'class="networkCard" title="'+name+' · '+handle+'"')
 }).join('')
 return `<div class="safariPage">
  <h2>My social profiles</h2>
  <div class="networkList">${cards}</div>
  <div class="playlistHeader"><h3>${ico('spotify')}My playlist</h3>${ext(routes.spotify[3],'Open in Spotify')}</div>
  <p class="playHint" role="status" hidden></p>
  <div class="playerBox"><div class="playerMount">Loading Spotify…</div></div>
 </div>`
}

// Keep a single connected Spotify frame while navigating and minimizing.
const view=page.querySelector('.view')
page.insertAdjacentHTML('beforeend',safariContent())
const safariPage=page.querySelector('.safariPage')

function render(){
 const [name,icon]=routes[current]
 const query=input.value.trim()
 el('title').innerHTML=ico(icon)+(query?'Search results':name)
 el('back').disabled=pos===0;el('forward').disabled=pos===historyIds.length-1
 let body=''
 if(query){
  const check=s=>norm(s).includes(norm(query))
  let found=searchRoutes(query)
  let pr=projects.map((p,i)=>check(p.join(' '))?projectRow(p,i):'').join('')
  body='<h2>Results for “'+escapeHTML(query)+'”</h2>'+(found.length||pr?'<div class="rows">'+list(found,'row',true)+'</div>'+pr:'<p>No results. Try “Sidemed”, “Contact” or “GitHub”.</p>')
 }else switch(current){
  case 'home':body=profile;break
  case 'pc':body='<h2>Personal folders</h2><div class="rows">'+list(['home',...quick,'secret','web','note'],'row',true)+'</div>';break
  case 'projects':
   body='<h2>My projects</h2>'+
    '<button class="project secretRow" data-id="secret"><i class="appBadge"><img class="app" src="tom-icon.png" alt="" width="44" height="44">'+ico('secret')+'</i><span><strong>Secret project</strong>There’s a clue inside. Take a look.</span></button>'+
    projects.map(projectRow).join('')
   break
  case 'secret':
   body=`<section class="teaser">
    <div class="letter">
     <div class="letterTop">${ico('mail')} A message for you</div>
     <div class="letterBody">
      <img src="tom-icon.png" alt="Tom’s icon" width="108" height="108">
      <div><h2>Hi, I’m Tom.</h2>
       <p>Know where you’re going next?</p>
       <p>Jean asked me to keep a secret, but here’s a clue. Your next trip starts with a conversation.</p>
       ${ext('https://falacomotom.com.br/en','Meet Tom','class="aeroButton meetTom"')}
      </div>
     </div>
    </div>
   </section>`
   break
  case 'career':
   body=`<div class="timeline">
    <h2>My career</h2>
    <p>I’m a Product Manager with over five years of experience building digital products in healthcare, B2B SaaS and AI. I’m currently a Senior Product Manager at Konnect Insights and the co-founder of Sidemed.</p>
    <ol class="jobs">${jobs.map(([company,roles,place,points])=>`<li>
     <div class="jobHead"><h3>${company}</h3><span class="jobMeta">${place}</span></div>
     ${roles.map(([role,period])=>`<div class="role">${role} <span>· ${period}</span></div>`).join('')}
     <ul>${points.map(point=>`<li>${point}</li>`).join('')}</ul>
    </li>`).join('')}</ol>
    <h3>How Sidemed started</h3>
    <p>In May 2024, families in Canoas lost test results and prescriptions in the floods in southern Brazil. That’s why I co-founded Sidemed, so people could take their medical history wherever they go.</p>
    <div class="careerLinks">${ext(routes.linkedin[3],ico('linkedin')+'View on LinkedIn','class="aeroButton"')}${ext('https://www.sidemed.com.br/nossa-historia','Sidemed’s story','class="aeroButton"')}</div>
   </div>`
   break
  case 'contact':body='<h2>Get in touch</h2><p>Want to talk about product, technology or a project? Email me or reach out on LinkedIn.</p><div class="email">'+ico('mail')+'<a href="mailto:jeanmenezesmagalhaes@icloud.com">jeanmenezesmagalhaes@icloud.com</a><button id="copy" class="aeroButton">Copy email</button></div>'+socials();break
  case 'web':break
  case 'note':body='<article><h2>Jean Menezes</h2><p class="noteRole">Senior Product Manager at Konnect Insights</p>'+bio+'</article>';break
  case 'trash':body='<div class="empty">'+ico('trash')+'<h2>The Trash is empty.</h2></div>';break
 }
 const safari=current==='web'&&!query
 win.classList.toggle('safariWindow',safari)
 safariPage.hidden=!safari
 view.innerHTML=body

 page.className=query?'sub':current==='home'?'homePage':current==='secret'?'secretPage':'sub'
 page.scrollTop=0
 el('quick').innerHTML=list((quick.includes(current)?['home',...quick.filter(k=>k!==current)]:quick),'q',true)
 macDock()
}
function hidePop(){
 $('#menubar [data-popup="apple"]').setAttribute('aria-expanded','false')
 popup.hidden=true;popup.className='';popup.innerHTML=''}
function center(){win.style.left='';win.style.top='';win.style.transform=''}
function launch(id,record=true){
 finishFlight()
 hidePop()
 if(shelf.has(id))return restoreMac(id)
 if(win.hidden){
   center()
   if(win.classList.contains('full'))maximize()
   historyIds=[id];pos=0;current=id
 }
 if(closed){center();win.classList.remove('full')}
 if(record&&id!==current){historyIds=historyIds.slice(0,pos+1);historyIds.push(id);pos++}
 current=id;input.value='';closed=false;win.hidden=false;render()
}
function minimize(close=false){
 hidePop()
 if(!close)return minimizeMac()
 win.hidden=true;closed=close;$('.finderName').textContent='Finder';macDock()
 if(close){historyIds=['home'];pos=0;current='home'}
}
function maximize(){
 let full=win.classList.toggle('full');el('max').title=full?'Restore':'Maximize';el('max').setAttribute('aria-label',el('max').title)
}
el('close').onclick=()=>{if(win.classList.contains('full'))maximize();minimize(true)}
el('min').onclick=()=>minimize()
el('max').onclick=maximize
el('titlebar').ondblclick=e=>{if(!e.target.closest('button'))maximize()}
el('back').onclick=()=>launch(historyIds[--pos],false)
el('forward').onclick=()=>launch(historyIds[++pos],false)
input.oninput=render
input.onkeydown=e=>{if(e.key==='Enter')(safariPage.hidden?view:safariPage).querySelector('button,a')?.click()}
let drag
const bar=el('titlebar')
bar.onpointerdown=e=>{
 if(e.target.closest('button')||win.classList.contains('full')||e.button!==0||window.innerWidth<721)return
 const box=win.getBoundingClientRect()
 drag=[e.clientX-box.left,e.clientY-box.top];bar.setPointerCapture(e.pointerId)
}
bar.onpointermove=e=>{
 if(!drag)return
 win.style.left=Math.max(0,Math.min(desk.clientWidth-win.offsetWidth,e.clientX-drag[0]))+'px'
 win.style.top=Math.max(0,Math.min(desk.clientHeight-win.offsetHeight,e.clientY-drag[1]))+'px'
 win.style.transform='none'
}
bar.onlostpointercapture=()=>drag=null
window.onresize=center
function tick(){
 const now=new Date()
 const day=now.toLocaleDateString('en-US',{weekday:'short'}).replace('.','')
 const short=now.toLocaleDateString('en-US',{month:'short'}).replace('.','')
 el('macTime').innerHTML='<span>'+day+', '+now.getDate()+' '+short+'</span> '+now.toLocaleTimeString('en-US',{hour:'2-digit',minute:'2-digit'})
 el('macTime').title=now.toLocaleDateString('en-US',{dateStyle:'full'})
 el('macTime').dateTime=now.toISOString()
}
function showPopup(id){
 if(popup.className===id){hidePop();return}
 hidePop();popup.className=id;popup.hidden=false
 if(macMenu(id))return
 switch(id){
 case 'net':popup.innerHTML='<b>'+(navigator.onLine?'Connected':'Offline')+'</b><p>Internet shortcuts</p>'+list(social,'row');break

 }
}
document.addEventListener('pointerdown',e=>{if(!e.target.closest('#popup,[data-popup]'))hidePop()})
document.addEventListener('click',async e=>{
 const b=e.target.closest('button,a');if(!b)return
 const {id,pin,popup:pop}=b.dataset
 if(b.dataset.restore){restoreMac(b.dataset.restore);return}
 if(b.dataset.action){
  const show=win.hidden
  hidePop()
  if(show)launch(current)
  if(b.dataset.action==='zoom'){finishFlight();maximize()}
  else if(!show)minimize()
 }
 if(id)launch(id)
 if(pin)pin===current&&!win.hidden?minimize():launch(pin)
 if(pop)showPopup(pop)
 if(b.tagName==='A')hidePop()
 if(b.id==='copy'){
  try{await navigator.clipboard.writeText('jeanmenezesmagalhaes@icloud.com');b.innerText='Copied!';setTimeout(()=>b.innerText='Copy email',2000)}
  catch{const range=document.createRange();range.selectNodeContents($('.email a'));getSelection().removeAllRanges();getSelection().addRange(range);b.innerText=document.execCommand('copy')?'Copied!':'Email selected'}
 }
})
document.onkeydown=e=>{
 if(e.metaKey&&e.key.toLowerCase()==='m'&&!win.hidden){e.preventDefault();minimize();return}
 if(e.key==='/'&&!e.target.matches('input')){e.preventDefault();showPopup('spot');return}
 if(e.key==='Escape'){
  if(!popup.hidden)hidePop()
  else if(input.value){input.value='';render()}
  else if(!win.hidden)minimize()
 }
 if(e.altKey&&e.key==='ArrowLeft'&&!win.hidden){e.preventDefault();el('back').click()}
}
function sizeMenu(){
 const viewport=window.visualViewport
 const inset=viewport?Math.max(0,innerHeight-viewport.height-viewport.offsetTop):0
 document.documentElement.style.setProperty('--keyboard',Math.round(inset)+'px')
}
window.visualViewport?.addEventListener('resize',sizeMenu)
window.visualViewport?.addEventListener('scroll',sizeMenu)
sizeMenu()
function openAbout(){
 finishFlight()
 hidePop()
 if(document.activeElement instanceof HTMLElement)document.activeElement.blur()
 shelf.clear()
 dockGroup.replaceChildren()
 current='home'
 historyIds=[current]
 pos=0
 closed=false
 drag=null
 input.value=''
 win.hidden=false
 if(win.classList.contains('full'))maximize()
 center()
 render()
 el('sidebar').scrollTop=0
}
tick()
setInterval(tick,1000)
openAbout()
// Safari can restore a page from its back/forward cache without rerunning scripts.
window.addEventListener('pageshow',event=>{
 if(event.persisted)openAbout()
})

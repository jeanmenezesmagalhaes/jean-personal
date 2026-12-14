const $=s=>document.querySelector(s), el=id=>document.getElementById(id)
const art={folder:'mac-folder',secret:'mac-secret',internet:'mac-safari',mail:'mac-mail',note:'mac-note',trash:'mac-trash',computer:'mac-finder'}
const ico=id=>'<svg aria-hidden="true" class="ico"><use href="#sym-'+(art[id]||id)+'"/></svg>'
const ext=(url,body,attr='')=>'<a href="'+url+'" target="_blank" rel="noopener noreferrer" '+attr+'>'+body+'</a>'
const routes={
 home:['Sobre mim','user','Jean Menezes'],
 pc:['Computador','computer','Pastas pessoais'],
 projects:['Projetos','folder','6 projetos'],
 secret:['Projeto secreto','secret','Uma pista para a próxima viagem'],
 career:['Experiência','work','Minha trajetória'],
 contact:['Contato','mail','Fale comigo'],
 web:['Safari','internet','Redes sociais e música'],
 note:['Leia-me.txt','note','Bloco de Notas'],
 spotify:['Spotify','spotify','Song’s on me',el('playlistLink').href],
 trash:['Lixeira','trash','0 itens'],
 github:['GitHub','github','jeanmenezesmagalhaes','https://github.com/jeanmenezesmagalhaes'],
 linkedin:['LinkedIn','linkedin','Jean Menezes','https://www.linkedin.com/in/jean-magalhaes/'],
 x:['X','x','@jean_menezes_','https://x.com/jean_menezes_']
}
const projects=[
 ['Sidemed','Saúde','A ideia nasceu com as enchentes de 2024 no Rio Grande do Sul. Hoje, a Sidemed é um passaporte de saúde digital.','https://www.sidemed.com.br/','sidemed-icon.png'],
 ['Dito','Carreira','App para Mac que procura vagas em dezenas de sites, adapta o currículo ao ATS sem inventar nada e prepara cada candidatura.','','dito-icon.png'],
 ['Orbit','Produtividade','E-mail, agenda e assistente de IA num app nativo para Mac.','https://github.com/jeanmenezesmagalhaes/homebrew-orbit','orbit-icon.png'],
 ['Mission Surf','Site','Pesquisa, diagnóstico e novo site para uma surf shop de Pacific Beach que existe desde 1968.','https://mission-surf.vercel.app/','mission-surf-icon.svg'],
 ['Adscendo','Agência','Estúdio que cria sites e apps rápidos para pequenos negócios, feitos para aparecer no Google e no ChatGPT.','https://adscendo.pro/','adscendo-icon.png'],
]
const social=['github','linkedin','x'], quick=['projects','career','contact']
const menu=['home',...quick,'secret','web','note','pc','trash','spotify',...social]
function item(id,cls='',detail=false){
 const [name,icon,desc,url]=routes[id]
 const body=(cls==='q'?glyph(id):ico(icon))+'<span>'+name+(detail?'<small>'+desc+'</small>':'')+'</span>'
 const attr='class="'+cls+'" title="'+name+(url?' (nova aba)':'')+'"'
 return url?ext(url,body,attr):'<button '+attr+' data-id="'+id+'">'+body+'</button>'
}
function list(arr,cls='',details=false){return arr.map(id=>item(id,cls,details)).join('')}
function socials(){return '<div class="socials">'+list(social,'aeroButton')+'</div>'}
// One bio for About me and Readme.txt, so both always say the same thing.
const bio=['Sou Product Manager e há mais de cinco anos crio produtos digitais em saúde, SaaS B2B e inteligência artificial, de startups no começo a plataformas enterprise com clientes ao redor de todo o mundo.',
 'Comecei longe de produto, na logística, e aos poucos a tecnologia e a escalabilidade das soluções foram me chamando. Em 2021 tive minha primeira oportunidade direta com produtos digitais e, desde então, trabalho para criar soluções tecnológicas para o mundo real.',
 'Hoje meu trabalho gira em torno de IA generativa. Na Sidemed, que cofundei, uso LLMs e agentes no produto e montei avaliações que conferem se as informações de saúde estão certas antes de chegarem ao usuário. Também sou Senior Product Manager na Konnect Insights.',
 'Por aqui, deixei uma pista sobre um <button class="secretLink" data-id="secret">projeto secreto</button>.'
].map(text=>'<p>'+text+'</p>').join('')
const profile='<div class="profile"><div class="portrait"><img src="jean.png" alt="Jean Menezes"></div><div class="about"><h1>Jean Menezes</h1><div class="job">Product Manager <span>·</span> Cofundador da '+ext('https://www.sidemed.com.br/','Sidemed')+'</div><div class="place"><svg viewBox="0 0 20 22" aria-hidden="true"><path d="M10 21Q2 12 2 8A8 8 0 1 1 18 8Q18 12 10 21Z" fill="#66839d"/><circle cx="10" cy="8" r="3.4" fill="white"/></svg>Porto Alegre, RS, Brasil</div><div class="bio">'+bio+'</div>'+socials()+'</div></div>'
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
 el('menubar').innerHTML=`<button data-popup="apple" aria-label="Menu Apple" aria-haspopup="true" aria-expanded="false" title="Redes sociais e menu Apple">${ico('mac-logo')}</button>
 <button data-popup="finder" class="finderName">Finder</button>
 <button class="optional" data-popup="file">Arquivo</button>
 <button class="optional" data-popup="go">Ir</button>
 <button class="optional" data-popup="window">Janela</button>
 <button class="optional" data-id="note">Ajuda</button>
 <a class="langSwitch" hreflang="en" href="en.html?lang=en" aria-label="Switch to English" title="English">EN</a>
 <button class="network" data-popup="net" aria-label="Conexões">${glyph('wifi')}</button>
 <button data-popup="spot" aria-label="Buscar no Spotlight">${glyph('search')}</button>
 <button data-popup="control" class="optional" aria-label="Central de Controle">${glyph('controls')}</button>
 <time id="macTime"></time>`
 el('sidebar').innerHTML='<strong>Favoritos</strong>'+['home',...quick].map(shortcut).join('')+'<strong>Na mesa</strong>'+['secret','note','trash'].map(shortcut).join('')
 el('titlebar').insertAdjacentHTML('afterbegin','<button id="sideToggle" aria-label="Mostrar barra lateral" data-popup="favorites">'+glyph('side')+'</button>')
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
 const actions='<button class="mItem" data-action="toggle">'+(win.hidden?'Mostrar janela':'Minimizar')+'</button><button class="mItem" data-action="zoom">'+(win.classList.contains('full')?'Restaurar':'Maximizar')+'</button>'
 popup.innerHTML=list(data[id],'row')+(id==='window'?actions:'')
 const trigger=document.querySelector('[data-popup="'+id+'"]')
 const r=trigger.getBoundingClientRect()
 popup.style.setProperty('--left',Math.max(5,Math.min(innerWidth-232,r.left))+'px')
 if(id==='favorites')popup.style.setProperty('--below',r.bottom+3+'px')
 if(id==='spot'){
   popup.innerHTML='<label class="spotField">'+glyph('search')+'<input id="lookup" type="search" aria-label="Buscar" placeholder="Busca do Spotlight" autocomplete="off"></label><div id="matches"></div>'
   const search=el('lookup')
   search.oninput=()=>{
    const value=norm(search.value.trim())
    let matches=searchRoutes(value)
    el('matches').innerHTML=(value?list(matches,'row')+projects.map((p,i)=>norm(p.join(' ')).includes(value)?projectRow(p,i):'').join(''):list(['home',...quick,'secret'],'row'))||'<p>Nenhum resultado</p>'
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
 ['Sidemed',[['Cofundador','mai 2025 – atual']],'Remoto · Brasil',[
  'Usuários em mais de 17 países, com cerca de 80% de retenção e sem investimento em marketing.',
  'Plataforma com LLMs (Claude) e RAG, com guardrails e avaliações para garantir a precisão das informações clínicas.',
  'Eleita a startup mais promissora do Sul do Brasil em 2025 e aceita no Startup Garage da PUCRS.']],
 ['Konnect Insights',[['Senior Product Manager','fev 2025 – atual']],'Remoto · EUA',[
  'Liderei a localização da plataforma para português e espanhol na América Latina.',
  'Viabilizei mais de US$ 250 mil em oportunidades de expansão na região.',
  'Avaliei a viabilidade técnica de negócios com AT&amp;T, PagBank, Tokio Marine e Drogaria Araujo.']],
 ['Newsis · Grupo Ecore',[['Product Manager','mar 2022 – jun 2025'],['Associate Product Manager','mar 2021 – mar 2022']],'Rio Grande do Sul',[
  'Entreguei de ponta a ponta uma plataforma de chat B2B SaaS multi-tenant usada por mais de 40 empresas.',
  'Levei a plataforma de zero a mais de 10 milhões de mensagens e mais de R$ 400 mil de MRR com automação por chatbot.',
  'Contribuí para um crescimento anual de 30% na receita, de R$ 700 mil para R$ 2 milhões.',
  'Criei indicadores para as 30 unidades franqueadas da Unicontrol e aumentei a receita em R$ 100 mil no primeiro ano.']],
 ['Creare Sistemas',[['Estágio em Compras e Controle Financeiro','jul 2020 – mar 2021']],'Canoas, RS',[
  'Negociei com fornecedores nacionais e controlei dados financeiros no SAP Business One.']],
 ['Cheveste Technology',[['Gestão de Logística e Supply Chain','fev 2019 – mai 2020']],'Canoas, RS',[
  'Aumentei em R$ 375 mil a acurácia do estoque ao revisar os processos de recebimento e devolução.']]
]

const keywords={
 spotify:'música ouvir trilha sonora playlist',
 home:'produto tecnologia product manager design inteligência artificial sidemed porto alegre',
 career:'currículo trabalho carreira formação PUCRS PUC-RS sidemed enchentes canoas porto alegre konnect insights saas saúde inteligência artificial newsis ecore unicontrol creare cheveste',
 secret:'Tom viagens',contact:'e-mail email jeanmenezesmagalhaes@icloud.com'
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
 linkedin:'2,6 mil seguidores',
 github:'Ver perfil',
 x:'64 seguidores'
}
function safariContent(){
 const cards=['linkedin','github','x'].map(id=>{
   const [name,icon,handle,url]=routes[id]
   const label=audience[id]||handle
   return ext(url,ico(icon)+'<strong>'+name+'</strong><span data-count="'+id+'">'+label+'</span>',
     'class="networkCard" title="'+name+' · '+handle+'"')
 }).join('')
 return `<div class="safariPage">
  <h2>Minhas redes</h2>
  <div class="networkList">${cards}</div>
  <div class="playlistHeader"><h3>${ico('spotify')}Minha playlist</h3>${ext(routes.spotify[3],'Abrir no Spotify')}</div>
  <p class="playHint" role="status" hidden></p>
  <div class="playerBox"><div class="playerMount">Carregando Spotify…</div></div>
 </div>`
}

// Keep a single connected Spotify frame while navigating and minimizing.
const view=page.querySelector('.view')
page.insertAdjacentHTML('beforeend',safariContent())
const safariPage=page.querySelector('.safariPage')

function render(){
 const [name,icon]=routes[current]
 const query=input.value.trim()
 el('title').innerHTML=ico(icon)+(query?'Resultados da pesquisa':name)
 el('back').disabled=pos===0;el('forward').disabled=pos===historyIds.length-1
 let body=''
 if(query){
  const check=s=>norm(s).includes(norm(query))
  let found=searchRoutes(query)
  let pr=projects.map((p,i)=>check(p.join(' '))?projectRow(p,i):'').join('')
  body='<h2>Resultados para “'+escapeHTML(query)+'”</h2>'+(found.length||pr?'<div class="rows">'+list(found,'row',true)+'</div>'+pr:'<p>Nenhum resultado. Tente “Sidemed”, “Contato” ou “GitHub”.</p>')
 }else switch(current){
  case 'home':body=profile;break
  case 'pc':body='<h2>Pastas pessoais</h2><div class="rows">'+list(['home',...quick,'secret','web','note'],'row',true)+'</div>';break
  case 'projects':
   body='<h2>Meus projetos</h2>'+
    '<button class="project secretRow" data-id="secret"><i class="appBadge"><img class="app" src="tom-icon.png" alt="" width="44" height="44">'+ico('secret')+'</i><span><strong>Projeto secreto</strong>Tem uma pista nesta pasta. Pode abrir.</span></button>'+
    projects.map(projectRow).join('')
   break
  case 'secret':
   body=`<section class="teaser">
    <div class="letter">
     <div class="letterTop">${ico('mail')} Uma mensagem para você</div>
     <div class="letterBody">
      <img src="tom-icon.png" alt="Ícone do Tom" width="108" height="108">
      <div><h2>Oi, eu sou o Tom.</h2>
       <p>Já sabe pra onde vai viajar?</p>
       <p>O Jean me pediu pra guardar segredo, mas posso dar uma pista. Na sua próxima viagem, tudo começa com uma conversa.</p>
       ${ext('https://falacomotom.com.br/en','Conhecer o Tom','class="aeroButton meetTom"')}
      </div>
     </div>
    </div>
   </section>`
   break
  case 'career':
   body=`<div class="timeline">
    <h2>Minha trajetória</h2>
    <p>Sou Product Manager com mais de cinco anos de experiência em produtos digitais de saúde, SaaS B2B e inteligência artificial. Hoje sou Senior Product Manager na Konnect Insights e cofundador da Sidemed.</p>
    <ol class="jobs">${jobs.map(([company,roles,place,points])=>`<li>
     <div class="jobHead"><h3>${company}</h3><span class="jobMeta">${place}</span></div>
     ${roles.map(([role,period])=>`<div class="role">${role} <span>· ${period}</span></div>`).join('')}
     <ul>${points.map(point=>`<li>${point}</li>`).join('')}</ul>
    </li>`).join('')}</ol>
    <h3>Como nasceu a Sidemed</h3>
    <p>Em maio de 2024, muitas famílias de Canoas perderam exames e receitas nas enchentes do Rio Grande do Sul. Foi daí que nasceu a ideia da Sidemed. Cofundei a empresa para que as pessoas pudessem levar seu histórico de saúde aonde fossem.</p>
    <div class="careerLinks">${ext(routes.linkedin[3],ico('linkedin')+'Ver no LinkedIn','class="aeroButton"')}${ext('https://www.sidemed.com.br/nossa-historia','História da Sidemed','class="aeroButton"')}</div>
   </div>`
   break
  case 'contact':body='<h2>Fale comigo</h2><p>Quer conversar sobre produto, tecnologia ou um projeto? Me escreva por e-mail ou pelo LinkedIn.</p><div class="email">'+ico('mail')+'<a href="mailto:jeanmenezesmagalhaes@icloud.com">jeanmenezesmagalhaes@icloud.com</a><button id="copy" class="aeroButton">Copiar e-mail</button></div>'+socials();break
  case 'web':break
  case 'note':body='<article><h2>Jean Menezes</h2><p class="noteRole">Senior Product Manager na Konnect Insights</p>'+bio+'</article>';break
  case 'trash':body='<div class="empty">'+ico('trash')+'<h2>A Lixeira está vazia.</h2></div>';break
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
 let full=win.classList.toggle('full');el('max').title=full?'Restaurar':'Maximizar';el('max').setAttribute('aria-label',el('max').title)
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
 const day=now.toLocaleDateString('pt-BR',{weekday:'short'}).replace('.','')
 const short=now.toLocaleDateString('pt-BR',{month:'short'}).replace('.','')
 el('macTime').innerHTML='<span>'+day+', '+now.getDate()+' de '+short+'</span> '+now.toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'})
 el('macTime').title=now.toLocaleDateString('pt-BR',{dateStyle:'full'})
 el('macTime').dateTime=now.toISOString()
}
function showPopup(id){
 if(popup.className===id){hidePop();return}
 hidePop();popup.className=id;popup.hidden=false
 if(macMenu(id))return
 switch(id){
 case 'net':popup.innerHTML='<b>'+(navigator.onLine?'Conectado à rede':'Sem conexão de rede')+'</b><p>Atalhos da Internet</p>'+list(social,'row');break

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
  try{await navigator.clipboard.writeText('jeanmenezesmagalhaes@icloud.com');b.innerText='Copiado!';setTimeout(()=>b.innerText='Copiar e-mail',2000)}
  catch{const range=document.createRange();range.selectNodeContents($('.email a'));getSelection().removeAllRanges();getSelection().addRange(range);b.innerText=document.execCommand('copy')?'Copiado!':'E-mail selecionado'}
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

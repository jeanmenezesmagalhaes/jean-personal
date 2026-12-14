(()=>{
 const query=new URLSearchParams(location.search).get('lang')
 const enPage=document.documentElement.lang==='en'
 let saved
 try{
   if(['en','pt'].includes(query))localStorage.setItem('lang',query)
   saved=localStorage.getItem('lang')
 }catch{}
 const preferred=['en','pt'].includes(query)?query:saved
 const english=preferred?preferred==='en':enPage||!navigator.language.toLowerCase().startsWith('pt')
 // Clean URLs: "./" is Portuguese and "en" is English. GitHub Pages serves en.html at /en.
 if(english!==enPage){location.replace((english?'en':'./')+location.hash);return}
 if(query)history.replaceState(null,'',location.pathname+location.hash)
 // The language switch link remembers the choice, so the URL needs no ?lang parameter.
 document.addEventListener('click',e=>{
   const link=e.target.closest('a.langSwitch')
   if(link)try{localStorage.setItem('lang',link.hreflang==='en'?'en':'pt')}catch{}
 })
})()

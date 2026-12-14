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
 if(english!==enPage)location.replace((english?'en.html':'index.html')+location.search+location.hash)
})()

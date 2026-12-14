(()=>{
 const widget=el('spotifyWidget')
 const toggle=widget.querySelector('.playMark')
 const hint=safariPage.querySelector('.playHint')
 const box=safariPage.querySelector('.playerBox')
 const playlistId=new URL(routes.spotify[3]).pathname.split('/').pop()
 const url='https://open.spotify.com/playlist/'+playlistId+'?theme=0'
 let controller,ready=false,playing=false,pending=false,fallback=false,timer

 const sample=safariPage.querySelector('.samplePlay')
 sample.onclick=()=>toggle.click()
 const title=widget.querySelector('strong')
 const playlistUri='spotify:playlist:'+playlistId
 let lastUri,playlistArt
 function displayArt(image,name){
   widget.querySelector('.widgetArt')?.remove()
   if(image)widget.prepend(image)
   widget.classList.toggle('artwork',!!image)
   title.textContent=name||routes.spotify[2]
   status()
 }
 async function artwork(uri){
   if(!uri || uri===lastUri)return
   const [,kind,id]=uri.split(':')
   if(!['track','playlist','episode'].includes(kind)||!id||!/^[a-zA-Z0-9]+$/.test(id))return
   lastUri=uri
   const resource='https://open.spotify.com/'+kind+'/'+id
   try{
     const res=await fetch('https://open.spotify.com/oembed?url='+encodeURIComponent(resource),{credentials:'omit'})
     if(!res.ok)throw new Error('oEmbed '+res.status)
     const meta=await res.json()
     if(!meta.thumbnail_url)throw new Error('Missing cover')
     const image=new Image()
     image.className='widgetArt'
     image.alt=''
     image.src=meta.thumbnail_url
     await image.decode()
     if(uri===playlistUri){
       playlistArt=image
       safariPage.querySelector('.coverLink img').src=image.src
     }
     // A slower response for a previous track must not replace the current cover.
     if(uri===lastUri)displayArt(image,meta.title)
   }catch{
     if(uri===lastUri)displayArt(playlistArt,routes.spotify[2])
   }
 }
 artwork(playlistUri)
 function status(){
   const action=pending?'Cancelar carregamento':(playing?'Pausar ':'Reproduzir ')+title.textContent
   toggle.setAttribute('aria-label',action)
   toggle.title=action
   toggle.setAttribute('aria-busy',String(pending))
   widget.classList.toggle('playing',playing)
   sample.setAttribute('aria-label',action)
   sample.querySelector('path').setAttribute('d',playing||pending?'M5 4h5v16H5zm9 0h5v16h-5z':'M6 3L21 12 6 21Z')
 }
 function settle(active){
   clearTimeout(timer)
   pending=false
   playing=active
   if(active)hint.hidden=true
   status()
 }
 function showPlayer(){
   settle(false)
   hint.textContent='Toque em ▶ no player do Spotify para ouvir aqui.'
   hint.hidden=false
   if(win.hidden || !win.classList.contains('safariWindow'))launch('web')
   page.scrollTop=page.scrollHeight
 }
 function play(){
   clearTimeout(timer)
   timer=setTimeout(showPlayer,5000)
   try{controller.resume()}catch{showPlayer()}
 }
 toggle.onclick=()=>{
   if(fallback)return showPlayer()
   if(pending || playing){
     controller?.pause()
     settle(false)
     return
   }
   pending=true
   status()
   if(ready)play()
   else timer=setTimeout(showPlayer,9000)
 }

 // Keep native controls available if the external controller script is blocked.
 function nativePlayer(){
   if(fallback||ready)return
   fallback=true
   const frame=document.createElement('iframe')
   frame.title='Minha playlist no Spotify'
   frame.allow='autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture'
   frame.src=url.replace('/playlist/','/embed/playlist/')
   box.replaceChildren(frame)
   if(pending)showPlayer()
 }
 window.onSpotifyIframeApiReady=api=>{
   if(fallback)return
   try{
     api.createController(box.querySelector('.playerMount'),{uri:playlistUri,width:'100%',height:352},player=>{
       if(fallback)return
       controller=player
       const frame=box.querySelector('iframe')
       if(frame){
         // Safari starts hidden. Lazy loading would block the desktop Play button.
         frame.loading='eager'
         frame.title='Minha playlist no Spotify'
       }
       player.addListener('playback_started',({data})=>artwork(data.playingURI))
       player.addListener('ready',()=>{
         if(fallback)return
         ready=true
         if(pending)play()
       })
       player.addListener('playback_update',({data})=>{
         artwork(data.playingURI)
         if(fallback || data.isBuffering || (pending && data.isPaused))return
         if(playing===data.isPaused || pending)settle(!data.isPaused)
       })
     })
   }catch{nativePlayer()}
 }
 const script=document.createElement('script')
 script.src='https://open.spotify.com/embed/iframe-api/v1'
 script.onerror=nativePlayer
 document.head.append(script)
 setTimeout(nativePlayer,15000)
})()

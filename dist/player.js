(()=>{
 const widget=el('spotifyWidget')
 const toggle=widget.querySelector('.playMark')
 const hint=safariPage.querySelector('.playHint')
 const box=safariPage.querySelector('.playerBox')
 const playlistId=new URL(routes.spotify[3]).pathname.split('/').pop()
 const url='https://open.spotify.com/playlist/'+playlistId+'?theme=0'
 let controller,ready=false,playing=false,pending=false,fallback=false,timer
 // Phones and tablets only start audio from a tap inside the Spotify player itself.
 // There the widget becomes Spotify's own compact player, so one tap on its ▶ starts the music.
 const inline=matchMedia('(hover:none) and (pointer:coarse) and (max-width:1070px)').matches
 // Spotify replaces the mount element with its frame, so the frame's home is its parent.
 const home=inline?document.createElement('div'):box
 const mount=inline?home.appendChild(document.createElement('div')):box.querySelector('.playerMount')
 if(inline){
   document.documentElement.classList.add('spotifyInline')
   home.className='widgetPlayer'
   widget.append(home)
 }

 const title=widget.querySelector('strong')
 const playlistUri='spotify:playlist:'+playlistId
 let lastUri,playlistArt,toastTimer
 // In-page "now playing" banner. Track data comes from Spotify, so it is set with textContent only.
 const toast=document.createElement('div')
 toast.id='nowPlaying'
 toast.setAttribute('role','status')
 toast.innerHTML='<img alt="" width="48" height="48"><div><small><svg class="ico" aria-hidden="true"><use href="#sym-spotify"/></svg>Tocando agora</small><strong></strong><span></span></div>'
 toast.onclick=()=>toast.classList.remove('show')
 document.body.append(toast)
 function notify(src,name){
   toast.querySelector('img').src=src
   toast.querySelector('strong').textContent=name
   toast.querySelector('span').textContent=routes.spotify[2]+' · Spotify'
   toast.classList.remove('show')
   void toast.offsetWidth
   toast.classList.add('show')
   clearTimeout(toastTimer)
   toastTimer=setTimeout(()=>toast.classList.remove('show'),5000)
 }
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
     if(uri===playlistUri)playlistArt=image
     // A slower response for a previous track must not replace the current cover.
     if(uri===lastUri){
       displayArt(image,meta.title)
       if(kind!=='playlist'&&(playing||pending))notify(image.src,meta.title)
     }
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
 // Phones and tablets only start audio from a tap inside the Spotify player itself,
 // so on touch screens the widget opens that player instead of trying to play from outside.
 const touch=matchMedia('(hover:none) and (pointer:coarse)')
 const link=el('playlistLink')
 function touchLabel(){
   const label=touch.matches?'Ouvir a playlist aqui':link.dataset.label
   link.setAttribute('aria-label',label)
   link.title=label
 }
 link.dataset.label=link.getAttribute('aria-label')
 touchLabel()
 touch.addEventListener?.('change',touchLabel)
 link.addEventListener('click',e=>{
   if(!touch.matches)return
   e.preventDefault()
   showPlayer()
 })
 toggle.onclick=()=>{
   if(fallback || (touch.matches && !playing && !pending))return showPlayer()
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
   home.replaceChildren(frame)
   if(pending)showPlayer()
 }
 window.onSpotifyIframeApiReady=api=>{
   if(fallback)return
   try{
     api.createController(mount,{uri:playlistUri,width:'100%',height:inline?80:352},player=>{
       if(fallback)return
       controller=player
       const frame=home.querySelector('iframe')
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

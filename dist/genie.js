// A minimized window keeps its own navigation, scroll offsets and geometry.
const shelf = new Map()
let flight = null
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)')
const dockGroup = document.createElement('div')
dockGroup.className = 'dockGroup'
dockGroup.setAttribute('role', 'group')
dockGroup.setAttribute('aria-label', 'Janelas minimizadas')

// Reuse the live responsive window styles for inert copies without duplicating IDs.
function prepareWindowStyles(){
 const ids = new Set(['win', 'sideToggle', ...Array.from(win.querySelectorAll('[id]'), n => n.id), 'copy'])
 const selector = /#([a-zA-Z][\w-]*)/g
 function rulesForCopies(rules){
  let text = ''
  for(const rule of rules){
   if(rule.type === CSSRule.MEDIA_RULE){
    const children = rulesForCopies(rule.cssRules)
    if(children)text += '@media '+rule.conditionText+'{'+children+'}'
   }else if(rule.selectorText){
    const copy = rule.selectorText.replace(selector, (token,id) =>
     ids.has(id) ? ':is([data-part="'+id+'"],#unused-window-id)' : token)
    if(copy!==rule.selectorText)text += copy+'{'+rule.style.cssText+'}'
   }
  }
  return text
 }
 const css = document.createElement('style')
 css.textContent = Array.from(document.styleSheets, sheet => {
   if(!sheet.href || new URL(sheet.href).origin!==location.origin)return ''
   return rulesForCopies(sheet.cssRules)
 }).join('\n')
 document.head.append(css)
}
function windowCopy(rect){
 const copy = win.cloneNode(true)
 copy.querySelector('.safariPage[hidden]')?.remove()
 // Do not start a new music player in each snapshot or animation strip.
 for(const frame of copy.querySelectorAll('iframe')){
   const placeholder=document.createElement('div')
   placeholder.className='playerSnapshot'
   placeholder.innerHTML=ico('spotify')+'Spotify'
   frame.replaceWith(placeholder)
 }
 for(const n of [copy, ...copy.querySelectorAll('[id]')]){
  n.dataset.part = n.id
  n.removeAttribute('id')
 }
 copy.inert = true
 copy.setAttribute('aria-hidden','true')
 copy.style.cssText = 'width:'+rect.width+'px!important;height:'+rect.height+'px!important'
 copy.classList.add('replica')
 return copy
}
function syncScroll(container, offsets){
 for(const area of container.querySelectorAll('[data-part="page"],[data-part="sidebar"]')){
  const y = offsets[area.dataset.part]
  if(y) area.scrollTop = y
 }
}
function savedWindow(){
 const rect = win.getBoundingClientRect()
 const visual = windowCopy(rect)
 const label = el('title').textContent
 const tile = document.createElement('button')
 tile.type = 'button'
 tile.className = 'windowTile'
 tile.dataset.restore = current
 tile.dataset.label = label
 tile.setAttribute('aria-label', 'Restaurar '+label)
 const image = document.createElement('div')
 image.className = 'windowImage'
 image.append(visual)
 tile.append(image)
 const icon = ['web','note','contact','projects','trash'].includes(current) ? routes[current][1] : 'mac-finder'
 tile.insertAdjacentHTML('beforeend',ico(icon))
 return {tile,rect,visual,image,id:current,scroll:{page:page.scrollTop,sidebar:el('sidebar').scrollTop},
    trail:historyIds.slice(),pos,query:input.value,full:win.classList.contains('full'),
    viewport:[innerWidth,innerHeight],left:win.style.left,top:win.style.top}
}
function mountShelf(){
 const dock = el('pinned')
 dock.classList.toggle('hasWindows',shelf.size>0)
 dock.style.setProperty('--window-count',shelf.size)
 if(!shelf.size)return
 dockGroup.replaceChildren(...Array.from(shelf.values(),s=>s.tile))
 dock.insertBefore(dockGroup,dock.lastElementChild)
 fitTiles()
}
function fitTiles(){
 if(!dockGroup.isConnected)return
 const size = dockGroup.firstElementChild?.clientWidth
 if(!size)return
 for(const {rect,visual,image,scroll} of shelf.values()){
   const scale = Math.min((size-2)/rect.width,(size-5)/rect.height)
   visual.style.setProperty('top','0px','important')
   visual.style.setProperty('transform','scale('+scale+')','important')
   image.style.width = rect.width*scale+'px'
   image.style.height = rect.height*scale+'px'
   syncScroll(image,scroll)
 }
}
function clamp01(x){return Math.min(1,Math.max(0,x))}
function ease(x){return .5-.5*Math.cos(Math.PI*clamp01(x))}
function blend(x,y,t){return x+(y-x)*t}

// The lower edge travels first. Adjacent strips share their projected edges,
// so the window bends continuously as the top catches up with the bottom.
function animateWindow(state,restoring,done){
 const from = win.getBoundingClientRect()
 const to = state.image.getBoundingClientRect()
 if(reduceMotion.matches || !to.width || !from.width || !from.height) return done()
 const layer = document.createElement('div')
 layer.className = 'genieLayer'
 layer.inert = true
 layer.setAttribute('aria-hidden','true')
 const pieces = Math.min(36, Math.max(22,Math.round(from.height/17)))
 const h = from.height/pieces
 const source = windowCopy(from)
 const bands = []
 for(let i=0;i<pieces;i++){
   const outer=document.createElement('div')
   outer.className='genieStrip'
   outer.style.width=from.width+'px'
   outer.style.height=(h+(i===pieces-1?0:1))+'px'
   const inner=source.cloneNode(true)
   inner.style.setProperty('top',(-i*h)+'px','important')
   outer.append(inner)
   bands.push(outer)
   layer.append(outer)
 }
 document.body.append(layer)
 syncScroll(layer,state.scroll)
 state.tile.classList.add('traveling')
 win.classList.add('inFlight')
 win.inert = true
 const duration = restoring?485:550
 let frame, start
 function finish(){
   if(flight!==finish)return
   flight=null
   cancelAnimationFrame(frame)
   layer.remove()
   win.inert=false
   win.classList.remove('inFlight')
   state.tile.classList.remove('traveling')
   done()
 }
 flight=finish
 function draw(progress){
   const t=restoring?1-progress:progress
   const top=blend(from.top,to.top,ease((t-.21)/.79))
   const bottom=blend(from.bottom,to.bottom,ease(t/.65))
   const points=[]
   for(let i=0;i<=pieces;i++){
     const v=i/pieces
     const k=ease((t-.44*(1-v))/.56)
     const y=top+(bottom-top)*(v+.48*Math.sin(Math.PI*t)*v*(1-v))
     points.push({x:blend(from.left,to.left,k), w:blend(from.width,to.width,k), y})
   }
   for(let i=0;i<pieces;i++){
     const a=points[i],b=points[i+1], r=a.w/b.w
     // Map this rectangle into a trapezoid, with perspective along y only.
     bands[i].style.transform='matrix3d('+[a.w/from.width,0,0,0,
       (b.x*r-a.x)/h,(b.y*r-a.y)/h,0,(r-1)/h,
       0,0,1,0,a.x,a.y,0,1].join(',')+')'
   }
 }
 function step(now){
   if(start===undefined)start=now
   const progress=clamp01((now-start)/duration)
   if(progress===1)return finish()
   draw(progress)
   frame=requestAnimationFrame(step)
 }
 draw(0)
 frame=requestAnimationFrame(step)
}
function minimizeMac(){
 if(win.hidden||flight)return
 if(win.contains(document.activeElement))document.activeElement.blur()
 const saved=savedWindow()
 shelf.set(current,saved)
 macDock()
 dockGroup.scrollLeft=dockGroup.scrollWidth
 animateWindow(saved,false,()=>{
   win.hidden=true
   saved.tile.focus({preventScroll:true})
 })
}
function restoreMac(id){
 if(flight)flight()
 const saved=shelf.get(id)
 if(!saved)return
 hidePop()
 current=id
 historyIds=saved.trail.slice()
 pos=saved.pos
 input.value=saved.query
 closed=false
 win.hidden=false
 center()
 if(saved.left && saved.viewport[0]===innerWidth && saved.viewport[1]===innerHeight){
   win.style.left=saved.left
   win.style.top=saved.top
   win.style.transform='none'
 }
 if(win.classList.contains('full')!==saved.full)maximize()
 render()
 page.scrollTop=saved.scroll.page
 el('sidebar').scrollTop=saved.scroll.sidebar
 const tile=saved.tile.getBoundingClientRect(),tray=dockGroup.getBoundingClientRect()
 if(tile.right>tray.right)dockGroup.scrollLeft+=tile.right-tray.right
 if(tile.left<tray.left)dockGroup.scrollLeft+=tile.left-tray.left
 animateWindow(saved,true,()=>{
   shelf.delete(id)
   macDock()
   el('min').focus({preventScroll:true})
 })
}
function finishFlight(){if(flight)flight()}
document.addEventListener('visibilitychange',finishFlight)
 window.addEventListener('resize',()=>{finishFlight();fitTiles()})
 document.addEventListener('pointerdown',finishFlight,true)
 document.addEventListener('keydown',finishFlight,true)
 window.addEventListener('pageshow',finishFlight)

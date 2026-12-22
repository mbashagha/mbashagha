// The dates, timeline viewer and turntable all use the same art.
const {current,retro,catalogue}=Shelf
const urls='/orchard/'+current.objects+'/'
const phoneCopy='The Wise and Facebook apps sit side by side on the bottom row.'
for(const img of document.querySelectorAll('img[data-year]')){
 const year=img.dataset.year
 const base=urls+year
 const card=img.closest('.sk-model')
 if(year==='2018')img.closest('button')?.setAttribute('aria-description',phoneCopy)
 if(card && !retro){
   img.srcset=base+'-s.webp 224w, '+base+'.webp 896w'
   img.sizes='(max-width:680px) 84px, (max-width:1050px) 160px, 236px'
 }
 img.src=base+(card?'.webp':'-s.webp')
}
for(const badge of document.querySelectorAll('[data-paint=icon]'))badge.src='/orchard/paint/'+(catalogue.mower==='park'?'red':catalogue.mower)+'-icon.webp'
addEventListener('portfolio:detail',event=>{
 const button=document.querySelector('.sk-orbit .turn')
 if(event.detail.year==='2018')button.setAttribute('aria-description',phoneCopy)
 else button.removeAttribute('aria-description')
})
function updateView(){
 const hero=document.querySelector('.sh-plinth .mount img')
 if(!hero?.offsetParent||hero.dataset.printSrc||document.documentElement.dataset.at==='play')return
 const url='/orchard/paint/'+catalogue.mower
 if(hero.dataset.set===url)return
 hero.dataset.set=url
 if(!retro){
   hero.sizes=catalogue.mower==='park'?Shelf.gardenSizes:'(max-width:735px) min(83vw,36vh), (max-width:1160px) 42vw, min(45vw,52vh)'
   hero.srcset=catalogue.mower==='park'?url+'-s.webp 768w, '+url+'.webp 1500w':url+'-s.webp 668w, '+url+'.webp 1200w'
 }
 hero.src=url+'.webp'
}
updateView()
for(const name of ['portfolio:cover','portfolio:open'])addEventListener(name,updateView)
const caps=()=>document.querySelectorAll('.sk-view button').forEach(el=>{
 if(el.getAttribute('aria-pressed')==='true')el.dataset.cap='minor'
 else delete el.dataset.cap
})
new MutationObserver(caps).observe(document.querySelector('.sk-view'),{subtree:true,attributes:true,attributeFilter:['aria-pressed']})
caps()

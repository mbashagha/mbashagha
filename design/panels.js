// A modal is one step in browser history, regardless of how many of its
// years were browsed. URL fragments can also be opened without the viewer.
export function storyDate(hash,edition){
 if(hash==='#channels')return '2023'
 const match=hash?.match(/^#(channels|object)-(\d{4})$/)
 if(!match||!document.getElementById('y'+match[2]))return ''
 if(match[1]==='channels'&&edition==='almanac'&&Number(match[2])>=2022)return match[2]
 if(match[1]==='object'&&edition==='shelf')return match[2]
 return ''
}
export function panelHistory(edition,catalog){
 const panel=document.querySelector('#lf-detail,#sk-panel')
 if(!panel)return
 const book=edition==='almanac'
 const fragment=date=>book&&date==='2023'?'#channels':(book?'#channels-':'#object-')+date
 let context=null,returning=null,backing=false
 const capture=event=>{
   const date=String(event.detail?.year)
   if(!panel.open||!/^\d{4}$/.test(date))return
   const here=new URL(location.href)
   const start=!context
   const direct=storyDate(here.hash,edition)
   const inside=!!history.state?.portfolioDetail
   if(start){
      const from=new URL(location.href)
      if(direct)from.hash=book?'y2023':'y'+date
      context={from:from.href,step:!catalog&&(!direct||inside),write:!direct&&!catalog,place:history.state?.place||event.detail.place||'row'}
   }
   here.searchParams.set('view','portfolio')
   here.hash=fragment(date)
   if(here.href===location.href)return
   const method=start&&context.write?'pushState':'replaceState'
   try{history[method]({stage:'work',portfolioDetail:context.step,place:context.place},'',here)}
      catch(error){
        if(error.name!=='SecurityError')throw error
        if(method==='pushState')context.step=false
      }
 }
 addEventListener('portfolio:detail',capture)
 // Restoring an in-page selection must not rebuild the work page underneath.
 addEventListener('popstate',event=>{
   if(returning){
     const choice=returning
     returning=null
     event.stopImmediatePropagation()
     // WebKit can focus the fragment target after the dialog returned focus
     // to its opening control. Only correct that specific focus transfer.
     const focus=document.activeElement
     if(choice.trigger&&focus?.id&&'#'+focus.id===location.hash&&choice.trigger.getClientRects().length){
       choice.trigger.focus({preventScroll:true})
     }
     if(choice.year)dispatchEvent(new CustomEvent('portfolio:year',{detail:choice.year}))
     return
   }
   if(!panel.open&&history.state?.portfolioDetail&&storyDate(location.hash,edition)){
     // Forward to a story previously opened from the lead item or the shelf.
     const year=storyDate(location.hash,edition)
     event.stopImmediatePropagation()
     dispatchEvent(new CustomEvent('portfolio:channels',{detail:{year,place:history.state.place}}))
     return
   }
   if(context&&panel.open){
     if(!storyDate(location.hash,edition)&&context.step){
       event.stopImmediatePropagation()
       backing=true
       panel.close()
     }else context=null
   }
 },true)
 panel.addEventListener('close',()=>{
   if(panel.open)return
   const old=context
   context=null
   if(!old)return
   const number=panel.querySelector('#sk-date')?.textContent.slice(0,4)
   const tile=number&&document.querySelector('#y'+number+' .sk-model')
   const year=tile&&!panel.hasAttribute('data-shortcut')?'y'+number:''
   if(backing){
     backing=false
     return
   }
   if(!storyDate(location.hash,edition))return
   if(old.step&&history.state?.portfolioDetail&&history.length>1){
     const trigger=book?document.querySelector(old.place==='intro'?'.alm-feature':'.lf-open'):year?tile:null
     returning={year,trigger}
     history.back()
   }else{
     const to=new URL(old.from)
     if(year)to.hash=year
     history.replaceState({stage:'work'},'',to)
   }
 },true)
}

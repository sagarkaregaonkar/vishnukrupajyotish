const products=[
 ['माणिक','ruby manik लाल','लाल रंगाचे, चौकोनी आकाराचे रत्न. अंगठी किंवा लॉकेटसाठी हवे असल्यास कॅरेट आणि माप कळवा.'],
 ['टायगर आय ब्रेसलेट','tiger eye bracelet टायगर आय ब्रॅसलेट','सोनेरी आणि तपकिरी छटांचे गोल मणी. योग्य आकारासाठी मनगटाचा घेर सेंटीमीटरमध्ये कळवा.'],
 ['पुष्कराज अंगठी','yellow sapphire gold ring pukhraj सोन्याची','पिवळ्या रत्नाभोवती नक्षीदार कडा असलेली अंगठी. धातू, रत्नाचे वजन आणि अंगठीचे माप यानुसार किंमत विचारा.'],
 ['पाचू','emerald panna pachoo हिरवा','हिरव्या रंगाचे, आयताकृती पैलू असलेले रत्न. हवे असलेले वजन आणि रत्नाच्या प्रमाणपत्राबद्दल विचारा.'],
 ['अमेथिस्ट ब्रेसलेट','amethyst bracelet जांभळा ब्रॅसलेट','जांभळ्या छटांच्या मण्यांचे ब्रेसलेट. मण्यांचा आकार आणि मनगटाचा घेर कळवून उपलब्ध पर्याय विचारा.'],
 ['मोत्याची अंगठी','pearl silver ring moti मोती चांदी','पांढऱ्या मोत्याची साध्या बांधणीतील अंगठी. मोत्याचा व्यास, धातू आणि अंगठीचे माप याबद्दल विचारा.']
].map(([name,keywords,description],id)=>({id,name,keywords,description,category:id%3}))
const types=['रत्ने','ब्रेसलेट्स','अंगठ्या'],number=n=>n.toLocaleString('mr-IN')
const dialog=$('dialog'),panel=$('#panel'),input=$('input'),key='vishnukrupa-cart-v1'
const current=new URLSearchParams(location.search).get('category')
let filter=['0','1','2'].includes(current)?Number(current):-1
let saved={}
try{saved=JSON.parse(localStorage.getItem(key))||{}}catch{}
const cart=products.map(({id})=>Number.isInteger(saved[id])&&saved[id]>0&&saved[id]<=99?saved[id]:0)
const total=()=>cart.reduce((a,b)=>a+b,0)
function update(){
 $('#count').textContent=number(total())
 try{localStorage.setItem(key,JSON.stringify(cart))}catch{}
}
function photo(p){return '<img src="item'+p.id+'.webp" alt="'+p.name+'">'}
function render(){
 const query=input.value.trim().toLowerCase()
 const list=products.filter(p=>(filter===-1||filter===p.category)&&[p.name,p.keywords,types[p.category]].join(' ').toLowerCase().includes(query))
 $('#filters').innerHTML=['सर्व',...types].map((n,i)=>'<button data-filter="'+(i-1)+'" aria-pressed="'+(filter===i-1)+'">'+n+'</button>').join('')
 $('#results').textContent=number(list.length)+' वस्तू'
 $('#catalog').innerHTML=list.map(p=>`<article><button data-open="${p.id}"><div class="photo">${photo(p)}</div><small>${types[p.category]}</small><h2>${p.name}</h2></button>
 <div class="row"><button data-open="${p.id}">तपशील पहा</button><button class="add" data-add="${p.id}" ${cart[p.id]>=99?'disabled':''}>${cart[p.id]>=99?'मर्यादा ९९':'+ कार्टमध्ये ठेवा'}</button></div></article>`).join('')||'<div class="empty">या शोधाशी जुळणारी वस्तू सापडली नाही.<button data-filter="-1">सर्व वस्तू पहा</button></div>'
}
function display(html,mode){
 panel.innerHTML=html
 dialog.className=mode
 if(!dialog.open)dialog.showModal()
 dialog.scrollTop=0
 $('#close').focus({preventScroll:true})
}
function details(p){
 display(`<div class="preview">${photo(p)}</div><div class="pad"><strong>${types[p.category]}</strong><h2 id="heading">${p.name}</h2><p>${p.description}</p><small>प्रातिनिधिक छायाचित्र · किंमत चौकशीवर</small><button class="btn" data-add="${p.id}" ${cart[p.id]>=99?'disabled':''}>${cart[p.id]>=99?'मर्यादा ९९':'+ कार्टमध्ये ठेवा'}</button><button data-cart>कार्ट पहा (${number(total())})</button></div>`,'details')
}
function bag(checkout=false){
 const lines=products.filter(p=>cart[p.id])
 const rows=lines.map(({id,name})=>`<div class="entry">${photo(products[id])}<div><b>${name}</b>${checkout?'<p>संख्या · '+number(cart[id])+'</p>':`<div class="qty"><button aria-label="${name} कमी करा" data-minus="${id}" ${cart[id]===1?'disabled':''}>−</button><output>${number(cart[id])}</output><button aria-label="${name} वाढवा" data-add="${id}" ${cart[id]===99?'disabled':''}>+</button></div>`}</div>${checkout?'':'<button class="remove" data-remove="'+id+'">काढा</button>'}</div>`).join('')
 const message='नमस्कार, खालील वस्तूंची किंमत, उपलब्धता आणि प्रत्यक्ष छायाचित्रे कळवाल का?\n'+lines.map(p=>p.name+' × '+cart[p.id]).join('\n')+'\nकृपया एकूण किंमत व वितरणाचा खर्चही कळवा.'
 display(`<div class="pad"><h2 id="heading">${checkout?'चौकशीचा आढावा':'माझे कार्ट'} (${number(total())})</h2>${rows||'<p>कार्ट रिकामे आहे.</p>'}
 ${!lines.length?'':checkout?`<p>WhatsApp मध्ये तयार केलेला संदेश तपासून पाठवा. किंमत व उपलब्धता कळल्यानंतरच ऑर्डर निश्चित करा.</p><a class="btn" href="https://wa.me/919527995246?text=${encodeURIComponent(message)}" target="_blank" rel="noopener">WhatsApp वर चौकशी करा</a><button data-cart>कार्टमध्ये बदल करा</button>`:'<p>किंमत आणि उपलब्धता केंद्राकडून कळवली जाईल.</p><button class="btn" data-review>चौकशीसाठी पुढे जा</button>'}
 ${checkout?'':'<button data-back>खरेदी सुरू ठेवा</button>'}</div>`,'drawer')
}
input.oninput=render
$('#close').onclick=()=>dialog.close()
$('#cart').onclick=()=>bag()
document.addEventListener('click',e=>{
 const button=e.target.closest('button')
 if(!button)return
 const d=button.dataset
 if('filter' in d){
 filter=Number(d.filter);input.value=''
 history.replaceState(null,'',filter<0?'shop.html':'shop.html?category='+filter)
 render();$('#filters [aria-pressed=true]').focus({preventScroll:true})
 }
 if('open' in d)details(products[d.open])
 if('cart' in d)bag()
 if('review' in d)bag(true)
 if('back' in d)dialog.close()
 const id=d.add??d.minus??d.remove
 if(id!==undefined){
 const y=dialog.className==='drawer'&&dialog.open?dialog.scrollTop:0
 cart[id]='remove' in d?0:Math.max(0,Math.min(99,cart[id]+('add' in d?1:-1)))
 update();render();bag();dialog.scrollTop=y
 }
})
update();render()

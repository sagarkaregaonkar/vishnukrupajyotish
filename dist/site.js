const dlg=$('dialog[aria-labelledby="topic"]'),sel=$("#request select")
const services=[
['ज्योतिषशास्त्र','जन्मपत्रिका, विवाह किंवा करिअरविषयी चर्चेसाठी जन्मतारीख, अचूक जन्मवेळ आणि जन्मस्थान जवळ ठेवा.','<rect x="6" y="6" width="36" height="36" rx="2"/><path d="M6 6l36 36M6 42 42 6M24 6l18 18-18 18L6 24Z"/>'],
['वास्तुशास्त्र','घर किंवा कार्यालयाच्या वास्तूविषयी मार्गदर्शनासाठी जागेचा नकाशा आणि मुख्य दरवाजाची दिशा उपयोगी ठरते.','<path d="M3 23 24 5l21 18M9 19v23h30V19M17 42V25h14v17M24 25v17M6 42h36"/><circle cx="24" cy="17" r="3"/>'],
['रत्नशास्त्र','रत्नाची निवड, त्याचे वजन आणि ते धारण करण्याची पद्धत याबद्दल गुरुजींशी चर्चा करा.','<path d="M4 18 13 7h22l9 11-20 24ZM4 18h40M13 7l3 11 8 24 8-24 3-11M16 18 24 7l8 11"/>'],
['अंकशास्त्र','नाव आणि जन्मतारखेवर आधारित अंकशास्त्रीय मार्गदर्शनासाठी नावाचे अचूक स्पेलिंग आणि जन्मतारीख जवळ ठेवा.','<circle cx="24" cy="24" r="20"/><text x="24" y="30" text-anchor="middle" font-size="20" fill="currentColor" stroke="none">१२३</text>'],
['पूजा-अनुष्ठान','पूजेचा प्रकार, ठिकाण आणि अपेक्षित तारीख कळवून मुहूर्त व आवश्यक साहित्याची माहिती घ्या.','<path d="M4 24Q24 31 44 24Q38 39 24 39T4 24ZM17 38l-4 5h22l-4-5M24 23Q12 19 26 4Q24 10 30 15Q32 21 24 23ZM10 11l4 5M38 11l-4 5M5 18l6 2m26 0 6-2"/>']]
services.forEach(([n,d,icon],i)=>{sel.add(new Option(n));let el=document.createElement('button');el.innerHTML='<svg viewBox="0 0 48 48">'+icon+'</svg>'+n;el.onclick=()=>show(i);$('#list').append(el)})
document.querySelectorAll('.book').forEach(b=>b.onclick=()=>show(0))
$('#close').onclick=()=>dlg.close()
;['रत्ने','ब्रेसलेट्स','अंगठ्या'].forEach((n,i)=>{let b=document.createElement('button');b.innerHTML='<img loading="lazy" alt="" src="shop'+i+'.webp"><span>'+n+'<small>चौकशी करा</small></span>';b.onclick=()=>location.href='shop.html?category='+i;$('#goods').append(b)})
for(let i=0;i<55;i++){let dot=document.createElement('i');dot.style.cssText='left:'+Math.random()*100+'%;top:'+Math.random()*100+'%;animation-delay:-'+Math.random()*9+'s';$('#dust').append(dot)}
const signs=[
 ['मेष','मंगळ','नव्या कामाला सुरुवात करताना कोणत्या गोष्टींची तयारी करावी?'],
 ['वृषभ','शुक्र','घर आणि कामाच्या जबाबदाऱ्यांमध्ये समतोल कसा साधावा?'],
 ['मिथुन','बुध','शिक्षणातील विविध पर्यायांमधून दिशा कशी निवडावी?'],
 ['कर्क','चंद्र','कुटुंबासोबत नव्या घरात प्रवेश करण्यासाठी मुहूर्त कसा ठरवावा?'],
 ['सिंह','सूर्य','कामात नवी जबाबदारी स्वीकारताना कोणत्या गुणांवर भर द्यावा?'],
 ['कन्या','बुध','अभ्यास आणि कामाचे नियोजन करताना कशाला प्राधान्य द्यावे?'],
 ['तूळ','शुक्र','विवाहासाठी पत्रिका पाहताना कोणते मुद्दे समजून घ्यावेत?'],
 ['वृश्चिक','मंगळ','दीर्घकाळ रखडलेल्या कामाची पुन्हा सुरुवात कशी करावी?'],
 ['धनु','गुरू','उच्च शिक्षणासाठी दूर जाण्याचा विचार करताना काय लक्षात घ्यावे?'],
 ['मकर','शनी','दीर्घकालीन उद्दिष्टांसाठी कामाचे टप्पे कसे ठरवावेत?'],
 ['कुंभ','शनी','मित्रांसोबत नवीन उपक्रम सुरू करण्यापूर्वी कोणती चर्चा करावी?'],
 ['मीन','गुरू','दैनंदिन जीवनात उपासनेसाठी नियमित वेळ कसा राखावा?']
]
const mr=n=>n.toLocaleString('mr-IN'),choice=$('#choice')
let active=0,turn=0
choice.add(new Option('माहीत नाही / सांगायची नाही',''))
signs.forEach(([name],i)=>{
 choice.add(new Option(name,name))
 const el=document.createElement('button'),a=i*Math.PI/6
 el.style.left=50+39*Math.sin(a)+'%'
 el.style.top=50-39*Math.cos(a)+'%'
 el.innerHTML='<span aria-hidden="true">'+String.fromCharCode(0x2648+i)+'</span>'+name
 el.onclick=()=>pick(i)
 $('.wheel').append(el)
})
function pick(i){
 i=(i+12)%12
 turn+=((i-active+18)%12-6)*30
 active=i
 $('#dailyLink').href='daily.html?sign='+i+'#forecast'
 const [name,lord,question]=signs[i]
 $('#orbit').style.transform='rotate('+turn+'deg)'
 document.querySelectorAll('.wheel button').forEach((b,j)=>b.setAttribute('aria-pressed',i===j))
 $('#core').innerHTML='<span>'+String.fromCharCode(0x2648+i)+'</span>'+name
 $('#reading').innerHTML='<div><b>'+name+'</b> राशीस्वामी · '+lord+' &nbsp; | &nbsp; तत्त्व · '+['अग्नी','पृथ्वी','वायू','जल'][i%4]+'</div><small>गुरुजींना विचारता येईल असा प्रश्न</small><p>'+question+'</p>'
 $('#position').textContent=mr(i+1)+' / १२'
}
pick(0)
$('#prev').onclick=()=>pick(active-1)
$('#next').onclick=()=>pick(active+1)
$('#askSign').onclick=()=>show(0,signs[active][0])
const day=$('#day'),hour=$('#hour'),form=$('#request'),review=$('#review')
const today=()=>new Date(Date.now()+19800000).toISOString().slice(0,10)
sel.onchange=()=>{
 $('#detail').textContent=services[sel.selectedIndex][1]
 $('#signRow').hidden=sel.selectedIndex!==0
}
function edit(){
 form.hidden=false;review.hidden=true
 $('#topic').textContent='भेटीची वेळ ठरवा'
 $('#type').textContent='वैयक्तिक मार्गदर्शन'
 $('#error').textContent=''
 day.min=today()
 dlg.scrollTop=0
}
function show(i,sign=''){
 edit();sel.selectedIndex=i;choice.value=sign;sel.onchange();dlg.showModal()
}
$('#edit').onclick=edit
function validTime(){
 const t=Date.parse(day.value+'T'+hour.value+':00+05:30')
 if(t>Date.now())return true
 edit();$('#error').textContent='कृपया पुढील तारीख किंवा आतापेक्षा पुढची वेळ निवडा.';hour.focus();return false
}
form.onsubmit=e=>{
 e.preventDefault()
 if(!validTime())return
 const when=new Date(day.value+'T'+hour.value+':00+05:30').toLocaleString('mr-IN',{dateStyle:'long',timeStyle:'short',hour12:false,timeZone:'Asia/Kolkata'})
 const sign=sel.selectedIndex===0&&choice.value?'\nरास · '+choice.value:''
 const birthTime=$('#birthTime').value
 const birth=birthTime?'\nजन्मवेळ · '+birthTime.replace(/\d/g,d=>mr(Number(d))):''
 const msg='नमस्कार गुरुजी, माझे नाव '+$('#visitor').value.trim()+' आहे.\nविषय · '+sel.value+sign+birth+'\nभेटीसाठी पसंतीची वेळ · '+when+' (भारतीय वेळ)\nया वेळी भेट शक्य आहे का?'
 $('#draft').textContent=msg
 $('#wa').href='https://wa.me/919527995246?text='+encodeURIComponent(msg)
 form.hidden=true;review.hidden=false;$('#type').textContent='भेटीची विनंती';$('#topic').textContent='संदेश तपासा'
 dlg.scrollTop=0;$('#wa').focus()
}
$('#wa').onclick=e=>{if(!validTime())e.preventDefault()}
if('IntersectionObserver' in window){
 const observer=new IntersectionObserver(items=>items.forEach(item=>{if(item.isIntersecting){item.target.classList.add('seen');observer.unobserve(item.target)}}))
 document.querySelectorAll('.feature,.block,#goods,.gallery-head,.photo-mosaic,.visit').forEach(el=>observer.observe(el))
}

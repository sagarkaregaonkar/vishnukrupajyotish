const A=globalThis.Astronomy||(typeof require==='function'?require('./astro.js'):null)
const pune=new A.Observer(18.5204,73.8567,0), zone='Asia/Kolkata'
const fmt=(date,opts)=>date.toLocaleString('mr-IN',{timeZone:zone,...opts})
const time=d=>fmt(new Date(Math.round(d.getTime()/60000)*60000),{hour:'2-digit',minute:'2-digit',hourCycle:'h23'})
const norm=x=>(x%360+360)%360
const rashis='मेष वृषभ मिथुन कर्क सिंह कन्या तूळ वृश्चिक धनु मकर कुंभ मीन'.split(' ')
function calculate(key){
 const start=new Date(key+'T00:00:00+05:30')
 const rise=A.SearchRiseSet('Sun',pune,1,start,1).date,set=A.SearchRiseSet('Sun',pune,-1,start,1).date
 const ayan=23.8571+(rise.getTime()-Date.UTC(2000,0,1,12))/31557600000*0.013969
 const moon=norm(A.EclipticGeoMoon(rise).lon-ayan),sun=norm(A.SunPosition(rise).elon-ayan)
 const diff=norm(moon-sun),t=Math.floor(diff/12),k=Math.floor(diff/6)
 const tithi=['प्रतिपदा','द्वितीया','तृतीया','चतुर्थी','पंचमी','षष्ठी','सप्तमी','अष्टमी','नवमी','दशमी','एकादशी','द्वादशी','त्रयोदशी','चतुर्दशी',t===14?'पौर्णिमा':'अमावास्या'][t%15]
 const star='अश्विनी भरणी कृत्तिका रोहिणी मृगशीर्ष आर्द्रा पुनर्वसू पुष्य आश्लेषा मघा पूर्वाफाल्गुनी उत्तराफाल्गुनी हस्त चित्रा स्वाती विशाखा अनुराधा ज्येष्ठा मूळ पूर्वाषाढा उत्तराषाढा श्रवण धनिष्ठा शततारका पूर्वाभाद्रपदा उत्तराभाद्रपदा रेवती'.split(' ')[Math.floor(moon*27/360)]
 const yoga='विष्कंभ प्रीती आयुष्मान सौभाग्य शोभन अतिगंड सुकर्मा धृती शूल गंड वृद्धी ध्रुव व्याघात हर्षण वज्र सिद्धी व्यतीपात वरीयान परिघ शिव सिद्ध साध्य शुभ शुक्ल ब्रह्म इंद्र वैधृती'.split(' ')[Math.floor(norm(moon+sun)*27/360)]
 const karan=k===0?'किंस्तुघ्न':k>56?['शकुनी','चतुष्पाद','नाग'][k-57]:['बव','बालव','कौलव','तैतिल','गर','वणिज','विष्टी'][(k-1)%7]
 return {rise,set,sign:Math.floor(moon/30),fields:{'वार':fmt(rise,{weekday:'long'}),'तिथी':(t<15?'शुक्ल ':'कृष्ण ')+tithi,'नक्षत्र':star,'योग':yoga,'करण':karan,'चंद्ररास':rashis[Math.floor(moon/30)]}}
}
if(typeof document==='undefined')module.exports=calculate
else{
const festivals={
'2026-12-15':'चंपाषष्ठी','2026-12-20':'गीता जयंती','2026-12-23':'दत्त जयंती',
'2027-01-03':'सफला एकादशी','2027-01-15':'मकर संक्रांत','2027-02-10':'गणेश जयंती','2027-03-06':'महाशिवरात्री','2027-03-21':'होळी','2027-03-22':'धूलिवंदन','2027-04-07':'गुढीपाडवा','2027-04-15':'रामनवमी','2027-05-09':'अक्षय तृतीया','2027-06-18':'वटपौर्णिमा','2027-07-14':'आषाढी एकादशी','2027-07-18':'गुरुपौर्णिमा','2027-08-06':'नागपंचमी','2027-08-17':'रक्षाबंधन','2027-08-25':'कृष्ण जन्माष्टमी','2027-09-04':'गणेश चतुर्थी','2027-09-14':'अनंत चतुर्दशी','2027-09-30':'घटस्थापना','2027-10-09':'विजयादशमी','2027-10-29':'लक्ष्मीपूजन','2027-11-11':'तुळशी विवाह','2027-12-04':'चंपाषष्ठी','2027-12-09':'गीता जयंती','2027-12-13':'दत्त जयंती'}
const readings=[
 ['स्वतःसाठी वेळ','नव्या कामाची उमेद वाटू शकते. सकाळी एक छोटे उद्दिष्ट लिहा आणि त्यासाठी थोडा वेळ राखून ठेवा.'],
 ['कुटुंबाशी संवाद','घरात एखादा जुना विषय पुन्हा निघू शकतो. मत मांडण्याआधी समोरच्याचे म्हणणे ऐकून घ्या.'],
 ['पुढाकार','अर्धवट राहिलेला संवाद पुढे नेण्यासाठी दिवस अनुकूल वाटू शकतो. एक छोटा फोन करून सुरुवात करा.'],
 ['घर आणि विश्रांती','घरातील बदलांकडे लक्ष जाऊ शकते. कामाच्या जागेची आवराआवर केल्याने मन मोकळे वाटेल.'],
 ['सर्जनशीलता','एखादी जुनी आवड पुन्हा खुणावू शकते. वाचन, लेखन किंवा कलेसाठी वेळ द्या.'],
 ['दिनक्रम','छोटी कामे एकाच वेळी समोर येऊ शकतात. तातडीची तीन कामे आधी निवडा.'],
 ['सहकार्य','सहकाऱ्याचा वेगळा दृष्टिकोन उपयोगी पडू शकतो. कामाची विभागणी दोघांच्या संमतीने ठरवा.'],
 ['संयम','योजनेत बदल करावा लागू शकतो. अंतिम उत्तर देण्याआधी सर्व तपशील पुन्हा तपासा.'],
 ['शिकण्याची संधी','नवीन विषयाविषयी कुतूहल वाढू शकते. अनुभवी व्यक्तीशी बोलून एक शंका दूर करा.'],
 ['कार्यक्षेत्र','कामातील प्रगतीचा आढावा घेण्यासाठी वेळ मिळू शकतो. पुढची जबाबदारी स्पष्ट करून घ्या.'],
 ['मैत्री','जुन्या मित्राशी संवादातून नवी कल्पना सुचू शकते. आवडत्या उपक्रमासाठी एकत्र वेळ ठरवा.'],
 ['आत्मचिंतन','शांततेची गरज जाणवू शकते. दिवसातील काही वेळ फोन बाजूला ठेवून मनातील विचार लिहा.']]
const date=$('#date'),month=$('#month'),sign=$('#sign'),today=()=>new Date(Date.now()+19800000).toISOString().slice(0,10)
const months=[...new Set(Object.keys(festivals).map(x=>x.slice(0,7)))]
months.forEach(m=>month.add(new Option(fmt(new Date(m+'-01'),{month:'long',year:'numeric'}),m)))
rashis.forEach((s,i)=>sign.add(new Option(s,i)))
sign.value=String(Number(new URLSearchParams(location.search).get('sign'))||0)
if(sign.selectedIndex<0)sign.selectedIndex=0
function calendar(){
 $('#dates').replaceChildren()
 for(const [key,title] of Object.entries(festivals))if(key.startsWith(month.value)){
 const b=document.createElement('button')
 b.innerHTML='<b>'+fmt(new Date(key),{day:'2-digit'})+'</b>'+title+'<small>'+fmt(new Date(key),{weekday:'long'})+'</small>'
 b.onclick=()=>{show(key);$('#almanac').scrollIntoView()}
 $('#dates').append(b)
 }
 $('#yearLink').href='https://www.drikpanchang.com/marathi/calendar/marathi-calendar.html?geoname-id=1259229&year='+month.value.slice(0,4)
}
function show(key){
 if(!key||key<'1900-01-01'||key>'2100-12-31'){date.value=date.defaultValue;return}
 date.defaultValue=date.value=key
 const p=calculate(key)
 $('#dateTitle').textContent=fmt(p.rise,{dateStyle:'long'})
 $('#occasion').textContent=festivals[key]||p.fields['वार']
 $('#sun').innerHTML='<span>सूर्योदय <b>'+time(p.rise)+'</b></span><span>सूर्यास्त <b>'+time(p.set)+'</b></span>'
 $('#values').innerHTML=Object.entries(p.fields).map(([k,v])=>'<div><dt>'+k+'</dt><dd>'+v+'</dd></div>').join('')
 $('#verify').href='https://www.drikpanchang.com/marathi/panchang/marathi-day-panchang.html?geoname-id=1259229&date='+key.split('-').reverse().join('/')
 if(months.includes(key.slice(0,7)))month.value=key.slice(0,7)
 calendar()
 const [title,body]=readings[(p.sign-sign.selectedIndex+12)%12]
 $('#prediction').innerHTML='<small>'+$('#dateTitle').textContent+' · '+rashis[sign.selectedIndex]+'</small><h3>'+title+'</h3><p>'+body+'</p>'
}
date.min='1900-01-01';date.max='2100-12-31'
date.onchange=()=>show(date.value)
month.onchange=calendar
sign.onchange=()=>{const m=month.value;show(date.value);month.value=m;calendar()}
$('#today').onclick=()=>show(today())
for(const [id,step] of [['#earlier',-1],['#later',1]])$(id).onclick=()=>show(new Date(Date.parse(date.defaultValue)+step*86400000).toISOString().slice(0,10))
show(today())
let last=today()
setInterval(()=>{if(last!==today()){if(date.value===last)show(today());last=today()}},30000)
;['पंचांग कसे वाचावे?','जन्मपत्रिकेची तयारी','रत्न निवडताना'].forEach((title,i)=>{
 const el=document.createElement('article')
 el.innerHTML='<video controls playsinline preload="none" poster="poster'+i+'.webp" aria-label="'+title+'" src="lesson'+i+'.mp4"></video><h3>'+title+'</h3>'
 $('#films').append(el)
 el.querySelector('video').onplay=e=>document.querySelectorAll('video').forEach(v=>{if(v!==e.target)v.pause()})
})
// Add only customer-approved quotes with permission to display the supplied name.
const reviews=[]
for(const {name,quote} of reviews){
 const q=document.createElement('blockquote')
 q.textContent='“'+quote+'” — '+name
 $('#quotes').append(q)
}
for(let i=1;i<=5;i++){
 const l=document.createElement('label')
 l.innerHTML='<input type="radio" name="score" required value="'+i+'"><span>'+i.toLocaleString('mr-IN')+'</span>'
 $('#stars').append(l)
}
const note=$('textarea')
note.oninput=()=>note.setCustomValidity('')
$('#rating').onsubmit=e=>{
 e.preventDefault()
 if(!note.value.trim()){note.setCustomValidity('तुमचा अनुभव लिहा.');note.reportValidity();return}
 const message='नमस्कार, माझा अभिप्राय\nगुण · '+new FormData(e.target).get('score')+'/5\n'+note.value.trim()
 window.open('https://wa.me/919527995246?text='+encodeURIComponent(message),'_blank','noopener')
}
}

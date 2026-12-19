const $=q=>document.querySelector(q),nav=$("nav"),menu=$("#menu")
$('#seal').innerHTML=Array.from({length:24},(_,i)=>'<path transform="rotate('+i*15+' 50 50)" d="M45 19Q50 16 50 2Q60 16 55 19Z" fill="currentColor"/>').join('')+'<circle cx="50" cy="50" r="31"/><circle cx="50" cy="50" r="27"/><text x="50" y="63" text-anchor="middle" font-size="37" fill="currentColor" stroke="none">ॐ</text>'
function toggle(open){nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',open);menu.textContent=open?'×':'☰'}
document.addEventListener('click',e=>toggle(e.target===menu&&!nav.classList.contains('open')))
document.onkeydown=e=>{if(e.key==='Escape')toggle(false)}

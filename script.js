const menu=document.querySelector('#menu'), links=document.querySelector('#links');
function closeMenu(){links.classList.remove('open');menu.setAttribute('aria-expanded','false');}
menu.addEventListener('click',()=>{const open=links.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});
links.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu();});
const photo=new Image();photo.onload=()=>{const p=document.querySelector('#portrait');p.src=photo.src;p.alt='Samina Shahid';};photo.src='assets/profile.jpg';
fetch('assets/Samina-Shahid-CV.pdf',{method:'HEAD'}).then(r=>{if(r.ok&&r.headers.get('content-type')?.includes('pdf'))document.querySelector('#cv').hidden=false;}).catch(()=>{});

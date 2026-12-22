const langButton=document.getElementById('lang');let language='en';
function setLanguage(next){language=next;document.body.classList.toggle('ps',next==='ps');document.documentElement.lang=next;document.querySelectorAll('[data-en]').forEach(el=>{el.innerHTML=el.dataset[next]});langButton.textContent=next==='en'?'پښتو':'English';}
langButton.addEventListener('click',()=>setLanguage(language==='en'?'ps':'en'));
document.getElementById('menu').addEventListener('click',()=>document.querySelector('nav').classList.toggle('open'));
document.querySelectorAll('nav a').forEach(a=>a.addEventListener('click',()=>document.querySelector('nav').classList.remove('open')));
document.getElementById('year').textContent=new Date().getFullYear();

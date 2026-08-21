const menu=document.querySelector('.menu-btn');const mobile=document.querySelector('.mobile-nav');
if(menu){menu.addEventListener('click',()=>{const open=mobile.classList.toggle('open');menu.setAttribute('aria-expanded',open);});}
document.querySelectorAll('.mobile-nav a').forEach(a=>a.addEventListener('click',()=>mobile.classList.remove('open')));
const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('visible')}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
document.getElementById('year').textContent=new Date().getFullYear();
const form=document.getElementById('service-form');if(form){form.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(form);const subject=encodeURIComponent('Service Request - '+(d.get('service')||'Plumbing Service'));const body=encodeURIComponent('Name: '+d.get('name')+'\nPhone: '+d.get('phone')+'\nEmail: '+d.get('email')+'\nService: '+d.get('service')+'\n\nDetails:\n'+d.get('message'));window.location.href='mailto:service@irvineplumb.com?subject='+subject+'&body='+body;});}

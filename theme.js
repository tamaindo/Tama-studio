addEventListener('click',e=>{const a=e.target.closest('.panel a.btn,.box a.btn,.pjf a.btn,main a.btn');if(a){e.preventDefault();if(!a.onclick)alert('Halaman belum siap. Tunggu sebentar atau muat ulang.')}},true);
(()=>{const d=document.documentElement;let s;try{s=localStorage.getItem('tema')}catch{}
d.dataset.theme=s||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');
addEventListener('DOMContentLoaded',()=>{const b=document.createElement('button');b.type='button';b.className='tema';
const draw=()=>{const g=d.dataset.theme==='dark';b.textContent=g?'☀️':'🌙';b.setAttribute('aria-label',g?'Pakai tema terang':'Pakai tema gelap')};
b.onclick=()=>{d.dataset.theme=d.dataset.theme==='dark'?'light':'dark';try{localStorage.setItem('tema',d.dataset.theme)}catch{}draw()};draw();
const h=document.querySelector('nav .wrap,.side,.panel');if(h)h.append(b);else{b.classList.add('f-tema');document.body.append(b)}})})();

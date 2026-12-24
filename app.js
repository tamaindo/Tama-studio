const ty=document.getElementById('ty'),site=document.getElementById('site');
if(ty&&site){const t='Aku mau website buat jualan kue rumahan.';let i=0;
 if(matchMedia('(prefers-reduced-motion: reduce)').matches){ty.textContent=t;site.classList.add('on')}
 else{const go=()=>{ty.textContent=t.slice(0,++i);i<t.length?setTimeout(go,45):site.classList.add('on')};go()}}

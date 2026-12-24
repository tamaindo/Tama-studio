import {db} from './firebase.js';
import {el,$} from './auth.js';
import {doc,getDoc,getDocs,collection,query,where} from 'https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js';
const h0=()=>$('details');
const list=async n=>(await getDocs(query(collection(db,n),where('tampil','==',true)))).docs.map(d=>d.data()).filter(x=>x.tampil!==false).sort((a,b)=>a.urutan-b.urutan);
const web=s=>/^https?:\/\//.test(s||'');
const link=(text,href,c)=>Object.assign(el('a',c,text),{href});
const fill=async(sel,col,make)=>{const box=$(sel);if(!box)return;try{const d=await list(col);if(d.length)box.replaceChildren(...d.map(make))}catch{}};
fill('.svc','services',x=>el('div','win',el('div','in',el('h3','',x.nama),el('p','',x.deskripsi),el('div','price',x.labelHarga),el('br'),link('Pesan jasa','pesan-jasa.html','btn o'))));
fill('.port','portfolio',x=>el('div','win',web(x.linkGambar)?Object.assign(el('img','shot'),{src:x.linkGambar,alt:x.judul,style:'width:100%;object-fit:cover'}):el('div','shot',x.judul),el('p','',el('b','',x.judul),el('br'),el('span','mu',x.deskripsi),...(web(x.linkProyek)?[el('br'),link('Lihat proyek',x.linkProyek,'')]:[]))));
getDoc(doc(db,'content','home')).then(s=>{const h=s.data();if(!h)return;
 if(h.judulBeranda&&$('.hero h1'))$('.hero h1').textContent=h.judulBeranda;
 if(h.subjudul&&$('.hero p'))$('.hero p').textContent=h.subjudul;
 const wa=[...document.querySelectorAll('footer a')].find(a=>a.textContent==='WhatsApp');if(wa&&h.nomorWhatsApp)wa.href='https://wa.me/'+h.nomorWhatsApp;
 if(h.nomorWhatsApp)document.body.append(Object.assign(el('a','btn wa','Chat WhatsApp'),{href:'https://wa.me/'+String(h.nomorWhatsApp).replace(/\D/g,''),target:'_blank',rel:'noopener'}))}).catch(()=>{});
if(h0())list('testimonials').then(d=>{if(d.length)h0().closest('section').before(el('section','sec',el('div','wrap',el('h2','','Kata pelanggan'),el('div','port',...d.map(x=>el('div','win',el('p','',x.isi,el('br'),el('b','',x.nama))))))))}).catch(()=>{});
const first=$('details');if(first)list('faq').then(d=>{if(!d.length)return;const box=first.parentNode;box.querySelectorAll('details').forEach(x=>x.remove());d.forEach(x=>box.append(el('details','',el('summary','',x.pertanyaan),el('p','',x.jawaban))))}).catch(()=>{});

if(location.pathname.includes('tentang'))list('team').then(d=>{if(d.length)$('footer').before(el('section','sec',el('div','wrap',el('h2','','Tim kami'),el('div','port',...d.map(x=>el('div','win',...(web(x.linkFoto)?[Object.assign(el('img','shot'),{src:x.linkFoto,alt:x.nama,style:'width:100%;object-fit:cover'})]:[]),el('div','in',el('p','',el('b','',x.nama),el('br'),el('span','mu',x.peran)))))))))}).catch(()=>{});

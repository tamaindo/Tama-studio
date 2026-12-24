import {db} from './firebase.js';
import {ready,say,el,$,page,clear,row,badge,akun} from './auth.js';
import {doc,getDoc,writeBatch,getDocs,collection,query,where,serverTimestamp} from 'https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js';
const kodeBaru=()=>'TS-'+[...crypto.getRandomValues(new Uint8Array(4))].map(n=>'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[n%32]).join('');
if(page==='pesanan-saya')clear($('.sec table'));
ready.then(async u=>{if(!u)return;
 if(page==='pesan-jasa')getDoc(doc(db,'users',u.uid)).then(s=>{if(!s.exists())location.replace('onboarding.html')}).catch(()=>{});
 if(page==='pesan-jasa'){const f=$('.pjf'),btn=f.querySelector('a.btn'),c=$('#c');c.maxLength=3000;
  getDocs(query(collection(db,'services'),where('tampil','==',true))).then(s=>{const d=s.docs.map(x=>x.data()).sort((a,b)=>a.urutan-b.urutan);if(d.length)f.querySelector('.opt').replaceChildren(...d.map((x,i)=>el('label','',Object.assign(el('input'),{type:'radio',name:'l',checked:!i}),el('span','',x.nama))))}).catch(()=>{});
 let busy=false;
  btn.onclick=async e=>{e.preventDefault();if(busy)return;const t=c.value.trim();
   if(t.length<20)return say(c,'Ceritain sedikit lagi ya, minimal 20 huruf.');
   busy=true;btn.textContent='Mengirim…';
   try{const p=(await getDoc(doc(db,'users',u.uid))).data();if(!p)return void(location.href='onboarding.html');
    const home=(await getDoc(doc(db,'content','home'))).data();
    const layanan=f.querySelector('[name=l]:checked').nextElementSibling.textContent,budget=$('#b').value;
    let kode;for(let i=0;;i++){kode=kodeBaru();const b=writeBatch(db);b.set(doc(db,'limits',u.uid),{last:serverTimestamp(),kode});b.set(doc(db,'orders',kode),{uid:u.uid,nama:p.nama,whatsapp:p.whatsapp,layanan,kebutuhan:t,budget,status:'Baru',createdAt:serverTimestamp(),updatedAt:serverTimestamp()});try{await b.commit();break}catch(x){if(i>1)throw x}}
    c.value='';location.href=`https://wa.me/${home?.nomorWhatsApp||''}?text=`+encodeURIComponent(`Halo Tama Studio, aku mau pesan.\nKode: ${kode}\nLayanan: ${layanan}\nBudget: ${budget}\nCerita: ${t.slice(0,500)}`)}
   catch{say(btn,'Pesanan belum terkirim. Isianmu aman. Kalau baru saja memesan, tunggu 5 menit, lalu coba lagi.')}
   finally{busy=false;btn.textContent='Kirim lewat WhatsApp'}}}
 if(page==='pesanan-saya'){const t=$('main table,.sec table');clear(t);akun.then(a=>a&&t.before(el('p','mu',`ID akunmu: ${a.kode} (${a.tipe})`)));
  try{const s=await getDocs(query(collection(db,'orders'),where('uid','==',u.uid)));
   s.docs.sort((a,b)=>b.data().createdAt?.seconds-a.data().createdAt?.seconds).forEach(d=>{const o=d.data(),info=el('span','',o.layanan);for(const [k,l] of [['harga','Harga'],['estimasi','Perkiraan selesai'],['catatan','Catatan']])if(o[k])info.append(el('br'),`${l}: ${o[k]}`);row(t,[d.id,info,badge(o.status)])});
   if(s.empty)row(t,[Object.assign(el('a','btn','Pesan jasa pertamamu'),{href:'pesan-jasa.html'}),'',''])}
  catch{row(t,['Belum bisa memuat. Coba muat ulang.','',''])}}
});

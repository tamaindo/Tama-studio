import {auth,db} from './firebase.js';
import {onAuthStateChanged,signInWithPopup,signOut,GoogleAuthProvider,GithubAuthProvider} from 'https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js';
import {doc,getDoc,setDoc,serverTimestamp,writeBatch} from 'https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js';
export const $=s=>document.querySelector(s);
export const page=location.pathname.replace(/\/$/,'').split('/').pop().replace('.html','')||'index';
export const el=(t,c,...k)=>{const e=document.createElement(t);if(c)e.className=c;e.append(...k);return e};
export const clear=t=>{while(t.rows.length>1)t.deleteRow(1)};
export const row=(t,cells)=>{const r=t.insertRow();cells.forEach(c=>r.insertCell().append(c))};
export const badge=s=>el('span',s==='Selesai'?'s ok':'s',s);
export function say(after,text){let p=after.nextElementSibling;if(!p?.classList.contains('err')){p=el('p','err');p.setAttribute('role','alert');after.after(p)}p.textContent=text}
export const ready=new Promise(res=>{const stop=onAuthStateChanged(auth,u=>{res(u);queueMicrotask(()=>stop())})});

ready.then(async u=>{
 const masuk=$('nav a.btn');
 if(u&&masuk){masuk.textContent=(u.displayName||'Akun').split(' ')[0]+' · Keluar';masuk.onclick=async e=>{e.preventDefault();await signOut(auth);location.href='index.html'}}
 if(!u&&['pesan-jasa','pesanan-saya','onboarding'].includes(page))return location.replace('login.html');
 if(page!=='onboarding'||!u)return;
 const ref=doc(db,'users',u.uid),btn=$('.box a.btn'),[nama,wa]=document.querySelectorAll('.box input');
 if((await getDoc(ref)).exists())return location.replace('index.html');
 nama.value=u.displayName||'';
 btn.onclick=async e=>{e.preventDefault();const n=nama.value.trim(),w=wa.value.replace(/[\s+-]/g,'');
  if(!n)return say(nama,'Isi namamu dulu ya.');
  if(!/^\d{9,15}$/.test(w))return say(wa,'Nomor WhatsApp harus angka, minimal 9 digit.');
  try{await setDoc(ref,{nama:n,whatsapp:w,jenisPelanggan:$('.box select').value,email:u.email||'',createdAt:serverTimestamp()});location.href='pesan-jasa.html'}
  catch{say(btn,'Belum tersimpan. Coba lagi ya.')}};
});

if(page==='login'||page==='daftar')document.querySelectorAll('.panel a.btn').forEach((a,i,all)=>a.onclick=async e=>{e.preventDefault();
 try{const r=await signInWithPopup(auth,i?new GithubAuthProvider():new GoogleAuthProvider());
  location.href=(await getDoc(doc(db,'users',r.user.uid))).exists()?'index.html':'onboarding.html'}
 catch(x){say(all[all.length-1],{'auth/popup-closed-by-user':'Login dibatalkan, coba lagi.','auth/popup-blocked':'Jendela login diblokir. Izinkan pop-up, lalu coba lagi.','auth/account-exists-with-different-credential':'Email ini sudah terdaftar. Masuk pakai tombol yang pertama kali kamu pakai.'}[x.code]||'Belum bisa masuk. Coba lagi ya.')}});

async function idAkun(u){
 const ref=doc(db,'akun',u.uid),adm=await getDoc(doc(db,'admins',u.uid)).catch(()=>null);
 const tipe=adm?.exists()?adm.data().peran||'tim':'pelanggan',a=(await getDoc(ref)).data();
 if(a?.tipe===tipe)return a;
 const kode=[...crypto.getRandomValues(new Uint8Array({pelanggan:8,tim:10,pemilik:16}[tipe]))].map(x=>'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[x%32]).join('');
 const b=writeBatch(db);b.set(ref,{kode,tipe});b.set(doc(db,'kode',kode),{uid:u.uid});await b.commit();return{kode,tipe}}
export const akun=ready.then(u=>u&&idAkun(u)).catch(()=>null);

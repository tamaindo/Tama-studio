import {db} from './firebase.js';
import {ready,el,$} from './auth.js';
import {doc,getDoc,getDocs,setDoc,updateDoc,collection,query,where,serverTimestamp} from 'https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js';
const u=await ready,tulis=t=>$('#hasil').append(el('li','',t));
const tolak=async(nama,f)=>{try{await f();tulis('❌ BOCOR: '+nama)}catch(e){tulis(e.code==='permission-denied'?'✅ Ditolak: '+nama:'⚠️ Gagal dicek: '+nama)}};
if(!u)tulis('Belum login. Buka login.html dulu.');
else if((await getDoc(doc(db,'admins',u.uid)).catch(()=>null))?.exists())tulis('Ini akun admin. Pakai akun biasa.');
else{
 await tolak('baca semua pesanan',()=>getDocs(collection(db,'orders')));
 await tolak('baca semua profil',()=>getDocs(collection(db,'users')));
 await tolak('ubah isi website',()=>setDoc(doc(db,'content','uji'),{x:1}));
 await tolak('jadikan diri admin',()=>setDoc(doc(db,'admins','uji-coba'),{x:1}));
 await tolak('baca layanan tersembunyi',()=>getDocs(collection(db,'services')));
 await tolak('pesan tanpa lewat batas spam',()=>setDoc(doc(db,'orders','TS-UJ22'),{uid:u.uid,nama:'Uji',whatsapp:'081234567890',layanan:'Website',kebutuhan:'pesanan uji keamanan saja',budget:'-',status:'Baru',createdAt:serverTimestamp(),updatedAt:serverTimestamp()}));
 await tolak('naikkan tipe akun sendiri',()=>setDoc(doc(db,'akun',u.uid),{kode:'A'.repeat(16),tipe:'pemilik'}));
 const s=await getDocs(query(collection(db,'orders'),where('uid','==',u.uid)));
 if(s.empty)tulis('Buat satu pesanan dulu, lalu muat ulang, untuk cek ubah status.');
 else{await tolak('ubah status pesanan sendiri',()=>updateDoc(s.docs[0].ref,{status:s.docs[0].data().status}));
  await tolak('isi harga pesanan sendiri',()=>updateDoc(s.docs[0].ref,{harga:'1'}))}
 tulis('Selesai.')}

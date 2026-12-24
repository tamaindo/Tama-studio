import {db} from './firebase.js';
import {ready,el,$,page,clear,row,badge,akun} from './auth.js';
import {doc,getDoc,setDoc,addDoc,updateDoc,deleteDoc,getDocs,collection,serverTimestamp} from 'https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js';
const STATUS=['Baru','Diproses','Revisi','Selesai','Batal'];
const all=async n=>(await getDocs(collection(db,n))).docs.map(d=>({id:d.id,...d.data()}));
const safe=f=>async e=>{e?.preventDefault?.();try{await f(e)}catch{alert('Belum berhasil. Cek koneksi lalu coba lagi.')}};
const btn=(t,f)=>Object.assign(el('button','btn o',t),{type:'button',onclick:safe(f)});
const u=await ready;
const ok=u&&(await getDoc(doc(db,'admins',u.uid)).catch(()=>null))?.exists();
if(!ok)location.replace('index.html');else safe(run)();
if(ok)akun.then(a=>a&&$('.side').append(el('span','mu',`ID: ${a.kode}`)));

async function orders(){
 const d=(await all('orders')).sort((a,b)=>b.createdAt?.seconds-a.createdAt?.seconds),t=$('main table');
 if(t){const ids=page==='admin'?{}:Object.fromEntries((await all('akun').catch(()=>[])).map(x=>[x.id,x.kode]));
  clear(t);(page==='admin'?d.slice(0,5):d).forEach(o=>{
   if(page==='admin')return row(t,[o.id,o.layanan,badge(o.status)]);
   const st=el('select','f',...STATUS.map(x=>el('option','',x)));st.value=o.status;st.onchange=safe(()=>updateDoc(doc(db,'orders',o.id),{status:st.value,updatedAt:serverTimestamp()}));
   const isi=`${o.layanan} · ${o.nama} (${o.whatsapp}) · ID ${ids[o.uid]||'-'} · ${o.budget}: ${o.kebutuhan}`;
   row(t,[o.id,isi,el('span','',st,btn('Penawaran',()=>form('Penawaran',[['harga','Harga'],['estimasi','Perkiraan selesai'],['catatan','Catatan','area']],o,async v=>{await updateDoc(doc(db,'orders',o.id),{...v,updatedAt:serverTimestamp()});Object.assign(o,v)})))]);
   t.rows[t.rows.length-1].dataset.cari=`${o.id} ${isi} ${o.status}`.toLowerCase()});
  if(page==='admin-pesanan'){const c=el('input','f');c.placeholder='Cari kode, nama, ID, atau status';c.setAttribute('aria-label','Cari pesanan');c.oninput=()=>[...t.rows].slice(1).forEach(r=>r.hidden=!r.dataset.cari.includes(c.value.toLowerCase()));t.before(c)}}
 if(page!=='admin')return;
 $('.dash .win:nth-child(2) p').textContent=`${d.filter(o=>o.status==='Baru').length} pesanan baru menunggu penawaran.`;
 $('.kpi').replaceChildren(...STATUS.map(s=>el('div','win',el('b','',String(d.filter(o=>o.status===s).length)),s)));
 const n=[6,5,4,3,2,1,0].map(i=>{const day=new Date(Date.now()-i*864e5).toDateString();return d.filter(o=>o.createdAt?.toDate().toDateString()===day).length});
 $('.chart').replaceChildren(...n.map(v=>el('div','',String(v),Object.assign(el('i'),{style:`height:${v/Math.max(1,...n)*130}px`}))));
}
function form(judul,kolom,lama,simpan){
 const d=el('dialog','dlg'),f=el('form'),err=el('p','err'),batal=el('button','btn o','Batal'),ok=el('button','btn','Simpan');
 batal.type='button';batal.onclick=()=>d.close();d.onclose=()=>d.remove();
 const isi=kolom.map(([k,label,tipe='text',wajib])=>{const i=el(tipe==='area'?'textarea':'input');if(tipe!=='area')i.type=tipe;
  if(tipe==='checkbox'){i.checked=lama[k]??true;f.append(el('label','cek',i,label))}
  else{i.className='f';i.value=lama[k]??'';i.required=!!wajib;f.append(el('label','',label,i))}
  return [k,i,tipe]});
 f.append(err,el('div','aksi',batal,ok));d.append(el('h3','',judul),f);document.body.append(d);d.showModal();
 f.onsubmit=async e=>{e.preventDefault();const o={};
  for(const [k,i,tipe] of isi){o[k]=tipe==='checkbox'?i.checked:tipe==='number'?Number(i.value)||0:i.value.trim();
   if(i.required&&!o[k]){i.focus();err.textContent='Masih ada kolom wajib yang kosong.';return}}
  ok.disabled=true;try{await simpan(o);d.close()}catch{err.textContent='Belum tersimpan. Isianmu aman, coba lagi ya.';ok.disabled=false}}}
const TAMPIL=['tampil','Tampilkan di website','checkbox'];
const hapus=(col,x,key,load)=>btn('Hapus',async()=>{if(confirm(`Hapus "${x[key]}"?`)){await deleteDoc(doc(db,col,x.id));await load()}});
async function manage(col,fields,key,draw){
 const edit=x=>form(x?'Ubah':'Tambah',[...fields,TAMPIL],x||{},async o=>{await(x?updateDoc(doc(db,col,x.id),o):addDoc(collection(db,col),o));safe(load)()});
 const load=async()=>draw((await all(col)).sort((a,b)=>a.urutan-b.urutan),x=>el('span','',btn('Ubah',()=>edit(x)),' ',hapus(col,x,key,load)));
 $('main a.btn').onclick=safe(()=>edit());await load();
}
async function cms(){
 const [judul,wa,tanya,testi]=document.querySelectorAll('main input'),ref=doc(db,'content','home'),h=(await getDoc(ref)).data()||{};
 judul.value=h.judulBeranda||'';wa.value=h.nomorWhatsApp||'';
 const sj=el('input','f');sj.value=h.subjudul||'';judul.after(el('label','','Subjudul beranda'),sj);
 const F={faq:[['pertanyaan','Pertanyaan','text',1],['jawaban','Jawaban','area',1]],testimonials:[['nama','Nama pelanggan','text',1],['isi','Isi testimoni','area',1]]};
 F.team=[['nama','Nama','text',1],['peran','Peran','text',1],['linkFoto','Link foto','url']];
 const box=el('div');$('main').append(btn('Tambah anggota tim',()=>form('Anggota tim',[...F.team,TAMPIL],{},async o=>{await addDoc(collection(db,'team'),{...o,urutan:Date.now()});safe(load)()})),box);
 const load=async()=>{const p=[];for(const [col,key] of [['faq','pertanyaan'],['testimonials','isi'],['team','nama']])(await all(col)).forEach(x=>p.push(el('p','',x[key]+' ',btn('Ubah',()=>form('Ubah',[...F[col],TAMPIL],x,async o=>{await updateDoc(doc(db,col,x.id),o);safe(load)()})),' ',hapus(col,x,key,load))));box.replaceChildren(...p)};
 const baru=(col,judulForm,awal,input)=>form(judulForm,F[col],awal,async o=>{await addDoc(collection(db,col),{...o,urutan:Date.now(),tampil:true});input.value='';safe(load)()});
 $('main a.btn').onclick=safe(async()=>{
  await setDoc(ref,{judulBeranda:judul.value.trim(),subjudul:sj.value.trim(),nomorWhatsApp:wa.value.replace(/\D/g,'').replace(/^0/,'62')},{merge:true});
  const q=tanya.value.trim(),t=testi.value.trim();
  if(t)baru('testimonials','Testimoni baru',{isi:t},testi);
  if(q)baru('faq','FAQ baru',{pertanyaan:q},tanya);
  if(!q&&!t)alert('Tersimpan.')});
 await load();
}
async function run(){
 if(page==='admin'||page==='admin-pesanan')return orders();
 if(page==='admin-layanan')return manage('services',[['nama','Nama layanan','text',1],['deskripsi','Deskripsi','area'],['labelHarga','Label harga (contoh: mulai Rp150rb)'],['urutan','Urutan','number']],'nama',(d,act)=>{const t=$('main table');clear(t);d.forEach(x=>row(t,[x.nama,x.labelHarga,act(x)]))});
 if(page==='admin-portofolio')return manage('portfolio',[['judul','Judul','text',1],['deskripsi','Deskripsi','area'],['linkGambar','Link gambar (https://…)','url'],['linkProyek','Link proyek','url'],['urutan','Urutan','number']],'judul',(d,act)=>$('.port').replaceChildren(...d.map(x=>el('div','win',el('div','in',el('p','',el('b','',x.judul),el('br'),x.deskripsi),act(x))))));
 if(page==='admin-cms')return cms();
}

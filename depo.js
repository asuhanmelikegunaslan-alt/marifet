/* Veri katmanı: gerçek toplantıda Firestore, denemede yalnızca bu sekme. */
{
const BOS={sid:'',i:0,q:'',acik:false,sonuc:false,ozet:null,onay:{},gizli:{},n:0};
class CanliDepo{
  constructor(ayar){
    this.tur='canli';firebase.initializeApp(ayar);this.db=firebase.firestore();
    this.kod='';this.d=null;this.hazir=false;this.dinleyen=new Set();
    this.baglan();
  }
  baglan(){
    this.db.doc('canli/durum').onSnapshot({includeMetadataChanges:true},s=>{
      this.cevrim=!s.metadata.fromCache;
      if(s.exists||!s.metadata.fromCache){this.d={...BOS,...(s.data()||{})};this.hazir=true}
      this.yay();
    },e=>{console.warn('durum',e.code);this.cevrim=false;this.yay();setTimeout(()=>this.baglan(),3000)});
  }
  yay(){this.dinleyen.forEach(f=>f(this.d,this.cevrim))}
  durumDinle(f){this.dinleyen.add(f);if(this.d||this.cevrim===false)f(this.d,this.cevrim)}
  async kodDene(kod){await this.db.doc('kanit/'+kod).get({source:'server'});this.kod=kod}
  async durumYaz(p){
    const {n:_,...eski}=this.d||BOS,n=Math.max(Date.now(),((this.d&&this.d.n)||0)+1),b=this.db.batch();
    b.set(this.db.doc('kanit/'+this.kod),{n});b.set(this.db.doc('canli/durum'),{...eski,...p,n});
    this.d={...eski,...p,n};
    return b.commit();
  }
  yaz(sid,soru,uid,v){return this.db.doc(`oturum/${sid}/${soru}/${uid}`).set({v,t:firebase.firestore.FieldValue.serverTimestamp()})}
  dinle(sid,soru,f){let bitti=false,kes=()=>{};const kur=()=>{if(!bitti)kes=this.db.collection(`oturum/${sid}/${soru}`).onSnapshot(s=>f(new Map(s.docs.map(d=>[d.id,{v:d.data().v,t:d.data({serverTimestamps:'estimate'}).t?.toMillis()||0}]))),e=>{console.warn('dinle',e.code);setTimeout(kur,3000)})};kur();return()=>{bitti=true;kes()}}
  formYaz(id,v){return this.db.doc('iletisim/'+id).set({...v,t:firebase.firestore.FieldValue.serverTimestamp()})}
  async kimlik(){
    if(!firebase.auth)await new Promise((tamam,hata)=>{const s=document.createElement('script');s.src='kitaplik/firebase-auth-compat.js';s.onload=tamam;s.onerror=()=>hata(new Error('auth'));document.head.append(s)});
    return firebase.auth();
  }
  async girisYap(e,p){const a=await this.kimlik();await a.setPersistence('session');await a.signInWithEmailAndPassword(e,p)}
  async oturumVar(){const a=await this.kimlik();return new Promise(r=>{const b=a.onAuthStateChanged(u=>{b();r(!!u)})})}
  async cikis(){(await this.kimlik()).signOut()}
  formDinle(f,h){return this.db.collection('iletisim').onSnapshot(s=>f(s.docs.map(d=>({id:d.id,...d.data(),t:d.data().t?.toMillis()||0}))),h)}
  formSil(id){return this.db.doc('iletisim/'+id).delete()}
  async hepsi(sid,soru){const s=await this.db.collection(`oturum/${sid}/${soru}`).get();return new Map(s.docs.map(d=>[d.id,{v:d.data().v,t:d.data().t?.toMillis()||0}]))}
}
class DenemeDepo{
  constructor(){this.tur='deneme';this.d={...BOS,sid:'deneme'};this.kod='deneme';this.dd=new Set();this.v={};this.vd={}}
  durumDinle(f){this.dd.add(f);f(this.d,true)}
  async kodDene(){}
  async durumYaz(p){this.d={...this.d,...p,n:this.d.n+1};this.dd.forEach(f=>f(this.d,true))}
  k(s,q){return s+'/'+q}
  async yaz(sid,q,uid,v){const k=this.k(sid,q);(this.v[k]??=new Map()).set(uid,{v,t:Date.now()});(this.vd[k]||[]).forEach(f=>f(new Map(this.v[k])))}
  dinle(sid,q,f){const k=this.k(sid,q);(this.vd[k]??=new Set()).add(f);f(new Map(this.v[k]||[]));return()=>this.vd[k].delete(f)}
  async formYaz(id,v){(this.f??=new Map()).set(id,{...v,t:Date.now()});this.fd?.forEach(g=>g())}
  async girisYap(){} async oturumVar(){return true} async cikis(){}
  formDinle(f){const g=()=>f([...(this.f||new Map())].map(([id,v])=>({id,...v})));(this.fd??=new Set()).add(g);g();return()=>this.fd.delete(g)}
  async formSil(id){this.f.delete(id);this.fd.forEach(g=>g())}
  async hepsi(sid,q){return new Map(this.v[this.k(sid,q)]||[])}
}
window.depoKur=()=>window.FIREBASE&&window.firebase?new CanliDepo(window.FIREBASE):new DenemeDepo();
}

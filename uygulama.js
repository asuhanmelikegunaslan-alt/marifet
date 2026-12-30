{
const A=window.ADIMLAR,IL=window.ILCELER,GR=window.GOREVLER,IK=window.IKON;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const ik=n=>`<span class="ik" aria-hidden="true">${IK[n]||''}</span>`;
const sayi=n=>String(n).replace(/\B(?=(\d{3})+$)/g,'.');
const HARF='ABCDEFGHIJ';
const bellek={al(k){try{return localStorage.getItem(k)}catch{return this[k]??null}},koy(k,v){this[k]=v;try{localStorage.setItem(k,v)}catch{}}};
const rasgele=n=>{const c='abcdefghjkmnpqrstuvwxyz23456789',b=crypto.getRandomValues(new Uint8Array(n));return [...b].map(x=>c[x%c.length]).join('')};
const ADRES=()=>window.KATILIM_ADRESI||location.href.split(/[?#]/)[0].replace(/index\.html$/,'');
const qr=t=>{const q=qrcode(0,'M');q.addData(t);q.make();const n=q.getModuleCount();let p='';for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(q.isDark(y,x))p+=`M${x} ${y}h1v1h-1z`;return `<svg class="qr" viewBox="-3 -3 ${n+6} ${n+6}" role="img" aria-label="Karekod"><path fill="#fff" d="M-3-3h${n+6}v${n+6}h-${n+6}z"/><path fill="#062846" d="${p}" shape-rendering="crispEdges"/></svg>`};

/* Anlatım ekranları: aynı şablon projeksiyonda ve telefonda kullanılır */
const SAB={
 nedir:v=>`<div class="g3">${v.map(r=>`<article class="kart"><h3 class="dev">${esc(r[0])}</h3><b>${esc(r[1])}</b><p>${esc(r[2])}</p></article>`).join('')}</div><div class="serit"><span>${IK['brain-circuit']}Yapay zekâ</span><span>${IK['clipboard-list']}Proje</span><span>${IK.rocket}Girişimcilik</span></div>`,
 projeler:v=>`<div class="projeler">${v.map(g=>`<section><h2>${esc(g[0])}</h2><ul>${g[1].map(r=>`<li${r[1]==='MARİFET'?' class="biz"':''}>${ik(r[0])}<div><b>${esc(r[1])}</b>${r[2]?`<span>${esc(r[2])}</span>`:''}</div></li>`).join('')}</ul></section>`).join('')}</div>`,
 kartlar:v=>`<div class="g3">${v.map(r=>`<article class="kart yat">${ik(r[0])}<div><h3>${esc(r[1])}</h3><p>${esc(r[2])}</p></div></article>`).join('')}</div>`,
 dortlu:v=>`<div class="g2">${v.map(r=>`<article class="kart yat">${ik(r[0])}<div><h3>${esc(r[1])}</h3><p>${esc(r[2])}</p></div></article>`).join('')}</div>`,
 yol:v=>`<ol class="yol">${v.map((r,i)=>`<li><i>${i+1}</i><h3>${esc(r[0])}</h3><p>${esc(r[1])}</p></li>`).join('')}</ol>`,
 ag:v=>`<ol class="ag">${v.map(r=>r.length>2?`<li class="cift"><div><b>${esc(r[0])}</b><span>${esc(r[1])}</span></div><div><b>${esc(r[2])}</b><span>${esc(r[3])}</span></div></li>`:`<li><b>${esc(r[0])}</b><span>${esc(r[1])}</span></li>`).join('')}</ol>`,
 uclu:v=>`<div class="g3">${v.map(r=>`<article class="kart">${ik(r[0])}<h3>${esc(r[1])}</h3><ul>${r[2].map(x=>`<li>${esc(x)}</li>`).join('')}</ul></article>`).join('')}</div>`,
 roller:v=>`<div class="g2 roller">${v.map(r=>`<article class="kart"><h3>${esc(r[0])}</h3><ul class="onay">${r[1].map(x=>`<li>${IK['circle-check']}${esc(x)}</li>`).join('')}</ul></article>`).join('')}</div>`,
 kurslar:v=>`<div class="g2 kurs">${v.map(r=>`<article class="kart"><h3>${esc(r[0])}</h3><strong>${esc(r[1])}</strong><p>${esc(r[2])}</p><ul>${r[3].map(x=>`<li>${esc(x)}</li>`).join('')}</ul></article>`).join('')}</div>`,
 saat:v=>`<div class="saat">${v.map(r=>`<div class="r${r[2]}"><span>${esc(r[0])}</span><i style="--w:${r[1]/5}"></i><b>${r[1]}</b></div>`).join('')}</div><p class="acik-not"><em class="r0">20 saat yapay zekâ</em><em class="r1">8 saat proje yönetimi</em><em class="r2">2 saat sınav</em></p>`,
 hedef:v=>`<div class="hedef">${v.map(r=>`<div><span>${esc(r[0])}</span><i class="k"><u style="--w:${r[1]/15000}"></u><b>${sayi(r[1])}</b></i><i class="t"><u style="--w:${r[2]/15000}"></u><b>${sayi(r[2])}</b></i></div>`).join('')}</div><p class="acik-not"><em class="r2">1. yıl</em><em class="r0">3 yılın toplamı</em></p>`,
 takvim:v=>`<div class="g3 takvim">${v.map(r=>`<article class="kart"><p class="gun"><b>${esc(r[0])}</b>${esc(r[1])}</p><h3>${esc(r[2])}</h3><p>${esc(r[3])}</p></article>`).join('')}</div><p class="dipnot">MARİFET Fikir ve Ürün Yarışması'nın koşullarını ve takvimini Genel Müdürlük ayrıca duyuracak.</p>`,
 ilk:v=>`<ol class="ilk">${v.map((r,i)=>`<li><i>${i+1}</i><h3>${esc(r[0])}</h3><p>${esc(r[1])}</p></li>`).join('')}</ol>`
};
const bas=a=>`<header class="bas"><p>${esc(a.bolum)}</p><h1>${esc(a.baslik)}</h1>${a.alt?`<p class="alt">${esc(a.alt)}</p>`:''}</header>`;
const slayt=a=>`<section class="slayt s-${a.sablon}">${bas(a)}${SAB[a.sablon](a.veri)}</section>`;
const kapanis=(a,tel)=>{const I=window.ILETISIM,ark=n=>'tel:+9'+n.replace(/\D/g,''),wa='https://wa.me/9'+I.whatsapp.replace(/\D/g,''),L=[['Proje sayfası','https://dogm.meb.gov.tr/www/marifet-projesi/icerik/2940'],['Uygulama Kılavuzu','https://dogm.meb.gov.tr/upload/marifet/MARIFET%20Uygulama%20k%C4%B1lavuzu.pdf']];
 const bag=(u,t)=>tel?`<a href="${u}" ${u.startsWith('http')?'target="_blank" rel="noopener"':''}>${esc(t)}</a>`:esc(t),kare=(u,t,c='')=>`<figure class="${c}">${qr(u)}<figcaption>${t}</figcaption></figure>`,dug=(u,t,c='')=>`<a class="dugme ${c}" href="${u}" target="_blank" rel="noopener">${t}</a>`;
 return `<section class="kapanis son"><div>${bas(a)}<p class="kim"><b>Asuhan Melike Günaslan</b>MARİFET Projesi Mersin İl Koordinatörü</p><ul class="ilet">${I.telefon.map(t=>`<li>${IK.phone}<span>${bag(ark(t),t)}</span></li>`).join('')}<li>${IK['message-circle']}<span>${bag(wa,I.whatsapp)} (WhatsApp)</span></li><li>${IK.mail}<span>${bag('mailto:'+I.eposta,I.eposta)}</span></li></ul>${tel?`<a class="dugme ikinci" href="dosya/Asuhan_Melike_Gunaslan.vcf">Beni rehberinize ekleyin</a>`:''}<p class="kim kurum"><b>Mersin İl MEM Din Öğretimi Şube Müdürlüğü</b>0324 329 14 81 (dâhili 211)<br>dinogretimi33@meb.gov.tr</p></div><div class="baglar">${tel?dug(I.grup,'WhatsApp grubuna katıl','turuncu')+L.map(l=>dug(l[1],l[0])).join(''):kare(I.grup,'WhatsApp grubuna katılın','grup')+`<div>${L.map(l=>kare(l[1],l[0])).join('')}</div>`}</div></section>`};
const formEkrani=(a,adr)=>`<section class="kapanis formek"><div>${bas(a)}<ul class="onay">${a.veri.map(x=>`<li>${IK['circle-check']}${esc(x)}</li>`).join('')}</ul><p class="gelen"><b>0</b> form geldi</p></div><div class="baglar"><figure>${qr(adr+'#okul-formu')}<figcaption>Okul formunu açmak için okutun</figcaption></figure></div></section>`;

/* DİJİTAL KARTVİZİT */
const VCF='dosya/Asuhan_Melike_Gunaslan.vcf';
function kartvizit(kok){const I=window.ILETISIM,adr=ADRES()+'#kartvizit',R=n=>'+9'+n.replace(/\D/g,'');document.title='Asuhan Melike Günaslan, dijital kartvizit';
 kok.innerHTML=`<main class="kv"><header><img src="img/logo-beyaz.png" alt="MARİFET"><h1>Asuhan Melike Günaslan</h1><p>MARİFET Projesi Mersin İl Koordinatörü</p></header><section><p class="okl"><b>Bilişim Teknolojileri Öğretmeni</b>Anamur Şehit Yüksel Alçın Anadolu İmam Hatip Lisesi</p><a class="dugme turuncu" href="${VCF}">Rehberime ekle</a><ul>${I.telefon.map(t=>`<li><a href="tel:${R(t)}">${IK.phone}<span><small>Telefon</small>${t}</span></a></li>`).join('')}<li><a href="https://wa.me/${R(I.whatsapp).slice(1)}" target="_blank" rel="noopener">${IK['message-circle']}<span><small>WhatsApp</small>${I.whatsapp}</span></a></li><li><a href="mailto:${I.eposta}">${IK.mail}<span><small>E-posta</small>${I.eposta}</span></a></li><li><a href="${ADRES()}#yarismalar" target="_blank" rel="noopener">${IK.trophy}<span><small>Okullar için</small>Proje ve yarışma rehberi</span></a></li></ul><button class="dugme ikinci" type="button" hidden>Kartı paylaş</button><figure>${qr(adr)}<figcaption>Kartviziti açmak için okutun</figcaption></figure></section></main>`;
 const b=kok.querySelector('button');if(navigator.share){b.hidden=false;b.onclick=()=>navigator.share({title:'Asuhan Melike Günaslan',text:'MARİFET Projesi Mersin İl Koordinatörü',url:adr}).catch(()=>{})}}

/* YARIŞMA TABLOSU */
const EXCEL='dosya/Proje_ve_Teknoloji_Yarismalari_2026_2027.xlsx?s=8';
const tabloEkrani=(a,adr)=>`<section class="kapanis formek tabloek"><div>${bas(a)}<ol class="acil">${a.veri.map(r=>`<li><b>${esc(r[0])}</b><span>${esc(r[1])}<small>${esc(r[2])}</small></span></li>`).join('')}</ol></div><div class="baglar"><figure>${qr(adr+'#yarismalar')}<figcaption>Listeyi açın, Excel olarak indirin</figcaption></figure></div></section>`;
const yarisDugme=`<a class="dugme" href="#yarismalar" target="_blank" rel="noopener">Yarışma listesini aç</a><a class="dugme ikinci" href="${EXCEL}" download>Excel tablosunu indir</a>`;
const yarisKart=y=>`<article><p class="et">${esc(y.durum)}</p><h2>${esc(y.ad)}</h2><p class="tk">${esc(y.takvim)}</p><p>${esc(y.odak)}</p><p class="kr">${esc(y.kurum)} · ${esc(y.kitle)}</p></article>`;
function yarismaSayfasi(kok){const Y=window.YARISMALAR,D=[...new Set(Y.map(y=>y.durum))],uy={ortaokul:y=>/ortaokul|okul/i.test(y.duzey.replace('Lise','')),lise:y=>/lise|okul \(/i.test(y.duzey)||/Özel Eğitim/.test(y.duzey)};
 kok.innerHTML=`<div class="tel"><header class="tepe"><img src="img/logo-beyaz.png" alt="MARİFET"></header><main class="govde yaris"><h1>Proje ve yarışma rehberi</h1><p>2026–2027 için ${Y.length} program ve proje. Tarihler 30 Aralık 2026 itibarıyladır, başvurmadan önce düzenleyen kurumun sayfasını kontrol edin.</p><a class="dugme turuncu" href="${EXCEL}" download>Excel tablosunu indir</a><div class="ikili"><a class="dugme ikinci" href="${EXCEL.replace('.xlsx','.xls')}" download>Eski Excel (.xls)</a><a class="dugme ikinci" href="${EXCEL.replace('.xlsx','.pdf')}" download>PDF</a></div><div class="suz"><label for="ys-a">Ara</label><input id="ys-a" type="search" placeholder="Örneğin robot, Erasmus, iklim" autocomplete="off"><label for="ys-c">Kategori</label><select id="ys-c"><option value="">Hepsi</option>${[...new Set(Y.map(y=>y.kat))].map(x=>`<option value="${esc(x)}">${x==='DÖGM'?'Din Öğretimi (DÖGM)':esc(x)}</option>`).join('')}</select><label for="ys-k">Kademe</label><select id="ys-k"><option value="">Hepsi</option><option value="ortaokul">Ortaokul</option><option value="lise">Lise</option></select><label for="ys-d">Başvuru durumu</label><select id="ys-d"><option value="">Hepsi</option>${D.map(x=>`<option>${esc(x)}</option>`).join('')}</select></div><p class="say" role="status"></p><div class="yl"></div></main></div>`;
 const $=i=>kok.querySelector(i),ciz=()=>{const a=$('#ys-a').value.trim().toLocaleLowerCase('tr'),k=$('#ys-k').value,du=$('#ys-d').value,kt=$('#ys-c').value,R=Y.filter(y=>(!a||Object.values(y).join(' ').toLocaleLowerCase('tr').includes(a))&&(!k||uy[k](y))&&(!du||y.durum===du)&&(!kt||y.kat===kt));$('.say').textContent=R.length+' program';$('.yl').innerHTML=R.map(yarisKart).join('')||'<p class="bos">Bu ölçütlere uyan program yok.</p>'};
 kok.querySelector('.suz').addEventListener('input',ciz);ciz()}

/* OKUL İLETİŞİM FORMU: anket yanıtlarından bağımsız, ayrı bir kimlikle kaydedilir */
const OF=window.OKUL_FORMU,ALAN=OF.flatMap(g=>g.alan.map(a=>({k:a[0],ad:a[1],tur:a[2],grup:g.ad,zorunlu:!!g.zorunlu})));
const telDuzelt=t=>{let r=String(t).replace(/\D/g,'');if(r.startsWith('0090'))r=r.slice(4);else if(r.startsWith('90')&&r.length===12)r=r.slice(2);if(r.startsWith('0'))r=r.slice(1);return /^[2-5]\d{9}$/.test(r)?`0${r.slice(0,3)} ${r.slice(3,6)} ${r.slice(6,8)} ${r.slice(8)}`:null};
const postaDuzelt=p=>{const r=String(p).trim().replace(/İ/g,'i').toLowerCase();return /^[a-z0-9._%+-]+@[a-z0-9-]+(\.[a-z0-9-]+)*\.[a-z]{2,}$/.test(r)?r:null};
const taslak={};
function okulFormu(kok,dep,{kapat,bitti}={}){
 kok.innerHTML=`<form class="okulform" novalidate><h1>Okul iletişim formu</h1><p>Okulunuz adına bir kişinin doldurması yeterli. E-posta adreslerini dikkatle yazın, portal hesapları bu adreslere açılacak.</p>${OF.map(g=>`<fieldset>${g.ad?`<legend>${esc(g.ad)}</legend>`:''}${g.ad&&!g.zorunlu?'<p class="ipucu">Henüz belli değilse bu bölümü boş bırakın.</p>':''}${g.alan.map(([k,ad,t])=>`<label for="of-${k}">${esc(ad)}</label><input id="of-${k}" name="${k}" autocomplete="off" ${t==='tel'?'type="tel" inputmode="tel" placeholder="05xx xxx xx xx"':t==='posta'?'type="email" inputmode="email" autocapitalize="none" spellcheck="false" placeholder="ad.soyad@…"':'type="text" autocapitalize="words"'} maxlength="${t==='okul'?120:t==='tel'?20:80}" value="${esc(taslak[k]||'')}" aria-describedby="oh-${k}"><p class="hata" id="oh-${k}"></p>`).join('')}</fieldset>`).join('')}<details><summary>Bilgileriniz nasıl kullanılacak?</summary><p>${esc(window.AYDINLATMA)}</p></details><label class="tik"><input type="checkbox" id="of-onay" ${taslak.onay?'checked':''}><span>Açıklamayı okudum. Bilgilerini yazdığım kişilerin de haberi var.</span></label><p class="hata" id="oh-onay"></p><button class="dugme">Formu gönder</button>${kapat?'<button type="button" class="dugme ikinci kapat">Sonra doldururum</button>':''}<p class="hata genel" role="alert"></p></form>`;
 const f=kok.querySelector('form'),h=k=>kok.querySelector('#oh-'+k);
 f.oninput=e=>{if(e.target.id==='of-onay')taslak.onay=e.target.checked;else taslak[e.target.name]=e.target.value;const p=h(e.target.name||'onay');if(p)p.textContent='';e.target.removeAttribute('aria-invalid')};
 f.querySelector('.kapat')?.addEventListener('click',kapat);
 f.onsubmit=async e=>{e.preventDefault();const v={},hatalar=[];
  for(const g of OF){const dolu=g.alan.some(([k])=>f[k].value.trim());for(const [k,ad,t] of g.alan){let x=f[k].value.trim().replace(/\s+/g,' '),m='';
   if(!x)m=g.zorunlu||dolu?'Bu alanı doldurun.':'';else if(t==='tel'){const y=telDuzelt(x);if(y)x=y;else m='Numarayı alan koduyla yazın, örneğin 0532\u00a0000\u00a000\u00a000.'}else if(t==='posta'){const y=postaDuzelt(x);if(y)x=y;else m='E-posta adresini kontrol edin. Türkçe harf ve boşluk olmaz.'}
   h(k).textContent=m;f[k].toggleAttribute('aria-invalid',!!m);if(m)hatalar.push(f[k]);v[k]=x}}
  const on=kok.querySelector('#of-onay');h('onay').textContent=on.checked?'':'Göndermeden önce bu kutuyu işaretleyin.';if(!on.checked)hatalar.push(on);
  if(hatalar.length){hatalar[0].focus();f.querySelector('.genel').textContent=hatalar.length+' alan düzeltilmeli.';return}
  const b=f.querySelector('button'),gn=f.querySelector('.genel');b.disabled=true;b.textContent='Gönderiliyor…';gn.textContent='';
  const yav=setTimeout(()=>gn.textContent='Bağlantı yavaş. Sayfayı kapatmayın, form gönderilmeye çalışılıyor.',6000);
  let id=bellek.al('marifet-form');const ilk=!id;id=id||rasgele(20);
  try{await dep.formYaz(id,v);bellek.koy('marifet-form',id);const sid=dep.d?.sid;if(ilk&&sid)dep.yaz(sid,'okul',rasgele(16),1).catch(()=>{});
   kok.innerHTML=`<section class="tbekle">${IK['circle-check']}<h1>Form ulaştı, teşekkürler</h1><p>${esc(v.okul)} bilgileri il koordinatörüne iletildi.</p><button class="dugme ikinci">Bir bilgiyi düzelt</button>${bitti?'<button class="dugme">Toplantıya dön</button>':''}</section>`;
   const [dz,tm]=kok.querySelectorAll('button');dz.onclick=()=>okulFormu(kok,dep,{kapat,bitti});if(tm)tm.onclick=bitti;scrollTo(0,0)}
  catch(x){console.warn(x);gn.textContent='Form gönderilemedi. Yazdıklarınız duruyor, yeniden deneyin.';b.disabled=false;b.textContent='Formu gönder'}clearTimeout(yav)}}
function formSayfasi(kok,dep){kok.innerHTML='<div class="tel"><header class="tepe"><img src="img/logo-beyaz.png" alt="MARİFET"></header><main class="govde"></main></div>';okulFormu(kok.querySelector('.govde'),dep)}

/* İLETİŞİM LİSTESİ: yalnızca il koordinatörü, e-posta ve parolayla */
function liste(kok,dep){
 const giris=()=>{kok.innerHTML=`<form class="giris"><img src="img/logo-beyaz.png" alt="MARİFET"><h1>Okul iletişim listesi</h1><label for="le">E-posta</label><input id="le" type="email" autocomplete="username" required><label for="lp">Parola</label><input id="lp" type="password" autocomplete="current-password" required><button class="dugme">Giriş yap</button><p class="hata" role="alert"></p></form>`;
  const f=kok.querySelector('form');f.onsubmit=async e=>{e.preventDefault();const b=f.querySelector('button');b.disabled=true;try{await dep.girisYap(kok.querySelector('#le').value.trim(),kok.querySelector('#lp').value);ac()}catch(x){f.querySelector('.hata').textContent=/network|auth$/.test(x.code||x.message)?'Bağlantı kurulamadı, yeniden deneyin.':'E-posta ya da parola hatalı.';b.disabled=false}}};
 const ac=()=>{let R=[],sil='';kok.innerHTML=`<div class="liste"><header><h1>Okul iletişim listesi</h1><p class="ozet"></p></header><div class="ust-arac"><button class="dugme" data-k="indir">Excel için indir</button><button class="dugme ikinci" data-k="posta">E-postaları kopyala</button><button class="dugme ikinci" data-k="bag">Form bağlantısını kopyala</button>${dep.tur==='canli'?'<button class="dugme ikinci" data-k="cik">Çıkış yap</button>':''}</div><p class="bilgi" role="status"></p><div class="okullar"></div></div>`;
  const $=s=>kok.querySelector(s),bil=t=>$('.bilgi').textContent=t,sade=x=>temiz(x).replace(/[^\p{L}\d]/gu,'');
  const kisi=(r,b,ad)=>`<div><h3>${ad}</h3>${r[b+'Ad']?`<p>${esc(r[b+'Ad'])}<br>${esc(r[b+'Tel'])}<br><span>${esc(r[b+'Posta'])}</span></p>`:'<p class="eksik">Bildirilmedi</p>'}</div>`;
  const ciz=()=>{const say={};R.forEach(r=>say[sade(r.okul)]=(say[sade(r.okul)]||0)+1);const ek=R.filter(r=>!r.yAd||!r.dAd).length;$('.ozet').textContent=R.length?`${R.length} form geldi${ek?`, ${ek} tanesinde eksik kişi var`:''}.`:'Henüz form gelmedi.';
   $('.okullar').innerHTML=R.map(r=>`<article><header><h2>${esc(r.okul)}</h2>${say[sade(r.okul)]>1?'<em>Aynı okuldan birden çok form</em>':''}<button data-s="${esc(r.id)}">${sil===r.id?'Emin misiniz? Sil':'Sil'}</button></header><div class="kisiler">${kisi(r,'m','Okul müdürü')}${kisi(r,'y','Müdür yardımcısı')}${kisi(r,'d','Danışman öğretmen')}</div></article>`).join('')};
  dep.formDinle(l=>{R=l.sort((x,y)=>String(x.okul).localeCompare(String(y.okul),'tr'));ciz()},e=>{kok.innerHTML='';giris();kok.querySelector('.hata').textContent=e.code==='permission-denied'?'Bu hesabın listeyi görme yetkisi yok.':'Bağlantı kurulamadı.'});
  const kopya=async(t,m)=>{try{await navigator.clipboard.writeText(t);bil(m)}catch{bil('Kopyalanamadı. Metin: '+t)}};
  kok.querySelector('.liste').onclick=async e=>{const b=e.target.closest('button');if(!b)return;const k=b.dataset.k;
   if(b.dataset.s){if(sil===b.dataset.s){sil='';try{await dep.formSil(b.dataset.s);bil('Kayıt silindi.')}catch{bil('Silinemedi.')}}else{sil=b.dataset.s;ciz()}return}
   if(k==='indir')csvIndir('MARIFET-Mersin-okul-iletisim.csv',[ALAN.map(a=>a.grup?`${a.grup} ${a.ad.toLocaleLowerCase('tr')}`:a.ad),...R.map(r=>ALAN.map(a=>r[a.k]||''))]);
   else if(k==='posta'){const m=[...new Set(R.flatMap(r=>[r.mPosta,r.yPosta,r.dPosta]).filter(Boolean))];kopya(m.join('; '),m.length+' e-posta adresi kopyalandı.')}
   else if(k==='bag')kopya(ADRES()+'#okul-formu','Form bağlantısı kopyalandı.');
   else if(k==='cik'){await dep.cikis();giris()}}};
 kok.innerHTML='<p class="bos">Açılıyor…</p>';dep.oturumVar().then(v=>v?ac():giris(),()=>giris())}
const csvIndir=(ad,S)=>{const hc=x=>{x=String(x);if(/^[=+\-@\t]/.test(x))x="'"+x;return '"'+x.replace(/"/g,'""')+'"'},u=URL.createObjectURL(new Blob(['\ufeff'+S.map(r=>r.map(hc).join(';')).join('\r\n')],{type:'text/csv;charset=utf-8'})),l=document.createElement('a');l.href=u;l.download=ad;l.click();setTimeout(()=>URL.revokeObjectURL(u),5000)};

/* Yanıtları özetleme */
const temiz=w=>String(w).trim().replace(/\s+/g,' ').toLocaleLowerCase('tr');
const ozetle=(a,m,d)=>{const v=[...m.entries()];
 if(a.bicim==='tek'||a.bicim==='cok'){const s=a.secenek.map(()=>0);v.forEach(([,r])=>[].concat(r.v).forEach(x=>{if(s[x]!=null)s[x]++}));return{top:v.length,s}}
 /* çift: her proje için bir rakam. 0 yok, 1 başvurdu, 2 yer aldı, 3 ikisi de */
 if(a.bicim==='cift'){const s=a.secenek.map(()=>0),y=a.secenek.map(()=>0);let hic=0;v.forEach(([,r])=>{const t=String(r.v);if(!/[123]/.test(t))hic++;s.forEach((_,i)=>{const n=+t[i]||0;if(n&1)s[i]++;if(n&2)y[i]++})});return{top:v.length,s,y,hic}}
 if(a.bicim==='puan'){const s=[0,0,0,0,0];v.forEach(([,r])=>{if(s[r.v-1]!=null)s[r.v-1]++});const t=s.reduce((x,y)=>x+y,0);return{top:t,s,ort:t?s.reduce((x,y,i)=>x+y*(i+1),0)/t:0}}
 if(a.bicim==='kelime'){const s=new Map(),g=(d.gizli||{})[a.q]||[];v.forEach(([,r])=>new Set([].concat(r.v).map(temiz).filter(Boolean)).forEach(w=>s.set(w,(s.get(w)||0)+1)));return{top:v.length,k:[...s].filter(([w])=>!g.includes(w)).sort((x,y)=>y[1]-x[1]||x[0].localeCompare(y[0],'tr')).slice(0,36).map(([w,n])=>({w,n}))}}
 const on=(d.onay||{})[a.q]||[];return{top:v.length,m:on.filter(u=>m.has(u)).map(u=>String(m.get(u).v)).slice(-9)}};
const cubuk=(a,o,sec)=>{const mx=Math.max(1,...o.s),cok=a.secenek.length>4;return `<ol class="cubuk ${cok?'sik':''}">${a.secenek.map((s,i)=>`<li class="${a.dogru===i?'dogru':a.dogru!=null?'diger':''} ${[].concat(sec??[]).includes(i)?'benim':''}"><span class="h">${HARF[i]}</span><div><span class="m">${esc(s)}${a.dogru===i?' '+IK['circle-check']:''}</span><i><u style="--w:${o.s[i]/mx}"></u></i></div><b>%${o.top?Math.round(o.s[i]/o.top*100):0}<small>${o.s[i]} kişi</small></b></li>`).join('')}</ol>${a.aciklama?`<p class="aciklama">${esc(a.aciklama)}</p>`:''}`};
const puanlar=(a,o)=>{const mx=Math.max(1,...o.s);return `<div class="puan"><p class="ort"><b>${o.ort.toFixed(1).replace('.',',')}</b>ortalama</p><ol>${o.s.map((n,i)=>`<li><b>${n}</b><u style="--h:${n/mx}"></u><span>${i+1}</span></li>`).join('')}</ol></div><p class="uclar"><span>1 ${esc(a.uc[0])}</span><span>5 ${esc(a.uc[1])}</span></p>`};
const ciftli=(a,o)=>{const mx=Math.max(1,...o.s,...o.y);return `<table class="cift-s"><thead><tr><td></td><th scope="col">Başvurdu</th><th scope="col">Yer aldı</th></tr></thead><tbody>${a.secenek.map((s,i)=>`<tr><th scope="row">${esc(s)}</th>${[o.s[i],o.y[i]].map(n=>`<td><div><i><u style="--w:${n/mx}"></u></i><b>${n}</b></div></td>`).join('')}</tr>`).join('')}</tbody></table>${o.hic?`<p class="hic">Henüz hiçbirine katılmayan: <b>${o.hic} kişi</b></p>`:''}`};
const ciftMetin=(a,v)=>{const t=String(v),l=a.secenek.map((s,i)=>[s,['','başvurdum','yer aldım','başvurdum, yer aldım'][+t[i]||0]]).filter(x=>x[1]);return l.length?l.map(x=>x[0]+': '+x[1]).join('\n'):'Henüz hiçbiri'};
const hash=s=>[...s].reduce((h,c)=>(h*31+c.codePointAt(0))>>>0,7);
const bulut=o=>{if(!o.k.length)return '<p class="bos">Kelimeler burada belirecek.</p>';const mx=o.k[0].n;return `<div class="bulut">${[...o.k].sort((x,y)=>hash(x.w)-hash(y.w)).map(k=>`<span class="c${hash(k.w)%4}" style="--s:${mx>1?(k.n-1)/(mx-1):.35}">${esc(k.w)}</span>`).join('')}</div>`};
const duvar=o=>o.m.length?`<div class="duvar">${o.m.map(t=>`<blockquote>${esc(t)}</blockquote>`).join('')}</div>`:'<p class="bos">Seçilen görüşler burada görünecek.</p>';
const sonuc=(a,o,sec)=>a.bicim==='puan'?puanlar(a,o):a.bicim==='kelime'?bulut(o):a.bicim==='acik'?duvar(o):a.bicim==='cift'?ciftli(a,o):cubuk(a,o,sec);

/* Ortak: adım değiştirme */
const komut=dep=>({
 git(i){const a=A[i];if(!a)return;return dep.durumYaz({i,q:a.q||'',acik:!!a.q,sonuc:false,ozet:null})},
 ac(x){return dep.durumYaz({acik:x})},
 goster(x,o){const a=A[dep.d.i];return dep.durumYaz({sonuc:x,ozet:x?o:null,...(a.dogru!=null?{acik:!x}:{})})},
 yeni(){return dep.durumYaz({sid:'t'+Date.now().toString(36),i:0,q:'',acik:false,sonuc:false,ozet:null,onay:{},gizli:{}})}
});
const hataMetni=e=>e?.code==='permission-denied'?'Kod hatalı ya da yetki yok.':'Bağlantı kurulamadı. İnterneti kontrol edip yeniden deneyin.';

/* Sunucu girişi */
function giris(kok,dep,baslik,ol){
 const dene=async k=>{await dep.kodDene(k);bellek.koy('marifet-kod',k)};
 const devam=()=>{let b=false;dep.durumDinle(async d=>{if(b||!d)return;b=true;if(!d.sid)await komut(dep).yeni();ol()})};
 if(dep.tur==='deneme')return devam();
 const form=h=>{kok.innerHTML=`<form class="giris"><img src="img/logo-beyaz.png" alt="MARİFET"><h1>${baslik}</h1><label for="kod">Sunucu kodu</label><input id="kod" autocomplete="off" autocapitalize="characters" spellcheck="false" required><button class="dugme">Aç</button><p class="hata" role="alert">${h||''}</p></form>`;
  const f=kok.querySelector('form');f.onsubmit=async e=>{e.preventDefault();const b=f.querySelector('button');b.disabled=true;try{await dene(f.kod.value.trim().toUpperCase());devam()}catch(x){f.querySelector('.hata').textContent=hataMetni(x);b.disabled=false}}};
 const k=bellek.al('marifet-kod');if(k)dene(k).then(devam).catch(e=>form(e?.code==='permission-denied'?'':hataMetni(e)));else form();
}
/* Geçerli sorunun ve kayıtların canlı takibi */
function izle(dep,yenile){let ks,kf,of,ss,sf;const o={kayit:new Map(),yanit:new Map(),okul:0};
 dep.durumDinle(d=>{if(!d||!d.sid)return;
  if(ks!==d.sid){ks=d.sid;kf?.();kf=dep.dinle(d.sid,'kayit',m=>{o.kayit=m;yenile('kayit')});of?.();of=dep.dinle(d.sid,'okul',m=>{o.okul=m.size;yenile('okul')})}
  const s=d.sid+'/'+d.q;if(ss!==s){ss=s;sf?.();sf=null;o.yanit=new Map();if(d.q){const q=d.q;sf=dep.dinle(d.sid,q,m=>{if(ss===s){o.yanit=m;yenile('yanit')}})}}
  yenile('durum')});return o}

/* PROJEKSİYON */
function sunum(kok,dep){giris(kok,dep,'Projeksiyon ekranı',()=>{
 const K=komut(dep);kok.innerHTML=`<div class="sahne"><div class="icerik"></div><footer class="alt-bilgi"><img src="img/logo-renkli.png" alt="MARİFET"><span>Mersin İli Tanıtım Toplantısı</span><span class="kisi"></span><span class="no"></span></footer><nav class="cubuklar"><button data-k="geri">Geri</button><button data-k="goster"></button><button data-k="ac"></button><button data-k="ileri">İleri</button><button data-k="tam">Tam ekran</button></nav></div>`;
 const sh=kok.querySelector('.sahne'),ic=kok.querySelector('.icerik'),$=s=>kok.querySelector(s);let son='',iz;const adr=ADRES();
 const soruEkrani=(a,d)=>`<section class="soru b-${a.bicim} ${a.bicim==='tek'||a.bicim==='cok'?'secmeli':''}">${bas(a)}<div class="panel"></div><aside><div class="sayac"><b></b><span></span></div><div class="mini">${qr(adr)}<span>Telefonla katılın</span></div></aside></section>`;
 const sahil=o=>{const s=IL.map(()=>0),g=GR.map(()=>0);o.kayit.forEach(r=>{if(g[r.v[0]]!=null)g[r.v[0]]++;if(s[r.v[1]]!=null)s[r.v[1]]++});const mx=Math.max(8,...s);
  return `<div class="kiyi" style="--mx:${mx}">${IL.map((n,i)=>`<div><b>${s[i]||''}</b><p>${'<i></i>'.repeat(Math.min(s[i],60))}</p><span>${n}</span></div>`).join('')}</div><p class="gorev">${GR.map((n,i)=>g[i]?`<span><b>${g[i]}</b> ${n.toLocaleLowerCase('tr')}</span>`:'').join('')}</p>`};
 const ciz=ne=>{const d=dep.d,a=A[d.i],o=iz;const im=d.sid+d.i;
  if(im!==son){son=im;sh.className='sahne t-'+a.tur;
   ic.innerHTML=a.tur==='lobi'?`<section class="lobi"><div><p class="ust">T.C. Millî Eğitim Bakanlığı Din Öğretimi Genel Müdürlüğü</p><h1>${esc(a.baslik)}</h1><p class="alt">İmam Hatip Okulları Teknoloji, Yapay Zekâ ve Üretim Ekosistemi Projesi</p><p class="kim"><b>Asuhan Melike Günaslan</b>MARİFET Projesi Mersin İl Koordinatörü</p><p class="yer">30 Aralık 2026, 13.30<br>Şehit Cennet Yiğit Kız Anadolu İmam Hatip Lisesi, Yenişehir</p></div><div class="kapi">${qr(adr)}<p><b>Kameranızı karekoda tutun</b>Üyelik gerekmez</p><p class="adres">${esc(adr.replace(/^https?:\/\//,''))}</p><p class="gelen"><b></b> kişi katıldı</p></div></section>`
   :a.tur==='sahil'?`<section class="slayt s-sahil">${bas(a)}<div class="panel"></div></section>`
   :a.tur==='kapanis'?kapanis(a):a.tur==='form'?formEkrani(a,adr):a.tur==='tablo'?tabloEkrani(a,adr):a.tur==='soru'?soruEkrani(a,d):slayt(a)}
  const N=o.kayit.size,p=ic.querySelector('.panel');
  if(a.tur==='lobi')ic.querySelector('.gelen b').textContent=N;
  if(a.tur==='sahil')p.innerHTML=sahil(o);
  if(a.tur==='form')ic.querySelector('.gelen b').textContent=o.okul;
  if(a.tur==='soru'){const oz=ozetle(a,o.yanit,d);const canli=a.bicim==='kelime'||a.bicim==='acik';
   sh.classList.toggle('goster',d.sonuc);
   if(d.sonuc||canli){const h=sonuc(a,oz);if(p.dataset.h!==h){p.innerHTML=h;p.dataset.h=h}}
   else{const h=a.bicim==='puan'?`<ol class="skala">${[1,2,3,4,5].map(n=>`<li>${n}</li>`).join('')}</ol><p class="uclar"><span>1 ${esc(a.uc[0])}</span><span>5 ${esc(a.uc[1])}</span></p>`:a.bicim==='cift'?`<ul class="secenek ciftli">${a.secenek.map(s=>`<li>${esc(s)}</li>`).join('')}</ul>`:`<ol class="secenek ${a.secenek.length>4?'sik':''}">${a.secenek.map((s,i)=>`<li><span class="h">${HARF[i]}</span>${esc(s)}</li>`).join('')}</ol>`;if(p.dataset.h!==h){p.innerHTML=h;p.dataset.h=h}}
   ic.querySelector('.sayac b').textContent=o.yanit.size;ic.querySelector('.sayac span').textContent=d.acik?'yanıt geldi':'yanıt, oylama kapalı'}
  $('.kisi').textContent=N?N+' katılımcı':'';$('.no').textContent=(d.i+1)+' / '+A.length;
  const g=$('[data-k=goster]'),c=$('[data-k=ac]');g.hidden=!(a.q&&!['kelime','acik'].includes(a.bicim));c.hidden=!a.q;g.textContent=d.sonuc?'Sonucu gizle':a.dogru!=null?'Cevabı göster':'Sonucu göster';c.textContent=d.acik?'Oylamayı kapat':'Oylamayı aç'};
 const yap={geri:()=>K.git(dep.d.i-1),ileri:()=>K.git(dep.d.i+1),goster:()=>{const a=A[dep.d.i];if(a.q)K.goster(!dep.d.sonuc,ozetle(a,iz.yanit,dep.d))},ac:()=>A[dep.d.i].q&&K.ac(!dep.d.acik),tam:()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.().catch(()=>{})};
 iz=izle(dep,ne=>{if(iz)ciz(ne);else queueMicrotask(()=>ciz(ne))});
 kok.querySelector('nav').onclick=e=>{const b=e.target.closest('button');if(b){Promise.resolve(yap[b.dataset.k]()).catch(uyar);b.blur()}};
 const uyar=e=>{console.warn(e);sh.dataset.uyari='Bağlantı sorunu, yeniden deneyin';setTimeout(()=>delete sh.dataset.uyari,4000)};
 addEventListener('keydown',e=>{if(e.target.closest?.('input,textarea,select'))return;const k={ArrowRight:'ileri',PageDown:'ileri',' ':'ileri',ArrowLeft:'geri',PageUp:'geri',s:'goster',S:'goster',o:'ac',O:'ac',f:'tam',F:'tam'}[e.key];if(k){e.preventDefault();Promise.resolve(yap[k]()).catch(uyar)}});
 let z;const goz=()=>{sh.classList.add('fare');clearTimeout(z);z=setTimeout(()=>sh.classList.remove('fare'),2600)};sh.addEventListener('pointermove',goz);sh.addEventListener('pointerdown',goz);goz();
})}

/* KATILIMCI TELEFONU */
function telefon(kok,dep){
 let uid=bellek.al('marifet-uid');if(!uid){uid=rasgele(16);bellek.koy('marifet-uid',uid)}
 kok.innerHTML=`<div class="tel"><header class="tepe"><img src="img/logo-beyaz.png" alt="MARİFET"><span class="yerim"></span><span class="bag" role="status"></span></header><main class="govde" aria-live="polite"><p class="bos">Toplantıya bağlanılıyor…</p></main></div>`;
 const g=kok.querySelector('.govde'),bag=kok.querySelector('.bag');let imza='',formda=false;
 const formAc=()=>{formda=true;const don=()=>{formda=false;imza='';ciz(dep.d,true)};okulFormu(g,dep,{kapat:don,bitti:don});basa()},basa=()=>{kok.querySelector('.tel').scrollTop=0;kok.scrollTop=0;if(kok.id==='kok')scrollTo(0,0)};
 const formDugme=()=>`<button class="dugme ${bellek.al('marifet-form')?'ikinci':''}" data-form>${bellek.al('marifet-form')?'Okul formunu düzelt':'Okul formunu doldur'}</button>`;
 g.addEventListener('click',e=>{if(e.target.closest('[data-form]'))formAc()});
 const anah=(d,q)=>`marifet-${d.sid}-${q}`;
 const gonder=async(btn,h,d,q,v,sonra)=>{btn.disabled=true;const y=btn.textContent;btn.textContent='Gönderiliyor…';h.textContent='';
  const yav=setTimeout(()=>{h.textContent='Bağlantı yavaş. Sayfayı kapatmayın, yanıtınız gönderilmeye çalışılıyor.'},6000);
  try{await dep.yaz(d.sid,q,uid,v);bellek.koy(anah(d,q),JSON.stringify(v));sonra()}catch(e){h.textContent=e?.code==='permission-denied'?'Oylama kapanmış olabilir. Ekranı takip edin.':'Gönderilemedi, yeniden deneyin.';btn.disabled=false;btn.textContent=y}clearTimeout(yav)};
 const oku=(d,q)=>{try{return JSON.parse(bellek.al(anah(d,q)))}catch{return null}};
 const kayit=d=>{g.innerHTML=`<form class="kayit"><h1>Hoş geldiniz</h1><p>Anket yanıtlarınız anonimdir, adınızı sormuyoruz.</p><fieldset><legend>Göreviniz</legend>${GR.map((x,i)=>`<label class="sec"><input type="radio" name="g" value="${i}" required><span>${x}</span></label>`).join('')}</fieldset><label for="ilce">Okulunuzun ilçesi</label><select id="ilce" required><option value="">İlçe seçin</option>${IL.map((x,i)=>[x,i]).sort((x,y)=>x[0].localeCompare(y[0],'tr')).map(([x,i])=>`<option value="${i}">${x}</option>`).join('')}</select><button class="dugme">Toplantıya katıl</button><p class="hata" role="alert"></p></form>`;
  const f=g.querySelector('form');f.onsubmit=e=>{e.preventDefault();gonder(f.querySelector('button'),f.querySelector('.hata'),d,'kayit',[+f.g.value,+f.querySelector('select').value],()=>{imza='';ciz(dep.d,true)})}};
 const soru=(a,d)=>{const ben=oku(d,a.q);
  if(d.sonuc&&d.ozet){const dg=a.dogru!=null&&ben!=null?(ben===a.dogru?'<p class="karar iyi">Doğru bildiniz</p>':'<p class="karar">Bu kez olmadı</p>'):'';g.innerHTML=`<section class="tsoru">${bas(a)}${dg}<div class="panel">${sonuc(a,d.ozet,ben)}</div></section>`;return}
  if(!d.acik){g.innerHTML=`<section class="tsoru">${bas(a)}<p class="durum">${ben!=null?'Yanıtınız alındı. ':''}Oylama kapandı, sonuç ekranda.</p></section>`;return}
  const form=()=>{const b=a.bicim,ben=oku(d,a.q);
   const alan=b==='tek'||b==='cok'?`<fieldset><legend class="gizli">Seçenekler</legend>${a.secenek.map((s,i)=>`<label class="sec"><input type="${b==='tek'?'radio':'checkbox'}" name="v" value="${i}" ${[].concat(ben??[]).includes(i)?'checked':''}><span><b>${HARF[i]}</b>${esc(s)}</span></label>`).join('')}</fieldset>`
    :b==='cift'?`<div class="cift">${a.secenek.map((s,i)=>{const n=+String(ben??'')[i]||0;return `<fieldset><legend>${esc(s)}</legend>${[[1,'Başvurdum'],[2,'Yer aldım']].map(([k,m])=>`<label class="sec"><input type="checkbox" name="p${i}" value="${k}" ${n&k?'checked':''}><span>${m}</span></label>`).join('')}</fieldset>`}).join('')}</div>`
    :b==='puan'?`<fieldset class="yildiz"><legend class="gizli">1 ile 5 arasında puan</legend>${[1,2,3,4,5].map(n=>`<label class="sec"><input type="radio" name="v" value="${n}" ${ben===n?'checked':''}><span>${n}</span></label>`).join('')}</fieldset><p class="uclar"><span>${esc(a.uc[0])}</span><span>${esc(a.uc[1])}</span></p>`
    :b==='kelime'?`<label for="w1">Birinci kelime</label><input id="w1" name="w" maxlength="24" autocomplete="off" value="${esc(ben?.[0]||'')}"><label for="w2">İkinci kelime (isteğe bağlı)</label><input id="w2" name="w" maxlength="24" autocomplete="off" value="${esc(ben?.[1]||'')}">`
    :`<label for="mt">Yanıtınız</label><textarea id="mt" name="v" rows="4" maxlength="140">${esc(ben||'')}</textarea><p class="kalan">En fazla 140 karakter. Görüşler ekrana onaydan sonra çıkar.</p>`;
   g.innerHTML=`<form class="tsoru">${bas(a)}${alan}${b==='cift'?'<div class="yapis">':''}<button class="dugme">${ben!=null?'Yanıtımı güncelle':'Gönder'}</button>${b==='cift'?'<button class="dugme ikinci" value="hic">Henüz hiçbiri</button>':''}<p class="hata" role="alert"></p>${b==='cift'?'</div>':''}</form>`;
   const f=g.querySelector('form'),h=f.querySelector('.hata');
   if(b==='cok')f.onchange=()=>{const n=f.querySelectorAll('[name=v]:checked').length;f.querySelectorAll('[name=v]:not(:checked)').forEach(x=>x.disabled=n>=a.enfazla)};f.onchange?.();
   f.onsubmit=e=>{e.preventDefault();let v;
    if(b==='tek'||b==='puan'){const s=f.querySelector('[name=v]:checked');v=s?+s.value:null}
    else if(b==='cok'){v=[...f.querySelectorAll('[name=v]:checked')].map(x=>+x.value);if(!v.length)v=null}
    else if(b==='cift'){const hic=e.submitter?.value==='hic';v=a.secenek.map((_,i)=>hic?0:[...f.querySelectorAll(`[name=p${i}]:checked`)].reduce((t,x)=>t+ +x.value,0)).join('');if(!hic&&!/[123]/.test(v))v=null}
    else if(b==='kelime'){v=[...f.querySelectorAll('[name=w]')].map(x=>x.value.trim()).filter(Boolean);if(!v.length)v=null}
    else v=f.querySelector('textarea').value.trim()||null;
    if(v==null){h.textContent=b==='kelime'||b==='acik'?'Önce yanıtınızı yazın.':b==='cift'?'Bir proje işaretleyin ya da "Henüz hiçbiri"ne basın.':'Önce bir seçenek işaretleyin.';return}
    gonder(e.submitter||f.querySelector('button'),h,d,a.q,v,()=>{if(dep.d.q===a.q)alindi()})}};
  const alindi=()=>{const v=oku(d,a.q),t=a.bicim==='cift'?ciftMetin(a,v):a.bicim==='tek'||a.bicim==='cok'?[].concat(v).map(i=>a.secenek[i]).join(', '):[].concat(v).join(', ');g.innerHTML=`<section class="tsoru">${bas(a)}<div class="alindi">${IK['circle-check']}<b>Yanıtınız alındı</b><p>${esc(t)}</p></div><button class="dugme ikinci">Yanıtımı değiştir</button></section>`;g.querySelector('button').onclick=form};
  ben!=null?alindi():form()};
 const ciz=(d,cev)=>{bag.className='bag '+(cev?'':'yok');bag.textContent=cev?'':'Yeniden bağlanıyor…';
  if(!d||formda)return;const a=A[d.i]||A[0];
  if(!d.sid){g.innerHTML='<p class="bos">Oturum henüz başlamadı. Bu sayfa açık kalsın, toplantı başlayınca kendiliğinden yenilenir.</p>';imza='';return}
  const k=oku(d,'kayit');const im=[d.sid,!!k,k?[d.i,d.acik,d.sonuc,d.sonuc?JSON.stringify(d.ozet):''].join():''].join('|');if(im===imza)return;imza=im;
  kok.querySelector('.yerim').textContent=k?`${d.i+1} / ${A.length}`:'';
  if(!k)return kayit(d);
  if(a.tur==='soru')soru(a,d);
  else if(a.tur==='lobi'||a.tur==='sahil')g.innerHTML=`<section class="tbekle">${IK['circle-check']}<h1>Toplantıdasınız</h1><p>${esc(IL[k[1]])} ilçesinden katıldınız. Soru geldiğinde ekranınız kendiliğinden değişecek.</p></section>`;
  else if(a.tur==='tablo')g.innerHTML=`<section>${bas(a)}<ol class="acil">${a.veri.map(r=>`<li><b>${esc(r[0])}</b><span>${esc(r[1])}<small>${esc(r[2])}</small></span></li>`).join('')}</ol>${yarisDugme}</section>`;
  else if(a.tur==='form')g.innerHTML=`<section>${bas(a)}<ul class="onay">${a.veri.map(x=>`<li>${IK['circle-check']}${esc(x)}</li>`).join('')}</ul>${formDugme()}</section>`;
  else g.innerHTML=a.tur==='kapanis'?kapanis(a,true)+yarisDugme+formDugme():slayt(a);
  basa()};
 dep.durumDinle(ciz)}

/* KUMANDA */
function kumanda(kok,dep){giris(kok,dep,'Kumanda',()=>{
 const K=komut(dep);kok.innerHTML=`<div class="kum"><header><label class="gizli" for="adim">Ekran</label><select id="adim">${A.map((a,i)=>`<option value="${i}">${i+1}. ${esc(a.ad)}</option>`).join('')}</select><p class="say"></p></header><div class="iki"><button class="dugme ikinci" data-k="geri">Geri</button><button class="dugme" data-k="ileri">İleri</button></div><div class="iki sr"><button class="dugme ikinci" data-k="ac"></button><button class="dugme turuncu" data-k="goster"></button></div><p class="hata" role="alert"></p><section class="gelenler"></section><section class="notlar"><h2>Konuşma notu</h2><p></p><p class="sirada"></p></section><section class="arac"><h2>Oturum araçları</h2><button class="dugme ikinci" data-k="rapor">Raporu indir</button><a class="dugme ikinci" href="#iletisim">Okul iletişim listesini aç</a><button class="dugme ikinci" data-k="yeni">Yeni oturum başlat</button><p>Yeni oturum, ekrandaki yanıtları sıfırlar. Okul formları silinmez. Deneme yaptıktan sonra ve toplantıdan hemen önce bir kez basın.</p></section></div>`;
 const $=s=>kok.querySelector(s),ht=$('.hata');let yeniOnay=0,iz;
 const ciz=()=>{const d=dep.d,a=A[d.i];$('select').value=d.i;$('.say').textContent=iz.kayit.size+' katılımcı'+(a.q?', '+iz.yanit.size+' yanıt':a.tur==='form'?', '+iz.okul+' okul formu':'');
  $('[data-k=geri]').disabled=d.i===0;$('[data-k=ileri]').disabled=d.i===A.length-1;$('.sr').hidden=!a.q;const gz=['kelime','acik'].includes(a.bicim);
  $('[data-k=ac]').textContent=d.acik?'Oylamayı kapat':'Oylamayı aç';$('[data-k=goster]').textContent=d.sonuc?'Sonucu gizle':a.dogru!=null?'Cevabı göster':gz?'Telefonlarda da göster':'Sonucu göster';
  $('.notlar p').textContent=a.not;$('.sirada').textContent=A[d.i+1]?'Sırada: '+A[d.i+1].ad:'Son ekran';
  const G=$('.gelenler');let h='';
  if(a.bicim==='acik'){const on=d.onay?.[a.q]||[];h='<h2>Gelen görüşler</h2>'+([...iz.yanit].sort((x,y)=>y[1].t-x[1].t).map(([u,r])=>`<button class="gorus ${on.includes(u)?'secili':''}" data-u="${esc(u)}" aria-pressed="${on.includes(u)}"><span>${esc(r.v)}</span><b>${on.includes(u)?'Ekranda, kaldır':'Ekrana al'}</b></button>`).join('')||'<p>Henüz görüş gelmedi.</p>')}
  else if(a.bicim==='kelime'){const gi=d.gizli?.[a.q]||[],o=ozetle(a,iz.yanit,{gizli:{}});h='<h2>Kelimeler: gizlemek için dokunun</h2><div class="kel">'+(o.k.map(k=>`<button data-w="${esc(k.w)}" class="${gi.includes(k.w)?'kapali':''}" aria-pressed="${gi.includes(k.w)}">${esc(k.w)} ${k.n}</button>`).join('')||'<p>Henüz kelime gelmedi.</p>')+'</div>'}
  else if(a.bicim==='cift'){const o=ozetle(a,iz.yanit,d);h='<h2>Anlık durum (başvurdu / yer aldı)</h2><ul class="anlik">'+a.secenek.map((s,i)=>`<li><span>${esc(s)}</span><b>${o.s[i]} / ${o.y[i]}</b></li>`).join('')+`<li><span>Henüz hiçbiri</span><b>${o.hic}</b></li></ul>`}
  else if(a.q){const o=ozetle(a,iz.yanit,d);h='<h2>Anlık durum (yalnızca siz görürsünüz)</h2><ul class="anlik">'+o.s.map((n,i)=>`<li><span>${a.bicim==='puan'?i+1:HARF[i]+'. '+esc(a.secenek[i])}</span><b>${n}</b></li>`).join('')+'</ul>'}
  if(G.dataset.h!==h){G.innerHTML=h;G.dataset.h=h}};
 iz=izle(dep,()=>{if(iz)ciz();else queueMicrotask(ciz)});
 const rapor=async b=>{b.disabled=true;b.textContent='Hazırlanıyor…';const d=dep.d,S=[['Soru','Görev','İlçe','Yanıt']];
  try{const k=await dep.hepsi(d.sid,'kayit');k.forEach(r=>S.push(['Katılım',GR[r.v[0]],IL[r.v[1]],'Katıldı']));
   for(const a of A.filter(a=>a.q))(await dep.hepsi(d.sid,a.q)).forEach((r,u)=>{const p=k.get(u);(a.bicim==='cift'?ciftMetin(a,r.v).split('\n'):[].concat(r.v)).forEach(v=>S.push([a.baslik,p?GR[p.v[0]]:'',p?IL[p.v[1]]:'',a.secenek&&a.bicim!=='cift'?a.secenek[v]:v]))});
   csvIndir('MARIFET-Mersin-toplanti-raporu.csv',S)}catch(e){ht.textContent=hataMetni(e)}
  b.disabled=false;b.textContent='Raporu indir'};
 const degis=(m,q,x)=>{const o={...(m||{})},l=o[q]||[];o[q]=l.includes(x)?l.filter(y=>y!==x):[...l,x];return o};
 const tazele=p=>{const a=A[dep.d.i],d={...dep.d,...p};return dep.durumYaz(d.sonuc?{...p,ozet:ozetle(a,iz.yanit,d)}:p)};
 kok.querySelector('.kum').addEventListener('click',async e=>{const b=e.target.closest('button');if(!b)return;const d=dep.d,a=A[d.i];ht.textContent='';
  try{const k=b.dataset.k;
   if(b.dataset.u)await tazele({onay:degis(d.onay,a.q,b.dataset.u)});
   else if(b.dataset.w)await tazele({gizli:degis(d.gizli,a.q,b.dataset.w)});
   else if(k==='geri')await K.git(d.i-1);else if(k==='ileri')await K.git(d.i+1);
   else if(k==='ac')await K.ac(!d.acik);else if(k==='goster')await K.goster(!d.sonuc,ozetle(a,iz.yanit,d));
   else if(k==='rapor')await rapor(b);
   else if(k==='yeni'){if(Date.now()-yeniOnay>4000){yeniOnay=Date.now();b.textContent='Emin misiniz? Yeniden basın';setTimeout(()=>b.textContent='Yeni oturum başlat',4000)}else{yeniOnay=0;await K.yeni();b.textContent='Yeni oturum başlat'}}
  }catch(x){console.warn(x);ht.textContent=hataMetni(x)}});
 $('select').onchange=e=>K.git(+e.target.value).catch(x=>ht.textContent=hataMetni(x));
})}
window.MARIFET={sunum,telefon,kumanda,formSayfasi,liste,yarismaSayfasi,kartvizit,A,GR,IL};
}

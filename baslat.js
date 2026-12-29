{
const kok=document.getElementById('kok'),dep=window.depoKur();
const ac=()=>{const r=location.hash.slice(1);document.body.className='rol-'+(r||'tel');({sunum:MARIFET.sunum,kumanda:MARIFET.kumanda,'okul-formu':MARIFET.formSayfasi,iletisim:MARIFET.liste,yarismalar:MARIFET.yarismaSayfasi,kartvizit:MARIFET.kartvizit}[r]||MARIFET.telefon)(kok,dep)};
addEventListener('hashchange',()=>location.reload());ac();
}

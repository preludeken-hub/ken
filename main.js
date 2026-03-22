const PAGES=['home','about','clients','pricing','contact'];
function go(id){
  PAGES.forEach(p=>{
    const pg=document.getElementById('pg-'+p);
    const nl=document.getElementById('nl-'+p);
    if(pg)pg.classList.remove('on');
    if(nl)nl.classList.remove('on');
  });
  const pg=document.getElementById('pg-'+id);
  const nl=document.getElementById('nl-'+id);
  if(pg)pg.classList.add('on');
  if(nl)nl.classList.add('on');
  window.scrollTo({top:0,behavior:'smooth'});
}
function toggleMenu(){
  const menu=document.getElementById('mobileMenu');
  const burger=document.getElementById('hamburger');
  menu.classList.toggle('open');
  burger.classList.toggle('open');
  document.body.style.overflow=menu.classList.contains('open')?'hidden':'';
}
function goMobile(id){
  go(id);
  const menu=document.getElementById('mobileMenu');
  const burger=document.getElementById('hamburger');
  menu.classList.remove('open');
  burger.classList.remove('open');
  document.body.style.overflow='';
}
window.addEventListener('scroll',()=>{
  document.getElementById('nav').classList.toggle('scrolled',scrollY>20);
});
function submitForm(){
  const btn=document.getElementById('fsub');
  btn.innerHTML='✓ Message received — we\'ll be in touch within 1 business day';
  btn.style.background='#1A9EAB';btn.style.borderColor='#1A9EAB';
  btn.style.color='#fff';btn.disabled=true;
}
document.getElementById('nl-home').classList.add('on');
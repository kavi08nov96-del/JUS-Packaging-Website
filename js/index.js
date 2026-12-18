// JavaScript extracted from the original page.

const revealEls=document.querySelectorAll('.reveal,.reveal-left,.reveal-right');
const revealObserver=new IntersectionObserver(es=>{es.forEach(e=>e.target.classList.toggle('active',e.isIntersecting))},{threshold:.12});
revealEls.forEach(el=>revealObserver.observe(el));
const header=document.getElementById('mainHeader'),backTop=document.getElementById('backTop');
window.addEventListener('scroll',()=>{header.classList.toggle('scrolled',window.scrollY>30);backTop.classList.toggle('show',window.scrollY>400)});
backTop.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));
const menuToggle=document.getElementById('menuToggle'),mobileDrawer=document.getElementById('mobileDrawer'),drawerOverlay=document.getElementById('drawerOverlay'),drawerClose=document.getElementById('drawerClose');
function openDrawer(){mobileDrawer.classList.add('open');drawerOverlay.classList.add('open');document.body.classList.add('no-scroll')}
function closeDrawer(){mobileDrawer.classList.remove('open');drawerOverlay.classList.remove('open');document.body.classList.remove('no-scroll')}
menuToggle.addEventListener('click',openDrawer);drawerClose.addEventListener('click',closeDrawer);drawerOverlay.addEventListener('click',closeDrawer);
document.querySelectorAll('.drawer-link').forEach(l=>l.addEventListener('click',closeDrawer));
document.querySelectorAll('.faq-question').forEach(btn=>{btn.addEventListener('click',()=>{const item=btn.parentElement,isOpen=item.classList.contains('open');document.querySelectorAll('.faq-item').forEach(o=>{o.classList.remove('open');o.querySelector('.faq-answer').style.maxHeight=null});if(!isOpen){item.classList.add('open');const a=item.querySelector('.faq-answer');a.style.maxHeight=a.scrollHeight+'px'}})});
const quoteModal=document.getElementById('quoteModal'),modalClose=document.getElementById('modalClose'),formStatus=document.getElementById('formStatus'),quoteForm=document.getElementById('quoteForm'),qName=document.getElementById('qName'),qEmail=document.getElementById('qEmail'),errName=document.getElementById('errName'),errEmail=document.getElementById('errEmail');
function openModal(){quoteModal.classList.add('open');document.body.classList.add('no-scroll');setTimeout(()=>qName.focus(),80)}
function closeModal(){quoteModal.classList.remove('open');document.body.classList.remove('no-scroll')}
document.querySelectorAll('[data-open-quote]').forEach(el=>el.addEventListener('click',e=>{e.preventDefault();openModal()}));
modalClose.addEventListener('click',closeModal);quoteModal.addEventListener('click',e=>{if(e.target===quoteModal)closeModal()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeModal();closeDrawer()}});
function validateEmail(v){return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)}
quoteForm.addEventListener('submit',e=>{e.preventDefault();let valid=true;if(qName.value.trim().length<2){qName.classList.add('invalid');errName.classList.add('show');valid=false}else{qName.classList.remove('invalid');errName.classList.remove('show')}if(!validateEmail(qEmail.value.trim())){qEmail.classList.add('invalid');errEmail.classList.add('show');valid=false}else{qEmail.classList.remove('invalid');errEmail.classList.remove('show')}if(!valid){formStatus.className='form-status error';formStatus.textContent='Please fix highlighted fields.';return}const btn=document.getElementById('submitBtn');btn.disabled=true;btn.textContent='Sending...';setTimeout(()=>{formStatus.className='form-status success';formStatus.textContent='Thanks! Request received. Our team will contact you shortly.';btn.disabled=false;btn.textContent='Submit Request';quoteForm.reset();setTimeout(()=>{formStatus.className='form-status';closeModal()},2000)},800)});

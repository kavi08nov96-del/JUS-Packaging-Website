/* Shared site shell: loads one header/footer source for every page. */
(async function(){
  const slots=[...document.querySelectorAll('[data-include]')];
  await Promise.all(slots.map(async slot=>{const url=slot.getAttribute('data-include');try{const response=await fetch(url);if(!response.ok)throw new Error(response.status);slot.outerHTML=await response.text();}catch(error){console.error('Could not load shared component:',url,error);}}));
  const page=(location.pathname.split('/').pop()||'index.html').replace('.html','')||'index';
  document.querySelectorAll('[data-page="'+page+'"]').forEach(link=>link.classList.add('active'));
  const header=document.getElementById('mainHeader');
  const toggle=document.getElementById('menuToggle'),drawer=document.getElementById('mobileDrawer'),overlay=document.getElementById('drawerOverlay'),close=document.getElementById('drawerClose');
  const closeDrawer=()=>{if(!drawer)return;drawer.classList.remove('open');overlay?.classList.remove('open');drawer.setAttribute('aria-hidden','true');document.body.classList.remove('no-scroll');toggle?.setAttribute('aria-expanded','false');};
  const openDrawer=()=>{if(!drawer)return;drawer.classList.add('open');overlay?.classList.add('open');drawer.setAttribute('aria-hidden','false');document.body.classList.add('no-scroll');toggle?.setAttribute('aria-expanded','true');close?.focus();};
  toggle?.addEventListener('click',openDrawer);close?.addEventListener('click',closeDrawer);overlay?.addEventListener('click',closeDrawer);
  drawer?.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeDrawer));
  document.addEventListener('keydown',e=>{if(e.key==='Escape')closeDrawer();});
  const onScroll=()=>header?.classList.toggle('scrolled',window.scrollY>30);window.addEventListener('scroll',onScroll,{passive:true});onScroll();
  document.querySelectorAll('[data-current-year]').forEach(el=>el.textContent=new Date().getFullYear());
  const pageScript=document.currentScript?.dataset.pageScript || document.querySelector('script[data-page-script]')?.dataset.pageScript;
  if(pageScript){const script=document.createElement('script');script.src=pageScript;script.defer=true;document.body.appendChild(script);}
})();

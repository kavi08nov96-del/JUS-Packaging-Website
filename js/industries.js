const els=document.querySelectorAll('.reveal');
const obs=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('active',e.isIntersecting)),{threshold:.12});
els.forEach(e=>obs.observe(e));

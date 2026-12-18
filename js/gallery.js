const els=document.querySelectorAll('.reveal');
const obs=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('active',e.isIntersecting)),{threshold:.1});
els.forEach(e=>obs.observe(e));
const btns=document.querySelectorAll('.filter-btn'),items=document.querySelectorAll('.gallery-item'),status=document.getElementById('filterStatus');
btns.forEach(btn=>btn.addEventListener('click',()=>{
  btns.forEach(b=>b.classList.remove('active'));btn.classList.add('active');
  const f=btn.dataset.filter;let count=0;
  items.forEach(it=>{
    const match=f==='all'||it.dataset.categories.split(' ').includes(f);
    it.classList.toggle('hidden',!match);
    if(match)count++;
  });
  status.textContent=f==='all'?`Showing all ${count} products`:`Showing ${count} product${count===1?'':'s'} in "${btn.textContent.trim()}"`;
}));


// Mobile menu
document.querySelectorAll('.burger').forEach(b=>{
  b.addEventListener('click',()=>document.querySelector('.menu').classList.toggle('open'));
});
// Active link
const path = location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.menu a').forEach(a=>{
  if(a.getAttribute('href')===path) a.classList.add('active');
});

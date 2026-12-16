document.getElementById('yr').textContent = new Date().getFullYear();
var t = document.querySelector('.navtoggle'), n = document.getElementById('mainnav');
if (t && n) {
  t.addEventListener('click', function(){
    var open = n.classList.toggle('open');
    t.setAttribute('aria-expanded', open);
  });
  n.addEventListener('click', function(e){ if(e.target.closest('a')){ n.classList.remove('open'); t.setAttribute('aria-expanded', false); } });
}

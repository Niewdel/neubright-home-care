document.getElementById('yr').textContent = new Date().getFullYear();
var t = document.querySelector('.navtoggle'), n = document.getElementById('mainnav');
if (t && n) {
  t.addEventListener('click', function(){ t.setAttribute('aria-expanded', n.classList.toggle('open')); });
  n.addEventListener('click', function(e){ if (e.target.closest('a')) { n.classList.remove('open'); t.setAttribute('aria-expanded', false); } });
}

/* Page change: a sky panel slides up, the logo fills in, the next page slides into view. */
(function(){
  var root = document.documentElement;
  var still = matchMedia('(prefers-reduced-motion: reduce)');
  addEventListener('pageshow', function(e){ if (e.persisted) root.classList.remove('leaving', 'arriving'); });
  document.addEventListener('click', function(e){
    if (still.matches || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target.closest('a[href]');
    if (!a || a.target === '_blank' || a.hasAttribute('download')) return;
    var u = new URL(a.href, location.href);
    if (u.origin !== location.origin || (u.pathname === location.pathname && u.hash)) return;
    e.preventDefault();
    root.classList.remove('arriving');
    root.classList.add('leaving');
    setTimeout(function(){
      try { sessionStorage.setItem('nb', '1'); } catch (x) {}
      location.href = u.href;
    }, 950);
  });
})();

/* "What is happening at home" chooser */
document.querySelectorAll('.chooser').forEach(function(c){
  var b = c.querySelectorAll('[data-pick]'), p = c.querySelectorAll('[data-answer]');
  function show(i){
    b.forEach(function(x, k){ x.setAttribute('aria-pressed', k === i); });
    p.forEach(function(x, k){ x.hidden = k !== i; });
  }
  b.forEach(function(x, i){ x.addEventListener('click', function(){ show(i); }); });
  show(0);
});

/* Careers form: catch a resume that is the wrong kind or too big, and stop double sends */
(function(){
  var f = document.querySelector('.apply'); if (!f) return;
  var i = f.querySelector('[type=file]'), e = f.querySelector('.err'), b = f.querySelector('[type=submit]');
  function check(){
    var x = i.files[0], m = '';
    if (x && !/\.(pdf|docx?)$/i.test(x.name)) m = 'Please choose a PDF or Word file.';
    else if (x && x.size > 7e6) m = 'That file is over 7 MB. Please choose a smaller one.';
    e.textContent = m; i.setCustomValidity(m);
  }
  i.addEventListener('change', check);
  f.addEventListener('submit', function(){ b.disabled = true; b.textContent = 'Sending'; });
  addEventListener('pageshow', function(){ b.disabled = false; b.textContent = 'Send application'; });
})();

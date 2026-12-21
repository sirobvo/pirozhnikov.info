(function(){
  var q=new URLSearchParams(location.search).get('lang'), s=null;
  try{s=localStorage.getItem('lang')}catch(e){}
  function set(l){
    document.documentElement.lang=l;
    document.querySelectorAll('.lang button').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.l===l)});
    document.querySelectorAll('a[data-keep-lang]').forEach(function(a){var u=a.getAttribute('href').split('?')[0];a.setAttribute('href',u+'?lang='+l)});
    var t=document.querySelector('meta[name="title-'+l+'"]'); if(t)document.title=t.content;
    try{localStorage.setItem('lang',l)}catch(e){}
  }
  document.querySelectorAll('.lang button').forEach(function(b){b.onclick=function(){set(b.dataset.l)}});
  set(q==='ru'||q==='en'?q:(s||((navigator.language||'').indexOf('ru')===0?'ru':'en')));
  var y=document.getElementById('yr'); if(y)y.textContent=new Date().getFullYear();
})();

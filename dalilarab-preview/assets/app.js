// Dalil Arab — light interactions: nav, language suggestion (no forced redirect), share, site-wide search
(function(){
  var BASE=location.pathname.indexOf('/dalilarab-preview/')===0?'/dalilarab-preview':'';
  var b=document.querySelector('.burger'),n=document.querySelector('nav.main');
  if(b&&n){b.addEventListener('click',function(){n.classList.toggle('open');b.setAttribute('aria-expanded',n.classList.contains('open'));b.setAttribute('aria-label',n.classList.contains('open')?'إغلاق القائمة':'فتح القائمة');});}
  var ls=document.getElementById('lang-switch');
  if(ls){ls.addEventListener('change',function(){var v=ls.value;try{localStorage.setItem('dalil-lang',v);}catch(e){}location.href=BASE+(v==='ar'?'/':'/'+v+'/');});}
  // Share buttons
  var url=encodeURIComponent(location.href),title=encodeURIComponent(document.title);
  document.querySelectorAll('[data-share]').forEach(function(el){
    var k=el.getAttribute('data-share');
    if(k==='whatsapp')el.href='https://wa.me/?text='+title+'%20'+url;
    if(k==='facebook')el.href='https://www.facebook.com/sharer/sharer.php?u='+url;
    if(k==='telegram')el.href='https://t.me/share/url?url='+url+'&text='+title;
    if(k==='copy')el.addEventListener('click',function(){
      if(navigator.clipboard)navigator.clipboard.writeText(location.href);
      el.textContent='تم النسخ ✓';setTimeout(function(){el.textContent='نسخ الرابط';},2000);
    });
  });
  // Site-wide search over all pages (light JSON index) + card filter
  var input=document.getElementById('site-search');
  if(!input)return;
  var cards=[].slice.call(document.querySelectorAll('[data-search]'));
  var empty=document.getElementById('search-empty');
  var results=document.getElementById('search-results');
  var index=null;
  function norm(s){return (s||'').toLowerCase().replace(/[ً-ٰٟ]/g,'').replace(/[إأآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي');}
  var fetched=false;function loadIndex(){if(fetched)return;fetched=true;fetch(BASE+'/assets/search-index.json').then(function(r){return r.json();}).then(function(j){index=j;}).catch(function(){});}input.addEventListener('focus',loadIndex,{once:true});
  input.addEventListener('input',function(){
    var syn={'شغل':'وظيفه وظائف عمل','وظيفه':'وظائف عمل شغل','وظائف':'وظيفه عمل','ميلانو':'ايطاليا لومبارديا','سائق':'قياده رخصه نقل','مطعم':'ضيافه طباخ','مخزن':'لوجستيات مستودع','اقامه':'اوراق تصريح','رخصه':'قياده patente'};
    var toks=norm(input.value.trim()).split(/\s+/).filter(function(t){return t.length>1&&['في','من','الي','على','عن'].indexOf(t)<0;});
    var q=toks.join(' '),shown=0;
    function match(hay){hay=norm(hay);return toks.every(function(t){return hay.indexOf(t)>-1||(syn[t]||'').split(' ').some(function(s){return s&&hay.indexOf(norm(s))>-1;});});}
    cards.forEach(function(c){
      var hit=!q||match(c.getAttribute('data-search')+' '+c.textContent);
      c.style.display=hit?'':'none';if(hit)shown++;
    });
    var hits=[];
    if(q&&index){hits=index.filter(function(p){return match(p.t+' '+p.d+' '+p.k);}).slice(0,8);}
    if(results){results.innerHTML=hits.map(function(p){
      return '<li><a href="'+p.u+'"><b>'+p.t+'</b><span>'+p.d+'</span></a></li>';}).join('');}
    if(empty)empty.style.display=(shown||hits.length||!q)?'none':'block';
  });
  var form=document.getElementById('search-form');
  if(form)form.addEventListener('submit',function(e){e.preventDefault();var s=document.getElementById('explore');if(results&&results.children.length)results.scrollIntoView({behavior:'smooth',block:'start'});else if(s)s.scrollIntoView({behavior:'smooth'});});
})();

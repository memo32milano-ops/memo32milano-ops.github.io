// Dalil Arab — light interactions: nav, language suggestion (no forced redirect), share, site-wide search
(function(){
  var BASE=location.pathname.indexOf('/dalilarab-preview/')===0?'/dalilarab-preview':'';
  var b=document.querySelector('.burger'),n=document.querySelector('nav.main');
  if(b&&n){b.addEventListener('click',function(){n.classList.toggle('open');b.setAttribute('aria-expanded',n.classList.contains('open'));});}
  var ls=document.getElementById('lang-switch');
  if(ls){ls.addEventListener('change',function(){var v=ls.value;try{localStorage.setItem('dalil-lang',v);}catch(e){}location.href=BASE+(v==='ar'?'/':'/'+v+'/');});}
  // Language suggestion banner: visitor chooses, decision saved, never auto-redirect
  try{
    var saved=localStorage.getItem('dalil-lang');
    var dev=(navigator.language||'ar').slice(0,2).toLowerCase();
    var names={it:'Italiano',en:'English',fr:'Français',de:'Deutsch',es:'Español'};
    var here=document.documentElement.lang||'ar';
    if(!saved&&names[dev]&&dev!==here){
      var bar=document.createElement('div');bar.className='lang-banner';bar.setAttribute('role','region');
      bar.innerHTML='<p>🌐 '+names[dev]+'?</p>';
      var yes=document.createElement('button');yes.className='yes';yes.textContent=names[dev];
      var no=document.createElement('button');no.textContent='العربية';
      yes.onclick=function(){try{localStorage.setItem('dalil-lang',dev);}catch(e){}location.href=BASE+'/'+dev+'/';};
      no.onclick=function(){try{localStorage.setItem('dalil-lang','ar');}catch(e){}bar.remove();};
      bar.appendChild(yes);bar.appendChild(no);document.body.appendChild(bar);
    }
  }catch(e){}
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
  fetch(BASE+'/dalilarab-preview/assets/search-index.json').then(function(r){return r.json();}).then(function(j){index=j;}).catch(function(){});
  input.addEventListener('input',function(){
    var q=norm(input.value.trim()),shown=0;
    cards.forEach(function(c){
      var hit=!q||norm(c.getAttribute('data-search')+' '+c.textContent).indexOf(q)>-1;
      c.style.display=hit?'':'none';if(hit)shown++;
    });
    var hits=[];
    if(q&&index){hits=index.filter(function(p){return norm(p.t+' '+p.d+' '+p.k).indexOf(q)>-1;}).slice(0,8);}
    if(results){results.innerHTML=hits.map(function(p){
      return '<li><a href="'+p.u+'"><b>'+p.t+'</b><span>'+p.d+'</span></a></li>';}).join('');}
    if(empty)empty.style.display=(shown||hits.length||!q)?'none':'block';
  });
  var form=document.getElementById('search-form');
  if(form)form.addEventListener('submit',function(e){e.preventDefault();var s=document.getElementById('explore');if(s)s.scrollIntoView({behavior:'smooth'});});
})();

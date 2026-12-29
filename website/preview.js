(function(){
 var K=['utm_source','utm_medium','utm_campaign','utm_content'],q=new URLSearchParams(location.search),t={},hit=false;
 K.forEach(function(k){var v=q.get(k);if(v){t[k]=v.slice(0,200);hit=true;}});
 try{if(hit)sessionStorage.setItem('hypxUtm',JSON.stringify(t));else t=JSON.parse(sessionStorage.getItem('hypxUtm')||'{}')||{};}catch(e){}
 window.hypxUtm=t;var keep=location.search+location.hash;
 var p=location.pathname.split('/').pop()||'index.html', m=window.innerWidth<=760;
 if(p==='index.html'&&m){location.replace('home-mobile.html'+keep);return;}
 if(p==='home-mobile.html'&&!m){location.replace('index.html'+keep);return;}
 document.addEventListener('DOMContentLoaded',function(){
  var d=document.createElement('div');d.className='pv-menu';
  d.innerHTML='<div class="x">X</div><a href="services.html">Services</a><a href="ai-team-setup.html">AI marketing</a><a href="plans-builder.html">Plans</a><a href="about.html">About</a><a class="cta" href="contact.html">Book a call</a>';
  document.body.appendChild(d);
  d.querySelector('.x').onclick=function(){d.classList.remove('open')};
  document.querySelectorAll('.burger').forEach(function(b){b.onclick=function(){d.classList.add('open')}});
 });
})();

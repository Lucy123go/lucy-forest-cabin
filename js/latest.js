/* 首頁「最新文章」跑馬燈
   發表新文章後，在下面 POSTS 最上面加一行（最新的放最前面），首頁就會自動跑出來。 */
(function(){
  var POSTS=[
    {title:'認識嬰幼兒疫苗副作用與照護（含用藥安全）：林唐宇醫師研習筆記',url:'posts/vaccine-fever-medication-notes.html',date:'2026-12-12'}
  ];
  var box=document.getElementById('ticker');
  if(!box||!POSTS.length) return;
  var track=box.querySelector('.ticker-track');
  var list=POSTS.slice(0,5);
  function esc(t){return t.replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
  var one=list.map(function(p){
    return '<a href="'+p.url+'">'+esc(p.title)+'<time datetime="'+p.date+'">'+p.date+'</time></a>';
  }).join('<span class="sep" aria-hidden="true">✦</span>');
  var set=document.createElement('span');
  set.className='ticker-set';
  set.innerHTML=one+'<span class="sep" aria-hidden="true">✦</span>';
  track.appendChild(set);
  box.hidden=false;
  var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(reduce){box.classList.add('static');return;}
  var wrap=box.querySelector('.ticker-view');
  // 內容不夠長時重複，直到比可視寬度寬
  var guard=0;
  while(set.scrollWidth<wrap.clientWidth&&guard++<20){set.innerHTML+=one+'<span class="sep" aria-hidden="true">✦</span>';}
  var copy=set.cloneNode(true);
  copy.setAttribute('aria-hidden','true');
  copy.querySelectorAll('a').forEach(function(a){a.tabIndex=-1;});
  track.appendChild(copy);
  var secs=Math.max(15,Math.round(set.scrollWidth/55));
  track.style.animationDuration=secs+'s';
  track.classList.add('run');
})();

/* 首頁「最新文章」
   發表新文章後，在下面 POSTS 最上面加一行（最新的放最前面），首頁就會自動換成這篇。 */
(function(){
  var POSTS=[
    {title:'認識嬰幼兒疫苗副作用與照護（含用藥安全）：林唐宇醫師研習筆記',url:'posts/vaccine-fever-medication-notes.html',date:'2026-12-12'}
  ];
  var box=document.getElementById('ticker');
  if(!box||!POSTS.length) return;
  // 顯示最新的一篇
  var a=document.createElement('a');
  a.href=POSTS[0].url; a.textContent=POSTS[0].title;
  box.querySelector('.ticker-track').appendChild(a);
  box.hidden=false;
})();

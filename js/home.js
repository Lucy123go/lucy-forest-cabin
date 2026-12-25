// 首頁：寶寶的一天照片，以及費用試算
{
const $=i=>document.getElementById(i);
document.querySelector('.day').innerHTML=[['music-2','唱歌與暖身','到托後先唱歌、彈小鋼琴，慢慢進入一天。','寶寶坐在地墊上彈木質小鋼琴'],['reading-1','繪本時間','家裡有兩三百本繪本，翻翻書也很多。','寶寶坐在鋪滿繪本的地墊上看書'],['outdoor-1','出門走走','晴天推車去公園，聞草地和泥土的味道。','Lucy 推著雙人推車走在公園樹蔭下'],['finger-1','自己抓著吃','每一餐都是我親手煮，軟硬大小依寶寶調整。','寶寶用小手抓著盤子裡的食物'],['outdoor-3','踩踩水','玩水、撿樹葉、摸樹皮，都是感官練習。','Lucy 揹著寶寶在公園淺水池邊玩水'],['reading-2','安靜等爸媽','下午玩安靜的遊戲、一起看書，等家長來接。','兩位孩子並肩坐在沙發上看書']].map(([f,t,d,a])=>`<figure><img src="images/${f}.jpg" alt="${a}" loading="lazy"><figcaption><h3>${t}</h3><p>${d}</p></figcaption></figure>`).join('');
$('calc').innerHTML=[['plan','托育方式',[['19000','日托'],['27600','全日托']]],['kid','第幾胎',[['15000','第一胎'],['16000','第二胎'],['17000','第三胎以上']]]].map(([n,l,o])=>`<fieldset><legend>${l}</legend><div class="pick">${o.map(([v,t],i)=>`<label><input type="radio" id="${n}${i}" name="${n}" value="${v}"${i?'':' checked'}><span>${t}</span></label>`).join('')}</div></fieldset>`).join('')+'<p class="s">0 到 3 歲的補助合計相同，2 歲後會分成不同單位發放。</p>';
const f=n=>n.toLocaleString('en-US')+' 元',go=()=>{const d=new FormData($('calc')),p=+d.get('plan'),s=+d.get('kid');$('pay').textContent=f(p-s);$('bi').style.width=(p-s)/p*100+'%';$('l1').textContent='定價 '+f(p);$('l2').textContent='政府補助 '+f(s)};
$('calc').onchange=go;go();
}

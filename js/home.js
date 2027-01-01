// 首頁：寶寶的一天照片，以及費用試算
{
const $=i=>document.getElementById(i);
// 點房間或按鈕，換照片、天色和亮燈的房間
const sc=$('scene'),day=document.querySelector('.day'),fig=[...day.children],bar=document.querySelector('.steps'),bt=[...bar.children];let cur=0;
const show=n=>{cur=n;sc.dataset.i=n;sc.dataset.on=fig[n].dataset.room;fig.forEach((e,k)=>{e.classList.toggle('sel',k===n);bt[k].setAttribute('aria-pressed',k===n)})};
bar.hidden=false;day.classList.add('on');day.removeAttribute('tabindex');day.setAttribute('aria-live','polite');day.removeAttribute('aria-label');
bt.forEach((b,n)=>b.onclick=()=>show(n));
sc.onclick=e=>{const g=e.target.closest('[data-r]');if(!g)return;const l=fig.map((x,k)=>k).filter(k=>fig[k].dataset.room===g.dataset.r);show(l.find(k=>k>cur)??l[0])};
show(0);
$('calc').innerHTML=[['kid','第幾胎',[['15000','第一胎'],['16000','第二胎'],['17000','第三胎以上']]]].map(([n,l,o])=>`<fieldset><legend>${l}</legend><div class="pick">${o.map(([v,t],i)=>`<label><input type="radio" id="${n}${i}" name="${n}" value="${v}"${i?'':' checked'}><span>${t}</span></label>`).join('')}</div></fieldset>`).join('')+'<p class="s">0 到 3 歲的補助合計相同，2 歲後會分成不同單位發放。</p>';
const f=n=>n.toLocaleString('en-US')+' 元',go=()=>{const d=new FormData($('calc')),p=27600,s=+d.get('kid');$('pay').textContent=f(p-s);$('bi').style.width=(p-s)/p*100+'%';$('l1').textContent='定價 '+f(p);$('l2').textContent='政府補助 '+f(s)};
$('calc').onchange=go;go();
}

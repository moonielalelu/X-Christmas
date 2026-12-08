var sp=document.getElementById('sp');
for(var i=0;i<46;i++){var e=document.createElement('div');e.className='s';var z=1+Math.random()*3;
e.style.cssText='left:'+Math.random()*100+'%;top:'+Math.random()*100+'%;width:'+z+'px;height:'+z+'px;--d:'+(4+Math.random()*6)+'s;--l:'+(-Math.random()*8)+'s';sp.appendChild(e)}
var T=new Date(2026,11,11,0,0,0).getTime();
function p(n){return String(n).padStart(2,'0')}
function tick(){var t=T-Date.now();
if(t<=0){document.getElementById('cd').style.display='none';document.getElementById('rel').textContent='Out now · 11 December 2026';document.getElementById('cta').textContent='Listen now';return}
document.getElementById('d').textContent=p(Math.floor(t/864e5));
document.getElementById('h').textContent=p(Math.floor(t/36e5)%24);
document.getElementById('m').textContent=p(Math.floor(t/6e4)%60);
document.getElementById('s').textContent=p(Math.floor(t/1e3)%60)}
tick();setInterval(tick,1000);

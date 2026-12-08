var sp=document.getElementById('sp');
for(var i=0;i<46;i++){var e=document.createElement('div');e.className='s';var z=1+Math.random()*3;
e.style.cssText='left:'+Math.random()*100+'%;top:'+Math.random()*100+'%;width:'+z+'px;height:'+z+'px;--d:'+(4+Math.random()*6)+'s;--l:'+(-Math.random()*8)+'s';sp.appendChild(e)}
var T=new Date(2026,11,11,0,0,0).getTime();
function p(n){return String(n).padStart(2,'0')}
function tick(){var t=T-Date.now();
if(t<=0){document.getElementById('cd').style.display='none';document.getElementById('rel').textContent='Out now · 11 December 2026';return}
document.getElementById('d').textContent=p(Math.floor(t/864e5));
document.getElementById('h').textContent=p(Math.floor(t/36e5)%24);
document.getElementById('m').textContent=p(Math.floor(t/6e4)%60);
document.getElementById('s').textContent=p(Math.floor(t/1e3)%60)}
tick();setInterval(tick,1000);
(function(){var b=document.getElementById('snd'),ac,mg,on=false,st=0,nx=0,tm;
var mel=[72,0,76,0,79,0,84,0,81,0,79,0,76,0,0,0,77,0,81,0,77,0,72,0,74,0,79,0,83,0,0,0],bs=[48,45,41,43],nb,sp={7:91,15:88,23:93,31:91};
function hz(m){return 440*Math.pow(2,(m-69)/12)}
function nt(m,t,v,d){[[1,1,1],[2.76,.32,.45],[5.4,.1,.2]].forEach(function(p){var o=ac.createOscillator(),g=ac.createGain();o.type='sine';o.frequency.value=hz(m)*p[0];g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v*p[1],t+.004);g.gain.exponentialRampToValueAtTime(.0001,t+d*p[2]);o.connect(g);g.connect(mg);o.start(t);o.stop(t+d+.05)})}
function jg(t,v){if(!nb){nb=ac.createBuffer(1,ac.sampleRate*.3,ac.sampleRate);var a=nb.getChannelData(0);for(var i=0;i<a.length;i++)a[i]=Math.random()*2-1}var s=ac.createBufferSource(),h=ac.createBiquadFilter(),g=ac.createGain();s.buffer=nb;h.type='highpass';h.frequency.value=6500;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.004);g.gain.exponentialRampToValueAtTime(.0001,t+.12);s.connect(h);h.connect(g);g.connect(mg);s.start(t)}
function sch(){while(nx<ac.currentTime+.3){if(mel[st])nt(mel[st],nx,.17,2.2);if(sp[st])nt(sp[st],nx,.05,1.6);if(st%8===0)nt(bs[st>>3],nx,.14,2.6);if(st%2===0)jg(nx,st%4===0?.05:.028);nx+=60/72/2;st=(st+1)%32}}
b.addEventListener('click',function(){try{if(!ac){ac=new(window.AudioContext||window.webkitAudioContext)();var m=ac.createGain();m.gain.value=.45;m.connect(ac.destination);mg=ac.createGain();mg.connect(m);var d=ac.createDelay(),f=ac.createGain(),l=ac.createBiquadFilter();d.delayTime.value=.3;f.gain.value=.38;l.type='lowpass';l.frequency.value=2400;mg.connect(d);d.connect(l);l.connect(f);f.connect(d);l.connect(m)}
on=!on;b.setAttribute('aria-pressed',on);b.textContent=on?'♪ Pause':'♪ Play';
if(on){ac.resume();nx=ac.currentTime+.1;tm=setInterval(sch,100)}else{clearInterval(tm);ac.suspend()}}catch(e){}})})();

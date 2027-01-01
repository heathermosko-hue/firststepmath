(function(){
var C=window.SLIDECFG,N=C.n,i=1,INDEX=null,DATA={},stage=document.getElementById('stage'),im=document.getElementById('im');
function pad(k){return (k<10?'0':'')+k}
function ldJSON(u){return fetch(u).then(function(r){if(!r.ok)throw 0;return r.json()})}
function clear(){var o=stage.querySelectorAll('.ob,.nb,.ans,.rs,.hint');for(var k=0;k<o.length;k++)o[k].remove()}
function hx(c){return c?(c[0]==='#'?c:'#'+c):''}
function pct(v,t){return (v/t*100)+'%'}
function build(d){
 clear();var W=1280,H=720,taps=0,tot=d.objects.length,obs=[],nbs=[];
 im.src='interactive/slide-'+pad(i)+'-clean.jpg?v='+C.v;
 d.objects.forEach(function(o,k){
  var nb=d.numbers&&d.numbers[k],n;
  if(nb){n=document.createElement('div');n.className='nb';n.setAttribute('aria-hidden','true');
   n.style.cssText='left:'+pct(nb.x,W)+';top:'+pct(nb.y,H)+';width:'+pct(nb.w,W)+';height:'+pct(nb.h,H)+';font-size:calc('+(nb.size||Math.round(nb.h*0.72))+'/1280*100cqw);'+(nb.fill?'background:'+hx(nb.fill)+';':'')+((nb.border||nb.line)?'border-color:'+hx(nb.border||nb.line)+';':'')+((nb.color||nb.text_color)?'color:'+hx(nb.color||nb.text_color)+';':'');
   if(nb.text)n.setAttribute('data-t',nb.text);
   stage.appendChild(n);}
  nbs.push(n);
  var b=document.createElement('button');b.type='button';b.className='ob';b.setAttribute('aria-label','Count object '+(k+1));
  b.style.cssText='left:'+pct(o.x,W)+';top:'+pct(o.y,H)+';width:'+pct(o.w,W)+';height:'+pct(o.h,H);
  b.addEventListener('click',function(e){e.stopPropagation();if(b.classList.contains('lit'))return;taps++;b.classList.add('lit');b.setAttribute('aria-label','Counted '+taps);
   if(nbs[k]){nbs[k].textContent=taps;nbs[k].classList.add('on');}
   if(taps===tot)finish();});
  stage.appendChild(b);obs.push(b);});
 var a=null,cov=null;if(d.answer){a=document.createElement('div');a.className='ans';a.setAttribute('aria-live','polite');
  a.style.cssText='left:'+pct(d.answer.x,W)+';top:'+pct(d.answer.y,H)+';width:'+pct(d.answer.w,W)+';height:'+pct(d.answer.h,H)+';font-size:calc('+(d.answer.size||Math.round(d.answer.h*0.6))+'/1280*100cqw);'+(d.answer.fill?'background:'+hx(d.answer.fill)+';':'')+((d.answer.border||d.answer.line)?'border-color:'+hx(d.answer.border||d.answer.line)+';':'')+((d.answer.color||d.answer.text_color)?'color:'+hx(d.answer.color||d.answer.text_color)+';':'');
  a.textContent=(d.answer.prefix||'')+d.answer.text;
  cov=document.createElement('div');cov.className='ans cov';var cx=Math.min(174,d.answer.x-6),cr=Math.max(1105,d.answer.x+d.answer.w+6);cov.style.cssText='left:'+pct(cx,W)+';top:'+pct(d.answer.y-4,H)+';width:'+pct(cr-cx,W)+';height:'+pct(d.answer.h+8,H)+';background:#FEFDF8;border:0;border-radius:0';stage.appendChild(cov);stage.appendChild(a);}
 var ex=[];(d.also_reveal_with_answer||[]).forEach(function(e){if(!e.text)return;var x=document.createElement('div');x.className='ans';x.style.cssText='left:'+pct(e.x,W)+';top:'+pct(e.y,H)+';width:'+pct(e.w,W)+';height:'+pct(e.h,H)+';font-size:calc('+(e.size||Math.round(e.h*0.7))+'/1280*100cqw);background:transparent;border:0;line-height:1;color:'+(e.color||'#16365D');x.textContent=e.text;stage.appendChild(x);ex.push(x)});
 function finish(){obs.forEach(function(o){o.classList.remove('lit');void o.offsetWidth;o.classList.add('lit','blink')});
  setTimeout(function(){if(a){a.classList.add('on');if(cov)cov.classList.add('on');ex.forEach(function(x){x.classList.add('on')})}},900);}
 var r=document.createElement('button');r.type='button';r.className='rs';r.textContent='Reset';r.addEventListener('click',function(e){e.stopPropagation();build(d)});stage.appendChild(r);
 var h=document.createElement('div');h.className='hint';h.innerHTML='<span>Tap each one to count</span>';stage.appendChild(h);
 obs.forEach(function(o){o.addEventListener('click',function(){h.style.display='none'},{once:true})});
}
function show(){
 document.getElementById('n').textContent=i+' of '+N;document.getElementById('pv').disabled=i<=1;document.getElementById('nx').disabled=i>=N;
 clear();im.src=pad(i)+'.jpg?v='+C.v;
 if(INDEX&&INDEX.indexOf(i)>-1){var k=i;(DATA[k]?Promise.resolve(DATA[k]):ldJSON('interactive/slide-'+pad(k)+'.json').then(function(d){DATA[k]=d;return d})).then(function(d){if(i===k&&d&&d.objects&&d.objects.length)build(d)}).catch(function(){})}
}
function go(d){var j=i+d;if(j>=1&&j<=N){i=j;show()}}
document.getElementById('pv').onclick=function(){go(-1)};document.getElementById('nx').onclick=function(){go(1)};
document.addEventListener('keydown',function(e){var t=e.target&&e.target.tagName;if(t==='BUTTON'||t==='A')return;if(e.key==='ArrowRight'||e.key===' '){go(1);e.preventDefault()}else if(e.key==='ArrowLeft')go(-1)});
document.addEventListener('keydown',function(e){if(e.key==='ArrowRight'&&e.target.tagName==='BUTTON'&&!e.target.classList.contains('ob'))return});
var x0=null,y0=null,st=document.getElementById('st');
st.addEventListener('touchstart',function(e){x0=e.touches[0].clientX;y0=e.touches[0].clientY},{passive:true});
st.addEventListener('touchend',function(e){if(x0===null)return;var dx=e.changedTouches[0].clientX-x0,dy=e.changedTouches[0].clientY-y0;x0=null;if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)*1.5)go(dx<0?1:-1)},{passive:true});
im.addEventListener('click',function(){if(!stage.querySelector('.ob'))go(1)});
ldJSON('interactive/INDEX.json').then(function(d){INDEX=d.slides||[]}).catch(function(){INDEX=null}).then(show);
})();
/* Fullscreen button for smart boards and iPads (1 Jan 2027). Fullscreens the page body (header, tip and downloads are hidden while fullscreen).
   Hidden where the browser cannot fullscreen an element (iPhone). Undo: git revert the commit. */
(function(){
var b=document.body,ct=document.querySelector('.ct'),nx=document.getElementById('nx');
var rq=b.requestFullscreen||b.webkitRequestFullscreen,ex=document.exitFullscreen||document.webkitExitFullscreen;
if(!ct||!nx||!rq||!ex||(document.fullscreenEnabled===false&&!document.webkitFullscreenEnabled))return;
var st=document.createElement('style');
st.textContent='.ct{flex-wrap:wrap}'+
'body:fullscreen{display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:100vh;height:100vh;overflow:hidden}'+
'body:fullscreen .vh,body:fullscreen .tip,body:fullscreen .dl{display:none!important}'+
'body:fullscreen #st{padding:0;width:100%}body:fullscreen #stage{max-width:none;border-radius:0;width:min(100vw,calc((100vh - 84px)*1.7778));margin:0 auto}'+
'body:-webkit-full-screen{display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:100vh;height:100vh;overflow:hidden}'+
'body:-webkit-full-screen .vh,body:-webkit-full-screen .tip,body:-webkit-full-screen .dl{display:none!important}'+
'body:-webkit-full-screen #st{padding:0;width:100%}body:-webkit-full-screen #stage{max-width:none;border-radius:0;width:min(100vw,calc((100vh - 84px)*1.7778));margin:0 auto}';
document.head.appendChild(st);
var f=document.createElement('button');f.type='button';f.id='fsb';f.textContent='Fullscreen';f.setAttribute('aria-label','Show the slides full screen');
nx.parentNode.insertBefore(f,nx.nextSibling);
function on(){return document.fullscreenElement||document.webkitFullscreenElement}
function sync(){var o=!!on();f.textContent=o?'Exit fullscreen':'Fullscreen';f.setAttribute('aria-label',o?'Leave full screen':'Show the slides full screen')}
f.addEventListener('click',function(){try{if(on()){ex.call(document)}else{var p=rq.call(b);if(p&&p.catch)p.catch(function(){})}}catch(e){}});
document.addEventListener('fullscreenchange',sync);document.addEventListener('webkitfullscreenchange',sync);
})();

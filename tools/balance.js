/* Balance scale for FirstStepMath. Used by balance.html and the Math Workspace.
   FSMBalance.make(root, d, hooks) -> {up, fit}
   d = {l:[keys], r:[keys]}  hooks = {snap(), commit()} (optional)
   Pictures: tries item-<key>.png in this folder, falls back to the drawn pictures below. */
(function(){
var NS='http://www.w3.org/2000/svg',MAXP=5;
/* hidden weights, in tenths of a gram (true relative weights) */
/* ONE DATA TABLE: n = name, p = plural, w = whole-number weight units. Change weights here only.
   Real order is kept (elephant heaviest ... feather lightest). Equalities (up to 5 of each):
   5 apples = 1 rock, 2 books = 1 cat, 3 cats = 1 dog, 2 horses = 1 elephant, 2 dogs = 1 horse,
   3 pencils = 2 leaves... see the "How many?" helper for every pair that balances. */
var ITEMS=[
 {k:'elephant',n:'Elephant',p:'elephants',w:480},
 {k:'horse',n:'Horse',p:'horses',w:240},
 {k:'dog',n:'Dog',p:'dogs',w:120},
 {k:'cat',n:'Cat',p:'cats',w:40},
 {k:'rock',n:'Rock',p:'rocks',w:30},
 {k:'book',n:'Book',p:'books',w:20},
 {k:'apple',n:'Apple',p:'apples',w:6},
 {k:'pencil',n:'Pencil',p:'pencils',w:4},
 {k:'leaf',n:'Leaf',p:'leaves',w:3},
 {k:'feather',n:'Feather',p:'feathers',w:2}];
var BY={};ITEMS.forEach(function(i){BY[i.k]=i});
var ART={
elephant:'<ellipse cx="55" cy="58" rx="30" ry="22" fill="#9aa5b8" stroke="#33405e" stroke-width="3"/><rect x="34" y="68" width="10" height="22" rx="4" fill="#8a96ac" stroke="#33405e" stroke-width="3"/><rect x="62" y="68" width="10" height="22" rx="4" fill="#8a96ac" stroke="#33405e" stroke-width="3"/><circle cx="26" cy="46" r="17" fill="#9aa5b8" stroke="#33405e" stroke-width="3"/><ellipse cx="38" cy="50" rx="9" ry="13" fill="#b9c2d3" stroke="#33405e" stroke-width="3"/><path d="M15 54 Q6 66 12 84 Q15 88 19 84 Q16 70 24 58" fill="#9aa5b8" stroke="#33405e" stroke-width="3" stroke-linejoin="round"/><path d="M20 58 Q26 64 32 60" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/><circle cx="22" cy="42" r="2.6" fill="#1b2250"/>',
horse:'<ellipse cx="50" cy="56" rx="28" ry="16" fill="#b8733a" stroke="#4a2a10" stroke-width="3"/><path d="M68 48 L78 20 L96 24 L96 36 L84 40 L80 56 Z" fill="#b8733a" stroke="#4a2a10" stroke-width="3" stroke-linejoin="round"/><path d="M76 22 L70 40 M72 20 L66 34" stroke="#4a2a10" stroke-width="5" stroke-linecap="round"/><path d="M80 18 l-3 -9 l8 6z" fill="#b8733a" stroke="#4a2a10" stroke-width="2.5"/><g stroke="#4a2a10" stroke-width="6" stroke-linecap="round"><line x1="32" y1="68" x2="30" y2="92"/><line x1="42" y1="70" x2="42" y2="92"/><line x1="58" y1="70" x2="58" y2="92"/><line x1="68" y1="68" x2="70" y2="92"/></g><path d="M23 50 Q8 56 12 76" fill="none" stroke="#4a2a10" stroke-width="5" stroke-linecap="round"/><circle cx="88" cy="28" r="2.4" fill="#1b2250"/>',
dog:'<ellipse cx="46" cy="62" rx="26" ry="14" fill="#d9a35c" stroke="#5a3a14" stroke-width="3"/><g stroke="#5a3a14" stroke-width="6" stroke-linecap="round"><line x1="30" y1="72" x2="30" y2="90"/><line x1="40" y1="74" x2="40" y2="90"/><line x1="56" y1="74" x2="56" y2="90"/><line x1="64" y1="70" x2="66" y2="90"/></g><path d="M22 54 Q10 44 12 34" fill="none" stroke="#5a3a14" stroke-width="6" stroke-linecap="round"/><circle cx="72" cy="46" r="15" fill="#d9a35c" stroke="#5a3a14" stroke-width="3"/><ellipse cx="62" cy="40" rx="6" ry="12" fill="#8a5a22" stroke="#5a3a14" stroke-width="3" transform="rotate(20 62 40)"/><ellipse cx="84" cy="52" rx="8" ry="6" fill="#f3d9a8" stroke="#5a3a14" stroke-width="2.5"/><circle cx="90" cy="50" r="3" fill="#1b2250"/><circle cx="74" cy="42" r="2.6" fill="#1b2250"/>',
cat:'<ellipse cx="46" cy="68" rx="24" ry="17" fill="#f29a3c" stroke="#6a3b0c" stroke-width="3"/><path d="M68 76 Q92 78 90 54" fill="none" stroke="#6a3b0c" stroke-width="7" stroke-linecap="round"/><path d="M68 76 Q92 78 90 54" fill="none" stroke="#f29a3c" stroke-width="3.5" stroke-linecap="round"/><circle cx="52" cy="42" r="17" fill="#f29a3c" stroke="#6a3b0c" stroke-width="3"/><path d="M38 32 L40 14 L50 26 Z M66 32 L64 14 L54 26 Z" fill="#f29a3c" stroke="#6a3b0c" stroke-width="3" stroke-linejoin="round"/><circle cx="45" cy="41" r="2.8" fill="#1b2250"/><circle cx="59" cy="41" r="2.8" fill="#1b2250"/><path d="M52 47 l-3 3 h6z" fill="#e0457b"/><path d="M32 46 l-12 -2 M32 50 l-12 3 M72 46 l12 -2 M72 50 l12 3" stroke="#6a3b0c" stroke-width="1.8"/>',
rock:'<path d="M12 80 Q8 58 26 44 Q40 28 62 36 Q86 40 90 66 Q92 82 80 84 L22 86 Q12 86 12 80Z" fill="#9b9ba5" stroke="#3b3b48" stroke-width="3.5" stroke-linejoin="round"/><path d="M30 52 Q40 44 52 46 M60 62 Q70 58 78 64" fill="none" stroke="#6c6c78" stroke-width="3" stroke-linecap="round"/>',
book:'<rect x="14" y="20" width="70" height="66" rx="5" fill="#e12323" stroke="#6b0f0f" stroke-width="3.5"/><rect x="24" y="26" width="58" height="54" rx="3" fill="#fffdf0" stroke="#6b0f0f" stroke-width="2.5"/><rect x="14" y="20" width="12" height="66" rx="4" fill="#b81717" stroke="#6b0f0f" stroke-width="3"/><g stroke="#9db0d8" stroke-width="3" stroke-linecap="round"><line x1="34" y1="40" x2="72" y2="40"/><line x1="34" y1="52" x2="72" y2="52"/><line x1="34" y1="64" x2="60" y2="64"/></g>',
apple:'<path d="M50 30 Q22 22 16 52 Q12 84 38 88 Q46 90 50 86 Q54 90 62 88 Q88 84 84 52 Q78 22 50 30Z" fill="#e12323" stroke="#6b0f0f" stroke-width="3.5" stroke-linejoin="round"/><path d="M50 30 Q50 18 56 10" fill="none" stroke="#5a3a14" stroke-width="5" stroke-linecap="round"/><path d="M56 22 Q72 8 82 20 Q68 30 56 22Z" fill="#35b25c" stroke="#14602a" stroke-width="3"/><path d="M26 48 Q28 40 34 38" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".7"/>',
pencil:'<g transform="rotate(-38 50 50)"><rect x="8" y="40" width="64" height="20" fill="#ffd21f" stroke="#6b5200" stroke-width="3"/><path d="M72 40 L96 50 L72 60Z" fill="#f3d4a4" stroke="#6b5200" stroke-width="3" stroke-linejoin="round"/><path d="M88 46.5 L96 50 L88 53.5Z" fill="#1b2250"/><rect x="2" y="40" width="12" height="20" rx="3" fill="#ff8fb0" stroke="#6b5200" stroke-width="3"/><rect x="14" y="40" width="6" height="20" fill="#c9ced8" stroke="#6b5200" stroke-width="2"/><line x1="24" y1="50" x2="68" y2="50" stroke="#e0a800" stroke-width="3"/></g>',
leaf:'<path d="M14 84 Q10 30 52 16 Q90 8 90 20 Q92 66 40 82 Q24 86 14 84Z" fill="#3fb85f" stroke="#14602a" stroke-width="3.5" stroke-linejoin="round"/><path d="M14 84 Q40 56 78 26 M42 56 L38 38 M56 44 L58 28 M30 70 L18 62" fill="none" stroke="#14602a" stroke-width="3" stroke-linecap="round"/>',
feather:'<path d="M18 88 Q4 40 56 12 Q92 2 92 12 Q94 56 40 78 Q28 82 18 88Z" fill="#cfe6ff" stroke="#3b6ba8" stroke-width="3.5" stroke-linejoin="round"/><path d="M18 88 Q44 54 84 18" fill="none" stroke="#3b6ba8" stroke-width="3.5" stroke-linecap="round"/><path d="M40 62 L26 58 M52 48 L36 42 M64 36 L50 28 M44 66 L50 80 M58 52 L68 64" fill="none" stroke="#3b6ba8" stroke-width="2.2" stroke-linecap="round"/>'};
function artSvg(k,size){return '<svg xmlns="'+NS+'" viewBox="0 0 100 100" width="'+size+'" height="'+size+'" aria-hidden="true">'+ART[k]+'</svg>'}
/* real pictures, if present */
var ok={},subs=[];
ITEMS.forEach(function(i){var im=new Image();im.onload=function(){ok[i.k]=true;subs.forEach(function(f){f()})};im.src='item-'+i.k+'.png?v=2'});
function picHtml(k,size){return ok[k]?'<img src="item-'+k+'.png?v=2" width="'+size+'" height="'+size+'" alt="" draggable="false" style="object-fit:contain;display:block;pointer-events:none">':artSvg(k,size)}
function picSvg(k,x,y,size){return ok[k]?'<image href="item-'+k+'.png?v=2" x="'+x+'" y="'+y+'" width="'+size+'" height="'+size+'" preserveAspectRatio="xMidYMid meet"/>':'<g transform="translate('+x+','+y+') scale('+(size/100)+')">'+ART[k]+'</g>'}

function gcd(a,b){return b?gcd(b,a%b):a}
function ratio(x,y){var l=BY[x].w*BY[y].w/gcd(BY[x].w,BY[y].w);return [l/BY[x].w,l/BY[y].w]}
function sum(a){return a.reduce(function(s,k){return s+BY[k].w},0)}
function nm(a){return a.length==1?BY[a[0]].n:null}
function desc(a){var c={},o=[];a.forEach(function(k){if(!c[k]){c[k]=0;o.push(k)}c[k]++});return o.map(function(k){return c[k]+' '+(c[k]==1?BY[k].n.toLowerCase():BY[k].p)}).join(' + ')}
var PX=95,PXR=365,PY=80,HALF=135;

function make(root,d,hooks){hooks=hooks||{};d.l=(d.l||[]).slice(0,MAXP);d.r=(d.r||[]).slice(0,MAXP);
 root.classList.add('bal');root.innerHTML='';
 var stage=document.createElement('div');stage.className='bal-stage';
 stage.innerHTML='<svg class="bal-svg" viewBox="0 0 460 290" role="img" aria-label="Balance scale" preserveAspectRatio="xMidYMid meet">'+
  '<path d="M170 282 L290 282 L270 262 L190 262Z" fill="#8a5a22" stroke="#4a2a10" stroke-width="3" stroke-linejoin="round"/>'+
  '<rect x="222" y="80" width="16" height="184" rx="6" fill="#b47a35" stroke="#4a2a10" stroke-width="3"/>'+
  '<g class="bal-beam" style="transform-origin:230px 80px"><rect x="95" y="73" width="270" height="14" rx="7" fill="#d9a35c" stroke="#4a2a10" stroke-width="3"/></g>'+
  '<g class="bal-pan bal-L"></g><g class="bal-pan bal-R"></g>'+
  '<g class="bal-stars" aria-hidden="true">'+[[150,44],[200,28],[230,42],[262,26],[312,46]].map(function(p,i){return '<g transform="translate('+p[0]+' '+p[1]+') scale(1.3)"><polygon style="--d:'+(i*.12)+'s" points="0,-13 4,-4 13,-4 6,2 8,11 0,6 -8,11 -6,2 -13,-4 -4,-4" fill="#ffd21f" stroke="#c98a00" stroke-width="2"/></g>'}).join('')+'</g>'+
  '<circle cx="230" cy="80" r="11" fill="#ffd21f" stroke="#4a2a10" stroke-width="3.5"/></svg>';
 var svg=stage.firstChild,beam=svg.querySelector('.bal-beam'),pl=svg.querySelector('.bal-L'),pr=svg.querySelector('.bal-R');
 var badges=document.createElement('div');badges.className='bal-badges';badges.innerHTML='<span class="bal-b bal-bl"></span><span class="bal-b bal-br"></span>';
 var bl=badges.firstChild,br=badges.lastChild;
 var msg=document.createElement('div');msg.className='bal-msg';msg.setAttribute('aria-live','polite');
 var eq=document.createElement('div');eq.className='bal-eq';eq.setAttribute('aria-hidden','true');
 var pal=document.createElement('div');pal.className='bal-pal';
 var row=document.createElement('div');row.className='bal-row';
 var undo=document.createElement('button');undo.type='button';undo.className='bal-btn soft';undo.textContent='↩ Take off last';
 var clr=document.createElement('button');clr.type='button';clr.className='bal-btn red';clr.textContent='Clear';
 var key=document.createElement('button');key.type='button';key.className='bal-btn soft';key.setAttribute('aria-pressed','false');key.textContent='How heavy? 🔢';key.onclick=function(){var o=!root.classList.contains('showw');root.classList.toggle('showw',o);key.setAttribute('aria-pressed',o);key.classList.toggle('on',o);up()};
 var hb=document.createElement('button');hb.type='button';hb.className='bal-btn soft';hb.setAttribute('aria-pressed','false');hb.textContent='How many? 💡';hb.onclick=function(){hint=!hint;hb.classList.toggle('on',hint);hb.setAttribute('aria-pressed',hint);if(hint){msg.textContent='Tap a picture on the scale to see how many of another picture balance it.';eq.innerHTML=''}else up()};
 row.append(undo,clr,hb,key);
 root.append(stage,badges,msg,eq,pal,row);

 function panHtml(arr,side){var h='<line x1="0" y1="8" x2="-74" y2="76" stroke="#4a2a10" stroke-width="3"/><line x1="0" y1="8" x2="74" y2="76" stroke="#4a2a10" stroke-width="3"/><circle cx="0" cy="4" r="6" fill="#ffd21f" stroke="#4a2a10" stroke-width="3"/>';
  arr.forEach(function(k,i){var c=i%3,r=Math.floor(i/3),x=-81+c*54,y=74-54*(r+1);h+='<g class="bal-it" data-s="'+side+'" data-i="'+i+'" style="cursor:pointer">'+picSvg(k,x,y,54)+'<rect x="'+x+'" y="'+y+'" width="54" height="54" fill="transparent"/></g>'});
  h+='<path d="M-84 76 L84 76 Q80 98 0 100 Q-80 98 -84 76Z" fill="#d9a35c" stroke="#4a2a10" stroke-width="3.5" stroke-linejoin="round"/>';
  return h}
 var wasBal=false,hint=false;
 function eqRow(xs,ys){function side(a){return a.map(function(k){return '<span class="bal-q">'+picHtml(k,32)+'</span>'}).join('')}eq.innerHTML=side(xs)+'<b class="bal-eqs">=</b>'+side(ys)}
 function groupKeys(a){return a.slice()}
 function up(){var L=sum(d.l),R=sum(d.r),ang=0;
  if(L!=R){var ratio=Math.max(L,R)/Math.max(1,Math.min(L,R));ang=Math.min(16,10+6*Math.min(1,Math.log(ratio)/Math.log(100)));if(L>R)ang=-ang}
  if(!d.l.length&&!d.r.length)ang=0;
  var a=ang*Math.PI/180;
  beam.style.transform='rotate('+ang+'deg)';
  pl.style.transform='translate('+(230-HALF*Math.cos(a))+'px,'+(PY-HALF*Math.sin(a))+'px)';
  pr.style.transform='translate('+(230+HALF*Math.cos(a))+'px,'+(PY+HALF*Math.sin(a))+'px)';
  pl.innerHTML=panHtml(d.l,'l');pr.innerHTML=panHtml(d.r,'r');
  var has=d.l.length&&d.r.length,t='',bL='',bR='',cL='',cR='';
  if(!d.l.length&&!d.r.length)t='Put something on each side.';
  else if(!has)t='Now put something on the other side.';
  else if(L==R){var dl=desc(d.l),dr=desc(d.r);t=dl==dr?'Same!':'Balanced! '+dl+' = '+dr;bL=bR='same';cL=cR='eq'}
  else{var hv=L>R?'Left':'Right',n1=nm(d.l),n2=nm(d.r);
   if(n1&&n2){var H=L>R?n1:n2,Lg=L>R?n2:n1;t=H+' is heavier. '+Lg+' is lighter.'}else t=hv+' side is heavier.';
   bL=L>R?'heavier':'lighter';bR=L>R?'lighter':'heavier';cL=L>R?'hv':'lt';cR=L>R?'lt':'hv'}
  if(has&&L==R)eqRow(groupKeys(d.l),groupKeys(d.r));else eq.innerHTML='';
  var bal=!!(has&&L==R);if(bal&&!wasBal){stage.classList.remove('party');void stage.offsetWidth;stage.classList.add('party');setTimeout(function(){stage.classList.remove('party')},2600)}wasBal=bal;
  if(root.classList.contains('showw')&&has)t+='  (left '+L+', right '+R+')';
  msg.textContent=t;bl.textContent=bL;br.textContent=bR;bl.className='bal-b bal-bl '+cL;br.className='bal-b bal-br '+cR;
  undo.disabled=!(d.l.length||d.r.length);clr.disabled=undo.disabled}
 function nudge(t){msg.textContent=t;msg.classList.remove('nudge');void msg.offsetWidth;msg.classList.add('nudge')}
 function add(k,side){var auto=!side;if(auto)side=d.l.length<=d.r.length?'l':'r';var arr=side=='l'?d.l:d.r;if(arr.length>=MAXP){var o=side=='l'?d.r:d.l;if(auto&&o.length<MAXP){arr=o;side=side=='l'?'r':'l'}else{nudge(auto?'Both sides are full! Tap a picture on the scale to take it off.':(side=='l'?'Left':'Right')+' side is full (5). Tap one to take it off.');return}}
  if(hooks.snap)hooks.snap();arr.push(k);up();if(hooks.commit)hooks.commit()}
 undo.onclick=function(){var side=null;if(d.l.length>d.r.length)side='l';else if(d.r.length>d.l.length)side='r';else side=d.r.length?'r':'l';if(!d[side].length)return;if(hooks.snap)hooks.snap();d[side].pop();up();if(hooks.commit)hooks.commit()};
 clr.onclick=function(){if(hooks.snap)hooks.snap();d.l=[];d.r=[];up();if(hooks.commit)hooks.commit()};
 function explain(s,i){var k=d[s][i],o=d[s=='l'?'r':'l'],kinds=[];o.forEach(function(x){if(kinds.indexOf(x)<0)kinds.push(x)});if(!kinds.length)kinds=ITEMS.map(function(x){return x.k}).filter(function(x){return x!=k});
  var out=[],first=null;kinds.forEach(function(y){if(y==k)return;var r=ratio(k,y);if(r[0]<=5&&r[1]<=5){out.push(r[0]+' '+(r[0]==1?BY[k].n.toLowerCase():BY[k].p)+' = '+r[1]+' '+(r[1]==1?BY[y].n.toLowerCase():BY[y].p));if(!first)first=[r,y]}});
  if(!out.length){eq.innerHTML='';msg.textContent='No exact match for '+BY[k].p+(o.length?' with that picture':'')+'. Try another picture!';return}
  var r=first[0],ks=[],ys=[],n;for(n=0;n<r[0];n++)ks.push(k);for(n=0;n<r[1];n++)ys.push(first[1]);eqRow(ks,ys);msg.textContent=out.slice(0,3).join('  ·  ')}
 svg.addEventListener('click',function(e){var g=e.target.closest&&e.target.closest('.bal-it');if(!g)return;var s=g.dataset.s,i=+g.dataset.i;if(hint){explain(s,i);return}if(hooks.snap)hooks.snap();d[s].splice(i,1);up();if(hooks.commit)hooks.commit()});

 function buildPal(){pal.innerHTML='';ITEMS.forEach(function(it){var b=document.createElement('button');b.type='button';b.className='bal-i';b.setAttribute('aria-label',it.n+': tap to add, or drag onto the scale');b.innerHTML='<span class="bal-p">'+picHtml(it.k,46)+'</span><small>'+it.n+'</small><em class="bal-w">'+it.w+'</em>';
  b.addEventListener('pointerdown',function(e){if(e.button>0)return;e.preventDefault();var sx=e.clientX,sy=e.clientY,moved=false,g=null;
   function mv(m){if(!moved&&Math.abs(m.clientX-sx)+Math.abs(m.clientY-sy)<6)return;if(!moved){moved=true;g=document.createElement('div');g.className='bal-ghost';g.innerHTML=picHtml(it.k,64);document.body.appendChild(g)}g.style.left=m.clientX+'px';g.style.top=m.clientY+'px'}
   function en(m){document.removeEventListener('pointermove',mv);document.removeEventListener('pointerup',en);document.removeEventListener('pointercancel',en);if(g)g.remove();
    if(!moved){if(m.type=='pointerup')add(it.k);return}
    if(m.type!='pointerup')return;var r=svg.getBoundingClientRect();if(m.clientX<r.left||m.clientX>r.right||m.clientY<r.top||m.clientY>r.bottom)return;add(it.k,(m.clientX-r.left)<r.width/2?'l':'r')}
   document.addEventListener('pointermove',mv);document.addEventListener('pointerup',en);document.addEventListener('pointercancel',en)});
  b.onkeydown=function(e){if(e.key=='Enter'||e.key==' '){e.preventDefault();add(it.k)}};
  pal.appendChild(b)})}
 buildPal();up();
 var sub=function(){buildPal();up()};subs.push(sub);
 return {up:up,fit:function(){},destroy:function(){var i=subs.indexOf(sub);if(i>=0)subs.splice(i,1)}}}

window.FSMBalance={make:make,items:ITEMS,art:artSvg,pic:picHtml,css:
'.bal{display:flex;flex-direction:column;gap:6px;min-height:0;flex:1;font-family:Andika,"Comic Sans MS","Comic Sans",Chalkboard SE,sans-serif;color:#0f1e64}'+
'.bal-stage{flex:1;min-height:90px;display:flex}.bal-svg{width:100%;height:100%;display:block}'+
'.bal-beam,.bal-pan{transition:transform 1.1s cubic-bezier(.34,1.45,.55,1)}'+
'.bal-badges{display:flex;justify-content:space-between;gap:8px;flex:none;min-height:2.2em}'+
'.bal-b{flex:1;text-align:center;font-weight:700;font-size:clamp(1.3rem,5vw,2.1rem);border-radius:16px;padding:2px 4px;min-height:1.3em}'+
'.bal-b.hv{background:#ffd9d9;color:#a30000}.bal-b.lt{background:#dbe9ff;color:#164f95}.bal-b.eq{background:#d6f5df;color:#116b36}'+
'.bal-msg{flex:none;text-align:center;font-weight:700;font-size:clamp(1.1rem,3.6vw,1.5rem);min-height:1.4em}'+
'.bal-pal{flex:none;display:flex;flex-wrap:wrap;gap:6px;justify-content:center}'+
'.bal-i{display:flex;flex-direction:column;align-items:center;gap:0;background:#fff;border:3px solid #cfd8f0;border-radius:14px;padding:3px 4px 1px;min-width:58px;cursor:grab;touch-action:none;font-family:inherit;color:#0f1e64;user-select:none;-webkit-user-select:none}'+
'.bal-i:active,.bal-i:focus-visible{border-color:#1e6edc;outline:none}.bal-i small{font-weight:700;font-size:.78rem;line-height:1.1}.bal-p{display:block;width:46px;height:46px}'+
'.bal-row{flex:none;display:flex;gap:8px;justify-content:center;flex-wrap:wrap}.bal-btn{white-space:nowrap}@media(max-width:520px){.bal-row .bal-btn{flex:1 1 42%;padding:6px 8px}}'+
'.bal-btn{min-height:48px;min-width:48px;padding:6px 16px;border-radius:14px;border:3px solid #0f1e64;background:#ffe228;color:#0f1e64;font-size:1.05rem;font-weight:700;cursor:pointer;touch-action:manipulation;font-family:inherit}'+
'.bal-btn.red{background:#e12323;color:#fff}.bal-btn.soft{background:#eaf2ff}.bal-btn[disabled]{opacity:.45;cursor:default}'+
'.bal-stars polygon{opacity:0;transform-box:fill-box;transform-origin:center}.bal-stage.party .bal-stars polygon{animation:balstar 2.4s ease-out var(--d) both}'+
'@keyframes balstar{0%{opacity:0;transform:translateY(14px) scale(.3)}25%{opacity:1;transform:translateY(0) scale(1.15)}70%{opacity:1;transform:translateY(-6px) scale(1)}100%{opacity:0;transform:translateY(-16px) scale(.9)}}'+
'.bal-msg.nudge{animation:balnudge .5s}@keyframes balnudge{25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}'+
'.bal-w{display:none;font-style:normal;font-weight:700;font-size:.75rem;color:#164f95;background:#dbe9ff;border-radius:8px;padding:0 6px;margin-top:1px}.bal.showw .bal-w{display:block}.bal-btn.on{background:#1e6edc;color:#fff}'+
'.bal-eq{flex:none;display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:2px;min-height:36px}.bal-q{display:block;width:32px;height:32px}.bal-eqs{font-size:1.6rem;margin:0 8px}'+
'.bal-ghost{position:fixed;pointer-events:none;z-index:100000;transform:translate(-50%,-50%);opacity:.92;filter:drop-shadow(0 6px 6px rgba(0,0,0,.3))}'
};
var st=document.createElement('style');st.textContent=window.FSMBalance.css;document.head.appendChild(st);
})();

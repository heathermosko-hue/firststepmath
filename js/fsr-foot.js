/* Shared FirstStepReading footer (13 Dec 2026). Replaces any old footer on the page. Same text as the main-site footer. */
(function(){
var W='https://www.firststepreading.com';
var cols=[
['Learn',[['Reading','/curriculum/language-arts/'],['Math','https://firststepmath.com/'],['Science','/curriculum/science/'],['Feelings','/curriculum/sel/']]],
['Free Resources',[['Videos','/curriculum/video-lessons/'],['Games','/curriculum/games/'],['Worksheets','/curriculum/printables/'],['Printable Flashcards','/curriculum/pdf/alphabet/']]],
['Teachers',[['Teacher Toolkit','/curriculum/teacher-toolkit/'],['Teaching Slides','/curriculum/slides/'],['Anchor Charts','/curriculum/anchor-charts/'],['Standards','/curriculum/standards/']]],
['Membership',[['Compare Plans','/curriculum/members/'],['Log In','/my-account/'],['Shop','/shop/']]]];
var bot=[['About','/about-us/'],['Contact','/contact-us/'],['FAQ','/why-it-works/frequently-asked-questions/'],['Terms','/terms-and-conditions/']];
var FSM=/(^|\.)firststepmath\.com$/i.test(location.hostname);
if(FSM){
cols=[
['Resources',[['Math Lessons','/topics.html'],['Worksheets','/worksheets.html'],['Math Centers','/centers.html'],['Math Tools','/math-tools.html'],['Quiz','/quiz.html']]],
['Teachers',[['Teacher Kit','/teacher-kit.html'],['Teacher Resources','/teachers.html'],['Common Core Standards','/common-core.html']]],
['Contact',[['Contact Us','https://www.firststepreading.com/contact-us/'],['About FirstStepMath','/about.html'],['Learning Hub','https://firststeplearninghub.com/'],['FirstStepReading.com','https://www.firststepreading.com/']]]];
bot=[['About','/about.html'],['Contact us','https://www.firststepreading.com/contact-us/'],['Privacy','https://www.firststepreading.com/privacy/'],['30-day guarantee','https://www.firststepreading.com/our-guarantee/'],['Learning Hub','https://firststeplearninghub.com/'],['FirstStepReading.com','https://www.firststepreading.com/']];
}
function u(h){return h.charAt(0)==='/'?(FSM?location.origin:W)+h:h}
var css='.fsrf,.fsrf *{box-sizing:border-box;font-family:"Comic Sans MS","Comic Sans","Comic Neue","Trebuchet MS",Verdana,sans-serif!important;letter-spacing:0}'
+'.fsrf{background:#17365D;color:#fff;margin:40px 0 0;padding:38px 0 22px;clear:both;display:block;width:100%;max-width:none;border:0;border-radius:0;box-shadow:none;position:static;align-self:stretch;flex:0 0 auto;line-height:1.3;text-align:left}'
+'.fsrf-w{max-width:1240px;margin:0 auto;padding:0 18px}'
+'.fsrf a{color:#DCE9FA;text-decoration:none}.fsrf a:hover{color:#fff;text-decoration:underline}'
+'.fsrf-top{display:grid;grid-template-columns:minmax(260px,1.4fr) repeat(var(--fn,4),minmax(0,1fr));gap:26px 24px}'
+'.fsrf-brand p{margin:12px 0 14px;font-size:16px;line-height:1.45;color:#DCE9FA}'
+'.fsrf .fsrf-logo{display:inline-flex;align-items:center;gap:8px;background:#fff;border-radius:999px;padding:6px 16px 6px 10px;color:#143A7A;font-weight:700;font-size:23px;line-height:1;white-space:nowrap;min-height:48px}'
+'.fsrf .fsrf-logo i{font-style:normal;color:#EA580C}.fsrf .fsrf-logo:hover{color:#143A7A;text-decoration:none}.fsrf-logo img{width:40px;height:40px;display:block}'
+'.fsrf-soc{display:flex;gap:12px}.fsrf .fsrf-soc a{width:46px;height:46px;border-radius:50%;background:#fff;display:inline-flex;align-items:center;justify-content:center}.fsrf-soc svg{width:26px;height:26px;display:block}'
+'.fsrf h4{margin:0 0 8px;font-size:19px;color:#fff;font-weight:700}'
+'.fsrf-col a{display:block;padding:9px 0;min-height:44px;font-size:17px}'
+'.fsrf-btn{display:none}'
+'.fsrf-bot{margin-top:26px;padding-top:12px;border-top:1px solid rgba(255,255,255,.28);text-align:center}'
+'.fsrf-links{display:flex;flex-wrap:wrap;justify-content:center;gap:0 6px}.fsrf-links a{display:inline-flex;align-items:center;justify-content:center;min-height:44px;min-width:44px;padding:0 14px;font-size:17px;font-weight:700;color:#fff}'
+'.fsrf-cp{margin:6px 0 0;font-size:16px;color:#DCE9FA}'
+'@media(max-width:1000px) and (min-width:600px){.fsrf-top{grid-template-columns:1fr 1fr}.fsrf-brand{grid-column:1/-1;text-align:center}.fsrf-soc{justify-content:center}}'
+'@media(max-width:599px){.fsrf{padding:28px 0 18px;border-radius:0}.fsrf-w{padding:0 14px}.fsrf-top{grid-template-columns:1fr;gap:0}.fsrf-brand{text-align:center;margin-bottom:14px}.fsrf-soc{justify-content:center}'
+'.fsrf-col{border-top:1px solid rgba(255,255,255,.28)}.fsrf-col h4{margin:0}'
+'.fsrf-btn{display:flex;align-items:center;justify-content:space-between;width:100%;min-height:52px;background:none;border:0;color:#fff;font-size:19px;font-weight:700;text-align:left;padding:0 4px;cursor:pointer}'
+'.fsrf-btn:after{content:"+";font-size:28px;line-height:1}.fsrf-col.open .fsrf-btn:after{content:"\\2212"}'
+'.fsrf-col h4{display:block}.fsrf-col>.fsrf-h{display:none}.fsrf-list{display:none;padding:0 4px 8px}.fsrf-col.open .fsrf-list{display:block}}'
+'@media print{.fsrf{display:none}}';
function esc(s){return s}
var brand=FSM?'<a class="fsrf-logo fsrf-fsm" href="/" aria-label="FirstStepMath home"><img src="/img/fsm-logo.png?v=4" alt="FirstStepMath" width="180" height="51" style="width:auto;height:44px"></a><p>Teacher made learning, helping little minds grow around the world.</p>':'<a class="fsrf-logo" href="'+W+'/" aria-label="First Step Reading home"><img src="'+W+'/art/home/logo-mark-512.webp" alt="" width="40" height="40"><span>First<i>Step</i>Reading</span></a><p>Free, step-by-step early learning.</p>';
var h='<div class="fsrf-w"><div class="fsrf-top" style="--fn:'+cols.length+'"><div class="fsrf-brand">'+brand
+'<div class="fsrf-soc"><a href="https://www.youtube.com/firststepreading" rel="noopener" aria-label="YouTube"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="1.5" y="5" width="21" height="14" rx="4" fill="#E02424"/><path d="M10 9l5.5 3L10 15z" fill="#fff"/></svg></a>'
+'<a href="https://www.facebook.com/firststepreading" rel="noopener" aria-label="Facebook"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#1877F2"/><path d="M13.2 20v-7h2.4l.4-2.8h-2.8V8.5c0-.8.3-1.4 1.4-1.4H16V4.6c-.3 0-1.1-.1-2.1-.1-2.1 0-3.5 1.3-3.5 3.600v2.100H8V13h2.400v7z" fill="#fff"/></svg></a>'
+'<a href="https://www.pinterest.com/firststepreading" rel="noopener" aria-label="Pinterest"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#E60023"/><path d="M12.300 5.500c-3.300 0-5 2.200-5 4.300 0 1.300.7 2.300 1.700 2.700.2.100.3 0 .4-.2l.2-.6c0-.2 0-.3-.1-.4-.3-.4-.5-.8-.5-1.500 0-1.900 1.400-3.200 3.300-3.200 1.800 0 2.800 1.100 2.800 2.600 0 2-.9 3.600-2.200 3.600-.7 0-1.300-.6-1.100-1.300.2-.9.600-1.800.6-2.400 0-.6-.3-1-.9-1-.8 0-1.400.8-1.400 1.900 0 .7.2 1.100.2 1.100l-1 4c-.1.600-.1 1.300 0 1.800l.1.100c.3-.4.800-1.200 1-1.800l.4-1.600c.2.400.9.800 1.600.8 2.100 0 3.600-1.900 3.600-4.500 0-2-1.700-3.800-4.200-3.800z" fill="#fff"/></svg></a></div></div>';
cols.forEach(function(c){h+='<div class="fsrf-col"><h4 class="fsrf-h">'+c[0]+'</h4><button type="button" class="fsrf-btn" aria-expanded="false">'+c[0]+'</button><div class="fsrf-list">'+c[1].map(function(l){return '<a href="'+u(l[1])+'">'+l[0]+'</a>'}).join('')+'</div></div>'});
h+='</div><div class="fsrf-bot"><nav class="fsrf-links" aria-label="About the site">'+bot.map(function(l){return '<a href="'+u(l[1])+'">'+l[0]+'</a>'}).join('')+'</nav><p class="fsrf-cp">Copyright by '+(FSM?'FirstStepMath.com':'FirstStepReading.com')+'</p></div></div>';
function go(){
if(document.getElementById('fsrf'))return;
document.querySelectorAll('footer,.kv-foot').forEach(function(e){e.parentNode&&e.parentNode.removeChild(e)});
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
var f=document.createElement('footer');f.id='fsrf';f.className='fsrf';f.innerHTML=h;var d=getComputedStyle(document.body).display;(d==='flex'||d==='grid'||d==='inline-flex')?document.documentElement.appendChild(f):document.body.appendChild(f);
var cols=f.querySelectorAll('.fsrf-col');
function mobile(){return window.matchMedia('(max-width:599px)').matches}
function init(){cols.forEach(function(c,i){var o=mobile()&&i===0;c.classList.toggle('open',o);c.querySelector('.fsrf-btn').setAttribute('aria-expanded',o)})}
cols.forEach(function(c){c.querySelector('.fsrf-btn').addEventListener('click',function(){var was=c.classList.contains('open');cols.forEach(function(x){x.classList.remove('open');x.querySelector('.fsrf-btn').setAttribute('aria-expanded','false')});if(!was){c.classList.add('open');this.setAttribute('aria-expanded','true')}})});
init();
}
if(document.body)go();else document.addEventListener('DOMContentLoaded',go);
})();

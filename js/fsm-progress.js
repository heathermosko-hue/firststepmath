/* "Where am I" on the All lessons page (2 Jan 2027). Reads only the tick boxes a child or teacher already saved on THIS device (localStorage fsm-c-Mxxx-post). Nothing is sent anywhere. */
(function(){
var rows=[].slice.call(document.querySelectorAll('.li-list .lr'));if(!rows.length)return;
function get(k){try{return localStorage.getItem(k)}catch(e){return null}}
var list=[],done=0;
rows.forEach(function(r){var a=r.querySelector('.lr-t');if(!a)return;var m=a.getAttribute('href').match(/(m\d+)\.html/i);if(!m)return;var code=m[1].toUpperCase();
var d=get('fsm-c-'+code+'-post')==='1';list.push({code:code,a:a,d:d,row:r});
if(d){done++;var s=document.createElement('span');s.className='lr-dn';s.textContent='Done';s.style.cssText='display:inline-block;margin-left:8px;padding:1px 10px;border-radius:12px;background:#e3f4e3;color:#1f7a36;font-size:.85rem;font-weight:700;vertical-align:middle';a.appendChild(s)}});
var host=document.querySelector('.li-sec');if(!host)return;
var next=null;for(var i=0;i<list.length;i++){if(!list[i].d){next=list[i];break}}
var p=document.createElement('p');p.className='hl-stat li-prog';p.setAttribute('role','status');
var t=done===0?'Not started yet. Your progress is saved on this device only. ':'You have finished '+done+' of '+list.length+' lessons. Your progress is saved on this device only. ';
p.appendChild(document.createTextNode(t));
if(next){var c=document.createElement('a');c.href=next.a.getAttribute('href');c.textContent=(done===0?'Start with ':'Continue with ')+next.a.textContent.replace(/\s*Done$/,'');c.style.cssText='display:inline-flex;align-items:center;min-height:44px;color:#1f5fbf;font-weight:700';p.appendChild(c)}
host.parentNode.insertBefore(p,host);
})();

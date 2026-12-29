// Clickable mockup only. Nothing is connected.
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const L={start:'Start',event:'New event','event-filled':'Event filled','event-review':'Event review',flyer:'From flyer',pres:"President's message",'pres-review':'Message review',live:'Live',sem:'Seminar','sem-test':'Seminar test','sem-sent':'Seminar sent'};
const Q={title:'Sample Seminar (2027)',desc:'A short description of what members will learn and who is presenting.',vimeo:'vimeo.com/sample',ceu:'0.10',price:'$30',price2:'$45'};
$$('[data-q]').forEach(i=>{i.value=Q[i.dataset.q];i.oninput=qs});function qs(){$$('[data-q]').forEach(i=>$$(`[data-r="${i.dataset.q}"]`).forEach(o=>o.textContent=i.value))}
let lst=false;function sv(l){lst=l;$('#semp').hidden=l;$('#pgname').textContent=l?'CEU Webinars':'Seminar page';$('#seml').hidden=!l;$$('#sv button').forEach((b,n)=>b.setAttribute('aria-pressed',n===+l))}
const S={title:'Spring Member Mixer',date:'Sat, Mar 13, 2027',time:'6:00 PM',place:'Sample Hall, Nashville',link:'example.com/register'};
const OLD="Happy Fall! This is such a great time of year. The weather is finally changing, leaves are turning, and it\u2019s time for warm drinks and blankets!\n\nYour TCRA Board has been busy. Emily Wyer (TCRA President-Elect) and I traveled to Kansas City, Missouri for a leadership summit with NCRA. In the day and a half of seminars, we learned a lot that will help us work harder and more efficiently for this association. There was a lot of information in the sessions, but the big takeaway is we need our members involved. We need your opinions and input on what you\u2019d like to see your association accomplish. If you have questions, please ask. If you have suggestions, please share them. We would love to hear from you!";
const NEW="[Sample] Paste the new message here.\n\nIt keeps the same layout on the homepage.";
let keep=false,s='start',flow='event',before=false,img=false;
const v=k=>$(`[data-k=${k}]`).value.trim();
function sync(){
 $$('[data-k]').forEach(i=>$$(`[data-o="${i.dataset.k}"]`).forEach(o=>o.textContent=i.value));
 if(!v('title'))$('[data-o=title]').textContent='Event name';
 if(!v('date'))$('[data-o=date]').textContent='Date';if(!v('time'))$('[data-o=time]').textContent='time';
 const m=v('date').match(/([A-Za-z]{3})[a-z]* (\d+)/);$('#mon').textContent=m?m[1].toUpperCase():'';$('#day').textContent=m?m[2]:'--';
 $('#reg').hidden=!v('link');$('#fl').hidden=!img;$('#dt').hidden=img;$('#upl').hidden=img;$('#hasimg').hidden=!img;
 const ready=!!(v('title')&&v('date')&&v('time'));
 $('[data-p=event] .pub').disabled=!ready;
 const e=$('#newev');e.classList.toggle('blank',!ready);e.classList.toggle('new',ready&&s!=='live');e.hidden=before;
 $$('[data-m]').forEach(i=>$(`[data-n=${i.dataset.m}]`).textContent=i.value);
 if(before||s==='start')$('[data-n=msg]').textContent=OLD;
}
function fill(on){$$('[data-k]').forEach(i=>i.value=on?S[i.dataset.k]:'')}
function seg(id,fn){$$(id+' button').forEach((b,n)=>b.onclick=()=>{$$(id+' button').forEach(x=>x.setAttribute('aria-pressed',x===b));fn(n,b)})}
function show(k){s=L[k]?k:'start';document.body.dataset.s=s;
 if(s.startsWith('event')||s==='flyer')flow='event';if(s.startsWith('pres'))flow='pres';
 const isS=s.startsWith('sem');const p=isS||s==='start'||s==='live'?s:flow;$$('.pane').forEach(e=>e.hidden=e.dataset.p!==p);
 if(s==='event'&&!keep){fill(false);img=false}keep=false;if(s==='event-filled'||s==='flyer'){fill(true);img=s==='flyer'}if(s==='event-review'&&!v('title'))fill(true);
 const mob=innerWidth<=1000&&!s.endsWith('review');$$('.pub').forEach(b=>{b.textContent=mob?'Preview':'Publish';b.dataset.go=mob?flow+'-review':'live'});
 if(s==='live'&&flow==='event'&&!v('title'))fill(true);
 if(s.startsWith('pres')&&!$('[data-m=msg]').value)$('[data-m=msg]').value=NEW;
 const home=s==='start'||flow==='pres';$('#home').hidden=!home;$('#events').hidden=home;
 $('#pgname').textContent=home?'Homepage':'Events page';
 $('#st').textContent={start:'Current site',live:'Live'}[s]||'Preview';
 $('.tools').hidden=s==='start'||s==='live';$('#pm').classList.toggle('mark',p==='pres');
 $('#livetxt').textContent=flow==='pres'?"The new President's Message is on your homepage.":`${v('title')} is on your Events page.`;
 before=false;$$('#ba button').forEach((b,n)=>b.setAttribute('aria-pressed',n===1));
 $('#site').classList.remove('ph');$$('#dev button').forEach((b,n)=>b.setAttribute('aria-pressed',n===0));
 $('#semv').hidden=!isS;$('#sv').hidden=!isS;$('#ba').hidden=isS;if(isS){$('#events').hidden=true;$('#pgname').textContent='Seminar page';if(s==='sem-sent')$('#st').textContent='In review';sv(s==='sem-sent');qs()}
 sync();$$('.switcher a').forEach(a=>a.hash==='#'+s?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'))}
const go=k=>location.hash=k;
for(const k in L){const a=document.createElement('a');a.href='#'+k;a.textContent=L[k];$('.switcher').append(a)}
$('.switcher').hidden=true;
$$('[data-go]').forEach(b=>b.onclick=()=>go(b.dataset.go));
let prev='event-filled';
$('#undo').onclick=()=>go(flow==='pres'?'pres':'event-filled');
$('#upl').onclick=()=>{img=true;sync()};
$('#req').oninput=e=>$('#go').disabled=!e.target.value.trim();$('#go').onclick=()=>go('event-filled');
$$('[data-k],[data-m]').forEach(i=>i.oninput=sync);
seg('#tz',(n,b)=>$('#tzo').textContent=b.textContent);seg('#ba',n=>{before=n===0;$('#pm').classList.toggle('mark',!before);sync()});seg('#dev',n=>$('#site').classList.toggle('ph',n===1));
onhashchange=()=>show(location.hash.slice(1));show(location.hash.slice(1));

$$('.edit').forEach(b=>b.onclick=()=>{keep=true;go(flow)});
seg('#sv',n=>sv(n===1));

$$('[data-soon]').forEach(b=>b.onclick=()=>{let t=$('#soon');if(!t){t=document.createElement('div');t.id='soon';t.setAttribute('role','status');document.body.append(t)}t.textContent='This part isn\'t in the preview yet.';t.classList.add('on');clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove('on'),2200)});

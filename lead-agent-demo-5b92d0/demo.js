// Click-through demo. Scripted sample results only: no live agent, no email, no network calls.
const D=window.DEMO,$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],f=k=>$(`[data-f="${k}"]`);
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;return e};
const steps=[
 ['Receive requests','Receiving requests','Requests received','Two new quote requests came in.'],
 ['Check for spam','Checking for spam','Sales pitch set aside','Reading each request.'],
 ['Research the lead','Researching the lead','Lead researched','Reading callowmere.example.'],
 ['Draft a reply','Drafting a reply','Reply drafted','Writing in Rosa\'s voice.']];
const marks=[0,4,22,78,96], pace=[1200,1800,2600,1800];
let n=-1,sent=false,blocked=false,timers=[];
const clear=()=>{timers.forEach(clearTimeout);timers=[]};
const fmt=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
['business','area','headline','summary','finding','source','draft','spamReason'].forEach(k=>f(k).textContent=D[k]);
D.more.forEach(m=>f('more').append(el('li','',m)));
f('spamco').textContent=D.leads.spam.company;
function pick(k){for(const [a,v] of Object.entries(D.leads[k]))$(`[name=${a}]`).value=v;$$('.pick').forEach(b=>b.setAttribute('aria-pressed',b.dataset.pick===k))}
function cue(){const d=f('draft');$('.cue').hidden=d.scrollHeight-d.clientHeight-d.scrollTop<8}
function render(){
 const res=n===4,run=n>=0&&n<4;
 const st=n<0?'ready':n<2?'incoming':run?'working':blocked?'blocked':sent?'sent':'approval';
 document.body.dataset.state=st;
 f('status').textContent=n<0?'Ready':run?'Working':sent?'Sent':'Draft ready';
 if(!run)f('clock').textContent=fmt(res?marks[4]:0);
 f('steps').replaceChildren(...steps.map((x,i)=>{
  const c=i<n?'done':i===n?'now':'';const li=el('li','step '+c);
  li.append(el('b','',i===3&&sent?'Reply approved':x[c==='done'?2:c==='now'?1:0]));
  const p=c==='now'?x[3]:c==='done'&&i===1?D.spamReason:'';if(p)li.append(el('p','',p));return li}));
 f('notice').hidden=!blocked;
 if(blocked){f('notice').children[0].textContent='Delete refused';f('notice').children[1].textContent='The app blocked the request. The lead is still here.'}
 const vis={more:res&&!blocked,result:res,approve:res&&!sent,sent,aside:n>=2,error:false};
 $$('[data-show]').forEach(e=>e.hidden=!vis[e.dataset.show]);
 $('[data-action=try-delete]').hidden=!res||blocked;
 $('.top [data-action=reset]').hidden=n<0;
 f('empty').hidden=res;
 if(!res){const e=n<0?['No new leads','Send the sample requests to begin.']:n<2?['Checking new requests','You will see them here when they need you.']:['Looking into a lead','Your summary and draft are on the way.'];
  f('empty').querySelector('b').textContent=e[0];f('empty').querySelector('p').textContent=e[1]}
 f('draftlabel').textContent=sent?'Sent reply':'Draft reply';
 const sub=$('.submit');sub.disabled=n>=0;sub.textContent=n<0?'Send both sample requests':'Both requests sent';
 cue();
}
function focusCol(c){if(innerWidth<=1180){const t=innerWidth<=760?$('.stage'):$(c);scrollTo({top:t.getBoundingClientRect().top+scrollY-8,behavior:'smooth'})}}
function step(i){
 n=i;render();
 if(i===2){pick('good');$('.aside').open=true}
 if(i===4){$('.aside').open=false;f('draft').scrollTop=0;focusCol('.owner');return}
 const t0=performance.now(),tick=()=>{const r=Math.min(1,(performance.now()-t0)/pace[i]);f('clock').textContent=fmt(marks[i]+(marks[i+1]-marks[i])*r);if(r<1)timers.push(setTimeout(tick,60))};
 tick();timers.push(setTimeout(()=>step(i+1),pace[i]));
}
function reset(){clear();n=-1;sent=blocked=false;$('.aside').open=false;pick('spam');render();scrollTo({top:0})}
const dlg=$('#site'),S=D.site,sb=$('.sbody');
const ul=el('ul');S.communities.forEach(c=>{const li=el('li','',c.name);li.append(el('span','',c.homes+' homes'));ul.append(li)});
sb.append(el('h3','',S.headline),el('p','',S.about),el('h4','','Our communities'),ul,el('h4','',S.news.title),el('p','',S.news.body),el('h4','',S.team[0].name+', '+S.team[0].role),el('p','',S.team[0].bio));
sb.firstChild.id='siteh';
dlg.onclick=e=>{if(e.target===dlg)dlg.close()};
const act={submit:()=>{if(n<0){step(0);focusCol('.mid')}},approve:()=>{sent=true;render()},'try-delete':()=>{blocked=true;render();focusCol('.mid')},reset,site:()=>dlg.showModal(),close:()=>dlg.close()};
$$('[data-action]').forEach(b=>b.onclick=act[b.dataset.action]);
$$('.pick').forEach(b=>b.onclick=()=>pick(b.dataset.pick));
f('draft').onscroll=cue;onresize=cue;
reset();

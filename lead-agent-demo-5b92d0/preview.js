// Layout preview only. The real app should drive these same elements from server events.
const D=window.DEMO,$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],f=k=>$(`[data-f="${k}"]`);
const S={
 ready:{t:'0:00',st:'Ready',pick:'spam',n:0,e:['No new leads','Send the sample requests to begin.']},
 incoming:{t:'0:04',st:'Working',pick:'good',n:1,e:['Checking a new request','You will see it here when it needs you.']},
 working:{t:'0:48',st:'Working',pick:'good',n:2,e:['Looking into a lead','Your summary and draft are on the way.']},
 approval:{t:'1:36',st:'Draft ready',pick:'good',n:4},
 sent:{t:'1:36',st:'Sent',pick:'good',n:4},
 blocked:{t:'1:36',st:'Sent',pick:'good',n:4,note:['Delete refused','The app blocks the request. The lead is still here.']},
 drafting:{t:'1:20',st:'Working',pick:'good',n:3,e:['Drafting a reply','Almost ready for you.']},
 error:{t:'3:00',st:'Stopped',pick:'good',n:2,fail:1,note:['This run took too long','Nothing was sent. Start over to try again.'],e:['Nothing to approve','No reply went out.']}
};
const steps=[['Requests received','Two new quote requests came in.'],['Sales pitch set aside',D.spamReason],['Researching the lead','Reading the sample company website.'],['Drafting a reply','Writing in Rosa\'s voice.']];
const doneT=['Requests received','Sales pitch set aside','Lead researched','Reply drafted'];
['business','area','headline','summary','finding','source','draft','spamReason'].forEach(k=>f(k).textContent=D[k]);
f('more').innerHTML=D.more.map(m=>`<li>${m}</li>`).join('');
f('spamco').textContent=D.leads.spam.company;
function pick(k){for(const [n,v] of Object.entries(D.leads[k]))$(`[name=${n}]`).value=v;$$('.pick').forEach(b=>b.setAttribute('aria-pressed',b.dataset.pick===k))}
function show(k){const s=S[k]||S.ready;document.body.dataset.state=S[k]?k:'ready';pick(s.pick);
 f('clock').textContent=s.t;f('status').textContent=s.st;
 f('steps').innerHTML=steps.map((x,i)=>{const c=i<s.n?'done':i===s.n&&s.n>0?(s.fail?'fail':'now'):'';
  let title=c==='done'?doneT[i]:(i===1?'Checking for spam':x[0]);if(i===2&&!c)title='Research the lead';if(i===3&&!c)title='Draft a reply';if(i===0&&!c)title='Receive requests';
  let p=c?x[1]:'';if(c==='fail')p='Stopped before finishing.';if(c==='done'&&i!==1)p='';if(i===3&&(k==='sent'||k==='blocked'))title='Reply approved';
  return `<li class="step ${c}"><b>${title}</b>${p?`<p>${p}</p>`:''}</li>`}).join('');
 f('notice').hidden=!s.note;if(s.note){f('notice').children[0].textContent=s.note[0];f('notice').children[1].textContent=s.note[1]}
 const res=s.n===4,sent=k==='sent'||k==='blocked';
 const vis={more:res&&k!=='blocked',result:res,approve:res&&!sent,sent,aside:s.n>=2,error:k==='error'};
 $$('[data-show]').forEach(e=>e.hidden=!vis[e.dataset.show]);
 $('[data-action=try-delete]').hidden=!res||k==='blocked';
 f('empty').hidden=res;if(s.e){f('empty').querySelector('b').textContent=s.e[0];f('empty').querySelector('p').textContent=s.e[1]}
 f('draftlabel').textContent=sent?'Sent reply':'Draft reply';
 $('.aside').open=k==='working';
 const sub=$('.submit');sub.disabled=k!=='ready';sub.textContent=k==='ready'?'Send both sample requests':'Both requests sent';
}

let timers=[],tick,cur='ready',sent=false;
const fmt=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
function cue(){const d=f('draft');$('.draft').classList.toggle('fits',d.scrollHeight-d.scrollTop-d.clientHeight<6)}
function go(k){const prev=cur;cur=k;const keep=k==='blocked'?document.body.dataset.state:null;
 const tab=$('.pick[aria-pressed=true]')?.dataset.pick;
 show(k);
 if(k==='blocked'&&!sent){ // keep the draft approvable
  f('status').textContent='Draft ready';f('draftlabel').textContent='Draft reply';
  $('[data-show=approve]').hidden=false;$('[data-show=sent]').hidden=true;
  f('steps').lastElementChild.querySelector('b').textContent='Reply drafted';}
 if(k==='drafting')document.body.dataset.state='working';
 if(['working','drafting','blocked'].includes(k)||(k==='sent'))pick(tab||'good');
 if(k==='incoming')pick('good');
 if(k!=='ready'&&k!=='approval'&&k!=='incoming')f('clock').textContent=clockNow;
 if(innerWidth<=760&&['incoming','approval','blocked','ready'].includes(k)&&!(k==='ready'&&prev==='ready'))scrollTo({top:k==='ready'?0:$('.stage').offsetTop-12,behavior:'smooth'});
 requestAnimationFrame(cue);}
let clockNow='0:00';
function stop(){timers.forEach(clearTimeout);timers=[];clearInterval(tick)}
function run(){stop();sent=false;const t0=performance.now(),T=7000;
 const upd=()=>{clockNow=fmt(Math.min(1,(performance.now()-t0)/T)*96);f('clock').textContent=clockNow};
 go('incoming');upd();tick=setInterval(upd,100);
 timers.push(setTimeout(()=>go('working'),1800),setTimeout(()=>go('drafting'),4800),setTimeout(()=>{stop();clockNow='1:36';go('approval')},T));}
const A={submit:run,approve:()=>{sent=true;go('sent')},'try-delete':()=>go('blocked'),reset:()=>{stop();sent=false;clockNow='0:00';go('ready')}};
$$('[data-action]').forEach(b=>b.onclick=e=>{e.preventDefault();A[b.dataset.action]()});
$$('.pick').forEach(b=>b.onclick=()=>pick(b.dataset.pick));
f('draft').addEventListener('scroll',cue);addEventListener('resize',cue);
go('ready');

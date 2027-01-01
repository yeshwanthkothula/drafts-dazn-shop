// Only subject lines, sender headers, dates and opaque message/thread IDs enter this module.
const inbox=(()=>{
 let applications=[],review=[],overrides=new Map(),ignored=new Set(),synced=false;
 const reset=()=>{applications=[];review=[];overrides.clear();ignored.clear();synced=false};
 function parse(m){
  const subject=m.subject.replace(/^(?:(?:re|fw|fwd):\s*)+/i,'').replace(/\s+/g,' ').trim();
  const sender=m.from.split('<')[0].replace(/"/g,'').trim();
  const noise=/\b(?:job alerts?|recommended jobs?|new jobs?|interview tips|interview prep(?:aration)?|newsletter|jobs? you may|webinar|practice interview|how to|career advice|your job search|mock interview)\b/i.test(subject);
  const closed=/not (?:moving|proceeding|selected|successful)|unsuccessful|rejection|application declined|position (?:filled|closed)|no longer (?:considering|moving)|other candidates|not a match/i.test(subject);
  const offer=/\b(?:offer letter|job offer|offer of employment|employment offer|offer for (?:the )?.+ (?:at|with) )/i.test(subject);
  const interview=/\b(?:interview|phone screen|technical screen|assessment invitation)\b/i.test(subject);
  const applied=/application (?:was |has been )?(received|submitted|sent|confirmed|confirmation|to |for |at |with )|(?:received|reviewing) your application|thanks? (?:you )?for applying|you applied|thank you for (?:applying|your application)|your application (?:to|for|at|with)/i.test(subject);
  const stage=closed?3:offer?2:interview?1:0;
  const clean=x=>(x||'').replace(/^[\s:–—|\-]+|[.!\s:–—|\-]+$/g,'').replace(/\s+(?:team|careers|recruiting|talent acquisition)$/i,'').trim();
  const part=subject.match(/\b(?:application for|applying for|applied for|interview for|interview invitation for|offer for|application received for|application submitted for|applied to)\s+(?:the )?(.+?)\s+(?:at|with)\s+(.+?)(?:\s+[|–—-]\s+|$)/i);
  const company=subject.match(/\b(?:application (?:was )?(?:sent to|to|at|with)|applying (?:to|at)|applied to|interview (?:at|with)|offer from|received your application at)\s+(.+?)(?=\s+(?:for|[|–—-])\s+|$)/i);
  const role=subject.match(/\b(?:application for|applying for|interview for|position of|role of|for the role of|for the position of|for)\s+(?:the )?(.+?)(?=\s+(?:at|with|[|–—-])\s+|$)/i);
  const split=subject.split(/\s+[–—|\-]\s+|:\s+/);
  let title=clean(part?.[1]||role?.[1]||split.find(x=>!/(application|interview|offer)/i.test(x)&&/designer|manager|engineer|developer|analyst|researcher|specialist|director|scientist|associate|intern\b|consultant/i.test(x)));
  const brand=clean(sender.replace(/\s+via\s+.+$/i,''));
  const trusted=brand&&!/@|no.?reply|greenhouse|linkedin|workday|indeed|lever|jobvite|ashby|smartrecruiters|teamtailor|naukri|notifications|recruitment|jobs? alert/i.test(brand);
  const titled=title.match(/^(.+?)\s+(?:at|with)\s+(.+)$/i);
  if(titled)title=clean(titled[1]);
  const employer=clean(part?.[2]||company?.[1]||titled?.[2]||(trusted?brand:''));
  const likely=!noise&&(applied||closed||offer||interview)&&!!employer&&!!(title||company||part||applied||offer||closed||/interview (invitation|confirmation|scheduled|request|at|with)|invitation to interview/i.test(subject));
  return {m,employer,title,stage,likely,noise};
 }
 function build(messages){
  const threads=new Map(),groups=new Map();review=[];
  for(const m of messages){
   if(ignored.has(m.id))continue;
   const p=parse(m),key=m.thread||m.id;
   if(!threads.has(key))threads.set(key,[]);
   threads.get(key).push(p);
  }
  for(const events of threads.values()){
   events.sort((a,b)=>b.m.time-a.m.time);
   const pick=events.find(e=>overrides.has(e.m.id))||events.find(e=>e.likely);
   if(!pick){review.push(...events.filter(e=>!e.noise).map(e=>e.m));continue}
   const edit=overrides.get(pick.m.id);
   const c=edit?.company||pick.employer;
   const t=edit?.title||events.find(e=>e.title&&!e.noise)?.title||'Role not specified';
   // Never merge two unspecified roles just because they share a sender.
   const key=t==='Role not specified'?'thread:'+pick.m.id:JSON.stringify([normalize(c),normalize(t)]);
   const latest=events.find(e=>e.likely||e.stage>0)||pick;
   const entry={c,t,k:edit?.stage??latest.stage,time:latest.m.time,items:events.map(e=>e.m),edit};
   const prev=groups.get(key);
   if(!prev)groups.set(key,entry);
   else{
    const newer=prev.time>=entry.time?prev:entry;
    // A later generic confirmation should not erase an explicit decision.
    const all=[...prev.items,...entry.items].sort((a,b)=>b.time-a.time);
    const explicit=all.map(parse).find(x=>x.stage>0);
    groups.set(key,{...newer,k:prev.edit?.stage??entry.edit?.stage??explicit?.stage??newer.k,items:all});
   }
  }
  applications=[...groups.values()].sort((a,b)=>b.time-a.time).map(x=>[x.c,x.t,x.k,'',x.items[0].date,x]);
  synced=true;
 }
 const email=m=>'<a class="mailrow" target="_blank" rel="noopener noreferrer" href="https://mail.google.com/mail/#all/'+encodeURIComponent(m.id)+'">'+esc(m.subject||'Untitled email')+'<small>'+esc(m.from)+' · '+esc(m.date)+' · Opens Gmail in a new tab</small></a>';
 function detail(id,unconfirmed=false){
  const a=unconfirmed?null:applications[id],m=unconfirmed?review[id]:a?.[5].items[0];
  if(!m)return;
  const p=parse(m);
  modal(`<h2>${a?esc(a[0]):'Review possible application'}</h2>
   <p>${a?esc(a[1])+' · '+stages[a[2]]:'Check the original email before including this in your totals.'}</p>
   <h3>Source emails</h3>${(a?a[5].items:[m]).map(email).join('')}
   <form id="correct"><h3>${a?'Review details':'Add to Applied'}</h3>
   <label>Company<input name="company" required maxlength="160" value="${esc(a?a[0]:p.employer)}"></label>
   <label>Job title<input name="title" required maxlength="200" value="${esc(a?a[1]:p.title)}"></label>
   <label>Application stage<span class="picker"><select name="stage">${stages.map((s,i)=>'<option '+(i===(a?a[2]:p.stage)?'selected':'')+'>'+s+'</option>').join('')}</select></span></label>
   <p>Changes apply to this tab only. Gmail stays unchanged.</p>
   <button class="primary">${a?'Save changes':'Add application'}</button>
   <button type="button" class="secondary" id="ignore">${a?'Exclude from tracker':'Dismiss'}</button></form>`);
  const form=$('#correct');
  const finish=()=>{build(mailState.items());$('dialog').close();$('#detail').replaceChildren();render();focusHeading()};
  form.onsubmit=e=>{
   e.preventDefault();
   const company=form.elements.company.value.trim(),title=form.elements.title.value.trim();
   if(!company||!title){form.elements[!company?'company':'title'].focus();return}
   const change={company,title,stage:form.elements.stage.selectedIndex};
   for(const item of a?a[5].items:[m])overrides.set(item.id,change);
   finish();
  };
  $('#ignore').onclick=()=>{for(const item of a?a[5].items:[m])ignored.add(item.id);finish()};
 }
 function row(a){
  const [c,t,k,,date,x]=a;
  return `<div class="row live">${icon('gmail')}<div class="info"><button class="title" data-action="app" data-id="${applications.indexOf(a)}" aria-label="${esc(t+' at '+c+', '+stages[k])}">${esc(t)}</button><div class="meta"><span>${esc(c)}</span><span>${esc(date)}</span><span>${x.items.length} email${x.items.length===1?'':'s'}</span></div></div><span class="tag">${stages[k]}</span>${icon('next')}</div>`;
 }
 function list(){
  const q=normalize(query);
  if(filter==='Review')return review.map((m,i)=>normalize(m.subject+' '+m.from).includes(q)?`<div class="row live">${icon('gmail')}<div class="info"><button class="title" data-action="review" data-id="${i}">${esc(m.subject||'Untitled email')}</button><p>${esc(m.from)} · ${esc(m.date)}</p></div>${icon('next')}</div>`:'').join('');
  return applications.filter(a=>(filter==='All'||(filter==='Awaiting reply'?waiting(a):stages[a[2]]===filter))&&normalize(a[0]+' '+a[1]).includes(q)).slice(0,page==='dashboard'?8:Infinity).map(row).join('');
 }
 function status(){
  const message=mailState.busy()?'Checking Gmail…':mailState.error()?mailState.status():synced?'From Gmail · Last 90 days':'Waiting for Gmail';
  return '<div class="source"><span role="status">'+esc(message)+'</span>'+link('Manage Gmail','gmail')+'</div>';
 }
 function side(){
  const tasks=review.slice(0,3).map((m,i)=>`<div class="row task">${icon('gmail')}<div class="info"><button class="title" data-action="review" data-id="${i}">${esc(m.subject||'Untitled email')}</button><p class="meta">${esc(m.date)}</p></div>${icon('next')}</div>`).join('');
  const note=mailState.busy()?'Checking Gmail…':mailState.error()?'Check your Gmail connection.':'No emails need review.';
  return `<aside><section class="panel"><div class="head"><h2>Needs review <span class="count">${review.length}</span></h2>${review.length?link('View queue','applied/review'):link('Gmail','gmail')}</div>
  ${tasks||'<p class="reviewcopy">'+note+'</p>'}</section>
  <section class="panel"><div class="head"><h2>Application progress</h2>${link('All stages','applied')}</div>${applications.length?chart():'<p class="reviewcopy">No confirmed results yet.</p>'}</section></aside>`;
 }
 const empty=()=>'<div class="empty"><h3>'+esc(mailState.busy()?'Checking Gmail…':mailState.error()?'Couldn’t refresh Gmail':filter==='Review'?'No emails to review':query||filter!=='All'?'No matching applications':'No applications detected yet')+'</h3><p>'+(review.length?'Check the Review tab for possible applications.':'Only job-related Gmail results appear here.')+'</p></div>';
 return {build,reset,detail,row,list,status,side,empty,synced:()=>synced,apps:()=>applications,reviews:()=>review.length};
})();

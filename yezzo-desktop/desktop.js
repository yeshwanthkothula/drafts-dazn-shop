const $=s=>document.querySelector(s);
const paths={
 wait:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 6.8V12l3.6 2.3',
 offer:'M4 9h16v12H4zM2.5 5.5h19v4h-19zM12 6v15M12 5.5C2 6 6-4 12 5.5 18-4 22 6 12 5.5Z',
 todo:'M9 5h12M9 12h12M9 19h12M2 4l1.5 1.5L6 2.8M2 11l1.5 1.5L6 9.8M2 18l1.5 1.5L6 16.8',
 interview:'M5 4h14q2 0 2 2v9q0 2-2 2h-8l-6 4v-4q-2 0-2-2V6q0-2 2-2ZM7 9h10M7 13h6',
 dashboard:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
 search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6',
 sun:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1',
 right:'M4 12h16m-6-6 6 6-6 6',cross:'M6 6l12 12M18 6 6 18',
 date:'M4 5h16v16H4zM8 3v4m8-4v4M4 10h16'
};
// Shared artwork has no platform events. Desktop commands keep their native HTML controls.
function icon(k,selected=false){
 const variants=sharedIcons[k==='next'?'back':k];
 const shape=variants?(variants[Number(selected)]||variants[0]):'<path d="'+paths[k]+'"/>';
 return '<svg class="ico '+(variants?'shared ':'')+(k==='next'?'reverse':'')+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">'+shape+'</svg>';
}
$('.close').innerHTML=icon('cross');
const logo=c=>'<span class="logo initial" aria-hidden="true">'+esc(Array.from(c)[0]?.toUpperCase())+'</span>';
const pages={dashboard:'Dashboard',jobs:'Jobs',applied:'Applied',saved:'Saved',resume:'Resume',gmail:'Gmail'};
const stages=['Applied','Interview','Offer','Closed'],colors=['#0b8455','#4884e5','#f6ad44','#b9c5cb'];
// Keep the personal tracker separate from earlier examples and transient Gmail results.
const key='yezzo.desktop.v8';
let personal=false;
const data={saved:[],apps:[],dark:false,compact:true,posts:[]};
try{Object.assign(data,JSON.parse(localStorage.getItem(key)))}catch{}
jobs.push(...data.posts.map(j=>({...j})));
const toggle=$('#collapse');
function sidebarMode(){
 document.body.classList.toggle('compact',data.compact);
 toggle.setAttribute('aria-expanded',String(!data.compact));
 toggle.title=data.compact?'Expand menu':'Collapse menu';
 toggle.setAttribute('aria-label',toggle.title);
}
toggle.onclick=()=>{data.compact=!data.compact;sidebarMode();persist()};
sidebarMode();
let page,filter='All',sort='Best match',query='',timer;
function toast(s){$('#status').textContent=s;clearTimeout(timer);timer=setTimeout(()=>$('#status').textContent='',2200)}
function persist(){try{localStorage.setItem(key,JSON.stringify(data))}catch{toast('Changes are available only in this tab.')}}
function theme(){$('[data-action=theme]').title=data.dark?'Light mode':'Dark mode';document.body.classList.toggle('dark',data.dark);$('[data-action=theme]').innerHTML=icon(data.dark?'sun':'moon')+'<span>'+(data.dark?'Light mode':'Dark mode')+'</span>'}
theme();$('[data-action=search]').insertAdjacentHTML('afterbegin',icon('search'));
const score=j=>!data.resume?'':'<div class="score '+(j.n>=85?'':j.n>=80?'blue':j.n>=70?'orange':'gray')+'">'+j.n+'<small>Match</small></div>';
const place=j=>j.mode==='Remote'?'Remote':j.city?j.city+' ('+j.mode.toLowerCase()+')':j.mode;
const age=j=>new Date(j.created).toLocaleDateString();
const matchApp=j=>data.apps.findIndex(a=>a[0]===j.c&&a[1]===j.t);
function jobRow(j){
 const on=data.saved.includes(j.id);
 return `<div class="row">${logo(j.c)}<div class="info"><button class="title" aria-label="${esc(j.t)} at ${esc(j.c)}, ${esc(place(j))}" data-action="job" data-id="${j.id}">${esc(j.t)}</button><div class="meta"><span>${esc(j.c)}</span><span>${esc(place(j))}</span><span>${age(j)}</span></div></div>${score(j)}<button class="save ${on?'on':''}" aria-label="${on?'Unsave':'Save'} ${esc(j.c)} job" aria-pressed="${on}" data-action="save" data-id="${j.id}">${icon('saved',on)}</button></div>`;
}
function appRow(a,task=false){
 const [c,t,k,action,due]=a;
 return `<div class="row ${task?'task':''}">${logo(c)}<div class="info"><button class="title" aria-label="${esc(task?action:t)} at ${esc(c)}, ${esc(t)}" data-action="app" data-id="${data.apps.indexOf(a)}">${esc(task?action:t)}</button><div class="meta"><span>${esc(c)}</span>${due?'<span class="'+(due.startsWith('Today')?'orange':'')+'">'+'Due '+esc(due)+'</span>':''}</div></div>${task?'':'<span class="tag">'+stages[k]+'</span>'}${icon('next')}</div>`;
}
const pending=()=>data.apps.filter(a=>a[3]).sort((a,b)=>(a[4]||'9999').localeCompare(b[4]||'9999'));
// Cards and drill-downs share predicates so the displayed totals always reconcile.
const waiting=a=>a[2]===0&&!a[3];
function overview(){
 const connected=live(),pool=connected?inbox.apps():data.apps;
 const cards=[
  ['applied','Applications',pool.length,'applied','All stages'],
  ['wait','Awaiting reply',pool.filter(waiting).length,'applied/waiting','Applied, no open task'],
  ['interview','Interviews',pool.filter(a=>a[2]===1).length,'applied/1','Interview stage'],
  ['offer','Offers',pool.filter(a=>a[2]===2).length,'applied/2','Offer stage'],
  connected?['gmail','Needs review',inbox.reviews(),'applied/review','Unconfirmed emails']:['todo','Needs attention',pending().length,'applied/todo','Open tasks']
 ];
 const pendingLoad=connected&&!inbox.synced()&&(mailState.busy()||mailState.error());
 return '<section class="metrics" aria-label="Application overview">'+cards.map(([glyph,label,value,path,detail])=>
  `<a class="metric metric-${glyph}" href="#${path}" aria-label="${label}, ${pendingLoad?'count unavailable':value}, ${detail}"><span class="metric-label"><i>${icon(glyph)}</i>${label}</span><span class="metric-value"><strong>${pendingLoad?'—':value}</strong>${icon('right')}</span></a>`).join('')+'</section>';
}
function chart(){
 const pool=live()?inbox.apps():data.apps;
 if(!pool.length)return '<p class="reviewcopy">Your stage breakdown will appear after you add an application.</p>';
 let at=0,parts=[],rows='';
 stages.forEach((stage,k)=>{
 const n=pool.filter(a=>a[2]===k).length,end=at+n/pool.length*100;
 if(n)parts.push(colors[k]+' '+at+'% '+Math.max(at,end-.35)+'%','var(--paper) '+Math.max(at,end-.35)+'% '+end+'%');
 at=end;rows+='<a class="legend" href="#applied/'+k+'"><i style="background:'+colors[k]+'"></i>'+stage+'<strong>'+n+'</strong></a>';
 });
 return '<div class="chart"><div class="ring" style="background:conic-gradient('+parts.join(',')+')"><div><b>'+pool.length+'</b><small>Total</small></div></div><div class="key">'+rows+'</div></div>';
}
const link=(text,href)=>'<a class="link" href="#'+href+'">'+text+icon('right')+'</a>';
function sidebar(){
 if(!data.apps.length)return `<aside><section class="panel starters"><div class="head"><h2>Get started</h2></div>
 <a href="#jobs">${icon('jobs')}<span>Keep job postings in one place</span>${icon('right')}</a>
 <a href="#resume">${icon('resume')}<span>Match jobs to your resume</span>${icon('right')}</a>
 <a href="#gmail">${icon('gmail')}<span>Find applications in Gmail</span>${icon('right')}</a></section></aside>`;
 const todo=pending();
 return `<aside><section class="panel"><div class="head"><h2>Up next <span class="count">${todo.length}</span></h2>${link('All tasks','applied/todo')}</div>${todo.slice(0,3).map(a=>appRow(a,true)).join('')||'<p class="empty">You’re all caught up.</p>'}</section>
 <section class="panel"><div class="head"><h2>Application progress</h2>${link('All stages','applied')}</div>${chart()}</section></aside>`;
}
const live=()=>mailState.connected()&&!personal;
function list(){
 if(live()&&(page==='dashboard'||page==='applied'))return inbox.list();
 const q=query.trim().toLowerCase(),has=(...items)=>items.join(' ').toLowerCase().includes(q);
 if(page==='applied'||page==='dashboard')return (filter==='Up next'?pending():data.apps).filter(a=>has(a[0],a[1],a[3])&&(filter==='All'||(filter==='Up next'?a[3]:filter==='Awaiting reply'?waiting(a):stages[a[2]]===filter))).slice(0,page==="dashboard"?8:Infinity).map(a=>appRow(a)).join('');
 let pool=jobs.filter(j=>(page!=='saved'||data.saved.includes(j.id))&&has(j.c,j.t,j.city,j.mode,...j.s)&&(filter==='All'||filter===j.mode));
 pool.sort((a,b)=>sort==='Newest'?b.created-a.created:b.n-a.n||b.created-a.created);
 return pool.map(jobRow).join('');
}
function rows(){
 const html=list();
 if(live()&&(page==='dashboard'||page==='applied'))$('#rows').innerHTML=html||inbox.empty();
 else {
 const tracking=page==='applied'||page==='dashboard';
 const first=tracking?!data.apps.length:page==='saved'?!data.saved.length:!jobs.length;
 const heading=!first?'No matching results':tracking?'Track your first application':page==='saved'?'No saved jobs yet':'Build your job list';
 const hint=!first?'Try a different search or filter.':tracking?'Add a role, its stage and your next step.':page==='saved'?'Bookmark a job to find it here.':'Add a job posting to compare it with your resume.';
 $('#rows').innerHTML=html||`<div class="empty start">${icon(tracking?'applied':page)}<h3>${heading}</h3><p>${hint}</p>${!first?btn('reset',0,'Clear filters','secondary'):page==='saved'?link('Browse jobs','jobs'):btn(tracking?'newapp':'newjob',-1,tracking?'+ Add application':'+ Add job')}</div>`;
 }
 if(page==='applied'){
  const n=document.querySelectorAll('#rows > .row').length;
  const context=filter==='Awaiting reply'?'Applied with no open task or later stage recorded.':filter==='Review'?'Unconfirmed emails are excluded from application totals.':filter==='Up next'?'Open tasks across all application stages.':'';
  $('#resultCount').textContent=(filter==='Review'?'Emails':filter==='Up next'?'Tasks':'Applications')+' shown · '+n+(context?' — '+context:'');
 }

}
function render(){
 scoreResume();
 const home=page==='dashboard',applied=page==='applied',tracking=live()&&(home||applied);
 $('footer').textContent=live()?'Gmail results · This tab only':'Saved in this browser';
 $('.avatar').innerHTML=icon('profile')+'<span>Profile</span>';
 $('.avatar').setAttribute('aria-label','Profile');
 document.body.classList.toggle('connected',live());
 $('nav').innerHTML=Object.entries(pages).map(([id,name])=>`<a title="${name}" aria-label="${name}" href="#${id}" ${page===id?'class="active" aria-current="page"':''}>${icon(id)}<span>${name}</span></a>`).join('');
 document.title='Yezzo · '+pages[page];$('#hero').hidden=!home;
 $('nav [href="#gmail"]').insertAdjacentHTML('beforeend',mailBadge());
 $('nav [href="#resume"]').insertAdjacentHTML('beforeend',data.resume?'<small>Added</small>':'<small>Add</small>');
 if(page==='resume'||page==='gmail')$('#intro').replaceChildren();
 if(page==='resume')return resumePage();
 if(page==='gmail')return mailPage();
 if(home){
  const now=new Date();
  const date=now.toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric'});
  const name='Your applications';
  const source=live()?(mailState.busy()?'Checking Gmail…':mailState.error()?'Gmail refresh failed':'Gmail · Last 90 days'):'Personal tracker';
  $('#intro').innerHTML=`<div class="date">${icon('date')}${date}</div><h1>${name}</h1><div class="dash-source"><span role="status">${source}</span>${mailState.connected()?btn('switch',0,live()?'View personal tracker':'View Gmail','swap'):''}<a href="#gmail">${mailState.connected()?'Manage Gmail':'Connect Gmail'} ${icon('right')}</a></div>`;
 }else $('#intro').replaceChildren();
 const options=home?['All',...stages]:tracking?['All','Awaiting reply',...stages,'Review']:applied?['All','Up next','Awaiting reply',...stages]:['All','Remote','Hybrid','Office'];
 $('#content').innerHTML=`${home?overview():''}<div class="${home?'grid':'page'}"><section class="panel"><div class="head"><h2>${tracking?(home?'Latest applications':'Applications'):home?'Latest applications':applied?'Applications':page==='saved'?'Saved jobs':'Jobs'}</h2>${home?(link('View all','applied')):'<div class="search" role="search">'+icon('search')+'<input type="search" aria-label="Search roles or companies" placeholder="Search roles or companies"><button type="button" class="clearquery" aria-label="Clear search" title="Clear search" hidden>'+icon('cross')+'</button></div>'}</div>
 ${tracking&&!home?inbox.status():''}
 <div class="filters" role="group" aria-label="Filters">${options.map(s=>'<button data-action="filter" data-value="'+s+'" class="'+(s===filter?'chosen':'')+'" aria-pressed="'+(s===filter)+'">'+s+'</button>').join('')}${applied||home||!data.resume?'':'<span class="picker"><select aria-label="Sort jobs"><option>Best match</option><option>Newest</option></select></span>'}</div>
 ${applied?'<p id="resultCount" role="status" aria-atomic="true"></p>':''}<div id="rows"></div></section>${home?(tracking?inbox.side():sidebar()):''}</div>`;
 if(home&&!tracking&&!data.apps.length){
  $('.filters').hidden=true;
  $('.grid .head').hidden=true;
 }
 if(!tracking&&page!=='saved'&&(home?data.apps.length:applied?data.apps.length:jobs.length)){
 const add=home||applied?btn('newapp',-1,'+ Add application','quick'):btn('newjob',-1,'+ Add job','quick');
 $(home?'.dash-source':'.head').insertAdjacentHTML('beforeend',add);
 }
 if($('.filters select')){$('.filters select').value=sort;$('.filters select').onchange=e=>{sort=e.target.value;rows()}}
 const search=$('.search input');
 if(search){
  const clear=$('.clearquery');
  search.value=query;clear.hidden=!query;
  search.oninput=()=>{query=search.value;clear.hidden=!query;rows()};
  clear.onclick=()=>{search.value='';search.oninput();search.focus();toast('Search cleared')};
 }
 rows();
 if(!home){
  const title=$('.page .head h2'),heading=document.createElement('h1');
  heading.textContent=title.textContent;title.replaceWith(heading);
 }
}
function route(event){
 $('dialog').close();
 const [id,sub]=location.hash.slice(1).split('/');
 page=Object.hasOwn(pages,id)?id:'dashboard';query='';filter=page==='applied'?(sub==='waiting'?'Awaiting reply':live()&&sub==='review'?'Review':!live()&&sub==='todo'?'Up next':stages[sub]||'All'):'All';render();window.scrollTo(0,0);
 if(page==='dashboard'){const art=$('.st9');art.classList.remove('go');requestAnimationFrame(()=>requestAnimationFrame(()=>art.classList.add('go')))}
 if(sub==='search')$('.search input')?.focus();
 else if(event)focusHeading();
}
const btn=(k,id,t,style='primary')=>'<button class="'+style+'" data-action="'+k+'" data-id="'+id+'">'+t+'</button>';
function focusHeading(){const h=$('#content h1')||$('#intro h1');if(h){h.tabIndex=-1;h.focus({preventScroll:true});if(h.getBoundingClientRect().top<0)h.scrollIntoView({block:'center'})}}
function modal(html){
 $('#detail').innerHTML=html;
 $('#detail h2').id='dialog-title';
 $('dialog').setAttribute('aria-labelledby','dialog-title');
 $('dialog').showModal();
}
function job(id){
 const j=jobs[id],index=matchApp(j);
 modal(`${logo(j.c)}<h2>${esc(j.t)}</h2><p>${esc(j.c)} · ${esc(place(j))}</p>
 ${j.url&&/^https?:\/\//i.test(j.url)?'<a class="link" target="_blank" rel="noopener noreferrer" href="'+esc(j.url)+'">Open posting ↗</a>':''}
 ${data.resume?'<h3>'+j.n+'% title and skills match</h3><p>Matching skills · '+esc(j.hits.join(', ')||'None')+'</p>':''}
 <h3>Required skills</h3><p>${esc(j.s.join(', ')||'None listed')}</p>
 ${live()?'':index>=0?btn('app',index,'View application'):btn('track',id,'Mark as applied')}
 ${btn('editjob',id,'Edit job','secondary')}${btn('save',id,data.saved.includes(id)?'Remove from saved':'Save job','secondary')}`);
}
function application(id){editor(false,id)}
function removeRecord(id,post){
 modal('<h2>Delete this '+(post?'job':'application')+'?</h2><p>This cannot be undone.</p>'+btn('close',0,'Cancel','secondary')+'<button class="primary" id="confirmDelete">Delete</button>');
 $('#confirmDelete').onclick=()=>{
  if(post){
   data.posts.splice(id,1);data.posts.forEach((j,i)=>j.id=i);
   jobs.splice(0,jobs.length,...data.posts.map(j=>({...j})));
   data.saved=data.saved.filter(i=>i!==id).map(i=>i>id?i-1:i);
  }else data.apps.splice(id,1);
  $('dialog').close();persist();render();focusHeading();
 };
}
function editor(post,id=-1){
 const j=data.posts[id]||{},a=data.apps[id]||[],what=post?'job':'application';
 const input=(key,label,val,type='text',required=false)=>`<label>${label}<input name="${key}" type="${type}" value="${esc(val)}" maxlength="${type==='url'?1800:150}" ${required?'required pattern=".*\\S.*"':''}></label>`;
 const select=(key,label,options,current)=>`<label>${label}<span class="picker"><select name="${key}">${options.map(s=>'<option '+(s===current?'selected':'')+'>'+s+'</option>').join('')}</select></span></label>`;
 modal(`<h2>${id<0?'Add':'Edit'} ${what}</h2><form id="record">
 ${input('company','Company',post?j.c:a[0],'text',true)}${input('role','Job title',post?j.t:a[1],'text',true)}
 ${post?select('mode','Workplace',['Remote','Hybrid','Office'],j.mode)+input('city','City (optional)',j.city)+input('url','Posting URL (optional)',j.url,'url')+input('skills','Skills separated by commas (optional)',j.s?.join(', ')):
 select('stage','Stage',stages,stages[a[2]])+input('task','Next step (optional)',a[3])+input('due','Due date (optional)',a[4],'date')}
 ${!post&&a[3]?'<button type="button" class="secondary" id="completeTask">Mark task complete</button>':''}
 <button class="primary" type="submit">Save ${what}</button>
 ${id<0?'':'<button type="button" class="secondary" data-action="removeRecord" data-kind="'+what+'" data-id="'+id+'">Delete '+what+'</button>'}</form>`);
 const form=$('#record');form.elements.company.focus();
 if($('#completeTask'))$('#completeTask').onclick=()=>{
  form.elements.task.value='';form.elements.task.setCustomValidity('');form.elements.due.value='';form.requestSubmit();
 };
 form.oninput=e=>e.target.setCustomValidity('');
 form.onsubmit=e=>{
  e.preventDefault();
  const f=Object.fromEntries([...new FormData(form)].map(([k,v])=>[k,v.trim()]));
  const invalid=(key,msg)=>{form.elements[key].setCustomValidity(msg);form.reportValidity()};
  if(post){
   if(f.url&&!/^https?:\/\//i.test(f.url))return invalid('url','Use an http or https address.');
   const i=id<0?jobs.length:id;
   data.posts[i]={id:i,c:f.company,t:f.role,city:f.city,mode:f.mode,url:f.url,s:f.skills.split(',').map(s=>s.trim()).filter(Boolean),m:'',created:j.created||Date.now()};
   jobs[i]={...data.posts[i]};
  }else{
   if(f.due&&!f.task)return invalid('task','Enter the next step for this date.');
   const entry=[f.company,f.role,stages.indexOf(f.stage),f.task,f.due];
   if(id<0)data.apps.unshift(entry);else data.apps[id]=entry;
  }
  $('dialog').close();filter='All';query='';toast('Saved');persist();render();focusHeading();
 };
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-action]');if(!b)return;
 const {action,value}=b.dataset,id=Number(b.dataset.id);
 switch(action){
 case 'close':return $('dialog').close();
 case 'profile':return modal('<h2>Your workspace</h2><p>Jobs, applications and resume preferences are stored in this browser. Gmail results stay separate in this tab.</p>'+btn('close',0,'Done'));
 case 'switch':personal=!personal;filter='All';render();focusHeading();return;
 case 'newapp':return editor(false);
 case 'newjob':return editor(true);
 case 'editjob':return editor(true,id);
 case 'removeRecord':return removeRecord(id,b.dataset.kind==='job');
 case 'theme':data.dark=!data.dark;theme();persist();return;
 case 'reset':query='';filter='All';render();focusHeading();return;
 case 'search':if(location.hash==='#jobs/search')$('.search input').focus();else location.hash='jobs/search';return;
 case 'filter':filter=value;render();$('.filters .chosen').focus();if(page!=='applied')toast($('#rows').children[0]?.classList.contains('empty')?'No results':$('#rows').children.length+' results shown');return;
 case 'job':return job(id);
 case 'app':return live()?inbox.detail(id):application(id);
 case 'review':return inbox.detail(id,true);
 case 'save':{
 const on=data.saved.includes(id);data.saved=on?data.saved.filter(n=>n!==id):[...data.saved,id];$('dialog').close();toast(on?'Removed from saved':'Job saved');break}
 case 'track':if(live())return;if(matchApp(jobs[id])<0)data.apps.unshift([jobs[id].c,jobs[id].t,0]);$('dialog').close();toast('Added to Applied');break;
 default:return;
 }
 persist();render();
 const target=$('[data-action="'+(action==='save'?'save':action==='track'?'job':'app')+'"][data-id="'+id+'"]');
 if(target)target.focus();else focusHeading();
});
$('.skip').onclick=e=>{e.preventDefault();$('#workspace').focus();window.scrollTo(0,0)};
window.addEventListener('hashchange',route);route();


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
 return '<svg class="ico '+(variants?'shared ':'')+(k==='next'?'reverse':'')+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">'+shape+'</svg>';
}
$('.close').innerHTML=icon('cross');
const logo=c=>'<span class="logo" aria-hidden="true">'+logos[c]+'</span>';
const pages={dashboard:'Dashboard',jobs:'Jobs',applied:'Applied',saved:'Saved',resume:'Resume',gmail:'Gmail'};
const stages=['Applied','Interview','Offer','Closed'],colors=['#0b8455','#4884e5','#f6ad44','#b9c5cb'];
// Reuse the sample job search. No inbox, calendar or device permissions are involved.
const sample=[
 ['Zscaler','Senior Product Designer',1,'Reply to interview invite','Today, 12:00 PM'],
 ['Zoho','Product Designer',2,'Review offer','By Friday'],
 ['Zerodha','Product Designer',0,'Submit design assignment','In 3 days'],
 ['Postman','Product Designer',2,'Review offer','By Monday'],
 ['Flipkart','Senior Product Designer',1,'Confirm interview time','Tuesday, 2:00 PM'],
 ['Swiggy','Product Designer, Growth',1],['Atlassian','Senior Product Designer',1],['Okta','Product Designer',1],
 ['Razorpay','Product Designer',0],['HackerRank','Lead UX Designer',0],['PhonePe','Product Designer',0],['Flipkart','UX Designer',0],['Paytm','Product Designer',0],['Razorpay','Lead Product Designer',0],
 ['GetYourGuide','Web Designer',3],['Zomato','Interaction Designer',3],['Strava','Visual Designer',3],['OYO','Mobile Designer',3]
];
// Desktop state must never share the keys used by the existing mobile web app.
const key='yezzo.desktop.v7';
let data={saved:[],apps:sample,dark:false};
// Read existing preferences once, but never write into a previous desktop workspace.
try{Object.assign(data,JSON.parse(localStorage.getItem(key)||localStorage.getItem('yezzo.desktop.v4')))}catch{}
let page,filter='All',sort='Best match',query='',timer;
function toast(s){$('#status').textContent=s;clearTimeout(timer);timer=setTimeout(()=>$('#status').textContent='',2200)}
function persist(){try{localStorage.setItem(key,JSON.stringify(data))}catch{toast('Changes are available only in this tab.')}}
function theme(){document.body.classList.toggle('dark',data.dark);$('[data-action=theme]').innerHTML=icon(data.dark?'sun':'moon')+'<span>'+(data.dark?'Light mode':'Dark mode')+'</span>'}
theme();$('[data-action=search]').insertAdjacentHTML('afterbegin',icon('search'));
const score=j=>'<div class="score '+(j.n>=85?'':j.n>=80?'blue':j.n>=70?'orange':'gray')+'">'+j.n+'<small>Match</small></div>';
const place=j=>j.mode==='Remote'?'Remote':j.city+' ('+j.mode.toLowerCase()+')';
const age=j=>j.age<24?j.age+'h ago':Math.ceil(j.age/24)+'d ago';
const matchApp=j=>data.apps.findIndex(a=>a[0]===j.c&&a[1]===j.t);
function jobRow(j){
 const on=data.saved.includes(j.id);
 return `<div class="row">${logo(j.c)}<div class="info"><button class="title" aria-label="${j.t} at ${j.c}, ${place(j)}" data-action="job" data-id="${j.id}">${j.t}</button><div class="meta"><span>${j.c}</span><span>${place(j)}</span><span>${age(j)}</span></div></div>${score(j)}<button class="save ${on?'on':''}" aria-label="${on?'Unsave':'Save'} ${j.c} job" aria-pressed="${on}" data-action="save" data-id="${j.id}">${icon('saved',on)}</button></div>`;
}
function appRow(a,task=false){
 const [c,t,k,action,due]=a;
 return `<div class="row ${task?'task':''}">${logo(c)}<div class="info"><button class="title" aria-label="${task?action:t} at ${c}, ${t}" data-action="app" data-id="${data.apps.indexOf(a)}">${task?action:t}</button><div class="meta"><span>${c}</span>${due?'<span class="'+(due.startsWith('Today')?'orange':'')+'">'+due+'</span>':''}</div></div>${task?'':'<span class="tag">'+stages[k]+'</span>'}${icon('next')}</div>`;
}
const pending=()=>data.apps.filter(a=>a[3]);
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
 const todo=pending();
 return `<aside><section class="panel"><div class="head"><h2>Up next <span class="count">${todo.length}</span></h2>${link('All tasks','applied/todo')}</div>${todo.slice(0,3).map(a=>appRow(a,true)).join('')||'<p class="empty">You’re all caught up.</p>'}</section>
 <section class="panel"><div class="head"><h2>Application progress</h2>${link('All stages','applied')}</div>${chart()}</section></aside>`;
}
const live=()=>mailState.connected();
function list(){
 if(live()&&(page==='dashboard'||page==='applied'))return inbox.list();
 const q=query.trim().toLowerCase(),has=(...items)=>items.join(' ').toLowerCase().includes(q);
 if(page==='applied')return data.apps.filter(a=>has(a[0],a[1],a[3])&&(filter==='All'||(filter==='Up next'?a[3]:filter==='Awaiting reply'?waiting(a):stages[a[2]]===filter))).map(a=>appRow(a)).join('');
 let pool=jobs.filter(j=>(page!=='saved'||data.saved.includes(j.id))&&has(j.c,j.t,j.city,j.mode,...j.s)&&(filter==='All'||filter===j.mode));
 pool.sort((a,b)=>sort==='Newest'?a.age-b.age:b.n-a.n);
 return pool.slice(0,page==='dashboard'?7:pool.length).map(jobRow).join('');
}
function rows(){
 const html=list();
 if(live()&&(page==='dashboard'||page==='applied'))$('#rows').innerHTML=html||inbox.empty();
 else $('#rows').innerHTML=html||`<div class="empty"><h3>${page==='saved'&&!data.saved.length?'No saved jobs yet':'No results'}</h3><p>${page==='saved'&&!data.saved.length?'Use the bookmark on a job to save it here.':'Try another search or filter.'}</p><br><a class="link" style="justify-content:center" href="#jobs" data-action="reset">Browse all jobs ${icon('right')}</a></div>`;
 if(page==='applied'){
  const n=document.querySelectorAll('#rows > .row').length;
  const context=filter==='Awaiting reply'?'Applied with no open task or later stage recorded.':filter==='Review'?'Unconfirmed emails are excluded from application totals.':filter==='Up next'?'Open tasks across all application stages.':'';
  $('#resultCount').textContent=(filter==='Review'?'Emails':filter==='Up next'?'Tasks':'Applications')+' shown · '+n+(context?' — '+context:'');
 }

}
function render(){
 scoreResume();
 const home=page==='dashboard',applied=page==='applied',tracking=live()&&(home||applied);
 $('footer').textContent=live()?'Yezzo Desktop · Gmail applications · Sample job listings · Version 7':'Yezzo Desktop · Sample workspace · Version 7';
 $('.avatar').innerHTML=icon('profile')+'<span>Profile</span>';
 $('.avatar').setAttribute('aria-label',live()?'Profile':'Profile, sample account');
 document.body.classList.toggle('connected',live());
 $('nav').innerHTML=Object.entries(pages).map(([id,name])=>`<a href="#${id}" ${page===id?'class="active" aria-current="page"':''}>${icon(id,page===id)}${name}</a>`).join('');
 document.title='Yezzo · '+pages[page];$('#hero').hidden=!home;
 $('nav [href="#gmail"]').insertAdjacentHTML('beforeend',mailBadge());
 $('nav [href="#resume"]').insertAdjacentHTML('beforeend',data.resume?'<small>Added</small>':'<small>Add</small>');
 if(page==='resume'||page==='gmail')$('#intro').replaceChildren();
 if(page==='resume')return resumePage();
 if(page==='gmail')return mailPage();
 if(home){
  const now=new Date(),hour=now.getHours();
  const date=now.toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric'});
  const name=live()?'Your applications':'Good '+(hour<12?'morning':hour<18?'afternoon':'evening')+', Yeshwanth';
  const source=live()?(mailState.busy()?'Checking Gmail…':mailState.error()?'Gmail refresh failed':'Gmail · Last 90 days'):'Sample workspace';
  $('#intro').innerHTML=`<div class="date">${icon('date')}${date}</div><h1>${name}</h1><div class="dash-source"><span role="status">${source}</span><a href="#gmail">${live()?'Manage Gmail':'Connect Gmail'} ${icon('right')}</a></div>`;
 }else $('#intro').replaceChildren();
 const options=tracking?(home?['All',...stages]:['All','Awaiting reply',...stages,'Review']):applied?['All','Up next','Awaiting reply',...stages]:['All','Remote','Hybrid','Office'];
 $('#content').innerHTML=`${home?overview():''}<div class="${home?'grid':'page'}"><section class="panel"><div class="head"><h2>${tracking?(home?'Latest applications':'Applications'):home?'Top matches':applied?'Applications':page==='saved'?'Saved jobs':'Job matches'}</h2>${home?(tracking?link('View all','applied'):link('View all jobs','jobs')):'<div class="search" role="search">'+icon('search')+'<input type="search" aria-label="Search roles or companies" placeholder="Search roles or companies"><button type="button" class="clearquery" aria-label="Clear search" title="Clear search" hidden>'+icon('cross')+'</button></div>'}</div>
 ${tracking&&!home?inbox.status():''}
 <div class="filters" role="group" aria-label="Filters">${options.map(s=>'<button data-action="filter" data-value="'+s+'" class="'+(s===filter?'chosen':'')+'" aria-pressed="'+(s===filter)+'">'+s+'</button>').join('')}${applied||tracking?'':'<span class="picker"><select aria-label="Sort jobs"><option>Best match</option><option>Newest</option></select></span>'}</div>
 ${applied?'<p id="resultCount" role="status" aria-atomic="true"></p>':''}<div id="rows"></div></section>${home?(tracking?inbox.side():sidebar()):''}</div>`;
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
 modal(`${logo(j.c)}<h2>${j.t}</h2><p>${j.c} · ${place(j)}</p><h3>${j.n} out of 100 match</h3><p>${data.resume?'Based on title and skill overlap with your resume. These are sample listings.':'Based on the sample product design profile.'}</p><h3>Matching skills</h3>${(j.hits||j.s).map(s=>'<span class="tag">'+s+'</span>').join('')||'None listed'}<h3>Other skills requested</h3><p>${j.gaps||j.m}</p><h3>Source</h3><p>${j.src||'LinkedIn'} · ${age(j)}</p>${live()?'':index>=0?btn('app',index,'View application'):btn('track',id,'Mark as applied')}${btn('save',id,data.saved.includes(id)?'Remove from saved':'Save job','secondary')}`);
}
function application(id){
 const [c,t,k,action,due]=data.apps[id];
 modal(`${logo(c)}<h2>${c}</h2><p>${t}</p>${action?'<h3>'+action+'</h3><p>'+due+'</p>':''}<h3>Application stage</h3><span class="picker"><select aria-label="Application stage" id="stage">${stages.map((s,i)=>'<option '+(k===i?'selected':'')+'>'+s+'</option>').join('')}</select></span><p style="margin-top:12px">Changes stay in this desktop demo. No emails are sent.</p>${btn('update',id,'Save stage')}${action?btn('done',id,'Mark task complete','secondary'):''}`);
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-action]');if(!b)return;
 const {action,value}=b.dataset,id=Number(b.dataset.id);
 switch(action){
 case 'close':return $('dialog').close();
 case 'profile':if(live())return modal('<h2>Your workspace</h2><p>Gmail powers Applied and Dashboard. Jobs are sample listings. Your email results stay in this tab until disconnect or session expiry.</p>'+btn('close',0,'Done'));return modal('<h2>Yeshwanth Kothula</h2><p>Sample profile · Senior Product Designer</p><h3>Skills</h3><p>Figma, design systems, prototyping, accessibility and user research</p><h3>Desktop workspace</h3><p>Listings and applications are examples. Your resume settings and bookmarks stay in this browser. Gmail is optional.</p>'+btn('close',0,'Done'));
 case 'theme':data.dark=!data.dark;theme();persist();return;
 case 'reset':query='';filter='All';render();return;
 case 'search':if(location.hash==='#jobs/search')$('.search input').focus();else location.hash='jobs/search';return;
 case 'filter':filter=value;render();$('.filters .chosen').focus();if(page!=='applied')toast($('#rows').children[0]?.classList.contains('empty')?'No results':$('#rows').children.length+' results shown');return;
 case 'job':return job(id);
 case 'app':return live()?inbox.detail(id):application(id);
 case 'review':return inbox.detail(id,true);
 case 'save':{
 const on=data.saved.includes(id);data.saved=on?data.saved.filter(n=>n!==id):[...data.saved,id];$('dialog').close();toast(on?'Removed from saved':'Job saved');break}
 case 'track':if(live())return;if(matchApp(jobs[id])<0)data.apps.unshift([jobs[id].c,jobs[id].t,0]);$('dialog').close();toast('Added to Applied');break;
 case 'update':{if(live())return;
 const a=data.apps[id],k=$('#stage').selectedIndex;if(k!==a[2]){a[2]=k;a.length=3} $('dialog').close();toast('Stage saved');break}
 case 'done':if(live())return;data.apps[id].length=3;$('dialog').close();toast('Task complete');break;
 default:return;
 }
 persist();render();
 const target=$('[data-action="'+(action==='save'?'save':action==='track'?'job':'app')+'"][data-id="'+id+'"]');
 if(target)target.focus();else focusHeading();
});
$('.skip').onclick=e=>{e.preventDefault();$('#workspace').focus();window.scrollTo(0,0)};
window.addEventListener('hashchange',route);route();


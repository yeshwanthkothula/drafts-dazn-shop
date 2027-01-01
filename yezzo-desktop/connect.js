// Desktop profile. Keep the file and extracted text transient, storing only reviewed fields.
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const normalize=s=>s.trim().toLowerCase().replace(/\s+/g,' ');
const jobs=[];
const required=j=>[...new Set([...j.s,...j.m.split(',').map(v=>v.trim())].filter(Boolean))];
function scoreResume(){
 for(const j of jobs){
  j.n=0;delete j.hits;delete j.gaps;
  if(!data.resume)continue;
  const need=required(j),skills=data.resume.skills.map(normalize);
  j.hits=need.filter(s=>skills.includes(normalize(s)));
  j.gaps=need.filter(s=>!j.hits.includes(s)).join(', ')||'None';
  const title=normalize(data.resume.title).split(/[^a-z0-9]+/).filter(Boolean);
  const words=normalize(j.t).split(/[^a-z0-9]+/).filter(Boolean);
  const overlap=words.filter(w=>title.includes(w)).length/Math.max(1,words.length);
  j.n=Math.round(100*(data.resume.skills.length&&need.length?0.4*overlap+0.6*j.hits.length/Math.max(1,need.length):overlap));
 }
}
async function docText(buffer){
 const a=new Uint8Array(buffer),dv=new DataView(buffer),u16=i=>dv.getUint16(i,true),u32=i=>dv.getUint32(i,true);
 let end=a.length-22;
 while(end>=0&&end>a.length-66000&&u32(end)!==0x06054b50)end--;
 if(end<0||u32(end)!==0x06054b50)throw Error();
 let pos=u32(end+16);
 for(let i=0;i<u16(end+10);i++){
  if(u32(pos)!==0x02014b50)throw Error();
  const length=u16(pos+28),name=new TextDecoder().decode(a.slice(pos+46,pos+46+length));
  if(name==='word/document.xml'){
   const off=u32(pos+42),start=off+30+u16(off+26)+u16(off+28),method=u16(pos+10);
   if(![0,8].includes(method)||u32(pos+24)>8e6)throw Error();
   let stream=new Blob([a.slice(start,start+u32(pos+20))]).stream();
   if(method===8)stream=stream.pipeThrough(new DecompressionStream('deflate-raw'));
   const reader=stream.getReader(),chunks=[];let total=0;
   while(true){const {done,value}=await reader.read();if(done)break;if((total+=value.length)>8e6){await reader.cancel();throw Error()}chunks.push(value)}
   const xml=await new Blob(chunks).text();if(/<!DOCTYPE/i.test(xml))throw Error();
   const doc=new DOMParser().parseFromString(xml,'application/xml');
   return [...doc.getElementsByTagNameNS('*','p')].map(p=>p.textContent).join('\n');
  }
  pos+=46+length+u16(pos+30)+u16(pos+32);
 }
 throw Error();
}
function loadScript(src){
 return new Promise((resolve,reject)=>{const s=document.createElement('script');s.onload=resolve;s.onerror=reject;s.src=src;document.head.append(s)});
}
async function readFile(file){
 if(file.size>5*1024*1024)throw Error('Choose a file under 5 MB.');
 if(/\.txt$/i.test(file.name))return file.text();
 if(/\.docx$/i.test(file.name))return docText(await file.arrayBuffer());
 if(!/\.pdf$/i.test(file.name))throw Error('Use a PDF, DOCX or TXT file.');
 if(!window.pdfjsLib)await loadScript('pdf.js');
 pdfjsLib.GlobalWorkerOptions.workerSrc='pdf.worker.js';
 const pdf=await pdfjsLib.getDocument({data:await file.arrayBuffer(),isEvalSupported:false,stopAtErrors:true}).promise;
 try{
  let text='';
  for(let i=1;i<=Math.min(10,pdf.numPages);i++){
   const pg=await pdf.getPage(i),content=await pg.getTextContent();
   text+=content.items.map(x=>x.str+(x.hasEOL?'\n':' ')).join('')+'\n';
  }
  return text;
 }finally{await pdf.destroy()}
}
function detect(text){
 const t=normalize(text);
 const roles=[...new Set(jobs.map(j=>j.t).concat(['Senior Product Designer','Product Designer','UX Designer','Product Manager','Software Engineer','Frontend Developer','Data Analyst','Graphic Designer','UX Researcher','UI/UX Designer']))];
 const title=roles.sort((a,b)=>b.length-a.length).find(s=>t.includes(normalize(s)))||'';
 const skills=[...new Set([...jobs.flatMap(required),'Figma','User research','Prototyping','Sketch','Adobe XD','Illustrator','Photoshop','HTML','CSS','JavaScript','React','Python','SQL','Wireframing','Usability testing'])].filter(s=>t.includes(normalize(s)));
 return {title,skills};
}
function resumePage(){
 const r=data.resume;
 $('#content').innerHTML=`<section class="setup"><h1>Resume</h1><p>Compare your title and skills with the jobs you add.</p>
 <form class="panel" id="resumeForm"><h2>${r?'Update your resume':'Add your resume'}</h2><p>Upload a file or fill in the fields below. Review the details before saving.</p>
 <label class="drop" id="drop">${icon('resume')}<strong>Drop your resume here or choose a file</strong><small>Text-based PDF, DOCX or TXT · Up to 5 MB</small><input type="file" id="file" accept=".txt,.pdf,.docx"></label>
 <p role="status" id="result" class="note"></p>
 <label for="role">Target job title</label><input id="role" required maxlength="100" placeholder="Senior Product Designer" value="${esc(r?.title)}">
 <label for="skills">Skills, separated by commas</label><textarea rows="3" maxlength="2000" id="skills" placeholder="Figma, Design systems, User research">${esc(r?.skills.join(', '))}</textarea>
 <p class="note">Only your saved title and skills stay in this browser. Your file is processed locally. For scanned resumes, enter your details manually.</p>
 <div class="actions"><button class="primary" id="saveResume">Save and view matches ${icon('right')}</button>${r?'<button class="secondary" type="button" id="removeResume">Remove profile</button>':''}</div>
 </form></section>`;
 const msg=$('#result'),form=$('#resumeForm'),drop=$('#drop'),save=$('#saveResume');
 async function importFile(file){
  if(!file||save.disabled)return;
  msg.className='note';msg.textContent='Reading your resume…';save.disabled=true;
  try{
   const text=await readFile(file);if(!form.isConnected)return;
   if(!text.trim())throw Error('No readable text found. Enter your details below.');
   const fields=detect(text);
   $('#role').value=fields.title;$('#skills').value=fields.skills.join(', ');
   msg.textContent=file.name+' · '+fields.skills.length+' skills recognized. Check the title and skills before saving.';
  }catch(e){msg.className='note error';msg.textContent=/^(Choose a file|Use a PDF|No readable)/.test(e.message)?e.message:'Unable to read this file. Try a text-based PDF or enter your details below.'}
  finally{save.disabled=false}
 }
 drop.ondragover=e=>e.preventDefault();drop.ondrop=e=>{e.preventDefault();importFile(e.dataTransfer.files[0])};
 $('#file').onchange=e=>importFile(e.target.files[0]);
 form.onsubmit=e=>{
  e.preventDefault();const title=$('#role').value.trim();if(!title||save.disabled){msg.textContent='Enter a target job title.';$('#role').focus();return}
  data.resume={title,skills:[...new Set($('#skills').value.split(/[,;\n]/).map(s=>s.trim()).filter(Boolean))]};
  persist();sort='Best match';location.hash='jobs';toast('Updated your job matches');
 };
 if(r)$('#removeResume').onclick=()=>{delete data.resume;persist();render();$('#role').focus();toast('Resume removed')};
}

// Google Identity Services issues short-lived tokens. Never serialize mail or tokens.
const webClient=window.YEZZO_WEB_CLIENT_ID?.trim();
const mailState=(()=>{
 const scope='https://www.googleapis.com/auth/gmail.readonly';
 let failed=false,token='',messages=[],busy=false,notice='',expires,epoch=0,googleReady=false;
 const connected=()=>!!token;
 const repaint=()=>{
  const badge=$('nav [href="#gmail"]');
  if(badge){badge.querySelector('small')?.remove();badge.insertAdjacentHTML('beforeend',mailBadge())}
  if(page!=='gmail'){
   const input=$('.search input'),typing=input===document.activeElement;
   if(page!=='resume'){
    if((page==='dashboard'||page==='applied')&&!$('#record'))$('dialog').close();
    render();if(typing)$('.search input')?.focus();
   }
   return;
  }
  const active=document.activeElement.id;
  display();
  const next=document.getElementById(active||'missing');
  if(active&&['refresh','disconnect','connect'].includes(active))(next&&!next.disabled?next:$('#disconnect')||$('#connect'))?.focus();
 };
 function clear(){
  personal=false;epoch++;token='';messages=[];inbox.reset();failed=false;
  if(!$('#record')){$('dialog').close();$('#detail').replaceChildren();}$('#intro').replaceChildren();
  if(page==='applied'||page==='dashboard'){filter='All';query=''}
  if(page==='resume'){$('footer').textContent='Yezzo Desktop · Personal workspace · Version 8';document.body.classList.remove('connected')}clearTimeout(expires);busy=false;
 }
 async function read(){
  const current=++epoch;busy=true;notice='Looking for application updates…';repaint();
  async function api(path){
   const res=await fetch('https://gmail.googleapis.com/gmail/v1/users/me/messages'+path,{headers:{Authorization:'Bearer '+token},cache:'no-store',redirect:'error'});
   if(!res.ok)throw Error(String(res.status));
   return res.json();
  }
  try{
   const params=new URLSearchParams({
    q:'newer_than:90d -in:sent -in:drafts {subject:interview subject:application subject:"job offer" subject:"offer letter" subject:"next steps" subject:"take-home" subject:"applying" subject:"you applied" subject:"phone screen" subject:"assessment invitation" subject:"employment offer"}',
    maxResults:'200',fields:'nextPageToken,messages/id'
   });
   const batch=[];
   do{
    const list=await api('?'+params);
    if(epoch!==current)return;
    batch.push(...(list.messages||[]));
    if(!list.nextPageToken||batch.length>=200)break;
    params.set('pageToken',list.nextPageToken);
    params.set('maxResults',String(200-batch.length));
   }while(true);
   const items=[];
   for(let i=0;i<batch.length;i+=5){
    if(epoch!==current)return;
    const part=await Promise.all(batch.slice(i,i+5).map(async m=>{
     const meta=await api('/'+encodeURIComponent(m.id)+'?format=metadata&metadataHeaders=Subject&metadataHeaders=From&fields=id,threadId,internalDate,payload/headers');
     const get=name=>meta.payload?.headers?.find(h=>h.name.toLowerCase()===name)?.value||'';
     const time=Number(meta.internalDate);
     return {from:get('from'),subject:get('subject'),date:new Date(time).toLocaleDateString(),time,id:m.id,thread:meta.threadId};
    }));
    items.push(...part);
   }
   if(epoch!==current)return;
   messages=items;inbox.build(items);failed=false;
   const count=(n,word)=>n+' '+word+(n===1?'':'s');
   notice=count(inbox.apps().length,'application')+' · '+count(inbox.reviews(),'email')+' to review · '+count(items.length,'email')+' checked';
  }catch(e){
   if(epoch!==current)return;
   failed=true;if(e.message==='401'){clear();notice='Session expired. Connect Gmail again.'}
   else notice=e.message==='403'?'Google didn’t allow access. Please reconnect with an eligible account.':'Could not load Gmail. Check your connection and retry.';
  }finally{if(epoch===current)busy=false;repaint()}
 }
 function signIn(){
  const current=++epoch;
  const fail=()=>{if(current!==epoch)return;busy=false;notice='Sign-in didn’t finish. Allow pop-ups for Yezzo and try again.';repaint()};
  try{
   const oauth=google.accounts.oauth2;
   const client=oauth.initTokenClient({client_id:webClient,scope,include_granted_scopes:false,error_callback:fail,callback:r=>{
    if(current!==epoch)return;
    if(r.error||!r.access_token||!oauth.hasGrantedAllScopes(r,scope))return fail();
    token=r.access_token;filter='All';query='';expires=setTimeout(()=>{clear();notice='Session expired. Connect again to refresh.';repaint()},Math.max(1,Number(r.expires_in||3600)-30)*1000);
    read();
   }});
   client.requestAccessToken({prompt:'select_account'});
  }catch{fail()}
 }
 function display(){
  const configured=!!webClient && (location.protocol==='https:'||['localhost','127.0.0.1'].includes(location.hostname));
  const explanation='Yezzo needs read-only access to your Gmail inbox. It can’t send, edit or delete your emails.';
  const art=`<svg aria-hidden="true" viewBox="0 0 244 192" width="220" height="174">
   <circle cx="124" cy="94" r="84" fill="#c6e6d6"/><circle cx="189" cy="47" r="24" fill="#ffdc88"/>
   <path d="M39 83 112 26Q122 18 132 26L205 83V160H39Z" fill="#17644c"/>
   <rect x="57" y="42" width="130" height="104" rx="9" fill="white"/>
   <path d="M77 64h48m-48 13h77m-77 13h61" stroke="#92baa9" stroke-width="6" stroke-linecap="round"/>
   <path fill="#449e79" d="M39 82 122 131 205 82V157Q205 167 195 167H49Q39 167 39 157Z"/>
   <path fill="#23845f" d="M40 163 111 112Q122 104 133 112L204 163Q201 167 195 167H49Q43 167 40 163"/>
   <circle cx="188" cy="146" r="26" fill="#fff"/><circle cx="188" cy="146" r="21" fill="#0b6344"/><path d="m178 146 7 7 13-15" stroke="white" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
   <path d="M24 41v16M16 49h16m179 44h14m-7-7v14" stroke="#2c795d" stroke-width="4" stroke-linecap="round"/></svg>`;
  $('#content').innerHTML=`<section class="setup mailbox"><h1>Gmail</h1>
   ${token?`<section class="panel"><h2>Job emails</h2><p>Applied and Dashboard now use Gmail. Review the detected stages against the original messages.</p>
    <div class="actions"><a class="secondary" href="#applied">View applications</a><a class="secondary" href="#dashboard">Dashboard</a><button class="primary" id="refresh">Refresh</button><button class="secondary" id="disconnect">Disconnect Gmail</button></div>
    <p id="mailStatus" role="status" class="notice">${esc(notice)}</p>
    ${messages.map(m=>'<a target="_blank" rel="noopener noreferrer" class="mailrow" href="https://mail.google.com/mail/#all/'+encodeURIComponent(m.id)+'">'+esc(m.subject||'No subject')+'<small>'+esc(m.from)+' · '+esc(m.date)+' · Opens Gmail in a new tab</small></a>').join('')}</section>`:
   `<section class="panel invitation"><div class="mailart">${art}</div><div class="invitecopy"><h2>See your job emails in one place</h2>
   <p>Find application updates in your inbox. Your personal tracker stays separate.</p>
   <button class="primary" id="connect" aria-describedby="privacy">${icon('gmail')} Connect Gmail</button>
   <p class="note" id="privacy">${explanation}</p>
   <p role="status" id="mailStatus" class="notice">${esc(notice)}</p></div></section>`}
   <details class="privacy"><summary>How Yezzo uses your email</summary>
   <p>Yezzo searches the past 90 days for job-related subject lines and shows the sender, subject and date for up to 200 messages. It doesn’t download message bodies or attachments.</p>
   <p>Switch between Gmail and your personal tracker on the dashboard. Inferred stages and corrections stay in this tab. Disconnecting clears them and requests that Google revoke access.</p></details></section>`;
  if(token){
   $('#refresh').disabled=busy;$('#refresh').onclick=read;
   $('#disconnect').onclick=()=>{const previous=token;clear();notice='Disconnected from this tab.';repaint();try{google.accounts.oauth2.revoke(previous,()=>{})}catch{}};
   return;
  }
  const button=$('#connect'),msg=$('#mailStatus');
  const unavailable='Gmail connection is unavailable right now. You can still browse jobs or add your resume.';
  if(!configured){
   button.setAttribute('aria-disabled','true');button.setAttribute('aria-describedby','privacy mailStatus');
   msg.textContent=unavailable;msg.className='note error';
   return;
  }
  button.onclick=()=>{
   if(googleReady)signIn();
   else init();
  };
  async function init(){
   button.disabled=true;msg.textContent='Preparing Google sign-in…';
   try{
    if(!googleReady){await loadScript('https://accounts.google.com/gsi/client');googleReady=!!window.google?.accounts?.oauth2}
    if(!googleReady)throw Error();
    msg.textContent=notice;
   }catch{
    button.textContent='Retry Google sign-in';msg.textContent='Google sign-in couldn’t load. Check your connection and try again.';
   }finally{button.disabled=false}
  }
  init();
 }
 return {display,connected,items:()=>messages,busy:()=>busy,error:()=>failed,status:()=>notice};
})();
function mailBadge(){return mailState.connected()?'<small>Linked</small>':''}
function mailPage(){mailState.display()}

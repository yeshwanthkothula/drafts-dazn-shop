// Desktop profile. Keep the file and extracted text transient, storing only reviewed fields.
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const normalize=s=>s.trim().toLowerCase().replace(/\s+/g,' ');
const original=jobs.map(j=>j.n);
const required=j=>[...new Set([...j.s,...j.m.split(',').map(v=>v.trim())].filter(Boolean))];
function scoreResume(){
 for(const j of jobs){
  j.n=original[j.id];delete j.hits;delete j.gaps;
  if(!data.resume)continue;
  const need=required(j),skills=data.resume.skills.map(normalize);
  j.hits=need.filter(s=>skills.includes(normalize(s)));
  j.gaps=need.filter(s=>!j.hits.includes(s)).join(', ')||'None';
  const title=normalize(data.resume.title).split(/[^a-z0-9]+/).filter(Boolean);
  const words=normalize(j.t).split(/[^a-z0-9]+/).filter(Boolean);
  const overlap=words.filter(w=>title.includes(w)).length/words.length;
  j.n=Math.round(100*(data.resume.skills.length?0.4*overlap+0.6*j.hits.length/Math.max(1,need.length):overlap));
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
 const roles=[...new Set(jobs.map(j=>j.t).concat(['Product Manager','Software Engineer','Frontend Developer','Data Analyst','Graphic Designer','UX Researcher','UI/UX Designer']))];
 const title=roles.sort((a,b)=>b.length-a.length).find(s=>t.includes(normalize(s)))||'';
 const skills=[...new Set([...jobs.flatMap(required),'Sketch','Adobe XD','Illustrator','Photoshop','HTML','CSS','JavaScript','React','Python','SQL','Wireframing','Usability testing'])].filter(s=>t.includes(normalize(s)));
 return {title,skills};
}
function resumePage(){
 const r=data.resume;
 $('#content').innerHTML=`<section class="setup"><h1>Resume</h1><p>Personalize your matches across the 23 sample jobs.</p>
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
  e.preventDefault();const title=$('#role').value.trim();if(!title||save.disabled){$('#role').focus();return}
  data.resume={title,skills:[...new Set($('#skills').value.split(/[,;\n]/).map(s=>s.trim()).filter(Boolean))]};
  persist();sort='Best match';location.hash='jobs';toast('Updated your job matches');
 };
 if(r)$('#removeResume').onclick=()=>{delete data.resume;persist();render();toast('Sample matching restored')};
}

// Google Identity Services issues short-lived tokens. Never serialize mail or tokens.
const mailState=(()=>{
 const scope='https://www.googleapis.com/auth/gmail.readonly';
 let token='',messages=[],busy=false,notice='',expires,epoch=0,googleReady=false;
 const connected=()=>!!token;
 const repaint=()=>{if(page==='gmail')render()};
 function clear(){
  epoch++;token='';messages=[];clearTimeout(expires);busy=false;
 }
 async function read(){
  const current=++epoch;busy=true;notice='Looking for application updates…';repaint();
  async function api(path){
   const res=await fetch('https://gmail.googleapis.com/gmail/v1/users/me/messages'+path,{headers:{Authorization:'Bearer '+token},cache:'no-store',redirect:'error'});
   if(!res.ok)throw Error(String(res.status));
   return res.json();
  }
  try{
   const params=new URLSearchParams({q:'newer_than:90d {subject:interview subject:"your application" subject:"job offer" subject:"application received" subject:"next steps" subject:"take-home"}',maxResults:'15',fields:'messages/id'});
   const list=await api('?'+params);
   if(epoch!==current)return;
   const items=await Promise.all((list.messages||[]).map(async m=>{
    const meta=await api('/'+encodeURIComponent(m.id)+'?format=metadata&metadataHeaders=Subject&metadataHeaders=From&fields=id,internalDate,payload/headers');
    const get=name=>meta.payload?.headers?.find(h=>h.name.toLowerCase()===name)?.value||'';
    return {from:get('from'),subject:get('subject'),date:new Date(Number(meta.internalDate)).toLocaleDateString(),id:m.id};
   }));
   if(epoch!==current)return;
   messages=items;notice=items.length?'Recent job-related messages · Last 90 days':'No matching emails in the last 90 days.';
  }catch(e){
   if(epoch!==current)return;
   if(e.message==='401'){clear();notice='Session expired. Connect Gmail again.'}
   else notice=e.message==='403'?'Check Gmail API access, test users and the read-only permission in Google Cloud.':'Could not load Gmail. Check your connection and retry.';
  }finally{if(epoch===current)busy=false;repaint()}
 }
 function signIn(){
  const current=++epoch;
  const fail=()=>{if(current!==epoch)return;busy=false;notice='Sign-in did not finish. Allow pop-ups, check the authorized origin and use an approved Google test account.';repaint()};
  try{
   const oauth=google.accounts.oauth2;
   const client=oauth.initTokenClient({client_id:data.client,scope,include_granted_scopes:false,error_callback:fail,callback:r=>{
    if(current!==epoch)return;
    if(r.error||!r.access_token||!oauth.hasGrantedAllScopes(r,scope))return fail();
    token=r.access_token;expires=setTimeout(()=>{clear();notice='Session expired. Connect again to refresh.';repaint()},Math.max(1,Number(r.expires_in||3600)-30)*1000);
    read();
   }});
   client.requestAccessToken({prompt:'select_account'});
  }catch{fail()}
 }
 function display(){
  const origin=location.origin,valid=location.protocol==='https:'||['localhost','127.0.0.1'].includes(location.hostname);
  $('#content').innerHTML=`<section class="setup"><h1>Gmail</h1><p>Find application confirmations, interview invites and offers in one place.</p>
  <section class="panel"><h2>${token?'Job emails':'Connect Gmail'}</h2>
  <p>Google will ask for read-only access to your mailbox. Yezzo searches the last 90 days and displays up to 15 matching senders, subjects and dates. No messages are sent or changed.</p>
  <p class="note">Messages stay in this tab. They are separate from the sample application tracker.</p>
  <div class="actions">${token?'<button class="primary" id="refresh">Refresh</button><button class="secondary" id="disconnect">Disconnect</button>':data.client&&valid?'<button class="primary" id="connect">Connect with Google</button>':''}</div>
  <p class="notice" role="status" id="mailStatus">${esc(notice)}</p>
  ${messages.map(m=>'<a target="_blank" rel="noopener noreferrer" class="mailrow" href="https://mail.google.com/mail/#all/'+encodeURIComponent(m.id)+'">'+esc(m.subject||'No subject')+'<small>'+esc(m.from)+' · '+esc(m.date)+'</small></a>').join('')}
  ${token?'':`<details ${data.client&&valid?'':'open'}><summary>Google Cloud setup</summary>
  <ol><li>Go to <a href="https://console.cloud.google.com/auth/clients/create" target="_blank" rel="noopener noreferrer">Create OAuth client ↗</a>. Choose <b>Web application</b> and name it Yezzo Desktop.</li>
  <li>${valid?'Add this authorized JavaScript origin <code>'+esc(origin)+'</code>. Leave redirect URIs empty.':'Open the dashboard on localhost or HTTPS to use Google sign-in.'}</li>
  <li>Enable the <a href="https://console.cloud.google.com/apis/library/gmail.googleapis.com" target="_blank" rel="noopener noreferrer">Gmail API ↗</a> and add your address to <a target="_blank" rel="noopener noreferrer" href="https://console.cloud.google.com/auth/audience">Test users ↗</a> if the project is in testing.</li></ol>
  <form id="config"><label for="client">Web application client ID</label><input id="client" placeholder="…apps.googleusercontent.com" autocomplete="off" required value="${esc(data.client)}">
  <p class="note">Use the public web ID only. Never enter a client secret or password.</p><div class="actions"><button class="primary">Save client ID</button></div><p role="alert" class="error" id="configError"></p></form></details>`}
  </section></section>`;
  if(token){
   $('#refresh').disabled=busy;$('#refresh').onclick=read;
   $('#disconnect').onclick=()=>{const previous=token;clear();notice='Disconnected from this tab.';repaint();try{google.accounts.oauth2.revoke(previous,()=>{})}catch{}};
   return;
  }
  $('#config').onsubmit=e=>{
   e.preventDefault();const id=$('#client').value.replace(/\s+/g,'');
   if(!/^\d+-[a-z0-9_-]+\.apps\.googleusercontent\.com$/i.test(id)){$('#configError').textContent='Enter a public Google Web application client ID.';return}
   data.client=id;persist();notice='Client ID saved on this browser.';repaint();
  };
  const button=$('#connect');if(!button)return;
  const init=async()=>{
   button.disabled=true;button.textContent='Loading Google sign-in…';
   try{
    if(!googleReady){await loadScript('https://accounts.google.com/gsi/client');googleReady=!!window.google?.accounts?.oauth2}
    if(!googleReady)throw Error();
    button.textContent='Connect with Google';button.onclick=signIn;
   }catch{
    button.textContent='Retry loading Google';button.onclick=init;
    if(button.isConnected)$('#mailStatus').textContent='Google sign-in could not load. Check network access and content blockers.';
   }finally{button.disabled=false}
  };
  init();
 }
 return {display,connected};
})();
function mailBadge(){return '<small>'+(mailState.connected()?'Linked':data.client?'Connect':'Set up')+'</small>'}
function mailPage(){mailState.display()}

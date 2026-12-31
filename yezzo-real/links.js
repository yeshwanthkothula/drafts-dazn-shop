/* Buttons that really do it: LinkedIn, Gmail, Calendar, Maps, and a written email to paste */
(()=>{const q=encodeURIComponent,web=u=>{if(!/^https:\/\//.test(u))return;const a=document.createElement('a');a.href=u;a.target='_blank';a.rel='noopener noreferrer';document.body.append(a);a.click();a.remove()};
const gm=d=>d?.url||'https://mail.google.com/mail/u/0/#search/'+q((d?.t||'')+' newer_than:120d'),job=d=>d.t+' '+d.c;
const jobAt=d=>d.link||({Remotive:'https://www.google.com/search?q='+q(job(d)+' Remotive'),Jobicy:'https://www.google.com/search?q='+q(job(d)+' Jobicy')}[d.src]||'https://www.linkedin.com/jobs/search/?keywords='+q(job(d)));
const undo=$('#ub'),say0=say;window.say=(t,fn,name)=>{undo.textContent=name||'Undo';say0(t,fn)};
async function copy(t){try{await navigator.clipboard.writeText(t);return true}catch{const x=document.createElement('textarea');x.value=t;x.style.cssText='position:fixed;opacity:0';document.body.append(x);x.select();let ok=false;try{ok=document.execCommand('copy')}catch{}x.remove();return ok}}
const me=()=>document.querySelector('.pid .nm').textContent.trim(),role=d=>d.c.replace(/, answer .*/,''),end2=()=>'\n\nThank you,\n'+me();
/* short, polite, and only what is true */
const WRITE=[[/call/,()=>0],[/kind no/i,d=>{const o=A.find(x=>x.kind==='offer')||d;return[`Hi ${o.t} team,\n\nThank you for the offer for the ${role(o)} role, and for the time you gave me. I have accepted another role, so I have to say no this time.\n\nI hope we can work together one day.`,o]}],
[/follow/i,d=>[`Hi ${d.t} team,\n\nI applied for the ${role(d)} role a few days ago and I am still very interested. Is there any news you can share, or anything else you need from me?`]],
[/thank/i,d=>[`Hi ${d.t} team,\n\nThank you for your time on the ${role(d)} role. I enjoyed learning more about it, and I look forward to the next step.`]],
[/feedback/i,d=>[`Hi ${d.t} team,\n\nThank you for letting me know about the ${role(d)} role. If you have a minute, could you tell me one thing I could do better next time? It would help me a lot.`]],
[/reply/i,d=>[`Hi ${d.t} team,\n\nThank you for writing. I would be happy to talk about the ${role(d)} role. Could you share a few times that suit you? I will confirm one the same day.`]],
[/short email/i,d=>[d.call?`Hi ${d.t} team,\n\nThank you for the good news on the call. Could you please send the offer for the ${role(d)} role by email, so I can read it properly?`:`Hi ${d.t} team,\n\nI am sorry, I missed the last day to answer your offer for the ${role(d)} role. I am still interested. Is it still open?`]]];
/* calendar */
const z2=n=>String(n).padStart(2,'0'),utc=t=>{const d=new Date(+t);return `${d.getUTCFullYear()}${z2(d.getUTCMonth()+1)}${z2(d.getUTCDate())}T${z2(d.getUTCHours())}${z2(d.getUTCMinutes())}00Z`},spotOf=d=>d.pl&&!/^online$/i.test(d.pl[0])?d.pl[0]:'';
const about=d=>({t:`Interview with ${d.t}`,x:`${role(d)}.${spotOf(d)?'':' The link is in their email.'}`,w:spotOf(d)});
const gcal=d=>{const e=about(d);return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${q(e.t)}&dates=${utc(d.at)}/${utc(+d.at+36e5)}&details=${q(e.x)}&location=${q(e.w)}`};
const icsT=s=>s.replace(/\\/g,'\\\\').replace(/([,;])/g,'\\$1').replace(/\r?\n/g,'\\n'),ics=d=>{const e=about(d);return['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//YEZZO//EN','BEGIN:VEVENT',`UID:${+d.at}-${d.t.toLowerCase().replace(/\W/g,'')}@yezzo`,`DTSTAMP:${utc(Date.now())}`,`DTSTART:${utc(d.at)}`,`DTEND:${utc(+d.at+36e5)}`,`SUMMARY:${icsT(e.t)}`,`DESCRIPTION:${icsT(e.x)}`,`LOCATION:${icsT(e.w)}`,'BEGIN:VALARM','TRIGGER:-PT1H','ACTION:DISPLAY',`DESCRIPTION:${icsT(e.t)}`,'END:VALARM','END:VEVENT','END:VCALENDAR',''].join('\r\n')};
const dl=window.claude?.use?Promise.race([claude.use('downloads'),new Promise(r=>setTimeout(r,9e4,null))]).catch(()=>null):null;
async function file(d){const n=`Interview ${d.t.replace(/[^\p{L}\p{N} ._-]/gu,'')}.ics`,b=ics(d);if(dl){const x=await dl;if(!x)return say('We could not make the file here. Try Google Calendar.');try{await x.save({filename:n,data:b});say('Open the file, and it goes in your calendar.')}catch{say('The file was not saved. Try once more.')}return}const u=URL.createObjectURL(new Blob([b],{type:'text/calendar'})),a=document.createElement('a');a.href=u;a.download=n;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4e3);say('Open the file, and it goes in your calendar.')}
function cal(d){const a=$('#ask'),shutC=()=>a.classList.remove('on');a.firstElementChild.innerHTML=`<div class="nav"><span></span><b>Add to calendar</b><span></span></div><div class="opts"><button class="opt" data-c="g"><span>Google Calendar</span></button><button class="opt" data-c="a"><span>Apple Calendar</span></button><button class="opt" data-c="a"><span>Outlook</span></button></div>`;a.onclick=e=>{if(e.target===a)return shutC();const c=e.target.closest('[data-c]')?.dataset.c;if(!c)return;shutC();if(c==='g'){web(gcal(d));say('Google Calendar opens. Tap Save there.')}else file(d)};a.classList.add('on')}
/* runs before the picture of the button, so the browser knows he asked for it */
$('#ph').addEventListener('click',e=>{const b=e.target.closest('.sheet [data-a]');if(!b||b.classList.contains('busy'))return;const w=b.closest('.wrap'),d=w?.d,a=b.dataset.a,n=(b.querySelector('.a')||b).textContent.trim();if(!d)return;
if(a==='lkd'){e.stopPropagation();say('Opening LinkedIn. Easy Apply is there, if the company uses it.');return web('https://www.linkedin.com/jobs/search/?keywords='+q(job(d))+'&location=India')}
if(a==='save'){const on=!d.saved;setTimeout(()=>say(on?'Saved. It is in your Profile.':'Removed from saved.',on?()=>{tab(2);$('#svb').click()}:null,on?'See it':''),30)}
if(a==='open'){say('Opening '+(from(d)==='the company site'?d.c:from(d))+'.');return web(jobAt(d))}
if(a==='readoffer'||a==='copy2'||n==='Open the email'||n==='Open the assignment'){if(d.real||a==='copy2'){e.stopPropagation();say('Opening the email in Gmail.')}return web(gm(d))}
if(a!=='copy')return;
if(/Calendar/.test(n)){e.stopPropagation();return cal(d)}
if(/Maps/.test(n))return say('Opening Maps.'),web('https://www.google.com/maps/search/?api=1&query='+q(d.pl[1].replace(/^at the /,'')));
const f=WRITE.find(([r])=>r.test(n)&&r.source!=='call');if(!f)return;const[t,o]=f[1](d);copy(t+end2()).then(ok=>ok?say('Copied. Paste it in your reply.',()=>web(gm(o||d)),'Open Gmail'):say('We could not copy it here.'))},true);
window.YZ={web,gm,ics,gcal,jobAt}})();

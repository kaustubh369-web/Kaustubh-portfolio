"use strict";
const $ = s => document.querySelector(s);
const all = s => [...document.querySelectorAll(s)];
const data = portfolio;
const icon = name => '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + (icons[name] || icons.Orbit) + '</svg>';
const outside = ' target="_blank" rel="noopener noreferrer"';
const tags = items => '<div class="tags">'+items.map(item=>'<span>'+item+'</span>').join('')+'</div>';
const websiteLink = p => p.demo ? '<a class="btn" href="'+p.demo+'"'+outside+' aria-label="Visit website for '+p.title+'">'+icon('ExternalLink')+'Visit website</a>' : '';
const links = project => '<div class="actions">' + (project.repo?'<a class="btn" href="'+project.repo+'"'+outside+'>'+icon('FolderGit2')+(project.repoLabel||'View on GitHub')+'</a>':'') + websiteLink(project) + '</div>';
all('[data-icon]').forEach(i=>i.outerHTML=icon(i.dataset.icon));
all('[data-name]').forEach(el=>el.textContent=data.name);
all('[data-city]').forEach(el=>el.textContent=data.city);
$('h1').innerHTML=data.name.replace(' ','<br>')+'<span>.</span>';
$('#education').innerHTML=data.degree+' <em>at</em> '+data.college+' <b>·</b> '+data.years;
$('#college').textContent=data.fullCollege;
$('#bio').textContent=data.intro;
if(data.photo){
  const photo=$('#photo');
  photo.onload=()=>photo.hidden=false;
  photo.src=data.photo;
}
const socialLabels={github:'GitHub', linkedin:'LinkedIn',instagram:'Instagram', x:'X'};
all('.socials').forEach(group=>{
  for(const [id,url] of Object.entries(data.socials)){
    group.insertAdjacentHTML('beforeend','<a href="'+url+'"'+outside+' aria-label="'+socialLabels[id]+'" title="'+socialLabels[id]+'"><img width="21" height="21" alt="" src="'+id+'.svg"></a>');
  }
});
$('#email').href='mailto:'+data.email;
$('#email').innerHTML=icon('Mail')+data.email;
$('#phone').href='tel:'+data.phone.replace(/\s/g,'');
$('#phone').innerHTML=icon('Phone')+data.phone;
$('.skillGrid').innerHTML=data.skills.map(g=>'<article>'+icon(g.icon)+'<h3>'+g.title+'</h3>'+tags(g.items)+'</article>').join('');

function art(p){
  if(p.artwork==='space')return '<div class="art eclipse"></div>';
  if(p.artwork==='pulse')return '<div class="art pulse"><svg viewBox="0 0 500 150" aria-hidden="true"><path d="M0 83H126L143 69L158 83H198L215 106L240 16L261 135L286 64L297 83H346L358 70L370 83H500"/></svg></div>';
  return p.artwork?'<img class="art" src="'+p.artwork+'" alt="">':'';
}
$('.projectGrid').innerHTML=data.projects.map((p,i)=>'<article>'+art(p)+'<div class="projectInfo"><span class="meta">'+p.status+'</span><h3>'+p.title+'</h3><p>'+p.summary+'</p>'+tags(p.tools)+'<div class="actions projectActions"><button class="textBtn" data-project="'+i+'">'+icon('BookOpen')+'Project details</button>'+websiteLink(p)+'</div></div></article>').join('');
const dialog=$('dialog');
all('[data-project]').forEach(button=>button.onclick=()=>{
  const p=data.projects[button.dataset.project];
  $('#detail').innerHTML='<span class="meta">'+p.status+'</span><h3 id="detailTitle">'+p.title+'</h3><p>'+(p.detail||p.summary)+'</p>'+tags(p.tools)+links(p);
  dialog.showModal();
});
$('.close').onclick=()=>dialog.close();
dialog.onclick=e=>{if(e.target===dialog && !dialog.matches(':hover'))dialog.close()};

$('.milestones').innerHTML=data.achievements.map(a=>'<article>'+icon(a.icon)+'<div><span class="meta">'+a.type+'</span><h3>'+a.title+'</h3><p>'+a.description+'</p></div>'+(a.link?'<a class="btn" href="'+a.link+'"'+outside+'>'+a.label+'</a>':'')+'</article>').join('');
const topic=$('select');
$('.serviceGrid').innerHTML=data.services.map((s,i)=>{
  topic.add(new Option(s.title,s.title));
  return '<article>'+icon(s.icon)+'<h3>'+s.title+'</h3><p>'+s.description+'</p><a class="textBtn" href="#contact" data-service="'+i+'">'+icon('Mail')+'Discuss a project</a></article>';
}).join('');
all('[data-service]').forEach(link=>link.onclick=()=>{
  topic.value=data.services[link.dataset.service].title;
  topic.dispatchEvent(new Event('change'));
});
topic.onchange=()=>{$('textarea').placeholder=topic.selectedIndex>1?'Tell me about your business, the problem and your timeline.':'What would you like to discuss?'};

// Navigation, including the compact menu on small screens.
function menu(open){
  $('header').classList.toggle('opened',open);
  $('#menu').setAttribute('aria-expanded',String(open));
  $('#menu').innerHTML=icon(open?'X':'Menu');
}
$('#menu').onclick=e=>{
  e.stopPropagation();
  menu(!$('header').classList.contains('opened'));
};
document.addEventListener('click',()=>{if($('header').classList.contains('opened'))menu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
const sections=all('main section');
const navLinks=all('header nav a, .talk');
let current='';
function onScroll(){
  $('header').classList.toggle('scrolled',scrollY>45);
  const section=sections.filter(s=>s.getBoundingClientRect().top<=innerHeight*.38).pop() || sections[0];
  if(current===section.id)return;
  current=section.id;
  navLinks.forEach(a=>{
    a.classList.toggle('active',a.hash==='#'+current);
    if(a.classList.contains('active')) a.setAttribute('aria-current','location');
    else a.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll',onScroll,{passive:true});onScroll();

// Keep the attached PDF as a fallback. Check the hosted copy on entry.
// The local preview server instead reads the Desktop PDF on each request.
const local=['localhost','127.0.0.1','[::1]'].includes(location.hostname)||location.protocol==='file:';
let sourceBlob,checking=false;
async function refreshResume(){
  if(local||!data.resumeURL||checking)return;
  checking=true;
  try{
    const res=await fetch(data.resumeURL,{cache:'no-store',signal:AbortSignal.timeout(8500),referrerPolicy:'no-referrer'});
    if(!res.ok) return;
    const blob=await res.blob();
    if(await blob.slice(0,5).text()!=='%PDF-')return;
    const old=sourceBlob;
    sourceBlob=URL.createObjectURL(blob.slice(0,blob.size,'application/pdf'));
    all('.pdf').forEach(a=>a.href=sourceBlob);
    if(old)setTimeout(()=>URL.revokeObjectURL(old),60000);
  }catch{ /* The original PDF remains available offline. */ }
  finally{checking=false}
}
new IntersectionObserver(entries=>{if(entries[0].isIntersecting)refreshResume()},{rootMargin:'500px'}).observe($('#resume'));

// Web3Forms uses the visitor's email as Reply-To. Keep drafts on failure.
const form=$('#message'), note=$('.note'), draft=$('#draft'), submit=$('form button');
const message=form.elements.message;
const initialNote=note.textContent;
let edited=false;
form.oninput=()=>{
  edited=true;
  draft.hidden=true;
  draft.removeAttribute('href');
  message.setCustomValidity('');
  if(!submit.disabled)note.textContent=initialNote;
};
form.onsubmit=async e=>{
  e.preventDefault();
  if(submit.disabled)return;
  const payload=new FormData(form);
  if(payload.get('botcheck'))return;
  const body=payload.get('message').trim();
  if(!body){
    message.setCustomValidity('Please enter a message.');
    message.reportValidity();
    return;
  }
  const name=payload.get('name').trim();
  const subject='Portfolio • '+payload.get('topic')+' — '+name;
  payload.set('name',name);
  payload.set('message',body);
  payload.set('subject',subject);
  edited=false;
  submit.disabled=true;
  draft.hidden=true;
  note.textContent='Sending…';
  const controller=new AbortController();
  const timer=setTimeout(()=>controller.abort(),20000);
  try{
    const res=await fetch(form.action,{
      method:'POST',headers:{Accept:'application/json'},
      body:payload,signal:controller.signal
    });
    const result=await res.json();
    if(!res.ok||result.success!==true)throw Error();
    if(!edited){
      form.reset();
      topic.onchange();
      draft.removeAttribute('href');
    }
    note.textContent=edited?'Message sent. Your new edits haven’t been sent.':'Thanks! Your message was sent. I’ll reply by email.';
  }catch{
    note.textContent='Delivery couldn’t be confirmed. Please try again or send your message by email.';
    if(!edited){
      const text=body+'\n\n'+name+'\n'+payload.get('email');
      draft.href='mailto:'+data.email+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(text);
      draft.hidden=false;
    }
  }finally{
    clearTimeout(timer);
    submit.disabled=false;
  }
};

// Real six-face CSS die. Rotate from the previous orientation on each roll.
const faces=[[0,0],[0,90],[90,0],[-90,0],[0,-90],[0,180]];
const dots=[[5],[1,9],[1,5,9],[1,3,7,9],[1,3,5,7,9],[1,3,4,6,7,9]];
const cube=$('#cube');
cube.innerHTML=faces.map(([x,y],i)=>'<span class="face" style="transform:rotateX('+x+'deg) rotateY('+y+'deg) translateZ(var(--half))">'+dots[i].map(n=>'<i style="grid-area:'+Math.ceil(n/3)+' / '+((n-1)%3+1)+'"></i>').join('')+'</span>').join('');
let motion=!matchMedia('(prefers-reduced-motion: reduce)').matches;
let index=0,side=4,turn=0,busy=false;
function showFact(){
  const [q,a]=data.facts[index];
  $('#fact').innerHTML='<h3>'+q+'</h3><p>'+a+'</p>';
  if(motion)$('#fact').animate([{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'none'}],{duration:350});
}
function orient(){
  const [x,y]=faces[side];
  cube.style.transform='rotateX('+(turn*360-14)+'deg) rotateY('+(turn*360-20-y)+'deg) rotateX('+(-x)+'deg)';
}
function otherIndex(i,length){return (i+1+Math.floor(Math.random()*(length-1)))%length}
function roll(){
  if(busy)return;
  busy=true;side=otherIndex(side,6);turn++;orient();
  setTimeout(()=>{index=otherIndex(index,data.facts.length);showFact();busy=false},motion?760:0);
}
$('#die').onclick=roll;$('#roll').onclick=roll;orient();showFact();

// Subtle moving stars and a small rocky pointer with a fading ember trail.
for(const sky of all('.sky')){
  for(let n=0;n<95;n++){
    const s=document.createElement('i');
    s.style.cssText='left:'+Math.random()*100+'%;top:'+Math.random()*100+'%;animation-delay:-'+Math.random()*5+'s';
    sky.append(s);
  }
}
const canvas=$('#meteor'), ctx=canvas.getContext('2d');
let cursor=null,raf=0;
let trail=[];
function size(){
  const ratio=Math.min(devicePixelRatio,2);
  canvas.width=innerWidth*ratio;canvas.height=innerHeight*ratio;ctx.setTransform(ratio,0,0,ratio,0,0);
}
size();window.addEventListener('resize',size);
function draw(now){
  ctx.clearRect(0,0,innerWidth,innerHeight);
  trail=trail.filter(p=>now-p.t<240);
  trail.forEach((p,i)=>{
    const a=Math.max(0,1-(now-p.t)/240);
    ctx.beginPath();ctx.moveTo(p.x,p.y);
    const next=trail[i+1]||p;
    ctx.lineTo(next.x,next.y);ctx.lineCap='round';ctx.lineWidth=5*a;
    ctx.strokeStyle='rgba(255,113,38,'+a*.86+')';ctx.stroke();
    ctx.fillStyle='rgba(255,185,80,'+a+')';
    ctx.fillRect(p.x+p.dx*(1-a),p.y+p.dy*(1-a),2*a,2*a);
  });
  if(cursor){
    ctx.save();ctx.translate(cursor.x,cursor.y);ctx.rotate(cursor.angle);
    ctx.shadowColor='#ff6322';ctx.shadowBlur=9;
    ctx.beginPath();ctx.moveTo(6,0);
    for(let i=1;i<=8;i++){let r=[6,5,6,5,5,6,5,6][i-1];ctx.lineTo(r*Math.cos(i*.7854),r*Math.sin(i*.7854))}
    ctx.closePath();ctx.fillStyle='#fe8e43';ctx.fill();ctx.strokeStyle='#fff3cc';ctx.lineWidth=1.4;ctx.stroke();
    ctx.shadowBlur=0;ctx.fillStyle='#99421d';ctx.fillRect(-3,-2,3,3);ctx.fillRect(1,1,2,2);ctx.restore();
  }
  raf=trail.length?requestAnimationFrame(draw):0;
}
function resetCursor(){
  cursor=null;trail=[];document.documentElement.classList.remove('custom');
  ctx.clearRect(0,0,innerWidth,innerHeight)
}
window.addEventListener('pointermove',e=>{
  if(!motion||e.pointerType!=='mouse'||e.target.closest('input,textarea,select,dialog')||dialog.open){resetCursor();return}
  document.documentElement.classList.add('custom');
  const x=e.clientX,y=e.clientY;
  if(cursor&&Math.hypot(x-cursor.x,y-cursor.y)>90)trail=[];
  cursor={x,y,angle:(x+y)*.02};
  trail.push({x,y,t:performance.now(),dx:Math.random()*28-14,dy:Math.random()*28-14});
  if(!raf)raf=requestAnimationFrame(draw);
});
document.documentElement.addEventListener('pointerleave',resetCursor);
window.addEventListener('blur',resetCursor);
dialog.addEventListener('close',resetCursor);
function setMotion(){
  document.documentElement.classList.toggle('still',!motion);
  $('#motion').innerHTML=icon(motion?'Pause':'Play')+(motion?'Pause motion':'Play motion');
  resetCursor();
}
$('#motion').onclick=()=>{motion=!motion;setMotion()};setMotion();

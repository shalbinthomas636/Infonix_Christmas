document.body.classList.add('splash');

/* ---- Separated original inline script ---- */
const R='#b3202e',G='#1f6a48',Y='#f5b942',B='#8a5a38',W='#fff',S='#8fc3e0',K='#f2c6a0';
const c=(x,y,r,f,k='')=>`<circle class="${k}" cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`,
r=(x,y,w,h,f,k='')=>`<rect class="${k}" x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="${f}"/>`,
p=(d,f,k='')=>`<path class="${k}" d="${d}" fill="${f}"/>`,
l=(d,s,w=3)=>`<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round"/>`,
svg=(a,v='0 0 64 64')=>`<svg viewBox="${v}" aria-hidden="true">${a}</svg>`,
delay=(s,i)=>s.replace('/>',` style="animation-delay:${i*.28}s"/>`);
const tree=p('M32 8 50 30H42L56 50H8L22 30H14Z',G)+r(28,50,8,10,B)+[[30,22],[24,34],[40,36],[18,46],[32,44],[46,47]].map((a,i)=>delay(c(...a,3,i%2?R:Y,'po'),i)).join('')+delay(p('M32 1l3 6 6 1-5 4 2 6-6-3-6 3 2-6-5-4 6-1Z',Y,'po'),7);
const santa=c(32,26,11,K)+p('M20 23Q30 0 46 14L44 23Z',R)+c(47,15,4,W)+p('M21 28Q32 56 43 28Q32 36 21 28Z',W)+c(28,25,1.5,'#222')+c(36,25,1.5,'#222')+p('M16 60Q32 34 48 60Z',R);
const gift=r(12,28,40,30,R)+r(29,28,6,30,Y)+`<g class="sw">${r(9,20,46,10,G)+l('M32 20C18 2 12 20 32 20C52 20 46 2 32 20',Y)}</g>`;
const bell=x=>`<g class="sw">${l(`M${x} 6v10`,R)+p(`M${x-13} 44Q${x-9} 40 ${x-9} 28Q${x} 6 ${x+9} 28Q${x+9} 40 ${x+13} 44Z`,Y)+c(x,48,4,B)}</g>`;
const cam=r(8,20,48,32,R)+r(20,13,18,9,W)+c(32,36,12,W)+c(32,36,8,'#22404f')+c(35,33,2,W)+c(32,32,30,W,'fl');
const man=c(32,45,16,W)+c(32,22,11,W)+r(23,29,18,5,R)+r(36,32,5,13,G)+p('M21 15Q32-2 43 15Z',B)+c(28,20,1.6,'#222')+c(36,20,1.6,'#222')+p('M32 23l10 3-10 2Z','#ee8a3a')+l('M17 42 4 32M47 42 60 32',B,2)+c(32,42,2,B)+c(32,51,2,B);
const deer=c(32,36,14,B)+l('M24 24 14 8M18 15 8 14M40 24 50 8M46 15 56 14',B)+c(27,32,2,W)+c(37,32,2,W)+c(32,44,5,R,'bl');
const house=r(14,30,36,28,B)+p('M8 32 32 10 56 32Z',R)+l('M9 31 32 10 55 31',W,4)+r(20,38,10,10,Y,'bl')+r(37,40,9,18,G);
const A={
news:`<g transform="translate(-6 6) scale(.8)">${santa}</g>`+r(32,8,30,24,G,'po')+p('M42 13 55 20 42 27Z',W,'bl')+[8,20,32,44,56].map((x,i)=>delay(c(x,4,3,i%2?Y:R,'bl'),i)).join(''),
wish:r(4,6,56,52,B)+r(9,12,18,16,W)+r(36,10,18,18,'#ffe9a8')+r(11,36,18,16,'#f8cdd1')+`<g class="mv">${r(33,34,22,16,W)+l('M34 35l10 8 10-8',R,2)}</g>`+c(32,6,3,Y,'bl'),
cam, bells:bell(21)+bell(45)+l('M26 56h12M32 52v8',G),
frame:r(5,8,54,46,Y)+r(10,13,44,36,W)+`<g transform="translate(12 14) scale(.6)">${cam}</g>`+[5,32,59].map((x,i)=>delay(c(x,8,4,R,'bl'),i)).join(''),
fair:p('M32 4 60 28H4Z',R)+p('M32 4 40 28H24Z',W)+r(8,28,48,30,G)+[18,32,46].map(x=>c(x,42,5,K)+r(x-6,47,12,11,R)).join('')+[6,18,30,44,57,50].map((x,i)=>delay(r(x,6+i*4%18,3,6,i%2?Y:S,'bl'),i)).join(''),
snow:`<g class="sw">${l('M32 6v52M9 19l46 26M55 19 9 45M25 10l7 7 7-7M25 54l7-7 7 7',S,3)}</g>`,
elf:c(32,34,13,K)+p('M18 28Q30-6 52 16L46 28Z',G)+c(52,17,4,Y,'bl')+p('M19 32 8 26 20 42ZM45 32 56 26 44 42Z',K)+c(27,33,2,'#222')+c(37,33,2,'#222')+l('M26 40q6 5 12 0',R,2)+p('M18 60 32 46 46 60Z',R),
gift, shop:house+`<g transform="translate(38 34) scale(.4)">${gift}</g>`+c(20,18,3,W,'bl'),
clock:c(24,28,20,R)+c(24,28,15,W)+l('M24 28V17M24 28l8 4',G)+`<g transform="translate(26 24) scale(.6)">${tree}</g>`,
hands:c(32,32,30,'#ffe3b0','bl')+p('M32 38C8 22 22 6 32 18C42 6 56 22 32 38Z',R)+p('M2 46Q14 38 31 52V60Q14 60 2 56Z',K)+p('M62 46Q50 38 33 52V60Q50 60 62 56Z','#b9835f'),
tree, man, deer, house, santa:santa+`<g transform="translate(34 38) scale(.4)">${gift}</g>`,
wreath:l('M32 12a22 22 0 1 0 .1 0',G,10)+[[14,24],[50,24],[18,50],[46,50]].map(a=>c(...a,4,R,'bl')).join('')+p('M32 14 18 6v16ZM32 14l14-8v16Z',R),
fire:r(6,12,52,48,R)+r(2,8,60,8,B)+r(16,28,32,32,'#2b1a14')+p('M32 32Q48 50 38 58H26Q16 50 32 32Z',Y,'bl')+p('M32 44q9 10 0 14q-9-4 0-14Z',R),
scene:c(52,12,6,Y)+p('M0 46Q20 34 40 46T64 42V64H0Z',W)+[10,26].map(x=>p(`M${x} 18l11 30H${x-11}Z`,G)).join(''),
candle:r(25,26,14,32,R)+p('M32 6q11 14 0 18q-11-4 0-18Z',Y,'bl')+r(14,56,36,6,G),
sock:p('M22 12h20v28q0 20-22 20Q6 56 12 44l10-6Z',R)+r(19,6,26,11,W)+c(32,28,4,Y,'bl'),
star:p('M32 4l8 19 20 2-15 13 5 21-18-11-18 11 5-21L4 25l20-2Z',Y,'sw')};
const sleigh=(()=>{const d=x=>`<g transform="translate(${x} 4)">${p('M4 24q14-10 30 0l-3 7H8Z',B)+c(37,15,6,B)+l('M36 11 31 1M39 11 45 2M10 30 3 42M16 31l3 12M27 31l-3 11M31 29l10 9',B,2.5)+c(43,16,2.5,R,'bl')}</g>`;return l('M52 32 190 22',Y,1.5)+`<g transform="translate(14 -2) scale(.65)">${santa}</g>`+p('M6 30q2 18 22 18h28l4-20-14 10H26Z',R)+l('M8 54h50q10 0 10-8',Y)+d(76)+d(128)+[0,1,2,3].map(i=>delay(c(2+i*5,38+i*5,2,Y,'bl'),i)).join('')})();
const rdeer=(x,y,d)=>`<g transform="translate(${x} ${y})"><g class="hop" style="animation-delay:${d}s">${[[10,0],[18,.35],[44,.17],[52,.52]].map(([a,t])=>`<path class="leg" style="animation-delay:${d-t}s" d="M${a} 28l-3 13 3 12" fill="none" stroke="#5b3720" stroke-width="4" stroke-linecap="round"/>`).join('')}<ellipse cx="31" cy="26" rx="27" ry="12" fill="url(#fur)"/><path d="M48 24 60 2l12 2 6 8-12 3-8 17Z" fill="url(#fur)"/>${l('M62 3 54-14M57-7 47-10M66 3l7-17M71-8l9-2','#7a5534',2.5)+c(70,7,1.8,'#111')+c(78,12,3,R,'bl')+l('M48 18 58 32',R,3)}</g></g>`;
const rig=`<defs><linearGradient id="fur" x2="0" y2="1"><stop stop-color="#b9824f"/><stop offset="1" stop-color="#6b3f22"/></linearGradient><linearGradient id="red" x2="0" y2="1"><stop stop-color="#e0303f"/><stop offset="1" stop-color="#6e0c18"/></linearGradient></defs><g class="hop">${l('M95 285Q200 262 360 270',Y,2)}${rdeer(170,248,0)+rdeer(250,244,-.25)+rdeer(330,240,-.5)}<image class="nod" href="assets/images/image-04.webp" x="44" y="184" width="76" height="110"/><path d="M20 250q2 48 48 48h54q20-4 22-38-18 22-34 4-34 20-90-14Z" fill="url(#red)" stroke="#f5c46b" stroke-width="3"/>${l('M28 314h108q24-2 22-24M58 298v16M108 298v16',Y,5)+[0,1,2,3,4,5].map(i=>delay(c(14-i*14,290+i%3*9,4-i*.4,Y,'bl'),i)).join('')}</g>`;
document.getElementById('sl').innerHTML=svg(rig,'-70 160 490 170');
const office=r(54,46,100,74,'#c9d3dc')+p('M0 122Q80 108 200 122V140H0Z',W)+[0,1,2].flatMap(y=>[0,1,2,3].map(x=>delay(r(63+x*22,55+y*20,14,12,Y,'po'),6+x+y*4))).join('')+`<text x="104" y="43" text-anchor="middle" fill="#fff" font-size="11">Infonix</text>`+[0,1,2,3,4,5,6,7,8,9].map(i=>delay(c(56+i*10.7,48,3,i%2?R:'#4fd18f','po'),i+8)).join('')+`<g transform="translate(148 56) scale(1.05)">${tree}</g><g class="mv"><g transform="translate(18 -34) scale(.28)">${rig}</g></g><g transform="translate(14 88) scale(.7)">${santa}</g>`;
const q=['In web terms, what does the error code 404 mean when Santa’s wish-list page fails to load?','How do you write 25, the date of Christmas, in binary?','Santa must deliver the gift he loaded last before all others. Which data structure behaves this way?','Which HTTP method is normally used to send a new Christmas wish to a server?'];
const DEFQ=q;
const hi=(art,t,m)=>({art,t,m});
const D=[0,
hi('man','Hello, December','The snow has settled and the season has begun. Have a warm first day.'),hi('deer','Reindeer Dreams','May your day move as lightly as a reindeer over fresh snow.'),hi('house','The Warm Cottage','Wishing you a cosy corner and a bright window today.'),hi('wreath','A Circle of Cheer','May good things keep coming round to you.'),hi('fire','By the Fireside','Sending you warmth for a cool December day.'),hi('santa','Santa Peeks Inside','May a small, happy surprise find you today.'),hi('scene','Quiet Pines','Take a calm breath of winter air. Merry December.'),
hi('news','The First Whisper','Every beautiful celebration begins with a little magic. Join us as Infonix Solutions officially announces Winter Whispers 2026 through a special Christmas kickoff video.'),
hi('scene','A Little Christmas Magic','Merry Christmas wishes to you. May today sparkle quietly.'),
hi('wish','The Wall of Wishes','Christmas is a season of hopes, dreams, and beautiful wishes. Together, let’s decorate our reception and create a Christmas Wish Wall where everyone can share their wishes.'),
hi('cam','Red & White Radiance','Wear red and white, take a selfie inside the office and upload it to the website. Students: join the Christmas and technical quiz.'),
hi('bells','Jingle & Think','The red and white theme continues, with a Christmas and technical professional quiz.'),
hi('frame','Festive Frames','Wear red and white, take a festive selfie inside the office and upload it to the website. Then try the quiz.'),
hi('fair','The Christmas Carnival','Red and white continues with four activities.<br><br><b>Skill Guessing Game:</b> write your skills on paper; a colleague picks one and guesses whose it is.<br><b>Team Skill Showcase:</b> teams present their skills.<br><b>Employee Christmas Reel:</b> a reel of our people and the celebration.<br><b>Christmas + Technical Quiz:</b> for students.'),
hi('snow','Snowflakes & Smiles','May your day be as bright as sun on fresh snow.'),hi('elf','The Elf’s Little Secret','The elf says a kind word is the best-kept Christmas magic.'),hi('gift','Gifts of Happiness','Wishing you a day wrapped in happiness.'),hi('bells','Jingle All the Way','Ring in a cheerful day. Merry Christmas wishes!'),hi('shop','Santa’s Workshop','May your own work today feel a little magical.'),hi('clock','The Christmas Countdown','The tree is glowing and Christmas is drawing near.'),
hi('hands','Whispers of Kindness','Christmas is the season of love, compassion, and kindness. We plan to visit a nearby palliative care centre, spend meaningful time with the people there, and share happiness in every way we can.'),
hi('tree','The Tree of Togetherness','One tree, countless memories, and a shared Christmas spirit. Let’s come together to decorate our Christmas tree and make it shine.'),
hi('grand','The Grand Winter Finale','The moment we’ve all been waiting for! Join the Infonix Solutions family for our grand Winter Whispers 2026 Christmas celebration. A day filled with joy, togetherness, festive decorations, and unforgettable memories.<br><br><b>Celebration time: To Be Announced</b>'),
hi('candle','Christmas Eve Glow','May your evening be gentle and full of light.'),hi('star','Merry Christmas','Joy, peace and love to you and yours.'),hi('sock','Little Joys','May the sweetness of the season stay with you.'),hi('man','Snowman’s Smile','Share a smile today; it never melts.'),hi('house','Home for the Holidays','Wishing you restful moments with those you love.'),hi('deer','Homeward Reindeer','May you carry the season’s kindness onward.'),hi('wreath','Looking Ahead','Cheers to every good memory of this year.'),hi('star','A Bright Farewell','Goodbye, December. May the new year shine for you.')];
const IC={"1": "assets/images/image-05.webp", "2": "assets/images/image-06.webp", "3": "assets/images/image-07.webp", "4": "assets/images/image-08.webp", "5": "assets/images/image-09.webp", "6": "assets/images/image-10.webp", "7": "assets/images/image-11.webp", "8": "assets/images/image-12.webp", "9": "assets/images/image-11.webp", "10": "assets/images/image-13.webp", "11": "assets/images/image-14.webp", "12": "assets/images/image-15.webp", "13": "assets/images/image-16.webp", "14": "assets/images/image-17.webp", "15": "assets/images/image-18.webp", "16": "assets/images/image-19.webp", "17": "assets/images/image-20.webp", "18": "assets/images/image-21.webp", "19": "assets/images/image-22.webp", "20": "assets/images/image-23.webp", "21": "assets/images/image-24.webp", "22": "assets/images/image-25.webp", "23": "assets/images/image-26.webp", "24": "assets/images/image-27.webp", "25": "assets/images/image-28.webp", "26": "assets/images/image-29.webp", "27": "assets/images/image-30.webp", "28": "assets/images/image-07.webp", "29": "assets/images/image-31.webp", "30": "assets/images/image-32.webp", "31": "assets/images/image-33.webp"};
const art=n=>`<img src="${IC[n]}" alt="">`;
const g=document.getElementById('g'),now=new Date();
g.innerHTML=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map(d=>`<div class="w">${d}</div>`).join('')+'<div></div>'+D.slice(1).map((d,i)=>{const n=i+1,e=(n>=8&&n<=23&&!(n==9||n>14&&n<21));return `<button class="d${e?' ev':''}${n==23?' big':''}${now.getFullYear()==2026&&now.getMonth()==11&&now.getDate()==n?' today':''}" data-n="${n}" aria-label="December ${n}: ${d.t}"><b>${n}</b>${art(n)}<small>${d.t}</small></button>`}).join('')+`<button class="d fin" data-n="23">${art(22)}<span>Grand finale<br>23 December</span></button>`;
const EV=[8,10,11,12,13,14,21,22,23],QZ=[11,12,13,14],sel=['Selfies','Event photos and videos'];
const CATS={0:['General photographs','General videos','Behind the scenes','Employee group photographs','Decorations'],8:['Kickoff video','Kickoff photos','Announcement details'],10:['Reception decorations','Wish Wall photos','Wish Wall videos','Individual wishes'],11:sel,12:sel,13:sel,14:['Red & White selfies','Skill Guessing Game','Team Skill Showcase','Employee Christmas Reel','Quiz photographs'],21:['Visit photos and videos','Kindness activities','Important moments'],22:['Tree decoration','Behind the scenes','Final decorated tree'],23:['Celebration photographs','Celebration videos','Stage decoration','Christmas tree','Group photographs','Performances','Highlights and special moments','Final celebration reel','Announcements']};
let DB,AS,ADMIN=false,media=[],info={},quiz={},failed='';
const E=(t,o={},...k)=>{const e=Object.assign(document.createElement(t),o);e.append(...k.filter(Boolean));return e};
const ready=(async()=>{if(!window.claude){failed='Uploads and shared content work only in the published version on claude.ai.';return}
const u=await claude.use('user');DB=await claude.use('db');AS=await claude.use('assets');ADMIN=!!(await u?.canEdit());
if(!DB){failed='Sign in to claude.ai to see the shared celebration content.';return}
const watch=(name,fn)=>new Promise(done=>{setTimeout(done,10000);DB.collection(name).onSnapshot(s=>{fn(s.docs);paint();done()},()=>{failed='The celebration content could not be loaded.';done()})});
await Promise.all([watch('media',d=>media=d.map(x=>({...x.data(),key:x.id})).sort((a,b)=>a.ts-b.ts)),watch('info',d=>info=Object.fromEntries(d.map(x=>[x.id,x.data()]))),watch('quiz',d=>quiz=Object.fromEntries(d.map(x=>[x.id,x.data()])))])})();
const run=async(msg,fn)=>{msg.textContent='Saving…';try{await fn();msg.textContent='Saved.'}catch(e){msg.textContent='Not saved: '+(e.message||e.code)}};
function full(src){const all=[...document.querySelectorAll('#view .zoom img')].map(i=>i.getAttribute('src'));let i=all.indexOf(src);
const img=E('img',{src,alt:'Full screen photo'}),box=E('dialog',{className:'light'},img);
const step=k=>{i=(i+k+all.length)%all.length;img.src=all[i]},btn=(t,c,f)=>box.append(E('button',{textContent:t,className:c,onclick:f}));
btn('Close','cl',()=>box.close());if(all.length>1){btn('Previous','pv',()=>step(-1));btn('Next','nx',()=>step(1))}
box.onclick=e=>{if(e.target==box)box.close()};box.onkeydown=e=>{if(e.key=='ArrowLeft')step(-1);if(e.key=='ArrowRight')step(1)};
const leave=()=>box.close();addEventListener('hashchange',leave,{once:true});box.onclose=()=>{removeEventListener('hashchange',leave);box.remove()};document.body.append(box);box.showModal()}
function item(m){const box=E('figure');
if(m.asset){const src=window.__wwAssetUrl?window.__wwAssetUrl(m.asset):'/_blob/'+encodeURIComponent(m.asset);box.append(m.type=='video'?E('video',{src,controls:true,preload:'metadata'}):E('button',{className:'zoom',title:'View full screen',onclick:()=>full(src)},E('img',{src,alt:m.caption||m.cat,loading:'lazy'})))}
const cap=E('figcaption',{textContent:m.caption||''});box.append(cap);
if(ADMIN){const msg=E('small'),ed=E('button',{textContent:'Edit'}),del=E('button',{textContent:'Delete'});
ed.onclick=()=>{const i=E('input',{value:m.caption||''}),s=E('button',{textContent:'Save'});s.onclick=()=>run(msg,()=>DB.collection('media').doc(m.key).update({caption:i.value}));cap.replaceChildren(i,s)};
del.onclick=()=>{if(del.textContent=='Delete'){del.textContent='Confirm delete';return}run(msg,async()=>{await DB.collection('media').doc(m.key).delete();if(m.asset&&AS)await AS.delete(m.asset)})};
box.append(ed,del,msg)}return box}
function paint(){document.querySelectorAll('[data-list]').forEach(g=>{const[d,c]=g.dataset.list.split('|'),list=media.filter(m=>m.date==d&&m.cat==c),sig=JSON.stringify(list)+ADMIN;if(g.dataset.sig==sig)return;g.dataset.sig=sig;g.replaceChildren(...list.map(item));if(!list.length)g.append(E('small',{textContent:'Nothing shared yet.'}))});
document.querySelectorAll('[data-info]').forEach(p=>p.textContent=info['d'+p.dataset.info]?.text||'');
document.querySelectorAll('[data-quiz]').forEach(b=>{const n=b.dataset.quiz,z=quiz['d'+n]||{};b.replaceChildren(E('h4',{textContent:'Quiz question'}),E('p',{textContent:z.q||DEFQ[n-11]}),z.answer?E('p',{textContent:'Correct answer: '+z.answer}):'',z.winner?E('p',{textContent:'Winner: '+z.winner}):'')})}
function uploader(d,c){const f=E('input',{type:'file',multiple:true,accept:'image/jpeg,image/png,image/webp,image/gif,video/mp4,video/webm,video/quicktime'}),t=E('input',{placeholder:'Caption, name, wish or description'}),b=E('button',{textContent:'Add'}),msg=E('small');
b.onclick=async()=>{const files=[...f.files],caption=t.value.trim();if(!files.length&&!caption){msg.textContent='Choose a file or write some text.';return}
if(files.length&&!AS){msg.textContent='File uploads are not available to your account.';return}
b.disabled=true;await run(msg,async()=>{const base={date:d,cat:c,caption};if(!files.length)await DB.collection('media').add({...base,type:'text',ts:Date.now()});
for(const[i,file]of files.entries()){if(file.size>32*1048576)throw Error(file.name+' is over 32 MB');msg.textContent=`Uploading ${i+1} of ${files.length}…`;const a=await AS.upload(file);await DB.collection('media').add({...base,type:file.type.startsWith('video')?'video':'photo',asset:a.id,ts:Date.now()})}f.value=t.value=''});b.disabled=false};
return E('div',{className:'up'},f,t,b,msg)}
const go=(text,hash)=>{const b=E('button',{className:'see',textContent:text});b.onclick=()=>{close();location.hash=hash};return b};
async function panel(d,root){const wait=E('p',{textContent:'Loading shared content…'});root.append(E('h4',{textContent:label(d)}),wait);await ready;if(failed){wait.textContent=failed;return}wait.remove();
const p=E('p');p.dataset.info=d;root.append(p);if(QZ.includes(d)){const q=E('div',{className:'qz'});q.dataset.quiz=d;root.append(q)}
root.append(go('View uploads','uploads-'+d),ADMIN?go('Add uploads','add-'+d):'');paint()}
const label=d=>d?`${d} December 2026, ${D[d].t}`:'General celebration uploads';
async function quizForm(d){const id='d'+d,z=quiz[id]||{};let secret='';try{secret=(await DB.collection('answers').doc(id).get()).data()?.a||''}catch(e){}
const q=E('textarea',{value:z.q||DEFQ[d-11]}),a=E('input',{value:secret||z.answer||'',placeholder:'Correct answer (private until published)'}),w=E('input',{value:z.winner||'',placeholder:'Winner details'}),pub=E('input',{type:'checkbox',checked:!!z.answer}),b=E('button',{textContent:'Save quiz'}),m=E('small');
b.onclick=()=>run(m,async()=>{await DB.collection('answers').doc(id).set({a:a.value});await DB.collection('quiz').doc(id).set({q:q.value,winner:w.value,answer:pub.checked?a.value:''})});
return E('div',{className:'up'},q,a,w,E('label',{},pub,' Publish the answer'),b,m)}
const pop=document.getElementById('pop'),veil=document.getElementById('veil'),line=document.getElementById('line'),cv=document.getElementById('c'),x=cv.getContext('2d'),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
let W0,H0,src,trail,t0=0,dir=0,bits=[],timer;
function size(){W0=cv.width=innerWidth;H0=cv.height=innerHeight}size();addEventListener('resize',size);
const burst=(X,Y0,n)=>{for(let i=0;i<n;i++){const a=Math.random()*7,v=1+Math.random()*(n>80?9:5);bits.push({x:X,y:Y0,u:Math.cos(a)*v,v:Math.sin(a)*v,l:1,c:i%3?'#6dffc0':'#ffd477'})}};
function crystal(X,Y1){for(let i=0;i<(still?0:26);i++){const s=document.createElement('i');s.className='shard';s.style.left=X+'px';s.style.top=Y1+'px';document.body.append(s);const a=i/26*6.283,d=190+i%4*55;s.animate([{transform:`rotate(${a}rad) translateY(0) scale(.2)`,opacity:1},{transform:`rotate(${a}rad) translateY(${-d}px) scale(1.3)`,opacity:1,offset:.6},{transform:`rotate(${a+.5}rad) translateY(${-d-60}px) scale(0)`,opacity:0}],{duration:1300+i%5*160,easing:'cubic-bezier(.15,.7,.3,1)'}).onfinish=()=>s.remove()}}
function open(el){const n=+el.dataset.n,d=D[n],b=el.getBoundingClientRect();src=el;clearTimeout(timer);
const sx=b.x+b.width/2,sy=b.y+b.height/2,ex=W0/2,ey=H0/2,bend=sx<ex?-170:170;
line.innerHTML=`<path d="M${sx} ${sy}C${sx+bend} ${sy-120},${ex-bend} ${ey+160},${ex} ${ey}" fill="none" stroke="#a8ffd9" stroke-width="2.5" stroke-linecap="round"/>`;
trail=line.firstChild;for(const o of [18,-22]){const q2=trail.cloneNode();q2.setAttribute('class','vine');q2.style.translate=o/3+'px '+o+'px';line.append(q2)}const L=trail.getTotalLength();trail.style.strokeDasharray=L;trail.style.strokeDashoffset=L;t0=performance.now();dir=1;veil.classList.add('on');
timer=setTimeout(()=>{burst(ex,ey,n==23?220:110);crystal(ex,ey);pop.className=n==23?'f':'';
pop.innerHTML=`<button id="x">Close</button><p>${new Date(2026,11,n).toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long'})}</p>${n==23?svg(office,'0 0 220 140'):art(n)}<h3 id="h">${d.t.split(' ').map((w,i)=>`<span style="animation-delay:${.2+i*.14}s">${w}&nbsp;</span>`).join(' ')}</h3><div class="t"><p>${d.m}</p></div>`;
panel(n,pop.appendChild(E('div',{className:'cms'})));pop.offsetWidth;pop.classList.add('on');document.getElementById('x').onclick=close;document.getElementById('x').focus({preventScroll:true})},still?0:900)}
function close(){if(!src)return;clearTimeout(timer);pop.classList.remove('on');veil.classList.remove('on');dir=-1;t0=performance.now();src.focus({preventScroll:true});src=null}
g.onclick=e=>{const b=e.target.closest('.d');if(b&&EV.includes(+b.dataset.n))open(b)};veil.onclick=close;addEventListener('keydown',e=>{if(e.key=='Escape')close();});
addEventListener('pointermove',e=>{if(!still)document.getElementById('bg').style.transform=`translate(${(.5-e.clientX/W0)*14}px,${(.5-e.clientY/H0)*10}px)`});
const flakes=Array.from({length:innerWidth<600?70:150},(_,i)=>({x:Math.random()*innerWidth,y:Math.random()*innerHeight,z:i%3+1,p:Math.random()*7,gold:i%17==0}));
function dot(X,Y0,r,c,a){x.globalAlpha=a;x.fillStyle=c;x.beginPath();x.arc(X,Y0,r,0,7);x.fill()}
function loop(t){x.clearRect(0,0,W0,H0);
flakes.forEach(f=>{f.y+=f.gold?-.2:f.z*.35;f.x+=Math.sin(t/1400+f.p)*.25*f.z+.12;if(f.y>H0)f.y=-5;if(f.y<-6)f.y=H0;if(f.x>W0)f.x=0;
const s=f.z*1.1;if(f.z==3)dot(f.x,f.y,s*2,'#fff',.18);dot(f.x,f.y,f.gold?2:s,f.gold?'#ffd477':'#fff',f.gold?.5+.5*Math.sin(t/300+f.p):.8)});
if(trail&&dir){let k=Math.min(1,(t-t0)/(dir>0?900:600));if(dir<0)k=1-k;const L=trail.getTotalLength();trail.style.strokeDashoffset=L*(1-k);
const h=trail.getPointAtLength(L*k);dot(h.x,h.y,5,'#d8fff0',1);for(let i=0;i<7;i++){const m=trail.getPointAtLength(L*k*((t/1500+i/7)%1));dot(m.x+Math.sin(t/90+i)*5,m.y,2,'#6dffc0',.9)}
if(dir<0&&k<=0){line.innerHTML='';trail=null;dir=0}}
bits=bits.filter(b=>(b.l-=.018)>0);bits.forEach(b=>{b.x+=b.u*=.95;b.y+=b.v*=.95;dot(b.x,b.y,2.4,b.c,b.l)});x.globalAlpha=1;requestAnimationFrame(loop)}
if(!still)requestAnimationFrame(loop);
const left=Math.round((new Date(2026,11,23)-new Date().setHours(0,0,0,0))/864e5);
document.getElementById('days').textContent=left>1?left+' days to go':left==1?'Tomorrow!':left==0?'It’s today!':'What a celebration!';
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.04});
document.querySelectorAll('.rv').forEach(e=>io.observe(e));
const $=s=>document.querySelector(s);
$('.tl').innerHTML+=[[8,'8','The First Whisper','A special video announces our celebration.'],[10,'10','The Wall of Wishes','Reception gets decorated and wishes go up.'],[11,'11–14','Red & White celebrations','Selfies, quizzes and the Christmas carnival.'],[21,'21','Whispers of Kindness','A planned palliative care centre visit.'],[22,'22','The Tree of Togetherness','We decorate the tree together.'],[23,'23','The Grand Winter Finale','Our grand Christmas celebration.']].map(a=>`<li>${art(a[0])}<div><b>December ${a[1]}</b><h3>${a[2]}</h3><p>${a[3]}</p></div></li>`).join('');
$('.bento').innerHTML=[['selfie',11,'Festive Selfies','Dress in red and white and capture the moment inside the office.'],['quiz',12,'Christmas Quiz','Christmas meets technology. Students answer on paper, 11 to 14 December.'],['carn',14,'Skill Carnival','Skill guessing, team showcase and an employee reel.'],['wishc',10,'Wall of Wishes','Stick your hopes and wishes on the wall at reception.']].map(a=>`<article class="tile ${a[0]}">${art(a[1])}<h3>${a[2]}</h3><p>${a[3]}</p></article>`).join('');
document.querySelectorAll('.tile').forEach(t=>{t.onpointermove=e=>{const r=t.getBoundingClientRect();if(!still)t.style.transform=`perspective(700px) rotateY(${((e.clientX-r.x)/r.width-.5)*9}deg) rotateX(${(.5-(e.clientY-r.y)/r.height)*9}deg)`};t.onpointerleave=()=>t.style.transform=''});
$('.strip').innerHTML=[1,2,3,4,5,6,7,24,25,26,27,28,29,30,31].map((n,i)=>`<button class="mo" data-n="${n}">${art(n).replace('<img',`<img class="a${i%8}" style="animation-duration:${2+i*.23}s"`)}<b>${D[n].t}</b><small>${n} December</small></button>`).join('');
document.querySelectorAll('.mo').forEach(b=>b.disabled=true);document.querySelectorAll('.g .d').forEach(b=>{if(!EV.includes(+b.dataset.n))b.disabled=true});
const M='sbgwgbfgpbbwbsbbbhswgfpfsbfhbwp',AN={s:2,b:1,g:3,w:0,f:4,p:5,h:6};
document.querySelectorAll('.g .d[data-n]:not(.fin) img').forEach((m,i)=>{m.className='a'+({6:7,8:0,14:5,16:4,20:7,22:3}[i]??AN[M[i]]);m.style.animationDelay=-(i%7)*.4+'s'});
const person=(x,hair,top)=>`<g transform="translate(${x})">${p('M-32 190Q-34 105 0 105T32 190Z',top)+c(0,78,24,'#d9a47c')+p('M-25 80Q-28 48 0 50T25 80Q10 60-25 80Z',hair)+l('M-9 88q9 7 18 0','#7a3b2e',2)}</g>`;
$('#care').innerHTML=svg(c(150,100,95,'#ffd47755','bl')+person(85,'#e8e8e8','#8a6f5a')+person(215,'#2b1d18',G)+l('M105 140Q130 170 150 152M195 140Q170 170 150 152','#d9a47c',13)+p('M150 52c-25-17-11-35 0-21 11-14 25 4 0 21Z',R,'bl')+[40,70,120,185,240,265].map((x,i)=>delay(c(x,30+i*23%70,3,Y,'bl'),i)).join(''),'0 0 300 190');
$('#scene').innerHTML=svg(c(500,60,34,'#fdf3cf')+[40,130,260,370,560].map((x,i)=>delay(c(x,30+i*37%90,2,W,'bl'),i)).join('')+p('M0 330Q200 285 420 320T800 305V400H0Z','#eef4fa')+`<g class="off">${r(270,150,240,180,'#8b97a8')}<text x="390" y="140" text-anchor="middle" fill="#fff" font-size="24" font-family="Fraunces">Infonix</text></g>`+Array.from({length:15},(_,i)=>r(290+i%5*44,170+(i/5|0)*48,28,30,Y,'win')).join('')+l('M270 160q40 24 80 0t80 0t80 0',G,8)+Array.from({length:13},(_,i)=>c(270+i*20,i%4==2?160:171,5,i%2?R:Y,'win')).join('')+`<g class="xt" transform="translate(540 90) scale(4)">${tree}</g><g transform="translate(-5 150) scale(.65)"><g class="ride">${rig}</g></g>`,'0 0 800 400');
if(window.gsap&&!still){gsap.registerPlugin(ScrollTrigger,MotionPathPlugin);
const on=(el,v,x={})=>gsap.from(el,{...v,scrollTrigger:{trigger:el,start:'top 88%'},...x});
gsap.utils.toArray('.sec h2,.finale h2').forEach(e=>on(e,{opacity:0,y:30,letterSpacing:'.18em',duration:1.1}));
gsap.utils.toArray('.tl li').forEach((e,i)=>on(e,{opacity:0,x:i%2?60:-60,duration:.9}));
gsap.utils.toArray('.tile').forEach(e=>on(e,{opacity:0,duration:1}));
gsap.fromTo('.tl>i',{scaleY:0},{scaleY:1,ease:'none',scrollTrigger:{trigger:'.tl',start:'top 70%',end:'bottom 70%',scrub:true}});
gsap.timeline({scrollTrigger:{trigger:'#scene',start:'top 75%'}}).from('.ride',{motionPath:{path:[{x:-620,y:-170},{x:-420,y:-40},{x:-180,y:-90},{x:0,y:0}],curviness:1.5},duration:4.5,ease:'power2.out'},0).from('#scene .win',{opacity:.08,stagger:.09,duration:.5},2.5).from('#scene .xt',{filter:'brightness(.25)',duration:2},3.5)}
document.querySelectorAll('.jb').forEach(j=>{j.innerHTML=svg(A.bells);j.onclick=()=>{j.classList.remove('ring');j.offsetWidth;j.classList.add('ring');const a=new AudioContext();[0,.13,.26,.39].forEach((t,i)=>{const o=a.createOscillator(),v=a.createGain();o.frequency.value=i%2?2093:2637;v.gain.setValueAtTime(.12,a.currentTime+t);v.gain.exponentialRampToValueAtTime(.001,a.currentTime+t+.5);o.connect(v).connect(a.destination);o.start(a.currentTime+t);o.stop(a.currentTime+t+.5)});setTimeout(()=>a.close(),1200)}});
const hero=document.getElementById('home');
addEventListener('scroll',()=>{const t=Math.max(0,Math.min(1,(scrollY/hero.offsetHeight-.3)/.6));for(const e of hero.children){e.style.opacity=still?1:1-t}document.getElementById('sl').style.opacity=1-t;},{passive:true});
const V=document.getElementById('view');
async function route(){const m=location.hash.match(/^#(uploads|add)(?:-(\d+))?$/),was=document.body.classList.contains('viewing');document.body.classList.toggle('viewing',!!m);
if(!m){if(was){document.getElementById(location.hash.slice(1))?.scrollIntoView();window.ScrollTrigger?.refresh()}return}
close();scrollTo(0,0);const add=m[1]=='add',d=m[2]===undefined?null:+m[2];
if(add){V.replaceChildren(E('p',{textContent:'Loading…'}));await ready;if(location.hash!=m[0])return;if(failed||!ADMIN){V.replaceChildren(E('a',{href:'#home',textContent:'Back to home'}),E('p',{textContent:failed||'Only administrators can add uploads.'}));return}}
if(d===null||!CATS[d]){V.replaceChildren(E('a',{href:'#home',textContent:'Back to home'}),E('h2',{textContent:add?'Choose an event to add to':'Event uploads'}),E('div',{className:'evs'},...[...EV,0].map(n=>E('a',{href:'#'+m[1]+'-'+n},E('img',{src:IC[n||22],alt:''}),E('b',{textContent:n?D[n].t:'General celebration'}),E('span',{textContent:n?n+' December 2026':'All season'})))));return}
if(add){const body=E('div'),desc=E('textarea',{value:info['d'+d]?.text||'',placeholder:'Event description and details'}),save=E('button',{textContent:'Save description'}),msg=E('small');save.onclick=()=>run(msg,()=>DB.collection('info').doc('d'+d).set({text:desc.value}));
V.replaceChildren(E('a',{href:'#add',textContent:'Back to all events'}),E('h2',{textContent:'Add to '+(d?D[d].t:'General celebration')}),E('p',{textContent:d?d+' December 2026':'All season'}),go('View uploads','uploads-'+d),body);
if(d)body.append(E('div',{className:'up'},desc,save,msg));if(QZ.includes(d)){const f=await quizForm(d);body.append(E('h4',{textContent:'Quiz'}),f)}
for(const c of CATS[d])body.append(E('h4',{textContent:c}),uploader(d,c));return}
const body=E('div',{},E('p',{textContent:'Loading uploads…'}));V.replaceChildren(E('a',{href:'#uploads',textContent:'Back to all events'}),E('h2',{textContent:d?D[d].t:'General celebration'}),E('p',{textContent:d?d+' December 2026':'All season'}),body);
await ready;if(failed){body.textContent=failed;return}body.replaceChildren();if(ADMIN)body.before(go('Add uploads','add-'+d));
if(d){const p=E('p');p.dataset.info=d;body.append(p)}
if(QZ.includes(d)){const z=E('div',{className:'qz'});z.dataset.quiz=d;body.append(z)}
for(const c of CATS[d]){const g=E('div',{className:'gal'});g.dataset.list=d+'|'+c;body.append(E('h4',{textContent:c}),g)}paint()}
addEventListener('hashchange',route);route();
ready.then(()=>{if(ADMIN)document.querySelector('nav').append(E('a',{href:'#add',textContent:'Add uploads'}))});

/* ---- Separated original inline script ---- */
(()=>{const P={8:[2,2],10:[2,4],11:[2,5],12:[2,6],13:[3,0],14:[3,1],21:[4,1],22:[4,2],23:[4,3]},X=[22,171,323,475,628,780,931],Y=[[648,140],[790,150],[943,157]],hs=document.getElementById('hs');for(const n in P){const r=P[n][0]-2,c=P[n][1],b=document.createElement('button');b.className='hs';b.dataset.n=n;b.setAttribute('aria-label','Open December '+n);b.style.cssText='left:'+(X[c]-18)/10.66+'%;top:'+(Y[r][0]-487)/6.92+'%;width:'+150/10.66+'%;height:'+Y[r][1]/6.92+'%';b.onclick=()=>open(b);hs.append(b)}})();

/* ---- Separated original inline script ---- */
(function(){var i=document.getElementById('intro');if(!i)return;var c=['#ff5a5f','#ffd166','#4ade80','#60a5fa','#f472b6'],b=document.getElementById('ibulbs'),f=document.createDocumentFragment(),k;for(k=0;k<22;k++){var x=document.createElement('i');x.style.color=c[k%5];x.style.animationDelay=(k%6)*.3+'s';b.append(x)}for(k=0;k<26;k++){var s=document.createElement('span');s.className='sf';s.textContent='❄';s.style.cssText='left:'+Math.random()*100+'%;font-size:'+(8+Math.random()*13)+'px;animation-duration:'+(7+Math.random()*9)+'s;animation-delay:-'+Math.random()*12+'s';f.append(s)}i.prepend(f);function go(){i.classList.add('out');document.body.classList.remove('splash');try{sessionStorage.setItem('ww_intro','1')}catch(e){}setTimeout(function(){i.remove()},1000);document.removeEventListener('keydown',esc)}function esc(e){if(e.key==='Escape')go()}document.getElementById('igo').onclick=go;document.addEventListener('keydown',esc);try{document.getElementById('igo').focus({preventScroll:true})}catch(e){}})();
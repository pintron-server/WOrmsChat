const FB='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=';
const T={
ru:{sub:'Лобби и кланы Worms Armageddon • 15 стран',guest:'Гость',tick:'*** WOrmsCHat 2010 — Создавай кланы, вступай в команды и общайся в 15 странах! ***',gate:'🔒 Вход в WOrmsCHat',reg:'Регистрация',log:'Вход',ll:'Язык:',ln:'Никнейм (от 3 символов):',lp:'Пароль (от 4 символов):',lc:'Страна (15 базовых):',br:'Зарегистрироваться',bl:'Войти',ch:'🌍 Чаты и Кланы',clr:'Очистить',snd:'Отправить',ph:'Написать сообщение...',ph2:'👤 Профиль',nl:'Ник:',cl:'Страна:',kl:'Клан:',on:'● В сети',cb:'🛡️ Кланы / Вступить',hm:'🏠 Мой чат',out:'Выйти',ir:'В комнате:',cntl:'Бойцов:',cll:'Кланов:',dark:'🌙 Тёмная тема',light:'☀️ Светлая тема',mt:'🛡️ Кланы WOrmsCHat',nc:'➕ Создать новый клан',bc:'Создать клан',ac:'📋 Все кланы:',no:'Без клана',jn:'Вступить',ic:'Вы в клане',lv:'Покинуть',ds:'Распустить',ld:'Лидер',cc:'🛡️ Чат клана',q:Array.of('Го 1х1?','Создал хост!','Набор в клан!','GG!')},
en:{sub:'Worms Armageddon Lobby & Clans • 15 Countries',guest:'Guest',tick:'*** WOrmsCHat 2010 — Create clans, join squads and chat across 15 countries! ***',gate:'🔒 WOrmsCHat Access',reg:'Register',log:'Login',ll:'Language:',ln:'Nickname (3+ chars):',lp:'Password (4+ chars):',lc:'Country (15 base):',br:'Create Account',bl:'Sign In',ch:'🌍 Chats & Clans',clr:'Clear',snd:'Send',ph:'Type a message...',ph2:'👤 Profile',nl:'Nick:',cl:'Country:',kl:'Clan:',on:'● Online',cb:'🛡️ Clans / Join',hm:'🏠 My Chat',out:'Logout',ir:'In room:',cntl:'Players:',cll:'Clans:',dark:'🌙 Dark Theme',light:'☀️ Light Theme',mt:'🛡️ WOrmsCHat Clans',nc:'➕ Create New Clan',bc:'Create Clan',ac:'📋 Server Clans:',no:'No clan',jn:'Join',ic:'Joined',lv:'Leave',ds:'Disband',ld:'Leader',cc:'🛡️ Clan Chat',q:Array.of('1v1?','Host is up!','Clan recruiting!','GG!')}
};
const C=Array.of(
{id:'ru',ru:'Россия',en:'Russia',f:'🇷🇺',b:'Ivan_Bazooka',g:'Привет! Кто пойдёт 1х1?'},
{id:'by',ru:'Беларусь',en:'Belarus',f:'🇧🇾',b:'Minsk_Worm',g:'Здарова землякам!'},
{id:'kz',ru:'Казахстан',en:'Kazakhstan',f:'🇰🇿',b:'Almaty_Rope',g:'Салем! Ищу соперника.'},
{id:'ua',ru:'Украина',en:'Ukraine',f:'🇺🇦',b:'Kiev_Ninja',g:'Привіт! Хто в Shoppa?'},
{id:'pl',ru:'Польша',en:'Poland',f:'🇵🇱',b:'Polska_WA',g:'Cześć! Kto gra?'},
{id:'de',ru:'Германия',en:'Germany',f:'🇩🇪',b:'Berlin_Tank',g:'Hallo! Lust auf Match?'},
{id:'gb',ru:'Великобритания',en:'United Kingdom',f:'🇬🇧',b:'Team17_Fan',g:'Cheers! Hosting BnG.'},
{id:'us',ru:'США',en:'USA',f:'🇺🇸',b:'US_Grenade',g:'Hey! Roper lobby up.'},
{id:'fr',ru:'Франция',en:'France',f:'🇫🇷',b:'Paris_Sheep',g:'Salut! Qui joue ?'},
{id:'es',ru:'Испания',en:'Spain',f:'🇪🇸',b:'Madrid_Worm',g:'¡Hola! ¿Partida?'},
{id:'it',ru:'Италия',en:'Italy',f:'🇮🇹',b:'Roma_Banana',g:'Ciao a tutti!'},
{id:'br',ru:'Бразилия',en:'Brazil',f:'🇧🇷',b:'Rio_Roper',g:'E aí galera!'},
{id:'tr',ru:'Турция',en:'Turkey',f:'🇹🇷',b:'Istanbul_WA',g:'Selam! Oda kurdum.'},
{id:'cz',ru:'Чехия',en:'Czechia',f:'🇨🇿',b:'Praha_Worm',g:'Ahoj! Kdo dá hru?'},
{id:'fi',ru:'Финляндия',en:'Finland',f:'🇫🇮',b:'Suomi_Nuke',g:'Moi! Kuka pelaa?'}
);
const UK='wc8_u',SK='wc8_s',MK='wc8_m',CK='wc8_c',LK='wc8_l',TK='wc8_t';
let users=JSON.parse(localStorage.getItem(UK)||'null')||new Array();
let me=JSON.parse(localStorage.getItem(SK)||'null');
let db=JSON.parse(localStorage.getItem(MK)||'{}');
let clans=JSON.parse(localStorage.getItem(CK)||'null');
let lang=localStorage.getItem(LK)||'ru';
let theme=localStorage.getItem(TK)||'light';
let room='ru';

Array.of('img1','img2','img3','img4').forEach(id=>{const e=document.getElementById(id);if(e)e.onerror=()=>{e.onerror=null;e.src=FB;};});
function gC(id){return C.find(x=>x.id===id)||C.at(0);}
function initData(){
if(!clans||!clans.length){
clans=Array.of({id:'t17',name:'Team17 Veterans',tag:'T17',icon:'💣',desc:'Ropers & BnG',leader:'Team17_Fan',members:Array.of('Team17_Fan')},{id:'rope',name:'Ninja Ropers',tag:'ROPE',icon:'🪢',desc:'Shoppa Masters',leader:'Almaty_Rope',members:Array.of('Almaty_Rope')});
localStorage.setItem(CK,JSON.stringify(clans));
}
if(!db.global)db.global=Array.of({s:1,t:'#WormNET-Global',tm:'12:00'});
C.forEach(c=>{if(!Reflect.get(db,c.id))Reflect.set(db,c.id,Array.of({s:1,t:c.f+' '+c.ru+' / '+c.en,tm:'12:00'},{a:c.f+' '+c.b,t:c.g,tm:'12:05'}));});
clans.forEach(cl=>{const k='clan_'+cl.id;if(!Reflect.get(db,k))Reflect.set(db,k,Array.of({s:1,t:cl.icon+' '+cl.name,tm:'12:00'}));});
localStorage.setItem(MK,JSON.stringify(db));
}
function save(){localStorage.setItem(UK,JSON.stringify(users));localStorage.setItem(CK,JSON.stringify(clans));localStorage.setItem(MK,JSON.stringify(db));if(me)localStorage.setItem(SK,JSON.stringify(me));cnt.textContent=String(Math.max(1,users.length)).padStart(4,'0');clansCnt.textContent=String(clans.length).padStart(2,'0');}
function myCl(){return me&&me.clanId?clans.find(c=>c.id===me.clanId):null;}
function fNick(u){const cl=u.clanId?clans.find(c=>c.id===u.clanId):null;return (cl?cl.icon+'('+cl.tag+') ':'')+u.nick;}
function now(){return new Date().toLocaleTimeString('ru-RU',{hour:'2-digit',minute:'2-digit'});}
function setTheme(th){theme=th;localStorage.setItem(TK,theme);document.body.classList.toggle('dark',theme==='dark');themeBtn.textContent=theme==='dark'?Reflect.get(T,lang).light:Reflect.get(T,lang).dark;}
themeBtn.onclick=()=>setTheme(theme==='dark'?'light':'dark');
function setLang(l){
lang=l;localStorage.setItem(LK,lang);langTop.value=lang;rLang.value=lang;
const t=Reflect.get(T,lang);
subTxt.textContent=t.sub;ticker.textContent=t.tick;gateTxt.textContent=t.gate;tReg.textContent=t.reg;tLog.textContent=t.log;
lLang.textContent=t.ll;lNick.textContent=t.ln;lPass.textContent=t.lp;lCountry.textContent=t.lc;bReg.textContent=t.br;
lNick2.textContent=t.ln;lPass2.textContent=t.lp;bLog.textContent=t.bl;cHead.textContent=t.ch;clrBtn.textContent=t.clr;
msgInp.placeholder=t.ph;bSend.textContent=t.snd;pHead.textContent=t.ph2;pNL.textContent=t.nl;pCL.textContent=t.cl;
pKL.textContent=t.kl;onTxt.textContent=t.on;clansBtn.textContent=t.cb;homeBtn.textContent=t.hm;outBtn.textContent=t.out;
inRm.textContent=t.ir;cntL.textContent=t.cntl;clL.textContent=t.cll;mTitle.textContent=t.mt;ncTitle.textContent=t.nc;
bCreate.textContent=t.bc;acTitle.textContent=t.ac;themeBtn.textContent=theme==='dark'?t.light:t.dark;
if(!me)badge.textContent=t.guest;
const cur=rCountry.value||'ru';rCountry.textContent='';
C.forEach(c=>{const o=document.createElement('option');o.value=c.id;o.textContent=c.f+' '+Reflect.get(c,lang);rCountry.appendChild(o);});
rCountry.value=cur;
quick.textContent='';
t.q.forEach(txt=>{const b=document.createElement('button');b.type='button';b.className='btn';b.textContent=txt;b.onclick=()=>say(txt);quick.appendChild(b);});
if(me){refProf();drawRooms();drawMsgs();}
}
langTop.onchange=()=>setLang(langTop.value);
rLang.onchange=()=>setLang(rLang.value);
tReg.onclick=()=>{tReg.classList.add('on');tLog.classList.remove('on');fReg.style.display='flex';fLog.style.display='none';};
tLog.onclick=()=>{tLog.classList.add('on');tReg.classList.remove('on');fLog.style.display='flex';fReg.style.display='none';};
fReg.onsubmit=e=>{
e.preventDefault();eReg.style.display='none';
const nick=rNick.value.trim(),pass=rPass.value,country=rCountry.value;
if(nick.length<3||pass.length<4){eReg.textContent='Min 3 / 4';eReg.style.display='block';return;}
if(users.some(u=>u.nick.toLowerCase()===nick.toLowerCase())){eReg.textContent='Taken!';eReg.style.display='block';return;}
me={nick,pass,country,clanId:null};users.push(me);room=me.country;
Reflect.get(db,room).push({s:1,t:nick+' -> '+room.toUpperCase(),tm:now()});save();openChat();
};
fLog.onsubmit=e=>{
e.preventDefault();eLog.style.display='none';
const f=users.find(u=>u.nick.toLowerCase()===lNick.value.trim().toLowerCase()&&u.pass===lPass.value);
if(!f){eLog.textContent='Error!';eLog.style.display='block';return;}
me=f;localStorage.setItem(SK,JSON.stringify(me));room=me.country;openChat();
};
function refProf(){const c=gC(me.country),cl=myCl(),fn=fNick(me);badge.textContent=c.f+' '+fn;pNick.textContent=fn;pCountry.textContent=c.f+' '+Reflect.get(c,lang);pClan.textContent=cl?cl.icon+' '+cl.name+' ('+cl.tag+')':Reflect.get(T,lang).no;}
function openChat(){authBox.style.display='none';chatBox.style.display='grid';refProf();drawRooms();drawMsgs();}
function addBtn(id,lbl,n){const b=document.createElement('button');b.type='button';b.className='rbtn'+(room===id?' on':'');const s1=document.createElement('span');s1.textContent=lbl;const s2=document.createElement('span');s2.textContent='('+n+')';b.append(s1,s2);b.onclick=()=>{room=id;drawRooms();drawMsgs();};rooms.appendChild(b);}
function drawRooms(){
rooms.textContent='';const cl=myCl();
if(cl){const cid='clan_'+cl.id;if(!Reflect.get(db,cid))Reflect.set(db,cid,Array.of({s:1,t:cl.name,tm:now()}));addBtn(cid,cl.icon+' '+Reflect.get(T,lang).cc,Reflect.get(db,cid).length);}
addBtn('global','🌐 Global',db.global.length);
C.forEach(c=>addBtn(c.id,c.f+' '+Reflect.get(c,lang)+(me.country===c.id?' ★':''),Reflect.get(db,c.id).length));
}
function appendMsgEl(m){
const d=document.createElement('div');d.className='msg'+(m.s?' sys':'');
if(m.s){d.textContent='('+m.tm+') '+m.t;}else{const h=document.createElement('div');h.style.color='var(--author)';h.style.fontWeight='bold';h.textContent=m.a+' ('+m.tm+')';const tx=document.createElement('div');tx.textContent=m.t;d.append(h,tx);}
msgs.appendChild(d);
}
function drawMsgs(){
const c=C.find(x=>x.id===room),cl=room.startsWith('clan_')?clans.find(x=>'clan_'+x.id===room):null;
rTitle.textContent=cl?cl.icon+' '+cl.name+' ('+cl.tag+')':(c?c.f+' '+Reflect.get(c,lang):'🌐 Global');
msgs.textContent='';
(Reflect.get(db,room)||new Array()).forEach(appendMsgEl);
msgs.scrollTop=msgs.scrollHeight;
const uc=gC(me.country);onlineList.textContent='';
const u1=document.createElement('div');u1.textContent='🟢 '+uc.f+' '+fNick(me);onlineList.appendChild(u1);
if(c){const u2=document.createElement('div');u2.textContent='🟢 '+c.f+' '+c.b;onlineList.appendChild(u2);}
}
function say(txt){
const t=String(txt||'').trim();if(!t||!me)return;
const uc=gC(me.country);
const msgObj={a:uc.f+' '+fNick(me),t:t,tm:now()};
if(!Reflect.get(db,room))Reflect.set(db,room,new Array());
Reflect.get(db,room).push(msgObj);
appendMsgEl(msgObj);
msgs.scrollTop=msgs.scrollHeight;
save();drawRooms();
}
bSend.onclick=()=>{say(msgInp.value);msgInp.value='';msgInp.focus();};
msgInp.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();say(msgInp.value);msgInp.value='';}};
function joinClan(cid){
if(me.clanId){const old=myCl();if(old)old.members=old.members.filter(m=>m!==me.nick);}
const tg=clans.find(x=>x.id===cid);if(!tg)return;
if(!tg.members.includes(me.nick))tg.members.push(me.nick);
me.clanId=tg.id;const u=users.find(x=>x.nick===me.nick);if(u)u.clanId=tg.id;
const rid='clan_'+tg.id;if(!Reflect.get(db,rid))Reflect.set(db,rid,Array.of({s:1,t:tg.name,tm:now()}));
Reflect.get(db,rid).push({s:1,t:me.nick+' +',tm:now()});room=rid;save();refProf();drawRooms();drawMsgs();clanModal.style.display='none';
}
function leaveClan(){
const cl=myCl();if(!cl)return;
if(cl.leader===me.nick){users.forEach(u=>{if(u.clanId===cl.id)u.clanId=null;});clans=clans.filter(x=>x.id!==cl.id);Reflect.deleteProperty(db,'clan_'+cl.id);}
else{cl.members=cl.members.filter(m=>m!==me.nick);}
me.clanId=null;const u=users.find(x=>x.nick===me.nick);if(u)u.clanId=null;if(room.startsWith('clan_'))room=me.country;save();refProf();drawRooms();drawMsgs();drawModal();
}
function drawModal(){
const t=Reflect.get(T,lang),cl=myCl();myClanPanel.textContent='';
if(cl){const i=document.createElement('div');i.style.marginBottom='6px';i.textContent=cl.icon+' '+cl.name+' ('+cl.tag+') — '+t.ld+': '+cl.leader;const b=document.createElement('button');b.type='button';b.className='btn red';b.textContent=cl.leader===me.nick?t.ds:t.lv;b.onclick=leaveClan;myClanPanel.append(i,b);}
else{myClanPanel.textContent=t.no;}
clansList.textContent='';
clans.forEach(c=>{
const r=document.createElement('div');r.className='citem';const l=document.createElement('div');
const st=document.createElement('strong');st.textContent=c.icon+' '+c.name+' ('+c.tag+')';
const sb=document.createElement('div');sb.style.fontSize='12px';sb.textContent=(c.desc||'')+' • '+t.ld+': '+c.leader;
l.append(st,sb);r.appendChild(l);
if(me.clanId===c.id){const sp=document.createElement('span');sp.textContent='✔ '+t.ic;r.appendChild(sp);}
else{const jb=document.createElement('button');jb.type='button';jb.className='btn gold';jb.textContent=t.jn;jb.onclick=()=>joinClan(c.id);r.appendChild(jb);}
clansList.appendChild(r);
});
}
clansBtn.onclick=()=>{drawModal();clanModal.style.display='flex';};
closeModal.onclick=()=>{clanModal.style.display='none';};
createClanForm.onsubmit=e=>{
e.preventDefault();const nm=cName.value.trim(),tg=cTag.value.trim().toUpperCase();
if(nm.length<3||tg.length<2)return;
const id='c_'+Date.now();clans.push({id,name:nm,tag:tg,icon:cIcon.value,desc:cDesc.value.trim(),leader:me.nick,members:new Array()});
cName.value='';cTag.value='';cDesc.value='';joinClan(id);
};
homeBtn.onclick=()=>{room=me.country;drawRooms();drawMsgs();};
clrBtn.onclick=()=>{Reflect.set(db,room,Array.of({s:1,t:'---',tm:now()}));save();drawRooms();drawMsgs();};
outBtn.onclick=()=>{localStorage.removeItem(SK);me=null;chatBox.style.display='none';authBox.style.display='flex';badge.textContent=Reflect.get(T,lang).guest;};
initData();save();setTheme(theme);setLang(lang);if(me){room=me.country;openChat();}

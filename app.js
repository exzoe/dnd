'use strict'
const $=s=>document.querySelector(s), app=$('#app'), modal=$('#modal')
const esc=v=>String(v??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'","&#39;")
const paths={
home:'M3 4H10V11H3Z M14 4H21V8H14Z M3 15H10V20H3Z M14 12H21V20H14Z',
users:'M15 21V19Q15 15 9 15T3 19V21 M13 7A4 4 0 1 1 5 7A4 4 0 1 1 13 7 M17 4Q22 7 17 10 M18 15Q22 16 22 21',
map:'M2 5L9 2L15 5L22 2V19L15 22L9 19L2 22Z M9 2V19 M15 5V22',
skull:'M8 21V18C0 16 1 3 12 3S24 16 16 18V21Z M11 19V21M14 19V21 M9 11A1 1 0 1 1 7 11A1 1 0 1 1 9 11 M17 11A1 1 0 1 1 15 11A1 1 0 1 1 17 11',
bag:'M8 6V3H16V6 M4 21V11Q4 6 9 6H15Q20 6 20 11V21Z M8 21V14H16V21 M10 10H14',
book:'M12 6Q8 3 2 4V19Q7 18 12 21Q17 18 22 19V4Q16 3 12 6V21',
note:'M5 3H20V21H5Z M3 7H7 M3 12H7 M3 17H7 M10 8H16 M10 12H15',
screen:'M2 4H22V17H2Z M12 17V21 M8 21H16',
heart:'M12 21L3 12C-1 5 7 1 12 7C17 1 25 5 21 12Z',
shield:'M12 2L21 6Q21 19 12 22Q3 19 3 6Z',
arrow:'M9 6L15 12L9 18',down:'M6 9L12 15L18 9',plus:'M5 12H19M12 5V19',close:'M5 5L19 19M5 19L19 5',
pin:'M12 22Q4 14 4 10A8 8 0 1 1 20 10Q20 14 12 22 M15 10A3 3 0 1 1 9 10A3 3 0 1 1 15 10',
clock:'M22 12A10 10 0 1 1 2 12A10 10 0 1 1 22 12M12 6V12L16 14',
battle:'M3 3L8 4L20 17L17 20L4 8Z M14 21L21 14 M19 19L22 22 M14 8L17 4L22 3L21 8L17 12 M8 14L3 19L5 21L10 16 M3 14L10 21',
die:'M12 1L22 6V18L12 23L2 18V6Z M12 5L5 16H19Z M2 6L12 5L22 6L19 16L12 23L5 16L2 6 M12 1V5 M2 18L5 16 M22 18L19 16'}
const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+paths[k]+'"/></svg>'
const btn=(label,action,cls='',ic='')=>`<button type="button" class="${cls}" data-do="${action}">${ic?icon(ic):''}${label}</button>`
const attrs=['Сила','Ловкость','Телосложение','Интеллект','Мудрость','Харизма']
const skills=['Акробатика','Анализ (Расследование)','Атлетика','Внимательность','Выживание','Выступление','Запугивание','История','Ловкость рук','Магия','Медицина','Обман','Природа','Проницательность','Религия','Скрытность','Убеждение','Уход за животными']
const basis=[1,3,0,4,4,5,5,3,1,3,4,5,3,4,3,1,5,4]
const mod=n=>Math.floor((n-10)/2), signed=n=>n>=0?'+'+n:String(n)
function campaign(name,demo=false){
return {name,scene:0,round:1,turn:0,fight:[],rolls:[],notes:demo?'У моста героев встречает мельник. Его дочь пропала, а в лесу видели зелёные огоньки.\n\nСекрет для мастера — девочка прячется в старой мельнице. Гоблин пытается её защитить от волка.':'',
heroes:demo?[
['Альрик','Человек','Воин',12,16,[16,12,15,10,13,8],[2,6],'Меч +5, урон 1d8+3'],
['Лиара','Эльф','Следопыт',10,14,[10,16,14,12,15,8],[3,4,15],'Лук +5, урон 1d8+3'],
['Бром','Дварф','Жрец',11,18,[14,10,16,10,16,8],[10,13,14],'Булава +4, урон 1d6+2. Лечение 1d8+3 один раз за сцену'],
['Никс','Тифлинг','Чародей',8,12,[8,14,14,12,10,16],[9,16],'Огненная искра +5, урон 1d10']
].map(([name,race,job,max,ac,a,trained,items],i)=>({name,race,job,max,ac,hp:i===1?8:max,level:1,a,bonus:skills.map((_,j)=>trained.includes(j)?2:0),items,img:'h'+i})):[],
places:demo?[{name:'Сумеречный Брод',img:'town',note:'Спросите, кто осмотрит мост. Внимательность 10 — на перилах клочок красного плаща. Даже при неудаче мельник укажет на следы у реки.'},{name:'Старая мельница',img:'mill',note:'Гоблин заслоняет дверь. Проницательность 10 — он напуган. Герои могут отпугнуть волка огнём или вступить в бой. Награда за спасение — 15 золотых.'}]:[],
beasts:[['Гоблин','Гуманоид',7,15,'Клинок +4, 1d6+2. Может спрятаться бонусным действием.'],['Волк','Зверь',11,13,'Укус +4, 2d4+2. Боится огня.'],['Скелет','Нежить',13,13,'Короткий меч +4, 1d6+2. Дробящий урон удваивается.'],['Гигантский паук','Чудовище',26,14,'Укус +5, 1d8+3. Опасен для новичков.']].map(([name,kind,max,ac,note],i)=>({name,kind,max,ac,note,img:'b'+i})),
items:[['Зелье лечения','Восстанавливает 2d4+2 здоровья.'],['Факел','Горит один час.'],['Верёвка','15 метров'],['Короткий меч','1d6 колющего урона'],['Кожаный доспех','Класс защиты 11 + модификатор Ловкости'],['Набор лекаря','10 применений для стабилизации раненых.']].map(([name,note])=>({name,note,qty:1}))}}
const key='gran-dnd-1'
let data=JSON.parse(localStorage.getItem(key)||'null')||{active:0,games:[campaign('Тени Вальдора',true)]},g=data.games[data.active],page='home',showing=false
function save(){try{localStorage.setItem(key,JSON.stringify(data));return true}catch{alert('Не удалось сохранить. Освободите место в браузере или удалите большое изображение.');return false}}
const nav={home:['Стол мастера','home'],heroes:['Персонажи','users'],places:['Локации','map'],beasts:['Бестиарий','skull'],items:['Предметы','bag'],fight:['Бой','battle'],notes:['Заметки','note']}
const add={heroes:'персонажа',places:'локацию',beasts:'монстра',items:'предмет'}
function art(img){
if(/^[mn](?:[0-9]|1[0-5])$/.test(img)){const i=+img.slice(1);return 'background-image:url('+(img[0]==='m'?'mobs':'npc')+'.png);background-size:400% 400%;background-position:'+i%4*100/3+'% '+Math.floor(i/4)*100/3+'%'}
if(img==='mill')return 'background-image:url(mill.png)'
if(img==='town')return 'background-image:url(town.png)'
if(/^[hb][0-3]$/.test(img)){let i=+img[1];return `background-image:url(${img[0]==='h'?'heroes':'beasts'}.png);background-size:200% 200%;background-position:${i%2*100}% ${i>1?100:0}%`}
return /^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(img)?'background-image:url('+img+')':''
}
const avatar=o=>`<div class="avatar" style="${art(o.img)}">${o.img?'':esc(o.name[0])}</div>`
const title=(t,i,right='')=>`<div class="head">${icon(i)}<h2>${t}</h2>${right}</div>`
const note=()=>`<section class="panel">${title('Заметки мастера','note',btn('Открыть','go notes','text'))}<textarea aria-label="Заметки о партии" class="note" placeholder="Запишите важное о партии…" oninput="g.notes=this.value;save()">${esc(g.notes)}</textarea></section>`
function roster(){
return `<section class="panel">${title('Герои партии','users','<span class="count">'+g.heroes.length+'</span>'+btn('Добавить','edit heroes','text','plus'))}
${g.heroes.map((o,i)=>`<div class="row" data-do="edit heroes ${i}" role="button" tabindex="0">${avatar(o)}<div class="name"><b>${esc(o.name)}</b><small>${esc([o.race,o.job,o.level+' ур.'].filter(Boolean).join(' · '))}</small></div>${health(o)}<div title="Класс защиты" class="shield">${icon('shield')}<span>${o.ac}</span></div>${btn('Печать','sheet '+i,'text')}</div>`).join('')||'<div class="padded muted">Добавьте первого героя по листу персонажа.</div>'}</section>`
}
function health(o){return `<div class="hp">${icon('heart')}${o.hp} <span class="muted">/ ${o.max}</span><div class="bar"><div style="width:${100*o.hp/o.max}%;${o.hp<o.max/2?'background:#ec886f':''}"></div></div></div>`}
const dicePaths={4:'M24 4L3 42H45Z M24 4V30L3 42 M24 30L45 42',6:'M24 2L44 12V36L24 46L4 36V12Z M4 12L24 23L44 12 M24 23V46',8:'M24 2L45 26L24 46L3 26Z M24 2L13 32H35Z M3 26L13 32L24 46L35 32L45 26',10:'M24 2L46 24L24 46L2 24Z M24 2L11 27L24 33L37 27Z M2 24L11 27L24 46L37 27L46 24',12:'M24 2L44 16L37 39L24 46L11 39L4 16Z M24 10L38 20L32 35H16L10 20Z M24 2V10M4 16L10 20M44 16L38 20M11 39L16 35M37 39L32 35'}
function dice(){
return `<section class="panel">${title('Кубики','die',btn(data.flat?'3D выкл.':'3D вкл.','flat','text'))}<div class="dice">${[4,6,8,10,12,20,100,0].map(n=>btn(n?`<svg viewBox="0 0 48 48"><path transform="scale(${n===20?2:1})" d="${n===20?paths.die:dicePaths[n]||dicePaths[10]}"/>${n===100?'<text x="16" y="26" fill="currentColor" stroke="none" font-size="12">%</text>':''}</svg>d${n}`:icon('plus')+'Свой',n?'roll '+n:'custom')).join('')}</div>
<div class="fields padded"><label>Количество<input id="num" type="number" min="1" max="100" value="1"></label><label>Модификатор<input id="bonus" type="number" min="-999" max="999" value="0"></label></div>
<div id="history">${historyHTML()}</div></section>`
}
function historyHTML(){return g.rolls.length?g.rolls.slice(0,4).map(r=>`<div class="roll">${icon('clock')} ${esc(r.label)} <small>${esc(r.detail)}</small><strong>${r.total}</strong></div>`).join(''):'<div class="roll muted">Нажмите на кубик для броска</div>'}
function rollDie(sides){
 // Keep only complete sets of faces so every remainder is equally likely.
 const limit=65536-65536%sides
 const sample=new Uint16Array(1)
 do { crypto.getRandomValues(sample) } while(sample[0]>=limit)
 return 1+sample[0]%sides
}
function roll(n,count,b,label=''){
if(![n,count,b].every(Number.isInteger)||count<1||count>100||Math.abs(b)>999||n<2||n>10000)return alert('Укажите 1–100 кубиков, 2–10000 граней и модификатор от −999 до 999.')
const values=Array.from({length:count},()=>rollDie(n))
g.rolls.unshift({label:label+' '+count+'d'+n+(b?signed(b):''),detail:count>1||b?values.join(' + '):'',total:values.reduce((a,v)=>a+v,b)})
g.rolls.length=Math.min(20,g.rolls.length);save()
if($('#history')){$('#history').innerHTML=historyHTML();$('#history').firstChild.animate([{background:'#e7bf8044'},{}],400)}
toss(n,values,b,g.rolls[0].total);return g.rolls[0].total
}
function scene(){
let o=g.places[g.scene]
return `<section class="scene"><div class="art" style="${art(o?.img)}"></div><div class="flex"><span class="tag">${icon('pin')}Текущая локация</span>${btn('Сменить','go places','glass','map')}</div><div class="flex"><h2>${esc(o?.name||'Выберите локацию')}</h2>${btn(o?'Открыть':'Добавить','edit places '+(o?g.scene:''),'glass')}</div></section>`
}
function render(){
stopDice();expand(g)
showing=false
app.innerHTML=`<aside><div class="brand">${icon('die')}Грань</div><div class="campaign"><small>Кампания</small>${btn(esc(g.name)+icon('down'),'games')}</div>${Object.entries(nav).map(([k,[t,i]])=>btn(t,'go '+k,k===page?'selected':'',i)).join('')}<div style="margin-top:auto">${btn('Справочник','help','','book')}</div></aside>
<main><header><h1>${nav[page][0]}</h1><div class="actions">${btn('Экран игроков','display','gold','screen')}</div></header>
${page==='home'?`<div class="grid"><div class="stack">${scene()}${roster()}</div><div class="stack">${dice()}${note()}</div></div>`:page==='heroes'?(g.heroes.length?'<div style="margin-bottom:15px">'+btn('Печать всей партии','sheet','outline')+'</div>':'')+roster():page==='fight'?fight():page==='notes'?note()+g.heroes.map((o,i)=>`<section class="panel" style="margin-top:16px">${title(esc(o.name),'users')}<textarea class="note" placeholder="Личные заметки мастера" oninput="g.heroes[${i}].note=this.value;save()">${esc(o.note)}</textarea></section>`).join(''):library()}</main>`
}
function library(){return `${page==='beasts'?filters():''}<div class="actions" style="margin-bottom:20px">${btn('Добавить '+add[page],'edit '+page,'outline','plus')}</div><div class="cards">${g[page].map((o,i)=>page==="beasts"&&group!=="all"&&Boolean(o.npc)!==(group==="npc")?"":`<section class="panel">${page==='places'?`<div class="scene" style="height:175px"><div class="art" style="${art(o.img)}"></div>${g.scene===i?'<span class="tag">Текущая</span>':''}</div>`:''}<div class="padded"><div class="flex">${page==='beasts'?avatar(o):''}<h2>${esc(o.name)}</h2></div><p class="muted">${o.kind?esc(o.kind)+' · ':''}${o.max?o.max+' здоровья · КЗ '+o.ac:o.qty?'В наличии × '+o.qty:''}</p><p>${esc(o.note)}</p><div class="actions">${btn('Изменить','edit '+page+' '+i,'outline')}${page==='items'?btn('Выдать','give '+i,'text'):btn('Показать','show '+page+' '+i,'text','screen')}${page==='places'?btn('Выбрать','select '+i,'text'):page==='beasts'?btn('В бой','enemy '+i,'text'):''}</div></div></section>`).join('')}</div>`}
function popup(t,html,submit,label='Сохранить',extra=''){
modal.innerHTML=title(t,'die',btn('Закрыть','close','muted','close'))+(submit?`<form><div class="fields">${html}</div><div class="actions">${extra}<button class="gold push">${label}</button></div></form>`:html)
if(submit)modal.querySelector('form').onsubmit=async e=>{e.preventDefault();let form=e.target
if(form.querySelector(':invalid'))return
const obj=Object.fromEntries(new FormData(form))
for(let el of form.querySelectorAll('input[type=number]'))obj[el.name]=el.valueAsNumber
if(obj.name!==undefined&&!(obj.name=obj.name.trim()))return alert('Введите название или имя')
await submit(obj)}
modal.showModal();modal.scrollTop=0
}
function done(){if(save()){modal.close();render()}}
const field=(k,t,v='',type='text')=>`<label>${t}${type==='area'?`<textarea name="${k}">${esc(v)}</textarea>`:`<input name="${k}" maxlength="100" value="${esc(v)}" ${k==='name'?'required':''}>`}</label>`
function step(k,t,v,min=0,max=9999){return `<label>${t}<span class="step">${btn('−','step -1')}<input type="number" name="${k}" required min="${min}" max="${max}" value="${v}">${btn('+','step 1')}</span></label>`}
function edit(k,i){
const o=g[k][i]||{}, hero=k==='heroes',beast=k==='beasts',a=o.a||attrs.map(()=>10)
let html=field('name',hero?'Имя героя':'Название',o.name)
if(hero)html+=field('player','Игрок',o.player)+field('race','Народ',o.race)+field('job','Класс',o.job)+step('level','Уровень',o.level||1,1,20)+step('hp','Здоровье',o.hp??10)
if(beast)html+=field('kind','Тип / занятие',o.kind)+tick('npc','NPC · мирный персонаж',o.npc)
if(hero||beast)html+=step('max','Макс. здоровье',o.max||10,1)+step('ac','Класс защиты',o.ac||10,0,99)
if(k==='items')html+=step('qty','Количество',o.qty||1,1)
else html+='<label class="wide">Иллюстрация<input type="file" accept="image/png,image/jpeg,image/webp" id="photo"></label>'+(o.img?'<label><input style="width:auto" type="checkbox" name="remove"> Убрать изображение</label>':'')
if(hero)html+=heroTools(o)+`<h3 class="wide">Характеристики</h3><div class="stats wide">${attrs.map((t,j)=>step('a'+j,t+' <span class="accent" id="m'+j+'"></span>',a[j],1,30)).join('')}</div>
<h3 class="wide">Навыки</h3><small class="wide">Сначала отметьте владение (+бонус), затем сверьте итог с листом. При изменении характеристики связанные навыки пересчитаются. Нажмите d20 для проверки.</small>${skills.map((t,j)=>'<div>'+step('s'+j,t,(o.bonus?.[j]||0)+mod(a[basis[j]]),-99,99)+tick('t'+j,'Владение',trained(o,j))+btn('d20','check '+j,'text','die')+'<span class="accent" id="r'+j+'"></span></div>').join('')}${field('items','Снаряжение и предметы',o.items,'area')}`
html+=field('note',k==='items'?'Описание':'Заметки мастера',o.note,'area')
popup(o.name||'Добавить '+add[k],html,async v=>{
if(hero){
if(v.hp>v.max)return alert('Здоровье выше максимума. Измените одно из значений.')
v.trained=skills.map((_,j)=>!!v["t"+j]);v.a=attrs.map((_,j)=>v['a'+j]);v.bonus=skills.map((_,j)=>v['s'+j]-mod(v.a[basis[j]]))
for(let key in v)if(/^[ast]\d+$/.test(key))delete v[key]
}
v.img=v.remove?'':o.img;delete v.remove
let file=$('#photo')?.files[0]
if(file){try{
let image=await createImageBitmap(file),canvas=document.createElement('canvas'),s=Math.min(1,1400/Math.max(image.width,image.height))
canvas.width=image.width*s;canvas.height=image.height*s;canvas.getContext('2d').drawImage(image,0,0,canvas.width,canvas.height);v.img=canvas.toDataURL('image/jpeg',.78)
}catch{return alert('Не удалось прочитать изображение')}}
const idx=i??g[k].length
g[k][idx]=v
if(!save()){if(o.name)g[k][idx]=o;else g[k].pop();return}
modal.close();render()
},'Сохранить',o.name?btn('Удалить','delete '+k+' '+i,'muted'):'')
if(hero){
levelControls();let last=a.map(mod)
attrs.forEach((_,j)=>{
let input=modal.querySelector('[name=a'+j+']')
input.oninput=()=>{
if(!input.validity.valid)return
let next=mod(+input.value)
$('#m'+j).textContent=signed(next)
basis.forEach((b,x)=>{if(b===j){let el=modal.querySelector('[name=s'+x+']');el.value=+el.value+next-last[j]}})
last[j]=next}
input.oninput()})
}}
function display(k,i){
let o=g[k][i]
if(!o)return choose()
stopDice();modal.close();showing=true
app.innerHTML=`<div class="show"><div class="art" style="${art(o.img)};${/^(b[0-3]|[mn]\d+)$/.test(o.img)?'inset:50% auto auto 50%;transform:translate(-50%,-50%);width:100vmin;height:100vmin':''}"></div><h1>${esc(o.name)}</h1>${btn('Выйти · Esc','exit','glass','close')}</div>`
}
function choose(){popup('Экран игроков',['places','beasts'].map(k=>'<h3>'+nav[k][0]+'</h3><p class="actions">'+g[k].map((o,i)=>btn(esc(o.name),'show '+k+' '+i,'outline')).join('')+'</p>').join(''))}
function fight(){
return `<div class="grid"><div class="stack"><section class="panel">${title('Раунд '+g.round,'battle',btn('Следующий ход','next','text'))}
${g.fight.map((f,i)=>{let o=f.hero==null?f:g.heroes[f.hero];return `<div class="row ${i===g.turn?'selected':''}" data-do="combat ${i}"><strong>${f.init}</strong><div class="name">${esc(o.name)}<small>КЗ ${o.ac}</small></div>${health(o)}${btn('−','hit '+i+' -1','outline')}${btn('+','hit '+i+' 1','outline')}</div>`}).join('')||'<p class="padded">Добавьте героев и противников. Инициатива определит очерёдность ходов.</p>'}
<div class="actions padded">${btn('Добавить героев','party','outline')}${btn('Противники','go beasts','outline')}${btn('Завершить','end','muted')}</div></section></div>${dice()}</div>`
}
function clearFight(){g.fight=[];g.round=1;g.turn=0}
function sortFight(){g.fight.sort((a,b)=>b.init-a.init);g.turn=0;done()}
const d20=()=>rollDie(20)
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&document.body.classList.contains('preview'))hidePaper();else if(e.key==='Escape'&&showing)render();if(e.key==='Enter'&&e.target.matches('[role=button]'))e.target.click()})
document.addEventListener('click',e=>{
let el=e.target.closest('[data-do]');if(!el)return
const [action,k,x]=el.dataset.do.trim().split(' '),i=x===undefined?undefined:+x
switch(action){
case 'step':{let input=el.parentElement.querySelector('input');if(+k>0)input.stepUp();else input.stepDown();input.dispatchEvent(new Event('input'));break}
case 'go':page=k;render();window.scrollTo(0,0);break
case 'flat':data.flat=!data.flat;save();el.textContent=data.flat?'3D выкл.':'3D вкл.';break
case 'filter':group=k;render();break
case 'sheet':sheets(k===undefined?undefined:+k);break
case 'print':window.print();break
case 'hide':hidePaper();break
case 'edit':edit(k,i);break
case 'close':modal.close();break
case 'exit':render();break
case 'display':display('places',g.scene);break
case 'show':display(k,i);break
case 'select':g.scene=+k;page='home';done();break
case 'delete':
if(confirm('Удалить «'+g[k][i].name+'»?')){
g[k].splice(i,1)
if(k==='heroes'){g.fight=g.fight.filter(f=>f.hero!==i);g.fight.forEach(f=>{if(f.hero>i)f.hero--});g.turn=0}
if(k==='places'&&g.scene>=i)g.scene=Math.max(0,g.scene-1)
done()}break
case 'roll':roll(+k,$('#num').valueAsNumber,$('#bonus').valueAsNumber);break
case 'custom':popup('Свой кубик',step('n','Число граней',3,2,10000),v=>{modal.close();roll(v.n,$('#num').valueAsNumber,$('#bonus').valueAsNumber)},'Бросить');break
case 'check':{let input=modal.querySelector('[name=s'+k+']');if(input.reportValidity())$('#r'+k).textContent=' → '+roll(20,1,+input.value,skills[k]);break}
case 'games':popup('Кампании',data.games.map((c,j)=>btn(esc(c.name),'game '+j,j===data.active?'selected':'outline')).join('')+'<hr><div class="actions">'+btn('Новая кампания','new','gold','plus')+btn('Переименовать','rename','outline')+btn('Скачать копию','backup','outline')+btn('Загрузить копию','restore','outline')+'</div>');break
case 'game':data.active=+k;g=data.games[k];page='home';done();break
case 'rename':case 'new':popup('Кампания',field('name','Название',action==='new'?'':g.name),v=>{if(action==='new'){g=campaign(v.name);data.active=data.games.push(g)-1;page='home'}else g.name=v.name;done()});break
case 'restore':
popup('Загрузить копию','<label class="wide">Кампании из файла добавятся к текущим<input required id="source" type="file" accept=".json"></label>',async()=>{
try{
const file=$('#source').files[0]
if(file.size>11000000)throw Error()
const {games}=JSON.parse(await file.text())
if(!Array.isArray(games)||!games.length)throw Error()
games.forEach(validate)
const old=data
data={active:old.games.length,games:old.games.concat(games)}
if(!save()){data=old;return}
g=data.games[data.active];page='home';modal.close();render()
}catch{alert('Проверьте файл копии Грани. Формат не распознан или файл слишком большой.')}},
'Добавить кампании');break
case 'backup':{let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(data)],{type:'application/json'}));a.download='gran.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);break}
case 'give':if(!g.heroes.length)return alert('Сначала добавьте героев')
popup('Выдать предмет',g.heroes.map((o,j)=>btn(esc(o.name),'take '+k+' '+j,'outline')).join(''));break
case 'take':{let o=g.items[k],h=g.heroes[i];h.items=[h.items,o.name+' — '+o.note].filter(Boolean).join('\n');if(!--o.qty)g.items.splice(k,1);done();break}
case 'party':g.heroes.forEach((h,j)=>{if(!g.fight.some(f=>f.hero===j))g.fight.push({hero:j,init:d20()+mod(h.a[1])})});if(!g.heroes.length)page='heroes';sortFight();break
case 'enemy':{let o=g.beasts[k];g.fight.push({name:o.name,max:o.max,hp:o.max,ac:o.ac,init:d20(),note:o.note});page='fight';sortFight();break}
case 'hit':{let f=g.fight[k],o=f.hero==null?f:g.heroes[f.hero];o.hp=Math.min(o.max,Math.max(0,o.hp+i));done();break}
case 'combat':{let f=g.fight[k],o=f.hero==null?f:g.heroes[f.hero];popup(o.name,step('init','Инициатива',f.init,-20,99)+step('hp','Здоровье',o.hp,0,o.max)+'<p class="wide">'+esc([o.attacks,o.items,o.features,o.abilities,o.note].filter(Boolean).join('\n'))+'</p>',v=>{o.hp=v.hp;if(v.init!==f.init){f.init=v.init;sortFight()}else done()});break}
case 'next':if(g.fight.length){if(++g.turn>=g.fight.length){g.turn=0;g.round++}done()}break
case 'end':if(confirm('Завершить бой? Здоровье героев сохранится.')){clearFight();done()}break
case 'help':popup('Первая игра',`<h3>1. Начните со сцены</h3><p>Откройте локацию и прочтите подсказку про себя. Нажмите «Экран игроков», покажите город. Спросите у друзей, что делают их герои. Поверните экран обратно перед выходом по Esc.</p><h3>2. Когда исход неясен</h3><p>Выберите навык в карточке героя и нажмите d20. К броску прибавится бонус с листа. Если итог не ниже сложности, действие удалось. Попробуйте 10 для простой задачи, 15 для средней и 20 для трудной. При неудаче предложите другой путь или цену за успех.</p><h3>3. Если начался бой</h3><p>Добавьте противника из бестиария и героев в разделе «Бой». Инициатива бросается автоматически, у монстров без бонуса. Нажмите строку, чтобы ввести свой результат. В свой ход герой может переместиться и сделать действие. Для атаки бросьте d20 с бонусом атаки. Если результат не ниже класса защиты цели, бросьте указанный урон и вычтите его из здоровья цели. При 0 здоровья герой падает без сознания.</p><h3>4. Как читать запись</h3><p>2d6+3 означает два шестигранных кубика и ещё 3 к сумме. Укажите количество 2 и модификатор 3, нажмите d6.</p><h3>5. Повышение уровня</h3><p>После важной цели откройте героя и нажмите «Повысить уровень». Максимум хитов вырастет на фиксированное значение класса плюс модификатор Телосложения. Если изменили модификатор Телосложения, поправьте максимум на разницу за каждый уровень. На уровнях 5, 9, 13 и 17 растёт бонус владения. Проверьте атаки, новые умения и заклинания вручную. В старых карточках отметьте владение и сверьте итоговые бонусы.</p><small>Это упрощённые правила для первой игры. Данные остаются в текущем браузере. В меню кампании можно скачать копию.</small>`);break
}})
render()
function validate(c){
const check=ok=>{if(!ok)throw Error()}
const str=v=>typeof v==='string'
const nums=(...a)=>check(a.every(Number.isSafeInteger))
check(str(c.name)&&str(c.notes))
nums(c.scene,c.turn,c.round)
for(const k of ['heroes','places','items','beasts','fight','rolls']){
check(Array.isArray(c[k]))
for(const o of c[k]){
check(o && typeof o==='object')
if(k==='rolls'){nums(o.total);continue}
if(k==='fight'){
nums(o.init)
if(o.hero!=null){nums(o.hero);check(!!c.heroes[o.hero]);continue}
}
check(str(o.name)&&(!o.img||str(o.img)))
if(k==='items')nums(o.qty)
if(['heroes','beasts','fight'].includes(k))nums(o.ac,o.max)
if(['heroes','fight'].includes(k))nums(o.hp)
if(k==='heroes'){
check(!o.job||str(o.job))
check(Array.isArray(o.a)&&o.a.length===6&&Array.isArray(o.bonus)&&o.bonus.length===18)
nums(o.level,...o.a,...o.bonus)
}
}
}
}

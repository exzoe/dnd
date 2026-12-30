const encounters=[
['Гигантская крыса','Зверь',7,12,'Укус +4, 1d4+2. Убегает, если остаётся одна.'],
['Бурый медведь','Зверь',34,11,'Когти +5, 2d6+4. Охраняет берлогу, не преследует отступающих.'],
['Кабан','Зверь',11,11,'Клыки +3, 1d6+1. После разбега в 20 футов добавьте 1d6.'],
['Гигантская летучая мышь','Зверь',22,13,'Укус +4, 1d6+2. Ориентируется в темноте по звуку.'],
['Орк','Гуманоид',15,13,'Секира +5, 1d12+3. Требует плату за проход.'],
['Кобольд','Гуманоид',5,12,'Праща +4, 1d4+2. Заманивает в яму под ветками.'],
['Разбойник','Гуманоид',11,12,'Сабля +3, 1d6+1. Сдаётся при 3 хитах.'],
['Огр','Великан',59,11,'Дубина +6, 2d8+4. Можно отвлечь мешком еды.'],
['Зомби','Нежить',22,8,'Удар +3, 1d6+1. Медленно идёт на шум.'],
['Призрак','Нежить',32,11,'Холод +5, 2d6+3. Исчезает, если вернуть ей обручальное кольцо.'],
['Вампир','Нежить',85,16,'Укус +7, 2d8+4. Восстанавливает 5 хитов при попадании в темноте.'],
['Некромант','Гуманоид',36,13,'Тёмный луч +5, 2d6+3. Один раз за бой поднимает скелета.'],
['Едкая слизь','Слизь',18,8,'Кислота +3, 2d4. Просачивается под дверью.'],
['Каменный голем','Конструкт',90,17,'Кулак +7, 2d10+4. Замирает при слове «Рассвет».'],
['Дух огня','Элементаль',45,13,'Пламя +5, 2d6+3. Вода наносит двойной урон.'],
['Красный дракон','Дракон',140,18,'Укус +9, 2d10+6. Раз за бой выдыхает огонь на 30 футов, 6d6, спасбросок Ловкости 15 уменьшает урон вдвое.']
]
const villagers=[
['Мирон','Мельник','Ищет дочь. Предложит 15 золотых. Скрывает, что задолжал разбойникам.'],
['Рута','Дочь мельника','Спасла раненого гоблина. Откажется уходить, пока он в опасности.'],
['Грета','Хозяйка таверны','Узнаёт голоса ночных гостей. За свежую сплетню назовёт главаря шайки.'],
['Борис','Кузнец','На замке мельницы его клеймо. Хранит запасной ключ.'],
['Ада','Стражница','Перекрыла мост по приказу. Пропустит тех, кто покажет печать жреца.'],
['Тарен','Разведчик','Видел следы волка. Проведёт короткой тропой за обещание не рубить лес.'],
['Ива','Травница','Даст зелье за пучок лунной травы. Узнаёт яд по запаху.'],
['Фарид','Купец','Выкупает старые карты. Одну половину искомой карты вшил в плащ.'],
['Отец Ян','Жрец','Ищет похищенный колокол. Боится заходить в склеп.'],
['Эльза','Рыцарь','Поклялась защитить деревню. Не знает, что её брат служит разбойникам.'],
['Орин','Маг','Читает руны в отражении. Просит принести зеркало из башни.'],
['Лис','Бард','Знает песню, открывающую тайную дверь, но забыл последний куплет.'],
['Тень','Воровка','Хочет обменять кошель на свободу. Видела потайной ход.'],
['Грик','Торговец','Меняет светящиеся грибы на блестящие пуговицы. Знает язык волков.'],
['Брин','Шахтёрка','Слышала стук за обвалом. Покажет вход в заброшенную шахту.'],
['Капитан Роган','Перевозчик','После заката не выходит на воду. Сделает исключение за освящённый фонарь.']
]
function expand(c){
 if(c.catalogue)return
 const demo=[
 ['Стражник','Кольчуга, щит, меч','Второе дыхание. Один раз до отдыха бонусным действием восстанови 1d10 + уровень хитов.','Сначала защищаю товарищей, потом задаю вопросы.'],
 ['Следопыт границы','Лук, 20 стрел, кожаная броня','Лесной проводник. В знакомом лесу помоги группе найти безопасную тропу.','Не оставляю раненых зверей в беде.'],
 ['Послушник','Булава, щит, кольчуга, символ веры','Исцеление. Один раз за сцену коснись союзника и восстанови ему 1d8+3 хита.','Я дал слово помогать путникам.'],
 ['Уличная артистка','Посох, кристалл, плащ','Огненная искра. Выбери видимую цель и брось d20 с бонусом атаки.','Хочу доказать, что магия может спасать людей.']
 ]
 for(const o of c.heroes){
 if(!/^h[0-3]$/.test(o.img)||o.features!==undefined)continue
 const i=+o.img[1]
 if(o.name!==['Альрик','Лиара','Бром','Никс'][i])continue
 const [background,kit,features,traits]=demo[i]
 Object.assign(o,{speed:i===2?25:30,background,features,traits})
 if(o.items?.split?.('\n')[0]===['Меч +5, урон 1d8+3','Лук +5, урон 1d8+3','Булава +4, урон 1d6+2. Лечение 1d8+3 один раз за сцену','Огненная искра +5, урон 1d10'][i]){
 const [attack,...items]=o.items.split('\n')
 o.attacks=attack.split('. Лечение')[0];o.items=[kit,...items].join('\n')
 }
 }
 encounters.forEach(([name,kind,max,ac,note],i)=>c.beasts.push({name,kind,max,ac,note,img:'m'+i}))
 villagers.forEach(([name,kind,story],i)=>{
 const guard=[4,5,9,15].includes(i)
 c.beasts.push({name,kind,npc:true,img:'n'+i,max:guard?18:6,ac:guard?15:10,note:story+'\n'+(guard?'Оружие +4, 1d8+2.':'Удар +2, 1d4.')})
 })
 c.catalogue=1
}
let group='all'
function filters(){
 return '<div class="actions padded">'+[['all','Все'],['mob','Монстры'],['npc','NPC']].map(([key,name])=>btn(name,'filter '+key,group===key?'selected':'outline')).join('')+'</div>'
}
const classes={
 'варвар':[12,0,2],'воин':[10,0,2],'паладин':[10,4,5],'следопыт':[10,0,1],
 'бард':[8,1,5],'жрец':[8,4,5],'друид':[8,3,4],'монах':[8,0,1],'плут':[8,1,3],
 'колдун':[8,4,5],'волшебник':[6,3,4],'чародей':[6,2,5]
}
const jobInfo=job=>Object.hasOwn(classes,job?.trim().toLowerCase())?classes[job.trim().toLowerCase()]:[]
const prof=l=>2+Math.floor((l-1)/4)
const trained=(o,j)=>o.trained?.[j]??(/^h[0-3]$/.test(o.img)&&o.level===1&&o.bonus?.[j]===2)
const personalFields={traits:'Черты характера',ideals:'Идеалы',features:'Умения',abilities:'Способности'}
const storyFields={backstory:'Предыстория',motives:'Мотивы',goals:'Цели',flaws:'Недостатки',strengths:'Преимущества',bonds:'Привязанности'}
function personalEditor(o,title,fields){
 return '<details class="wide personal"><summary>'+title+'</summary><div class="fields">'+
 Object.entries(fields).map(([name,label])=>field(name,label,o[name],'area')).join('')+
 '</div><button class="gold">Сохранить героя</button></details>'
}
function heroTools(o){
 return '<div class="wide actions">'+btn('Повысить уровень','level','outline','plus')+'<strong class="accent" id="pb"></strong></div><small class="wide" id="levelHint"></small>'+
 personalEditor(o,'Черты, идеалы, умения и способности',personalFields)+
 personalEditor(o,'Квента персонажа · второй лист',storyFields)+
 '<details class="wide"><summary>Поля для печати и спасброски</summary><div class="fields">'+
 field('background','Происхождение (кратко)',o.background)+field('alignment','Мировоззрение',o.alignment)+field('xp','Опыт',o.xp)+field('speed','Скорость (футы)',o.speed??30)+field('coins','Монеты',o.coins)+field('languages','Языки и владения',o.languages)+
 '<label class="wide">Владение спасбросками<select name="saves"><option value="auto">По классу</option><option value="manual" '+(o.saves==='manual'?'selected':'')+'>Отметить вручную</option></select></label>'+
 attrs.map((t,j)=>tick('sv'+j,t,o['sv'+j])).join('')+
 field('attacks','Атаки и заклинания',o.attacks,'area')+'</div></details>'
}
const tick=(k,t,yes)=>'<label class="tick"><input type="checkbox" name="'+k+'" '+(yes?'checked':'')+'> '+t+'</label>'
function levelControls(){
 const form=modal.querySelector('form'),f=form.elements
 let last=prof(+f.level.value)
 function update(){
 if(!f.level.validity.valid)return
 const l=+f.level.value,p=prof(l),die=jobInfo(f.job.value)[0]
 skills.forEach((_,j)=>{if(f['t'+j].checked)f['s'+j].value=+f['s'+j].value+p-last})
 last=p
 $('#pb').textContent='Владение '+signed(p)
 const job=f.job.value.trim().toLowerCase()
 const choice=[4,8,12,16,19].includes(l)||(job==='воин'&&[6,14].includes(l))||(job==='плут'&&l===10)
 $('#levelHint').textContent=(choice?'Выберите повышение характеристик по классу и внесите вручную. ':'')+
 (die?'«Повысить уровень» добавит к максимуму хитов '+gain()+' (d'+die+'). ':'Введите класс для расчёта хитов. ')+
 'Цифра уровня меняет только владение. Текущие хиты, атаки и способности правьте вручную.'
 }
 function gain(){return Math.max(1,jobInfo(f.job.value)[0]/2+1+mod(+f.a2.value))}
 f.level.oninput=f.job.oninput=update
 f.a2.addEventListener('input',update)
 form.querySelector('[data-do=level]').onclick=()=>{
 if(![f.level,f.max,f.a2].every(el=>el.reportValidity()))return
 if(+f.level.value>=20)return alert('Уже 20-й уровень.')
 if(!jobInfo(f.job.value)[0])return alert('Класс не распознан. Измените уровень и максимум здоровья вручную.')
 f.max.value=+f.max.value+gain();f.level.stepUp();update()
 }
 skills.forEach((_,j)=>{f['t'+j].onchange=()=>{
 const el=f['s'+j];el.value=+el.value+(f['t'+j].checked?last:-last)
 }})
 update()
}
const lined=(label,t)=>'<section class="lined"><h4>'+label+'</h4><div>'+esc(t)+'</div></section>'
function storySheet(o){
 return `<article class="sheet biography">
 <div class="storyTitle"><div><small>Квента персонажа</small><strong>${esc(o.name)}</strong></div>
 <div><small>Происхождение</small><div class="storyMeta">${esc([o.race,o.job,o.background].filter(Boolean).join(' · '))}</div></div></div>
 <div class="storyGrid">${Object.entries(storyFields).map(([k,label])=>lined(label,o[k])).join('')}</div>
 <footer>Г Р А Н Ь　 ✧　 ИСТОРИЯ ПЕРСОНАЖА</footer></article>`
}
function sheet(o,pencil){
 const p=prof(o.level),[die,...saves]=jobInfo(o.job)
 const box=(label,t)=>'<div class="box"><b>'+esc(t)+'</b><small>'+label+'</small></div>'
 const area=lined
 const row=(t,v,on)=>'<div class="score">'+(on?'●':'○')+' <b>'+signed(v)+'</b> '+t+'</div>'
 const skill=j=>o.bonus[j]+mod(o.a[basis[j]])
 return `<article class="sheet">
 <div class="identity"><div><strong>${esc(o.name)}</strong><small>Имя персонажа</small></div>
 ${box('Класс',o.job)+box('Происхождение',o.background)+box('Игрок',o.player)+box('Народ',o.race)+box('Мировоззрение',o.alignment)+box('Опыт / уровень',(o.xp||'____')+' / '+o.level)}</div>
 <div class="columns"><div class="col">
 <div class="scores"><div class="abilities">${attrs.map((t,j)=>'<div><small>'+t+'</small><strong>'+signed(mod(o.a[j]))+'</strong><b>'+o.a[j]+'</b></div>').join('')}</div>
 <div class="col">${box('Бонус владения',signed(p))}
 <section><h4>Спасброски</h4>${attrs.map((t,j)=>{const on=o.saves==='manual'?o['sv'+j]:saves.includes(j);return row(t,mod(o.a[j])+(on?p:0),on)}).join('')}</section>
 <section><h4>Навыки</h4>${skills.map((t,j)=>row(j===1?'Анализ':t,skill(j),trained(o,j))).join('')}</section></div></div>
 ${box('Пассивная внимательность',10+skill(3))}${area('Владения и языки',o.languages)}</div>
 <div class="col"><div class="trio">${box('КЗ',o.ac)+box('Инициатива',signed(mod(o.a[1])))+box('Скорость',o.speed??30)}</div>
 <section class="hits">Максимум хитов <b>${o.max}</b><strong>${pencil?'&nbsp;':o.hp}</strong><h4>Текущие хиты</h4></section>
 ${box('Временные хиты',' ')}
 <div class="pair">${box('Кости хитов',die?o.level+'d'+die:'')}<section>Успехи ○ ○ ○<br>Провалы ○ ○ ○<h4>От смерти</h4></section></div>
 ${area('Атаки и заклинания',o.attacks)}${box('Монеты',o.coins)}${area('Снаряжение и предметы',o.items)}</div>
 <div class="col">${box('Вдохновение','□')}${Object.entries(personalFields).map(([k,label])=>area(label,o[k])).join('')}</div></div>
 <footer>Г Р А Н Ь　 ✧　 ЛИСТ ПЕРСОНАЖА　 ·　 ● ВЛАДЕНИЕ　 ○ БЕЗ ВЛАДЕНИЯ</footer></article>`
}
function sheets(i){
 const list=i===undefined?g.heroes:[g.heroes[i]]
 if(!list.length)return
 modal.close()
 const paper=$('#paper')
 paper.dataset.tool=''
 paper.innerHTML='<div class="tools actions"><select aria-label="Страницы для печати"><option value="all">Оба листа</option><option value="main">Лист персонажа</option><option value="story">Только квента</option></select><small>Пометки стираются при закрытии</small>'+btn('Печать / PDF','print','gold')+tick('pencil','Оставить текущие хиты под карандаш',true)+btn('Закрыть','hide','outline')+'</div><div id="leaves"></div>'
 paper.hidden=false
 document.body.classList.add('preview');app.inert=true
 const annotate=drawingTools(paper)
 function draw(){
 const leaves=$('#leaves')
 leaves.innerHTML=list.map(o=>sheet(o,true)+storySheet(o)).join('')
 for(const page of leaves.querySelectorAll('.sheet')){
 page.dataset.part=page.classList.contains('biography')?'story':'main'
 annotate(page)
 const extra=document.createElement('div')
 extra.className='overflow';extra.dataset.part=page.dataset.part
 for(const el of page.querySelectorAll('.lined div,.box b,.identity strong,.storyTitle strong,.storyMeta')){
 if(el.scrollHeight<=el.clientHeight+1&&el.scrollWidth<=el.clientWidth+1)continue
 const label=el.parentElement.querySelector('h4,small').textContent
 extra.innerHTML+='<h4>'+esc(label)+'</h4><p>'+esc(el.textContent)+'</p>'
 el.textContent='См. далее';el.style.fontSize='8pt'
 }
 if(extra.children.length){
 extra.insertAdjacentHTML('afterbegin','<h2>'+esc(list[Math.floor(Array.from(leaves.querySelectorAll('.sheet')).indexOf(page)/2)].name)+' · Продолжение</h2>')
 page.after(extra)
 }
 }
 }
 paper.querySelector('select').onchange=e=>{
 const mode=e.target.value
 let first=true
 for(const el of $('#leaves').children){
 el.hidden=mode!=='all'&&mode!==el.dataset.part
 el.style.breakBefore=first?'auto':'page'
 if(!el.hidden)first=false
 }
 paper.querySelector('.tick').hidden=mode==='story'
 paper.scrollTop=0
 }
 paper.querySelector('input').onchange=e=>{
 leavesUpdate(e.target.checked)
 }
 function leavesUpdate(empty){
 paper.querySelectorAll('.hits strong').forEach((el,j)=>el.textContent=empty?' ':list[j].hp)
 }
 draw();paper.scrollTop=0
}
function hidePaper(){
 $('#paper').hidden=true;$('#paper').innerHTML='';document.body.classList.remove('preview');app.inert=false
}

// Annotations live only in the open preview. Printing includes the transparent canvas.
function drawingTools(paper){
 let tool=''
 const controls=paper.querySelector('.tools')
 const tools=document.createElement('span')
 for(const [id,name] of [['pen','Карандаш'],['eraser','Ластик']]){
 const button=document.createElement('button')
 button.textContent=name;button.className='outline'
 button.onclick=()=>{
 tool=tool===id?'':id
 paper.dataset.tool=tool
 for(const b of tools.children)b.classList.toggle('selected',b===button&&!!tool)
 }
 tools.append(button)
 }
 controls.append(tools)
 return function attach(page){
 const canvas=document.createElement('canvas')
 canvas.width=1588;canvas.height=2238
 page.append(canvas)
 const ctx=canvas.getContext('2d')
 function point(e){
 const r=canvas.getBoundingClientRect()
 return [(e.clientX-r.left)*canvas.width/r.width,(e.clientY-r.top)*canvas.height/r.height]
 }
 canvas.onpointerdown=e=>{
 if(!tool)return
 canvas.setPointerCapture(e.pointerId)
 ctx.lineCap=ctx.lineJoin='round'
 ctx.globalCompositeOperation=tool==='pen'?'source-over':'destination-out'
 ctx.lineWidth=tool==='pen'?3:42
 ctx.strokeStyle='#273446'
 ctx.beginPath();ctx.moveTo(...point(e));ctx.lineTo(...point(e));ctx.stroke()
 }
 canvas.onpointermove=e=>{
 if(!canvas.hasPointerCapture(e.pointerId))return
 ctx.lineTo(...point(e));ctx.stroke()
 }
 }
}

const vm=require('node:vm'),assert=require('node:assert/strict')
vm.runInNewContext(['extras','dice','app'].map(f=>require('node:fs').readFileSync(__dirname+'/'+f+'.js','utf8')).join('\n')+`
validate(g)
assert.equal(g.beasts.length,36)
expand(g);assert.equal(g.beasts.filter(o=>o.npc).length,16)
for(const n of [4,6,8,10,12,20])assert.equal(mesh(n).faces.length,n)
assert.equal(prof(5),3);assert.equal(prof(17),6)
g.heroes[0].note='SECRET'
const leaf=sheet(g.heroes[0],true)
assert(!leaf.includes('SECRET'))
assert(leaf.includes('Меч'))
for(const t of skills)assert(leaf.includes(t.split(' ')[0]))
const hero={...g.heroes[0]}
for(const k of [...Object.keys(personalFields),...Object.keys(storyFields)])hero[k]='value_'+k
const first=sheet(hero,true),second=storySheet(hero)
for(const k of Object.keys(personalFields))assert(first.includes('value_'+k))
for(const k of Object.keys(storyFields)){
 assert(second.includes('value_'+k))
 assert(!first.includes('value_'+k))
}
assert(!second.includes('SECRET'))
assert(storySheet({...hero,goals:'<goal>'}).includes('&lt;goal&gt;'))
validate(campaign('test'))
assert.equal(skills.length,18)
assert.equal(basis.length,18)
assert.equal(mod(9),-1)
for(const n of [4,6,8,10,12,20,100,23]){
const v=roll(n,3,-2)
assert(v>=1&&v<=3*n-2)
}
const original=crypto
let sample=0
crypto={getRandomValues(buffer){buffer[0]=sample++}}
for(const sides of [2,4,6,8,10,12,20,23,100,10000]){
 sample=0
 const cycles=Math.floor(65536/sides)
 const counts=Array(sides).fill(0)
 for(let i=0;i<cycles*sides;i++)counts[rollDie(sides)-1]++
 assert(counts.every(n=>n===cycles))
 assert.equal(rollDie(sides),1)
 assert.equal(sample,65537)
}
sample=65535
assert.equal(d20(),1)
assert.equal(sample,65537)
crypto=original
display('places',0)
assert(app.innerHTML.includes('Сумеречный Брод'))
assert(!app.innerHTML.includes('мельник'))
display('beasts',0)
assert(!app.innerHTML.includes('Клинок'))
for(page of Object.keys(nav))render()
g.heroes[0].hp='<script>'
assert.throws(()=>validate(g))
`,{assert,crypto:require('node:crypto').webcrypto,document:{querySelector:s=>s==='#history'?null:{close(){}},addEventListener(){}},localStorage:{getItem(){},setItem(){}}})

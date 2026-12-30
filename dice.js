// Orthographic projection of convex dice. Orient the rolled face toward the camera.
const dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0)
const cross=([x,y,z],[a,b,c])=>[y*c-z*b,z*a-x*c,x*b-y*a]
const sub=(a,b)=>a.map((v,i)=>v-b[i])
const unit=a=>a.map(v=>v/Math.hypot(...a))
const project=(p,basis)=>basis.map(axis=>dot(p,axis))
const shapes={}
function mesh(n){
 if(shapes[n])return shapes[n]
 const points=[],faces=[],phi=(1+Math.sqrt(5))/2
 const signs=[-1,1]
 if(n===10){
 points.push([0,0,1.15],[0,0,-1.15])
 const h=1.15*Math.tan(Math.PI/10)**2
 for(let i=0;i<10;i++)points.push([Math.cos(i*Math.PI/5),Math.sin(i*Math.PI/5),i%2?-h:h])
 }else{
 for(let x of signs)for(let y of signs){
 for(let z of signs)if(n===6||n===12||n===4&&x*y*z===1)points.push([x,y,z])
 if(n===20||n===12){
 const a=n===20?x:x/phi,b=phi*y
 points.push([0,a,b],[a,b,0],[b,0,a])
 }}
 if(n===8)for(let x of signs)points.push([x,0,0],[0,x,0],[0,0,x])
 }
 // A supporting plane contains exactly one polygon of the hull.
 const seen=new Set()
 for(let i=0;i<points.length;i++)for(let j=i+1;j<points.length;j++)for(let k=j+1;k<points.length;k++){
 const a=points[i],normal=unit(cross(sub(points[j],a),sub(points[k],a)))
 const d=dot(normal,a)
 if(d<0)normal.forEach((v,m)=>normal[m]=-v)
 if(!d||points.some(p=>dot(p,normal)>Math.abs(d)+1e-6))continue
 const verts=points.filter(p=>Math.abs(dot(p,normal)-Math.abs(d))<1e-6)
 const key=verts.map(p=>points.indexOf(p)).join()
 if(seen.has(key))continue
 seen.add(key)
 const center=normal.map((_,m)=>verts.reduce((s,p)=>s+p[m],0)/verts.length)
 const up=unit(sub(center,verts[0])),right=cross(up,normal)
 const angle=p=>Math.atan2(dot(sub(p,center),up),dot(sub(p,center),right))
 verts.sort((a,b)=>angle(a)-angle(b))
 faces.push({normal,verts,center,up,right})
 }
 return shapes[n]={faces,radius:Math.max(...points.map(p=>Math.hypot(...p)))}
}
function paint(ctx,n,value,x,y,r,t,index,percent){
 const {faces,radius}=mesh(n),target=faces[value-1]||faces[0]
 const basis=[target.right,target.up,target.normal],spin=(1-t)**2
 const a=spin*(10+index%4)+.17,b=spin*14-.1
 const rotate=p=>{
 const [x,y,z]=project(p,basis),u=x*Math.cos(a)-z*Math.sin(a),w=x*Math.sin(a)+z*Math.cos(a)
 return [u,y*Math.cos(b)-w*Math.sin(b),w*Math.cos(b)+y*Math.sin(b)]
 }
 ctx.save()
 ctx.translate(x-spin*r*1.6,y)
 const jump=(1-t)*Math.abs(Math.sin(t*3*Math.PI))*r*.8
 ctx.fillStyle='#050714aa';ctx.beginPath();ctx.ellipse(0,r*.78,r*.78-jump*.35,r*.15,0,0,7);ctx.fill()
 ctx.translate(0,-jump)
 ctx.scale(r/radius,r/radius)
 ctx.lineJoin='round';ctx.lineWidth=1.6*radius/r
 for(const [i,f] of faces.entries()){
 const normal=rotate(f.normal)
 if(normal[2]<=0)continue
 const light=dot(normal,[-.42,-.55,.72])
 ctx.beginPath()
 for(const p of f.verts){const [x,y]=rotate(p);ctx.lineTo(x,y)}
 ctx.closePath()
 const grad=ctx.createLinearGradient(-1,-1,1,1)
 grad.addColorStop(0,'hsl(199 48% '+(34+light*25)+'%)')
 grad.addColorStop(1,'hsl(235 45% '+(17+light*13)+'%)')
 ctx.fillStyle=grad;ctx.fill();ctx.strokeStyle='#edc889';ctx.stroke()
 const [cx,cy]=rotate(f.center),[ux,uy]=rotate(f.right),[vx,vy]=rotate(f.up)
 ctx.save();ctx.transform(ux,uy,vx,vy,cx,cy)
 const number=i===0&&value>n?value:i+1
 const size=Math.hypot(...sub(f.center,f.verts[0]))*(n===20?.55:n===10?.48:.73)
 ctx.font='bold '+size*100+'px Georgia';ctx.scale(.01,.01)
 ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#fff4d7'
 ctx.fillText(percent?String(number%10)+(index%2?"":"0"):number,0,2,size*145);ctx.restore()
 }
 ctx.restore()
}
let stopDice=()=>{}
function toss(n,values,b,total){
 stopDice()
 if(data.flat||typeof window==='undefined')return
 const tray=document.createElement('div')
 tray.className='tray'
 const standard=[4,6,8,10,12,20].includes(n)
 const set=values.slice(0,n===100?4:8).flatMap(v=>n===100?[Math.floor(v%100/10)||10,v%10||10]:[v])
 tray.innerHTML='<canvas width="1000" height="500"></canvas><div></div><small>Нажмите, чтобы закрыть</small>'
 ;(modal.open?modal:document.body).append(tray)
 const ctx=tray.querySelector('canvas').getContext('2d')
 let start=performance.now(),frame
 stopDice=()=>{cancelAnimationFrame(frame);tray.remove()}
 tray.onclick=stopDice
 function draw(now){
 const t=matchMedia('(prefers-reduced-motion: reduce)').matches?1:Math.min(1,(now-start)/1050)
 ctx.clearRect(0,0,1000,500)
 const cols=Math.min(4,set.length),rows=Math.ceil(set.length/cols)
 set.forEach((v,i)=>paint(ctx,standard?n:n===100?10:6,v,(i%cols+.5)*1000/cols,(Math.floor(i/cols)+.5)*500/rows+20,Math.min(185/rows,440/cols),t,i,n===100))
 if(t<1)frame=requestAnimationFrame(draw)
 else{
 tray.querySelector('div').textContent=values.length===1&&!b?'d'+n+'　·　'+total:(n===100?'d100 · ':!standard?'d'+n+' · ':'')+values.slice(0,8).join(' + ')+(values.length>8?' …':'')+(b?' '+signed(b):'')+' = '+total
 }
 }
 frame=requestAnimationFrame(draw)
}

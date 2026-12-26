// 在 Beyond the Storm-new/game 下执行 node /路径/首轮.mjs
import {pathToFileURL} from 'node:url'
const core = file => import(pathToFileURL(process.cwd()+'/src/core/'+file+'.ts'))
const {newGame,cmdStartFocus,advance}=await core('game')
const {DEFAULT_ROOM}=await core('rooms')
const {localCalendar}=await core('focus')
const {present}=await core('view')
const start=new Date(2026,11,20,9).getTime()
const count=(obj,key)=>obj[key]=(obj[key]??0)+1
for(const category of ['none','code','study','write','other']){
 const hist=Array.from({length:120},()=>({})),rooms={},last={},activity={}
 let jar=0
 for(let i=0;i<200;i++){
  const g=newGame((i*1047290137+703) % 2147483648)
  if(category!=='none') cmdStartFocus(g,start,localCalendar,{category,preset:{kind:'countdown',focusMin:25,breakMin:5}})
  for(let k=1;k<=120;k++){
   const wall=start+k*15000
   advance(g,{wall,verifiedMs:15000},localCalendar)
   const s=present(g,wall,localCalendar),room=s.stage.room||'outside'
   if(k<=100)count(rooms,room)
   count(hist[k-1],room)
   if(k===100){
    count(last,s.actor.whereabouts)
    count(activity,s.stage.label)
    jar+=+(s.jar.cones>0)
   }
  }
 }
 console.log(category,{rooms,last,activity,jar})
 console.log('每15秒在观测间的人数',hist.map(h=>h[DEFAULT_ROOM]||0).join(','))
 if(category==='code')console.log('timeline',JSON.stringify(hist))
}

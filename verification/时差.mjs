// 在 Beyond the Storm-new/game 下执行 node /路径/首轮.mjs
import {pathToFileURL} from 'node:url'
const core = file => import(pathToFileURL(process.cwd()+'/src/core/'+file+'.ts'))
const {newGame,cmdStartFocus,advance}=await core('game')
const {DEFAULT_ROOM}=await core('rooms')
const {localCalendar}=await core('focus')
const {present}=await core('view')
const start=new Date(2026,11,20,9).getTime()
for(const delay of [0,2,5,10,15,30,45,60,90]){
 const samples={},ends={}
 for(let i=0;i<200;i++){
  const g=newGame((i*1047290137+703) % 2147483648)
  for(let k=1;k<=delay*4;k++)advance(g,{wall:start+k*15000,verifiedMs:15000},localCalendar)
  const t=start+delay*60000
  cmdStartFocus(g,t,localCalendar,{category:'code',preset:{kind:'countdown',focusMin:25,breakMin:5}})
  for(let k=1;k<=100;k++){
   const wall=t+k*15000
   advance(g,{wall,verifiedMs:15000},localCalendar)
   const room=present(g,wall,localCalendar).stage.room||'outside'
   samples[room]=(samples[room]||0)+1
   if(k===100)ends[room]=(ends[room]||0)+1
  }
 }
 console.log(JSON.stringify({delay,samples,ends}))
}

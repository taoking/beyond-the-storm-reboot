// 在 Beyond the Storm-new/game 下执行 node /路径/观察.mjs
import {pathToFileURL} from 'node:url'
const core = file => import(pathToFileURL(process.cwd()+'/src/core/'+file+'.ts'))
const {newGame,cmdStartFocus,advance}=await core('game')
const {roomOf,DEFAULT_ROOM}=await core('rooms')
const {localCalendar}=await core('focus')
const start=new Date(2026,11,20,9).getTime()
for(const category of ['none','code','study','write']){
 const stats=()=>({blocks:0,samples:0,obs:0,hearth:0,both:0,away:0,noObs:0,noBoth:0,jar:0,at25:0,at25Both:0})
 const pair=[stats(),stats()]
 for(let seed=0;seed<100;seed++){
  const g=newGame(seed)
  if(category!=='none')cmdStartFocus(g,start,localCalendar,{category,preset:{kind:'countup'}})
  for(let block=0;block<12;block++){
   const s=pair[+!!block]
   let obs=0,both=0
   for(let i=1;i<=100;i++){
    advance(g,{wall:start+(100*block+i)*15000,verifiedMs:15000},localCalendar)
    const room=roomOf(g.world.actor.place),o=room===DEFAULT_ROOM,h=room==='hearth_room'
    s.samples++; obs+=+o; both+=+(o||h); s.hearth+=+h; s.away+=+(!room)
    if(i===100){s.at25+=+o;s.at25Both+=+(o||h)}
   }
   s.blocks++;s.obs+=obs;s.both+=both;s.noObs+=+!obs;s.noBoth+=+!both;s.jar+=+(g.world.jar.cones>0)
  }
 }
 console.log(category,JSON.stringify(pair))
}

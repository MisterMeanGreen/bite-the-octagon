// The score of Bite the Octagon: the picture of each moment, drawn on one canvas. Each clip of video.json has its part.
import type {Frame} from '@pve/engine/scene'
import type {Library} from './cabaret'
import {stage,type Stage} from './_stage'
import {breath,hide,one,table,tell,wire} from './_verse'
import {replyA,replyB} from './_reply'
import {clocks,lies,portrait,print} from './_night'
import {gates,street,sun} from './_gates'
import {moon,sign} from './_finale'
import {transitions} from './_transitions'
import {version} from './_version'
import {exp,G,type C} from './_motion'

/** The part of each clip. `reply` has two versions (_version.ts). */
const CLIPS:Record<string,(st:Stage)=>void>={wire,breath,hide,tell,table,one,reply:version==='A'?replyA:replyB,clocks,doubt:print,why:print,portrait,lies,daylight:gates,parade:gates,sun,street,found:sign,octagon:sign,moon}

export function draw(c:C,L:Library,f:Frame,id:string){
 const st=stage(c,L,f,id)
 const {t,phrases,snare,gong,done,field,type,border}=st
 c.save();c.lineJoin='round'
 field(0,border,1920,1080-2*border)
 CLIPS[id]?.(st)
 transitions(st)
 // 2.35:1 lyric rail. Let individual characters pick up the light at their sung onset.
 done()
 const row=phrases.findIndex(a=>t>=a.start-.016&&t<a.end)
 if(row>0&&t<33.223){
   const z=phrases[row],a=t<22.5?45:36,cell=a*1.12
   ;[...z.text].forEach((v,i)=>{
      const d=t-z.chars[i],y=1080-border*.51
      type(v,960+(i-(z.text.length-1)/2)*cell,y-(d>0?4*exp(-d*12):0),a,d<-.014?'#b8b6ac':d<.14?G:'#fff8e7','Song')
   })
 }
 done()
 return {flash:.135*gong+.022*snare,ca:.9+2.5*gong,grain:.04}
}

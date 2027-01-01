// The three portraits of 0:17, in three arrangements (A contact sheet, B cut paper, C accordion: see _panels.ts).
// The three backing voices share one source and one exposure list.
// Track 42 accents at 17.1699, 17.3910, 17.6188, 17.8766, 18.0868.
import type {Stage} from './_stage'
import {pendulum,sin,cos,PI,exp,abs,min,max,out,mod} from './_motion'

export function triptych(st:Stage,kind:string){
 const {c,t,u,point,done,rect,line,paint,edge,ring,disk,bg,field,band,cut,swing}=st
   const ink='#17151a',paper='#f6ebce',scarlet='#ef193e',gold='#efbf6b'
   const times=[17.1699,17.3910,17.6188,17.8766]
   const down=u(17.326,17.45),lower=u(17.561,17.68),echo=u(17.821,17.947)
   const weights=[1-down,down-lower+echo,lower-echo]
   const coil=(dt:number)=>dt<0?0:sin(29*dt)*exp(-10*dt)*1.56
   const face=(i:number,x:number,y:number,h:number,a:number)=>{
     cut('lead',mod(39+(t-17.17)*28-i*4,103),x,y,h,a)
   }
   const mono=()=>{
     c.save();c.globalCompositeOperation='saturation'
     rect(-2600,-1600,5400,3600,'#888888');done()
   }
   field(1310,126,610,828)
   for(let i=0;i<3;i++){
     const focus=weights[i],swing=i===1?-1:1
     const dt=t-times[i],snap=coil(dt)+(i===1?coil(t-times[3]):0)
     const pose=pendulum(dt,.78)+(i===1?pendulum(t-times[3],.62):0)
     const y=268+272*i
     if(kind==='A'){
       // An advancing contact print. The sprocket holes catch on the beat.
       const at=17.17+i*.033,travel=1-out((t-at)/.225),release=u(17.943+.023*i,18.048+.023*i)
       const x=1347+599*(travel+release)-25*coil(t-at-.067)
       if(x>=1920)continue
       point(x,y+16*travel-8*snap)
       rect(0,-132,600,264,ink)
       field(34,-123,554,246)
       point(-x,-y)
       bg(14,1.1,5*snap,9*pose)
       done()
       rect(30,-127,585,254,'#19171a4c')
       face(i,312+14*pose+52*travel,-30+13*travel-6*snap,579+49*focus+35*snap,.045*swing*pose)
       mono()
       rect(32,-127,571,254,'rgba(26,20,21,'+(.17-.16*focus)+')')
       done()
       line(32,-123,586,-123,2,paper);line(32,123,586,123,2,paper)
       line(33,-122,33,122,2,paper)
       const drag=27*mod(1.2*down+1.1*lower+echo+2*travel,1)
       field(0,-127,32,254)
       for(let n=-6;n<=5;n++){
         const y0=27*n+drag
         c.beginPath();c.roundRect(9,y0-7,15,13,2.3);paint(abs(y0)<15?scarlet:'#aba496')
       }
       done()
       rect(34,-22-42*focus,7+6*focus,44+84*focus,scarlet)
       for(let j=0;j<=i;j++)rect(48+j*13,96,7,15,paper)
       done()
     }else if(kind==='B'){
       // Three independent cuts of folded black paper. Share the two internal
       // boundaries so the knife edges never intersect during the counter-swing.
       const at=17.17+i*.031,enter=1-out((t-at)/.246),leave=u(17.932+.022*i,18.044+.025*i)
       const slide=613*(enter+leave)-23*coil(t-at-.069)
       if(slide>605)continue
       const x=1342+slide+(i===1?28:0)-9*focus
       const a=-.085-.034*pendulum(t-17.391,.76),b=.078+.043*pendulum(t-17.6188,.77)
       const top=[.015,a,b][i],base=[a,b,-.016][i]
       const topY=(v:number)=>y-133+(v-1630)*top
       const bottomY=(v:number)=>y+133+(v-1630)*base
       const l1=x+(i===1?0:43),l2=x+(i===1?49:0),right=2006
       const blade=(dx:number,dy:number)=>{
         c.beginPath()
         c.moveTo(l1+dx,topY(l1)+dy);c.lineTo(right,topY(right)+dy)
         c.lineTo(right,bottomY(right)+dy);c.lineTo(l2+dx,bottomY(l2)+dy)
         c.closePath()
       }
       blade(-17,5);paint(ink)
       blade(-11,1);paint(scarlet)
       blade(0,0);paint(ink)
       c.save();c.clip()
       bg(14,1.14,-34*enter,9*swing*pose)
       rect(1300,120,680,860,'#24212485')
       mono()
       // A small offset ink impression, attached to the outer contour only.
       c.save()
       c.filter='grayscale(100%) contrast(112%)'
       c.shadowColor=focus>.42?'#ed1b3f':'#f3dfbc'; c.shadowOffsetX=swing*(6+5*focus);c.shadowOffsetY=3
       face(i,1635+(i===1?34:-4)+swing*(24*pose-111*enter),y-34+9*snap,
            557+76*focus+32*snap+swing*19,swing*(.08+.095*pose-.26*enter))
       done()
       rect(1300,120,680,860,'rgba(30,22,25,'+(.145*(1-focus))+')')
       // An ivory cut edge and a shorter red overprint.
       line(l1,topY(l1),right,topY(right),8,paper)
       const tip=l1+58+127*focus+23*snap
       line(l1,topY(l1)+6,tip,topY(tip)+6,7,scarlet)
       line(l2,bottomY(l2),right,bottomY(right),7,ink)
       done()
     }else{
       // Brass shutters track the loudest voice. Only the gate changes aspect.
       // The photographic image itself is always scaled uniformly.
       const rise=u(17.17+.021*i,17.337+.021*i),shut=u(17.927+i*.022,18.05+i*.023)
       const open=rise*(1-shut)
       const top=138+214*i+174*(i===0?0:i===1?weights[0]:weights[0]+weights[1])
       const high=204+174*focus,cy=top+high/2,hh=high*open/2
       if(hh<1)continue
       const x=1638+53*(1-open),w=283+9*focus
       point(x,cy)
       function gate(inset:number){
         const side=w-inset,r=max(.1,hh-inset),corner=min(42,r*.62)
         c.beginPath()
         c.moveTo(-side+corner,-r);c.lineTo(side-corner,-r);c.lineTo(side,-r+corner)
         c.lineTo(side,r-corner);c.lineTo(side-corner,r);c.lineTo(-side+corner,r)
         c.lineTo(-side,r-corner);c.lineTo(-side,-r+corner);c.closePath()
       }
       gate(0);paint(ink)
       if(hh>9){
         gate(7);c.save();c.clip()
         rect(-310,-230,620,460,'#2a292d')
         ring(0,2,188+31*focus,'#69666a',2,0,1)
         for(let j=0;j<40;j++){
           const angle=j*PI/20+t*.47
           band(207*cos(angle),207*sin(angle),angle,j%5===0?36:12,2,'#827d75')
         }
         face(i,11*pose,-27-8*focus-6*snap,466+234*focus+31*snap,.07*pose)
         mono()
         rect(-310,-240,620,480,'rgba(23,20,26,'+(.29*(1-focus))+')')
         done()
       }
       gate(3);edge(gold,2+2*focus)
       if(hh>31){
         const dash=14+40*focus
         for(const d of [-1,1]){
           line(d*(w-27),-dash,d*(w-27),dash,2,gold)
           disk(d*(w-27),0,6+6*focus,focus>.41?scarlet:paper,0,PI/8)
         }
       }
       done()
     }
   }
   done()
}

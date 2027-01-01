// 0:00 to 0:11. The wire, the gasp, the first solo, the circle that gets eight sides, and the first STOP.
import {cable} from './_wire'
import type {Stage} from './_stage'
import {s,hit,pendulum,sin,cos,PI,round,floor,min,max,D,I,V,O,W,G,lerp,out} from './_motion'

export function wire(st:Stage){
 const {c,t,u,point,done,tint,line,oct,edge,ring,disk,plate,cut,clock,hands,star}=st
   // Follow the inked wire, including the jitter of the animation cels. The light
   // jumps the last gap into the iris on the fourth beat of the pickup.
   const frame=min(42,floor(t*12)),sub=t*12-frame
   const pan=frame<=2?0:frame===3?-.5*sub:frame<=24?.5-sub:0
   const zoom=1+.106*u(.012,.29)-.106*u(2.036,2.429)
   const shift=frame===3?75-151*sub:frame>=4?151*pan:0
   point(960+shift*zoom,540,0,zoom)
   plate('in'+frame+'.jpg',-960,-414,1920,828)
   c.translate(-960,-540)
   if(t<1.81){
     const path=cable[frame],a=path[0][0],b=path[path.length-1][0]
     const x=min(b,max(a,650+490*t-215*u(1.07,1.64)-shift+145*u(1.58,1.786)))
     function Y(px:number){
       for(let i=1;i<path.length;i++){
         const [x1,y1]=path[i-1],[x2,y2]=path[i]
         if(px<=x2)return lerp(y1,y2,s((px-x1)/(x2-x1)))
       }
       return path[path.length-1][1]
     }
     const y=Y(x),show=1-u(1.718,1.808)
     const pulse=hit(t,[.0,.3462,.8077,1.2692,1.7308],.098)
     tint(show)
     c.save();c.lineCap='round'
     for(let j=20;j>0;j--){
       const r=x-11*(j-1),l=r-11
       if(l<a)continue
       tint((1-j/21)*.93)
       line(l,Y(l),r,Y(r),2+.55*(21-j),j>7?'#ffd465':'#fff4b1')
       done()
     }
     done()
     const light=c.createRadialGradient(x,y,1,x,y,97+pulse*38)
     light.addColorStop(0,'#fffadc');light.addColorStop(.22,'#ffc14b96');light.addColorStop(1,'#ef812000')
     c.fillStyle=light;c.fillRect(x-150,y-150,300,300)
     star(x,y,48+23*pulse,'#ffefa7');star(x,y,32+11*pulse,'#fffbe7')
     done()
   }
   if(frame>=20&&frame<30){
      const cx=[1771,1619,1469,1318,1168,1092,1092,1081,1108,1083][frame-20]
      const cy=[565,565,565,565,565,565,343,365,350,357][frame-20]
      const appear=u(1.678,1.87),open=u(2.10,2.445),r=124+66*(1-appear)+183*open
      tint(.78*appear*(1-open))
      ring(cx,cy,r,W,3,-.31*(1-appear)+.54*open)
      clock(cx,cy,r-12,.9*appear,G)
      hands(cx,cy,r-21,PI*1.28+2.69*appear+1.7*open,O)
      done()
   }
   done()
   if(t>=3){
    const z=out((t-3)/.15),b=out((t-3.1154)/.34)
    const pull=u(3.397,3.546)
    point(1220-175*pull,702-114*pull,-.15*(1-b)+.124*pull,z*(.8+1.4*b+.94*pull))
    disk(0,0,91,D,0);ring(0,0,85,G,3);ring(0,0,91,D,1)
    c.save();oct(0,0,80);c.clip();cut('j',18,0,-18,232);(()=>{
      // Hold the eye anchor and silhouette. Ease three nearby mouth
      // exposures over the pull-in, feathering only inside the beard.
      const u=Math.max(0,Math.min(1,(t-3.105)/.405))
      const progress=3*u*u*(3-2*u)
      for(let step=1;step<=3;step++){
        const weight=Math.min(1,progress-step+1)
        if(weight<=0)break
        for(const edge of [3,2,1,0]){
          c.save()
          c.beginPath()
          c.ellipse(-3,13,15+edge*2,7+edge*2,0,0,Math.PI*2)
          c.clip()
          c.globalAlpha*=weight/(4-(3-edge)*weight)
          cut('j',18-step,0,-18,232)
          c.restore()
        }
      }
    })();done();done()
   }
   // WIRE_BASE_END
}

export function breath(st:Stage){
 const {t,p,lt,u,done,tint,fill,bg,cut,onFilm,vox,latin,kana}=st
   if(t<3.7569){
     bg(0,1.36,210);fill(D,.39);const z=out(lt/.135)
     cut('j',onFilm(563.92+(t-3.5234)*15),960,508-110*z,720+760*z)
     latin('!',310,555,130,560,W,-.15,12,V);latin('!',1610,555,130,560,W,.15,12,V)
   }else{
     bg(0,1.02+.08*p);fill('#10222b',.53)
     const e=out((t-3.7569)/.32);tint(.53)
     latin('OH!',960,530,2110-350*e,750,V,-.054);done()
     const catchUp=u(4.345,4.605),lean=pendulum(t-4.01,.66)
     const X=965+315*catchUp+36*lean,Y=407+42*e+17*lean,H=1340-212*e+45*lean
     if(t<4.043)cut('j',onFilm(224.34+(t-3.7569)*15),X,Y,H,-.09*(1-e)+.077*lean)
     if(t>3.971){tint(u(3.971,4.043));cut('vox',vox(0),X,Y,H,.077*lean+.055*catchUp);done()}
     kana(1,0,384,518,432,W,-.1,-700,0,'Lead',13,V)
     kana(1,1,1375,493,186,G,.07,600,0);kana(1,2,1620,651,204,W,-.05,700,0,'Lead',9,I,-.087)
   }
}

export function hide(st:Stage){
 const {t,p,lt,u,point,done,tint,fill,ring,disk,bg,band,guest,lead,type,kana,clock}=st
   bg(1,1.05+.11*p,-50*p)
   fill(D,.17)
   // Slide in from the right to take the empty chair.
   const k=out(lt/.19)
   disk(1280,516,420,'#af281b',0,.025+lt*.094)
   ring(1280,516,399,G,5,.025+lt*.094)
   clock(1280,516,349,lt*.7,W)
   const drift=u(5.397,5.68)
   lead(2,2,965+315*u(4.345,4.605)-320*drift,434,1140+78*drift,.05*(1-k))
   const h=1-u(4.58,4.96)
   tint(h);type('奪',335-365*(1-h),536,493,W,'Lead',-.11,1,12,V);done()
   kana(2,0,394,516,455,W,-.072,0,-640,'Lead',14,V)
   kana(2,1,660,635,237,G,.058,-100,420)
   kana(2,2,828,778,204,W,-.1,-50,370)
   if(t>=4.87&&t<5.29){
     const z=u(4.87,5.05)-u(5.1,5.29)
     point(1300,431,-.047)
     guest('Hide',min(315,419*z-36),-61.5,0,.70,149.24,155.6,-1,53)
     done()
     band(1300,431,-.047,838*z,124,I)
     if(z>.8)type('隠',1300,431,91,W)
   }
}

export function tell(st:Stage){
 const {t,p,lt,kick,u,fill,ring,bg,lead,kana,clock}=st
   const k=out(lt/.21);bg(t<6.33?2:3,1.13+.05*p)
   fill(I,.29)
   // Give the verse one solo before the antiphonal cuts.
   clock(960,520,403,-lt*.3,'#fdc15b')
   ring(960,520,424+14*kick,G,6,lt*.2)
   lead(3,t<6.33?3:5,1285-325*u(5.397,5.68),443,1100+96*(1-k)+66*u(6.24,7.39))
   kana(3,0,336,347,357,W,-.119,0,510,'Lead',12,V)
   kana(3,1,589,720,216,G,-.021,0,280)
   kana(3,2,1357,333,242,W,.106,0,-348)
   kana(3,3,1630,420,231,W,.08,0,432)
}

export function table(st:Stage){
 const {t,p,lt,u,fill,ring,disk,bg,lead,kana,clock,star}=st
   bg(7,1.12-.10*p);fill(D,.24)
   const a=u(8.52,8.75),b=u(8.73,9.045)
   disk(960,540,448-18*b,'#9f2d27',1-b,PI*.25*b)
   ring(960,540,422,G,4,PI*.25*b,1-b)
   clock(960,540,387,.09*lt,'#efb268')
   lead(4,t<8.13?0:1,960,445+44*u(8.964,9.087),1120+95*a-136*u(8.951,9.09))
   const tabs=[[208,378,286],[428,578,226],[615,741,192],[1462,392,309],[1678,649,233]]
   tabs.forEach(([x,y,z],i)=>kana(4,i,x+(i<3?-1:1)*65*a,y,z,i===3?G:W,(i-2)*.057,0,i%2?390:-390,'Lead',10,V))
   if(a>0){
    const r=lerp(264,412,a)
    ring(960,540,r+10,V,49,b*PI*.25,1-b);ring(960,540,r,W,28,b*PI*.25,1-b)
    for(let i=0;i<8;i++){const z=PI/8+i*PI/4+PI*.25*b;star(960+r*cos(z),540+r*sin(z),32*b,G)}
   }
}

export function one(st:Stage){
 const {t,p,lt,q,u,done,tint,fill,disk,bg,cut,vox,lead,kana,rays}=st
   bg(8,1.18-.14*p);fill(I,.22)
   const a=out(lt/.34),b=u(10.67,10.927)
   for(const side of [-1,1]){
     const off=side<0?0:.19, echo=out((lt-off)/.35)
     const x=960+side*633*echo,y=611+50*(1-echo)-34*hit(t-off,q.lead)
     cut('vox',vox(side<0?7:8,t-off-.07),x,y,672,.079*side,-side)
   }
   disk(960,540,409-50*a,'#b92e27',0,-.05+.08*p)
   lead(5,2,960,489,1076-180*a)
   kana(5,0,237,389,394,G,-.08,-530,0,'Fat',8,V)
   kana(5,1,468,386,214,W,-.08,0,-340)
   kana(5,2,618,470,197,W,-.08,0,-350)
   for(let i=3;i<7;i++)kana(5,i,1288+(i-3)*151,330+67*(i-3),i===3?206:169,W,.11,0,-340)
   if(b>0){
    tint(b);fill(V,.91);rays(906,611,65,'#8c1923',.25)
    // Sample 39 starts on f328. Show the teeth, the open vowel, then the turn.
    // The lips meet on f333. All 21 exposures advance one frame at a time.
    const pose=334+round(30*t)-321,follow=u(11.264,11.534)
    const whip=u(10.936,11.126),settle=u(11.117,11.32)
    cut('j',pose,1261+(1-b)*960-310*follow+16*whip-7*settle,
      377+81*follow-15*whip+9*settle,1268-182*follow+29*whip-17*settle,-.07*u(11.264,11.39)-.012*whip+.012*settle);done()
   }
}

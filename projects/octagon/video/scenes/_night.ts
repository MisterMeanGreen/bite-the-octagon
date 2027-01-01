// 0:13 to 0:22. The wall of clocks, the black print, the painted frame and the brass octagon.
import {panels} from './_panels'
import {triptych} from './_triptych'
import type {Stage} from './_stage'
import {strike,redInk,hit,rebound,pendulum,take,sin,PI,round,floor,min,max,D,I,V,W,G,lerp,out,mod} from './_motion'

export function clocks(st:Stage){
 const {t,p,lt,bp,fill,ring,disk,bg,lead,kana,clock,hands}=st
   bg(11,1.08+.08*p,0,0,.03*sin(lt))
   fill('#321807',.16)
   const r=432-27*p
   disk(960,538,r+9,'#122232');ring(960,538,r,G,6,0,1)
   clock(960,538,r-12,-.23*lt,'#d99846',true)
   hands(960,538,r-18,.25+lt*2.84+.054*bp,G)
   const up=1-out(lt/.237)
   lead(8,t<13.734?5:t<14.61?4:0,960,440+244*up,1089+70*p-286*up,-.03-.132*up)
   const coords=[[308,386,347],[513,613,215],[604,802,145],[1367,297,210],[1520,528,206],[1657,743,234]]
   coords.forEach(([x,y,size],i)=>kana(8,i,x,y,size,W,-.15+.058*i,(i<3?1:-1)*420,0,'Lead',10,'#8a251a'))
}

export function print(st:Stage){
 const {c,id,t,p,lt,beat,bp,bop,u,point,done,rect,fill,line,bg,field,band,cut,onFilm,vox,latin,kana,rays}=st
   // Everything except the new impression is printed with one black plate.
   const early=id==='doubt',k=early?9:10,mov=min(227,max(182,round(t*12)))
   bg(mov===208?207:mov,1.15,.0,0,0,'m')
   fill(I,.45); const skip=t<16.238?0:t<17.17?1:t<18.1?2:3
   if(skip===0){
     for(let i=0;i<3;i++){
      field(i*640,0,634,1080)
      const n=floor(mod(t*16,13)),part=u(16.092,16.265)
      cut(i===1?'vox':'j',i===0?277+n:i===1?vox(6):294+n,320+640*i+part*(i===0?-420:i===1?398:341),i===1?420+39*part:487+18*sin(beat*PI+i),i===1?1330+130*bp:1040,(i-1)*.155-.08*part,i===2?-1:1)
      done()
      rect(i*640-6,0,12,1080,I)
     }
   }else if(skip===1){
     const wind=pendulum(t-16.2382,1.19),exit=u(17.031,17.18)
     latin('8',516-217*exit,532,784,1150,'#fdf1c8',.11-.202*wind-.27*exit)
     cut('j',onFilm(take(t,[[16.2382,420],[16.451,425],[16.72,429],[16.96,435],[17.17,438]])),1361-402*exit+118*(1-u(16.238,16.42)),459+17*exit,1280-75*exit,-.08+.069*exit)
   }else if(skip===2){
     const land=1-u(17.17,17.36),snap=u(17.962,18.103)
     cut('vox',vox(1),lerp(727+130*p,958,snap)+162*land,442-14*snap+34*land,1330+190*bp-119*land,-.138+.154*snap+.12*land)
   }else{
     // A single close-up answers the three strips.
     const e=out((t-18.10)/.27)
     rays(960,540,60,'#d7aa71',.12*p,250)
     cut('vox',vox(8),960,434-17*e,1260+30*e+49*bop,.019-.05*e)
   }
   c.save();c.globalCompositeOperation='saturation';fill('#888888');done()
   if(skip===2)triptych(st,panels)
   const red=redInk
   for(let i=0;i<11;i++){
    const r=mod(t*1110+i*316,3120)-630
    band(r,540,skip%2?.81:-.81,3+(i%3)*2,2030,i%3===0?'#fff2d566':'#fff2d51c')
   }
   if(skip===0){
    kana(9,0,393,523,533,red,-.132,-630,0,'Fat',12,I)
    kana(9,1,621,700,259,W,-.137,-480,0,'Fat',7,I)
    if(lt<.21){
      for(let i=0;i<7;i++){const x=140+300*i;band(x,540+(-1)**i*1366*out(lt/.21),-.226,360,1500,i%2?W:red)}
    }
   }else if(skip===1){
    const rock=pendulum(t-16.2382,1.13),peel=u(17.025,17.17)
    point(454+19*rock-287*peel,515+66*rock-18*rebound(t-16.2382)-40*peel,-.099+.331*rock-.25*peel,1,1+.16*rebound(t-16.2382));band(0,0,0,769,249,red);latin('EIGHT',0,0,637,181,W,0,0,I,strike(t-16.2382,.89));done()
    const reply=-.157*pendulum(t-16.47,.89)
    point(429-217*peel,778+119*reply-31*peel,reply-.19*peel)
    c.translate(-429,-778)
    band(429,778,-.09,688,207,D)
    for(let j=2;j<5;j++)kana(9,j,238+191*(j-2),797-19*(j-2),166,W,-.09,0,300,'Fat',6,I)
    done()
   }else if(skip===2){
    kana(10,0,318,525,518,red,-.078,-427,0,'Fat',14,I)
    kana(10,1,580,752,211,W,.033,0,310,'Fat',8,I)
    kana(10,2,1187,410,233,red,.18,0,-365,'Fat',7,I)
   }else{
    const pos=[[172,309],[385,403],[525,593],[1342,329],[1438,516],[1557,721],[1757,568]]
    fill(I,.20)
    pos.forEach(([x,y],i)=>kana(10,i,x,y,i===0?280:i===6?330:179,i<2?W:red,i<2?-.1:.12,0,245,'Fat',7,I))
   }
   for(let i=0;i<4;i++){
    const x=i%2?1870:50,y=i<2?173:907
    line(x-22,y,x+22,y,3,W);line(x,y-22,x,y+22,3,W)
   }
   if(t>18.72)for(let i=0;i<9;i++){
     const k=out((t-18.72-i*.012)/.18)
     band(112+215*i,540+1350*(1-k),-.14,242,1480,i%3===1?'#d7aa71':W)
   }
}

export function portrait(st:Stage){
 const {c,t,p,lt,bop,kick,u,point,done,tint,rect,oct,ring,disk,bg,field,band,guest,cut,vox,swing,kana,clock}=st
   // The sitter and two little moving portraits in the wallpaper.
   const drift=47*(u(18.94,20.54)-.5),zoom=1.053+.065*p
   bg(15,zoom,drift,0,.011*sin(lt*4))
   point(960+drift,540,.011*sin(lt*4),zoom)
   c.translate(-24,17);c.transform(1,.026,.033,1,0,0)
   field(-299,-348,599,696)
   rect(-306,-356,612,711,'#68c4b6')
   disk(0,-133,306,'#f1a06e')
   ring(0,-133,288,W,3,0,1)
   clock(0,-133,257,-.35*t,W)
   const nod=pendulum(t-20.02,.68),swap=u(20.00,20.095),advance=u(20.397,20.55)
   const sit=(pose:number)=>cut('vox',vox(pose),-6+31*nod,-38-bop*11+29*nod-40*advance,925+34*kick+142*advance,-.053+.07*p+.07*nod)
   if(swap<1)sit(5)
   if(swap>0){tint(swap);sit(9);done()}
   done();done()
   for(const d of [-1,1]){
    point(960+d*793,540+47*sin(lt*2),.09*d)
    if(d<0)guest('Left cameo',-3,-138,0,.72,575.27,598.85,1,55)
    else guest('Right cameo',4,-138,0,.65,582.11,607.82,-1,51)
    disk(0,0,150,G,0);disk(0,0,143,I,0);ring(0,0,134,'#cb8f4e',2)
    c.save();oct(0,0,130);c.clip();cut(d<0?'pink':'red',swing(lt*19,d<0?14:23),0,-38,d<0?485:404);done();done()
   }
   for(let j=0;j<6;j++){
    const right=j<3
    kana(11,j,right?1447:478,294+(j%3)*229,j===0?243:193,j===0?G:W,right?.034:-.034,right?330:-330,0,'Lead',7,'#763923')
   }
   if(lt<.22)for(let i=0;i<9;i++){
    band(112+215*i,540-1350*out((lt+i*.007)/.196),-.14,242,1480,i%3===1?'#d7aa71':W)
   }
}

export function lies(st:Stage){
 const {t,beat,u,fill,ring,disk,bg,cut,mic,lead,kana,scraps}=st
   // Each descending gong strips out one more of the nested frames.
   const g=t<21.577?0:t<22.039?1:2
   const k=hit(t,[20.6538,21.5769,22.0385],.14)
   bg(max(247,min(269,round(t*12))),1.085+.15*k,0,0,.026*sin(beat*PI),'m')
   fill(D,.28)
   for(let i=2-g;i>=0;i--){
    const r=397+162*i+64*k
    if(!i)disk(960,546,r,'#10202b',0,.064*(1-g))
    ring(960,546,r,i?V:G,i?18:6,.064*(1-g));ring(960,546,r+16,W,2,.064*(1-g))
   }
   const punchIn=u(21.436,21.585)
   if(g===0)lead(12,6,960,442,1024+90*k+253*punchIn,-.075*punchIn)
   else cut('lead',mic(),960,g===1?435:453,1010+118*g+110*k+63*(1-u(21.574,21.734)),.04*(1-g)-.075*(1-u(21.574,21.734)))
   const pos=[[308,432,407],[516,718,212],[1335,368,206],[1544,466,277],[1697,682,229],[1397,807,211]]
   pos.forEach(([x,y,size],i)=>kana(12,i,x,y,size,i===0?G:W,i<2?-.105:.093,i<2?-410:410,0,'Lead',13,V))
   scraps(34,3,1.75)
   if(t>22.3){const r=1160*(1-u(22.30,22.54));ring(960,540,r,G,85,.15);ring(960,540,r+120,V,156,.15)}
}

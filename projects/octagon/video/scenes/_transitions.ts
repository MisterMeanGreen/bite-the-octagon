// What crosses a cut: the clock hand, the strips, the brass aperture, the stars, the flanks, the green gate and the prop.
import type {Stage} from './_stage'
import {redInk,sin,cos,PI,D,I,V,W,G,T,lerp} from './_motion'

export function transitions(st:Stage){
 const {t,u,point,done,tint,ring,disk,band,stop,star}=st
 // Follow the hand of the clock out of the first STOP.
 if(t>11.257&&t<11.554){
    const e=u(11.257,11.554)
    point(960,1009,lerp(1.55,-1.55,e))
    band(0,-631,0,158,1615,I);band(53,-643,0,12,1700,G)
    band(99,-622,0,29,1700,V);band(139,-622,0,5,1700,W)
    for(let i=0;i<10;i++)band(3,-151-i*106,0,61,4,G)
    disk(0,0,151,G);disk(0,0,126,V);done()
 }
 // The dividers of the three-up print become the downstroke on EIGHT.
 if(t>16.087&&t<16.402){
   const e=u(16.087,16.402),th=sin(PI*e)
   for(let i=0;i<3;i++){
     const x=637+i*640+1447*(e-.5)
     band(x,540,-.088,256*th,1240,i===1?redInk:I)
     band(x-104*th,540,-.088,17*th,1240,W)
     band(x+146*th,540,-.088,6*th,1240,redInk)
   }
 }
 // Punch a brass aperture into the gong. The octet spins it back open.
 for(const at of [21.58,31.738]){
   const dt=t-at,second=at>30
   if(dt<-.16||dt>.19)continue
   const k=dt<0?u(at-.16,at):1-u(at,at+.19)
   const x=second?960+45*(1-k):960,y=509
   const r=(second?333:438)*(1-k)+140*k,theta=dt*(second?-4:3)
   ring(x,y,r+39,I,358*k,theta)
   ring(x,y,r+39,second?V:'#ce3922',321*k,theta)
   ring(x,y,r-105*k,G,25*k,theta);ring(x,y,r+184*k,W,9*k,theta)
   for(let i=0;i<8;i++){
     const a=i*PI/4+theta
     band(x+(r+52)*cos(a),y+(r+52)*sin(a),a,135*k,9*k,G)
   }
 }
 // Match the mic toss with two rising stars. Return through the flanks at ハ.
 if(t>24.132&&t<24.567){
   const e=u(24.132,24.567)
   for(const d of [-1,1]){
     const x=960+d*(780-535*sin(e*PI)),y=1136-1219*e
     point(x,y,d*(e-.5)*1.4)
     for(let j=1;j<=3;j++)star(0,j*85,44-j*10,G)
     star(0,0,125,G);star(0,0,79,W);done()
   }
 }
 if(t>25.483&&t<25.836){
   const e=u(25.483,25.836)
   for(const d of [-1,1]){
      const x=960+d*(1030-689*sin(e*PI))
      band(x,532,-d*.25,151,1620,D)
      band(x+59*d,532,-d*.25,18,1620,G)
      band(x-99*d,532,-d*.25,23,1620,V)
   }
 }
 // The last green placard gives way to the first warm tunnel gate.
 if(t>28.966&&t<29.256){
   const e=u(28.966,29.256)
   const r=191+1052*(2*e-1)**2
   ring(960,510,r,'#123238',170,.13-e*.26)
   ring(960,510,r-71,W,11,.13-e*.26)
   ring(960,510,r+102,e<.5?T:G,16,.13-e*.26)
 }
 // Catch the orbiting prop on the way down, then give the real sign back to Jack.
 if(t>33.033&&t<33.386){
   const up=u(33.033,33.211),down=u(33.211,33.386)
   const x=lerp(687,1089,up)-322*down
   const y=lerp(1007,499,up)+141*down
   const size=139+647*up-411*down
   tint(u(33.033,33.122)*(1-u(33.264,33.37)))
   stop(x,y,size,-.85+.93*up-.08*down)
   done()
 }
}

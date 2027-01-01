// The stage of one frame: everything that the clips draw with, bound to the canvas, the library and the time of that frame.
// The same brass rim passes through the eye, the sung circle, the clock case and the gate.
import type {Frame} from '@pve/engine/scene'
import type {Library} from './cabaret'
import {drawInk} from './_ink'
import {extraPeeks} from './_panels'
import {strike,redInk,tau,s,ease,rand,last,hit,kanas,alphabet,mouthAt,rebound,pendulum,throws,take,sin,cos,PI,exp,abs,round,min,max,B,I,V,O,W,G,T,lerp,out,mod,type Accent,type C} from './_motion'

export type Stage=ReturnType<typeof stage>
export function stage(c:C,L:Library,f:Frame,id:string){
 const {t,p,lt}=f,{ims,db,q}=L, phrases=q.phrases
 const beat=(t-22.5)/B,bp=exp(-mod(beat,1)*6.4),bop=hit(t,q.lead,.092),snare=hit(t,q.snare),kick=hit(t,q.kick,.12),gong=hit(t,q.gong,.105)
 const u=(a:number,b:number)=>ease((t-a)/(b-a))
 const point=(x:number,y:number,r=0,xs=1,ys=xs)=>{c.save();c.translate(x,y);c.rotate(r);c.scale(xs,ys)}
 const done=()=>c.restore()
 function tint(a:number){c.save();c.globalAlpha*=s(a)}
 function rect(x:number,y:number,w:number,h:number,color:string){c.fillStyle=color;c.fillRect(x,y,w,h)}
 function fill(color:string,a=1){tint(a);rect(-200,-150,2320,1380,color);done()}
 function line(x1:number,y1:number,x2:number,y2:number,w:number,col:string){
   c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.lineWidth=w;c.strokeStyle=col;c.stroke()
 }
 function oct(x:number,y:number,r:number,a=0,n=8,circular=0){
   c.beginPath()
   if(circular>=.999)c.arc(x,y,r,0,tau)
   else {
    const m=circular>0?12:1
    for(let i=0;i<n*m;i++){
     const b=a+tau*i/(n*m)+PI/n,rad=r*lerp(cos(PI/n)/cos((mod(i/m,1)-.5)*tau/n),1,circular)
     c.lineTo(x+rad*cos(b),y+rad*sin(b))
    }
   }
   c.closePath()
 }
 function paint(color:string){c.fillStyle=color;c.fill()}
 function edge(color:string,w:number){c.strokeStyle=color;c.lineWidth=w;c.stroke()}
 function ring(x:number,y:number,r:number,color:string,w:number,a=0,k=0){oct(x,y,r,a,8,k);edge(color,w)}
 function disk(x:number,y:number,r:number,color:string,k=1,a=0){oct(x,y,r,a,8,k);paint(color)}
 function plate(file:string,x:number,y:number,w:number,h:number){
   const frame=L.frames[file]
   if(!frame)throw Error('No take has '+file)
   c.drawImage(frame().image,x,y,w,h)
 }
 function bg(n:number,z=1,dx=0,dy=0,r=0,prefix='bg'){
  point(960+dx,540+dy,r,z)
  plate(prefix+n+'.jpg',-960,-414,1920,828);done()
 }
 function field(x:number,y:number,w:number,h:number){c.save();c.beginPath();c.rect(x,y,w,h);c.clip()}
 function band(x:number,y:number,r:number,w:number,h:number,color:string){point(x,y,r);rect(-w/2,-h/2,w,h,color);done()}
 /** Clips to the outline of the face that peeks over an edge (peek.png, 144 x 80). */
 function peek(){
   c.beginPath()
   c.moveTo(10,80);c.lineTo(9,67);c.lineTo(12,59);c.lineTo(10,49)
   c.lineTo(19,42);c.lineTo(19,40);c.lineTo(29,33);c.lineTo(31,30);c.lineTo(41,26)
   c.bezierCurveTo(41,12,59,2,71,14)
   c.lineTo(82,15);c.bezierCurveTo(94,6,108,14,109,29)
   c.lineTo(115,33);c.lineTo(116,36);c.lineTo(120,38)
   c.lineTo(130,55);c.lineTo(130,58);c.lineTo(134,65);c.lineTo(134,80)
   c.closePath();c.clip()
 }
 // Short reprises of the same cropped exposure that peeks over WE.
 // Each instance is clipped in the local coordinates of its ledge.
 function guest(key:string,x:number,y:number,r:number,scale:number,first:number,end:number,lean:number,amount=54){
   const tick=t*30,span=end-first
   if(!extraPeeks||tick<=first||tick>=end)return
   const lift=ease((tick-first)/min(4.7,span*.34))*(1-ease((tick-end+min(4,span*.34))/min(4,span*.34)))
   if(lift<.02)return
   // BEGIN_PEEK
   point(x,y,r,scale)
   field(-88,-101,176,101)
   const look=sin(PI*(tick-first)/span)
   point(lean*(8*look-5),1-(amount+2.3*look)*lift,lean*(.13-.094*look),lean<0?-1:1,1)
   c.translate(-72,-7)
   peek()
   c.filter='saturate(73%) sepia(11%) brightness(91%)'
   c.drawImage(ims['peek.png'],0,0)
   done();done();done()
   // END_PEEK
 }

 // Anchor from the eyes. The gesture and lips change independently of camera movement.
 function cut(name:string,i:number,x:number,y:number,h:number,r=0,flip=1){
   const v=name==='j'?jackFrame(i):filmed(db[name],max(0,min(db[name].length-1,round(i)))),m=h/v.h
   point(x,y,r,flip*m,m)
   const still=name==='vox' && L.puppet?L.puppet(round(i),h<=540):v.frame?.()
   if(!still)throw Error('No take has exposure '+i+' of '+name)
   // Trimmed takes keep their original eye anchors and sign coordinates.
   const [left,top,width,height]=v.rect??[0,0,v.w,v.h],[ax,ay,aw,ah]=still.at
   c.drawImage(still.image,left+ax*width-v.x,top+ay*height-v.y,aw*width,ah*height)
   done()
 }
 // Whole numbers refer to the original strip. Half steps use the actual intervening
 // exposure of the same take, with a separate matte. No dissolve between faces.
 // A jump between two parts of a take can pass an exposure that no take holds, for less than a millisecond
 // (22.217 and 22.714 s). The nearest one that was filmed stands in for it. The singer (vox) has finished pictures.
 function filmed(list:Library['db'][string],i:number){
   if(list===db.vox||list[i].frame)return list[i]
   for(let d=1;d<list.length;d++){
     const near=[list[i-d],list[i+d]].find(cell=>cell?.frame)
     if(near)return near
   }
   return list[i]
 }
 function jackFrame(i:number){
    const whole=db.j[max(0,min(db.j.length-1,round(i)))]
    if(i%1!==.5)return whole
    return db.jmid.find(a=>a.index===i)??whole
 }
 const onFilm=(i:number)=>round(i*2)*.5
 const blink=[4.335,6.693,7.616,9.957,11.713,13.569,15.52,17.32,19.705,20.81].some(start=>t>=start&&t<start+.068)
 const vox=(pose:number,time=t)=>pose*6+alphabet.indexOf(mouthAt(time))+(blink?60:0)
 const swing=(n:number,d:number)=>d-abs(mod(n,2*d)-d)
 const mic=()=>take(t,[
  [21.57,55],[21.76,60],[21.89,62],[21.94,74],[21.976,77],[22,82],[22.14,88],[22.20,87],[22.222,17],[22.47,22],[22.65,26],[22.713,30],
  [22.737,83],[22.878,89],[22.947,87],[23.03,93],[23.35,103],[23.66,94],[23.99,103],[24.35,93],
  [25.635,49],[25.676,51],[25.75,88],[25.89,96],[26.09,91],[26.18,82],[26.24,63],[26.53,66],[26.714,69],[26.765,72],[26.853,74],[26.91,84],[27.037,91],[27.39,102],[27.68,93],[28,102],
  [29.07,33],[29.142,34],[29.19,36],[29.35,40],[29.505,42],[29.56,44],[29.71,46],[29.796,43],[29.82,85],[29.933,90],[30.34,103],[30.66,93],[30.99,103],[31.34,93],[31.73,103]])
 function lead(i:number,style:number,x=960,y=442,h=1070,r=0){
    const a=phrases[i],k=last(a.onsets,t),e=hit(t,a.onsets,.068)
    // Eye-line match. One short nod carries two expressions, each reading
    // the very same vowel. Never mix two independent performances for a beat.
    let X=x+9*sin(beat*PI),Y=y+11*sin(beat*PI)-12*e,H=h*(1+.032*e+.016*kick),R=r+.024*sin(beat*PI/2)+.018*e*(k%2?1:-1)
    for(const [at,from,to,dir] of [[4.5,0,2,1],[5.54,2,3,-1],[6.33,3,5,1],[7.47,5,0,-1],[8.13,0,1,1],[9.09,1,2,-1],[13.734,5,4,1],[14.61,4,0,-1],[20.54,9,6,-1]]){
       const dt=t-at
       if(abs(dt)>.205)continue
       const bow=dt<0?u(at-.14,at):1-u(at,at+.18)
       const lean=dir*pendulum(dt+.032,.61)
       X+=35*lean;Y+=34*bow;H*=1+.066*bow;R+=.061*lean
       const reveal=u(at-.053,at+.052)
       if(reveal<1)cut('vox',vox(from),X,Y,H,R)
       if(reveal>0){tint(reveal);cut('vox',vox(to),X,Y,H,R);done()}
       return
    }
    cut('vox',vox(style),X,Y,H,R)
 }
 // Fonts have different optical centres. Measure ink and rotate about its centre.
 function type(text:string,x:number,y:number,sz:number,col=W,font='Lead',r=0,wx=1,shadow=0,ink=I,accent?:Accent){
   if(!text||sz<.5||abs(wx)<.001)return
   point(x,y,r,wx,1)
   c.font='100px Oct'+font+', serif';c.textBaseline='alphabetic';c.textAlign='center'
   const m=c.measureText(text),oy=(m.actualBoundingBoxAscent-m.actualBoundingBoxDescent)/2
   c.scale(sz/100,sz/100)
   if(accent){drawInk(c,text,font,oy,col,shadow*100/sz,ink,accent[0],accent[1]);done();return}
   if(shadow){c.fillStyle=ink;c.fillText(text,shadow*100/sz,oy+shadow*115/sz)}
   c.fillStyle=col;c.fillText(text,0,oy);done()
 }
 function latin(txt:string,x:number,y:number,w:number,h:number,col=W,r=0,sh=0,ink=I,accent?:Accent,font='Cond'){
   c.font='100px Oct'+font; const m=c.measureText(txt)
   type(txt,x,y,h*100/(m.actualBoundingBoxAscent+m.actualBoundingBoxDescent),col,font,r,w/(m.width*h/(m.actualBoundingBoxAscent+m.actualBoundingBoxDescent)),sh,ink,accent)
 }
 function kana(i:number,j:number,x:number,y:number,sz:number,col=W,angle=0,dx=0,dy=185,font='Lead',shadow=9,ink=I,delay=0,stretch=1){
   const a=phrases[i],dt=t-a.chars[j]-delay
   if(dt<-.085)return
   // Red / cream register slip on the last five strip frames. Move ど in
   // two exposures, jumping the gap over the eyes instead of dragging across them.
   if(i===10&&j<3&&t>=17.90&&t<18.27){
     const n=round(30*t)-537
     const before=[[318,525,518,-.078],[580,752,211,.033],[1187,410,233,.18]][j]
     const after=[[172,309,280,-.1],[385,403,179,-.1],[525,593,179,.12]][j]
     const travel=(j===2?[0,-.025,-.055,.035,.85,.96,1.102,.99,.966,.994,1]:
       [0,-.10,-.17,-.055,.31,.87,1.101,1.026,.974,.992,1])[n]??1
     const [X,Y,S,A]=before.map((v,k)=>lerp(v,after[k],travel))
     const tilt=[0,.096,.19,.12,-.055,-.18,-.16,-.04,.052,.027,0][n]??0
     const opacity=[1,.24,1,.12,.94,.61,1][n]??1
     const tone=n===2?(j===1?redInk:W):n<5?(j===1?W:redInk):j<2?W:redInk
     const snap=n===4||n===5
     tint(opacity)
     if(snap&&j!==2){
       const w=j===2?202:149
       for(let a=-1;a<=1;a++)line(X+.27*S,Y+S*a*.28,X+S*.3+w-abs(a)*44,Y+S*a*.28+8,5-abs(a)*2,tone)
     }
     type(a.text[j],X,Y+(j===2&&n===4?113:0),S*(j===2&&n<4?1+.135*rebound(dt):1),tone,font,A+tilt,snap?1.16:1,lerp(j===0?14:7,7,travel),I)
     done()
     return
   }
   const b=1-out((dt+.085)/.22),k=hit(t,[a.chars[j]+delay],.092)
   tint(s((dt+.085)/.08))
   const quiet=i===7||i===11||i===0
   // Short recoveries on the gongs and on already printed syllables of the refrain.
   const strong=(j===0&&[1,2,3,5,8,9,12].includes(i))||i>=13||(i===12&&j>=6)
   const reply=i===3&&j===0?6.78:i===8&&j===0?14.37:i===12&&j===0?21.5769:
     i===12&&j>=6?23.48:i===13&&j<2?26.87:i===14&&j===0?29.54:-1
   const echo=reply<0?0:rebound(t-reply)
   const spring=rebound(dt)*(quiet?.51:strong?1.27:1)
   const jump=min(29,sz*.081)*spring+echo*min(25,sz*.078)
   const pulse=(strong?.024:0)*spring+.071*echo
   const arming=strong?.072*exp(-(((dt+.046)/.028)**2)):0
   const amp=throws[i]?.[j]??0
   const chorus=i>=13||i===12&&j>=6
   let turn=amp*pendulum(dt,chorus?1.13:abs(amp)>.22?1:.76)
   // The second impact catches the letters already on screen.
   if(i===12&&j>=6)turn+=(j===6?.27:-.27)*pendulum(t-23.48,1.24)
   if(i===13&&j<2)turn+=(j===0?.22:-.21)*pendulum(t-26.87,1.07)
   if(i===13&&j===0)turn-=.21*pendulum(t-26.16,.89)
   if(i===14&&j===0)turn+=.24*pendulum(t-29.54,.9)
   if(i===3&&j===0)turn+=.19*pendulum(t-6.78)
   if(i===8&&j===0)turn-=.185*pendulum(t-14.37)
   if(i===12&&j===0)turn+=.23*pendulum(t-21.5769)
   const hinge=sz*(chorus?.30:.21)
   const pickup=amp?.065:quiet?.045:.22
   type(a.text[j],x+dx*b+sin(turn)*hinge,y+dy*b-jump+(1-cos(turn))*hinge,sz*(1+.054*k+.096*spring-.18*b+pulse-arming),col,font,angle+turn+(b*pickup+.029*spring)*(j%2?1:-1),stretch*(1-.46*b-.09*spring-.47*pulse+1.4*arming),shadow,ink,strike(dt,strong?1.06:quiet?.42:.69))
   done()
 }
 function clock(x:number,y:number,r:number,theta:number,col:string,nums=false){
  point(x,y,theta,r/420)
  ring(0,0,418,col,4,0,1);ring(0,0,407,col,1.5,0,1)
  c.beginPath()
  for(let i=0;i<60;i++){
    const a=tau*i/60,e=i%5?393:369
    c.moveTo(404*cos(a),404*sin(a));c.lineTo(e*cos(a),e*sin(a))
  }
  edge(col,3.4)
  if(nums)for(let i=0;i<8;i++){
   const a=i*PI/4-PI/4;type(kanas[i],334*cos(a),334*sin(a),49,col,'Song',a+PI/2)
  }
  done()
 }
 function hands(x:number,y:number,r:number,a:number,col=V){
   point(x,y,a,r/420);line(0,72,0,-396,6,col);disk(0,0,16,col);disk(0,0,6,W)
   c.beginPath();c.moveTo(-10,-351);c.lineTo(0,-405);c.lineTo(10,-351);paint(col);done()
 }
 function stop(x:number,y:number,d:number,a=0){
   point(x,y,a);c.drawImage(ims['stop.png'],-d/2,-d/2,d,d);done()
 }
 function scraps(n:number,seed:number,force=1){
   const ar=[W,'#fff0c0',O,G,T,'#e5b376']
   for(let i=seed;i<seed+n;i++){
     const z=rand(i+132),v=mod(rand(i)*1390+t*(87+210*z)*force,1390)-155
     const a=rand(5*i)*tau+t*(2+z*2.1),x=rand(i+10)*2200-120+sin(t*2+i)*100
     if(abs(x-960)<205&&v<780&&v>250)continue
     if(id==='found'&&((x-1375)/347)**2+((v-472)/366)**2<1)continue
     point(x,v,a*.8,.3+z**2*1.6)
     c.scale(cos(a),1);c.beginPath();c.moveTo(-19,-13);c.lineTo(22,-21);c.quadraticCurveTo(20,1,28,15);c.lineTo(-11,19);c.closePath();paint(ar[i%ar.length]);done()
   }
 }
 function star(x:number,y:number,r:number,col=W){
    point(x,y,.18,r/35);c.beginPath()
    for(let i=0;i<8;i++){const a=i*PI/4,b=i%2?6:35;c.lineTo(b*cos(a),b*sin(a))}
    c.closePath();paint(col);done()
 }
 function rays(x:number,y:number,n:number,color:string,a:number,pad=240){
    c.beginPath()
    for(let i=0;i<n;i++){
      const b=a+i*tau/n,d=pad+rand(i)*340
      c.moveTo(x+cos(b)*d,y+sin(b)*d);c.lineTo(x+1900*cos(b-.003),y+1900*sin(b-.003));c.lineTo(x+1900*cos(b+.033*rand(i)),y+1900*sin(b+.033*rand(i)));c.closePath()
    }
    paint(color)
 }
 const border=126-54*u(22.18,22.5)+54*u(36.88,37.24)
 return {c,id,t,p,lt,ims,db,q,phrases,beat,bp,bop,snare,kick,gong,u,point,done,tint,rect,fill,line,oct,paint,edge,ring,disk,plate,bg,field,band,peek,guest,cut,jackFrame,onFilm,blink,vox,swing,mic,lead,type,latin,kana,clock,hands,stop,scraps,star,rays,border}
}

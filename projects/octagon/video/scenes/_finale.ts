// 0:33 to the end. The sign in the hand, OC TA GON, and the moon.
import type {Stage} from './_stage'
import {strike,s,rand,last,hit,punch,rebound,pendulum,sin,cos,PI,exp,min,max,D,I,V,W,G,lerp,out,mod} from './_motion'

export function sign(st:Stage){
 const {peek,c,id,t,p,lt,ims,q,beat,bop,u,point,done,tint,fill,ring,disk,bg,band,cut,jackFrame,onFilm,latin,clock,scraps,star,rays}=st
   const fast=id==='octagon',word=fast?16:10,idx=max(0,last(q.words.map(w=>w[0]),t)-word)
   const j=onFilm(fast?521.637+(t-36.019)*15:472.147+(t-33.2272)*15)
   const row=jackFrame(j),eye=row.x,sy=row.y
   const k=hit(t,q.words.map(w=>w[0]),.084)
   const cam=fast?.92+.087*idx+.06*k+.065*u(36.91,37.04):1+.021*idx+.036*k
   const zoom=fast?1300:1139
   const h=zoom*cam
   const y=(fast?348:398)-17*k+17*sin(beat*PI),x=fast?1319:1374+19*sin(beat*PI/2)-343*(1-u(33.076,33.372))
   const xx=x+(row.sign![0]-eye)*h/400,yy=y+(row.sign![1]-sy)*h/400
   const rr=row.sign![2]*h/400
   if(!fast){
     bg(2,1.35,0,-14,-.044)
     fill('#38231b',.33)
     tint(.66);rays(xx,yy,56,'#f4b131',.09*t);done()
     disk(1328,538,653,'#a72524',0,.172-.1*p)
     clock(1328,538,573,lt*.252,'#f17e37',true)
     ring(xx,yy,rr*(.86+.08*k),W,6,lt*.242)
     ring(xx,yy,rr*(.69+.045*k),G,21,lt*.242)
   }else{
     fill(idx===1?D:V)
     rays(xx,yy,80,idx===1?'#385461':'#a12326',t*.143)
     for(let n=0;n<5;n++){
      const w=mod(lt*2,1)+n
      ring(xx,yy,rr*(.57+.29*w),n%2?W:G,19-w*2.6,lt*.16)
     }
   }
   cut('j',j,x,y,h)
   const board=(txt:string,b:number,X:number,Y:number,w:number,h:number,r:number,col=W,back=I)=>{
    const a=t-b
    if(a<-.046)return
    const gate=out((a+.046)/.145)
    const big=b>=33.95,dir=txt==='TA'||txt==='FOUND'?1:-1
    const tilt=(big?.27:.155)*dir*pendulum(a,big?.95:.65)
    const land=1+(big?.134:.21)*exp(-s(a)*12)*cos(17*s(a))
    point(X-(big?511:740)*(1-gate)+tilt*44,Y-(big?19:14)*rebound(a)+tilt*43,r+tilt,land,land+(big?.092:.04)*rebound(a))
    // One small reaction behind WE, locked to the top edge of its card.
    // The supplied Octagon take at 66.066 s, source frame 1979, cropped to 144 x 80.
    // As the card lands, only the eyes and the top of the nose clear it.
    const peekEnabled=true
    if(peekEnabled&&txt==='WE'&&t>33.44&&t<33.965){
      const lip=-(h+42)/2, lift=u(33.44,33.584)*(1-u(33.823,33.965))
      c.save()
      c.beginPath();c.rect(-w/2-26,lip-85,w+52,85);c.clip()
      point(102,lip+1-44*lift,.038,.78)
      c.translate(-72,-7)
      peek()
      c.filter='saturate(74%) sepia(10%) brightness(93%)'
      c.drawImage(ims['peek.png'],0,0)
      done();done()
    }
    band(0,0,0,w+52,h+42,back);latin(txt,0,0,w,h,col,0,0,I,strike(a,big?1:.62));done()
   }
   if(!fast&&t<33.95){
     board('WE',33.37,270,272,340,148,-.121)
     board('FOUND',33.53,392,461,615,159,-.057,G)
     board('AN',33.79,349,672,363,161,.052)
   }else if(!fast){
     board('OC',33.95,286,260,359,182,-.083)
     board('TA',34.25,318,510,366,195,.027,G)
     board('GON!',34.59,365,786,520,202,-.056,W)
     if(t>34.54){
       scraps(51,131,1.81)
       for(let i=0;i<8;i++){
        const z=(i+.5)*PI/4+lt*.24,d=(.75+.105*bop)*rr
        if(cos(z)<.17||sin(z)>.08)star(xx+d*cos(z),yy+d*sin(z),27+31*bop)
       }
     }
   }else{
     const n=min(2,idx),a=q.words[16+n][0]
     const txt=['OC','TA','GON'][n]
     const heel=(n===1?.37:-.31)*pendulum(t-a,.79)
     point(345+63*heel-(n===2?42:0),533-50*heel-19*rebound(t-a),-.08+.035*n+heel,1,punch((t-a)/.48)+.045*rebound(t-a))
     latin(txt,0,0,n===2?452:507,n===2?391:506,n===1?G:W,0,16,n===1?V:I,strike(t-a,.86))
     done()
     if(t>36.92){
       const e=u(36.92,37.07)
       ring(lerp(xx,960,e),lerp(yy,540,e),rr*.55+210*e,W,15+72*e)
     }
   }
}

export function moon(st:Stage){
 const {c,t,lt,u,point,done,tint,fill,line,oct,paint,ring,disk,bg,cut,type,clock,star}=st
   // The final sign contracts onto the actual crescent in the film. The hour
   // marks and the hand make one last turn, leaving the sky clear on the decay.
   const drift=u(37.04,41.37),z=out(lt/.608),night=u(37.272,37.882),last=u(40.65,41.52)
   const zoom=1.021+.021*drift
   bg(26,zoom,-4,8)
   const moonY=548-258*zoom
   const size=lerp(848,104,z),cy=lerp(537,moonY,z)
   if(lt<.91){
     tint(1-night)
     point(960,cy,(-1+z)*.48)
     disk(0,0,size,V,0);ring(0,0,size*.941,W,size*.035)
     c.save();oct(0,0,size*.92);c.clip()
     cut('j',559,0,-size*.198,size*2.97)
     done();done();done()
   }
   const swing=u(37.36,38.552),glow=u(37.31,37.741)*(1-u(38.09,39.07))
   if(glow>0){
      const r=143+56*swing
      tint(.68*glow)
      clock(960,cy,r,-.33+.42*swing,'#ffdc95')
      ring(960,cy,r+7,'#e8bc6b',2.4,swing*.42)
      done()
   }
   // A small constellation follows the reflective flecks from the cable.
   for(let i=0;i<15;i++){
     const x=960+(i%2?1:-1)*(176+rand(129+i)*441),y=174+rand(4*i+215)*212
     const a=sin(lt*2.4+13*i)
     tint((.37+.22*a)*night)
     star(x,y,3+rand(4*i)*7+2*a,i%3?'#e1c892':'#9fdccb')
     done()
   }
   // Two arcs of a clock hand taper to a single point, like the end of a brush stroke.
   const stroke=u(37.54,38.321),tail=1-u(39.03,40.348)
   if(stroke>0){
     const X=(k:number)=>373+1151*k,Y=(k:number)=>676-12*k-18*sin(k*PI)+8*sin(2*k*PI)
     tint(.78)
     for(let i=0;i<90*stroke;i++){
       const k=i/90,m=min(stroke,k+.0126),weight=1.5+4.4*sin(PI*k)**2
       line(X(k),Y(k),X(m),Y(m),weight,'#eeaf64')
       if(i>4&&i<84&&i%3===0)
          line(X(k),Y(k)+4,X(k)-1,Y(k)+(i%15===0?16:9),1.6,'#ffd890')
     }
     done()
     tint(tail);star(X(stroke),Y(stroke),23*tail,W);done()
   }
   // The octagonal vermilion seal reads 八. The ivory cuts have unequal pressure.
   if(t>38.153){
     const a=u(38.153,38.32)
     tint(a);point(1586,568,-.127+.075*(1-a),.95+.27*(1-a))
     oct(0,0,47,.015);paint('#c4382b');ring(0,0,41,'#ffab71',1.9,-.02)
     c.beginPath();c.moveTo(-13,-13);c.lineTo(-4,-8);c.quadraticCurveTo(-10,10,-27,19);c.quadraticCurveTo(-16,6,-13,-13)
     c.moveTo(0,-20);c.lineTo(10,-18);c.quadraticCurveTo(12,4,31,13);c.lineTo(19,20);c.quadraticCurveTo(5,7,4,-15);c.lineTo(-3,-18)
     paint('#ffe5b6')
     done();done()
   }
   if(lt<.15)fill('#ffdca7',.83*(1-out(lt/.15)))
   if(last>0)fill('#08090b',last)
   // MOON_BASE_END
   const title='八角形を噛む'
   // The larger first character opens low. The gold particle sits under the moon.
   for(let j=0;j<title.length;j++){
     const dt=t-(37.457+.099*j)
     if(dt<-.075)continue
     const rise=1-out((dt+.075)/.486)
     tint(u(37.382+.099*j,37.636+.099*j)*(1-last))
     const x=[424,636,855,1032,1196,1410][j],y=[517,496,510,530,496,519][j]
     type(title[j],x-27*rise,y+48*rise-5*rebound(dt)-6*drift,
       [241,237,222,146,226,224][j]*(1+.022*rebound(dt)),j===3?'#ffcb66':'#fff3d7','Brush',
       [-.11,-.053,.038,-.068,-.052,.052][j]+(j%2?1:-1)*.077*rise,1,5,'#142130',strike(dt,.69))
     done()
   }
   // Final credits. Keep the handle in the spelling supplied by the editor.
   const audioCredit='音源　mortdani'
   tint(u(38.26,38.734)*(1-last))
   type(audioCredit,960,756+14*(1-u(38.2,38.852)),51,'#ffe4ac','Lead',0,1,2,'#102330')
   done()
   tint(u(38.42,38.864)*(1-last))
   type('アストラ 6.3 で制作',960,824+12*(1-u(38.36,38.946)),36,'#c5d9cd','Lead',0,1,2,'#102330')
   done()
}

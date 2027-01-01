// 0:22 to 0:33. The gates, the dancers, the spoken question and the parade.
import type {Stage} from './_stage'
import {strike,hit,punch,kanas,octet,rebound,pendulum,take,sin,cos,PI,round,floor,min,max,B,D,I,V,W,G,out,mod} from './_motion'

export function gates(st:Stage){
 const {c,id,t,lt,q,beat,bp,bop,snare,u,point,done,tint,rect,fill,oct,ring,disk,bg,band,cut,vox,swing,mic,type,kana,clock,stop,scraps,star,rays}=st
   // Parallel planes approach the lens at a constant world speed. Change the silhouettes on every other bay.
   const second=id==='parade',enter=second?29.884615:22.5,sec=t-enter,lift=out(sec/.48),a=sec/B
   const run=second?u(31.45,32.12):u(24.07,24.64)
   const tunnel=(dz:number)=>{
     const tilt=(second?-.119:.085)*sin(a*PI*.31)+(1-lift)*.248+(second?.22:.12)*sin(PI*run)
     const cx=960+138*sin(a*.77)*run,cy=509+55*sin(a*.74+1)
     // Truck through the first reveal. A shorter reverse move leads into the revolving octet.
     const arc=second?u(29.10,29.61)-u(29.61,30.02):u(23.41,24.47)-u(24.47,25.64)
     const slide=(second?-60:91)*arc,rise=(second?11:-31)*arc
     point(cx+slide,cy+rise,tilt+(second?-.039:.057)*arc,1+(second?-.072:.028)*arc)
     for(let i=9;i>=0;i--){
       const z=i+.62-mod(dz,1),bay=i+floor(dz)
       if(z<.295) continue
       const r=1114/z,fl=bay%2===0
       const b=mod(bay,8)
       point(-1.86*slide/z,-1.86*rise/z,.086*sin(bay*1.32+sec*2.7),r/468)
       ring(0,0,477,I,85);ring(0,0,477,fl?'#8e1c1f':'#b92a24',78)
       ring(0,0,456,fl?'#e34c22':'#f16a28',28);ring(0,0,441,G,6);ring(0,0,498,'#592321',10)
       for(let j=0;j<8;j++){
        const alpha=j*PI/4
        point(0,0,alpha)
        rect(-175,-462,350,4,'#ff8955')
        for(let k=0;k<3;k++){rect(-138+k*125,-475,26,67,I);rect(-131+k*125,-473,5,62,G)}
        done()
       }
       if(z<5.5)for(const side of [-1,1]){
        const yy=22*sin(beat*PI+side*.35-bay*.17),n=beat*12+bay*3+side*4
        const dance=mod(bay+(side>0?1:0)+(second?2:0),3)
        if(dance===0)cut('blue',swing(n,19),side*371,-89+yy,369,-side*.074,-side)
        else cut(dance===1?'duoB':'duoA',swing(n,14),side*384,-112+yy,368,-side*.084)
        const top=-238+yy
        disk(side*397,top,45,D,0);ring(side*397,top,43,G,2)
        type(kanas[b],side*397,top,53,W)
       }
       if(z<4.2){
         band(0,-431,0,242,64,D)
         type(fl?'八角形':'秒針',0,-431,43,G,'Lead')
       }
       done()
     }
     done()
   }
   bg(second?21:19,1.42+.16*sin(t));fill(second?'#61221b':'#cf5224',.48)
   tint(.38);rays(960,540,71,G,sec*.083,30);done()
   tunnel(8+a*(second?1.31:.925)+.036*sin(beat*2*PI))
   fill('#301722',.085)
   if(!second){
     if(t<24.34615){
       const land=out(sec/.32)
       const R=404+23*bop
       ring(960,540,R+28,D,19);disk(960,540,R,'#e5492f',0)
       clock(960,535,R-.5,sec*.57,G,true)
       const rise=u(24.176,24.357)
       cut('lead',mic(),960+39*sin(a*1.52),453+25*sin(a*PI/2)-73*rise,1155+410*(1-land)+53*bop-246*rise,.036*sin(a*PI/2)-.084*rise)
       kana(12,6,334,513,421,W,-.168,0,486,'Lead',14,V)
       kana(12,7,1586,513,442,W,.163,0,-490,'Lead',14,V)
     }else{
       const fr=take(t,[[24.34615,0],[24.608,8],[24.96,22],[25.145,28],[25.32,23],[25.64,15]])
       // Keep the mic pass in front of the moving wings.
       const pull=1-u(24.345,24.594),push=u(25.436,25.726)
       cut('throw',fr,960+38*sin(beat*PI),326+48*run+39*sin(a)+35*pull+113*push,1117+206*bp+538*pull+813*push,.036*sin(a)-.071*pull+.056*push)
       for(const side of [-1,1])star(960+side*329,313,54+54*snare,G)
     }
   }else if(t<29.884615){
     // Refrain syllables on alternating sides. Hold the release into the tunnel.
     const k=out(lt/.3)
     disk(960,540,506,D,0,.1)
     ring(960,540,488,G,5,.1)
     cut('lead',mic(),960,456,1190+335*(1-k)-87*u(29.13,29.87),-.08+.1*k)
     kana(14,0,224,370,306,W,-.14,-400,0,'Fat',13,V)
     kana(14,1,495,639,299,G,-.14,-400,0,'Fat',13,V)
     kana(14,2,1599,540,437,W,.1,400,0,'Fat',13,V)
   }else{
     const flip=u(31.39,31.95)
     const ctr=960+141*sin(a*.77)*run
     if(t<31.7308){
       // Eight images share one downbeat, then play it a sixteenth apart.
       const R=414+68*sin(a*1.48)+148*flip
       for(let i=0;i<8;i++){
        const angle=(i+.5)*PI/4+a*.26+.29*u(31.505,31.765)
        point(ctr,536,angle)
        const v=hit(t-i*B/4,q.lead)
        cut('vox',vox(octet[i]),0,-R-44*v,486+38*v,0)
        done()
       }
       const r=328+11*snare+27*flip+78*u(31.541,31.74)
       disk(ctr,540,r+13,D,0);disk(ctr,540,r,G,0)
       c.save();oct(ctr,540,r-13);c.clip();fill('#ab2f1e');rays(ctr,554,44,V,-t*.29,15)
       cut('lead',mic(),ctr,501,907+79*bop,.085*sin(t*6));done()
       for(const d of [-1,1]){
          const a=PI*(sec/B-.048),r=.402*sin(a)*d
          type('ラ',960+733*d+81*sin(r),538-38*cos(a)*d-17*rebound(mod(sec+(d>0?B:0),2*B)),277+21*bop,W,'Fat',d*.12+r,1,14,V)
       }
     }else{
       const z=t-31.7308,enter=out(z/.19),snap=u(32.61,32.88),land=u(32.88,33.23)
       // Keep the full silhouette clear against the gates on the sustained vowel.
       for(const d of [-1,1]){
          const v=out((z-(d<0?0:.117))/.27)*(1-snap)
          if(v>.01){
            star(960+d*(653-99*v),475+48*d,66*v+31*v*bp,G)
            star(960+d*690,414+48*d,33*v,W)
          }
       }
       disk(960,530,424+24*bp+91*snap,V,0,.06);ring(960,530,411+91*snap,G,9,.06)
       const hat=take(t,[[31.73,70],[31.94,76],[32.25,81],[32.55,87],[32.82,92],[33.07,95],[33.23,99]])
       cut('hat',hat,963+67*land+343*u(33.076,33.372),441-53*snap+52*(1-enter),1085+112*(1-enter)+243*snap,.044*sin(a*PI)-.04*snap)
       if(t>32.69){
          const x=u(32.69,33.24)
          for(let i=0;i<8;i++){
            const b=i*PI/4+1.35*x,r=964-415*x
            stop(960+r*cos(b),540+r*.81*sin(b),139+111*x,b)
          }
       }
     }
   }
   scraps(second?53:38,73,1.84)
   if(sec>=0&&sec<.35){const r=1390*out(sec/.35);ring(960,540,r,V,157,.15);ring(960,540,r+73,G,45,.15)}
}

export function sun(st:Stage){
 const {t,p,q,beat,bop,snare,u,point,done,tint,fill,ring,disk,bg,band,guest,cut,swing,mic,type,kana,clock,rays,border}=st
   bg(19,1.21+.07*p);fill('#6a1422',.31)
   const r=462+17*snare
   tint(.78);rays(938,617,48,'#ffb94b',t*.081,0);done()
   disk(960,542,r+19,I);disk(960,542,r,'#e1392e');ring(960,542,r-15,G,4,0,1)
   clock(960,542,r-34,-t*.38,G,true)
   // The pointing hand and tuxedo answer on opposite sides. Keep the centre mouth uncovered.
   for(const d of [-1,1]){
     const dt=t-(d<0?25.637:26.116),z=out(dt/.34)
     if(dt<0)continue
     const n=d<0?swing(dt*21,23):swing(dt*19,14)
     cut(d<0?'red':'pink',n,960+d*(640+555*(1-z)),636-30*hit(t-(d>0?.115:0),q.lead)+15*sin(beat*PI),d<0?708:605,.048*d,d<0?1:-1)
   }
   const arrive=1-u(25.637,25.843)
   cut('lead',mic(),960,486-44*arrive,1140-100*p+58*bop-201*arrive,.063*sin(beat*PI/2)+.08*arrive)
   kana(13,0,259,363,334,W,-.174,-380,0,'Fat',14,'#a42a27')
   kana(13,1,549,385,278,G,-.084,-380,0,'Fat',14,'#a42a27')
   kana(13,2,1526,348,431,W,.087,440,0,'Fat',14,'#a42a27')
   // Two late answers at the edge of the stage. The lyric rail stays clear.
   guest('Right wing',1816,1080-border,0,.68,788.25,809.78,-1,55)
   guest('Left wing',91,1080-border,0,.61,798.1,817.85,1,51)
   if(t>27.29){
     const k=u(27.29,27.965)
     for(let i=0;i<8;i++){
       const b=i*PI/4+.54*k,rr=1121-1085*k
       point(960,540,b)
       band(0,-rr,0,978,276,'#133139');band(0,-rr+122,0,973,9,G)
       type(kanas[i],0,-rr,148,W,'Lead')
       done()
     }
   }
}

export function street(st:Stage){
 const {c,t,p,lt,q,snare,u,point,done,edge,plate,band,latin}=st
   const i=round(30*(lt<.7229?.0614+lt*.97197:.83106+(lt-.7229)*1.2089))
   const scale=1.03+.108*p+.021*snare+.21*u(28.96,29.11)
   point(960,543,-.018+.036*p,scale);plate('st'+max(3,min(i,43))+'.jpg',-960,-502,1920,1080);done()
   const words=[
   ['WHAT’S',338,300,508,149],['THE',237,480,308,135],['WORD',350,673,579,201],
   ['ON',1431,304,217,160],['THE',1699,304,267,160],['STREET?',1586,554,589,216]] as const
   words.forEach(([txt,x,y,w,h],j)=>{
     const dt=t-q.words[j+4][0];if(dt<-.05)return
     const k=out((dt+.05)/.126)
     point(x+(1-k)*(j<3?-449:449),y-6*rebound(dt),(j<3?-.059:.059)+(j===5?.132:0)*pendulum(dt,.65),1,1+.54*(punch(dt/.4)-1))
     if(j===5){band(0,0,0,w+57,h+57,'#0c704e');c.beginPath();c.rect(-w/2-14,-h/2-14,w+28,h+28);edge(W,5)}
     latin(txt,0,0,w,h,j===2?G:W,0,j===5?0:8,D,strike(dt,j===5?.9:.42))
     done()
   })
}

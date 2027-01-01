// 0:11 to 0:13. The clock closes, and the quote rises between the two guests.
import type {Stage} from './_stage'
import {strike,s,ease,rebound,pendulum,take,pow,floor,min,max,D,V,W,G,lerp} from './_motion'

// The table behind the quote: two guests in the dark, and 「ごめん。」 between them. `late`: version B, where the closed clock uncovers it.
// `over` draws between the room and the letters.
function guests(st:Stage,late:boolean,over?:()=>void){
 const {c,t,phrases,u,done,tint,fill,bg,cut,type}=st
   const glide=u(12.09,12.97)
   // The table and the two guests stay in the same pool of blue-green shadow.
   // A warm patch of paper opens between the candles, just behind the voice.
   bg(10,1.156+.042*glide,27-28*glide)
   fill('#0c2230',.44)
   const n=take(t,[[12.09,0],[12.21,4],[12.304,9],[12.356,14],[12.478,18],[12.55,23],[12.70,26],[12.8,31],[12.93,33],[13,36]])
   const entry=1-u(12.031,12.284),part=u(12.841,13.058)
   const wings=entry*52+part*138+13*glide
   const seat=573+48*entry+22*glide+31*part
   // A second exposure of the room lets the contours read without the white key fringe.
   c.save()
   c.filter='grayscale(76%) sepia(15%) brightness(70%)'
   c.globalAlpha=late?.84*u(12.09,12.30):.84
   cut('left',n,157-wings,seat,752,.037+.045*entry-.054*part)
   cut('right',take(t,[[12.09,1],[12.30,4],[12.4,9],[12.54,14],[12.68,18],[12.83,22],[13,27]]),1760+wings,seat,742,-.038-.048*entry+.061*part)
   done()
   const rim=c.createRadialGradient(960,490,155,960,510,1065)
   rim.addColorStop(0,'#192b3340');rim.addColorStop(.49,'#12263343')
   rim.addColorStop(.84,'#0b202b86');rim.addColorStop(1,'#091a29b0')
   c.fillStyle=rim;c.fillRect(0,120,1920,840)
   over?.()
   // REPLY_BASE_END
   const chars=phrases[7],me=u(12.216,12.414),nEnd=u(12.45,12.644),tail=u(12.612,12.823)
   const shift=153*(1-me)+160*(1-nEnd)
   const base=519-62*tail-9*nEnd
   const xs=[365,625,937,1233,1473,1571,898,1094]
   const ys=[-60,4,-12,-4,96,44,253,252]
   const sizes=[212,309,303,314,172,211,175,192]
   for(let j=0;j<chars.text.length;j++){
     const dt=t-chars.chars[j],intro=j<2,small=j>=6,mark=j===0||j===5
     // The first pair launch at the room change. Catch following syllables
     // as they clear the lower matte, then absorb the landing at their baseline.
     const pickup=intro?0:small?.079:.104
     if(dt< -pickup)continue
     const fall=1-s((dt+pickup)/(intro?.193:small?.154:.195))
     const up=late&&intro?pow(fall,2.82):fall*fall*(1.87-.87*fall)
     const jump=rebound(dt-(intro?.147:small?.055:.065))
     const turn=pendulum(dt-(intro?.11:.051),.68)*(j%2?-.091:.092)
     const x=xs[j]+(small?0:shift)+(j%2?11:-12)*up
     const y=base+ys[j]-jump*(small?19:19)+up*((small?1060:1107)-base-ys[j])+(small?.5:1)*8*(1-nEnd)
     const size=sizes[j]*(1+(small?.121:.065)*jump-.09*up)
     tint(intro?!late?1:j===0?u(12.178,12.237):u(12.09,12.188):s((dt+pickup)/.062))
     type(chars.text[j],x,y,size,small||mark||j===4?G:'#fff7dc','Lead',
       [-.038,-.076,.021,-.047,-.05,-.031,-.11,.037][j]+turn+.046*up,
       1-.056*jump-.075*up,small?7:mark?5:10,small?'#762e1c':'#361e21',
       strike(dt-(intro?.124:.045),mark?.25:small?.68:.86))
     done()
   }
}

export function replyA(st:Stage){
 const {t,p,lt,u,done,tint,disk,bg,lead,kana,clock,hands}=st
   // A. Keep the note nearly still, then spend the drop on the last three frames.
   const run=s((t-11.804)/.331)
   const bowOut=pow(run,3.68),typeDrop=pow(run,4.06)
   function lowerJack(){
     const settle=u(11.264,11.534)
     tint(1-u(12.098,12.144))
     lead(6,9,1270-310*settle-29*bowOut,371+81*settle+852*bowOut,
       1280-182*settle-126*bowOut,-.07*(1-u(11.39,11.566))+.13*bowOut)
     done()
   }
   if(t<12.09){
    bg(9,1.04+.08*p,0,39*bowOut)
    disk(960,536+48*bowOut,413,D)
    clock(960,536+48*bowOut,411,lt*1.13,G,true);hands(960,536+48*bowOut,395,lt*5)
    // BEFORE_JACK
    lowerJack()
    tint(1-.84*u(12.004,12.092))
    kana(6,0,376,537+472*typeDrop,400,W,-.085-.054*typeDrop,290,-360,'Lead',15,V)
    kana(6,1,1426,393+438*typeDrop,207,G,.11,0,-300)
    kana(6,2,1581,632+510*typeDrop,252,W,.12,0,320)
    done()
   }else guests(st,false,()=>{if(t<12.19)lowerJack()})
}

export function replyB(st:Stage){
 const {c,t,p,lt,u,done,tint,fill,line,oct,ring,disk,bg,lead,kana,clock,hands,star}=st
   // B. Shut the clock like a lens over the last consonant. Its hand becomes 「.
   const lock=s((t-11.823)/.275),follow=pow(lock,3.45)
   const cx=960-26*follow,cy=536+78*lock*lock+206*follow
   const aperture=820*pow(1-lock,1.42),dial=min(411,aperture)
   if(t<12.09){
    const settle=u(11.264,11.534),expose=u(11.864,11.982)
    bg(9,1.04+.08*p+.09*follow,0,27*follow)
    fill('#0b1920',.58*u(11.867,11.94))
    if(expose>0){
      tint(expose)
      bg(10,1.156,27);fill('#0c2230',.44);fill('#0e2835',.22)
      done()
    }
    disk(cx,cy,dial+2,D)
    clock(cx,cy,dial,lt*1.13+1.14*follow,G,true)
    hands(cx,cy,.96*dial,lt*5+.44*lock*lock)
    // BEFORE_JACK
    c.save()
    oct(cx,cy,aperture,0,8,1);c.clip()
    lead(6,9,1270-310*settle-26*follow,371+81*settle+206*follow,
          1280-182*settle-47*follow,-.07*(1-u(11.39,11.566))+.087*follow)
    done()
    const release=u(11.913,12.048)
    tint(1-release)
    kana(6,0,376-124*release,537+180*release,400,W,-.085-.23*release,290,-360,'Lead',15,V)
    kana(6,1,1426+84*release,393+75*release,207,G,.11+.22*release,0,-300)
    kana(6,2,1581+137*release,632+154*release,252,W,.12+.18*release,0,320)
    done()
   }else guests(st,true)
   // GUIDE_BEGIN
   if(t>=11.82&&t<12.326){
     const at=t*30
     // A single continuous pen stroke from the minute hand to the top of the quote.
     // Fit one smooth trail through the sampled ticks and the actual ink positions.
     const ticks=[[1320,698],[1287,758],[1243,815],[1185,870],[1109,908],
       [1009,851],[947,796],[922,760],[916,770],[853,818],[774,807],[726,707],
       [714,543],[710,412],[698,367],[710,374],[681,380],[642,383],[614,388]]
     function brass(f:number){
       const i=floor(f)-354,h=f-floor(f)
       const xy=(j:number)=>ticks[max(0,min(ticks.length-1,i+j))]
       const a=xy(-1),b=xy(0),d=xy(1),e=xy(2)
       return [0,1].map(j=>lerp(b[j],d[j],ease(h))+.5*h*(1-h)*((1-h)*(d[j]-a[j])+h*(b[j]-e[j])))
     }
     if(t<12.09){
       tint(u(11.9,11.95))
       if(dial<70){tint(.96*(1-dial/70));disk(cx,cy,dial,G);done()}
       ring(cx,cy,dial,G,4.5,0,1)
       ring(cx,cy,dial*.962,'#ffe8a0',1.6,0,1)
       done()
     }
     tint(u(11.82,11.904)*(1-u(12.225,12.326)))
     const [x,y]=brass(at)
     const tail=2.6-1.9*u(12.14,12.268)
     c.lineCap='round'
     for(let j=1;j<=22;j++){
       const a=brass(at-tail*(1-(j-1)/22)),b=brass(at-tail*(1-j/22))
       line(a[0],a[1],b[0],b[1],j*.48,G)
     }
     const halo=c.createRadialGradient(x,y,0,x,y,80)
     halo.addColorStop(0,'#ffe69ac4');halo.addColorStop(.34,'#ffc24554');halo.addColorStop(1,'#ff852000')
     c.fillStyle=halo;c.fillRect(x-80,y-80,160,160)
     disk(x,y,9,G);star(x,y,31+19*u(12.048,12.102)-22*u(12.163,12.24),W)
     done()
   }
   // GUIDE_END
}

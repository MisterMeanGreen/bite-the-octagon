// Colours, easing, accents and the swings of the letters: what every part of the score shares.
export type Accent=[number,number]
export const strike=(d:number,w=1):Accent|undefined=>d>=-.085&&d<.087?[d,w]:undefined
export const {sin,cos,PI,exp,abs,pow,round,floor,min,max}=Math
export const redInk='#fb143e'
export const tau=2*PI,B=60/130,D='#131620',I='#10131b',V='#e93636',O='#ff633b',W='#fff5d9',G='#ffcb59',T='#58d7c9'
export const s=(x:number)=>min(1,max(0,x)), lerp=(a:number,b:number,p:number)=>a+(b-a)*p
export const ease=(p:number)=>s(p)**2*(3-2*s(p)), out=(p:number)=>1-(1-s(p))**4, mod=(x:number,y:number)=>x-y*floor(x/y)
export const rand=(i:number)=>mod(sin(i*121.17+2.541)*9147.371,1)
export const last=(a:number[],t:number)=>{for(let k=a.length-1;k>=0;k--)if(a[k]<=t+.00001)return k;return -1}
export const hit=(t:number,a:number[],d=.105)=>exp(-(t-(a[last(a,t)]??-100))/d)
export const punch=(p:number)=>1+0.36*exp(-s(p)*6)*cos(8*s(p))
export const kanas=['一','二','三','四','五','六','七','八']
export const alphabet=['a','i','u','e','o','m']
export const octet=[0,1,2,3,5,7,8,6]
// Mouth targets from REAPER track 42, with consonants and rests. Direct samples take precedence.
export const visemes:[number,string][]=[
  [2.8658,'o'],[3.0287,'i'],[3.1154,'o'],[3.2843,'m'],[3.3401,'a'],[3.4921,'m'],[3.5685,'a'],[3.8077,'u'],
  [4.0104,'m'],[4.0493,'a'],[4.2700,'m'],[4.5019,'e'],[4.7197,'a'],[4.9551,'u'],[5.1704,'i'],[5.4141,'e'],
  [5.6445,'a'],[5.8237,'i'],[5.8812,'a'],[6.2041,'i'],[6.6776,'m'],[6.8062,'a'],[7.0183,'i'],[7.2694,'m'],
  [7.4584,'u'],[7.4999,'a'],[7.6186,'m'],[7.7418,'a'],[7.9680,'i'],[8.0838,'m'],[8.1771,'a'],[8.3190,'u'],
  [8.6047,'m'],[8.6558,'a'],[8.9005,'u'],[9.1258,'i'],[9.2416,'m'],[9.3632,'o'],[9.7510,'i'],[9.8244,'u'],
  [9.9805,'m'],[10.0383,'o'],[10.2024,'i'],[10.2714,'a'],[10.6156,'m'],[10.7347,'u'],[10.8427,'m'],[10.9616,'e'],
  [11.1067,'m'],[11.1918,'o'],[11.3918,'a'],[11.6700,'m'],[11.8888,'e'],[12.0010,'m'],[12.1308,'o'],[12.3016,'m'],
  [12.3564,'e'],[12.5400,'m'],[12.8017,'e'],[13.0312,'a'],[13.2030,'i'],[13.7333,'a'],[14.1238,'i'],[14.1993,'a'],
  [14.3676,'i'],[14.6541,'e'],[14.8048,'i'],[14.8754,'e'],[15.1382,'m'],[15.3449,'u'],[15.4631,'m'],[15.5806,'a'],
  [15.7657,'i'],[15.8118,'a'],[15.9891,'u'],[16.2685,'a'],[16.5000,'e'],[16.6550,'i'],[16.7327,'o'],[16.9141,'m'],
  [17.1892,'u'],[17.3074,'m'],[17.4142,'u'],[17.6188,'o'],[17.8646,'i'],[17.8875,'o'],[18.2188,'i'],[18.5731,'e'],
  [18.7997,'m'],[18.9470,'i'],[19.0349,'u'],[19.2137,'i'],[19.2698,'u'],[19.4601,'i'],[19.6813,'e'],[19.7310,'i'],
  [19.9605,'e'],[20.0612,'i'],[20.1720,'a'],[20.3604,'i'],[20.6547,'u'],[20.7625,'i'],[20.8805,'o'],[21.0369,'u'],
  [21.1057,'a'],[21.3047,'i'],[21.5800,'a'],[21.9406,'i'],[22.0018,'a'],[22.2231,'i'],[22.7392,'a'],[25.2159,'m'],
  [25.6897,'a'],[26.1860,'e'],[26.7847,'m'],[26.9033,'a'],[28.7853,'m'],[29.1698,'e'],[29.5401,'i'],[29.8237,'a'],
  [33.7180,'m'],
]
export function mouthAt(time:number){
  for(let i=visemes.length-1;i>=0;i--) if(time+.015>=visemes[i][0]) return visemes[i][1]
  return 'm'
}

// A spring with one visible rebound. Positive is the rising phase.
export const rebound=(dt:number)=>dt<-.033?0:sin(29*(dt+.033))*exp(-8.6*(dt+.033))*1.56
// Signed angle at the pickup, two reversals, a small afterswing, then a dead stop.
// The period is in quarter notes at the REAPER tempo. Leave gaps between phrases.
export function pendulum(dt:number,beats=1){
  const z=dt/(B*beats)
  if(z<-.25||z>1.23)return 0
  const turn=(a:number,b:number)=>ease((z-a)/(b-a))
  return -.79*turn(-.25,-.105)+1.79*turn(-.105,.117)-1.66*turn(.117,.48)+.91*turn(.48,.819)-.25*turn(.819,1.23)
}
// Radians at the strong syllable. Signs are deliberate, the two wings answer one another.
export const throws:number[][]=[
  [0,0,0,0],[-.28,.11,.14],[-.38,.16,.085],[.39,-.18,.28,-.15],
  [-.23,.092,-.09,.28,-.16],[.37,-.13,-.09,-.15,.1,-.09,.09],
  [-.34,.18,-.12],[],[.385,-.16,.10,-.13,.16,-.11],[-.33,.19,-.11,.08,-.08],
  [.29,-.18,0,0,0,0,0],[-.10,.045,-.045,.07,-.045,.045],
  [-.37,.155,.09,.19,-.12,.09,-.46,.46],[.412,-.388,.465],[-.435,.39,.47]
]
// Indexed takes. Only interpolate within a take, use adjacent keys for hard cuts.
export function take(t:number,keys:[number,number][]){
 for(let i=1;i<keys.length;i++)if(t<keys[i][0]){
   const [a,x]=keys[i-1],[b,y]=keys[i]
   return lerp(x,y,s((t-a)/(b-a)))
 }
 return keys[keys.length-1][1]
}
export type C=CanvasRenderingContext2D

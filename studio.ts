import {panels} from './projects/octagon/video/scenes/_panels'
// Run with Bun 1.4 or later: bun studio.ts [studio | check | install | render]
import {existsSync} from 'node:fs'
import {join} from 'node:path'
const root=import.meta.dir
const mode=process.argv[2] || 'studio'
function run(...args:string[]){
  const child=Bun.spawnSync([process.execPath,...args],{cwd:root,stdout:'inherit',stderr:'inherit',stdin:'inherit'})
  if(child.exitCode!==0)process.exit(child.exitCode || 1)
}
if(!existsSync(join(root,'node_modules','pve'))||mode==='install')run('install','--frozen-lockfile')
run('pve','check','-p','octagon')
if(mode==='check')process.exit(0)
run('pve','doctor')
if(mode==='install')process.exit(0)
if(mode==='render'){
  const dest=join(root,'projects','octagon','out','Bite_the_Octagon_v9'+(panels==='B'?'':panels)+'.mp4')
  const pic=dest+'.picture.mp4'
  run('pve','render','-p','octagon','--name','octagon-v9'+panels,'--fps','30','--workers','1','--encoder','x264','--preset','medium','--quality','17','--x264','aq-mode=3:vbv-maxrate=18500:vbv-bufsize=27500','--segment-codec','x264','--mem-gb','0.5','--out',pic)
  // Preserve the final fraction of the bar even when PVE rounds the frame count down.
  const ff=Bun.spawnSync(['ffmpeg','-nostdin','-y','-loglevel','error','-i',pic,'-i',join(root,'projects','octagon','user_input','mix.wav'),'-map','0:v:0','-map','1:a:0','-c:v','copy','-c:a','aac','-b:a','320k','-movflags','+faststart','-metadata','title=八角形を噛む',dest],{stdout:'inherit',stderr:'inherit'})
  if(ff.exitCode!==0)process.exit(ff.exitCode||1)
  await Bun.file(pic).delete()
  console.log(dest)
}else{
  console.log('Starting the editor at http://localhost:5173/?project=octagon')
  run('pve','studio','-p','octagon','--open')
}

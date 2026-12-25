const fs=require('fs')
const read=name=>fs.readFileSync(name,'utf8')
const html=read('index.html').replace(/<script src="([^"]+)"><\/script>/g,(_,src)=>'<script>\n'+read(src).replace(/<\/script/gi,'<\\/script')+'\n</script>')
fs.writeFileSync('JingleOrbit.html',html+'\n<!--\n'+read('THREE-LICENSE.txt')+'\n-->')

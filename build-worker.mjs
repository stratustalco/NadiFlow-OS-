import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
process.chdir(path.dirname(fileURLToPath(import.meta.url)));
const read=f=>fs.readFileSync(f,'utf8');
const js='const RAIN='+JSON.stringify(JSON.parse(read('sources/kochi-rainfall.json')))+';\n'+['model','icons','app','modules','account','events'].map(n=>read('src/'+n+'.js')).join('\n');
const shell=read('src/shell.html').replace('/*APP_STYLE*/',()=>read('src/style.css')).replace('/*APP_CODE*/',()=>js);
fs.mkdirSync('dist/server',{recursive:true});fs.mkdirSync('dist/assets',{recursive:true});
fs.copyFileSync('assets/india-map.svg','dist/assets/india-map.svg');
fs.writeFileSync('index.html',shell);
fs.writeFileSync('dist/index.html',shell);
const classic=read('classic.html');fs.copyFileSync('classic.html','dist/classic.html');
const assets={'/':[shell,'text/html'],'/index.html':[shell,'text/html'],'/classic.html':[classic,'text/html'],'/assets/india-map.svg':[read('dist/assets/india-map.svg'),'image/svg+xml']};
fs.cpSync('vendor','dist/vendor',{recursive:true});
for(const file of fs.readdirSync('vendor')){
 const type=file.endsWith('.js')?'text/javascript':file.endsWith('.css')?'text/css':'text/plain';
 assets['/vendor/'+file]=[read('vendor/'+file),type];
}
const worker=read('src/model.js')+'\n'+read('server/api.js')+'\nconst ASSETS='+JSON.stringify(assets)+';\n'+read('server/worker.js');
fs.writeFileSync('dist/server/index.js',worker);
fs.mkdirSync('dist/.openai',{recursive:true});fs.copyFileSync('.openai/hosting.json','dist/.openai/hosting.json');
console.log('Built workspace, classic app and Worker.');

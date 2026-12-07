import http from 'node:http';
import {DatabaseSync} from 'node:sqlite';
import {mkdirSync,readFileSync} from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import worker from './dist/server/index.js';
const root=path.dirname(fileURLToPath(import.meta.url));
const dir=process.env.NADI_DATA_DIR||path.join(root,'data');mkdirSync(dir,{recursive:true});
const sql=new DatabaseSync(path.join(dir,'pilot.sqlite'));sql.exec('PRAGMA journal_mode=WAL; PRAGMA busy_timeout=5000;');
if(!sql.prepare("SELECT name FROM sqlite_master WHERE type='table' AND name='pilot_workspace'").get())sql.exec(readFileSync(path.join(root,'drizzle/0000_pilot_workspace.sql'),'utf8'));
const binding={prepare(query){return{bind(...args){return{first(){return sql.prepare(query).get(...args)},run(){return{meta:{changes:sql.prepare(query).run(...args).changes}}}}}}}};
const port=Number(process.env.PORT||4175),role=process.argv.includes('--reporter')?'reporter':'operator';
const member={local:{tenant:'local-pilot',label:'Local pilot '+role,role}};
const server=http.createServer(async(req,res)=>{
 try{
  const host=req.headers.host;if(!['127.0.0.1:'+port,'localhost:'+port].includes(host)){res.writeHead(403).end();return}
  const target=new URL(req.url,'http://'+host);if(target.host!==host){res.writeHead(403).end();return}
  const headers=new Headers();for(const k of ['authorization','origin','content-type','content-length','x-pilot-request'])if(req.headers[k])headers.set(k,String(req.headers[k]));
  headers.set('oai-authenticated-user-id','local');const parts=[];let length=0;
  for await(const chunk of req){length+=chunk.length;if(length>8192){res.writeHead(413).end();return}parts.push(chunk)}
  const request=new Request(target,{method:req.method,headers,body:length?Buffer.concat(parts):undefined});
  const out=await worker.fetch(request,{DB:binding,NADI_MEMBERS:JSON.stringify(member)});
  res.writeHead(out.status,Object.fromEntries(out.headers));res.end(Buffer.from(await out.arrayBuffer()));
 }catch{res.writeHead(500,{'Content-Type':'text/plain'}).end('Request failed.')}
});
server.listen(port,'127.0.0.1',()=>console.log('Nadi Flow OS · http://127.0.0.1:'+port+' · '+role+' · local pilot only'));


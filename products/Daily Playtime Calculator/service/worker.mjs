import {check} from './model.mjs';
const repo='https://api.github.com/repos/Exceltation/exceltation';
const folder='products/Daily Playtime Calculator/data/';
const files=['settings','planner','rewards','penalties','history'];
const enc=new TextEncoder(), dec=new TextDecoder();
function encode(bytes){
 let s='';
 for(let i=0;i<bytes.length;i+=8192)s+=String.fromCharCode(...bytes.subarray(i,i+8192));
 return btoa(s)
}
const decode=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
function split(s){
 return {settings:{kids:s.kids.map(({base,...k})=>k),devices:s.devices,demo:!!s.demo},
 planner:Object.fromEntries(s.kids.map(k=>[k.id,k.base])),rewards:s.factors.filter(f=>f.type==='Reward'),
 penalties:s.factors.filter(f=>f.type==='Penalty'),history:s.entries}
}
function join(x){
 return check({kids:x.settings.kids.map(k=>({...k,base:x.planner[k.id]})),devices:x.settings.devices,
 demo:!!x.settings.demo,factors:[...x.rewards,...x.penalties],entries:x.history})
}
async function seal(key,name,value){
 const iv=crypto.getRandomValues(new Uint8Array(12));
 const bytes=await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:enc.encode(folder+name)},key,enc.encode(JSON.stringify(value)));
 return JSON.stringify({format:1,iv:encode(iv),ciphertext:encode(new Uint8Array(bytes))})+'\n'
}
async function unpack(key,name,obj){
 if(obj.format!==1)throw Error('Unknown format');
 const plain=await crypto.subtle.decrypt({name:'AES-GCM',iv:decode(obj.iv),additionalData:enc.encode(folder+name)},key,decode(obj.ciphertext));
 return JSON.parse(dec.decode(plain))
}
async function same(a,b){
 const digest=x=>crypto.subtle.digest('SHA-256',enc.encode(x)).then(v=>new Uint8Array(v));
 const [x,y]=await Promise.all([digest(a),digest(b)]);
 let diff=0; for(let i=0;i<x.length;i++)diff|=x[i]^y[i];return diff===0
}
export default {async fetch(req,env){
 const origin=req.headers.get('Origin');
 if(!origin||origin!==env.SITE_ORIGIN)return new Response('Forbidden',{status:403});
 const headers={'Access-Control-Allow-Origin':origin,'Vary':'Origin','Access-Control-Allow-Methods':'GET, PUT, OPTIONS',
 'Access-Control-Allow-Headers':'Authorization, Content-Type, If-Match','Cache-Control':'no-store'};
 const reply=(obj,status=200)=>Response.json(obj,{status,headers});
 if(req.method==='OPTIONS')return new Response(null,{status:204,headers});
 if(!['GET','PUT'].includes(req.method)||new URL(req.url).pathname!=='/planner')return reply({},404);
 if(!env.GH_TOKEN||!env.DATA_KEY||!env.FAMILY_PASSWORD||env.FAMILY_PASSWORD.length<16)return reply({},503);
 if(!await same(req.headers.get('Authorization')||'','Bearer '+env.FAMILY_PASSWORD))return reply({},401);
 async function gh(path,method='GET',body){
  const r=await fetch(repo+path,{method,headers:{Authorization:'Bearer '+env.GH_TOKEN,'User-Agent':'Exceltation-Playtime',
  Accept:'application/vnd.github+json','Content-Type':'application/json','Cache-Control':'no-cache'},body:body?JSON.stringify(body):undefined,
  cf:{cacheTtl:0},redirect:'error'});
  if(!r.ok)throw Object.assign(Error('Repository error'),{status:r.status,method});
  return r.json()
 }
 try{
  const raw=decode(env.DATA_KEY.trim());
  if(raw.length!==32)return reply({},503);
  const key=await crypto.subtle.importKey('raw',raw,'AES-GCM',false,['encrypt','decrypt']);
  const head=(await gh('/git/ref/heads/main')).object.sha;
  if(req.method==='PUT'&&req.headers.get('If-Match')!==head)return reply({},409);
  const snapshot={};
  await Promise.all(files.map(async name=>{
   const r=await gh('/contents/'+folder.split('/').map(encodeURIComponent).join('/')+name+'.json?ref='+head);
   const file=r.encoding==='base64'?r:await gh('/git/blobs/'+r.sha);
   snapshot[name]=JSON.parse(dec.decode(decode(file.content)))
  }));
  const initial=files.every(n=>snapshot[n].format===undefined);
  if(initial){
   if(snapshot.settings.kids.length||snapshot.settings.devices.length||snapshot.history.length||Object.keys(snapshot.planner).length)throw Error('Unsafe initial data');
  }else await Promise.all(files.map(async n=>{snapshot[n]=await unpack(key,n,snapshot[n])}));
  const state=join(snapshot);
  if(req.method==='GET')return reply({revision:head,state});
  let next;
  try{next=split(check(await req.json()))}catch{return reply({},400)}
  const changed=files.filter(n=>initial||JSON.stringify(next[n])!==JSON.stringify(snapshot[n]));
  if(!changed.length)return reply({revision:head});
  const base=(await gh('/git/commits/'+head)).tree.sha;
  const tree=await Promise.all(changed.map(async n=>({path:folder+n+'.json',mode:'100644',type:'blob',content:await seal(key,n,next[n])})));
  const treeId=(await gh('/git/trees','POST',{base_tree:base,tree})).sha;
  const commit=await gh('/git/commits','POST',{message:'Update playtime data',tree:treeId,parents:[head]});
  await gh('/git/refs/heads/main','PATCH',{sha:commit.sha,force:false});
  return reply({revision:commit.sha})
 }catch(e){
  if(e.method==='PATCH'&&[409,422].includes(e.status))return reply({},409);
  return reply({error:'Repository or data key unavailable'},502)
 }
}};

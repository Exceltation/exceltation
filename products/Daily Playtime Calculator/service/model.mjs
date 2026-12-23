const days=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'],key=(d=new Date())=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-'),dt=s=>new Date(s+'T12:00:00'),shift=(s,n)=>{let d=dt(s);d.setDate(d.getDate()+n);return key(d)},weekday=s=>(dt(s).getDay()+6)%7,monday=s=>shift(s,-weekday(s)),pretty=s=>dt(s).toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'}),sum=a=>a.reduce((n,x)=>n+x,0),dur=n=>[n>=60?Math.floor(n/60)+'h':'',n%60||!n?n%60+'m':''].filter(Boolean).join(' ');
const isDate=s=>typeof s==='string'&&/^\d{4}-\d\d-\d\d$/.test(s)&&key(dt(s))===s;
function check(s){
const assert=(ok,msg='Invalid or incomplete playtime data.')=>{if(!ok)throw Error(msg)},str=x=>typeof x==='string'&&x.length<=2000,num=x=>Number.isSafeInteger(x)&&x>=0&&x<=10139,validType=x=>['Reward','Penalty'].includes(x);
for(let a of [s.kids,s.devices,s.factors,s.entries]){
assert(Array.isArray(a)&&new Set(a.map(x=>x.id)).size===a.length);
for(let x of a)assert(typeof x.id==='string'&&/^[a-zA-Z0-9-]{1,80}$/.test(x.id)&&!(x.id in Object.prototype)&& (a===s.entries||str(x.name)&&x.name.trim()))
}
for(let d of s.devices)assert(['device','phone','game'].includes(d.icon));
for(let k of s.kids){
assert(str(k.avatar)&&typeof k.color==='string'&&/^#[a-f0-9]{6}$/i.test(k.color)&&k.base&&Object.getPrototypeOf(k.base)===Object.prototype);
for(let [id,b] of Object.entries(k.base))assert(s.devices.some(d=>d.id===id)&&Array.isArray(b)&&b.length===7&&b.every(n=>num(n)&&n<=1440))
}
for(let f of s.factors)assert(num(f.min)&&validType(f.type));
const balances=new Map();
for(let e of s.entries){
let k=s.kids.find(x=>x.id===e.kid);
assert(k&&validType(e.type)&&str(e.factor)&&str(e.note)&&str(e.initials)&&isDate(e.stamp)&&num(e.original)&&e.original>0&&Array.isArray(e.parts)&&e.parts.length&&[e.modeD,e.modeT].every(m=>['split','each'].includes(m)));
const seen=new Set();
for(let x of e.parts){
assert(typeof x.device==='string'&&Object.hasOwn(k.base,x.device)&&isDate(x.date)&&num(x.min)&&x.min>0);
let id=[k.id,x.device,x.date].join('/');
assert(!seen.has(id));seen.add(id);
balances.set(id,(balances.get(id)??k.base[x.device][weekday(x.date)])+(e.type==='Reward'?1:-1)*x.min)
}}
for(let [id,n] of balances)if(n<0){let [k,d,t]=id.split('/');throw Error(s.kids.find(x=>x.id===k).name+' · '+s.devices.find(x=>x.id===d).name+' · '+pretty(t)+' would be below zero. Reduce the penalty or keep its supporting allowance.')}
return s
}

export {check};

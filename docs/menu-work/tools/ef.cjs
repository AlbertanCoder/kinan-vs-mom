// findings of a result.json without the known noise
const r=JSON.parse(require('fs').readFileSync(process.argv[2]+'/result.json','utf8'));let n=0;
for(const k in r){const f=r[k].filter(x=>!/< scrv|LOW 2?1|vs\. |RUN button  \+/.test(x));if(f.length){n++;console.log(k+': '+f.join(' ; ').slice(0,+process.argv[3]||260));}}console.log(n+' looks with findings');

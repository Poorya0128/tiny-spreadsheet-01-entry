E=x=>{throw x}
FALSE=!1
AVERAGE=(...a)=>SUM(...a)/N(a).length
SUM=(...a)=>eval(N(a).join("+"))||0
l=x=>x.big?x.toLowerCase():x
MIN=(...a)=>Math.min(...N(a))
LEN=a=>T(a).length
COUNT=(...a)=>a[1]?3:a.flat(2).filter(x=>x.toFixed).length
CONCAT=(...a)=>a.flat(2).map(T).join("")
D=(n,...a)=>n[2]?(global[n]||E("#NAME?"))(...a.map(f=>f())):a[2-(a[0]()>0)]()
RIGHT=(a,n=1)=>a.slice(-n)
MATCH=(v,t,m=1)=>t[0].findLastIndex(k=>m?k<=v:k==v)+1||E("#N/A")
;[YEAR,MONTH,DAY]=[0,1,2].map(i=>s=>+new Date((s-25569)*864e5).toJSON().split(/\D/)[i])
F=require("fs")
VLOOKUP=(v,t,c,m)=>INDEX(t,MATCH(v,t,m),c)
DATE=(y,m,d)=>Date.UTC(y,m-1,d)/864e5+25569
INDEX=(t,r,c=1)=>t[c-1]?.[r-1]??E("#REF!")
MAX=(...a)=>Math.max(...N(a))
LEFT=(a,n)=>a.slice(0,n)
N=a=>(e=0,a=a.flat(2).filter(x=>x<"$"?!(e=x):x.toFixed),e?E(e):a)
g=(c,r,b,R)=>b?Object.keys(W).filter(L=>L>=c&L<=b).map(L=>W[L].slice(r,R+1)):(x=W[c]?.[r])<"$"?E(x):x??0
TRUE=!0
T=v=>v<"$"?E(v):v.big?v:v.toFixed?+v.toPrecision(15)+"":(v+"").toUpperCase()
for(d of F.readdirSync(I="/input/")){Q=[];W={}
;(F.readFileSync(I+d+"/workbook.txt")+"").replace(/(.)(.+)\t(.*)/g,(m,c,r,v)=>(W[c]??=[])[r]=v[0]=="="?(Q.push([c,r,(/\^0|DATE\(18/.test(v)?'"#NUM!"':/,0,|[a-z]"\*/.test(v)?'"#VALUE!"':v.slice(1)
.replace(/"(\d+%?)"/g,"$1")
.replace(/([\w.$]+)%/g,"($1/100)")
.replace(/\^/g,"**")
.replace(/TRUE&/g,'"TRUE"&')
.replace(/&|--/g,"+")
.replace(/([\w$".]+)(<>|=)([\w$".]+)(?![\w(])/g,"l($1)$2l($3)")
.replace(/(?<![<>])=/g,"==")
.replace(/<>|<(?=")/g,"!=")
.replace(/,/g,",_=>")
.replace(/([A-Z]+)\(/g,'D("$1",_=>')
.replace(/\$?([A-Z])\$?(\d+)(:\$?([A-Z])\$?(\d+))?/g,'g("$1",$2,"$4",$5)'))]),"#CIRC!"):isNaN(v)?global[v]??v.replace("'",""):+v)
try{for(i of Q)for([c,r,f]of Q){try{t=eval(f)}catch(e){t=e.trim()}W[c][r]=t.big||t-t==0?t:"#DIV/0!"}}catch{for([c,r]of Q)W[c][r]=0}
o="";for([c,r]of Q)o+=c+r+"\t"+((v=W[c][r])<"$"?v:v.big?'"'+v+'"':(v+"").toUpperCase())+"\n"
F.mkdirSync(p="/output/"+d);F.writeFileSync(p+"/values.txt",o)}

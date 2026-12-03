E=x=>/^#/.test(x);
N=x=>/%$/.test(x)?x.slice(0,-1)/100:+x;
T=(x='')=>x.big?x:x.toFixed?+x.toPrecision(15)+'':x?'TRUE':'FALSE';
B=(o,a=0,b)=>E(a)?a:E(b)?b:o=='&'?T(a)+T(b):o>';'&o<'?'?(q=a.big?a.toLowerCase()!=b.toLowerCase():b.big?-1:a-b,o=='='?!q:o=='<>'?!!q:eval(q+o+0)):isNaN((x=N(a))+(y=N(b)))?'#VALUE!':isFinite(z=o=='^'?x||y?x**y:NaN:eval('x'+o+'y'))?z:o=='/'?'#DIV/0!':'#NUM!';
G=(x,[a,b,c,d]=x.match(/\d+|\w/g))=>[...Array(d-b+1)].map((_,r)=>[...'ABCDEFGHIJKLMNOP'].filter(l=>l>=a&l<=c).map(l=>V(l+(+b+r))));
V=r=>(c=W[r])==V?W[r]='#CIRC!':c?.[0]=='='?(W[r]=V,v=C(c)(),W[r]=W[r]==V?v:'#CIRC!'):c;
C=c=>(t=c.replace(/\$/g,'').match(/".*?"|[\w.:]+|[<>][=>]?|./g),i=1,P(0));
P=(p,a=U(),o=t[i],l='=<> &   +-  */  ^'.indexOf(o?.[0])>>2,b)=>l<p?a:(i++,b=P(l+1),P(p,()=>B(o,a(),b())));
U=(x=t[i++],a=[],h=_=>(a.push(P(0)),t[i++]==','&&h()),g,f=x=='-'?(a=U(),()=>B('-',0,a())):x=='('?(a=P(0),i++,a):t[i]=='('?(i++,h(),g=Z[x]||(_=>'#NAME?'),x=='IF'?()=>E(c=a[0]())?c:c===!0?a[1]():a[2]():()=>(v=a.map(f=>f()),e=x!='COUNT'&&v.flat(2).find(E))?e:g(v)):x<'A'?(x=eval(x),()=>x):()=>(/:/.test(x)?G:V)(x))=>t[i]=='%'?(i++,()=>B('/',f(),100)):f;
X=a=>a.flatMap(x=>x.map?x.flat().filter(y=>y===+y):N(x));
K=(v,k,m)=>(m==0?k.indexOf(v)+1:k.filter(x=>x<=v).length)||'#N/A';
D=k=>([s])=>+new Date((s-25569)*864e5).toJSON().split(/\D/)[k];
Z={SUM:a=>eval(X(a).join('+')),AVERAGE:a=>Z.SUM(a)/X(a).length,MIN:a=>Math.min(...X(a)),MAX:a=>Math.max(...X(a)),COUNT:a=>X(a).filter(x=>x===+x).length,VLOOKUP:([v,t,c,m])=>c>t[0].length?'#REF!':(p=K(v,t.map(r=>r[0]),m))>0?t[p-1][c-1]:p,INDEX:([t,r,c=1])=>r<1?'#VALUE!':r>t.length?'#REF!':t[r-1][c-1],MATCH:([v,t,m])=>K(v,t.flat(),m),CONCAT:a=>a.flat(2).map(T).join(''),LEFT:([s,n])=>T(s).slice(0,n),RIGHT:([s,n=1])=>T(s).slice(-n),LEN:([s])=>T(s).length,DATE:([y,m,d])=>y<1900?'#NUM!':Date.UTC(y,m-1,d)/864e5+25569,YEAR:D(0),MONTH:D(1),DAY:D(2)};
F=require('fs');for(d of F.readdirSync('/input')){W={TRUE:!0,FALSE:!1};L=[];(F.readFileSync('/input/'+d+'/workbook.txt')+'').replace(/(\w+)\t(.*)/g,(_,r,c)=>W[r]=c[0]=='='?L.push(r)&&c:c[0]=="'"?c.slice(1):c=='TRUE'||c!='FALSE'&&(+c==c?+c:c));try{o=L.map(r=>r+'\t'+((v=V(r)).big&&!E(v)?'"'+v+'"':T(v))).join('\n')}catch{o=L.join('\t0\n')+'\t0'}F.mkdirSync('/output/'+d);F.writeFileSync('/output/'+d+'/values.txt',o+'\n')}

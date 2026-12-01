import fs from'node:fs';
const K=' #DIV/0! #VALUE! #REF! #NAME? #N/A #NUM! #CIRC!'.split(' '),E=i=>({e:i}),e=v=>v&&typeof v=='object'&&'e'in v,TN=/^\s*([+-]?\d*\.?\d+(?:[eE][+-]?\d+)?)\s*(%)?\s*$/,RX=/\s+|(\d*\.?\d+)|"((?:""|[^"])*)"|(\$?([A-Z])\$?(\d+)(?::\$?([A-Z])\$?(\d+))?)(?![A-Z0-9_.(])|([A-Z_][A-Z0-9_.]*)|(<>|<=|>=|[+\-*/^&=%,()<>])/gi;
const N=v=>{if(typeof v!='string')return v===null?0:+v;const m=TN.exec(v);if(!m)throw E(2);return m[2]?+m[1]/100:+m[1]};
const S=v=>typeof v=='string'?v:v===null?'':v===true?'TRUE':v===false?'FALSE':''+ +v.toPrecision(15);
const Q=v=>{if(typeof v!='string')return!!v;const u=v.toUpperCase();if(u=='TRUE')return true;if(u=='FALSE')return false;throw E(2)};
const I=v=>Math.trunc(N(v)),rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
function cmp(a,b){if(a===null)a=[0,'',false][rk(b)];if(b===null)b=[0,'',false][rk(a)];const x=rk(a),y=rk(b);if(x!=y)return x<y?-1:1;if(x==1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0}
function bin(o,a,b){if(o=='&')return S(a)+S(b);if('<=>'.includes(o[0])){const c=cmp(a,b);return o=='='?c==0:o=='<>'?c!=0:o=='<'?c<0:o=='>'?c>0:o=='<='?c<=0:c>=0}const x=N(a),y=N(b);if(o=='/'&&!y)throw E(1);if(o=='^'&&!x&&!y)throw E(6);if(o=='^'&&!x&&y<0)throw E(1);const v=o=='+'?x+y:o=='-'?x-y:o=='*'?x*y:o=='/'?x/y:Math.pow(x,y);if(v!==v||!isFinite(v))throw E(6);return v}
let T,P,RF;
function tok(s){const t=[];let m;RX.lastIndex=0;while(m=RX.exec(s)){if(m[1]!==undefined)t.push(['l',+m[1]]);else if(m[2]!==undefined)t.push(['l',m[2].replace(/""/g,'"')]);else if(m[3]!==undefined){const a=m[4].toUpperCase().charCodeAt(0)-64,b=+m[5],c=m[6]?m[6].toUpperCase().charCodeAt(0)-64:a,dd=m[7]?+m[7]:b,z=[Math.min(a,c),Math.min(b,dd),Math.max(a,c),Math.max(b,dd)];RF.push(z);t.push(['g',...z])}else if(m[8]!==undefined)t.push(['w',m[8]]);else if(m[9]!==undefined)t.push(['o',m[9]])}t.push(['e']);return t}
const peek=()=>T[P],next=()=>T[P++];
const LV=['= <> < > <= >=','&','+-','*/','^'];
function pl(i){const s=()=>i==4?U():pl(i+1);let l=s();while(LV[i].includes(peek()[1])){const o=next()[1],r=s();l=['b',o,l,r]}return l}
const pC=()=>pl(0);
function U(){const t=peek();if(t[0]=='o'&&'+-'.includes(t[1])){next();const v=U();return['s',t[1],v]}let v=pR();while(peek()[1]=='%'){next();v=['%',v]}return v}
function pR(){const t=next();if(t[0]=='l'||t[0]=='g')return t;if(t[0]=='w'){const w=t[1].toUpperCase();if(peek()[1]=='('){next();const a=[];while(peek()[1]!=')'){a.push(pC());if(peek()[1]==',')next()}next();return['f',w,a]}return w=='TRUE'?['l',true]:w=='FALSE'?['l',false]:['w',w]}if(t[1]=='('){const v=pC();next();return v}return['l',0]}
let cells;
const d=(c,r)=>{const x=cells.get(r*32+c);if(!x)return null;if(x[7])throw E(7);if(x[3]===undefined)x[3]=ev(x[5]);return x[3]};
const R=(c,r)=>{try{return d(c,r)}catch(err){return err}};
const g=n=>n[0]=='g';
function h(n,f){const o=[];for(let r=n[2];r<=n[4];r++)for(let c=n[1];c<=n[3];c++)o.push(f(c,r));return o}
function ev(n){switch(n[0]){case'l':return n[1];case'g':if(n[1]==n[3]&&n[2]==n[4])return d(n[1],n[2]);throw E(2);case'w':throw E(4);case's':{const v=ev(n[2]);return n[1]=='+'?v:-N(v)}case'%':return N(ev(n[1]))/100;case'b':return bin(n[1],ev(n[2]),ev(n[3]));case'f':return f(n[1],n[2])}throw E(2)}
function m(a){const o=[];let s=0;for(const x of a){if(g(x)){for(const v of h(x,d))if(typeof v=='number'){o.push(v);s+=v}}else{const v=N(ev(x));o.push(v);s+=v}}return[o,s]}
function L(n,get,v,type){const rv=rk(v);let best=-1;for(let i=0;i<n;i++){const c=get(i);if(c===null||e(c)||rk(c)!=rv)continue;const k=cmp(c,v);if(type==0){if(k==0)return i}else{if(k*(type==1?1:-1)>0)break;best=i}}return best}
const AR=(a,b,c)=>{if(a.length<b||a.length>c)throw E(2)};
const LR=(a,k)=>{AR(a,1,2);const t=S(ev(a[0]));let n=1;if(a.length>1)n=I(ev(a[1]));if(n<0)throw E(2);return k?t.slice(0,n):n==0?'':t.slice(-n)};
function YMD(a,k){AR(a,1,1);const f=Math.floor(N(ev(a[0])));if(f<61||f>2958465)throw E(6);const t=new Date((f-25569)*864e5);return k==0?t.getUTCFullYear():k==1?t.getUTCMonth()+1:t.getUTCDate()}
const FN={
SUM:a=>{const[,s]=m(a);if(!isFinite(s))throw E(6);return s},
AVERAGE:a=>{const[ns,s]=m(a);if(!ns.length)throw E(1);return s/ns.length},
MIN:a=>{const[ns]=m(a);return ns.length?Math.min(...ns):0},
MAX:a=>{const[ns]=m(a);return ns.length?Math.max(...ns):0},
COUNT:a=>{let n=0;for(const x of a){if(g(x)){for(const v of h(x,R))if(typeof v=='number')n++}else{try{const v=ev(x);if(typeof v=='number'||typeof v=='boolean')n++;else if(typeof v=='string'){N(v);n++}}catch(err){}}}return n},
IF:a=>{AR(a,2,3);return Q(ev(a[0]))?ev(a[1]):a.length>2?ev(a[2]):false},
VLOOKUP:a=>{AR(a,3,4);const v=ev(a[0]);if(v===null)throw E(5);const t=a[1];if(!g(t))throw E(2);const col=I(ev(a[2]));const ap=a.length>3?Q(ev(a[3])):true;if(col<1)throw E(2);if(col>t[3]-t[1]+1)throw E(3);const p=L(t[4]-t[2]+1,i=>R(t[1],t[2]+i),v,ap?1:0);if(p<0)throw E(5);return d(t[1]+col-1,t[2]+p)},
INDEX:a=>{AR(a,2,3);const t=a[0];if(!g(t))throw E(2);const H=t[4]-t[2]+1,W=t[3]-t[1]+1;let row,col;if(a.length==2){const k=I(ev(a[1]));if(H==1&&W>1){row=1;col=k}else{row=k;col=1}}else{row=I(ev(a[1]));col=I(ev(a[2]))}if(row<1||col<1)throw E(2);if(row>H||col>W)throw E(3);return d(t[1]+col-1,t[2]+row-1)},
MATCH:a=>{AR(a,2,3);const v=ev(a[0]);if(v===null)throw E(5);const t=a[1];if(!g(t))throw E(2);const ty=a.length>2?Math.sign(I(ev(a[2]))):1;const H=t[4]-t[2]+1,W=t[3]-t[1]+1;if(H>1&&W>1)throw E(5);const p=L(H*W,i=>R(t[1]+i%W,t[2]+(i/W|0)),v,ty);if(p<0)throw E(5);return p+1},
CONCAT:a=>{let s='';for(const x of a){if(g(x)){for(const v of h(x,d))s+=S(v)}else s+=S(ev(x))}return s},
LEFT:a=>LR(a,1),RIGHT:a=>LR(a,0),
LEN:a=>{AR(a,1,1);return S(ev(a[0])).length},
DATE:a=>{AR(a,3,3);const[y,mo,da]=a.map(x=>I(ev(x)));if(y<1900||y>9999)throw E(6);const s=Math.floor(Date.UTC(y,mo-1,da)/864e5)+25569;if(s<61||s>2958465)throw E(6);return s},
YEAR:a=>YMD(a,0),MONTH:a=>YMD(a,1),DAY:a=>YMD(a,2)};
function f(n,a){const F=FN[n];if(!F)throw E(4);return F(a)}
function cy(F,edges){const c=new Set();for(const f of F){const seen=new Set([f]),st=[...edges.get(f)];while(st.length){const x=st.pop();if(x===f){c.add(f);break}if(!seen.has(x)){seen.add(x);st.push(...edges.get(x))}}}return c}
function Y(v){if(e(v))return K[v.e];if(v===null)return'0';if(typeof v=='boolean')return v?'TRUE':'FALSE';if(typeof v=='string')return JSON.stringify(v);return String(v)}
function W(txt){cells=new Map();for(const line of txt.split('\n')){if(!line)continue;const ti=line.indexOf('\t');if(ti<0)continue;const rf=line.slice(0,ti),c=rf.charCodeAt(0)-64,r=+rf.slice(1),ct=line.slice(ti+1),x=[c,r,rf,undefined,false,null,[],false];if(ct[0]=='='){x[4]=true;RF=[];T=tok(ct.slice(1));P=0;x[5]=pC();x[6]=RF}else x[3]=ct[0]=="'"?ct.slice(1):ct=='TRUE'?true:ct=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(ct)?+ct:ct;cells.set(r*32+c,x)}const F=[...cells.values()].filter(x=>x[4]),edges=new Map();for(const f of F){const es=new Set();for(const rc of f[6])for(const q of F)if(q[0]>=rc[0]&&q[0]<=rc[2]&&q[1]>=rc[1]&&q[1]<=rc[3])es.add(q);edges.set(f,es)}for(const f of cy(F,edges))f[7]=true;let out='';for(const x of cells.values())if(x[4]){let v;try{v=d(x[0],x[1])}catch(err){v=err}out+=x[2]+'\t'+Y(v)+'\n'}return out}
const p=process.env,IN=p.MAKEFUN_INPUT_DIR||'/input',OU=p.MAKEFUN_OUTPUT_DIR||'/output';
for(const id of fs.readdirSync(IN)){let out='';try{out=W(fs.readFileSync(IN+'/'+id+'/workbook.txt','utf8'))}catch{out=''}fs.mkdirSync(OU+'/'+id,{recursive:true});fs.writeFileSync(OU+'/'+id+'/values.txt',out)}

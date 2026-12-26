// Works every maths answer out again from the question's own numbers, and checks quiz structure.
import {lessons as m} from './content.mjs'; import {science as s} from './science.mjs'; import {lessons as ip} from './ip1maths.mjs'; import {lessons as ips} from './ip1science.mjs';
const near=(a,b)=>Math.abs(a-b)<1e-9, val=t=>{t=t.replace(/[^\d{}\/.]/g,'');const x=t.match(/^(\d*)\{(\d+)\/(\d+)\}$/);return x?+x[1]+x[2]/x[3]:parseFloat(t)};
const P=22/7,W={fractions:[5/6/5,6/(3/4),(3/8)/(9/16),.9/.15,60/(.6*.5),4000-Math.floor(4/.6)*600],
 ratio:[null,56/8*5,96/8*5,2/9,26/2*9,14/2*5],percentage:[25,72/.3,20,120*.85,68/.8,360/2.4],
 algebra:[null,null,5*7-3,(38-11)/3,null,72/8*3],circles:[P*14,3.14*25,P*28/4+28,314,400-314,P*70*50/100]};
let bad=0,n=0;const no=(...a)=>{bad++;console.log('BAD',...a)};
for(const l of m)l.quiz.forEach((q,i)=>{const w=W[l.id][i];if(w==null)return console.log('by hand:',l.id,i+1,q.opts[q.a]);n++;const got=q.opts?val(q.opts[q.a]):q.a;if(!near(got,w))no(l.id,i+1,got,w);
 if(q.opts&&q.opts.filter(o=>near(val(o),w)).length!==1)no('duplicate option',l.id,i+1)});
// IP Year 1: a number is the answer worked out here; a string is the question's own expression, compared with every option at three sets of values.
const js=t=>t.replace(/−/g,'-').replace(/×/g,'*').replace(/\s/g,'').replace(/(^|\()-/g,'$10-').replace(/([\da-z)])(?=[a-z(])/g,'$1*').replace(/\^(\d+)/g,'**$1');
const ev=(t,v)=>Function(...Object.keys(v),'return '+js(t))(...Object.values(v)), V=[[2,3,5,7],[1.3,2.7,.6,1.9],[4,.5,3,2.2]].map(([a,b,m,x])=>({a,b,m,x,y:x+1.1}));
const same=(a,b)=>V.every(v=>Math.abs(ev(a,v)-ev(b,v))<1e-6*Math.max(1,Math.abs(ev(b,v))));
const gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a*b/gcd(a,b),first=f=>{let k=1;while(!f(k))k++;return k};
const I={primes:['61','504',gcd(720,1512),lcm(lcm(18,24),60),first(k=>Number.isInteger(Math.round(Math.cbrt(72*k))**3/(72*k))&&Math.round(Math.cbrt(72*k))**3===72*k),Math.floor(3600/lcm(lcm(28,42),63))],
 negatives:['−8','−7+12−9',13,'0−8','0−25+9',first(r=>4*r-2*(20-r)===44)],expanding:['0−3*(2x−7)','5(y+2)−2(y−4)',(-3)**2-4*-3,'(x+5)(x−3)',2*(-3-2)**2,13*9-49],
 indices:['5^4*5^3','x*0+y^9/y^3','(3x^2)^3',7**0+2**5,'(6a^5*b^2)*(4a*b^3)/(8a^2*b)',first(n=>9**n*3===3**11)],factorising:['8x+20',null,'14m^2−21m',37*64+37*36,'a*b+4a+3b+12',first(a=>a*9-18===45)]};
for(const l of ip)l.quiz.forEach((q,i)=>{const w=I[l.id][i];if(w==null)return console.log('by hand:',l.id,i+1,q.opts[q.a]);n++;
 if(!q.opts)return void(q.a===w||no(l.id,i+1,q.a,w));const ok=q.opts.map(o=>same(o,w));if(!ok[q.a]||ok.filter(Boolean).length!==1)no(l.id,i+1,ok)});
const S={investigations:{4:5*3},data:{2:(24.1+24.5+24.3)/3,3:(8.2+8.4+8.3)/3,4:(19.5-12)/5},particles:{2:35},classifying:{4:6,5:8-1},density:{0:240/30,2:48.6/(63-45),4:.8*250,5:(100*.8+300*1.2)/400}};
for(const l of ips)l.quiz.forEach((q,i)=>{if(q.opts)return;n++;near(q.a,S[l.id][i])||no(l.id,i+1,q.a)});
for(const l of [...m,...s,...ip,...ips]){if(l.quiz.length!==6)no(l.id,'count');for(const q of l.quiz){if(q.opts&&(q.opts.length!==4||new Set(q.opts).size!==4||!q.opts[q.a]))no(l.id,q.q);if(!q.why)no('why')}}
console.log(n,'number answers recomputed,',bad,'bad');process.exit(bad?1:0);

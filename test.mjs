// Works every maths answer out again from the question's own numbers, and checks quiz structure.
import {lessons as m} from './content.mjs'; import {science as s} from './science.mjs';
const near=(a,b)=>Math.abs(a-b)<1e-9, val=t=>{t=t.replace(/[^\d{}\/.]/g,'');const x=t.match(/^(\d*)\{(\d+)\/(\d+)\}$/);return x?+x[1]+x[2]/x[3]:parseFloat(t)};
const P=22/7,W={fractions:[5/6/5,6/(3/4),(3/8)/(9/16),.9/.15,60/(.6*.5),4000-Math.floor(4/.6)*600],
 ratio:[null,56/8*5,96/8*5,2/9,26/2*9,14/2*5],percentage:[25,72/.3,20,120*.85,68/.8,360/2.4],
 algebra:[null,null,5*7-3,(38-11)/3,null,72/8*3],circles:[P*14,3.14*25,P*28/4+28,314,400-314,P*70*50/100]};
let bad=0,n=0;const no=(...a)=>{bad++;console.log('BAD',...a)};
for(const l of m)l.quiz.forEach((q,i)=>{const w=W[l.id][i];if(w==null)return console.log('by hand:',l.id,i+1,q.opts[q.a]);n++;const got=q.opts?val(q.opts[q.a]):q.a;if(!near(got,w))no(l.id,i+1,got,w);
 if(q.opts&&q.opts.filter(o=>near(val(o),w)).length!==1)no('duplicate option',l.id,i+1)});
for(const l of [...m,...s]){if(l.quiz.length!==6)no(l.id,'count');for(const q of l.quiz){if(q.opts&&(q.opts.length!==4||new Set(q.opts).size!==4||!q.opts[q.a]))no(l.id,q.q);if(!q.why)no('why')}}
console.log(n,'maths answers recomputed,',bad,'bad');process.exit(bad?1:0);

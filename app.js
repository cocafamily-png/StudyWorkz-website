{
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const KEY='study123-v1'; let store={};
try{store=JSON.parse(localStorage.getItem(KEY))||{}}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(store))}catch(e){}};
const num=s=>{const t=s.replace(/[\s,$]/g,'').replace(/[−–]/g,'-').replace(/(cm²|cm2|cm|ml|m|°c|%)$/i,'');return /^-?(\d+\.?\d*|\.\d+)$/.test(t)?+t:NaN};

/* Quizzes */
const qs=$$('.q');
const stateOf=q=>(store[q.dataset.l]??={})[q.dataset.n]??={};
function paint(q){
  const s=stateOf(q), done=s.d==='right'||s.d==='shown', out=$('.out',q), why=$('.why',q);
  $$('input',q).forEach(i=>{ if(i.type==='radio')i.checked=s.v===i.value; else if(i.value!==(s.v??''))i.value=s.v??''; i.disabled=done });
  $$('.opt',q).forEach((o,i)=>o.classList.toggle('right',done&&String(i)===q.dataset.a));
  why.hidden=!done; $('.check',q).hidden=done; $('.show',q).hidden=done||s.d!=='wrong';
  out.textContent={right:'Correct.',wrong:'Not yet. Try again, or see the working.',blank:'Choose or type an answer first.',nan:'Type a number, such as 12 or 3.5.',shown:'Here is the working.'}[s.d]||'';
  q.dataset.s=s.d||'';
}
function tally(){
  $$('[data-score]').forEach(e=>{const r=store[e.dataset.score]||{},n=Object.values(r).filter(x=>x.d==='right').length;
    e.textContent=n?`${n} of ${e.dataset.of} correct`:e.dataset.none||''; e.classList.toggle('full',n==e.dataset.of)});
}
function check(q){
  const s=stateOf(q); if(s.d==='right'||s.d==='shown')return;
  const v=(s.v??'').trim();
  if(!v)s.d='blank';
  else if(q.dataset.t==='o')s.d=v===q.dataset.a?'right':'wrong';
  else{const x=num(v);s.d=isNaN(x)?'nan':Math.abs(x-q.dataset.a)<1e-9?'right':'wrong'}
  save();paint(q);tally();
}
document.addEventListener('input',e=>{const q=e.target.closest('.q');if(!q)return;const s=stateOf(q);s.v=e.target.value;if(s.d){delete s.d;const v=s.v;paint(q);s.v=v}save()});
document.addEventListener('submit',e=>{const q=e.target.closest('.q');if(q){e.preventDefault();check(q)}});
document.addEventListener('click',e=>{
  const sh=e.target.closest('.show');if(sh){const q=sh.closest('.q');stateOf(q).d='shown';save();paint(q);tally();const o=$('.out',q);o.focus()}
  const r=e.target.closest('[data-reset]');if(r){delete store[r.dataset.reset];save();qs.filter(q=>q.dataset.l===r.dataset.reset).forEach(paint);tally()}
});
qs.forEach(paint);tally();

/* Explorers: each draws into .stage from the values of its controls */
const f=x=>String(+x.toFixed(2)).replace(/\B(?=(\d{3})+(?!\d))/g,x>=10000?' ':'');
const cells=(n,c,t='')=>Array(n).fill(`<i class="${c}">${t}</i>`).join('');
const svg=(vb,label,b)=>`<svg viewBox="${vb}" role="img" aria-label="${label}">${b}</svg>`;
const X={
 ratio:v=>{const u=v.u;return[`<div class="bar"><b>Ravi</b><div>${cells(v.a,'c1',u)}</div></div><div class="bar"><b>Jun</b><div>${cells(v.b,'c2',u)}</div></div>`,
   `$${u*(v.a+v.b)} shared in the ratio ${v.a} : ${v.b}. 1 unit is $${u}, so Ravi gets $${u*v.a} and Jun gets $${u*v.b}.`]},
 fractions:v=>[Array(v.w).fill(`<div class="whole">${cells(v.d,'c1')}</div>`).join(''),
   `${v.w} ÷ 1/${v.d} = ${v.w*v.d}. Each whole holds ${v.d} pieces, and there ${v.w>1?`are ${v.w} wholes`:'is 1 whole'}.`],
 percentage:v=>[`<div class="pc"><i class="c2" style="width:${100-v.p}%">${v.p<85?100-v.p+'%':''}</i><i class="off" style="width:${v.p}%">${v.p>14?v.p+'%':''}</i></div>`,
   `${v.p}% off $${v.c} takes away $${(v.c*v.p/100).toFixed(2)}. You pay ${100-v.p}%, which is $${(v.c*(100-v.p)/100).toFixed(2)}.`],
 algebra:v=>[`<div class="bar"><b>${v.k}n</b><div>${cells(v.k,'c1',v.n)}</div></div><div class="bar"><b>5</b><div>${cells(1,'c2','5')}</div></div>`,
   `When n = ${v.n}, ${v.k}n + 5 = ${v.k} × ${v.n} + 5 = ${v.k*v.n+5}.`],
 circles:v=>{const R=v.r*6.2;return[svg('0 0 300 200',`Circle with radius ${v.r} cm`,`<circle cx="150" cy="100" r="${R}" class="f1"/><path d="M150 100h${R}" class="ln"/><circle cx="150" cy="100" r="4" class="dot"/><text x="${v.r>5?150+R/2:150+R+8}" y="${v.r>5?92:105}" ${v.r>5?'text-anchor="middle" class="on"':''}>${v.r} cm</text>`),
   `Diameter ${2*v.r} cm. Circumference 3.14 × ${2*v.r} = ${f(6.28*v.r)} cm. Area 3.14 × ${v.r} × ${v.r} = ${f(3.14*v.r*v.r)} cm².`]},
 water:v=>{const t=v.t,k=t<0?'ice':t==0?'melt':t<100?'water':'steam';
   const top=t<100?80:118, ice='<rect x="118" y="86" width="64" height="58" rx="6" class="ice"/>', fill=`<path d="M96 ${top}h108v72h-108z" class="f2" style="height:9px"/>`;
   const liquid=`<rect x="96" y="${top}" width="108" height="${152-top}" class="f2"/>`;
   const s={ice:ice.replace('86"','92"'),melt:`<rect x="96" y="112" width="108" height="40" class="f2"/><rect x="122" y="96" width="56" height="42" rx="6" class="ice"/>`,water:liquid,steam:liquid+'<circle cx="122" cy="136" r="6" class="bub"/><circle cx="152" cy="130" r="8" class="bub"/><circle cx="180" cy="138" r="5" class="bub"/><path d="M126 66q-10-14 0-26t0-24M152 66q-10-14 0-26t0-24M178 66q-10-14 0-26t0-24" class="mist"/>'}[k];
   return[svg('0 0 300 170',{ice:'A block of ice in a beaker',melt:'Ice melting in water in a beaker',water:'Liquid water in a beaker',steam:'Water boiling in a beaker'}[k],s+'<path d="M92 56v92q0 8 8 8h100q8 0 8-8v-92" class="ln"/>'),
   {ice:`At ${t}°C, water is ice, a solid.`.replace('-','−'),melt:'At 0°C, ice melts if it gains heat, and water freezes if it loses heat.',water:`At ${t}°C, water is a liquid. Some of it still evaporates from the surface.`,steam:'At 100°C, water boils into steam. The temperature stays at 100°C while it boils.'}[k]]},
 electricity:v=>{const lit=v.s==='closed',par=v.m==='parallel'&&v.n>1,br=lit?(par?v.b:v.b/v.n):0,g=Math.min(1,br/3);
   const bulb=(x,y)=>`${br?`<circle cx="${x}" cy="${y}" r="${15+g*8}" class="glow" style="opacity:${.25+g*.55}"/>`:''}<circle cx="${x}" cy="${y}" r="12" class="${br?'lit':'unlit'}"/><path d="M${x-8} ${y-8}l16 16M${x+8} ${y-8}l-16 16" class="ln2"/>`;
   const top=par?170-(v.n-1)*48:50; let b='';
   for(let i=0;i<v.b;i++)b+=`<path d="M${128+i*18} 192v36" class="ln"/><path d="M${136+i*18} 201v18" class="ln3"/>`;
   const x2=136+(v.b-1)*18, inner=v.b>1?Array(v.b-1).fill(0).map((_,i)=>`M${136+i*18} 210h10`).join(''):'';
   const sw=lit?'M210 210h40':'M210 210l34-22', wires=par?Array(v.n).fill(0).map((_,i)=>`M50 ${170-i*48-(v.n<3?20:0)}h220`).join('')+`M50 210V${170-(v.n-1)*48-(v.n<3?20:0)}M270 210V${170-(v.n-1)*48-(v.n<3?20:0)}`:'M50 210V70h220v140';
   const bulbs=par?Array(v.n).fill(0).map((_,i)=>bulb(160,170-i*48-(v.n<3?20:0))).join(''):Array(v.n).fill(0).map((_,i)=>bulb(50+220*(i+1)/(v.n+1),70)).join('');
   return[svg('0 0 320 240',`Circuit with ${v.b} batter${v.b>1?'ies':'y'} and ${v.n} bulb${v.n>1?'s':''}${v.n>1?' in '+v.m:''}, switch ${v.s}`,`<path d="${wires}M50 210H128M${x2} 210H210M250 210H270${inner}" class="ln"/><path d="${sw}" class="ln"/><circle cx="210" cy="210" r="4" class="dot"/><circle cx="250" cy="210" r="4" class="dot"/>${b}${bulbs}`),
   !lit?'The switch is open, so there is a gap and no current flows.':v.n===1?`One bulb with ${v.b} batter${v.b>1?'ies in series. More batteries make it brighter.':'y. Add a battery to make it brighter.'}`:par?`Each bulb has its own path, so each is as bright as one bulb alone with ${v.b} batter${v.b>1?'ies':'y'}.`:`The bulbs share one path, so each is dimmer than one bulb alone with ${v.b} batter${v.b>1?'ies':'y'}.`]},
 photosynthesis:v=>{const ok=v.l&&v.w&&v.c,miss=[!v.l&&'light',!v.w&&'water',!v.c&&'carbon dioxide'].filter(Boolean);
   return[svg('0 0 300 210',ok?'A healthy plant making food':'A plant that cannot make food',
   `${v.l?'<circle cx="46" cy="42" r="22" class="sun"/><path d="M76 58l34 22M66 74l24 28" class="ray"/>':''}<path d="M118 164h64l-8 40h-48z" class="f2b"/><path d="M150 164V74" class="stem"/><path d="M150 128q-46 4-54-32q44-8 54 32zM150 112q46 4 54-32q-44-8-54 32zM150 80q-22-18 0-50q22 32 0 50z" class="${ok?'leaf':'leaf off'}"/>
   ${v.c?'<path d="M286 62l-66 22m12-12l-12 12l16 6" class="arr"/><text x="288" y="50" text-anchor="end">Carbon dioxide in</text>':''}${v.w?'<path d="M60 186h48m-12-8l12 8l-12 8" class="arr"/><text x="8" y="176">Water in</text>':''}${ok?'<path d="M206 128h60m-12-8l12 8l-12 8" class="arr"/><text x="288" y="152" text-anchor="end">Oxygen out</text>':''}`),
   ok?'The plant has all it needs. It makes sugar and gives out oxygen.':`No ${miss.length>2?miss[0]+', '+miss[1]+' or '+miss[2]:miss.join(' or ')}, so the plant cannot make food.`]},
 forces:v=>{const L=60+v.g*.2,n=8;let p='M150 14v10';for(let i=0;i<n;i++)p+=`L${i%2?136:164} ${24+(i+.5)*(L-10)/n}`;p+=`L150 ${14+L}v8`;const s=26+v.g/20;
   return[svg('0 0 300 250',`Spring stretched by a ${v.g} gram load`,`<path d="M90 12h120" class="ln"/><path d="${p}" class="ln"/>${v.g?`<rect x="${150-s/1.4}" y="${L+22}" width="${s*1.43}" height="${s}" rx="4" class="f1"/><text x="150" y="${L+22+s/2+5}" text-anchor="middle" class="on">${v.g} g</text>`:''}<path d="M226 14v${L}m-6 0h12m-12-${L}h12" class="ln2"/><text x="238" y="${14+L/2+5}">${10+v.g/50} cm</text>`),
   v.g?`A ${v.g} g load stretches the 10 cm spring by ${v.g/50} cm. It pulls back harder the more it is stretched.`:'With no load, the spring is at its original length of 10 cm.']},
 'food-chains':v=>{const N=['Grass','Grasshopper','Frog','Snake'],E={none:[0,0,0,0],Grasshopper:[1,'x',-1,-1],Frog:[-1,1,'x',-1],Snake:[1,-1,1,'x']}[v.r];
   return[`<div class="chain">${N.map((n,i)=>`<span class="${E[i]==='x'?'gone':''}"><b>${n}</b><small>${E[i]==='x'?'removed':E[i]>0?'more':E[i]<0?'fewer'.replace('fewer',i?'fewer':'less'):i?'consumer':'producer'}</small></span>`).join('<em aria-label="is eaten by">→</em>')}</div>`,
   {none:'Energy flows from the grass to the snake. Remove an animal to see what may happen at first.',Grasshopper:'With no grasshoppers, less grass is eaten. The frogs lose their food, and then so do the snakes.',Frog:'With no frogs, fewer grasshoppers are eaten, so they increase and eat more grass. The snakes lose their food.',Snake:'With no snakes, more frogs survive. They eat more grasshoppers, so less grass is eaten.'}[v.r]]}
};
const sg=n=>String(n).replace('-','−'), pf=n=>{const o=[];for(let p=2;n>1;p++)while(n%p===0){o.push(p);n/=p}return o}, up=n=>String(n).replace(/\d/g,d=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[d]);
Object.assign(X,{
 primes:v=>{const A=pf(v.a),B=pf(v.b),left=[...B],s=[];A.forEach(p=>{const i=left.indexOf(p);if(i>=0){left.splice(i,1);s.push(p)}});const h=s.reduce((x,y)=>x*y,1);
   const row=(n,F)=>{const t=[...s];return`<div class="bar"><b>${n}</b><div>${F.map(p=>{const i=t.indexOf(p);if(i>=0)t.splice(i,1);return cells(1,i>=0?'c1':'c2',p)}).join('')}</div></div>`};
   return[row(v.a,A)+row(v.b,B),`${s.length?'Blue primes are shared.':'No primes are shared.'} HCF = ${s.length>1?s.join(' × ')+' = ':''}${h}. LCM = ${v.a} × ${v.b} ÷ ${h} = ${v.a*v.b/h}.`]},
 negatives:v=>{const e=v.o==='add'?v.a+v.b:v.a-v.b,x=n=>150+n*8.4,d=Math.sign(e-v.a);let t='';for(let n=-16;n<=16;n+=4)t+=`<path d="M${x(n)} 104v12" class="ln2"/><text x="${x(n)}" y="136" text-anchor="middle">${sg(n)}</text>`;
   const b=v.b<0?`(${sg(v.b)})`:v.b,op=v.o==='add'?'+':'−';
   return[svg('0 0 300 150',`Number line from ${v.a} to ${e}`,`<path d="M8 110h284" class="ln"/>${t}${d?`<path d="M${x(v.a)} 74H${x(e)}m${-9*d} -8l${9*d} 8l${-9*d} 8" class="ln" style="stroke:var(--${d>0?'blue':'red'})"/>`:''}<path d="M${x(v.a)} 74v36M${x(e)} 74v36" class="ln2"/><circle cx="${x(v.a)}" cy="110" r="5" class="dot"/><circle cx="${x(e)}" cy="110" r="6" class="${d<0?'f2b':'f1'}"/><text x="${x(e)}" y="58" text-anchor="middle">${sg(e)}</text>`),
   `${sg(v.a)} ${op} ${b} = ${sg(e)}. ${d?`Start at ${sg(v.a)} and move ${Math.abs(v.b)} to the ${d>0?'right':'left'}.`:'Nothing moves.'}`]},
 expanding:v=>{const c=n=>(n===1?'':n)+'x',X0=96,w=v.b*15+8,h=v.a*13+8,x=40,y=26,q=(a,b,c,d,k,t)=>`<rect x="${a}" y="${b}" width="${c}" height="${d}" class="${k}"/><text x="${a+c/2}" y="${b+d/2+5}" text-anchor="middle" class="on">${t}</text>`;
   return[svg('0 0 250 220',`Rectangle with sides x plus ${v.a} and x plus ${v.b}, split into four parts`,q(x,y,X0,X0,'f1','x²')+q(x+X0+3,y,w,X0,'f2b',c(v.b))+q(x,y+X0+3,X0,h,'f2b',c(v.a))+q(x+X0+3,y+X0+3,w,h,'f1',v.a*v.b)+`<text x="${x+48}" y="17" text-anchor="middle">x</text><text x="${x+X0+3+w/2}" y="17" text-anchor="middle">${v.b}</text><text x="28" y="${y+53}" text-anchor="middle">x</text><text x="28" y="${y+X0+8+h/2}" text-anchor="middle">${v.a}</text>`),
   `(x + ${v.a})(x + ${v.b}) = x² + ${c(v.b)} + ${c(v.a)} + ${v.a*v.b} = x² + ${v.a+v.b}x + ${v.a*v.b}.`]},
 indices:v=>{const M=v.o==='mul',c=Math.min(v.m,v.n),row=(n,k,cut)=>`<div class="bar"><b>a${up(n)}</b><div>${cells(cut,'cut','a')}${cells(n-cut,k,'a')}</div></div>`,r=v.m-v.n;
   return[row(v.m,'c1',M?0:c)+row(v.n,'c2',M?0:c),M?`a${up(v.m)} × a${up(v.n)} = a${up(v.m+v.n)}. Count all the a’s: ${v.m} + ${v.n} = ${v.m+v.n}.`:
    `a${up(v.m)} ÷ a${up(v.n)} ${r>1?`= a${up(r)}. ${c} of the a’s cancel${c>1?'':'s'}, leaving ${v.m} − ${v.n} = ${r}.`.replace(c===1?'1 of the a’s cancels':'\0','One a cancels'):r===1?'= a. Only one a is left on top.':r===0?'= 1. Every a cancels, so a⁰ = 1.':`leaves ${-r} of the a’s on the bottom: 1 ÷ ${r===-1?'a':'a'+up(-r)}.`}`]},
 investigations:v=>{const d=[!v.w&&'the volume of water',!v.s&&'the mass of sugar',!v.r&&'the stirring'].filter(Boolean);
   const bk=(x,lv,sug,st,t,c)=>`<rect x="${x}" y="${150-lv}" width="90" height="${lv}" class="f2"/>${st?`<path d="M${x+62} 34L${x+44} 138" class="ln"/>`:''}<path d="M${x-3} 50v92q0 8 8 8h80q8 0 8-8v-92" class="ln"/><rect x="${x+45-sug/2}" y="${148-sug/2}" width="${sug}" height="${sug/2}" class="ice"/><text x="${x+45}" y="176" text-anchor="middle">${t}</text>`;
   return[svg('0 0 300 185','Two beakers of water with sugar, one at 30 and one at 60 degrees Celsius',bk(35,70,26,1,'30°C')+bk(175,v.w?70:42,v.s?26:44,v.r,'60°C')),
   d.length?`Not a fair test. The temperature is different, but so is ${d.length>1?d.slice(0,-1).join(', ')+' and '+d.at(-1):d[0]}.`.replace('so is '+d.slice(0,-1).join(', ')+' and','so are '+d.slice(0,-1).join(', ')+' and'):'A fair test. Only the temperature is different, so it explains any difference in the time to dissolve.']},
 data:v=>{const out=v.k==='out',m=out?12.5:(25+v.c)/3,x=n=>20+(n-8)*21.5,far=Math.abs(v.c-12.5)>2;
   return[svg('0 0 300 150',`Readings of 12, 13 and ${v.c} seconds with a mean of ${m.toFixed(1)}`,`<path d="M12 100h276" class="ln"/>${[8,10,12,14,16,18,20].map(n=>`<path d="M${x(n)} 95v10" class="ln2"/><text x="${x(n)}" y="126" text-anchor="middle">${n}</text>`).join('')}<path d="M${x(m)} 44v56" class="ln" style="stroke:var(--red)"/><text x="${x(m)}" y="34" text-anchor="middle">mean ${m.toFixed(1)} s</text><circle cx="${x(12)}" cy="84" r="8" class="f1"/><circle cx="${x(13)}" cy="84" r="8" class="f1"/><circle cx="${x(v.c)}" cy="${v.c===12||v.c===13?66:84}" r="8" class="${out?'unlit':'f1'}"/>`),
   `Readings: 12 s, 13 s and ${v.c} s. `+(far?(out?'Leave a reading out only if you can explain it, and say that you did.':'The third is far from the others and pulls the mean towards it. Measure again.'):out?'The third is close to the others, so there is no reason to leave it out.':'All three are close together, so use them all.')]},
 particles:v=>{const P=[],r=11;if(v.s==='solid')for(let i=0;i<24;i++)P.push([90+(i%6)*24,150-Math.floor(i/6)*24]);
   if(v.s==='liquid')P.push(...[[58,151],[82,148],[106,152],[130,149],[154,152],[178,148],[202,151],[230,150],[68,127],[95,127],[120,127],[145,128],[169,126],[192,127],[217,128],[240,127],[56,105],[82,104],[108,104],[133,106],[158,104],[181,104],[205,106],[229,105]]);
   if(v.s==='gas')P.push([70,140],[120,40],[190,120],[236,60],[150,92],[84,70],[222,146]);
   return[svg('0 0 300 180',`Particles in a ${v.s}`,`<path d="M42 20v144h216V20" class="ln"/>${P.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="${r}" class="f1"/>`).join('')}${v.s==='gas'?P.map(([x,y],i)=>{const a=i*2.3,c=Math.cos(a),s=Math.sin(a);return`<path d="M${x-c*15} ${y-s*15}l${-c*10} ${-s*10}" class="ln2"/>`}).join(''):''}`),
   {solid:'Close together in a regular pattern. They vibrate in place, so a solid keeps its shape.',liquid:'Close together with no regular pattern. They slide past each other, so a liquid flows.',gas:'Far apart and moving fast in all directions, so a gas fills its container and can be squeezed.'}[v.s]]},
 classifying:v=>{const S={Penguin:[['Backbone?',1],['Hair?',0],['Feathers?',1]],Bat:[['Backbone?',1],['Hair?',1]],Snake:[['Backbone?',1],['Hair?',0],['Feathers?',0],['Dry, scaly skin?',1]],Frog:[['Backbone?',1],['Hair?',0],['Feathers?',0],['Dry, scaly skin?',0],['Fins as an adult?',0]],Beetle:[['Backbone?',0],['Six legs?',1]]}[v.n],g={Penguin:'a bird',Bat:'a mammal',Snake:'a reptile',Frog:'an amphibian',Beetle:'an insect'}[v.n];
   return[`<ol class="key">${S.map(([q,y])=>`<li><span>${q}</span><b class="${y?'c1':'c2'}">${y?'Yes':'No'}</b></li>`).join('')}</ol>`,`The ${v.n.toLowerCase()} is ${g}. This key took ${S.length} questions to get there.`]},
 density:v=>{const d=v.m/v.v,s=26+v.v*.42,fl=d<1,y=d===1?100-s/2:fl?60-s*(1-d):158-s;
   return[svg('0 0 300 175',`A block that ${d===1?'stays level in':fl?'floats on':'sinks in'} water`,`<rect x="52" y="60" width="196" height="98" class="f2"/><path d="M50 26v126q0 8 8 8h184q8 0 8-8V26" class="ln"/><rect x="${150-s/2}" y="${y}" width="${s}" height="${s}" rx="3" class="f2b"/><text x="150" y="${y+s/2+5}" text-anchor="middle" class="on">${v.m} g</text>`),
   `${v.m} ÷ ${v.v} = ${f(d)} g/cm³. Water is 1 g/cm³, so the block ${d===1?'neither rises nor sinks':fl?'floats':'sinks'}.`]},
 factorising:v=>{const k=+v.k,a=12/k,b=18/k;return[Array(k).fill(`<div class="pc grp"><i class="c1" style="flex:${a}">${a}x</i><i class="c2" style="flex:${b}">${b}</i></div>`).join(''),
   `12x + 18 = ${k}(${a}x + ${b}). ${k===6?'2 and 3 share no more factors, so this is complete.':`${a} and ${b} still share a factor of ${6/k}, so keep going.`}`]}
});
$$('.lab').forEach(l=>{
  const draw=()=>{const v={};$$('input,select',l).forEach(i=>{if(i.type==='radio'){if(i.checked)v[i.dataset.k]=isNaN(i.value)?i.value:+i.value}else v[i.dataset.k]=i.type==='checkbox'?i.checked:+i.value;const o=i.parentElement.querySelector('output');if(o)o.textContent=(o.dataset.pre||'')+String(i.value).replace('-','−')+(o.dataset.u||'')});
    const[h,t]=X[l.dataset.x](v);$('.stage',l).innerHTML=h;$('.say',l).textContent=t};
  l.addEventListener('input',draw);draw();
});

/* Preview only: all pages sit in one file and the hash picks one */
const pages=$$('[data-page]');
if(pages.length){
  let first=true;
  const go=()=>{const h=location.hash.slice(1),p=pages.find(p=>p.dataset.page===h);if(h&&!p)return;const on=p||pages[0];
    pages.forEach(x=>x.hidden=x!==on);if(!first){scrollTo(0,0);const t=$('h1',on);t.tabIndex=-1;t.focus({preventScroll:true})}first=false};
  addEventListener('hashchange',go);go();
}
}

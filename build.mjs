// node build.mjs  -> dist/ (the website, one page per lesson) and preview/index.html (all pages in one file)
import fs from 'node:fs'; import path from 'node:path';
import {lessons as maths} from './content.mjs'; import {science} from './science.mjs'; import {lessons as ip1} from './ip1maths.mjs'; import {lessons as ip1s} from './ip1science.mjs';
[...maths,...ip1,...ip1s].forEach(l=>l.quiz.slice(-1).forEach(q=>q.hard=1));
// To add a level or subject, add an entry here. PSLE is kept but not published: set PSLE=1 when building to include it.
const subjects=[{id:'maths',name:'Maths',level:'PSLE',path:'psle/maths/',intro:'Five basic lessons. Take them in order or start with the one you need.',lessons:maths,next:'Average, angles and volume'},{id:'science',name:'Science',level:'PSLE',path:'psle/science/',intro:'Five basic lessons. Take them in order or start with the one you need.',lessons:science,next:'Living systems, reproduction, energy conversion and adaptations'},
 {id:'ip1',name:'Maths',level:'IP Year 1',path:'ip/year-1/maths/',intro:'Five lessons for the first year of the Integrated Programme. Each IP school writes its own course, so your school may teach these in a different order.',lessons:ip1,next:'Linear equations, angles and polygons, proportion, and straight-line graphs'},
 {id:'ip1s',name:'Science',level:'IP Year 1',path:'ip/year-1/science/',intro:'Five lessons on how science works and what things are made of. Each IP school writes its own course, so your school may teach these in a different order.',lessons:ip1s,next:'Cells, atoms and elements, forces and motion, and energy'}].filter(s=>s.level!=='PSLE'||process.env.PSLE);
const psle=subjects.some(s=>s.level==='PSLE');
const label=s=>`${s.level} ${s.name}`;
const all=subjects.flatMap(s=>s.lessons.map(l=>({...l,sub:s})));
const md=t=>t.replace(/\{([^/{}]+)\/([^{}]+)\}/g,(m,a,b)=>`<span class="fr" role="math" aria-label="${a} over ${b}"><span>${a}</span><span>${b}</span></span>`).replace(/\^(?:(\w)(?![\d])|(\d+)|\(([^)]+)\))/g,(m,a,b,c)=>`<sup>${a||b||c}</sup>`).replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>');
const url={home:'',...(psle&&{exam:'psle/exam/'}),...Object.fromEntries(all.map(l=>[l.id,l.sub.path+l.id+'/'])),...Object.fromEntries(subjects.map(s=>[s.id,s.path]))};
let link; 
const range=(k,l,min,max,val,step=1,u='',pre='')=>`<label class="rng"><span>${l} <output data-u="${u}" data-pre="${pre}"></output></span><input type="range" id="x-${k}-${l.replace(/\W/g,'')}" data-k="${k}" min="${min}" max="${max}" step="${step}" value="${val}"></label>`;
const pick=(k,l,os,g)=>`<fieldset class="seg"><legend>${l}</legend>${os.map(([v,t],i)=>`<label><input type="radio" name="${g}-${k}" data-k="${k}" value="${v}"${i?'':' checked'}><span>${t}</span></label>`).join('')}</fieldset>`;
const tick=(k,l)=>`<label class="tick"><input type="checkbox" data-k="${k}" checked><span>${l}</span></label>`;
const ctl={
 ratio:g=>range('a','Ravi’s units',1,6,3)+range('b','Jun’s units',1,6,4)+range('u','1 unit',2,20,12,1,'','$'),
 fractions:g=>range('w','Wholes',1,4,3)+range('d','Pieces in each whole',2,8,4),
 percentage:g=>range('p','Discount',5,90,25,5,'%')+range('c','Price',20,200,80,10,'','$'),
 algebra:g=>range('n','Value of n',1,12,4)+range('k','Number of n’s',2,6,3),
 circles:g=>range('r','Radius',1,14,10,1,' cm'),
 water:g=>range('t','Temperature',-20,100,30,5,'°C'),
 electricity:g=>pick('s','Switch',[['closed','Closed'],['open','Open']],g)+pick('m','Bulbs joined in',[['series','Series'],['parallel','Parallel']],g)+range('b','Batteries',1,3,2)+range('n','Bulbs',1,3,2),
 photosynthesis:g=>`<div class="ticks">${tick('l','Light')+tick('w','Water')+tick('c','Carbon dioxide')}</div>`,
 forces:g=>range('g','Load',0,400,200,50,' g'),
 'food-chains':g=>pick('r','Remove',[['none','None'],['Grasshopper','Grasshoppers'],['Frog','Frogs'],['Snake','Snakes']],g)};
Object.assign(ctl,{
 primes:g=>range('a','First number',2,60,24)+range('b','Second number',2,60,36),
 negatives:g=>pick('o','Do this',[['add','Add'],['sub','Subtract']],g)+range('a','Start at',-8,8,3)+range('b','Number',-8,8,-5),
 expanding:g=>range('a','First bracket: x +',1,6,2)+range('b','Second bracket: x +',1,6,3),
 indices:g=>pick('o','Do this',[['mul','Multiply'],['div','Divide']],g)+range('m','First index',1,6,4)+range('n','Second index',1,6,2),
 investigations:g=>`<div class="ticks">${tick('w','Same volume of water')+tick('s','Same mass of sugar')+tick('r','Same stirring')}</div>`,
 data:g=>range('c','Third reading',8,20,18,1,' s')+pick('k','Third reading is',[['in','Used'],['out','Left out']],g),
 particles:g=>pick('s','State',[['solid','Solid'],['liquid','Liquid'],['gas','Gas']],g),
 classifying:g=>pick('n','Animal',['Penguin','Bat','Snake','Frog','Beetle'].map(x=>[x,x]),g),
 density:g=>range('m','Mass',10,200,60,10,' g')+range('v','Volume',20,100,80,10,' cm³'),
 factorising:g=>pick('k','Take out',[[2,'2'],[3,'3'],[6,'6']],g)});
const lab=(id,g=id)=>`<div class="lab" data-x="${id}"><div class="stage"></div><p class="say" aria-live="polite"></p><div class="ctl">${ctl[id](g)}</div></div>`;
const quiz=l=>l.quiz.map((q,n)=>{const id=`${l.id}-q${n}`;return `<li><form class="q" data-l="${l.id}" data-n="${n}" data-t="${q.opts?'o':'n'}" data-a="${q.a}" novalidate>
<fieldset><legend><b class="qn">${n+1}.</b> ${q.hard?'<span class="hard">Challenge</span> ':''}${md(q.q)}</legend>${q.opts?`<div class="opts">${q.opts.map((o,i)=>`<label class="opt"><input type="radio" name="${id}" value="${i}"><span>${md(o)}</span></label>`).join('')}</div>`
:`<label class="ans"><span class="vh">Your answer</span>${q.pre||''}<input type="text" inputmode="${l.sub.level==='PSLE'?'decimal':'text'}" autocomplete="off" id="${id}">${q.unit||''}</label>`}</fieldset>
<div class="act"><button class="check">Check</button><button type="button" class="show" hidden>Show the working</button><span class="out" role="status" tabindex="-1"></span></div><p class="why" hidden>${md(q.why)}</p></form></li>`}).join('');
const score=(l,none)=>`<span class="score" data-score="${l.id}" data-of="${l.quiz.length}" data-none="${none}">${none}</span>`;
const list=s=>`<ol class="list">${s.lessons.map(l=>`<li><a href="${link(l.id)}"><strong>${l.title}</strong><span>${l.blurb}</span>${score(l,'6 questions')}</a></li>`).join('')}</ol><p class="next">Next to be written: ${s.next}.</p>`;
const pages={
 home:{t:'Study123: Integrated Programme (IP) Maths and Science notes',d:'Free Integrated Programme (IP) Year 1 Maths and Science lessons for students in Singapore, with notes, worked examples and quizzes.',h:()=>`
<section class="top"><div class="wrap two"><div><h1>Maths and Science for the Integrated Programme</h1><p>Year 1 lessons for students in Singapore’s six-year IP. Each one has notes, worked examples and six questions you can check yourself.</p><p class="go">${subjects.map((s,i)=>`<a class="btn${i?' alt':''}" href="${link(s.id)}">${label(s)}</a>`).join('')}</p></div>${lab('expanding','home')}</div></section>
${subjects.map(s=>`<section class="wrap sec split"><h2>${label(s)}</h2><div>${list(s)}</div></section>`).join('')}
<section class="band"><div class="wrap split"><h2>What is the IP?</h2><div><p class="big">The Integrated Programme runs for six years, from Secondary 1, with no national exam at Secondary&nbsp;4.</p><p>It leads to the A-Levels, the IB Diploma or the NUS High School Diploma, depending on the school. <a href="https://www.moe.gov.sg/secondary/schools-offering-full-sbb/schools-with-specialised-curriculum/integrated-programme">Read about the IP on the MOE website</a>.</p><p>Each school writes its own course. These lessons cover common Year 1 topics. Maths includes laws of indices and grouping, which other students usually meet later.</p></div></div></section>`},
 exam:{t:'How the PSLE Maths and Science papers work',d:'Marks, timing and question types for the PSLE Mathematics and Science papers under the format examined from 2026.',h:()=>`
<section class="top"><div class="wrap"><h1>How the papers work</h1><p>Standard Maths and Science, in the format examined from 2026. Each subject is marked out of 100.</p></div></section>
<section class="wrap sec split"><h2>Maths</h2><div><div class="marks" role="img" aria-label="Maths marks: Paper 1, 50 marks. Paper 2, 50 marks."><i class="c1" style="width:50%">Paper 1: 50</i><i class="c2" style="width:50%">Paper 2: 50</i></div><div class="cols"><div><h3>Paper 1, 1 h 10 min</h3><p>No calculator. 18 multiple-choice questions and 12 short-answer questions.</p></div><div><h3>Paper 2, 1 h 20 min</h3><p>Calculator allowed. 5 short-answer questions and 10 longer questions worth 3, 4 or 5 marks each.</p></div></div></div></section>
<section class="wrap sec split"><h2>Science</h2><div><div class="marks" role="img" aria-label="Science marks: Booklet A, 60 marks. Booklet B, 40 marks."><i class="c1" style="width:60%">Booklet A: 60</i><i class="c2" style="width:40%">Booklet B: 40</i></div><div class="cols"><div><h3>Booklet A</h3><p>30 multiple-choice questions worth 2 marks each.</p></div><div><h3>Booklet B</h3><p>10 or 11 written questions worth 2 to 5 marks each.</p></div></div><p>Both booklets are done in one sitting of 1 h 45 min.</p></div></section>
<section class="band"><div class="wrap split"><h2>Check the official format</h2><div><p class="big"><a href="https://www.seab.gov.sg/psle/psle-formats-examined-in-2026/">PSLE formats on the SEAB website</a></p><p>The Singapore Examinations and Assessment Board sets the exam and may update the format each year.</p></div></div></section>`}};
for(const s of subjects)pages[s.id]={t:`${label(s)} lessons`,d:`${label(s)} lessons with notes, worked examples and quizzes.`,h:()=>`<section class="top"><div class="wrap"><h1>${label(s)}</h1><p>${s.intro}</p></div></section><section class="wrap sec">${list(s)}</section>`};
all.forEach((l,i)=>{const nx=all[i+1];pages[l.id]={t:`${l.title}: ${label(l.sub)}`,d:l.blurb,h:()=>`
<section class="top"><div class="wrap two"><div><p class="crumb"><a href="${link(l.sub.id)}">${label(l.sub)}</a></p><h1>${l.title}</h1><p>${l.blurb}</p></div>${lab(l.id)}</div></section>
<section class="wrap sec split"><h2>Notes</h2><div class="notes">${l.ideas.map(([h,p])=>`<div><h3>${md(h)}</h3><p>${md(p)}</p></div>`).join('')}</div></section>
<section class="wrap sec split"><div><h2>Worked examples</h2><p>Try each one on paper before you open it.</p></div><div>${l.examples.map(e=>`<details><summary>${md(e.q)}</summary><ol class="steps">${e.s.map(([a,b])=>`<li>${md(a)}<b>${md(b)}</b></li>`).join('')}</ol><p class="fin"><strong>Answer:</strong> ${md(e.a)}</p></details>`).join('')}</div></section>
<section class="wrap sec split"><h2>Common mistakes</h2><dl>${l.mistakes.map(([a,b])=>`<div><dt>${md(a)}</dt><dd>${md(b)}</dd></div>`).join('')}</dl></section>
<section class="band"><div class="wrap split"><div class="qh"><h2>Practice</h2><p>${score(l,'6 questions to try')}</p><button type="button" class="plain" data-reset="${l.id}">Clear my answers</button></div><ol class="quiz">${quiz(l)}</ol></div></section>
<nav class="wrap onward" aria-label="Next lesson">${nx?`<a href="${link(nx.id)}">Next lesson: <strong>${nx.title}</strong></a>`:`<a href="${link('home')}">Back to <strong>all lessons</strong></a>`}</nav>`}});
if(!psle)delete pages.exam;
const css=fs.readFileSync('style.css','utf8'),js=fs.readFileSync('app.js','utf8');
const head=(t,d)=>`<!DOCTYPE html>
<html lang="en-SG"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${t}</title><meta name="description" content="${d}">`;
const font='<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Lexend:wght@400;600;700&display=swap">';
const header=()=>`<header><div class="wrap"><a class="logo" href="${link('home')}">Study123</a><nav aria-label="Main">${subjects.map(s=>`<a href="${link(s.id)}">${psle?label(s):s.name}</a>`).join('')}</nav></div></header>`;
const footer='<footer><div class="wrap"><p>Draft lessons, not yet checked by a teacher. All questions are original.</p><p>Study123 is independent and is not connected with MOE, SEAB or any school. Your answers are saved only in this browser.</p></div></footer>';
fs.rmSync('dist',{recursive:true,force:true});fs.mkdirSync('dist',{recursive:true});fs.mkdirSync('preview',{recursive:true});
fs.writeFileSync('dist/style.css',css);fs.writeFileSync('dist/app.js',js);
for(const[k,p]of Object.entries(pages)){const up='../'.repeat(url[k].split('/').length-1);link=x=>(up+url[x])||'./';
 const f=path.join('dist',url[k],'index.html');fs.mkdirSync(path.dirname(f),{recursive:true});
 fs.writeFileSync(f,`${head(p.t,p.d)}${font}<link rel="stylesheet" href="${up}style.css"></head><body><a class="skip" href="#main">Skip to content</a>${header()}<main id="main">${p.h()}</main>${footer}<script src="${up}app.js"></script></body></html>`)}
link=x=>x==='home'?'#home':'#'+x;
fs.writeFileSync('preview/index.html',`${head('Study123 preview',pages.home.d)}<meta name="claude:search" content="Preview of Study123, a study website with ten Integrated Programme (IP) Year 1 Maths and Science lessons for students in Singapore. Each lesson has an interactive picture, notes, worked examples and a six-question quiz. Yellow header, blue and red diagrams.">${font}<style>${css}</style></head><body>${header()}<main id="main">${Object.entries(pages).map(([k,p])=>`<div data-page="${k}"${k==='home'?'':' hidden'}>${p.h()}</div>`).join('')}</main>${footer}<script>${js}</script></body></html>`);
console.log(Object.keys(pages).length,'pages');

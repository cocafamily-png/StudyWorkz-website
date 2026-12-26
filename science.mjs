export const science = [
{ id:'water', name:'Water', title:'Water and its three states',
  blurb:'See how gaining or losing heat turns ice into water and water into water vapour.',
  ideas:[
   ['Water can be a solid, a liquid or a gas','Ice is the solid state, water is the liquid state and water vapour is the gas state. Ice has a fixed shape. Water takes the shape of its container. Water vapour spreads out to fill its container, and we cannot see it.'],
   ['Gaining heat melts and boils','Ice gains heat and melts into water at 0°C. Water gains heat and boils into steam at 100°C. The temperature stays the same while ice is melting and while water is boiling.'],
   ['Losing heat freezes and condenses','Water loses heat and freezes into ice at 0°C. Water vapour loses heat and condenses into tiny water droplets when it touches a cooler surface.'],
   ['Evaporation happens at any temperature','Boiling happens only at the boiling point, but a puddle can dry up on a cool day. Water evaporates faster when it is hotter, when there is more wind, and when more of its surface is exposed.']],
  examples:[
   {q:'A glass of iced water is left on a table. After some time, water droplets appear on the outside of the glass. Explain why.',
    s:[['Say where the water came from.','Water vapour in the surrounding air'],['Say what it touched.','It touched the cooler outer surface of the glass'],['Say what happened to its heat and its state.','It lost heat and condensed into water droplets']],a:'Water vapour in the surrounding air touched the cooler outer surface of the glass, lost heat and condensed into water droplets.'},
   {q:'Two identical wet towels are hung in the same place. One is folded and one is spread out. Which dries faster, and why?',
    s:[['Find the one thing that is different.','The area of towel exposed to the air'],['Link it to evaporation.','A larger exposed surface means faster evaporation']],a:'The towel that is spread out dries faster. It has a larger exposed surface area, so the water in it evaporates faster.'}],
  mistakes:[['Saying the droplets leaked through the glass','They came from water vapour in the air around the glass.'],['Calling the white mist from a kettle “water vapour”','Water vapour is invisible. The mist is made of tiny water droplets.'],['Writing only “it condensed”','Say what condensed, what it touched and that it lost heat.']],
  quiz:[
   {q:'What happens to ice when it melts?',opts:['It loses heat and becomes a liquid','It gains heat and becomes a liquid','It gains heat and becomes a gas','It loses heat and stays a solid'],a:1,why:'Melting is the change from solid to liquid, and it needs heat.'},
   {q:'Pure water is boiling in an open pot, and the stove stays on. What happens to the temperature of the water?',opts:['It keeps rising','It drops slowly','It rises and falls','It stays at 100°C'],a:3,why:'While water boils, the heat it gains changes it into steam. Its temperature stays at 100°C.'},
   {q:'Which change makes a puddle dry up more slowly?',opts:['The wind stops blowing','The Sun comes out','The puddle spreads wider','The air gets hotter'],a:0,why:'Less wind means slower evaporation. The other three changes speed it up.'},
   {q:'Your bathroom mirror turns misty during a hot shower. What has happened on the mirror?',opts:['Water has evaporated','Water has frozen','Water vapour has condensed','Ice has melted'],a:2,why:'Warm water vapour touches the cooler mirror, loses heat and condenses into tiny droplets.'},
   {q:'At what temperature, in °C, does pure water freeze?',a:0,unit:'°C',why:'The freezing point of water is 0°C. It is the same as the melting point of ice.'},
   {q:'In the water cycle, what happens when water vapour rises high into the sky?',hard:1,opts:['It gains heat and melts','It cools and condenses into water droplets that form clouds','It boils and forms clouds','It evaporates again and forms rain'],a:1,why:'It is cooler high up. The water vapour loses heat and condenses into droplets, which form clouds.'}]},

{ id:'electricity', name:'Electricity', title:'Simple electric circuits',
  blurb:'Build a closed circuit and see what makes a bulb brighter, dimmer or go out.',
  ideas:[
   ['Current needs a complete path','A battery, wires and a bulb make a circuit. Current flows only when the path has no gaps. This is a closed circuit. A gap makes it an open circuit, and the bulb does not light up.'],
   ['Some materials let current through','Metals such as copper, iron and steel are electrical conductors. Plastic, rubber, wood and glass are electrical insulators. A switch works by closing or opening a gap in the path.'],
   ['More batteries in series give more current','When batteries are joined one after another, facing the same way, more current flows and the bulb is brighter. Too much current can make a bulb fuse, or stop working.'],
   ['Bulbs can share one path or have their own','In series, bulbs are on one path. More bulbs make every bulb dimmer, and if one fuses they all go out. In parallel, each bulb has its own path. They are as bright as a single bulb, and if one fuses the others stay lit.']],
  examples:[
   {q:'Tom connects a battery, a bulb and a plastic ruler in one path using wires. The bulb does not light up. Explain why.',
    s:[['Name the property of the material.','Plastic is an electrical insulator'],['Say what this does to the circuit.','Current cannot flow through it, so the circuit is open']],a:'The plastic ruler is an electrical insulator. It does not let current flow, so there is no closed circuit and the bulb does not light up.'},
   {q:'A classroom has four lamps. Give one reason why they are connected in parallel and not in series.',
    s:[['Think about one lamp fusing.','In parallel, each lamp has its own path'],['Compare with series.','In series, one fused lamp leaves a gap in the only path']],a:'When one lamp fuses, the other lamps still light up because current can still flow through their own paths.'}],
  mistakes:[['Counting parts and forgetting gaps','Trace the path with your finger from one end of the battery to the other.'],['Mixing up “open” and “closed”','A closed switch completes the path. An open switch breaks it.'],['Saying a battery “stores current”','A battery stores energy. Current flows only in a closed circuit.']],
  quiz:[
   {q:'Which object can complete a circuit so that a bulb lights up?',opts:['A steel spoon','A rubber band','A wooden stick','A plastic straw'],a:0,why:'Steel is a metal, and metals are electrical conductors.'},
   {q:'A switch in a circuit is opened. What happens?',opts:['The bulb gets brighter','The current flows backwards','There is a gap, so no current flows','The battery is used up at once'],a:2,why:'An open switch makes an open circuit, so the current stops.'},
   {q:'One bulb is lit by one battery. A second battery is added in series, facing the same way. What happens to the bulb?',opts:['It goes out','It gets dimmer','It stays the same','It gets brighter'],a:3,why:'More batteries in series make more current flow through the bulb.'},
   {q:'Two bulbs are in series. One of them fuses. What happens to the other bulb?',opts:['It stays lit','It goes out','It gets brighter','It blinks'],a:1,why:'There is only one path, and the fused bulb leaves a gap in it.'},
   {q:'Three bulbs are connected in parallel to a battery, with each bulb on its own path. One bulb fuses. How many bulbs stay lit?',a:2,unit:'bulbs',why:'The other two bulbs still have their own closed paths.'},
   {q:'Mina wants to test whether a longer row of bulbs in series makes each bulb dimmer. What should she change?',hard:1,opts:['The number of batteries only','The number of bulbs only','The number of bulbs and batteries','The type of bulb only'],a:1,why:'In a fair test, change only the thing you are testing and keep everything else the same.'}]},

{ id:'photosynthesis', name:'Photosynthesis', title:'Photosynthesis: how plants make food',
  blurb:'Find out what a green plant needs to make its own food and what it gives out.',
  ideas:[
   ['Green plants make their own food','They take in water and carbon dioxide and use light energy to make sugar. This is photosynthesis. Oxygen is given out at the same time.'],
   ['Each part of the plant has a job','Roots take in water. Water-carrying tubes bring it up the stem to the leaves. Carbon dioxide enters through tiny openings called stomata. Chlorophyll, the green substance in leaves, traps light.'],
   ['The food is used or stored','The plant uses sugar for energy to live and grow. Extra sugar is changed into starch and stored. Iodine solution turns from yellowish-brown to dark blue when starch is present.'],
   ['Plants respire all the time','Like animals, plants take in oxygen and give out carbon dioxide during respiration, day and night. Photosynthesis happens only when there is light.']],
  examples:[
   {q:'A plant is kept in a dark cupboard for two days, and then a leaf is tested with iodine solution. The solution stays yellowish-brown. Explain why.',
    s:[['Read the result.','No starch is present'],['Say what was missing.','There was no light, so the plant could not photosynthesise'],['Say what happened to the starch it had.','The plant used it up to stay alive']],a:'Without light the plant could not make food. It used up the starch stored in its leaves, so no starch was found.'},
   {q:'Pondweed in a beaker of water gives off more bubbles when a lamp is moved closer. What gas is in the bubbles, and why are there more?',
    s:[['Name the gas given out in photosynthesis.','Oxygen'],['Link the change to the result.','A closer lamp gives more light, so photosynthesis is faster']],a:'The gas is oxygen. With more light the pondweed photosynthesises faster and gives out more oxygen.'}],
  mistakes:[['Saying plants get their food from soil','Plants take in water and mineral salts from the soil. They make their food in their green parts.'],['Saying plants respire only at night','They respire all day and all night.'],['Leaving out light','Light is needed for photosynthesis but it is energy, not a material the plant takes in.']],
  quiz:[
   {q:'Which gas do plants take in for photosynthesis?',opts:['Oxygen','Nitrogen','Carbon dioxide','Water vapour'],a:2,why:'Carbon dioxide and water are used to make sugar.'},
   {q:'What does chlorophyll do?',opts:['It traps light','It takes in water','It stores oxygen','It holds up the stem'],a:0,why:'Chlorophyll is the green substance that traps light for photosynthesis.'},
   {q:'A drop of iodine solution on a leaf that has been prepared for the test turns dark blue. What does this show?',opts:['The leaf has water','The leaf has oxygen','The leaf is dead','The leaf has starch'],a:3,why:'Iodine solution turns dark blue when starch is present.'},
   {q:'Which two things does a plant make during photosynthesis?',opts:['Water and light','Sugar and oxygen','Sugar and carbon dioxide','Water and oxygen'],a:1,why:'Sugar is the food, and oxygen is given out.'},
   {q:'At midnight, in complete darkness, what is a healthy plant doing?',opts:['Photosynthesis only','Neither process','Respiration only','Both processes'],a:2,why:'There is no light for photosynthesis, but living things respire all the time.'},
   {q:'Part of a leaf still on a plant is covered on both sides with black paper. The plant is first kept in the dark for two days, then left in sunlight for a day. Which part of the leaf will have starch?',hard:1,opts:['Only the uncovered part','Only the covered part','The whole leaf','No part of the leaf'],a:0,why:'The two dark days use up the old starch. After that, only the uncovered part gets light and makes new starch.'}]},

{ id:'forces', name:'Forces', title:'Forces: pushes and pulls',
  blurb:'Learn what a force can change, and meet friction, gravity and the force in a spring.',
  ideas:[
   ['A force is a push or a pull','A force can make a still object move, stop a moving object, change its speed or direction, or change its shape. We cannot see a force, only what it does.'],
   ['Friction acts against motion','Friction acts between two surfaces that touch when one moves or tries to move over the other. Rough surfaces usually give more friction. It helps shoes grip the floor, but it also wears things down and makes heat.'],
   ['Gravity pulls objects towards the Earth','An object has weight because of the gravitational force acting on it. Gravity acts on it whether it is falling, resting on a table or thrown upwards.'],
   ['A stretched or squashed spring pushes or pulls back','This is elastic spring force. The more you stretch or press a spring, the greater this force. When you let go, the spring returns to its original length unless it was stretched too far.']],
  examples:[
   {q:'A toy car rolls down a ramp and travels 90 cm on a smooth floor. On a carpet, it travels only 40 cm. Explain the difference.',
    s:[['Compare the surfaces.','The carpet is rougher than the smooth floor'],['Compare the friction.','There is more friction between the wheels and the carpet'],['Link it to the distance.','More friction slows the car down sooner']],a:'There is more friction between the car and the carpet than between the car and the smooth floor, so the car slows down and stops in a shorter distance.'},
   {q:'A spring is 10 cm long. It is 12 cm long with a 100 g load and 14 cm long with a 200 g load. If the pattern continues, how long is it with a 400 g load?',
    s:[['Find how much each 100 g adds.','12 − 10 = 2 cm'],['Find the extra length for 400 g.','4 × 2 = 8 cm'],['Add the original length.','10 + 8 = 18 cm']],a:'18 cm'}],
  mistakes:[['Saying gravity stops when an object is at rest','Gravity still pulls on a book lying on a table.'],['Saying friction is always a problem','Without friction we could not walk, write or brake.'],['Confusing the length of a spring with its stretch','The stretch is the new length minus the original length.']],
  quiz:[
   {q:'Which of these can a force NOT do?',opts:['Stop a rolling ball','Change the shape of clay','Change the colour of paint','Make a trolley move faster'],a:2,why:'A force can change motion or shape. It cannot change a colour.'},
   {q:'Why do sports shoes have patterns cut into their soles?',opts:['To increase friction','To reduce gravity','To make them lighter only','To remove friction'],a:0,why:'The patterns help the soles grip the ground, so the wearer is less likely to slip.'},
   {q:'A ball is thrown straight up. Which force pulls it back down?',opts:['Magnetic force','Gravitational force','Elastic spring force','The push of the hand'],a:1,why:'Gravitational force pulls the ball towards the Earth the whole time.'},
   {q:'Oil is put on a squeaky door hinge. What does the oil do?',opts:['It increases friction','It adds weight','It makes the hinge magnetic','It reduces friction'],a:3,why:'Oil helps the metal parts slide over each other more easily.'},
   {q:'A spring is 8 cm long. Each 50 g load stretches it by 1 cm. How long is it with a 150 g load, in cm?',a:11,unit:'cm',why:'150 g is three lots of 50 g, so the spring stretches 3 cm. 8 + 3 = 11 cm.'},
   {q:'A book is resting on a table. Which statement is correct?',hard:1,opts:['No forces act on it','Gravity acts on it only if it falls','Gravity acts on it and the table pushes it up','Friction pulls it down'],a:2,why:'Gravity pulls the book down all the time. The table pushes up on it, so it stays still.'}]},

{ id:'food-chains', name:'Food chains', title:'Food chains and living together',
  blurb:'Follow energy from the Sun through plants and animals, and predict what a change will do.',
  ideas:[
   ['A food chain starts with a producer','Green plants are producers because they make their own food. Animals are consumers because they eat plants or other animals. The energy in the chain comes from the Sun.'],
   ['The arrow points to the eater','Grass → grasshopper → frog means that the grasshopper eats the grass and the frog eats the grasshopper. Each arrow shows where the energy goes.'],
   ['Predators hunt and prey are hunted','In the chain above, the frog is the predator and the grasshopper is its prey. An animal can be both. If a snake eats the frog, the frog is the snake’s prey.'],
   ['A change to one affects the others','A population is a group of the same kind of organism living in one place. If the frogs disappear, there may be more grasshoppers, because fewer are eaten, and then less grass. Decomposers such as fungi and bacteria break down dead matter and return nutrients to the soil.']],
  examples:[
   {q:'In a field, grass → grasshopper → frog → snake. All the frogs die from a disease. What will happen at first to the numbers of grasshoppers and snakes? Explain.',
    s:[['Look at what the frogs ate.','Fewer grasshoppers are eaten, so their number increases'],['Look at what ate the frogs.','The snakes have less food, so their number decreases']],a:'The grasshoppers increase because there are no frogs to eat them. The snakes decrease because they have lost their food.'},
   {q:'Write a food chain using these: small fish, water plant, heron, tadpole. The tadpole eats the water plant, the small fish eats the tadpole and the heron eats the small fish.',
    s:[['Start with the producer.','Water plant'],['Add each eater, with the arrow pointing to it.','Water plant → tadpole → small fish → heron']],a:'Water plant → tadpole → small fish → heron'}],
  mistakes:[['Drawing the arrows backwards','Read the arrow as “is eaten by”.'],['Starting a food chain with the Sun or an animal','The Sun gives the energy, but the first organism is a producer.'],['Giving a result without a reason','Say who eats what, then say what happens to the number.']],
  quiz:[
   {q:'In the food chain leaf → caterpillar → bird, which is the producer?',opts:['The bird','The caterpillar','The leaf','All of them'],a:2,why:'The leaf is part of a plant, and plants make their own food.'},
   {q:'What does the arrow in “caterpillar → bird” mean?',opts:['The caterpillar is eaten by the bird','The caterpillar eats the bird','The bird turns into a caterpillar','The bird lives near the caterpillar'],a:0,why:'The arrow points to the eater and shows where the energy goes.'},
   {q:'What do decomposers do?',opts:['They make food from sunlight','They hunt live prey','They eat only grass','They break down dead matter'],a:3,why:'Fungi and bacteria break down dead plants and animals and return nutrients to the soil.'},
   {q:'All the orang utans of the same kind living in one forest make up a …',opts:['community','population','habitat','food chain'],a:1,why:'A population is one kind of organism in one place. A community is made of many populations.'},
   {q:'In algae → snail → crab → otter, how many consumers are there?',a:3,unit:'consumers',why:'The snail, the crab and the otter all eat other organisms. The algae is the producer.'},
   {q:'In grass → rabbit → fox, many foxes are removed. What is likely to happen to the grass at first?',hard:1,opts:['There will be more, because rabbits decrease','There will be less, because rabbits increase','There will be no change','There will be more, because foxes eat grass'],a:1,why:'With fewer foxes, fewer rabbits are eaten. More rabbits then eat more grass.'}]}
];

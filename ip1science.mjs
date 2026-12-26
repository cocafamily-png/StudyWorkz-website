// Integrated Programme, Year 1 Science. Same format as content.mjs.
export const lessons = [
{ id:'investigations', title:'Planning an investigation',
  blurb:'Turn a question into a fair test with the right variables, a control and repeats.',
  ideas:[
   ['Start with a question you can test','“Is tea nice?” is an opinion. “Does sugar dissolve faster in hotter water?” can be answered by measuring something.'],
   ['Know your three kinds of variable','The **independent variable** is the one you change. The **dependent variable** is the one you measure. **Controlled variables** are the ones you keep the same.'],
   ['Change one thing at a time','If two things change together, you cannot tell which of them caused the result.'],
   ['Use a control and repeat','A control is a set-up without the thing being tested. It shows what happens anyway. Repeating helps you spot a result that went wrong.']],
  examples:[
   {q:'Wei wants to know whether sugar dissolves faster in hotter water. Name the variables.',
    s:[['What does Wei change?','The temperature of the water'],['What does Wei measure?','The time taken for the sugar to dissolve'],['What must stay the same?','The volume of water, the mass and type of sugar, and the stirring']], a:'Independent: temperature. Dependent: time to dissolve. Controlled: water, sugar and stirring.'},
   {q:'Farah puts a seedling in a dark cupboard and finds it turns yellow. She says darkness caused it. What is missing from her test?',
    s:[['Ask what else could turn it yellow.','Too little water, disease or age'],['Add a set-up that differs in light only.','A similar seedling in the light, with the same water, soil and temperature'],['Compare the two.','If only the one in the dark turns yellow, darkness is the likely cause']], a:'A control: a similar seedling kept in the light.'},
   {q:'Improve this plan: “Drop a big ball from 1 m and a small ball from 2 m, and see which bounces higher.”',
    s:[['Count what changes.','Both the ball and the height change'],['Keep one of them the same.','Drop the same ball from 0.5 m, 1.0 m, 1.5 m and 2.0 m'],['Make the results more reliable.','Measure each bounce three times and find the mean']], a:'Use one ball, change only the height, and repeat each drop.'}],
  mistakes:[['Mixing up the independent and dependent variables','You choose the values of the independent variable. You find out the values of the dependent variable.'],['Writing “keep everything the same”','Name each controlled variable, such as “100 ml of water each time”.'],['Saying one test proves it','Say that the results support or do not support the hypothesis.']],
  quiz:[
   {q:'Which question can be answered by an experiment?',opts:['Is blue the best colour?','Should people keep pets?','Does a longer pendulum take more time to swing?','Are spiders scary?'],a:2,why:'You can change the length and measure the time. The others ask for opinions.'},
   {q:'Ali grows bean plants under lamps of different brightness and measures their height after two weeks. What is the independent variable?',opts:['Brightness of the lamp','Height of the plants','Two weeks','Type of bean'],a:0,why:'Ali chooses and changes the brightness.'},
   {q:'In Ali’s experiment, what is the dependent variable?',opts:['Brightness of the lamp','Amount of water','Type of soil','Height of the plants'],a:3,why:'The height is what Ali measures. It may depend on the brightness.'},
   {q:'Nora tests whether salt changes the temperature at which water boils. Which set-up is the control?',opts:['Water with twice as much salt','Water with no salt','Salt with no water','Water with sugar'],a:1,why:'The control leaves out the thing being tested, which is the salt.'},
   {q:'A plan has 5 different temperatures, and each one is repeated 3 times. How many readings will be taken?',a:15,unit:'readings',why:'5 × 3 = 15.'},
   {q:'Zack heats 50 ml of water on stove A and 100 ml of water on stove B. The water on A boils first, and he says A is the hotter stove. What is the main problem?',opts:['He should have used cold water','He did not use a control with no stove','The volume of water was different as well','Boiling cannot be measured'],a:2,why:'Less water boils sooner on the same stove. The volume must be the same before the stoves can be compared.'}]},

{ id:'data', title:'Measuring and reading data',
  blurb:'Take good readings, find a mean, deal with odd results and draw fair conclusions.',
  ideas:[
   ['Read the scale at eye level','Looking from above or below gives a wrong reading. This is called parallax error. For water in a measuring cylinder, read the bottom of the curved surface.'],
   ['Put units in the heading','Label a column “Time / s” and write only numbers under it.'],
   ['A mean smooths out small differences','Add the readings and divide by how many there are. If one reading is far from the rest, measure again. Leave it out only if you can explain why, and say that you did.'],
   ['A pattern is not always a cause','Two things can rise together because of a third thing. Your conclusion should not go further than your data.']],
  examples:[
   {q:'A ball takes 1.42 s, 1.38 s and 1.46 s to fall. Find the mean time.',
    s:[['Add the readings.','1.42 + 1.38 + 1.46 = 4.26'],['Divide by the number of readings.','4.26 ÷ 3 = 1.42']], a:'1.42 s'},
   {q:'Four readings of the same length are 15.2 cm, 15.4 cm, 51.3 cm and 15.3 cm. What is the best value to use?',
    s:[['Find the odd one out.','51.3 cm is far from the rest'],['Explain it.','The digits of 15.3 were probably swapped when it was written down'],['Find the mean of the others.','(15.2 + 15.4 + 15.3) ÷ 3 = 15.3']], a:'15.3 cm, noting that 51.3 cm was left out'},
   {q:'A spring is 10 cm long. With 100 g, 200 g and 300 g it is 12 cm, 14 cm and 16 cm long. Predict its length with 250 g.',
    s:[['Look for the pattern.','Each extra 100 g adds 2 cm'],['250 g is halfway between 200 g and 300 g.','Halfway between 14 cm and 16 cm is 15 cm'],['Say what you assume.','The pattern stays the same between the readings']], a:'About 15 cm'}],
  mistakes:[['Hiding an odd result','Record every reading, then explain which ones you did not use.'],['Giving too many decimal places','If the readings have 1 decimal place, the mean should not have five.'],['Joining the points dot to dot','When the points show a trend, draw one smooth line of best fit.']],
  quiz:[
   {q:'Where should your eye be when you read the volume of water in a measuring cylinder?',opts:['Level with the bottom of the curved surface','Above the cylinder, looking down','Below the bench, looking up','Level with the top of the cylinder'],a:0,why:'Reading at eye level avoids parallax error, and water is read at the bottom of the curve.'},
   {q:'Which is the best heading for a column of times?',opts:['s','Time','Seconds taken in the test','Time / s'],a:3,why:'It names the quantity and gives its unit.'},
   {q:'Three temperature readings are 24.1°C, 24.5°C and 24.3°C. Find the mean, in °C.',a:24.3,unit:'°C',why:'72.9 ÷ 3 = 24.3.'},
   {q:'Four readings are 8.2 s, 8.4 s, 11.9 s and 8.3 s. The stopwatch was stopped late in the third run. Find the best mean, in seconds.',a:8.3,unit:'s',why:'There is a known reason to leave out 11.9. (8.2 + 8.4 + 8.3) ÷ 3 = 24.9 ÷ 3 = 8.3.'},
   {q:'A seedling grows from 12 cm to 19.5 cm in 5 days. What is its mean growth per day, in cm?',a:1.5,unit:'cm',why:'19.5 − 12 = 7.5 cm, and 7.5 ÷ 5 = 1.5 cm per day.'},
   {q:'In a town, ice cream sales and sunburn cases rise in the same months. Which conclusion fits the data best?',opts:['Ice cream causes sunburn','Sunburn makes people buy ice cream','Both may rise because of sunnier weather','The data must be wrong'],a:2,why:'The two rise together, but that does not show one causes the other. Sunny weather could explain both.'}]},

{ id:'particles', title:'The particle model',
  blurb:'Use a simple model of tiny moving particles to explain solids, liquids, gases and mixing.',
  ideas:[
   ['All matter is made of tiny moving particles','You cannot see them, so scientists use a model. A good model explains what we observe and predicts what will happen next.'],
   ['The arrangement explains the state','In a solid, particles are close together in fixed places and vibrate. In a liquid, they are close together but slide past each other. In a gas, they are far apart and move quickly in all directions.'],
   ['Heating makes particles move faster','They usually move a little further apart, so most things expand when heated. The particles themselves do not get bigger.'],
   ['Every model has limits','Drawings show particles as small balls with nothing special about them. Real particles have different shapes and sizes, and they attract one another.']],
  examples:[
   {q:'Why can air in a sealed syringe be squeezed, but water cannot be squeezed by a noticeable amount?',
    s:[['Think about the spaces in a gas.','Air particles are far apart'],['Think about the spaces in a liquid.','Water particles are already close together'],['Link this to pushing.','Pushing brings air particles closer. Water particles have almost no space to move into']], a:'There is a lot of space between air particles and very little between water particles.'},
   {q:'A drop of ink spreads through still water without stirring. Explain why.',
    s:[['Say what the particles are doing.','Ink and water particles are always moving'],['Say how they mix.','They bump into and slide past one another in all directions'],['Name the process.','Particles spread from where there are many to where there are few, which is diffusion']], a:'The moving particles mix by diffusion.'},
   {q:'A metal ball just fits through a ring. After heating, it does not fit. What has happened to its particles?',
    s:[['Heating gives them energy.','They vibrate more'],['They need more room.','They move slightly further apart'],['Check the size of each particle.','It has not changed']], a:'They vibrate more and are slightly further apart, so the ball expands.'}],
  mistakes:[['Saying particles expand or melt','The substance expands or melts. Each particle stays the same size.'],['Saying particles in a solid do not move','They vibrate about fixed places.'],['Drawing big gaps between particles in a liquid','Most of them should be touching, in no regular pattern.']],
  quiz:[
   {q:'In which state are particles far apart and moving quickly in all directions?',opts:['Solid','Gas','Liquid','Solid and liquid'],a:1,why:'Gas particles are far apart and move freely.'},
   {q:'How do the particles in a solid move?',opts:['They do not move','They slide past each other','They move freely in all directions','They vibrate about fixed positions'],a:3,why:'The particles stay in place but are always vibrating.'},
   {q:'35 g of ice melts completely in a sealed bag. What is the mass of the water, in grams?',a:35,unit:'g',why:'No particles enter or leave the bag, so the mass stays the same.'},
   {q:'Why does a balloon left in the hot sun get bigger?',opts:['The air particles move faster and push outwards more','The air particles swell','More air particles are made','The air particles stop hitting the rubber'],a:0,why:'Faster particles hit the rubber harder and more often, so the balloon stretches. Their size and number stay the same.'},
   {q:'Which change makes perfume spread across a room faster?',opts:['Cooling the room','Using a darker bottle','Warming the room','Measuring the room'],a:2,why:'Particles move faster when it is warmer, so diffusion is faster.'},
   {q:'50 ml of water is mixed with 50 ml of alcohol. The total is about 97 ml, and none was lost. What does the particle model suggest?',opts:['Some particles were destroyed','The two kinds of particle pack together with less space between them','The particles shrank','Alcohol has no particles'],a:1,why:'Different particles can fit together more closely than each kind does alone. The mass does not change.'}]},

{ id:'classifying', title:'Classifying living things',
  blurb:'Look for patterns in the variety of life, choose useful features and use a key.',
  ideas:[
   ['Sorting shows patterns','There are millions of kinds of living things. Putting them into groups with shared features makes them easier to study and to identify.'],
   ['Choose features that do not change easily','Body covering, backbone and number of legs are useful. Size, position and weight change as a living thing grows or moves.'],
   ['Animals with a backbone fall into five main groups','Mammals have hair and feed their young on milk. Birds have feathers. Reptiles have dry, scaly skin. Most amphibians have moist skin and start life in water. Fish have fins, and breathe through gills.'],
   ['A key asks one question at a time','In a dichotomous key, each question has two answers, such as yes and no. Each answer leads to another question or to a name.']],
  examples:[
   {q:'A bat has wings and can fly. Why is it a mammal and not a bird?',
    s:[['Check the body covering.','Hair, not feathers'],['Check how it feeds its young.','On milk'],['Decide which features matter.','Insects and birds both fly, so flying does not decide the group']], a:'It has hair and feeds its young on milk.'},
   {q:'Write a key that separates a sparrow, a goldfish, a frog and a beetle.',
    s:[['Question 1: Does it have a backbone?','No: beetle. Yes: go to question 2'],['Question 2: Does it have feathers?','Yes: sparrow. No: go to question 3'],['Question 3: Does the adult have fins?','Yes: goldfish. No: frog']], a:'Three questions separate the four animals.'},
   {q:'Mushrooms grow in soil and do not move about. Why are they not grouped with plants?',
    s:[['Look at how plants feed.','They make their own food using light'],['Look at how mushrooms feed.','They take in food from dead or living things around them'],['Decide on a group.','They belong with moulds and yeasts']], a:'They cannot make their own food, so they are grouped as fungi.'}],
  mistakes:[['Grouping by where something lives','Whales and fish both live in water, but whales are mammals.'],['Calling a spider an insect','Insects have six legs. Spiders have eight.'],['Writing key questions such as “Is it big?”','Two people may answer differently. Ask about something you can see or count.']],
  quiz:[
   {q:'Which feature is the most useful for classifying an animal?',opts:['Its weight today','Where it is standing','Its body covering','How old it is'],a:2,why:'Body covering is shared by the whole group. The other features change.'},
   {q:'An animal has dry, scaly skin and a backbone, and breathes with lungs. Which group is it in?',opts:['Reptiles','Fish','Amphibians','Mammals'],a:0,why:'Reptiles have dry, scaly skin and lungs. Fish have scales too, but they breathe through gills.'},
   {q:'Which of these is the best question for a key?',opts:['Is it pretty?','Is it quite large?','Does it look dangerous?','Does it have six legs?'],a:3,why:'Everyone who counts the legs will give the same answer.'},
   {q:'Why is a mushroom not a plant?',opts:['It is too small','It cannot make its own food','It is not green all year','It grows in the dark'],a:1,why:'Plants make food using light. Fungi take in food from their surroundings.'},
   {q:'An animal has 3 pairs of legs and 2 pairs of wings. How many legs does it have?',a:6,unit:'legs',why:'3 × 2 = 6. Six legs is a feature of insects.'},
   {q:'A key uses only yes or no questions, and each question appears once. How many questions are needed to separate 8 different animals completely?',a:7,unit:'questions',why:'You start with 1 group. Each question splits one group into two, which adds 1 group. Getting from 1 group to 8 takes 7 questions.'}]},

{ id:'density', title:'Density, floating and sinking',
  blurb:'Compare how much mass is packed into each cubic centimetre and predict what floats.',
  ideas:[
   ['Density is mass for each unit of volume','Density = {mass/volume}. If the mass is in grams and the volume is in cm³, the density is in g/cm³.'],
   ['It belongs to the material','A small piece of iron and a large piece of iron have the same density. Cutting an object in half halves both its mass and its volume.'],
   ['Find an odd shape’s volume with water','Lower the object into a measuring cylinder. The rise in water level is the object’s volume. 1 ml is the same as 1 cm³.'],
   ['Less dense things float','A solid object floats in a liquid if its density is lower than the liquid’s. Water has a density of about 1 g/cm³.']],
  examples:[
   {q:'A metal block measures 5 cm by 4 cm by 3 cm and has a mass of 162 g. Find its density.',
    s:[['Find the volume.','5 × 4 × 3 = 60 cm³'],['Divide mass by volume.','162 ÷ 60 = 2.7']], a:'2.7 g/cm³'},
   {q:'A stone has a mass of 85 g. It raises the water in a measuring cylinder from 50 ml to 84 ml. Find its density. Does it sink in water?',
    s:[['Find the volume of the stone.','84 − 50 = 34 ml, which is 34 cm³'],['Divide mass by volume.','85 ÷ 34 = 2.5 g/cm³'],['Compare it with water.','2.5 is greater than 1']], a:'2.5 g/cm³, so it sinks'},
   {q:'The density of ice is 0.92 g/cm³. Find the volume of 460 g of ice.',
    s:[['Rearrange the formula.','volume = mass ÷ density'],['Put in the numbers.','460 ÷ 0.92 = 500']], a:'500 cm³'}],
  mistakes:[['Saying heavy things sink','A heavy log floats and a light pin sinks. Compare densities, not masses.'],['Using the final water level as the volume','Subtract the first level from it.'],['Mixing units','Change kilograms to grams before you use cm³.']],
  quiz:[
   {q:'An object has a mass of 240 g and a volume of 30 cm³. Find its density in g/cm³.',a:8,unit:'g/cm³',why:'240 ÷ 30 = 8.'},
   {q:'A bar of soap is cut into two equal pieces. What happens to the density of each piece?',opts:['It halves','It stays the same','It doubles','It becomes zero'],a:1,why:'The mass and the volume both halve, so mass ÷ volume does not change.'},
   {q:'A 48.6 g object raises the water level from 45 ml to 63 ml. Find its density in g/cm³.',a:2.7,unit:'g/cm³',why:'The volume is 63 − 45 = 18 cm³. 48.6 ÷ 18 = 2.7.'},
   {q:'A solid has a density of 0.95 g/cm³. In which liquid will it sink?',opts:['Water, 1.00 g/cm³','Sea water, 1.03 g/cm³','Syrup, 1.30 g/cm³','Cooking oil, 0.92 g/cm³'],a:3,why:'It sinks only in a liquid that is less dense than it is. 0.92 is less than 0.95.'},
   {q:'A liquid has a density of 0.8 g/cm³. Find the mass of 250 cm³ of it, in grams.',a:200,unit:'g',why:'Mass = density × volume = 0.8 × 250 = 200.'},
   {q:'100 cm³ of a liquid of density 0.8 g/cm³ is mixed with 300 cm³ of a liquid of density 1.2 g/cm³. The volumes add up exactly. Find the density of the mixture in g/cm³.',a:1.1,unit:'g/cm³',why:'The masses are 80 g and 360 g, which makes 440 g. The volume is 400 cm³. 440 ÷ 400 = 1.1.'}]}
];

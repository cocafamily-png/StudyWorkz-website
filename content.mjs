// Lesson content. {a/b} draws a fraction. **x** is bold.
// Quiz items: {q, a, why} is typed in; {q, opts, a, why} is multiple choice, a = index of the right option.
export const lessons = [
{ id:'fractions', name:'Fractions', title:'Dividing fractions',
  blurb:'Divide by a whole number, divide by a fraction, and find a fraction of what is left.',
  ideas:[
   ['Dividing by a whole number makes smaller pieces','Sharing {3/4} of a cake among 2 people cuts every quarter in half. Each person gets {3/4} × {1/2} = {3/8} of the cake. Dividing by 2 is the same as multiplying by {1/2}.'],
   ['Dividing by a fraction asks “how many fit?”','3 ÷ {1/4} asks how many quarters fit into 3 wholes. Each whole holds 4 quarters, so the answer is 3 × 4 = 12. The answer is bigger than 3 because the pieces are small.'],
   ['To divide, multiply by the flipped fraction','Keep the first number, change ÷ to ×, and flip the second fraction. {2/3} ÷ {4/9} = {2/3} × {9/4} = {18/12} = 1{1/2}.'],
   ['The remainder is a new whole','If {1/4} of the money is spent, {3/4} is left. “{2/3} of the remainder” means {2/3} of that {3/4}, not {2/3} of all the money.']],
  examples:[
   {q:'{3/5} kg of flour is shared equally among 4 bowls. How much flour is in each bowl?',
    s:[['Share equally, so divide by 4.','{3/5} ÷ 4'],['Dividing by 4 is multiplying by {1/4}.','{3/5} × {1/4} = {3/20}']], a:'{3/20} kg'},
   {q:'Mei spent {1/4} of her money on a book and {2/3} of the remainder on a bag. She had $18 left. How much money did she have at first?',
    s:[['Find the remainder after the book.','1 − {1/4} = {3/4}'],['She spent {2/3} of the remainder, so {1/3} of it was left.','{1/3} × {3/4} = {1/4} of her money'],['{1/4} of her money is $18.','4 × $18 = $72']], a:'$72'},
   {q:'A jug holds 5 ℓ of water. It is used to fill bottles that hold {2/3} ℓ each. How many bottles can be filled completely, and how much water is left?',
    s:[['Find how many bottles fit.','5 ÷ {2/3} = 5 × {3/2} = 7{1/2}'],['Only 7 bottles are full. Find the water used.','7 × {2/3} = {14/3} = 4{2/3} ℓ'],['Subtract to find what is left.','5 − 4{2/3} = {1/3} ℓ']], a:'7 bottles, with {1/3} ℓ left'}],
  mistakes:[['Flipping the wrong fraction','Only the number after the ÷ sign is flipped.'],['Reading the {1/2} in 7{1/2} as litres','It means half a bottle. Half of {2/3} ℓ is {1/3} ℓ.'],['Taking a fraction of the wrong whole','Underline “of the remainder” before you start.']],
  quiz:[
   {q:'Find {5/6} ÷ 5.',opts:['{1/6}','{5/11}','4{1/6}','{1/5}'],a:0,why:'{5/6} × {1/5} = {5/30} = {1/6}. Five sixths shared by 5 gives one sixth each.'},
   {q:'Find 6 ÷ {3/4}.',a:8,why:'6 × {4/3} = {24/3} = 8.'},
   {q:'Find {3/8} ÷ {9/16}.',opts:['{27/128}','1{1/2}','{2/3}','{1/3}'],a:2,why:'{3/8} × {16/9} = {48/72} = {2/3}.'},
   {q:'A rope {9/10} m long is cut into pieces {3/20} m long. How many pieces are there?',a:6,unit:'pieces',why:'{9/10} ÷ {3/20} = {9/10} × {20/3} = {180/30} = 6.'},
   {q:'Siti read {2/5} of a book on Monday and {1/2} of the remaining pages on Tuesday. She had 60 pages left. How many pages are in the book?',a:200,unit:'pages',why:'After Monday {3/5} was left. Half of {3/5} is {3/10}. So {3/10} is 60 pages, {1/10} is 20 pages, and the book has 200 pages.'},
   {q:'4 ℓ of juice is poured into glasses that hold {3/5} ℓ each. After filling as many glasses as possible, how many millilitres of juice are left?',a:400,unit:'ml',why:'4 ÷ {3/5} = 6{2/3}, so 6 glasses are full. They use 6 × 600 ml = 3600 ml. 4000 − 3600 = 400 ml.'}]},

{ id:'ratio', name:'Ratio', title:'Ratio and units',
  blurb:'Compare quantities in equal units, share an amount, and handle ratios that change.',
  ideas:[
   ['A ratio compares equal units','If red : blue is 3 : 5, there are 3 units of red for every 5 units of blue. The order matters: blue : red is 5 : 3.'],
   ['Multiply or divide both sides by the same number','6 : 10 and 3 : 5 are equivalent ratios. To write a ratio in its simplest form, divide every term by the largest number that goes into all of them.'],
   ['Find 1 unit first','Match a number of units to an amount you know, such as the total or the difference. Then divide to find 1 unit.'],
   ['When a ratio changes, find what stays the same','If only one person’s amount changes, the other’s stays the same. If something is passed from one to the other, the total stays the same. If both gain or lose the same amount, the difference stays the same.']],
  examples:[
   {q:'Ravi and Jun share $84 in the ratio 3 : 4. How much does each of them get?',
    s:[['Add the units.','3 + 4 = 7 units'],['7 units is $84. Find 1 unit.','$84 ÷ 7 = $12'],['Multiply for each share.','3 × $12 = $36 and 4 × $12 = $48']], a:'Ravi gets $36 and Jun gets $48'},
   {q:'The ratio of red to blue to green beads is 2 : 3 : 5. There are 24 more green beads than blue beads. How many beads are there altogether?',
    s:[['Find the difference in units.','5 − 3 = 2 units'],['2 units is 24. Find 1 unit.','24 ÷ 2 = 12'],['Find all the units.','2 + 3 + 5 = 10 units, and 10 × 12 = 120']], a:'120 beads'},
   {q:'The ratio of boys to girls in a club was 3 : 2. After 12 more girls joined, the ratio became 3 : 4. How many children were in the club at first?',
    s:[['The number of boys did not change. It is 3 units both times, so the units match.','Girls went from 2 units to 4 units'],['The increase is 12 girls.','2 units = 12, so 1 unit = 6'],['Find the total at first.','3 + 2 = 5 units, and 5 × 6 = 30']], a:'30 children'}],
  mistakes:[['Writing the ratio in the wrong order','Copy the names above the numbers before you work.'],['Using 3 : 5 as the fraction {3/5} of the total','The total is 8 units, so the first part is {3/8} of the total.'],['Mixing units from two different ratios','Make the unchanged quantity the same number of units in both ratios first.']],
  quiz:[
   {q:'Write 18 : 24 in its simplest form.',opts:['9 : 14','4 : 3','2 : 3','3 : 4'],a:3,why:'Divide both numbers by 6. 18 ÷ 6 = 3 and 24 ÷ 6 = 4.'},
   {q:'5 : 8 = ? : 56. What is the missing number?',a:35,why:'8 × 7 = 56, so multiply 5 by 7 as well. 5 × 7 = 35.'},
   {q:'Two friends share 96 stickers in the ratio 5 : 3. How many stickers are in the larger share?',a:60,unit:'stickers',why:'8 units is 96, so 1 unit is 12. The larger share is 5 × 12 = 60.'},
   {q:'The ratio of cats to dogs at a shelter is 2 : 7. What fraction of these animals are cats?',opts:['{2/7}','{2/9}','{7/9}','{5/9}'],a:1,why:'There are 2 + 7 = 9 units altogether and 2 of them are cats.'},
   {q:'Aini, Ben and Chong have stamps in the ratio 4 : 3 : 2. Aini has 26 more stamps than Chong. How many stamps do they have altogether?',a:117,unit:'stamps',why:'4 − 2 = 2 units is 26, so 1 unit is 13. Altogether there are 9 units. 9 × 13 = 117.'},
   {q:'John and Raj had money in the ratio 5 : 3. After each of them spent $14, the ratio became 3 : 1. How much did John have at first, in dollars?',a:35,pre:'$',why:'Both spent the same amount, so the difference is unchanged. It is 2 units in both ratios, so the units match. John went from 5 units to 3 units, so 2 units is $14 and 1 unit is $7. 5 × $7 = $35.'}]},

{ id:'percentage', name:'Percentage', title:'Percentage, discounts and GST',
  blurb:'Find the whole from a part, and work out increases, decreases, discounts and GST.',
  ideas:[
   ['Percent means “out of 100”','The whole is always 100%. To write a part as a percentage, divide it by the whole and multiply by 100%. 12 out of 48 is {12/48} × 100% = 25%.'],
   ['Work back to the whole through 1%','If 35% is 91, then 1% is 91 ÷ 35 = 2.6 and 100% is 2.6 × 100 = 260.'],
   ['Percentage change compares with the original','Divide the increase or decrease by the amount **before** the change, then multiply by 100%.'],
   ['Discount comes off, GST goes on','A 20% discount leaves 80% of the price. A GST of 9% makes the total 109% of the price before GST.']],
  examples:[
   {q:'35% of the pupils in a school walk to school. 91 pupils walk to school. How many pupils are in the school?',
    s:[['Match the percentage to the number.','35% is 91'],['Find 1%.','91 ÷ 35 = 2.6'],['Find 100%.','2.6 × 100 = 260']], a:'260 pupils'},
   {q:'The number of visitors to a library went up from 250 to 320. Find the percentage increase.',
    s:[['Find the increase.','320 − 250 = 70'],['Compare it with the original number, 250.','{70/250} × 100% = 28%']], a:'28%'},
   {q:'A bag costs $80 before a 25% discount. GST of 9% is then added to the discounted price. How much does a customer pay?',
    s:[['Take off the discount. 75% is left.','75% of $80 = $60'],['Find the GST on $60.','9% of $60 = $5.40'],['Add the GST.','$60 + $5.40 = $65.40']], a:'$65.40'}],
  mistakes:[['Dividing by the new amount','For an increase or decrease, always divide by the original.'],['Taking 20% of the sale price to undo a 20% discount','The sale price is 80% of the original. Find 1%, then 100%.'],['Adding percentages of different wholes','25% off and then 9% GST is not 16% off. The two percentages use different wholes.']],
  quiz:[
   {q:'Express 45 out of 180 as a percentage.',opts:['4%','25%','40%','45%'],a:1,why:'{45/180} = {1/4}, and {1/4} × 100% = 25%.'},
   {q:'30% of a number is 72. What is the number?',a:240,why:'10% is 72 ÷ 3 = 24, so 100% is 240.'},
   {q:'The price of a toy fell from $50 to $40. What was the percentage decrease?',opts:['10%','25%','80%','20%'],a:3,why:'The decrease is $10. Compare it with the original $50: {10/50} × 100% = 20%.'},
   {q:'A pair of shoes costs $120. There is a 15% discount. What is the price after the discount, in dollars?',a:102,pre:'$',why:'85% of $120 = $102.'},
   {q:'After a 20% discount, a lamp costs $68. What was its price before the discount, in dollars?',a:85,pre:'$',why:'$68 is 80% of the price. 10% is $68 ÷ 8 = $8.50, so 100% is $85.'},
   {q:'Dana has 40% more cards than Ben. They have 360 cards altogether. How many cards does Ben have?',a:150,unit:'cards',why:'Ben has 100% and Dana has 140%, which makes 240%. 240% is 360, so 1% is 1.5 and 100% is 150.'}]},

{ id:'algebra', name:'Algebra', title:'Algebra: letters for numbers',
  blurb:'Write expressions, simplify them, put in values and solve simple equations.',
  ideas:[
   ['A letter stands for a number','If a pen costs $p, then 3 pens cost $3p. 3p means 3 × p. In the same way, {p/3} means p ÷ 3.'],
   ['Collect terms that are alike','7a and 3a are both groups of a, so 7a − 3a = 4a. A plain number cannot be joined to them: 4a + 7 stays as it is.'],
   ['Substitute, then calculate','To find the value of 4a + 7 when a = 5, put 5 in place of a. 4 × 5 + 7 = 27.'],
   ['Keep both sides of an equation equal','Do the same thing to both sides until the letter is alone. If 4y − 9 = 23, add 9 to both sides to get 4y = 32. Then divide both sides by 4 to get y = 8.']],
  examples:[
   {q:'A pen costs $p. Mrs Lim buys 3 pens and a file that costs $5. Write an expression for the total cost, then find the cost when p = 2.',
    s:[['Write the cost of the pens.','3 × p = 3p'],['Add the file.','3p + 5'],['Put in p = 2.','3 × 2 + 5 = 11']], a:'$(3p + 5), which is $11 when p = 2'},
   {q:'Simplify 7a + 5 − 3a + 2.',
    s:[['Group the terms with a. Move the sign with each term.','7a − 3a = 4a'],['Group the plain numbers.','5 + 2 = 7']], a:'4a + 7'},
   {q:'Lina has m marbles. Kai has 6 more than twice as many marbles as Lina. They have 60 marbles altogether. How many marbles does Kai have?',
    s:[['Write Kai’s marbles using m.','2m + 6'],['Write an equation for the total.','m + 2m + 6 = 60, so 3m + 6 = 60'],['Solve it.','3m = 54, so m = 18'],['Answer the question asked.','2 × 18 + 6 = 42']], a:'42 marbles'}],
  mistakes:[['Joining unlike terms','4a + 7 is not 11a.'],['Reading 3p as “thirty-something”','When p = 2, 3p is 3 × 2 = 6, not 32.'],['Stopping at the letter','Check whether the question asks for m or for something made from m.']],
  quiz:[
   {q:'Which expression means “8 less than k”?',opts:['8 − k','8k','k − 8','k + 8'],a:2,why:'Start with k and take away 8.'},
   {q:'Simplify 9b + 4 − 2b + 3.',opts:['7b + 7','11b + 7','7b + 1','14b'],a:0,why:'9b − 2b = 7b and 4 + 3 = 7.'},
   {q:'Find the value of 5n − 3 when n = 7.',a:32,why:'5 × 7 − 3 = 35 − 3 = 32.'},
   {q:'3x + 11 = 38. Find the value of x.',a:9,why:'Take 11 from both sides: 3x = 27. Divide both sides by 3: x = 9.'},
   {q:'A ribbon r metres long is cut into 4 equal pieces. How long is each piece, in metres?',opts:['4r','{r/4}','r − 4','{4/r}'],a:1,why:'Sharing r into 4 equal parts is r ÷ 4, which is written {r/4}.'},
   {q:'A rectangle is w cm wide. Its length is 3 times its width. Its perimeter is 72 cm. What is its length, in cm?',a:27,unit:'cm',why:'The length is 3w. The perimeter is w + 3w + w + 3w = 8w. 8w = 72, so w = 9 and the length is 3 × 9 = 27 cm.'}]},

{ id:'circles', name:'Circles', title:'Circles and parts of circles',
  blurb:'Find circumference and area, then use them for semicircles, quarter circles and joined shapes.',
  ideas:[
   ['The diameter is two radii','The radius goes from the centre to the edge. The diameter goes right across through the centre. Check which one the question gives you.'],
   ['Circumference = π × diameter','This is the distance around the circle. π is a little more than 3. The question tells you whether to use {22/7}, 3.14 or the calculator’s value.'],
   ['Area = π × radius × radius','This is the space inside, so it is in square units such as cm².'],
   ['A part of a circle has straight edges too','The perimeter of a semicircle is half the circumference plus the diameter. The perimeter of a quarter circle is a quarter of the circumference plus two radii.']],
  examples:[
   {q:'A circle has a radius of 7 cm. Find its circumference and its area. Take π = {22/7}.',
    s:[['The diameter is 14 cm.','{22/7} × 14 = 44 cm'],['Use the radius for the area.','{22/7} × 7 × 7 = 154 cm²']], a:'Circumference 44 cm, area 154 cm²'},
   {q:'Find the perimeter of a semicircle with a diameter of 20 cm. Take π = 3.14.',
    s:[['Find the curved edge.','{1/2} × 3.14 × 20 = 31.4 cm'],['Add the straight edge.','31.4 + 20 = 51.4 cm']], a:'51.4 cm'},
   {q:'A quarter circle of radius 14 cm is cut from a square of side 14 cm. What area of the square is left? Take π = {22/7}.',
    s:[['Find the area of the square.','14 × 14 = 196 cm²'],['Find the area of the quarter circle.','{1/4} × {22/7} × 14 × 14 = 154 cm²'],['Subtract.','196 − 154 = 42 cm²']], a:'42 cm²'}],
  mistakes:[['Using the diameter in the area formula','Halve the diameter first, then multiply radius by radius.'],['Leaving out the straight edges','Trace the whole outline with your finger before you add.'],['Using the wrong value of π','Copy the value given in the question into your first line.']],
  quiz:[
   {q:'A circle has a diameter of 14 cm. What is its circumference? Take π = {22/7}.',opts:['22 cm','154 cm','88 cm','44 cm'],a:3,why:'{22/7} × 14 = 44 cm.'},
   {q:'A circle has a radius of 5 cm. Find its area in cm². Take π = 3.14.',a:78.5,unit:'cm²',why:'3.14 × 5 × 5 = 78.5 cm².'},
   {q:'Find the perimeter of a quarter circle with a radius of 14 cm, in cm. Take π = {22/7}.',a:50,unit:'cm',why:'The curved edge is {1/4} × {22/7} × 28 = 22 cm. Add two radii: 22 + 14 + 14 = 50 cm.'},
   {q:'A round pond has a diameter of 20 m. What is the area of its surface? Take π = 3.14.',opts:['62.8 m²','314 m²','1256 m²','125.6 m²'],a:1,why:'The radius is 10 m. 3.14 × 10 × 10 = 314 m².'},
   {q:'The largest possible circle is cut from a square of side 20 cm. What area of the square is left, in cm²? Take π = 3.14.',a:86,unit:'cm²',why:'The square is 400 cm². The circle has a radius of 10 cm and an area of 314 cm². 400 − 314 = 86 cm².'},
   {q:'A wheel has a diameter of 70 cm. How far does it roll in 50 full turns, in metres? Take π = {22/7}.',a:110,unit:'m',why:'One turn is {22/7} × 70 = 220 cm. 50 turns is 11 000 cm, which is 110 m.'}]}
];

// Integrated Programme, Year 1 Maths. Same format as content.mjs, plus x^2 or x^(m + n) for powers.
export const lessons = [
{ id:'primes', title:'Primes, HCF and LCM',
  blurb:'Break numbers into primes, then use the powers to find HCF, LCM, squares and cubes.',
  ideas:[
   ['A prime has exactly two factors','2, 3, 5, 7 and 11 are primes. 1 is not a prime because it has only one factor. To test 97, try only the primes up to its square root: 2, 3, 5 and 7.'],
   ['Every whole number above 1 is built from primes','Divide by primes until you reach 1. 72 = 2 × 2 × 2 × 3 × 3, which is written 2^3 × 3^2.'],
   ['HCF takes the lowest powers, LCM the highest','For the HCF, use only the primes that both numbers share, each with its lower power. For the LCM, use every prime that appears, each with its higher power.'],
   ['Powers show squares and cubes','In a perfect square, every prime has an even power. In a perfect cube, every power is a multiple of 3. 2^6 × 5^2 is a square because both powers are even.']],
  examples:[
   {q:'Write 360 as a product of its prime factors.',
    s:[['Divide by 2 until you cannot.','360 → 180 → 90 → 45'],['Divide by 3, then by 5.','45 → 15 → 5 → 1'],['Count each prime.','Three 2s, two 3s and one 5']], a:'2^3 × 3^2 × 5'},
   {q:'Find the HCF and the LCM of 84 and 120.',
    s:[['Write each number in primes.','84 = 2^2 × 3 × 7 and 120 = 2^3 × 3 × 5'],['HCF: shared primes, lower powers.','2^2 × 3 = 12'],['LCM: all the primes, higher powers.','2^3 × 3 × 5 × 7 = 840']], a:'HCF 12, LCM 840'},
   {q:'Find the smallest whole number k that makes 540k a perfect square.',
    s:[['Write 540 in primes.','540 = 2^2 × 3^3 × 5'],['Find the odd powers.','3 has power 3 and 5 has power 1'],['Multiply by one more 3 and one more 5.','k = 3 × 5 = 15'],['Check.','540 × 15 = 8100 = 90^2']], a:'k = 15'}],
  mistakes:[['Mixing up HCF and LCM','The HCF divides into both numbers, so it is never bigger than the smaller one. The LCM is never smaller than the bigger one.'],['Leaving out a prime in the LCM','A prime that appears in only one of the numbers still belongs in the LCM.'],['Calling 51, 57 or 91 a prime','51 = 3 × 17, 57 = 3 × 19 and 91 = 7 × 13.']],
  quiz:[
   {q:'Which of these numbers is a prime?',opts:['39','87','61','91'],a:2,why:'39 = 3 × 13, 87 = 3 × 29 and 91 = 7 × 13. 61 cannot be divided by 2, 3, 5 or 7.'},
   {q:'Write 504 as a product of its prime factors.',opts:['2^3 × 3^2 × 7','2^2 × 3^2 × 7','2^3 × 3 × 7','2^3 × 3^3 × 7'],a:0,why:'504 ÷ 8 = 63 and 63 = 9 × 7. So 504 = 2^3 × 3^2 × 7.'},
   {q:'Find the HCF of 2^4 × 3^2 × 5 and 2^3 × 3^3 × 7.',a:72,why:'Both share 2 and 3. The lower powers are 2^3 and 3^2, and 8 × 9 = 72.'},
   {q:'Find the LCM of 18, 24 and 60.',a:360,why:'18 = 2 × 3^2, 24 = 2^3 × 3 and 60 = 2^2 × 3 × 5. Take the highest powers: 2^3 × 3^2 × 5 = 360.'},
   {q:'Find the smallest whole number k that makes 72k a perfect cube.',a:3,why:'72 = 2^3 × 3^2. The 3 needs one more to reach power 3, so k = 3. 72 × 3 = 216 = 6^3.'},
   {q:'Three lights flash every 28, 42 and 63 seconds. They have just flashed together. How many more times will they flash together in the next hour?',a:14,unit:'times',why:'The LCM of 28, 42 and 63 is 2^2 × 3^2 × 7 = 252, so they flash together every 252 seconds. 3600 ÷ 252 is a little more than 14.'}]},

{ id:'negatives', title:'Working with negative numbers',
  blurb:'Add, subtract, multiply and divide with negatives, and keep powers and brackets straight.',
  ideas:[
   ['Further left is smaller','On a number line, −7 is to the left of −3, so −7 < −3. A bigger digit after the minus sign means a smaller number.'],
   ['Subtracting a negative moves right','Adding −3 is the same as subtracting 3. Subtracting −3 is the same as adding 3, so 4 − (−3) = 4 + 3 = 7.'],
   ['Same signs give a positive','For × and ÷, two numbers with the same sign give a positive answer. Two numbers with different signs give a negative answer. (−6) × (−2) = 12 and (−6) ÷ 2 = −3.'],
   ['Brackets decide what is squared','(−3)^2 means (−3) × (−3) = 9. −3^2 means the negative of 3^2, which is −9.']],
  examples:[
   {q:'Find −6 − (−10) + (−3).',
    s:[['Subtracting −10 is adding 10.','−6 + 10 = 4'],['Adding −3 is subtracting 3.','4 − 3 = 1']], a:'1'},
   {q:'Find (−2)^3 − 4 × (−5).',
    s:[['Do the power first.','(−2) × (−2) × (−2) = −8'],['Then multiply.','4 × (−5) = −20'],['Subtract −20.','−8 − (−20) = −8 + 20 = 12']], a:'12'},
   {q:'The temperature in a freezer room is −4°C. It falls by 3°C every hour for 5 hours, then rises by 12°C. What is the temperature now?',
    s:[['Find the total fall.','5 × 3 = 15'],['Take it off.','−4 − 15 = −19'],['Add the rise.','−19 + 12 = −7']], a:'−7°C'}],
  mistakes:[['Turning −7 − 5 into 2 or −2','Start at −7 and move 5 further left. You land on −12.'],['Using “two negatives make a positive” for adding','The rule is for × and ÷. −4 + (−6) is −10.'],['Working from left to right only','Do brackets, then powers, then × and ÷, then + and −.']],
  quiz:[
   {q:'Which of these numbers is the smallest?',opts:['−3','2','−8','0'],a:2,why:'−8 is furthest to the left on the number line.'},
   {q:'Find −7 + 12 − 9.',opts:['4','−4','−28','−10'],a:1,why:'−7 + 12 = 5, and 5 − 9 = −4.'},
   {q:'Find 5 − (−8).',a:13,why:'Subtracting −8 is the same as adding 8. 5 + 8 = 13.'},
   {q:'Find (−6) × (−4) ÷ (−3).',opts:['8','−2','2','−8'],a:3,why:'(−6) × (−4) = 24. Then 24 ÷ (−3) = −8.'},
   {q:'Find −5^2 + (−3)^2.',opts:['−16','34','−34','16'],a:0,why:'−5^2 = −25, because only the 5 is squared. (−3)^2 = 9. −25 + 9 = −16.'},
   {q:'A quiz gives 4 points for a right answer and −2 points for a wrong answer. Hana answered all 20 questions and scored 44 points. How many did Hana get right?',a:14,unit:'questions',why:'All 20 right would score 80. Each wrong answer costs 4 + 2 = 6 points compared with a right one. 80 − 44 = 36 and 36 ÷ 6 = 6 wrong, so 14 were right.'}]},

{ id:'expanding', title:'Expanding brackets',
  blurb:'Multiply out one or two brackets, collect like terms and substitute negative values.',
  ideas:[
   ['Multiply every term inside','3(2x − 5) means 3 groups of (2x − 5). Multiply both terms by 3 to get 6x − 15.'],
   ['A minus outside changes every sign','−2(x − 4) = −2x + 8, because (−2) × (−4) = +8.'],
   ['Two brackets make four products','Multiply each term in the first bracket by each term in the second. (x + 2)(x + 3) = x^2 + 3x + 2x + 6 = x^2 + 5x + 6.'],
   ['Put brackets around a negative value','To find x^2 − 3x when x = −2, write (−2)^2 − 3(−2) = 4 + 6 = 10.']],
  examples:[
   {q:'Expand and simplify 4(3a − 2) − 3(a − 5).',
    s:[['Expand the first bracket.','12a − 8'],['Expand the second. Watch the minus.','−3a + 15'],['Collect like terms.','12a − 3a − 8 + 15 = 9a + 7']], a:'9a + 7'},
   {q:'Expand and simplify (x + 4)(x − 2).',
    s:[['Multiply x by each term.','x^2 − 2x'],['Multiply 4 by each term.','4x − 8'],['Collect like terms.','x^2 + 2x − 8']], a:'x^2 + 2x − 8'},
   {q:'Find the value of 2p^2 − pq when p = −3 and q = 5.',
    s:[['Put in the values with brackets.','2(−3)^2 − (−3)(5)'],['Work out each part.','2 × 9 = 18 and (−3)(5) = −15'],['Subtract −15.','18 + 15 = 33']], a:'33'}],
  mistakes:[['Multiplying only the first term','3(2x − 5) is 6x − 15, not 6x − 5.'],['Losing the sign change','−3(a − 5) ends in +15, not −15.'],['Squaring before thinking','2p^2 means 2 × p^2. Square p first, then double.']],
  quiz:[
   {q:'Expand −3(2x − 7).',opts:['−6x − 21','−6x − 7','−6x + 21','6x − 21'],a:2,why:'(−3) × 2x = −6x and (−3) × (−7) = +21.'},
   {q:'Expand and simplify 5(y + 2) − 2(y − 4).',opts:['3y + 18','3y + 2','3y + 6','7y + 18'],a:0,why:'5y + 10 − 2y + 8 = 3y + 18.'},
   {q:'Find the value of x^2 − 4x when x = −3.',a:21,why:'(−3)^2 − 4(−3) = 9 + 12 = 21.'},
   {q:'Expand and simplify (x + 5)(x − 3).',opts:['x^2 − 15','x^2 + 2x − 15','x^2 + 8x − 15','x^2 − 2x − 15'],a:1,why:'x^2 − 3x + 5x − 15 = x^2 + 2x − 15.'},
   {q:'Find the value of a(b − a)^2 when a = 2 and b = −3.',a:50,why:'b − a = −3 − 2 = −5. (−5)^2 = 25, and 2 × 25 = 50.'},
   {q:'A card measures (x + 6) cm by (x + 2) cm. A square of side x cm is cut out of it. Find the area that is left when x = 7, in cm².',a:68,unit:'cm²',why:'(x + 6)(x + 2) − x^2 = x^2 + 8x + 12 − x^2 = 8x + 12. When x = 7, that is 56 + 12 = 68.'}]},

{ id:'indices', title:'Laws of indices',
  blurb:'Multiply, divide and raise powers by working with the small numbers.',
  ideas:[
   ['An index counts how many times to multiply','2^5 = 2 × 2 × 2 × 2 × 2 = 32. The base is 2 and the index is 5. The laws below work only when the bases are the same.'],
   ['Multiply powers by adding the indices','a^m × a^n = a^(m + n). For example, a^3 × a^2 is three a’s and two more, which makes a^5.'],
   ['Divide powers by subtracting the indices','a^m ÷ a^n = a^(m − n). For example, a^5 ÷ a^2 = a^3. When the indices are equal, a^0 = 1, as long as a is not 0.'],
   ['A power of a power multiplies the indices','(a^m)^n = a^(mn), so (a^3)^2 = a^6. A power outside a bracket applies to everything inside: (2a)^3 = 8a^3.']],
  examples:[
   {q:'Simplify 3x^4 × 5x^2.',
    s:[['Multiply the numbers.','3 × 5 = 15'],['Add the indices of x.','x^4 × x^2 = x^6']], a:'15x^6'},
   {q:'Simplify (2a^3)^4 ÷ 8a^5.',
    s:[['Raise both parts of the bracket to the power 4.','2^4 × a^12 = 16a^12'],['Divide the numbers.','16 ÷ 8 = 2'],['Subtract the indices of a.','a^12 ÷ a^5 = a^7']], a:'2a^7'},
   {q:'Given that 8 × 2^n = 4^5, find n.',
    s:[['Write everything as powers of 2.','8 = 2^3 and 4^5 = (2^2)^5 = 2^10'],['Add the indices on the left.','2^(3 + n) = 2^10'],['Compare the indices.','3 + n = 10, so n = 7']], a:'n = 7'}],
  mistakes:[['Multiplying the bases','5^4 × 5^3 is 5^7, not 25^7.'],['Adding powers as if they were multiplied','2^3 + 2^4 = 8 + 16 = 24. It is not 2^7.'],['Thinking a^0 is 0','a^3 ÷ a^3 is a number divided by itself, which is 1.']],
  quiz:[
   {q:'Write 5^4 × 5^3 as a single power.',opts:['5^12','25^7','5^7','25^12'],a:2,why:'The bases are the same, so add the indices. 4 + 3 = 7.'},
   {q:'Simplify y^9 ÷ y^3.',opts:['y^3','y^12','3','y^6'],a:3,why:'Subtract the indices. 9 − 3 = 6.'},
   {q:'Simplify (3x^2)^3.',opts:['27x^6','9x^6','27x^5','3x^6'],a:0,why:'3^3 = 27 and (x^2)^3 = x^6.'},
   {q:'Find the value of 7^0 + 2^5.',a:33,why:'7^0 = 1 and 2^5 = 32.'},
   {q:'Simplify 6a^5b^2 × 4ab^3 ÷ 8a^2b.',opts:['3a^3b^4','3a^4b^4','3a^4b^5','2a^4b^4'],a:1,why:'The numbers give 24 ÷ 8 = 3. For a, 5 + 1 − 2 = 4. For b, 2 + 3 − 1 = 4.'},
   {q:'Given that 9^n × 3 = 3^11, find n.',a:5,why:'9^n = (3^2)^n = 3^(2n). So 2n + 1 = 11, which gives n = 5.'}]},

{ id:'factorising', title:'Factorising and grouping',
  blurb:'Take out the common factor, then factorise four terms by grouping them in pairs.',
  ideas:[
   ['Factorising is expanding backwards','Expanding turns 6(2x + 3) into 12x + 18. Factorising turns 12x + 18 back into 6(2x + 3).'],
   ['Take out the highest common factor','Look at the numbers and the letters. In 12x^2 + 18x, the HCF is 6x, so 12x^2 + 18x = 6x(2x + 3).'],
   ['Group four terms in pairs','ax + ay + bx + by = a(x + y) + b(x + y). Both groups share (x + y), so the answer is (a + b)(x + y).'],
   ['Take out a negative to make brackets match','−4q + 6 = −2(2q − 3). Taking out −2 changes both signs inside the bracket.']],
  examples:[
   {q:'Factorise 15a^2b − 10ab completely.',
    s:[['Find the HCF of the numbers.','5'],['Find the letters that both terms share.','ab'],['Divide each term by 5ab.','15a^2b ÷ 5ab = 3a and 10ab ÷ 5ab = 2']], a:'5ab(3a − 2)'},
   {q:'Factorise 3x + 3y + kx + ky.',
    s:[['Group in pairs.','(3x + 3y) + (kx + ky)'],['Factorise each pair.','3(x + y) + k(x + y)'],['Take out the shared bracket.','(3 + k)(x + y)']], a:'(3 + k)(x + y)'},
   {q:'Factorise 6pq − 9p − 4q + 6.',
    s:[['Factorise the first pair.','3p(2q − 3)'],['Take −2 out of the second pair so the brackets match.','−2(2q − 3)'],['Take out the shared bracket.','(3p − 2)(2q − 3)'],['Check by expanding.','6pq − 9p − 4q + 6']], a:'(3p − 2)(2q − 3)'}],
  mistakes:[['Stopping too early','2(6x + 9) is not finished, because 6 and 9 still share a factor of 3.'],['Losing the 1','5a + 5 = 5(a + 1). When you take out the whole term, 1 is left behind.'],['Leaving an answer as two groups','3(x + y) + k(x + y) is still a sum. The last step is (3 + k)(x + y).']],
  quiz:[
   {q:'Factorise 8x + 20 completely.',opts:['4(2x + 5)','4(2x + 20)','8(x + 20)','4(x + 5)'],a:0,why:'The HCF of 8 and 20 is 4. 8x ÷ 4 = 2x and 20 ÷ 4 = 5.'},
   {q:'What is the highest common factor of 12a^2b and 18ab^2?',opts:['36a^2b^2','6','6ab','2ab'],a:2,why:'The HCF of 12 and 18 is 6. Both terms contain at least one a and one b.'},
   {q:'Factorise 14m^2 − 21m completely.',opts:['7m(2m − 21)','7(2m − 3)','7m(2m + 3)','7m(2m − 3)'],a:3,why:'The HCF is 7m. 14m^2 ÷ 7m = 2m and 21m ÷ 7m = 3.'},
   {q:'Use factorising to find 37 × 64 + 37 × 36.',a:3700,why:'37 × (64 + 36) = 37 × 100 = 3700.'},
   {q:'Factorise ab + 4a + 3b + 12.',opts:['(a + 4)(b + 3)','(a + 3)(b + 4)','(a + 12)(b + 1)','(a + 3)(b + 12)'],a:1,why:'a(b + 4) + 3(b + 4) = (a + 3)(b + 4).'},
   {q:'Given that x + y = 9 and ax + ay − 2x − 2y = 45, find a.',a:7,why:'a(x + y) − 2(x + y) = (a − 2)(x + y). So (a − 2) × 9 = 45, a − 2 = 5 and a = 7.'}]}
];

//same as if statement
const age = 20;
/* using conditional operator */
age >= 18 ? console.log('I like to drink wine') ://if part
console.log('I like to drink water');//else part

//example2
const drink = age >= 18 ? 'Wine 🍷' : 'Water 💧';
console.log(drink);

/* using if statement */
let drink2;
if (age >= 18) {
  drink2 = 'Wine 🍷';
} else {
  drink2 = 'Water 💧';
}
console.log(drink2);

//example3
console.log(`I like to drink ${age >= 18 ? 'Wine 🍷' : 'Water 💧'}`)

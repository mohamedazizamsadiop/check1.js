function reverseString(str) {
    return str.split('').reverse().join('');
}
console.log(reverseString("hello")); // Output: "olleh"


function countVowels(str) {
    return str.length;
}
console.log(countVowels("hello")); // Output: 5



function maj(s){
    return s.split('').map(c => c.charAt(0).toUpperCase() + c.slice(1)).join('');
}
console.log(maj("bonjour")); // Output: "Bonjour"

function factorial(n) {
    let x=1;
    for (let i = 1; i <= n; i++) {
        x = x * i;
    }
    return x;
}
function valuenm (tab){
  let min = tab [0];
  let max = tab [0];
  for (let i = 0; i < tab.length; i++)
    if (tab[i] < min){
       min = tab[i];
    }
    if (tab[i] > max) {
      max = tab[i]  
    }
}
return {min,max}

const nospace = (x) => {
    // return x.split(" ").join("") //
    return x.replaceAll(" ", "")
}

const divisor = (integer) => {
    const elments = Array.from( { length: integer - 1 } ,(value , index) => index +1) // returns array from 1 to integer -1
    const elmts = elments.filter( x =>( integer % x === 0)&&(x !==1)) // filters the elements that are divisors of integer
    return elmts.length !== 0 ? elmts: `${integer} is prime`
}

function sum(tab) {
  let sum = 0;
  for (let i = 0; i < tab.length; i++) {
    sum += tab[i];
  }
  return sum;
}

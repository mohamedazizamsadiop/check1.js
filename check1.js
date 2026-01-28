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
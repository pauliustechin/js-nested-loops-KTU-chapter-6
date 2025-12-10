// 1. Skaičių dalyba. Parašykite programą, kuri iš duoto skaičių intervalo [a;b] 
// imtų iš eilės po vieną skaičių ir surastų, kiek daliklių turi kiekvienas skaičius, 
// neskaitant vieneto ir paties skaičiaus. Pavyzdžiui, turime skaičių 6. 
// Jis be liekanos dalijasi iš 3 ir 2, t.y. jis dalijasi iš 2 skaičių.

"use strict";

const prompt = require("prompt-sync")();

const start = +prompt("Enter start? ");
const end = +prompt("Enter end? ");
const numArray = [];
let count = 0;


function remainderCount(start, end){
  for(let i = start; i <= end; i++){

    for(let j = 2; j < i; j++){
      if((j !== i) && (i % j === 0)){
        count++;
      }
    }

    numArray.push(
      {
      number: i,
      divisorCount: count
      }
    );
    count = 0;
  }
  console.log("Number: | DivisorCount:");
  for(let num of numArray){
    console.log(num.number + "       | " + num.divisorCount)
  }
}

remainderCount(start, end);


// 2. Uždavinių sprendimo varžybos. Mokiniai, ruošdamiesi matematikos egzaminui, 
// sugalvojo suorganizuoti savaitės trukmės uždavinių sprendimo varžybas. Visi mokiniai 
// sprendė skirtingus uždavinius. Reikia apskaičiuoti, kiek uždavinių išsprendė kiekvienas 
// mokinys per savaitę ir kiek uždavinių iš viso mokiniai išsprendė per savaitę.

// Duomenų failo Duomenys.txt pirmoje eilutėje įrašytas varžybose dalyvavusių mokinių skaičius n.
//  Tolesnėse eilutėse surašyti skaičiai tokia tvarka: pirmas skaičius d rodo, kelias dienas 
// mokinys sprendė uždavinius, o likusieji d skaičiai – kiek uždavinių išsprendė kiekvieną dieną. 
// Atsakymai turi būti surašyti į rezultatų failą Rezultatai.txt.

"use strict";

const fs = require("node:fs");
const dataFile = fs.readFileSync("../Duomenys_6_2.txt", "utf-8");
const data = dataFile.split("\r\n");

let myArray = [];

data.map((i) => {
  myArray.push(i.split(" "));
})

let sum = 0;
let sumTotal = 0;
const exerciseArray = [];

function getExerciseArray(array){
  myArray.map((arrObj, index) => {
      if (index > 0){
        for(let i = 1; i < arrObj.length; i++){
          sum += parseInt(arrObj[i]);
          sumTotal += parseInt(arrObj[i]);
        }
        exerciseArray.push(sum);
        sum = 0;
      }
  });
  return exerciseArray;
}

let count = 0;
let content;

function writeAFile(){

  const array = getExerciseArray(myArray);

  for(let res of array){
        count++;
        content = (`Student number ${count} solved ${res} exercises.\n`);
        fs.appendFile("../Rezultatai_6_2.txt", content, err => {
          if (err) {
            console.error(err);
          }
        });

        if(count === array.length){
          content = (`All students has solved ${sumTotal} exercises.\n`);
          fs.appendFile("../Rezultatai_6_2.txt", content, err => {
            if (err) {
              console.error(err);
            }
          });
        }
  }

  console.log("File was written!");
}

writeAFile(exerciseArray);

// Primityviai failų skaitymas ir įrašymas.
// Su async/await reikėtų jau kažkaip sužaisti.

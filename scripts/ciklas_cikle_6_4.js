// 4. Kauliukai. n draugų sugalvojo pažaisti kauliukais. Kiekvienas žaidėjas meta kauliuką 
// vieną kartą, jei iškritęs akučių skaičius yra lyginis, jis ridena dar kartą, taip ridendamas,
// kol iškrenta nelyginis akučių skaičius. Surinkti taškai sumuojasi. Parašykite programą, 
// skaičiuojančią, kuris žaidėjas surinko daugiausia taškų.

// Pirmoje duomenų failo Duomenys.txt eilutėje pateikiamas žaidėjų skaičius n. Tolesnėse n eilučių
// pateikiamas kauliukų metimų skaičius ir ridenant kauliuką atsivertę akučių skaičiai.

"use strict";

const fs = require("node:fs");
const dataFile = fs.readFileSync("../Duomenys_6_4.txt", "utf-8");
const rawData = dataFile.split("\r\n");

const data = [];

rawData.map((i) => {
  data.push(i.split(" "));
})


function findWinnder(data){

  let max = 0;
  let player;

  data.forEach((arrObj, index) => {

    let totalSum = 0;

    if(index > 0){
      arrObj.forEach((numofEyes, index2) => {  
        if(index2 > 0){
          totalSum += parseInt(numofEyes);
        }
      });
    }

    if((totalSum > max) && (index > 0)){
        max = totalSum;
        player = index;
      }
  });

  console.log(`Player number ${player} won with total of ${max} points.`);
}

findWinnder(data);


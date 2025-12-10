// 5. Beveik tobulieji skaičiai. Tobuluoju skaičiumi vadinamas toks skaičius, kurio daliklių,
// mažesnių už patį skaičių, suma lygi jam pačiam. Pvz.: toks yra 6, nes 1+2+3=6. (Skaičius 6
// be liekanos dalijasi iš 1, 2 ir 3). Tokių skaičių nėra daug. Vien intervale [1;10000] tokių
// skaičių tėra 4. Jūsų užduotis - parašyti programą, kuri intervale [a;b] rastų tobuluosius 
// skaičius tam tikru tikslumu c. Tokiu atveju tobuluoju bus laikomas toks skaičius s, kurio
// daliklių, mažesnių už jį patį, suma bus intervale [s-c;s+c]. Pradiniai duomenys, intervalo
// rėžiai a ir b bei tikslumas c, įrašyti tekstiniame faile Duomenys.txt. Rezultatai spausdinami
// tekstiniame faile Rezultatai.txt. Jūsų programa papildomai turi:

// ● išspausdinti, kiek pirminių skaičių (tokių, kurie turi tik du daliklius: 1 ir save patį) yra intervale [a;b];
// ● patikrinti intervalo rėžius (a negali būti daugiau už b). Tokiu atveju - programa nevykdoma;
// ● spausdinant prie kiekvieno skaičiaus nurodyti jo daliklių kiekį ir tikruosius tobuluosius skaičius pažymėti dviem žvaigždutėm (**) .

"use strict";

const fs = require("node:fs");
const dataFile = fs.readFileSync("../Duomenys_6_5.txt", "utf-8");
const rawData = dataFile.split("\r\n");

let data = [];

rawData.map((i) => {
  data = (i.split(" "));
})

const start = parseInt(data[0]);
const end = parseInt(data[1]);
const precision = parseInt(data[2]);
let primeCount = 0;

const perfectNumbersArray = [];

function perfectNumbers(start, end, precision){

  

  for(let i = start; i <= end; i++){

    let sum = 0;
    let count = 0;
    

    for(let j = 1; j < i; j++){

      if(i % j === 0){
        count++;
        sum += j;
      }
    }

    if(sum === i){
      perfectNumbersArray.push([`${i}**`, sum, count]);
    }
    else if((sum >= (i-precision)) && (sum <= (i+precision))){
      perfectNumbersArray.push([`${i}*`, sum, count]);
    }

    if(count === 1){
      primeCount++;
    }
  }
}

function printResults(){
  perfectNumbersArray.forEach((arrObj) => {
    console.log(`${arrObj[0]}; Suma: (${arrObj[1]}); Daliklių skaičius: ${arrObj[2]}`);
  });
  console.log(`Count of prime numbers in interval: ${primeCount}`);
}


try{
  if(start > end){
    throw new Error("Start of the range, can't be lower than end.")
  }
  else{
    perfectNumbers(start, end, precision);
    printResults();
  }
}
catch(Error){
  console.error(Error.message);
}
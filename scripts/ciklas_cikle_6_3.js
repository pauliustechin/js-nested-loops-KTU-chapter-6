// 3. Automobilių lenktynės.Vyksta žiedinės automobilių lenktynės. Reikia išsiaiškinti
// santykinai mažiausiai degalų sunaudojusį sportininką (sunaudotų degalų kiekis / nuvažiuotų 
// ratų kiekis). Duomenys apie lenktynes įrašyti tekstiniame faile Duomenys.txt. Pirmoje 
// eilutėje įrašytas lenktynininkų skaičius n. Tolesnėse n failo eilučių įrašytas sportininko 
// numeris, jo nuvažiuotų ratų skaičius ir išvardyta, kiek kiekviename rate jis sunaudojo degalų.

// Parašykite programą, randančią, kuris lenktynininkas sunaudojo mažiausiai degalų.
// Pavyzdžiai:

"use strict";

const fs = require("node:fs");
const dataFile = fs.readFileSync("../Duomenys_6_3.txt", "utf-8");
const rawData = dataFile.split("\r\n");

const data = [];

rawData.map((i) => {
  data.push(i.split(" "));
})


function getFuelConsumption(data){

  let minFuelConsumption = 0;
  let racerNumber = 0;

  // forEach kaip ir gaunasi ciklas cikle:)
  data.forEach((arrObj, index) => {

    let fuelConsumption = 0;
    let laps = arrObj[1];

    if(index > 0){
      arrObj.forEach((consumption, index2) => {  
        if(index2 > 1){
          fuelConsumption += parseInt(consumption);
        }
      });
    }
    
    fuelConsumption = (fuelConsumption / laps)

    if(index === 1){
      minFuelConsumption = fuelConsumption;
      // Tuo atveju, jei lenktyninku numeriai eina ne is eiles.
      // Siaip butu galima racerNumber prilyginti index.
      racerNumber = arrObj[0];
    }
    else if(minFuelConsumption > fuelConsumption){
      racerNumber = arrObj[0];
    }
  });

  console.log(`Racer number ${racerNumber} has reached the lowest fuel consumption.`);
}

getFuelConsumption(data);


const { numNeighbours } = require("./assignment2");

const country = 'Viet Namn';
let continent="Chau A";
let popolation=7;
let isIsland = false;
const language = "Tieng Viet";

console.log(country,continent,popolation);
console.log(typeof isIsland);
console.log(language);

// function test(){
//     {
//         var x = 10;
//         let y = 20;
//     }
//     console.log(x); //output : 10 
//     console.log(y); //error
// }
// test();

var chia = popolation/2;
console.log("so dan so sau chia doi" + ": "+ chia);
console.log(chia++);
const phanLan = 6;
console.log(popolation < phanLan); //output : false
var TB = 33;
console.log(popolation < TB);
const description = country +' is in '+ continent+', and its '+ popolation +' million people speak '+language;
console.log(description);

let massMark = 78, heightMark = 1.69;
let massJohn = 92, heightJohn = 1.95;
const BMIMark = massMark / heightMark ** 2;
const BMIJohn = massJohn / heightJohn ** 2;
markHigherBMI = BMIMark > BMIJohn; 
console.log("Chieu cao/ Can nang cua Mark " + massMark + "/ " + heightMark);
console.log("Chieu cao/ Can nang cua John " + massJohn + "/ " + heightJohn);
console.log("BMI cua Mark : " + BMIMark );
console.log("BMI cua John : "+ BMIJohn);
console.log(markHigherBMI);

console.log(`Chieu cao/ Can nang cua Mark ${massMark} / ${heightMark}`);
const lu ="trinhlu" + massMark +":" + BMIMark + "!";
const lu2 =`trinhlu ${massMark} : ${BMIMark} !`;
console.log(lu,lu2);
if (numNeighbours > 1) {
    console.log('More than 1 border');
} else {
    console.log('No borders');
}


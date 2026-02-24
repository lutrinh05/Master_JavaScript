//bai 17 : decision if/else statement
var country = 'Viet Namn';
let continent="Chau A";
var popolation=7;
let isIsland = false;
const language = "Tieng Viet";

// if(popolation>33){
//     console.log(`${country} popolation is 22 million below average`);
// }else{
//     console.log(`${country} co dan so be hon 33 trieu`);
// }

// //Bai 22 : equality operators == 1vs ===
// const numNeighbours = Number(prompt('How many neighbour countries does your contry have?'));
// if(numNeighbours === 1){
//     console.log('Only 1 borde1r !');
// }else if(numNeighbours>1){
//     console.log('More than 1 border');
// }else{
//     console.log('No border!');
// }

//Bai 33 : Function
function describeCountry(country, population, capitalCity) {
    return `${country} has ${population} million people and its capital city is ${capitalCity}`;
  }
  
  const descPortugal = describeCountry('Portugal', 10, 'Lisbon');
  const descGermany = describeCountry('Germany', 83, 'Berlin');
  const descFinland = describeCountry('Finland', 6, 'Helsinki');
  
  console.log(descPortugal +'\n'+ descGermany +"\n" + descFinland);

//Bai 34 

function percentage0fWorld1(population){
    return (population * 100) / 7900 ;
}
console.log(percentage0fWorld1('7'));
console.log(percentage0fWorld1('1440'));

//Bai 36 : function calling other function 
rieng = fruit =>fruit * 4;
// function rieng(fruit){
//   return fruit*4;
// }
function chung(apple,orange){
  const mot= rieng(apple);
  const hai= rieng(orange);
  const juice=`toi co ${mot} táo và ${hai} cam heheh`;
  return juice

}
console.log(chung(2,3));

function describePopulation(country,population) {
  const lu1= percentage0fWorld1(population);
  const lu2=`${country} has ${popolation} million people , which is about ${lu1} of the world`;
  return lu2;
}
console.log(describePopulation(country,popolation));


calcAverage= (a,b,c)=>(a+b+c)/3;
const scoreDolphins = calcAverage(44,23,7);
const scoreKoalas = calcAverage(65,54,49);

function checkWinner(avgDolphins,avgKoalas){
    if(avgDolphins*2 <avgKoalas){
        console.log("Koalas win");
    }else if (avgKoalas*2<avgDolphins){
        console.log("Dolphins win");
    }else{
        console.log("No team wins!");
    }
}
console.log(checkWinner(scoreDolphins,scoreKoalas));
//Bai 39: array 
var populations =[5,27,29,11];
var percentages =[
  percentage0fWorld1(populations[0]),
  percentage0fWorld1(populations[1]),
  percentage0fWorld1(populations[2]),
  percentage0fWorld1(populations[3])
]
console.log(percentages);
/*Create an array containing all the neighbouring countries of a country of your choice. Choose a country which has at least 2 or 3 neighbours. Store the array into a variable called neighbours.
At some point, a new country called 'Utopia' is created in the neighbourhood of your selected country, so add it to the end of the neighbours array.
Unfortunately, after some time the new country is dissolved, so remove it from the end of the array.
If the neighbours array does not include the country 'Germany', log to the console: 'Probably not a central european country :D'.
Change the name of one of your neighbouring countries. To do that, find the index of the country in the neighbours array, and then use that index to change the array at that index position. For example, you can search for 'Sweden' in the array, and then replace it with 'Republic of Sweden'.*/

var neighbours =['Viet Nam', 'Janpan','Çhinee','Çampodia'];
console.log(neighbours);
console.log(neighbours.push('Utopia'));
console.log(neighbours.pop('Utopia'));
if(!neighbours.includes('Germany')){
  console.log('Probably not a central european country :D');
}
neighbours[neighbours.indexOf('Sweden')] = 'Republic of Sweden;';
console.log(neighbours);

//Bai 48 : Looping backwards and loops in loops
/*Store this array of arrays into a variable called listOfNeighbours:
[['Canada', 'Mexico'], ['Spain'], ['Norway', 'Sweden', 'Russia']];
Log only the neighbouring countries to the console, one by one, not the entire arrays. Log a string like 'Neighbour: Canada' for each country.
You will need a loop inside a loop for this. This is actually a bit tricky, so don't worry if it's too difficult for you! But you can still try to figure this out anyway 😉*/

list0fNeighbours=[['Canada','Mexico'],['Spain'],['Norway','Sweden','Russia']];
for(let i=list0fNeighbours.length-1; i<=0;i++){
  console.log(`Neighbour: ${i}`);
}
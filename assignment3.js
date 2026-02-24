//Bai 48 : Looping backwards and loops in loops
/*Store this array of arrays into a variable called listOfNeighbours:
[['Canada', 'Mexico'], ['Spain'], ['Norway', 'Sweden', 'Russia']];
Log only the neighbouring countries to the console, one by one, not the entire arrays. Log a string like 'Neighbour: Canada' for each country.
You will need a loop inside a loop for this. This is actually a bit tricky, so don't worry if it's too difficult for you! But you can still try to figure this out anyway 😉*/

// list0fNeighbours=[['Canada','Mexico'],['Spain'],['Norway','Sweden','Russia']];
// for(let i=0 ; i<=list0fNeighbours.length;i++){
//   for(let j=0;j<=list0fNeighbours[i].length;j++){
//   console.log(`Neighbour: ${list0fNeighbours[i][j]}`);
//   }
// }

/**CHALLENGE #4
Let's improve Steven's tip calculator even more, this time using loops!
Your tasks:
Create an array called bills containing all 10 test bill values.
Create empty arrays for the tips and the totals (tips and totals)
Use the calcTip function we wrote before (included in the starter code) to calculate tips and total values (bill + tip) for every bill value in the bills array. Use a for loop to perform the 10 calculations!

TEST DATA: 22, 295, 176, 440, 37, 105, 10, 1100, 86, and 52 */

const calcTip = function (bills) {
  return bills >= 50 && bills <= 300 ? bills * 0.15 : bills * 0.2;
};
const bills = [22, 295, 176, 440, 37, 105, 10, 1100, 86, 52];
const tips = [];
for(let i=0;i<bills.length;i++){
  const tip=calcTip(bills[i]);
  tips.push(tip);//nhet vao array , pop lay ra 
  console.log(`bill= ${bills[i]}, tip = ${tip} , total = ${bills[i]+tip}`);
}
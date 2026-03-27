// Working with Objects and Loops!!!

// Goal 1: Loop through the following array and calculate the total score.
// Follow Up: Print your result to the console using string interpolation for clarity.

const games = [
  { name: "Game 1", score: 5 },
  { name: "Game 2", score: 8 },
  { name: "Game 3", score: 2 },
  { name: "Game 4", score: 10 },
];

for (let game of games)
    
const addinggames = games.map( n => + n.score)
console.log(addinggames)
// Goal 2: Create another loop that only calculates total of scores greater than 5

let totalScoreAbove5 = 0;
for(let game of games){
    if (game.score > 5){
        totalScoreAbove5 +=game.score
    }
}

// Follow Up: Print your result to the console using string interpolation for clarity.

//  Goal 3: Find the game with the highest score.
// Follow Up: Print your result to the console using string interpolation for clarity.

// 🌟🌟 Bonus: Print out EACH game that scored above 'average'

let game = {
    secretNumber: Math.floor(Math.random() * 10) + 1,
    maxGuesses: 4,
    currentGuesses: 0,
};
function playTheGame() {
    let userNumber = window.prompt("What's the lucky number 1-10")
    let result = makeGuess(userNumber)
    alert(result)
    

}

function makeGuess(guess) {
    if (game.currentGuesses >= game.maxGuesses) {
        return "No more guesses left! Game over.";
    }

    game.currentGuesses++;

    if (guess === game.secretNumber) {
        return "Congratulations! You guessed the secret number.";
    } else if (guess > game.secretNumber) {
        return "Too high! Try again.";
    } else {
        return "Too low! Try again.";
    }
}
let startBtn = document.getElementById('games')
startBtn.addEventListener('click', playTheGame)



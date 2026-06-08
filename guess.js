const answer = 7;

let guess = Number(prompt("Guess a number between 1 and 10:"));

if (guess === answer) {
    console.log("🎉 Correct!");
} else if (guess < answer) {
    console.log("Too low!");
} else {
    console.log("Too high!");
}
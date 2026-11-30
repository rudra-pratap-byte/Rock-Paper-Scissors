const currentScore = localStorage.getItem('score');
let isAutoPlay = false;

const score = (currentScore) ? JSON.parse(currentScore) : {
  wins: 0,
  losses: 0,
  Ties: 0
}

document.querySelector(".score").innerHTML = "Wins: " + score.wins + ",  Losses: " + score.losses + ",  Ties: " + score.Ties + ".";

document.querySelector(".js-rock-button").addEventListener("click", ()=>{
    playGame("rock");
} );

document.querySelector(".js-paper-button").addEventListener("click", ()=>{
    playGame("paper");
} );

document.querySelector(".js-scissors-button").addEventListener("click", ()=>{
    playGame("scissors");
} );

document.querySelector(".autoplay-button").addEventListener("click", ()=>{
    autoPlay();
});

document.querySelector(".reset-button").addEventListener("click", ()=>{
    resetGame();
});

document.body.addEventListener("keydown", (event) => {
    if(event.key === "r"){
        playGame("rock");
    }
    else if(event.key === "p"){
        playGame("paper");
    }
    else if(event.key === "s"){
        playGame("scissors");
    }
});

function playGame(userChoice){
    const computerChoice = getComputerChoice();

    const resultElement = document.querySelector(".result");

    if(userChoice === computerChoice){
        resultElement.classList.add("result-html");
        resultElement.innerHTML = "Tie!";
        document.querySelector(".result-insight").innerHTML = `You <img class="emoji" src="images/${userChoice}-emoji.png" alt="${userChoice}">  <img class="emoji" src="images/${computerChoice}-emoji.png" alt="${computerChoice}"> Computer`;
        score.Ties++;
    }
    else if((userChoice === "rock" && computerChoice === "scissors") ||
            (userChoice === "paper" && computerChoice === "rock") ||
            (userChoice === "scissors" && computerChoice === "paper")){
               score.wins++;
        resultElement.classList.add("result-html");
        resultElement.innerHTML = "You win! ";
        document.querySelector(".result-insight").innerHTML = `You <img class="emoji" src="images/${userChoice}-emoji.png" alt="${userChoice}">  <img class="emoji" src="images/${computerChoice}-emoji.png" alt="${computerChoice}"> Computer`;
        document.querySelector(".score").innerHTML = "Wins: " + score.wins + ",  Losses: " + score.losses + ",  Ties: " + score.Ties + ".";
    }
    else {
        score.losses++;
        resultElement.classList.add("result-html");
        resultElement.innerHTML = "You lose! ";
        document.querySelector(".result-insight").innerHTML = `You <img class="emoji" src="images/${userChoice}-emoji.png" alt="${userChoice}">  <img class="emoji" src="images/${computerChoice}-emoji.png" alt="${computerChoice}"> Computer`;
        document.querySelector(".score").innerHTML = "Wins: " + score.wins + ",  Losses: " + score.losses + ",  Ties: " + score.Ties + ".";
    }
    localStorage.setItem('score', JSON.stringify(score));
}

function getComputerChoice(){
   const chosenNumber = Math.random();
   if (chosenNumber < 0.33) {
       return "rock";
   } else if (chosenNumber < 0.66) {
       return "paper";
   } else {
       return "scissors";
   }
}

let intervalId;

function autoPlay(){
    if(!isAutoPlay){
        isAutoPlay = true;
        document.querySelector(".autoplay-button").innerHTML = "Stop";
        intervalId =  setInterval(()=>{
            const userChoice = getComputerChoice();
            playGame(userChoice);
        },1000)
    }
    else{
       isAutoPlay = false;
       document.querySelector(".autoplay-button").innerHTML = "Auto Play";
       clearInterval(intervalId);
    }
}

function resetScore() {
    score.wins = 0;
    score.losses = 0;
    score.Ties = 0;
}

function resetGame() {
    resetScore();
    document.querySelector(".score").innerHTML = "Wins: " + score.wins + ",  Losses: " + score.losses + ",  Ties: " + score.Ties + ".";
    localStorage.removeItem('score');
}
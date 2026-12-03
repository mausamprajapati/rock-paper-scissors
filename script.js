let computerScore = 0;
let humanScore = 0;
let tieScore = 0;

function getComputerChoice() {
  const computerSelection = Math.floor(Math.random() * 3);
  if (computerSelection === 0) {
    return "rock";
  } else if (computerSelection === 1) {
    return "paper";
  } else {
    return "scissors";
  }
}

function getHumanChoice() {
  return prompt("Choose rock, paper, or scissors?").toLowerCase();
}

function playRound(humanChoice, computerChoice) {
  if (humanChoice === computerChoice) {
    tieScore++;
    return `Tie you both have ${humanChoice}`;
  } else if (humanChoice === "rock" && computerChoice === "scissors") {
    humanScore++;
    return "You win! Rock beats Scissors";
  } else if (humanChoice === "paper" && computerChoice === "rock") {
    humanScore++;
    return "You win! Paper beats Rock";
  } else if (humanChoice === "scissors" && computerChoice === "paper") {
    humanScore++;
    return "You win! Scissors beats Paper";
  } else if (computerChoice === "rock" && humanChoice === "scissors") {
    computerScore++;
    return "You lose! Rock beats Scissors";
  } else if (computerChoice === "paper" && humanChoice === "rock") {
    computerScore++;
    return "You lose! Paper beats Rock";
  } else {
    computerScore++;
    return "You lose! Scissors beats Paper";
  }
}

function playGame() {
  let humanSelection = getHumanChoice();
  let computerSelection = getComputerChoice();
  console.log(playRound(humanSelection, computerSelection));

  humanSelection = getHumanChoice();
  computerSelection = getComputerChoice();
  console.log(playRound(humanSelection, computerSelection));

  humanSelection = getHumanChoice();
  computerSelection = getComputerChoice();
  console.log(playRound(humanSelection, computerSelection));

  humanSelection = getHumanChoice();
  computerSelection = getComputerChoice();
  console.log(playRound(humanSelection, computerSelection));

  humanSelection = getHumanChoice();
  computerSelection = getComputerChoice();
  console.log(playRound(humanSelection, computerSelection));

  if (humanScore === computerScore) {
    return `Tie your score: ${humanScore} and computer score: ${computerScore} Tie: ${tieScore}`;
  } else if (humanScore > computerScore) {
    return `You are the Winner! -- your score: ${humanScore} and computer score: ${computerScore} Tie: ${tieScore}`;
  } else {
    return `Computer is the Winner! -- your score: ${humanScore} and computer score: ${computerScore} Tie: ${tieScore}`;
  }
}

console.log(playGame());

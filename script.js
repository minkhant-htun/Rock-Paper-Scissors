playGame();

function getComputerChoice() {
    let swapString = Math.floor(Math.random() * 3);
    if (swapString == 0) {
        let result = "ROCK"
        return result;
    } else if (swapString == 1)
    {
        let result = "PAPER"
        return result;        
    }else if (swapString == 2) 
    {
        let result = "SCISSOR"
        return result;
    }
}

function getHumanChoice() {
    let result = prompt("What is your choice? ")
    return result;
}

function playGame() {
                let humanScore = 0;
                let computerScore = 0;

            function playRound(humanChoice, computerChoice) {
                let humanInput = humanChoice.toLowerCase();
                let computerInput = computerChoice.toLowerCase();

                if(humanInput == computerInput) {
                console.log("You are tie!");
                }else if(humanInput == "rock" && computerInput == "paper") {
                computerScore++
                console.log(`You lose. ${computerInput} beats ${humanInput} Now the score is Human: ${humanScore} vs Computer: ${computerScore}`);
                }else if(humanInput == "rock" && computerInput == "scissor") {
                humanScore++
                console.log(`You Win. ${humanInput} beats ${computerInput} Now the score is Human: ${humanScore} vs Computer: ${computerScore}`);
                }else if(humanInput == "paper" && computerInput == "rock") {
                humanScore++
                console.log(`You win. ${humanInput} beats ${computerInput} Now the score is Human: ${humanScore} vs Computer: ${computerScore}`);
                }else if(humanInput == "paper" && computerInput == "scissor") {
                computerScore++
                console.log(`You lose. ${computerInput} beats ${humanInput} Now the score is Human: ${humanScore} vs Computer: ${computerScore}`);
                }else if(humanInput == "scissor" && computerInput == "rock") {
                computerScore++
                console.log(`You lose. ${computerInput} beats ${humanInput} Now the score is Human: ${humanScore} vs Computer: ${computerScore}`);
                }else if(humanInput == "scissor" && computerInput == "paper") {
                humanScore++
                console.log(`You win. ${humanInput} beats ${computerInput} Now the score is Human: ${humanScore} vs Computer: ${computerScore}`);
        }
    }

    console.log("Round One");
    const humanSelection1 = getHumanChoice();
    const computerSelection1 = getComputerChoice();
    playRound(humanSelection1, computerSelection1);

    console.log("Round Two");
    const humanSelection2 = getHumanChoice();
    const computerSelection2 = getComputerChoice();
    playRound(humanSelection2, computerSelection2);

    console.log("Round Three");
    const humanSelection3 = getHumanChoice();
    const computerSelection3 = getComputerChoice();
    playRound(humanSelection3, computerSelection3);

    console.log("Round Four");
    const humanSelection4 = getHumanChoice();
    const computerSelection4 = getComputerChoice();
    playRound(humanSelection4, computerSelection4);

    console.log("Round Five");
    const humanSelection5 = getHumanChoice();
    const computerSelection5 = getComputerChoice();
    playRound(humanSelection5, computerSelection5);
}


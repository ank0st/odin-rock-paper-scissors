
function playGame(){
    let humanScore = 0;
    let computerScore = 0;

    function getComputerChoice(){
        let randomNum = Math.floor(Math.random()*3)+1;

        if(randomNum==1){
            return "rock";
        }
        if(randomNum==2){
            return "paper";
        }
        return "scissors";
    }

    function playRound(humanChoice, computerChoice){
        if(humanChoice=="rock"){
            if(computerChoice=="rock"){
                return "Computer chose Rock. It's a tie!";
            }else if(computerChoice=="paper"){
                computerScore+=1;
                return "Computer chose Paper. You Lose!";
            }else if(computerChoice=="scissors"){
                humanScore+=1;
                return "Computer chose Scissors. You Win!";
            }
        }
        if(humanChoice=="paper"){
            if(computerChoice=="rock"){
                humanScore+=1;
                return "Computer chose Rock. You Win!";
            }else if(computerChoice=="paper"){
                return "Computer chose Paper. It's a tie!";
            }else if(computerChoice=="scissors"){
                computerScore+=1;
                return "Computer chose Scissors. You Lose!";
            }
        }
        if(humanChoice=="scissors"){
            if(computerChoice=="rock"){
                computerScore+=1;
                return "Computer chose Rock. You Lose!";
            }else if(computerChoice=="paper"){
                humanScore+=1;
                return "Computer chose Paper. You Win!";
            }else if(computerChoice=="scissors"){
                return "Computer chose Scissors. It's a tie!";
            }
        }
        return "Invalid";
    }
    
    const rockBtn = document.querySelector("#rock-button");
    rockBtn.addEventListener("click", () => {
        processMove("rock");
    })

    const paperBtn = document.querySelector("#paper-button");
    paperBtn.addEventListener("click", () => {
        processMove("paper");
    })

    const scissorsBtn = document.querySelector("#scissors-button");
    scissorsBtn.addEventListener("click", () => {
        processMove("scissors");
    })

    const humanScoreLabel = document.querySelector("#human-score");
    const computerScoreLabel = document.querySelector("#computer-score");
    const outputLabel = document.querySelector(".output-label")
    function processMove(humanChoice){
        outputLabel.textContent = playRound(humanChoice, getComputerChoice());
        humanScoreLabel.textContent = humanScore;
        computerScoreLabel.textContent = computerScore;
        if(humanScore==5){
            endGame(true);
        }
        if(computerScore==5){
            endGame(false);
        }
    }

    const placeholderDiv = document.querySelector("#result-placeholder")
    function endGame(isWinner){
        const header1 = document.createElement("h1");
        if(isWinner){
            header1.setAttribute("style", "color: green; font-size: 80px");
            header1.textContent = "VICTORY";
        }else{
            header1.setAttribute("style", "color: red; font-size: 80px");
            header1.textContent = "DEFEAT";
        }
        placeholderDiv.appendChild(header1);
        const buttonContainer = document.querySelector("#button-container")
        buttonContainer.remove();
    }

}

playGame();
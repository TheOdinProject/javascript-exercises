const result = document.querySelector(".result")
const btn = document.querySelectorAll(".btn")
const rock = document.querySelector(".rock")
const paper = document.querySelector(".paper")
const scisor = document.querySelector(".scisor")
const resultMsg = document.querySelector(".result-msg") 
const score = document.querySelector(".score")

const choices = ["Rock", "Paper", "Scisor"]

let computerChoice , playerChoice
let playerScore = 0, computerScore = 0

const getComputerChoice = () => {
    let i = Math.floor(Math.random() * 3)
    return computerChoice = choices[i]
}

const getPlayerChoice = (playerChoice) => {
    return playerChoice
}

const displayMessage = () => {
    resultMsg.textContent = `Computer choose ${computerChoice}`
}


const playGround = (playerChoice) => {
    getComputerChoice()
    displayMessage()
    if(playerChoice === "Rock" && computerChoice === "Scisor" || playerChoice === "Scisor" && computerChoice === "Paper" || playerChoice === "Paper" && computerChoice === "Rock") {
        playerScore++
        result.textContent = "You Win :)"
    } else if (computerChoice === playerChoice) {
        result.textContent = "It's a draw :|"
    } else {
        computerScore++
        result.textContent = "You Lose :("
    }
    score.textContent = `${playerScore}-${computerScore}`
}

rock.addEventListener("click", () => playGround("Rock"))
paper.addEventListener("click", () => playGround("Paper"))
scisor.addEventListener("click", () => playGround("Scisor"))



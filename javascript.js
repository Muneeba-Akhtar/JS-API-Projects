let userScore=0; // set to 0
let compScore=0;

const choices= document.querySelectorAll(".choice");
// to change the msg on display like you won
const msg= document.querySelector("#msg");//access msg from indx

const userScorePara= document.querySelector("#user-score");
const compScorePara= document.querySelector("#comp-score");


//function for comp choice - random
const genCompChoice = () => {
    const options= ["rock","paper","scissors"];
    // floor removes decimal point nos, *3 is determining the range
    //now only in range 1-3 it'll generate
    const randIdx= Math.floor(Math.random()*3);//generating random idx
    return options[randIdx];// kinda traversing
};

//if it's a draw
const drawGame =() => {
    console.log("game was draw.");
    msg.innerText = "It's a draw. Play again.";
        msg.style.backgroundColor= "grey";

};

const showWinner= (userWin, userChoice, compChoice) => {
    if(userWin){ // true set as default
        userScore++;
        userScorePara.innerText = userScore;
        msg.innerText= `You won! Your ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor= "green";
    }else{
       compScore++;
        compScorePara.innerText = compScore;
        msg.innerText= `You lose. ${compChoice} beats your ${userChoice}`;
        msg.style.backgroundColor= "red";
    }
}

//playing the game
const playGame= (userChoice)=>{
    const compChoice = genCompChoice(); //function

    if(userChoice===compChoice){
        drawGame(); //function
    }else{
        let userWin=true;
        if(userChoice=== "rock"){
            //paper,scissors
            userWin = compChoice==="paper"? false: true;   //checking if comp  won or user
        } else if(userChoice === "paper"){
            // rock, scissors
            userWin = compChoice=== "scissors"? false : true;
        }else{
            // rock, paper
             userWin= compChoice === "rock" ? false : true;
        }
        showWinner(userWin, userChoice, compChoice); //function
    }
};

// generating user's choice
  choices.forEach((choice)=>{
    choice.addEventListener("click",()=>{
        const userChoice=choice.getAttribute("id");
        playGame(userChoice);
    });
});
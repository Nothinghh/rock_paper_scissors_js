function ComputerChoice(max){
    Math.round(Math.random() * max);
    if(max == 0){
        return "Rock";  
    }else if(max == 1){
        return "Paper";
    }else{
        return "Scissors";
    }
}
function PlayerChoice(max){
    let choice = prompt("Enter your choice: 0 for Rock, 1 for Paper, 2 for Scissors");
    while(choice < 0 || choice > max || isNaN(choice)){
        choice = prompt("Invalid choice. Please enter 0 for Rock, 1 for Paper, or 2 for Scissors");
    }
      if(max == 0){
        return "Rock";  
    }else if(max == 1){
        return "Paper";
    }else{
        return "Scissors";
    }
}

function Game(player, computer){
    alert("Lets play Rock, Paper, Scissors with computer!");
    
    player = PlayerChoice(2);
    computer = ComputerChoice(2);
    if(player === computer){
        alert("It's a tie!" + " Computer chose " + computer + " and you alsoo chose " + player);
    }else if((player === "Rock" && computer === "Scissors") || (player === "Paper" && computer === "Rock") || (player === "Scissors" && computer === "Paper")){
        alert("You win! Computer chose " + computer + " and you chose " + player);
    }else{
        alert("Computer wins! Computer chose " + computer + " and you chose " + player);
    }
}
 
Game();
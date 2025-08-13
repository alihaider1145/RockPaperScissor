
//initialize integer variables named 'humanWins' and 'compWins' with values 0
let humanWins = 0, compWins = 0;

function humanTurn() {
    return (prompt("Your Turn, Enter Rock, Paper or Scissor!"));
}

function compTurn() {
    let ranNum = Math.random()*100;
    if(ranNum<34) {
        return 'rock';
    }
    else if (ranNum>33&&ranNum<67)  {
        return 'paper';
    }
    else if(ranNum>66&&ranNum<=100) {
        return 'scissor';
    }
}

//check if round is less than 6
for(let round=1;round<6;round++){
    //take human choice using prompt
    let humanChoice = humanTurn().toLowerCase();

    //generate computer choice by generating a random number(<33:rock,>33 and <66:paper,<100:scissor)
    let compChoice = compTurn().toLowerCase();

    //choose winner
    //human wins conditions
    if ((humanChoice==='rock'&&compChoice==='scissor')||(humanChoice==='scissor'&&compChoice==='paper')||(humanChoice==='paper'&&compChoice==='rock')) {
        humanWins++;
        console.log(`You win! Your score:${humanWins}, Bot score:${compWins}.`);
    }

    //computer wins conditions
    else if((compChoice==='rock'&&humanChoice==='scissor')||(compChoice==='scissor'&&humanChoice==='paper')||(compChoice==='paper'&&humanChoice==='rock')) {
        compWins++;
        console.log(`You lose :( Your score:${humanWins}, Bot score:${compWins}.`);
    }

    else{
        
        console.log(`It's a tie. Your score:${humanWins}, Bot score:${compWins}.`)
    }
}

console.log(`The game results are: Your score:${humanWins}, Bot score:${compWins}.`);

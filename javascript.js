

let humanWins = 0, compWins = 0;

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

const choices = document.querySelector(".choices");
choices.addEventListener('click',playRound)

const results = document.querySelector(".results");


function playRound(e){
let humanChoice = e.target.textContent.toLowerCase();
let compChoice = compTurn().toLowerCase();

if ((humanChoice==='rock'&&compChoice==='scissor')||(humanChoice==='scissor'&&compChoice==='paper')||(humanChoice==='paper'&&compChoice==='rock')) {
    humanWins++;
    results.textContent = `You win! Your score:${humanWins}, Bot score:${compWins}.`;
}

else if((compChoice==='rock'&&humanChoice==='scissor')||(compChoice==='scissor'&&humanChoice==='paper')||(compChoice==='paper'&&humanChoice==='rock')) {
    compWins++;
    results.textContent = `You lose :( Your score:${humanWins}, Bot score:${compWins}.`;
}

else{
    
    results.textContent = `It's a tie. Your score:${humanWins}, Bot score:${compWins}.`;
}


results.textContent = `The game results are: Your score:${humanWins}, Bot score:${compWins}.`;

}




//Yoooo Guys Welcome Back To Another Project In JavaScript


const prompt = require('prompt-sync')();

const ROWS = 3;
const COLS = 3;

const SYMBOLS = {
    A : 2,
    B : 4,
    C : 6,
    D:8 
}

    const SYMBOLS_VALUES ={
   A : 5,
    B : 4,
    C : 3,
    D:2
    }



function deposit (){
    while(true){
    const depositAmount = prompt('Enter deposit amount :');
    const numberDe = parseFloat(depositAmount);

    if(isNaN(numberDe) || numberDe <=0){

        console.log('Invalid Deposit Amount , Try Again')
    }else{
        return numberDe
    }
}


};


const getNumberOfline = ()=>{

    while(true){
        const lines = prompt('Enter The Number OF Lines (1-3) :');
        const numberOfLines = parseFloat(lines);
    
        if(isNaN(numberOfLines) || numberOfLines <=0 || numberOfLines > 3){
    
            console.log('Invalid Number OF Lines , Try Again')
        }else{
            return numberOfLines
        }
    }

}

const getBet = (balance,numberOfLines)=>{
    while(true){
        const bet = prompt('Enter The bet per line :');
        const numberBet = parseFloat(bet);
    
        if(isNaN(numberBet) || numberBet <=0 || numberBet > balance / numberOfLines){
    
            console.log('Invalid Bet, Try Again')
        }else{
            return numberBet
        }
    }

}

const spin = () => {
    const symbols = [];
    for (const [symbol, count] of Object.entries(SYMBOLS)) {
        for (let i = 0; i < count; i++) {
            symbols.push(symbol)
        }
    }

    const reels = [];
   
    for (let i = 0; i < COLS; i++) {
        reels.push([]);
    }

    for (let i = 0; i < COLS; i++) {
        const reelSy = [...symbols];
        for (let j = 0; j < ROWS; j++) {
            const random = Math.floor(Math.random() * reelSy.length);
            const selectedSymbol = reelSy[random]
            reels[i].push(selectedSymbol);
            reelSy.splice(random, 1);
        }
    }

    return reels;
}

const tranpose  = (reels)=>{
    const rows = [];

    for (let i = 0 ; i<ROWS; i++){
        rows.push([]);
        for(let j = 0 ; j<COLS; j++){
            rows[i].push(reels[j][i])
        }

    }

    return rows;
};


const printRows = (rows)=>{
    for(const row of rows){
        let rowString = "";
        for(const[i,symbol] of row.entries()){
            rowString+=symbol;
            if(i != rows.length - 1){
                rowString += ' | '
            }
        }
        console.log(rowString);
    }

}

const getWinnig = (rows , bet , numberOfLines)=>{

    let winnings = 0 ;
    for(let row = 0 ; row<numberOfLines; row++){
        const symbols= rows[row];
        let allSame = true;

        for(const symbol of symbols){
            if(symbol != symbols[0]){
                allSame = false;
                break;
            }
        }

        if(allSame){
            winnings+= bet*SYMBOLS_VALUES[symbols[0]]
        }
    }
    return winnings
    
}

const game = ()=>{
    let balance = deposit();


    while(true){
    console.log("You Have A Balance of $" + balance)
const numberOfLines = getNumberOfline();
const bet = getBet(balance , numberOfLines);
balance -= bet * numberOfLines
const reels = spin();
const rows = tranpose(reels);
printRows(rows);
const winnings = getWinnig(rows,bet,numberOfLines)
balance += winnings;
console.log('You Won ,$' + winnings.toString())

if(balance === 0){


console.log('You Ran Out OF Money ');
break;
}

const playAgain= prompt('Do You Want To Play Again? (y/n)')

if( playAgain != "y") break

    }
}


game()
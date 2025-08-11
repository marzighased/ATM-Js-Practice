// Prompt Example

/*let input;

do {
    input = prompt('Enter a Number between 1 to 10...')
    if(input<1 || input>10 || isNaN(input)) {
        console.log('The Number is not Valid.')
    }
} while (input<1 || input>10 || isNaN(input))
    console.log(`You entered the Number ${input}`) */



// ATM Example  

let balance = 1000;
let input;
do {
    input = parseInt(prompt('choose your Option \n 1.Account balance \n 2.Withdrawal \n 3.Fund transfer \n 4.Exit'))
    switch (input) {
        case 1:
            console.log(`Your Account balance is ${balance}€`)
            break;

        case 2: let amount = parseInt(prompt('Enter the desired amount:'))  
        balance = balance - amount
            console.log(`Your Account balance is ${balance}€ and you withdraw ${amount}€.`) 
    
        default:
            break;
    }
} while (input !==4)


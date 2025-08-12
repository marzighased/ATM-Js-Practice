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

let balance = 1000
let input
do {
        input = parseInt(prompt('choose your Option \n 1.Account balance \n 2.Withdrawal \n 3.Fund transfer \n 4.Exit'))
        switch (input) {
            case 1:
                console.log(`Your Account balance is ${balance}€`)
                break;

            case 2: 
                let amount = parseInt(prompt('Enter the desired amount:'))  
                if (amount <= balance && amount > 0) {
                        balance = balance - amount
                        console.log(`Your Account balance is ${balance}€ and you withdraw ${amount}€.`);
                } else {
                    console.log("Your Account balance is not enough or the entered amount is not valid.")
                }
                break;
            case 3:
                let transferAmount = parseInt(prompt("Enter the Amount you want to transfer"));
                let receiveAccount = prompt("Enter Account number");
                if(
                    transferAmount <= balance && transferAmount > 0 && receiveAccount.length > 0
                ) {
                    balance -= transferAmount;
                    console.log(`Your Account balance is ${balance}€ and ${transferAmount}€ was transfered to the ${receiveAccount}`);
                } else {
                    console.log("The entered Amount is invalid");
                }
                break;
            case 4:
                  console.log("Thanks for using ATM");
                break;

            default:   
                  console.log("Invalid selection");

        
            
        }
} while (input !==4)


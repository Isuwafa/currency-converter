const input = require("sync-input");

function convertor() {
    const currencies = {
        EUR: 0.85,
        USD: 1,
        GBP: 0.75,
        JPY: 157.9,
    };

    console.log("Welcome to currency converter\n");

    let choice;

    do {
        console.log("Available currencies:\n");
        console.log(`USD: ${currencies.USD}`);
        console.log(`JPY: ${currencies.JPY}`);
        console.log(`EUR: ${currencies.EUR}`);
        console.log(`GBP: ${currencies.GBP}\n`);

        console.log("What do you want to do?");
        console.log("1. Convert currencies");
        console.log("2. Exit program\n");

        choice = input("Enter your choice: ");

        if (choice === "1") {
            const result = calculation(input, currencies);
            console.log(`Final amount is ${result}\n`);
        } 
        else if (choice === "2") {
            console.log("\nGoodbye!");
            process.exit;
        } 
        else {
            console.log("\nInvalid choice. Please try again.\n");
        }

    } while (choice !== "2");
}

function calculation(input, currencies) {
    const fromCurrency = input("From currency: ").toUpperCase();
    const toCurrency = input("To currency: ").toUpperCase();
    const amount = Number(input("Amount: "));

    const fromRate = currencies[fromCurrency];
    const toRate = currencies[toCurrency];

    if (!fromRate || !toRate || amount <= 0) {
        return "Invalid input";
    }

    const result = ((toRate / fromRate) * amount).toFixed(2);
    return `${result} ${toCurrency}`;
}
convertor();
// const a = 10;
// const b = 10;
// const c = 15;

// if (a==b){

//     console.log("hello");
// } 
// else if (b==c){
//     console.log("hi");o
// }
// Function to check even or odd
// function checkEvenOdd(number) {
//     return number % 2 === 0 ? "Even" : "Odd";
// }
// const number = 6;
// console.log(`${number} is ${checkEvenOdd(number)}`);



const calculator = require('./calculator');
const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Enter first number: ", function (num1) {

    rl.question("Enter second number: ", function (num2) {
    
        console.log("\nChoose operation:");
        console.log("1. Add");
        console.log("2. Subtract");
        console.log("3. Multiply");
        console.log("4. Divide");

        rl.question("Enter your choice (1-4): ", function (choice) {
            
            num1 = Number(num1);
            num2 = Number(num2);

            let result;

            switch (choice) {
                case '1':
                    result = calculator.add(num1, num2);
                    break;
                case '2':
                    result = calculator.subtract(num1, num2);
                    break;
                case '3':
                    result = calculator.multiply(num1, num2);
                    break;
                case '4':
                    result = calculator.divide(num1, num2);
                    break;
                default:
                    result = "Invalid choice";
            }

            console.log("\nResult:", result);

            rl.close();
        });
    });
});

/*
Take an integer input and check whether it is:
- Positive
- Negative
- Zero
Also check whether it is even or odd (only if it isn't zero). 
*/
const readline = require('readline');

/*Let's understand every part.
Code	Meaning
const	Creates a variable that cannot be reassigned
readline	A Node.js module used to read input from the user
require()	Loads a module into our program*/

const r1 = readline.createInterface({
    input: process.stdin,
    output: process.stdout

});

/*readline.createInterface()
Creates an interface that allows our program to communicate with the user through the terminal.
process.stdin
- stdin means Standard Input.
- It is the source from which your program receives the input.
- In this case, the input comes from your keyboard.
process.stdout
- stdout means Standard Output.
- It is where your program displays output.
- In this case, the output appears in your terminal.*/
r1.question('Enter the number: ', function(input) {
    let number = Number(input);
if (number > 0){
    console.log('The number is positive.');
}
else if (number < 0){
    console.log('The number is negative.');
}
else{
    console.log('The number is zero.');
}
});
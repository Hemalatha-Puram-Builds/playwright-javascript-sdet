/*
Write a function that accepts a string and checks whether it is a palindrome.

Requirements:
1. Ignore uppercase and lowercase differences.
2. Ignore spaces.
3. Return true or false.
4. Do not use built-in reverse methods.
*/
const readline = require('readline');
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
rl.question('Enter a string to check if it is a palindrome:',(inputString)=>{
    let input = inputString.toLowerCase().replace(' ','');
    // Race Car = racecar
    for(let i=0;i<input.length;i++)
        {
        if(input[i] != input[input.length-1-i])
            {
            console.log("Palindrome check failed");
            rl.close();
            return;
        }
    }
    console.log("Palindrome check passed");
    rl.close();
})
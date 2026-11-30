const r1 = require('readline').createInterface({
  input: process.stdin,
  output: process.stdout
});

r1.question("Enter a number:", function(input){
    let number = Number(input);
    if(number %3 ==0 && number%5==0){
        console.log("FizzBuzz");pwd
    }
    else if(number%3 == 0 && number%5 != 0){
        console.log("Fizz");
    }
    else if(number%3 != 0 && number%5 == 0){
        console.log("Buzz");
    }
    else{
        console.log("The number is not divisible by 3 or 5");
    }
})
const r1 = require('readline').createInterface({
    input:process. stdin,
    output:process.stdout
});

r1.question("enter first number: ", function(input){
    let num1 = Number(input);
    r1.question("enter second number: ", function(input){
        let num2 = Number(input);
        r1.question("enter third number: ", function(input){
            let num3 = Number(input);
            if(num1>num2 && num1 >num3){
                console.log(num1 + " is the largest number");
            }
            else if(num2>num1 && num2>num3){
                console.log(num2 + " is the largest number");
            }   
            else if(num3>num1 && num3>num2){
                console.log(num3 + " is the largest number");
            }
            else{
                console.log("All numbers are equal");
            }
        });
    });
});
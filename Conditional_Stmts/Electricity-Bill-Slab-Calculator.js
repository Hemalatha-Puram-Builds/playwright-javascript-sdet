const r1 = require('readline').createInterface({
    input: process.stdin,
    output: process.stdout
})

r1.question("Enter the Units consumed:", function(input){
    let units = Number(input);
    let bill = 0;
if(units <= 100){
    bill = units * 2;
    console.log("The total bill is: " + bill);
}
else if(units >100 && units <= 200){
    units -= 100;
    bill = (100*2) + (units *3);
    console.log("The total bill is: " + bill);
}
else if(units > 200){
    units -= 100;
    bill = (100*2);
    units -=100;
    bill += (100*3)
    bill += units*5;
    console.log("The total bill is: " + bill);
}
})
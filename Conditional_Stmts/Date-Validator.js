const r1 = require('readline').createInterface({
    input: process.stdin,
    output: process.stdout
})

r1.question("Enter the Date:", function(Date){
    let date= Number(Date);
    r1.question("Enter the Month:", function(Month){
    let month= Number(Month);
    r1.question("Enter the Year:", function(Year){
    let year= Number(Year);
    let isLeapYear = year%400==0 || year%4==0&&year%100!=0? true:false; //ternary operator
    switch(month){
        case 1: 
            console.log(date >= 1 && date<= 31? "valid":"Invalid");
            break;
        case 2: 
            console.log(isLeapYear? date >= 1 && date <= 29? "valid":"Invalid" : date >= 1 && date <= 28? 'valid': 'Invalid');
            break;
        case 3: 
            console.log(date >= 1 && date <= 31? 'valid':'Invalid');
            break;
        case 4: 
            console.log(date >=1 && date <= 30? 'valid':'Invalid');
            break;
        case 5: 
           console.log(date >=1 && date <= 31? 'valid':'Invalid');
            break;
        case 6: 
           console.log(date >=1 && date <= 30? 'valid':'Invalid');
            break;
        case 7: 
            console.log(date >=1 && date <= 31? 'valid':'Invalid');
            break;
        case 8: 
            console.log(date >=1 && date <= 31? 'valid':'Invalid');
            break;
        case 9: 
            console.log(date >=1 && date <= 30? 'valid':'Invalid');
            break;
        case 10: 
            console.log(date >=1 && date <= 31? 'valid':'Invalid');
            break;
        case 11: 
           console.log(date >=1 && date <= 30? 'valid':'Invalid');
            break;
        case 12: 
            console.log(date >=1 && date <= 31? 'valid':'Invalid');
            break;
        default:
            console.log("Not a valid month")
    }
    r1.close();
    })
})
})


const r1 = require('readline').createInterface({
    input:process.stdin,
    output:process.stdout
})
 r1.question("Enter the first side of the triangle: ", function(input){
    let side1 = Number(input);
    r1.question("Enter the second side of the triangle: ", function(input){
        let side2 = Number(input);
        r1.question("Enter the third side of the triangle: ", function(input){
            let side3 = Number(input);
            if(side1+side2 >side3 && side2+side3>side1 && side1+side3>side2){
                console.log("The triangle is valid");
            }
            else{
                console.log("The triangle is not valid");
            }
            if(side1==side2 && side2==side3){
                console.log("The triangle is an equilateral triangle");
            }
            else if(side1 == side2 || side2==side3|| side3==side1){
                console.log("The triangle is an isosceles triangle");
            }
            else{
                console.log("The triangle is a scalene triangle");
            }
        });
    });
});
const r1 = require('readline').createInterface({
    input: process.stdin,
    output: process.stdout
});

r1.question("Enter a Employees Experience: " ,function(empExperience){
    let experience = Number(empExperience)
    r1.question("Enter a Employees Rating: " ,function(empRating){
    let Rating = Number(empRating)
    r1.question("Enter a Employees Salary: " ,function(empSalary){
    let Salary = Number(empSalary)
    if(Rating <1){
    console.log("Invalid Rating")
}
else{
   if(experience >= 1 && (Rating >= 3)){

        if(Rating == 3){
            console.log("Satisfactory : 5% BONUS")
            Bonus_Money = Salary* 5/100
            Salary += Bonus_Money
            console.log("Upadated Salary: "+ Salary);
        }
        else if(Rating == 4){
            console.log("Excellent : 10% BONUS")
            Bonus_Money =Salary* 10/100
            Salary += Bonus_Money
            console.log("Upadated Salary: "+ Salary);
        }
        else if(Rating == 5){
            console.log("Outstanding : 15% BONUS")
            Bonus_Money =Salary* 15/100
            Salary += Bonus_Money
            console.log("Upadated Salary: "+ Salary);
        }
        else{
            console.log("Not a proper Rating. Enter between 1-5")
        }
    }
    else{
        console.log("NOOO BONUS!!!")
    } 
}
})
})
})
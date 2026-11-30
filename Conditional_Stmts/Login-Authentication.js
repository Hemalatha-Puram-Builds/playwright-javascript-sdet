const r1 = require('readline').createInterface({
    input: process.stdin,
    output: process.stdout
});

r1.question("Enter a Your User ID: " ,function(user_id){
    let user = String(user_id);
let Valid_user_id = "Hema@123"
let Valid_user_pin = 9430

if(user === Valid_user_id)
{
    r1.question("Enter Your PIN:", function(user_pin){
    let pin = Number(user_pin);
    if(pin === Valid_user_pin )
    {
        console.log("Successfull login")
    }
    else{
        console.error("Invalid PIN")
    }
})
}
else{
    console.error("Invalid User ID")
}
});
const r1 = require('readline').createInterface({
    input: process.stdin,
    output: process.stdout
})

r1.question("Enter the Account Balance:", function(balance_input){
    let balance = Number(balance_input);
        if(balance>500)
        {
        r1.question("Enter the Withdrawal Amount:", function(withdrawal_input){
        let withdrawal = Number(withdrawal_input);
            if(withdrawal>0)
            {
                if(withdrawal < balance-500){
                    if(withdrawal%100 ==0){
                        balance -= withdrawal;
                        console.log("Withdrawal successful!");
                        console.log("Balance Amount "+balance);
                    }
                    else{
                        console.error("Withdrawal amount is not multiple of 100");
                    }  
                }
                else{
                        console.error("Must have min balance of 500");
                    }
                }
            else{
                console.error("Invalid withdrawal amount!");
            }
        }
    )}
    else
    {
        console.error("There is no min balance in out account!!")
    }
});

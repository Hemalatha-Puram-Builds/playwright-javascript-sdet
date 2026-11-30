const r1 = require('readline').createInterface({
    input:process. stdin,
    output:process.stdout
});

r1.question("1.Savings \n2.Current \n3.Salary \nEnter Account Type : ", function(input){
    let AccountType = Number(input);
    let isvalid = true
    let Minbalance = 0;
    switch(AccountType){
        
        case 1: 
            console.log("Minimum balance to maintain for saving account: "+ 1000);
            Minbalance = 1000;
            AccountType = 'saving account';
            break;
        case 2:
            console.log("Minimum balance to maintain for current account: "+ 0);
             Minbalance = 0;
             AccountType = 'current account';
            break;
        case 3:
            console.log("Minimum balance to maintain for salary account: "+ 500);
             Minbalance = 500;
             AccountType = 'salary account';
            break;
        default:
            isvalid = false
            console.log("Invalid Account Type");

    }
    if(isvalid){
    r1.question("Enter Account Balance: ", function(input){
    let Accountbalance = Number(input);
    if(Accountbalance >= Minbalance)
    {
        r1.question("Enter the Withdrawal Amount:", function(withdrawal_input){
        let withdrawal = Number(withdrawal_input);
            if(withdrawal>0)
            {
                if(withdrawal <= Accountbalance-Minbalance){
                    if(withdrawal%100 ==0){
                        Accountbalance -= withdrawal;
                        console.log("Withdrawal successful!");
                        console.log("Balance Amount "+Accountbalance);
                    }
                    else{
                        console.error("Withdrawal amount is not multiple of 100");
                    }  
                }
                else{
                        console.error("Must have min balance for: "+ AccountType );
                    }
            }
            else{
                console.error("Invalid withdrawal amount!");
            }
        })
    }
    else
    {
        console.error("There is no min balance in out account!!")
    }  
})
    }
    else{
         console.log("try with valid Account Type");

    }
})
r1.close;
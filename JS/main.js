
// Start the system with user confirmation

if (confirm("do you want to create an account?")) {

    let FullName = prompt("Please Enter your FullName")

    let NationalID = +prompt("Please Enter your National ID(8-digits):")

    // check the NationalID if it is 8 digits
    while (NationalID < 10000000 || NationalID > 99999999) {
        NationalID = +prompt("Invalid NationalID must be 8 digits:");
    }

    console.log("NationalID is correct and its type is:", typeof NationalID);

    let Age = +prompt("Plese Enter your Age")
    let AccountType = prompt(" Please Select your Account type (savings / current / business)")
    let initialdepositamount = +prompt("Please Enter Initial deposit amount")

    if (Age < 18) {
        alert("account cannot be created , your age less than 18")
    } else {
        if (initialdepositamount<= 0) {
            alert("invalid deposit amount")
        } else {
            
            // Create the bank account object with 6-digit random number

            let bank_account = {
               account_number: Math.floor(100000 + Math.random() * 900000),
                FullName: FullName,
                NationalID: NationalID,
                Age: Age,
                balance: initialdepositamount,
                AccountType: AccountType,
                TransactionHistory: [],
                Accountstatus: "Active"
            };
            alert(" Your account created successfully")

             // Function Declaration for adding money

            function deposit() {
                if (bank_account.Accountstatus === "closed") {
                    alert("Sorry, account is not active")
                    return;
                }
                let amount = +prompt("How much money do you want to add?")
                if (amount <= 0) {
                    alert("Enter a correct amount.")
                    return;
                }
                bank_account.balance += amount;
                bank_account.TransactionHistory.push({
                    type: "deposit",
                    amount: amount,
                    date: new Date()
                });
                alert("deposit successful")
            }

            // Function expression

           let withdraw =function() {
                if (bank_account.Accountstatus === "closed") {
                    alert(" Sorry: This Account is Closed")
                    return;
                }
                let amount = +prompt("How much money would you like to take out?")
                if (amount <= 0) {
                    alert("Invalid amount. Try again")
                    return;
                }
                if (amount > bank_account.balance) {
                    alert("Your balance is too low")
                    return;
                }
                bank_account.balance -= amount;
                bank_account.TransactionHistory.push({
                    type: "withdraw",
                    amount: amount,
                    date: new Date()
                });
                alert("withdraw successful")
            }
            // Calculate interest based on account type

            function Calculateinterest() {
                let rate = 0;
                let Type=bank_account.AccountType;

             // If the spelling is wrong (for example: saving instead of savings), the rate will be 0
                if (Type === "savings" || Type === "Savings"){
                    rate += 0.10 
                }
                else if (Type=== "current" || Type === "Current"){
                    rate += 0.05
                }
                else if (Type === "business" ||Type === "Business"){
                    rate += 0.15
                }

                let interest = bank_account.balance * rate
                alert(`expected yearly interest= ${interest}`)
            }
            // Change account status to closed
        
            function close_account() {
                if (confirm("you want to close the account?")) {
                    bank_account.Accountstatus = "closed"
                    alert("acount closed")
                }
            }
          // Show transactions in the console
            function history() {
                console.log("Transaction History:");
                console.log(bank_account.TransactionHistory);
            }
           // system loop
            let system = true;
            while (system) {
                let choice = prompt("1.Deposit money \n" + "2.Withdraw money \n" + "3.Check balance \n" + "4.View transaction history \n" + "5.Calculate yearly interest \n" + "6.Close account \n" + "7.Exit ")

                if (choice === "1")
                    deposit()
                else if (choice === "2")
                    withdraw()
                else if (choice === "3")
                    alert(`current balance = ${bank_account.balance}`)
                else if (choice === "4")
                    history()
                else if (choice === "5")
                    Calculateinterest()
                else if (choice === "6")
                    close_account()
                else if (choice === "7")
                    system = false;
                else
                    alert("invalid choice")
            }
         // DisplayAccount Details after a short delay

            setTimeout(function() {
                console.log("Account Details:");
                console.log(bank_account);
                alert("Closing System...Thank you") 
            }, 1500);
        }
    } 

} else {

    // Go to Google if user clicks Cancel

    window.location.href = "https://www.google.com";
    console.log("Registration cancelled by the user.");
}
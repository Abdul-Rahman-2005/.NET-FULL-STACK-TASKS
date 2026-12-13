class BankAccount{
    accountnumber:number;
    balance:number;

    constructor(accountnumber: number, balance: number = 0) {
        this.accountnumber = accountnumber;
        this.balance = balance;
    }

    deposit(amount:number):void{
        this.balance=this.balance+amount;
        console.log(`Deposited: ${amount}, New Balance: ${this.balance}`);
    }

    withdraw(amount:number):void{
        this.balance=this.balance-amount;
        console.log(`Withdrawn: ${amount},New Balance:${this.balance}`);
    }
}

class SavingsAccount extends BankAccount{
    interestRate:number;
    constructor(accountnumber: number, balance: number = 0, interestRate: number) {
        super(accountnumber, balance);
        this.interestRate = interestRate;
    }
}
class CurrentAccount extends BankAccount{
    overdraftLimit:number;
    constructor(accountnumber: number, balance: number = 0, overdraftLimit: number) {
        super(accountnumber, balance);
        this.overdraftLimit = overdraftLimit;
    }
    checkOverdraft():void{
        if(this.balance < 0){
            console.log(`Overdraft Limit: ${this.overdraftLimit}, Current Balance: ${this.balance}`);
        } else {
            console.log(`No overdraft. Current Balance: ${this.balance}`);
        } 
    }
}

let savingsAcc = new SavingsAccount(123456, 1000, 5);
savingsAcc.deposit(500);
savingsAcc.withdraw(200);
let currentacc=new CurrentAccount(7893209558, 500000, 10000);
currentacc.deposit(10000);
currentacc.withdraw(5000);
currentacc.checkOverdraft();
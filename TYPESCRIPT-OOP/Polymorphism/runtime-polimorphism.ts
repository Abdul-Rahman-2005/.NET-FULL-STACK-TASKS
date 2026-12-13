abstract class Pymt {
    amount: number;

    constructor(amount: number) {
        this.amount = amount;
    }

    abstract pay(): void;
}

class UPI extends Pymt {
    upiid: string;

    constructor(upiid: string, amount: number) {
        super(amount);
        this.upiid = upiid;
    }

    override pay(): void {
        console.log(`Payment of Rs.${this.amount} completed using UPI.`);
        console.log(`UPI ID: ${this.upiid}`);
    }
}


class CreditCard extends Pymt {
    cardnumber: string;

    constructor(cardnumber: string, amount: number) {
        super(amount);
        this.cardnumber = cardnumber;
    }

    override pay(): void {
        console.log(`Payment of Rs.${this.amount} completed using Credit Card.`);
        console.log(`Card Number: ${this.cardnumber}`);
    }
}

class NetBanking extends Pymt {
    bankname: string;

    constructor(bankname: string, amount: number) {
        super(amount);
        this.bankname = bankname;
    }

    override pay(): void {
        console.log(`Payment of Rs.${this.amount} completed using Net Banking.`);
        console.log(`Bank Name: ${this.bankname}`);
    }
}

class Customer {
    customerId: number;
    name: string;

    constructor(customerId: number, name: string) {
        this.customerId = customerId;
        this.name = name;
    }

    makePayment(payment: Pymt): void {
        console.log(`\nCustomer: ${this.name}`);
        console.log(`Customer ID: ${this.customerId}`);

        payment.pay();
    }
}

const customer = new Customer(101, "Abdul Rahman");
const upiPayment = new UPI("abdul@okaxis", 5000);
const cardPayment = new CreditCard("1234567890123456", 10000);
const netBankingPayment = new NetBanking("SBI", 15000);

customer.makePayment(upiPayment);
customer.makePayment(cardPayment);
customer.makePayment(netBankingPayment);
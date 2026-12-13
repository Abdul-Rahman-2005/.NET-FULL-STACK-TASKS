"use strict";
class Pymt {
    amount;
    constructor(amount) {
        this.amount = amount;
    }
}
class UPI extends Pymt {
    upiid;
    constructor(upiid, amount) {
        super(amount);
        this.upiid = upiid;
    }
    pay() {
        console.log(`Payment of Rs.${this.amount} completed using UPI.`);
        console.log(`UPI ID: ${this.upiid}`);
    }
}
class CreditCard extends Pymt {
    cardnumber;
    constructor(cardnumber, amount) {
        super(amount);
        this.cardnumber = cardnumber;
    }
    pay() {
        console.log(`Payment of Rs.${this.amount} completed using Credit Card.`);
        console.log(`Card Number: ${this.cardnumber}`);
    }
}
class NetBanking extends Pymt {
    bankname;
    constructor(bankname, amount) {
        super(amount);
        this.bankname = bankname;
    }
    pay() {
        console.log(`Payment of Rs.${this.amount} completed using Net Banking.`);
        console.log(`Bank Name: ${this.bankname}`);
    }
}
class Customer {
    customerId;
    name;
    constructor(customerId, name) {
        this.customerId = customerId;
        this.name = name;
    }
    makePayment(payment) {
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

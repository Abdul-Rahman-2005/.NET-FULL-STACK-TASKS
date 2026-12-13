"use strict";
// //SMARTPHONE-CAMERA AND MUSIC PLAYER
class SmartPhone {
    Brand;
    constructor(Brand) {
        this.Brand = Brand;
    }
    displayDetails() {
        console.log(`Brand: ${this.Brand}`);
        this.takePicture();
        this.recordVideo();
        this.playMusic();
        this.stopMusic();
    }
    takePicture() {
        console.log("Taking Picture...");
    }
    recordVideo() {
        console.log("Recording Video...");
    }
    playMusic() {
        console.log("Playing Music...");
    }
    stopMusic() {
        console.log("Music Stopped...");
    }
}
let Mobile = new SmartPhone("iqoo Neo 7");
Mobile.displayDetails();
class Payment {
    amount;
    transactionId;
    constructor(amount, transactionId) {
        this.amount = amount;
        this.transactionId = transactionId;
    }
    MakePayment() {
        console.log(`Payment of ${this.amount} made with Transaction ID: ${this.transactionId}`);
        this.printReceipt();
        this.processRefund();
    }
    printReceipt() {
        console.log("Printing Receipt...");
    }
    processRefund() {
        console.log("Processing Refund...");
    }
}
let payment = new Payment(5000, "TXN9247580176");
payment.MakePayment();

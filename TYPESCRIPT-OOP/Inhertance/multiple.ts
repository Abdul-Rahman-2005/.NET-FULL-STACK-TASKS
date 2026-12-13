// // //SMARTPHONE-CAMERA AND MUSIC PLAYER

// interface Camera{
//     takePicture():void;
//     recordVideo():void;
// }

// interface MusicPlayer{
//     playMusic():void;
//     stopMusic():void;
// }

// class SmartPhone implements Camera,MusicPlayer{
//     Brand:string;
//     constructor(Brand:string){
//         this.Brand=Brand;
//     }

//     displayDetails():void{
//         console.log(`Brand: ${this.Brand}`);
//         this.takePicture();
//         this.recordVideo();
//         this.playMusic();
//         this.stopMusic();
//     }
    
//     takePicture():void{
//         console.log("Taking Picture...");
//     }

//     recordVideo():void{
//         console.log("Recording Video...");
//     }

//     playMusic():void{
//         console.log("Playing Music...");
//     }
//     stopMusic():void{
//         console.log("Music Stopped...");
//     }

// }

// let Mobile=new SmartPhone("iqoo Neo 7");
// Mobile.displayDetails();



// //PAYMENT-PRINTABLE AND REFUNDABLE

// interface Printable{
//     printReceipt():void;
// }

// interface Refundable{
//     processRefund():void;
// }

// class Payment implements Printable,Refundable{

//     amount:number;
//     transactionId:string;
//     constructor(amount:number,transactionId:string){
//         this.amount=amount;
//         this.transactionId=transactionId;
//     }
//     MakePayment():void{
//         console.log(`Payment of ${this.amount} made with Transaction ID: ${this.transactionId}`);
//         this.printReceipt();
//         this.processRefund();
//     }
//     printReceipt():void{
//         console.log("Printing Receipt...");
//     }
//     processRefund():void{
//         console.log("Processing Refund...");
//     }

// }

// let payment=new Payment(5000,"TXN9247580176");
// payment.MakePayment();
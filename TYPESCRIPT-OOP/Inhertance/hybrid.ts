//University Management System

class Person{
    name:string;
    age:number;
    constructor(name:string,age:number){
        this.name=name;
        this.age=age;
    }
    displayDetails():void{
        console.log(`Name: ${this.name}, Age: ${this.age}`);
    }
}
class Student1 extends Person{
    roll_no:string;

    constructor(name:string,age:number,roll_no:string){
        super(name,age);
        this.roll_no=roll_no;
    }
    attendClass():void{
        this.displayDetails();
        console.log(`${this.name} is attending classses with roll no:${this.roll_no}`);
    }
}

class Teacher extends Person{
    subject:string;
    constructor(name:string,age:number,subject:string){
        super(name,age);
        this.subject=subject;
    }
    teach():void{
        this.displayDetails();
        console.log(`${this.name} is teaching subject:${this.subject}`);
    }
}

interface Researcher{
    researchTopic:string;
    conductResearch():void;
}

class ResearchStudent extends Student1 implements Researcher{
    researchTopic:string;
    constructor(name:string,age:number,roll_no:string,researchTopic:string){
        super(name,age,roll_no);
        this.researchTopic=researchTopic;
    }
    conductResearch():void{
        this.displayDetails();
        console.log(`${this.name} is conducting research on topic: ${this.researchTopic}`);
    }
    SubmitThesis():void{
        this.displayDetails();
        console.log(`${this.name} had submitted his thesis on topic: ${this.researchTopic}`);
    }


}

let student1:Student1=new Student1("Abdul",21,"23481A12K9");
let teacher1:Teacher=new Teacher("Mr.Ashok Reddy Sir",27,"Computer Science");

student1.attendClass();
teacher1.teach();

let researchStudent:ResearchStudent=new ResearchStudent("Abdul",21,"23481A12K9","Sustainable Development");
researchStudent.conductResearch();
researchStudent.SubmitThesis();
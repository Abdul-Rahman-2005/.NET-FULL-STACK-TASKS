"use strict";
//University Management System
class Person {
    name;
    age;
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
    displayDetails() {
        console.log(`Name: ${this.name}, Age: ${this.age}`);
    }
}
class Student1 extends Person {
    roll_no;
    constructor(name, age, roll_no) {
        super(name, age);
        this.roll_no = roll_no;
    }
    attendClass() {
        this.displayDetails();
        console.log(`${this.name} is attending classses with roll no:${this.roll_no}`);
    }
}
class Teacher extends Person {
    subject;
    constructor(name, age, subject) {
        super(name, age);
        this.subject = subject;
    }
    teach() {
        this.displayDetails();
        console.log(`${this.name} is teaching subject:${this.subject}`);
    }
}
class ResearchStudent extends Student1 {
    researchTopic;
    constructor(name, age, roll_no, researchTopic) {
        super(name, age, roll_no);
        this.researchTopic = researchTopic;
    }
    conductResearch() {
        this.displayDetails();
        console.log(`${this.name} is conducting research on topic: ${this.researchTopic}`);
    }
    SubmitThesis() {
        this.displayDetails();
        console.log(`${this.name} had submitted his thesis on topic: ${this.researchTopic}`);
    }
}
let student1 = new Student1("Abdul", 21, "23481A12K9");
let teacher1 = new Teacher("Mr.Ashok Reddy Sir", 27, "Computer Science");
student1.attendClass();
teacher1.teach();
let researchStudent = new ResearchStudent("Abdul", 21, "23481A12K9", "Sustainable Development");
researchStudent.conductResearch();
researchStudent.SubmitThesis();

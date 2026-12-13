"use strict";
class person {
    name;
    age;
    display_person() {
        console.log(`Name: ${this.name}, Age: ${this.age}`);
    }
}
class Student extends person {
    roll_no;
    course;
    attent_class() {
        this.display_person();
        console.log(`Roll No: ${this.roll_no}, Course: ${this.course}`);
    }
}
class GraduateStudent extends Student {
    Research_Topic;
    SubmitThesis() {
        this.attent_class();
        console.log(`Research Topic: ${this.Research_Topic}`);
    }
    publishpaper() {
        this.SubmitThesis();
        console.log(`Paper published: ${this.Research_Topic}`);
    }
}
let obj1 = new GraduateStudent();
obj1.name = "ABDUL";
obj1.age = 21;
obj1.roll_no = "23481A12K9";
obj1.course = "Information Technology";
obj1.Research_Topic = "Sustainable Development";
obj1.publishpaper();

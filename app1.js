class person {
    constructor(fullName, age) {
        this.fullName = fullName,
            this.age = age
    }
    pro() {
        console.log(`${this.fullName} is ${this.age} Year Old`);
    }
}
class student extends person {
    constructor(fullName, age, grade) {
        super(fullName, age)
        this.grade = grade
    }
    intro() {
        console.log(`${this.fullName} is Studying in Grade ${this.grade}`);

    }
}
class teacher extends person {
    constructor(fullName, age, subject) {
        super(fullName, age)
        this.subject = subject
    }
    last() {
        console.log(`${this.fullName} is teaching ${this.subject}`);
    }
}
const student1 = new student("Ali", 16, "10th");
student1.pro();
student1.intro();

const teacher1 = new teacher("Ahmed", 40, "Maths")
teacher1.pro()
teacher1.last()


// console.log
// Ali is 16 years old.
// Ali is studying in grade 10th.
// Ahmed is 40 years old.
// Ahmed is teaching Math.

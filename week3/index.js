function EmployeeInfo(name, salary) {
    console.log("Welcome " + name +
        " Your monthly Salary is " + salary);
}

// Display current date and time
const currentDateTime = new Date();

console.log("This is my first program");
console.log("Program run on: " +
    currentDateTime.toLocaleString());

var EmpName = "Preet";
var EmpSalary = 50000;

// Calling the function
EmployeeInfo(EmpName, EmpSalary);

const EmpSkills = (skills, Name, LabGrp) => {
    console.log("Student ID: " + Name);
    console.log("Expert in " + skills);
    console.log("Lab Group Name: " + LabGrp);
};

EmpSkills("JavaScript", "3050560",
    "9");

    // Exercise 3: Local Modules

const student = require('./StudentInfo');
const Person = require('./Person');

console.log("Student Name: " + student.getName());

console.log(student.Location());

console.log("Date of Birth: " + student.dob);

console.log("Grade: " + student.Studentgrade(55));

const person1 = new Person(
    "Preet",
    21,
    "sabhanipreet0@gmail.com"
);

console.log("Person Information:",
    person1.getPersonInfo());

    os=require("os") 
const util=require('util') 
console.log("temporary directory"+ os.tmpdir() ) 
console.log("hostname: "+ os.hostname()) 
console.log("OS : " + os.platform() +"release:"+ os.release()) 
console.log("Uptime"+ (os.uptime())/3600 +" hours") 
console.log("userInfo" + util.inspect(os.userInfo())) 
console.log("Memory "+ os.totalmem()/1000000000 + "Giga byte") 
console.log(" free: "+os.freemem()/1000000000 + "Giga byte") 
console.log("CPU "+ util.inspect(os.cpus())) 
console.log("Network"+ util.inspect(os.networkInterfaces())) 
console.log("programe end") 
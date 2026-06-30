function calculateyearlysalary(monthlysalary){
    let yearlysalary=monthlysalary*12;
    return yearlysalary;
}

let salary=calculateyearlysalary(45000);
console.log("Yearly Salary : ₹" + salary);


//task-2

function checkresults(marks){

    if(marks>=35){
        return "pass";
        
    }
    else{
        return "fail";
    }
}

let result =checkresults(75);
console.log("Result:"+result);


//task3

function calculatecustomerbill(price,quantity){

    let bill=price*quantity;
    return bill;
}
    let totalbill=calculatecustomerbill(180,3);
    console.log("Total bill:" + totalbill);

//task-4

function employeedetails(name,department){
    console.log("Welcome " + name);
    console.log("Department " + department);
     
}

employeedetails("Bhargav ","Development");

//task-5

function calculatefinalamount(price,discount){
    let amount=price-discount;
    return amount;
}

let finalamount = calculatefinalamount(5000,500);
console.log("Final amount:" + finalamount);

//task-6

function login(callback) {
    console.log("Login Successful");
    callback();
}

function dashboard() {
    console.log("Loading Dashboard");
}
login(dashboard);


//task-7

function orderProcess(callback) {
    let steps = [
        "Order Received",
        "Preparing Food",
        "Out for Delivery",
        "Delivered"
    ];

    for(let i = 0; i < steps.length; i++) {
        callback(steps[i]);
    }
}

function displayStatus(status) {
    console.log(status);
}
orderProcess(displayStatus);

//task-8

function* couponGenerator(){
    yield "10%";
    yield "20%";
    yield "50%";
    yield "Better Luck Next Time";
}
let coupons = couponGenerator();

console.log(coupons.next().value);
console.log(coupons.next().value);
console.log(coupons.next().value);
console.log(coupons.next().value);

//task-9

function bonus(salary) {
   return function(addBonus) {
        let totalSalary = salary + addBonus;
        return totalSalary;
    }
}

let Result = bonus(50000)(5000);
console.log("Total Salary : " + Result);

//task-10

let employeePersonal = {
    name: "Bhargav",
    age: 25,
    city: "Anantapur"
};

let employeeOffice = {
    id: 101,
    department: "IT",
    salary: 50000
};

let Employee = {...employeePersonal,...employeeOffice};
console.log(Employee);

//task-11

let cart1 = [
    "Apple",
    "banana",
    "guava"
];

let cart2 = [
    "orange",
    "lemon",
    "pine apple"
];

let cart = [...cart1,...cart2];
console.log(cart);

//task-12

function student(name, ...marks) {
let total = 0;

    for(let mark of marks) {
        total = total + mark;
    }

    let average = total / marks.length;
    console.log("Student : " + name);
    console.log("Total Marks : " + total);
    console.log("Average : " + average);
}
student("Bhargav", 90, 80, 88, 95);

//task-13

let product = {
    name: "Laptop",
    price: 65000,
    brand: "Dell",
    stock: 20
};

let { name, price } = product;
console.log("Name :", name);
console.log("Price :", price);

//task-14

let employee = [101, "Bhargav", "Chennai", 9441734109];
let [id, Name, city] = employee;

console.log("ID :", id);
console.log("Name :", Name);
console.log("City :", city);

//task-15

let Cart = ["Mobile", "Laptop"];
Cart.push("Headphone");
console.log(Cart);

//task-16

let carts = ["Mobile", "Laptop", "Headphone"];
carts.pop();
console.log(carts);

//task-17

let names = ["Rahul", "Arun", "John", "David"];
names.splice(2, 1, "Naveen");
console.log(names);

//task-18

let products = ["Mouse", "Keyboard", "Monitor", "Laptop"];
console.log(products.includes("Laptop"));

//task-19

let salaries = [25000, 45000, 30000, 70000];
console.log(salaries.sort());

//task-20

let messages = ["Hi", "Hello", "How are you?", "Good Morning"];
console.log(messages.reverse());

//bonous task

// Employee Database (Array of Objects)

let employees = [
    {
        id: 101,
        name: "sree",
        salary: 50000
    },
    {
        id: 102,
        name: "Rahul",
        salary: 30000
    }
];


// 1. Add Employee

function addEmployee(id, name, salary){
    let employee = {
        id: id,
        name: name,
        salary: salary
    };

    employees.push(employee);
    console.log("Employee Added");
}

function viewEmployees(){
    for(let employee of employees){
        console.log(employee);
    }
}

function searchById(id){
    for(let employee of employees){
        if(employee.id === id){

            console.log("Employee Found");
            console.log(employee);
            return;
        }
    }
    console.log("Employee Not Found");
}


function salaryWithBonus(id, bonus){
    for(let employee of employees){
        if(employee.id === id){

            let totalSalary = employee.salary + bonus;
            console.log("Name :", employee.name);
            console.log("Total Salary :", totalSalary);
            return;
        }
    }
}


function removeEmployee(id){
    let index = -1;
    for(let i=0; i<employees.length; i++){
        if(employees[i].id === id){

            index = i;
        }
    }
    if(index !== -1){
        employees.splice(index,1);
        console.log("Employee Removed");
    }
    else{
       console.log("Employee Not Found");
    }

}


function sortSalary(){
    employees.sort(function(a,b){

        return a.salary - b.salary;
    });
    console.log(employees);
}


function findByName(name){
    for(let employee of employees){
        if(employee.name === name){
            console.log(employee);
            return;
        }
    }
    console.log("Employee Not Found");

}

function displayDetails(employee){
    let {id, name, salary} = employee;
    console.log("ID :", id);
    console.log("Name :", name);
    console.log("Salary :", salary);
}

addEmployee(103,"Bhargav",70000);
console.log("-----All Employees-----");
viewEmployees();
console.log("-----Search ID-----");
searchById(102);
console.log("-----Salary + Bonus-----");
salaryWithBonus(101,5000);
console.log("-----Remove Employee-----");
removeEmployee(103);
console.log("-----Sort Salary-----");
sortSalary();
console.log("-----Find Name-----");
findByName("Naveen");
console.log("-----Destructuring-----");
displayDetails(employees[0]);
/* 
 1- Create a Shape class with a method calculateArea. Create Rectangle and Circle classes that inherit from Shape, add specific properties, and include a static method to compare areas.
 */
// Base class
class Shape {
  calculateArea() {
    throw new Error("calculateArea() must be implemented in subclass");
  }
}

// Rectangle subclass
class Rectangle extends Shape {
  constructor(width, height) {
    super();
    this.width = width;
    this.height = height;
  }

  calculateArea() {
    return this.width * this.height;
  }

  // static method to compare areas
  static compareAreas(shape1, shape2) {
    return shape1.calculateArea() - shape2.calculateArea();
  }
}

// Circle subclass
class Circle extends Shape {
  constructor(radius) {
    super();
    this.radius = radius;
  }

  calculateArea() {
    return Math.PI * this.radius * this.radius;
  }
}

// --- Example usage ---
const rect = new Rectangle(10, 5);
const circ = new Circle(7);

console.log("Rectangle Area:", rect.calculateArea()); // 50
console.log("Circle Area:", circ.calculateArea()); // ~153.94

// Compare areas using static method
const result = Rectangle.compareAreas(rect, circ);
if (result > 0) {
  console.log("Rectangle is larger");
} else if (result < 0) {
  console.log("Circle is larger");
} else {
  console.log("Both are equal in area");
}

/*
2- Create a Person constructor function with properties name and age, and a method introduce. Create Teacher and Student constructor functions that inherit from Person, add specific properties, and include a static method to compare test scores.
*/
// --- Base constructor ---
function Person(name, age) {
  this.name = name;
  this.age = age;
}

// Instance method
Person.prototype.introduce = function () {
  console.log(`Hi, I'm ${this.name}, and I'm ${this.age} years old.`);
};

// --- Teacher constructor ---
function Teacher(name, age, subject) {
  Person.call(this, name, age); // inherit properties
  this.subject = subject;
}

// Inherit methods from Person
Teacher.prototype = Object.create(Person.prototype);
Teacher.prototype.constructor = Teacher;

// Add teacher-specific method
Teacher.prototype.teach = function () {
  console.log(`${this.name} is teaching ${this.subject}.`);
};

// --- Student constructor ---
function Student(name, age, grade, score) {
  Person.call(this, name, age); // inherit properties
  this.grade = grade;
  this.score = score; // test score
}

// Inherit methods from Person
Student.prototype = Object.create(Person.prototype);
Student.prototype.constructor = Student;

// Add student-specific method
Student.prototype.study = function () {
  console.log(`${this.name} is studying in grade ${this.grade}.`);
};

// --- Static method to compare scores ---
Student.compareScores = function (student1, student2) {
  if (!(student1 instanceof Student) || !(student2 instanceof Student)) {
    console.log("Both must be Students!");
    return;
  }

  if (student1.score > student2.score) {
    return `${student1.name} has a higher score.`;
  } else if (student1.score < student2.score) {
    return `${student2.name} has a higher score.`;
  } else {
    return "Both students have the same score.";
  }
};

// --- Example usage ---
const teacher = new Teacher("Mr. Smith", 40, "Math");
teacher.introduce(); // Hi, I'm Mr. Smith, and I'm 40 years old.
teacher.teach(); // Mr. Smith is teaching Math.

const student1 = new Student("Alice", 15, "10th", 88);
const student2 = new Student("Bob", 16, "10th", 92);

student1.introduce(); // Hi, I'm Alice, and I'm 15 years old.
student1.study(); // Alice is studying in grade 10th.

console.log(Student.compareScores(student1, student2));
// Bob has a higher score.

/*
3- Create a dataHandler.js  JS Module that exports a class DataHandler with methods for fetching and saving data. Import and use this class in another file.
*/

// app.js

import { DataHandler } from "./dataHandler.js";

const handler = new DataHandler();

// Fetch existing data
console.log(handler.fetchData());
// ["Item 1", "Item 2", "Item 3"]

// Save new data
handler.saveData("Item 4");
console.log(handler.fetchData());
// ["Item 1", "Item 2", "Item 3", "Item 4"]

/*
4- Create a utils.js JS Module that exports multiple utility functions (mergeObjects, cloneObject). Import and use these functions in another file.
*/

// app.js

import { mergeObjects, cloneObject } from "./utils.js";

const obj1 = { name: "Alice", age: 25 };
const obj2 = { job: "Developer", age: 30 };

// Merge
const merged = mergeObjects(obj1, obj2);
console.log("Merged:", merged);
// { name: "Alice", age: 30, job: "Developer" }

// Clone
const cloned = cloneObject(obj1);
console.log("Cloned:", cloned);
// { name: "Alice", age: 25 }

// Verify that clone is independent
cloned.name = "Bob";
console.log("Original:", obj1); // still { name: "Alice", age: 25 }
console.log("Modified clone:", cloned); // { name: "Bob", age: 25 }

/*
5- Using ES6 Modules Create a employee.js module that exports a class Employee with properties name and position, and a method showDetails. Import and use this class in another file.
*/

// app.js

import { Employee } from "./employee.js";

const emp1 = new Employee("Alice", "Frontend Developer");
const emp2 = new Employee("Bob", "Backend Developer");

emp1.showDetails(); // Employee: Alice, Position: Frontend Developer
emp2.showDetails(); // Employee: Bob, Position: Backend Developer

/*
6- Using ES6 Modules Create a calculator.js module that exports multiple functions (add, subtract, multiply, divide). Import and use these functions in another file.
*/

// app.js

import { add, subtract, multiply, divide } from "./calculator.js";

console.log("Add:", add(10, 5)); // 15
console.log("Subtract:", subtract(10, 5)); // 5
console.log("Multiply:", multiply(10, 5)); // 50
console.log("Divide:", divide(10, 5)); // 2

/*
7- Using ES6 Modules Create a config.js module that exports an object with configuration settings. Import and use these settings in another file.
*/

// app.js

import { config } from "./config.js";

console.log("App Name:", config.appName); // My Application
console.log("Version:", config.version); // 1.0.0
console.log("API Base URL:", config.apiBaseUrl); // https://api.example.com

if (config.debug) {
  console.log("Debug mode is ON");
}

/*
Banking System ( 70 % Required , 30 % Bonus )
*/
class BankAccount {
  // 🔒 Private properties
  #accountNumber;
  #balance;
  #accountType;
  #transactionHistory;

  constructor(accountNumber, initialBalance, accountType) {
    if (initialBalance < 0) {
      console.error("Initial balance cannot be negative.");
      initialBalance = 0;
    }

    this.#accountNumber = accountNumber;
    this.#balance = initialBalance;
    this.#accountType = accountType.toLowerCase();
    this.#transactionHistory = [];

    // Record initial deposit
    this.#recordTransaction("Initial Deposit", initialBalance);
  }

  // ✅ Deposit money
  deposit(amount) {
    if (amount <= 0) {
      console.error("Deposit amount must be positive.");
      return;
    }
    this.#balance += amount;
    this.#recordTransaction("Deposit", amount);
  }

  // ✅ Withdraw money
  withdraw(amount) {
    if (amount <= 0) {
      console.error("Withdrawal amount must be positive.");
      return;
    }
    if (amount > this.#balance) {
      console.error("Insufficient funds.");
      return;
    }
    this.#balance -= amount;
    this.#recordTransaction("Withdrawal", amount);
  }

  // ✅ Get balance
  getBalance() {
    return this.#balance;
  }

  // ✅ Get transaction history
  getTransactionHistory() {
    return [...this.#transactionHistory];
  }

  // ✅ Transfer funds
  transferFunds(amount, targetAccount) {
    if (!(targetAccount instanceof BankAccount)) {
      console.error("Invalid target account.");
      return;
    }
    if (amount <= 0) {
      console.error("Transfer amount must be positive.");
      return;
    }
    if (amount > this.#balance) {
      console.error("Insufficient funds for transfer.");
      return;
    }

    this.#balance -= amount;
    targetAccount.#balance += amount;

    this.#recordTransaction(
      `Transfer to ${targetAccount.#accountNumber}`,
      amount
    );
    targetAccount.#recordTransaction(
      `Transfer from ${this.#accountNumber}`,
      amount
    );
  }

  // ✅ Apply interest (only savings)
  applyInterest(rate) {
    if (this.#accountType !== "savings") {
      console.error("Interest can only be applied to savings accounts.");
      return;
    }
    if (rate <= 0) {
      console.error("Interest rate must be positive.");
      return;
    }
    const interest = (this.#balance * rate) / 100;
    this.#balance += interest;
    this.#recordTransaction("Interest Applied", interest);
  }

  // ✅ Get account summary
  getAccountSummary() {
    return this.#generateAccountSummary();
  }

  // 🔒 Record a transaction
  #recordTransaction(type, amount) {
    const timestamp = new Date().toLocaleString();
    this.#transactionHistory.push({ type, amount, timestamp });
  }

  // 🔒 Generate account summary
  #generateAccountSummary() {
    return `Account Number: ${this.#accountNumber}, Balance: ${
      this.#balance
    }, Type: ${this.#accountType}`;
  }
}

// ------------------ Example Usage ------------------

// Create accounts
const acc1 = new BankAccount("12345", 500, "savings");
const acc2 = new BankAccount("67890", 200, "checking");

// Operations
acc1.deposit(200);
acc1.withdraw(100);
acc1.transferFunds(50, acc2);
acc1.applyInterest(5);

console.log("Acc1 Balance:", acc1.getBalance());
console.log("Acc1 History:", acc1.getTransactionHistory());
console.log("Acc1 Summary:", acc1.getAccountSummary());

console.log("Acc2 Balance:", acc2.getBalance());
console.log("Acc2 History:", acc2.getTransactionHistory());

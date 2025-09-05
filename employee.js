// employee.js

export class Employee {
  constructor(name, position) {
    this.name = name;
    this.position = position;
  }

  showDetails() {
    console.log(`Employee: ${this.name}, Position: ${this.position}`);
  }
}

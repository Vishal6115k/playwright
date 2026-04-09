class Person {

  name = "John";
  age = 25;

  toString() {
    return `${this.name} ${this.age}`;
  }

}

let pi = new Person();
console.log(pi.toString());
console.log(pi);


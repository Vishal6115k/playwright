class User {
  id: number;
  name: string;

  constructor(id: number, name: string) {
    this.id = id;
    this.name = name;
    console.log("User ID " +this.id +" Name: "+this.name)
  }

  toString(): string {
    console.log("User ID " +this.id +" Name: "+this.name)
    return `Users ID: ${this.id}, Name: ${this.name}`;
    
  }
}

let user = new User(101, "Vishal");

console.log(user.toString());
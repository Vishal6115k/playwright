type Student = {
  name: string;
  grade: number;
};

let classroom: Student[][] = [
  [
    { name: "Alice", grade: 90 },
    { name: "Bob", grade: 85 }
  ],
  [
    { name: "Charlie", grade: 88 },
    { name: "David", grade: 92 }
  ]
];
for (let i = 0; i < classroom.length; i++) {
  for (let j = 0; j < classroom[i].length; j++) {
    console.log(classroom[i][j].name);  console.log(classroom[i][j].grade);
   
  }
}
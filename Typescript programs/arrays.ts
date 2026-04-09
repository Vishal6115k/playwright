//In typescript, we can store hetrogeneous type of data in array [1,2,"vishal"]

let fruits = ["apple", "banana", "orange", 3];

fruits.push("mango") //to add new value into the array
    console.log(fruits)


    fruits.pop() // to remove the last value in the array
    console.log(fruits)

    fruits.unshift(1) //add 1 at first
    console.log(fruits)

    fruits.shift() //remove first value in the array
    console.log(fruits)

    //to filter something in the array(in below example, we are filtering even numbers from array)

let numbers: number[] = [1, 2, 3, 4];

let even = numbers.filter(n => n % 2 === 0);

console.log(even);

//2D ARRAY,

let matrix: number[][] = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9]
];

console.log(matrix[0][0]);
console.log(matrix[1][2]); 
console.log(matrix[2][1]); 
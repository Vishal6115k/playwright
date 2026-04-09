let s: string = "vishal";

let arrs = Array.from(s);


// swap first and last
let temp = arrs[0];
arrs[0] = arrs[arrs.length - 1];
arrs[arrs.length - 1] = temp;

// convert back to string
let result = arrs.join("-");

console.log(result);
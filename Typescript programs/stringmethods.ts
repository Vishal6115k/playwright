import { arrayBuffer } from "node:stream/consumers"

let ss:string= "vishal krishna reddy kaku"
console.log(ss.length) // to get length of a string
console.log(ss.charAt(5)) // to know the position
console.log(ss.includes("reddy")) // to check if given text presents in string
console.log(ss.trim()) // it will remove the extra spaces
console.log(ss.replace("reddy", "test")) // to replace the existing value with new value
console.log(ss.substring(1,5)) // it will print the sub string, if we start with '1' it will exclude '1'
console.log(ss.indexOf("ksku")) // to get the index


// Convert string to array
let arr:string[]=ss.split(" ")

console.log(arr)

// convert array to string
let sss=arr.toString()
console.log(sss)
//with toString() method we see comma seperated value (v,i,s,h,a,l)- to resolve this problem we use join() method
let s4 = arr.join(" ")
console.log(s4)
let p ="malayalam"

let r =Array.from(p);
let reversed=""
console.log(p)
for (let i=r.length-1;i>=0;i--)
{
  reversed += r[i]
   
}

console.log(reversed)
if (p===reversed)
{
    console.log("it's a palindrome")
}
else
    {
    console.log("it's not a palindrome")
}
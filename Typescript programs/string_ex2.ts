export function strconvert(s:string):string
{
    let s2=""

    for(let i=0;i<s.length;i++)
    {
        if(i%2==0)
           s2=s2+s.charAt(i).toUpperCase()
        else
           s2=s2+s.charAt(i)           
        
    }
    return s2
    
}
let x=strconvert("playwright")
console.log(x)
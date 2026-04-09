let rows = 3;
let num = 1;

for (let i = 1; i <= rows; i++) {
    let line = "";

    for (let j = 1; j <= i; j++) {
        line += num;
        num++;
    }

    console.log(line);
}
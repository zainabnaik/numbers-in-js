let count = 0;
let limit = 10;

console.log("our random numbers are:");

while (count < limit) {
    let randomNum = Math.floor(Math.random() * 100) + 1;
    console.log(`Number ${count + 1}: ${randomNum}`);
    count++;
}
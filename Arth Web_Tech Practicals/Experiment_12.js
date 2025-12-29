// ----- CONDITIONAL STATEMENT (if–else) -----

let number = 7;

if (number > 0) {
    console.log(number + " is Positive");
} 
else if (number < 0) {
    console.log(number + " is Negative");
} 
else {
    console.log("Number is Zero");
}


// ----- FOR LOOP -----

console.log("For Loop Output:");
for (let i = 1; i <= 5; i++) {
    console.log("For Loop i =", i);
}


// ----- WHILE LOOP -----

console.log("While Loop Output:");
let j = 1;
while (j <= 5) {
    console.log("While Loop j =", j);
    j++;
}


// ----- DO…WHILE LOOP -----

console.log("Do-While Loop Output:");
let k = 1;
do {
    console.log("Do-While Loop k =", k);
    k++;
} while (k <= 5);

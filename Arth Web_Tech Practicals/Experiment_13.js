// ----- USER-DEFINED FUNCTION -----

function greet(name) {
    console.log("Hello, " + name + "!");
}

// Function Invocation
greet("Arth");
greet("Student");


// ----- SCOPE DEMONSTRATION OF var, let, const -----

function scopeTest() {
    if (true) {
        var x = 10;      // var → function-scoped
        let y = 20;      // let → block-scoped
        const z = 30;    // const → block-scoped & constant

        console.log("Inside Block:");
        console.log("x =", x);  // accessible
        console.log("y =", y);  // accessible
        console.log("z =", z);  // accessible
    }

    console.log("Outside Block:");
    console.log("x =", x);      // var is accessible outside block

    // console.log(y);  ❌ Error: y is not defined outside the block
    // console.log(z);  ❌ Error: z is not defined outside the block
}

scopeTest();

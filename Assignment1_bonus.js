console.log("=================================");
console.log("( LeetCode )");
console.log("\n");

// #region (LeetCode)
let createCounter = function(init) {
    let currentValue = init; 
    const initialValue = init;

    return {
        increment: ()=>{
            currentValue ++;
            return currentValue; 
        },

        decrement: ()=>{
            currentValue --;
            return currentValue;
        },

        reset: ()=>{
            currentValue = initialValue;
            return currentValue; 
        }
    };
};

const counter1 = createCounter(5);
// console.log(createCounter(10).increment()); => Another Way To Access
console.log(counter1.increment());
console.log(counter1.reset());   
console.log(counter1.decrement()); 

// #endregion


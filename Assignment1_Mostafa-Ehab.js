console.log("=================================");
console.log("( 1 )");
console.log("\n");

//#region (1)

let num1 = "123";
let num2 = 7;
console.log(Number(num1) + num2);
//#endregion

console.log("=================================");
console.log("( 2 )");
console.log("\n");

//#region (2)
let statuss = 0 ;
let result = 0 ;

if (!statuss) {
    result = "Invalid";
} else {
    result = "Valid";
}
console.log(result);
//#endregion

console.log("=================================");
console.log("( 3 )");
console.log("\n");

//#region (3)
let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
for(let i = 0 ; i < arr.length; i ++) {
    if(i % 2 === 0) {
        continue;
    }
    console.log(i);
}
//#endregion

console.log("=================================");
console.log("( 4 )");
console.log("\n");

// #region (4)
let arr2 = [1, 2, 3, 4, 5];
let newArr = arr2.filter( (ele,index,arr) => {
    if(ele % 2 != 0) {
        return ele;
    }
    console.log(ele);
} );
//#endregion

console.log("=================================");
console.log("( 5 )");
console.log("\n");

// #region (5)
const array1 = [1, 2, 3];
const array2 = [4, 5, 6];

const mergedArray = [...array1, ...array2];
console.log(mergedArray);
// #endregion

console.log("=================================");
console.log("( 6 )");
console.log("\n");

// #region (6)
let INP = 2 ;

switch (INP) {
    case 1:
        console.log("sunday");
        break;
    case 2:
        console.log("monday");
        break;
    case 3:
        console.log("Tuesday");
        break;
    case 4:
        console.log("wednesday");
        break;
    case 5:
        console.log("thursday");
        break;
    case 6:
        console.log("friday");
        break;
    case 7:
        console.log("saturday");
        break;
    default:
        console.log("Invalid Input");
        break;
}
// #endregion

console.log("=================================");
console.log("( 7 )");
console.log("\n");

// #region (7)
let arr_of_string = ["a", "ab", "abc"];
const lengthsArray = arr_of_string.map( item => {
    return item.length
    }
);
console.log(lengthsArray);
// #endregion

console.log("=================================");
console.log("( 8 )");
console.log("\n");

// #region (8)
function Divid_by_3and5(num){
    if (num % 3 == 0 && num % 5 == 0) {
        // return "Divid by both";
        console.log("Divid by both");
    } else {
        console.log("Not Divid");
        // return "Not Divid";
    }
}
Divid_by_3and5(3);
// #endregion

console.log("=================================");
console.log("( 9 )");
console.log("\n");

// #region (9)
let sqare_number = (num) => {return num * num } ;
console.log(sqare_number(5));

// #endregion

console.log("=================================");
console.log("( 10 )");
console.log("\n");

// #region (10)
let person = {
    person_name : "john",
    age : 25
};
let {person_name, age} = person;
console.log(`${person_name} is ${age} years old`);

// #endregion

console.log("=================================");
console.log("( 11 )");
console.log("\n");

// #region (11)
const sumAll = (...numbers) => {
    return numbers.reduce(  (accumulator, currentValue) => {
            return accumulator + currentValue;
        }
    );
};
const output = sumAll(1, 2, 3, 4, 5);
console.log(output);
// #endregion




console.log("=================================");
console.log("( 13 )");
console.log("\n");

// #region (13)
let nums = [1, 3, 7, 2, 4] ;
function findMax(arr) {
    let max = 0;
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > max) {
            max = arr[i];
        }
    }
    return max;
}
console.log(findMax(nums));

// #endregion

console.log("=================================");
console.log("( 14 )");
console.log("\n");

// #region (14)
function obj (obj){
    let {name="john",age=30} = obj;

    return Object.keys(obj);
};
console.log(   obj({name:"john",age:30})   );
// #endregion

console.log("=================================");
console.log("( 15 )");
console.log("\n");

// #region (15)

let text = "The quick brown fox";
let words = text.split(" ");
console.log(words);

// #endregion


console.log("=================================");
console.log("( 12 )");
console.log("\n");

// #region (12)

function seconds(message){
    return new Promise((resolve,reject)=>{

        setTimeout(()=>{
            resolve(message);
        },3000);
    });
};

seconds("success")
    .then((value)=>{
    console.log(` 12 : ${value}`);
});
// #endregion

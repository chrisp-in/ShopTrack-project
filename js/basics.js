var shopName = "ShopTrack";
var openingYear = 2000;  
var isOpen = false;
var manager = null;
var nextProm 
var categoriesCount = 4;

console.log(shopName, typeof shopName);
console.log(openingYear, typeof openingYear);
console.log(isOpen, typeof isOpen);
console.log(manager, typeof manager);
console.log(nextProm, typeof nextProm);
console.log(categoriesCount, typeof categoriesCount);

function toNumber(value){
        const result = Number(value);
        return isNaN(result) ? 0 : result;
}

function isEmpty(value){
    const truthyValues = {
        1: "",
        2: null,
        3: undefined,
        4: 0,
        5: NaN,
    }
    const isTrue = Object.values(truthyValues);
    return isTrue.includes(value) || value.length === 0 ? true : false;
}

function explainComparisons(){

    console.log(0 == "");            //  loose equality operator"==" does type coercion before comparing the operands.
    console.log(0 === "");           //  strict equality operator "===" does not convert values to different types 
    console.log(null == undefined);  //  The special case rule for loose equality operator where null == undefined is "true"
    console.log(null === undefined); //  Strict equality compares with attention to the data type so if the data type differ it gives "false"
    console.log("5" * "2");          //  Every arithmetic operator except "+" expect to work with numbers, JS will coerce the strings to numbers.
    console.log("5" + 2);            //  The "+" operator does two jobs, it concantenate and add, if any operand is a string it concantenates.
    console.log(typeof null);        //  The null implementation used "0" end type tag which is the type tag that defines objects.
    console.log(NaN == NaN);         // NaN is said to never equal to something even to itself.
    console.log(1 < 2 < 3);          //  The evaluation is done form left to right and returns a boolean, then the boolean is coerced to a number which in return gets compared with the rest.
    console.log(3 > 2 > 1);          //  When "true" is coerced to a number it becomes 1 and 1 > 3 is false
    console.log([5].includes("5"));   //  Doesn't perform type coercion and it also compares using the sameValue0 algortithm
    console.log(Object.is(NaN, NaN));   //  Uses sameValue algorithm to compare the values.
    console.log("5" + 1 + 2);           //  The "+" operates from left to right so it coerce the rest into strings
    console.log(1 + 2 + "5");          //   1 and 2 will be added together and then the rest will be coerced into string
    console.log(Number.isNaN("hello"));//  Only checks the value if it's "NaN"
    console.log(isNaN("hello")); //  first coerces the value into a number and then checks if result is 'NaN'
    console.log(+0 === -0); //  Uses  the ECMA script rule where +0 and -0 are the same
    console.log([+0].includes(-0)); // Uses sameValueZero algorithm where +0 and -0 are the same.
    console.log([NaN].indexOf(NaN)); //  Uses the stricly equality rule where "NaN" === "NaN" is false
    console.log([NaN].includes(NaN)); // Uses the sameValueZero algorithm that 

}

// With const (or let), hello stays in the Temporal Dead Zone until this line runs,
// so calling hello() early throws a ReferenceError (wrapped in try/catch to avoid a red error).
// (With var, hello would hoist as undefined and throw TypeError: hello is not a function.)
try {
  hello();
} catch (error) {
  console.log("Caught early hello() call:", error.name, "-", error.message);
}

const hello = function () {
  console.log("Hello, my name is Chris");
};

hello(); // Safe after initialization

// For a function declaration, both the name and body are hoisted during creation,
// so greeting() can be called before its definition line without errors.
greeting();

function greeting() {
  console.log("Good morning, Chris");
}
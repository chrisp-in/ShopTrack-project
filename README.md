# ShopTrack-project
The project to be done in pair that summarize all the things we have been working on in JS Fundamentals.

# Why we but scripts in this order 
It's because they share global variables and each file may only use what earlier files have already defined. data.js comes first since every other files need products, customers and orders, and helpers.js loads before the files that reuse it's functions. app.js is last because it manipulates the page using everything else.

## When should a function throw and when should it return null?

A function should **throw** an error when bad input breaks a rule and stops the code from doing its job safely. It should **return `null`** when not finding something is a normal, expected result. Throwing catches mistakes right away so broken data does not cause bigger bugs later. In this project(part 7), `parseQuantity(text)` in orders.js throws an error for `"abc"` or `"-1"` because an order cannot work without a valid, positive number. On the other hand, a function like `findProduct(id)` should return `null` if an item is missing, so the app can simply show a "Not found" message instead of crashing.
# "==" and "==="
The difference between the two is that "==" does the type coercion to the operand, meaning it converts the data types of one operand or both to match a common data type before comparing, while for "===" it compares the operand with regard to their own data type. It doesn't not convert before comparing. Example: NaN == undefined. expected output: true.

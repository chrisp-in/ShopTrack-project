# ShopTrack-project
The project to be done in pair that summarize all the things we have been working on in JS Fundamentals.

# Why we but scripts in this order 
It's because they share global variables and each file may only use what earlier files have already defined. data.js comes first since every other files need products, customers and orders, and helpers.js loads before the files that reuse it's functions. app.js is last because it manipulates the page using everything else.

# "==" and "==="
The difference between the two is that "==" does the type coercion to the operand, meaning it converts the data types of one operand or both to match a common data type before comparing, while for "===" it compares the operand with regard to their own data type. It doesn't not convert before comparing. Example: NaN == undefined. expected output: true.

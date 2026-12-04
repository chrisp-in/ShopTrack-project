# ShopTrack-project
The project to be done in pair that summarize all the things we have been working on in JS Fundamentals.

# Why we but scripts in this order 
It's because the they share global variavlez and each file may only use what earlier files have already defined.data.hs comes first since every other files need products, customers and orders, and helpers.js loads before the files that reuse it's functions. app.js is last because it manipulates the page using everything else.

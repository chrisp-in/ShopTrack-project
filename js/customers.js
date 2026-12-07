// Describe the address of the customer 
function describeCustomer(customer){
    let address;

    if(!customer.address){
        address = "Unknown";
    }else if(!customer.address.distric){
        address= customer.address.city;
    }else{
        address = customer.address.city + " , " + customer.address.distric;
    }
    
    return customer.name + '(' + customer.tier + ')' + " " + address;

}
//console.log(describeCustomer(customers[0]));


//Take the spaces form the emails
function normalizeEmail(email){
  
  return email.trim().toLowerCase();
}

console.log(customers[2].email);

//Encrypt email
function maskEmail(email){
    const at = email.indexOf('@');
     let stars = '';
    for(let i =0 ;i < at;i++){
      stars+='*';
    }
    return email.slice(0,1) + stars + email.slice(at);
}
console.log(maskEmail(customers[0].email));

// check the email if it's valid 
function isValidEmail(email){
    const hasOneAt = email.split("@").length - 1 === 1;
    const At = email.indexOf('@');
    const hasDot = email.slice(At + 1).indexOf('.') !== -1;
    const hasNoSpace = email.indexOf(' ') === -1;

    return hasOneAt && hasDot && hasNoSpace;
}

// Return the  name in a shorcut 

function getInitials(name){
    const words = name.split(" ");
    let init = '';
    for(let word of words){
       init += word[0];
    }
    return init;
}

// Counts the object's own keys using for...in and hasOwnProperty.
function countKeys(obj) {
    var count = 0;
    for (var key in obj) {
      if (obj.hasOwnProperty(key)) {
        count++;
      }
    }
    return count;
  }

//pick the key form spcifice object

function pick(obj, keys){
    const res = {};
 for(let [key , value] of Object.entries(obj)){
    for(let i = 0 ;i<key.length ;i++){
        if(key === keys[i]){
            res[key]  = value;
        }
    }
 }
 return res;
}

// shallow copy to object 
// Returns a shallow copy of an object using a for...in loop.
function copyObject(obj) {
    var copy = {};
    for (var key in obj) {
      if (obj.hasOwnProperty(key)) {  
        copy[key] = obj[key];         
      }
    }
    return copy;
  }
  
  /*
    Proof that changing the copy does not change the original:
  
    var original = products[0];
    var copy = copyObject(original);
    copy.price = 99999;
    copy.name = "Changed";
  
    console.log(original.price);  // 15000          (unchanged)
    console.log(original.name);   // "Wireless Mouse" (unchanged)
    console.log(copy.price);      // 99999
    console.log(copy.name);       // "Changed"
  
    as we see: copy is a brand new object ({}), and each simple value
    was copied into it. Changing copy.price only changes the new object.
  */


// add a new key to the object
function addKey(obj, key, value){
 obj[key] = value;
 return obj;
}

// find customer by email

function findCustomerByEmail(list, email){
 for(let key in list){
    if(list[key] === email){
        return 'the customer name is ' + list['name'];
    }
 }
 return 'Could not found this customer.';
}


//Count the customers in every tier

function customersByTier(list) {
    var result = {};
    for (var i = 0; i < list.length; i++) {
      var tier = list[i].tier;
      result[tier] = (result[tier] || 0) + 1;
    }
    return result;
}

// Converts an object to a pretty-printed JSON string (2 spaces of indentation).
function toJsonString(obj) {
    return JSON.stringify(obj, null, 2);
}
  
// Converts a JSON string back into an object.
function fromJsonString(str) {
    return JSON.parse(str);
}


// _____________ Part 8 _______________//
function Product(id, name, category, price, stock){
  this.id = id;
  this.name = name;
  this.category = category;
  this.price = price;
  this.stock = stock;
}
Product.prototype.isAvilabl = function (){//this to check if stock > 0 
 return this.stock > 0;
}
Product.prototype.getLabel = function (){// this to give small describtion
    return `${this.name} - RWF ${this.price}` 
}
Product.prototype.reduceStock = function(qty){// to bay and reduce the stock of one product
 if(this.stock >= qty){
    return 'Successfuly reduce the stock'
 }else {
    return 'Not enough stock';
 }
}

// let pen = new Product('01','pen','schoole',200, 1);

// console.log(pen.isAvilabl());
// console.log(pen.getLabel());
// console.log(pen.reduceStock(1));

//Card method and it's prototype  
function Cart(customer) {
  this.customer = customer;
  this.items = [];
}

function normalizeQty(qty) {
  if (typeof parseQuantity === "function") {
    return parseQuantity(qty);
  }
  if (typeof qty !== "number" || !Number.isInteger(qty) || qty <= 0) {
    throw new Error("Quantity must be a whole number greater than 0");
  }
  return qty;
}

function getTierDiscountRate(customer) {
  const tier = customer && typeof customer.tier === "string"
    ? customer.tier.toLowerCase()
    : "";

  if (tier === "gold") return 0.15;
  if (tier === "silver") return 0.1;
  if (tier === "bronze") return 0.05;
  return 0;
}

Cart.prototype.addItem = function (product, qty) {
  const validQty = normalizeQty(qty);
  const existing = this.items.find((item) => item.product.id === product.id);

  const nextQty = existing ? existing.qty + validQty : validQty;
  if (typeof product.stock === "number" && nextQty > product.stock) {
    throw new Error(`Not enough stock for "${product.name}". Available: ${product.stock}`);
  }

  if (existing) {
    existing.qty = nextQty;
  } else {
    this.items.push({ product, qty: validQty });
  }
};

Cart.prototype.removeItem = function (productId) {
  this.items = this.items.filter((item) => item.product.id !== productId);
};

Cart.prototype.getSubtotal = function () {
  return this.items.reduce(
    (sum, item) => sum + item.product.price * item.qty,
    0
  );
};

Cart.prototype.getTotal = function () {
  const subtotal = this.getSubtotal();
  const discountRate = getTierDiscountRate(this.customer);
  return Math.round(subtotal * (1 - discountRate));
};

Cart.prototype.getSummary = function () {
  const lines = this.items.map((item) => {
    const lineTotal = item.product.price * item.qty;
    const formattedLineTotal = typeof formatPrice === "function"
      ? formatPrice(lineTotal)
      : `RWF ${lineTotal.toLocaleString("en-US")}`;
    return `${item.product.name} x ${item.qty} - ${formattedLineTotal}`;
  });

  const total = this.getTotal();
  const formattedTotal = typeof formatPrice === "function"
    ? formatPrice(total)
    : `RWF ${total.toLocaleString("en-US")}`;

  lines.push(`Total: ${formattedTotal}`);
  return lines.join("\n");
};

Cart.prototype.clear = function () {
  this.items = [];
};

// Cutomer method and it's prototypes
function Customer(id, name, email, tier) {
  this.id = id;
  this.name = name;
  this.email = email;
  this.tier = tier;
}

Customer.prototype.getDiscountRate = function () {
  const normalizedTier = typeof this.tier === "string"
    ? this.tier.trim().toLowerCase()
    : "";

  if (normalizedTier === "gold") return 0.15;
  if (normalizedTier === "silver") return 0.1;
  if (normalizedTier === "bronze") return 0.05;
  return 0;
};

Customer.prototype.getNormalizedEmail = function () {
  if (typeof this.email !== "string") {
    return "";
  }
  return this.email.trim().toLowerCase();
};

//that turns every plain object in the `products` array into a real `Product` instance.
class Product {
  constructor({ id, id1, name, category, price, stock = 0, tags = [] } = {}) {
    this.id = id ?? id1;
    this.name = name;
    this.category = category;
    this.price = price;
    this.stock = stock;
    this.tags = Array.isArray(tags) ? [...tags] : [];
  }
}

function convertAll(list) {
  if (!Array.isArray(list)) {
    throw new Error("Expected an array of products");
  }

  return list.map((item) => new Product(item));
}

/* Putting a method on the prototype uses less memory
because a single shared function object exists on Product.prototype, but
putting this.isAvailable = function... inside the constructor 
creates a new funcion for every instance*/


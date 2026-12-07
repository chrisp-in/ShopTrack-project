// check is the input is valid
// this file include part 6 just without error handling 

function isValidOrderInput(input) {
  if (typeof input !== "object" || input === null) {
    return false;
  }
  if (typeof input.customerId !== "string" || input.customerId.trim() === "") {
    return false;
  }
  if (!Array.isArray(input.items) || input.items.length === 0) {
    return false;
  }
  for (let i = 0; i < input.items.length; i++) {
    let item = input.items[i];
    if (typeof item !== "object" || item === null) {
      return false;
    }
    if (typeof item.productId !== "string" || item.productId === "") {
      return false;
    }
    // qty must be a number, finite, greater than 0 and whole
    if (!Number.isInteger(item.qty) || item.qty <= 0) {
      return false;
    }
  }
  return true;
}

// this function(funcion 2 in part 6) done after chrispin done ++++++++

//Count the orders by status

function countByStatus(orderList) {
  let statusCounter = {};
  for (let i = 0; i < orderList.length; i++) {
    let status = orderList[i].status;
    statusCounter[status] = (statusCounter[status] || 0) + 1;
  }
  return statusCounter;
}

// Orders that belong to one customer.
function ordersForCustomer(orderList, customerId) {
  return orderList.filter(function (order) {
    return order.customerId === customerId;
  });
}

// Price times quantity for every item in one order.
function countCustomerSpent(order, productList) {
  let total = 0;
  for (let i = 0; i < order.items.length; i++) {
    let item = order.items[i];
    for (let j = 0; j < productList.length; j++) {
      if (productList[j].id === item.productId) {
        total += productList[j].price * item.qty;
      }
    }
  }
  return total;
}

// How much one customer spent on delivered orders only.
function totalSpentByCustomer(orderList, productList, customerId) {
  let customerOrders = ordersForCustomer(orderList, customerId);
  let spent = 0;
  for (let i = 0; i < customerOrders.length; i++) {
    if (customerOrders[i].status === "delivered") {
      spent += countCustomerSpent(customerOrders[i], productList);
    }
  }
  return spent;
}

// Name of the customer who spent the most, or null when there are no customers.
function bestCustomer(orderList, productList, customerList) {
  let best = null;
  let bestTotal = -1;
  for (let i = 0; i < customerList.length; i++) {
    let spent = totalSpentByCustomer(orderList, productList, customerList[i].id);
    if (spent > bestTotal) {
      bestTotal = spent;
      best = customerList[i];
    }
  }
  if (!best) {
    return null;
  }
  return best.name;
}

// Product with the highest total quantity in orders that are not cancelled.
function mostSoldProduct(orderList, list) {
  let qtyById = {};
  for (let i = 0; i < orderList.length; i++) {
    if (orderList[i].status === "cancelled") {
      continue;
    }
    let items = orderList[i].items;
    for (let j = 0; j < items.length; j++) {
      let id = items[j].productId;
      qtyById[id] = (qtyById[id] || 0) + items[j].qty;
    }
  }

  let bestId = null;
  let bestQty = -1;
  for (let id in qtyById) {
    if (qtyById[id] > bestQty) {
      bestQty = qtyById[id];
      bestId = id;
    }
  }
  if (!bestId) {
    return null;
  }

  for (let i = 0; i < list.length; i++) {
    if (list[i].id === bestId) {
      return list[i];
    }
  }
  return null;
}

// Today's date as "YYYY-MM-DD", with month and day padded to 2 digits.
function todayString() {
  let now = new Date();
  let month = now.getMonth() + 1;
  let day = now.getDate();
  if (month < 10) {
    month = "0" + month;
  }
  if (day < 10) {
    day = "0" + day;
  }
  return now.getFullYear() + "-" + month + "-" + day;
}

// Whole days from dateString until today. One day is 86400000 milliseconds.
function daysSince(dateString) {
  let past = new Date(dateString).getTime();
  let today = new Date(todayString()).getTime();
  return Math.floor((today - past) / 86400000);
}

// Next order id after the highest one, like "O005" becoming "O006".
function generateOrderId(orderList) {
  let highest = 0;
  for (let i = 0; i < orderList.length; i++) {
    let num = parseInt(orderList[i].id.slice(1), 10);
    if (num > highest) {
      highest = num;
    }
  }
  let next = String(highest + 1);
  while (next.length < 3) {
    next = "0" + next;
  }
  return "O" + next;
}

// A random code of the given length, using letters and digits that are easy to read.
function randomPromoCode(length) {
  let chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code = "";
  for (let i = 0; i < length; i++) {
    let index = Math.floor(Math.random() * chars.length);
    code += chars[index];
  }
  return code;
}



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
    let spent = totalSpentByCustomer(
      orderList,
      productList,
      customerList[i].id,
    );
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

// ___________________ Part 7 Error handling ____________________

function createOrder(input, list, customerList) {
  if (!isValidOrderInput(input)) {
    throw new Error("Invalid order input.");
  }
  let customer = customerList.find((cus) => {
    return input.customerId === cus.id;
  });
  if (!customer) {
    throw new Error("Customer Not found");
  }
  //this will return object with every product id and available stock like this : stockById = {"C001": 35};
  const stockById = {};
  for (let i = 0; i < list.length; i++) {
    stockById[list[i].id] = list[i].stock;
  }
  let total = 0;

  for (let i = 0; i < input.items.length; i++) {
    const item = input.items[i];
    const product = list.find((pro) => pro.id === item.productId);

    if (!product) {
      throw new Error(`Product not found: ${item.productId}`);
    }

    const available = stockById[product.id];
    if (item.qty > available) {
      throw new Error(
        `Not enough stock for ${product.id} (requested ${item.qty}, available ${available})`,
      );
    }

    stockById[product.id] = available - item.qty;
    total += product.price * item.qty;
  }

  const updatedProducts = list.map((pro) => ({
    ...pro,
    stock: stockById[pro.id],
  }));

  const order = {
    id: `O00${orders.length + 1}`,
    customerId: input.customerId,
    date: new Date().toISOString().slice(0, 10),
    status: "pending",
    total,
    items: input.items.map((item) => ({ ...item })),
  };

  return { order, updatedProducts };
}

//To udpate the status
const AllowedTransitions = {
  pending: ["shipped", "cancelled"],
  shipped: ["delivered"],
  delivered: [],
  cancelled: [],
};

function updateStatus(order, newStatus) {
  if (!order || typeof order !== "object") {
    throw new Error("Invalid order");
  }

  const currentStatus = order.status;
  const allowedNext = AllowedTransitions[currentStatus] || [];

  if (!allowedNext.includes(newStatus)) {
    throw new Error(
      `Cannot change status from ${currentStatus} to ${newStatus}`,
    );
  }

  const updatedOrder = {
    ...order,
    status: newStatus,
    items: Array.isArray(order.items)
      ? order.items.map((item) => ({ ...item }))
      : order.items,
  };

  return updatedOrder;
}

//warp create order function by a try .. catch ..
function safeCreateOrder(input, list, customerList) {
  try {
    const result = createOrder(input, list, customerList);
    return { ok: true, data: result };
  } catch (error) {
    return { ok: false, message: error.message };
  } finally {
    console.log("Order attempt finished");
  }
}

//conver user text to a number
function parseQuantity(text) {
  if (typeof text !== "string" || text.trim() === "") {
    throw new Error("Quantity must be a whole number greater than 0");
  }

  const num = Number(text.trim());

  if (!Number.isFinite(num) || !Number.isInteger(num) || num <= 0) {
    throw new Error("Quantity must be a whole number greater than 0");
  }

  return num;
}



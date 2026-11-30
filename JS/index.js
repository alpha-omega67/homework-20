const orders = [
  { id: 1, status: "completed", totalPrice: 45_000 },
  { id: 2, status: "pending", totalPrice: 120_000 },
  { id: 3, status: "completed", totalPrice: 85_000 },
  { id: 4, status: "cancelled", totalPrice: 30_000 },
];

const completedOrders = orders.filter((el) => {
  return el.status === "completed";
});

const allTotalPrice = completedOrders.reduce((acc, price) => {
  return price.totalPrice + acc;
}, 0);

console.log(allTotalPrice);

console.log(completedOrders);

const largestTotal = completedOrders.reduce((acc, price) => {
  if (price.totalPrice > acc.totalPrice) {
    return price;
  }

  return acc;
});

console.log(largestTotal);

const ordersWithProducts = [
  {
    id: 1,
    products: [
      { name: "Мышка", price: 8_000 },
      { name: "Монитор", price: 130_000 },
    ],
  },
  {
    id: 2,
    products: [{ name: "Наушники", price: 100_000 }],
  },
  {
    id: 3,
    products: [{ name: "Телефон", price: 180_000 }],
  },
];

const ordersWithExpensiveProducts = ordersWithProducts.filter((el) => {
  const expensiveProduct = el.products.filter((product) => {
    return product.price > 100000;
  });

  return expensiveProduct.length;
});

console.log(ordersWithExpensiveProducts);




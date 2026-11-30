const orders = [
  { id: 1, status: "completed", totalPrice: 45_000 },
  { id: 2, status: "pending", totalPrice: 120_000 },
  { id: 3, status: "completed", totalPrice: 85_000 },
  { id: 4, status: "cancelled", totalPrice: 30_000 },
];

const completedOrders = orders.filter((el) => {
  return el.status === "completed";
});

console.log(completedOrders);

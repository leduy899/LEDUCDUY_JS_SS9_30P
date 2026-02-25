let orders = [
  "Đơn hàng A",
  "Đơn hàng B",
  "Đơn hàng C",
  "Đơn hàng D",
  "Đơn hàng E",
];
let revenues = [1500, 2800, 1200, -500, 3200];

const hasNegativeRevenue = revenues.some((revenue) => revenue < 0);
console.log(`Có đơn hàng âm: ${hasNegativeRevenue}`);

const isAllAbove500 = revenues.every((revenue) => revenue > 500);
console.log(`Tất cả trên 500: ${isAllAbove500}`);

const netProfits = revenues.map((revenue) => revenue * 0.9);
console.log("Mảng lợi nhuận ròng:", netProfits);

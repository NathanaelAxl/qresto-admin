export const initialOrders = [
  {
    id: "ORD-001",
    table: "Meja 04",
    items: [
      { name: "Nasi Goreng Spesial", qty: 2, price: 35000 },
      { name: "Es Teh Manis", qty: 2, price: 8000 }
    ],
    total: 86000,
    status: "pending", 
    notes: "Nasi gorengnya pedas ya, satu ga pake kerupuk.",
    time: "13:15"
  },
  {
    id: "ORD-002",
    table: "Meja 12",
    items: [
      { name: "Ayam Bakar Madu", qty: 1, price: 40000 }
    ],
    total: 40000,
    status: "processing",
    notes: "-",
    time: "13:10"
  },
  {
    id: "ORD-003",
    table: "Meja 07",
    items: [
      { name: "Gurame Asam Manis", qty: 1, price: 65000 },
      { name: "Nasi Putih", qty: 2, price: 6000 }
    ],
    total: 77000,
    status: "completed",
    notes: "Nasinya anget ya mas",
    time: "12:45"
  }
];
export const products = [
  {
    id: 1,
    name: "Acrylic Paint",
    varients: [
      {
        id: 101,
        name: "Red Gloss",
        price: 100,
        stock: 10,
        image: require("../../assets/images/red-gloss.jpg"),
      },
      {
        id: 102,
        name: "Red Matte",
        price: 100,
        stock: 5,
        image: require("../../assets/images/red-matte.jpg"),
      },
      {
        id: 103,
        name: "Green Gloss",
        price: 120,
        stock: 8,
        image: require("../../assets/images/green-gloss.jpg"),
      },
      {
        id: 104,
        name: "Yellow Matte",
        price: 100,
        stock: 7,
        image: require("../../assets/images/yellow-matte.jpg"),
      },
    ],
  },

  {
    id: 2,
    name: "Brush",
    varients: [
      {
        id: 201,
        name: "Roller brush",
        price: 30,
        stock: 14,
        image: require("../../assets/images/roller-brush.jpg"),
      },
      {
        id: 202,
        name: "Flat brush",
        price: 45,
        stock: 18,
        image: require("../../assets/images/flat-brush.jpg"),
      },
    ],
  },
];

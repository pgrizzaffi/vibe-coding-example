export const products = {
  backpack: "Sauce Labs Backpack",
  bikeLight: "Sauce Labs Bike Light",
  boltTShirt: "Sauce Labs Bolt T-Shirt",
  fleeceJacket: "Sauce Labs Fleece Jacket",
  onesie: "Sauce Labs Onesie",
  redTShirt: "Test.allTheThings() T-Shirt (Red)",
} as const;

export const inventoryProductNames = [
  products.backpack,
  products.bikeLight,
  products.boltTShirt,
  products.fleeceJacket,
  products.onesie,
  products.redTShirt,
] as const;

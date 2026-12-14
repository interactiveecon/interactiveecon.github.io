// data.js — Follow the Chain: Value Added, Inventories and Income
//
// Part 1 chains: four stages in order, each { name, sales } (value of
//   sales in dollars). The first stage buys no inputs. `buyer` is the
//   final buyer, written to follow "before …" in a sentence.
//
// Part 2 scenarios: inventory at the start of the year (made last year),
//   produced and sold this year. `omit` lists wrong choices to leave out
//   (they would be negative or repeat another choice):
//     "q1.producedMinusSold", "q2.end", "q4.startPlusProduced"

window.FTC_DATA = {
  chains: [
    { id: "gas", product: "a gallon of gas", buyer: "a driver",
      stages: [
        { name: "Oil drilling", sales: 3.00 },
        { name: "Refining",     sales: 3.25 },
        { name: "Shipping",     sales: 3.60 },
        { name: "Retail sale",  sales: 4.00 }
      ] },
    { id: "bread", product: "a loaf of bread", buyer: "a shopper",
      stages: [
        { name: "Wheat farm",     sales: 0.60 },
        { name: "Flour mill",     sales: 1.00 },
        { name: "Bakery",         sales: 2.50 },
        { name: "Grocery store",  sales: 3.00 }
      ] },
    { id: "shirt", product: "a T-shirt", buyer: "a shopper",
      stages: [
        { name: "Cotton farm",    sales: 2 },
        { name: "Fabric mill",    sales: 5 },
        { name: "Shirt factory",  sales: 11 },
        { name: "Clothing store", sales: 20 }
      ] },
    { id: "bike", product: "a bicycle", buyer: "a rider",
      stages: [
        { name: "Steel mill",       sales: 80 },
        { name: "Frame maker",      sales: 200 },
        { name: "Bicycle factory",  sales: 450 },
        { name: "Bike shop",        sales: 600 }
      ] }
  ],

  inventories: [
    { id: "lem1",   good: "bottles of lemonade", start: 300, produced: 2000, sold: 2200,
      omit: ["q1.producedMinusSold"] },
    { id: "lem2",   good: "bottles of lemonade", start: 300, produced: 2000, sold: 1800,
      omit: [] },
    { id: "case",   good: "phone cases",         start: 100, produced: 500,  sold: 450,
      omit: [] },
    { id: "skate",  good: "skateboards",         start: 250, produced: 1200, sold: 1400,
      omit: ["q1.producedMinusSold"] },
    { id: "desk",   good: "desks",               start: 150, produced: 800,  sold: 900,
      omit: ["q1.producedMinusSold"] },
    { id: "shovel", good: "snow shovels",        start: 0,   produced: 900,  sold: 750,
      omit: ["q1.producedMinusSold", "q2.end", "q4.startPlusProduced"] }
  ]
};

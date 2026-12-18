// data.js — Capital, Labor or Neither?
//
// Each item:
//   id     — permanent key (?item=<id> opens it, for instructors)
//   desc   — the item, as the student reads it
//   answer — "K" (capital), "L" (labor) or "N" (neither)
//   why    — shown after the right answer
//   trap   — optional: feedback for a specific wrong choice, keyed by
//            choice ("K", "L" or "N"). A wrong choice with no trap gets
//            the general feedback for that choice (in app.js).

window.CL_DATA = {
  items: [
    { id: "k-oven", answer: "K",
      desc: "The ovens in a bakery.",
      why: "Ovens are tools the bakers use to make bread: capital." },

    { id: "k-hammer", answer: "K",
      desc: "A carpenter's hammer.",
      why: "A hammer is a tool a worker uses. This is one of the notes' examples of capital." },

    { id: "k-computer", answer: "K",
      desc: "An accountant's computer.",
      why: "The computer is a tool the accountant works with. Another of the notes' examples of capital." },

    { id: "k-projector", answer: "K",
      desc: "A professor's projector.",
      why: "A tool the professor uses to teach: capital." },

    { id: "k-truck", answer: "K",
      desc: "The delivery truck a florist uses to bring flowers to customers.",
      why: "The truck is a tool the florist's workers use to do their job: capital." },

    { id: "k-tractor", answer: "K",
      desc: "A tractor on a farm.",
      why: "A tractor is a tool farm workers use: capital." },

    { id: "l-bakers", answer: "L",
      desc: "The hours the bakers spend making bread.",
      why: "Labor is the time people spend working." },

    { id: "l-accountant", answer: "L",
      desc: "The time an accountant spends preparing tax returns.",
      why: "Time spent working is labor." },

    { id: "l-driver", answer: "L",
      desc: "The 30 hours a week the florist's driver spends making deliveries.",
      why: "Labor is measured as time spent working: here, 30 hours a week." },

    { id: "l-farmhand", answer: "L",
      desc: "The hours a farmhand spends harvesting the crop.",
      why: "Time spent working is labor. The tractor the farmhand drives would be capital." },

    { id: "n-bank", answer: "N",
      desc: "The money in the bakery's bank account.",
      why: "In economics, money in the bank is not capital. Capital is the set of tools workers use, and a bank balance cannot bake bread.",
      trap: {
        K: "In everyday speech, money is often called capital. In economics, capital means the tools workers use. Can a bank balance bake bread?"
      } },

    { id: "n-stock", answer: "N",
      desc: "A share of stock the bakery's owner buys.",
      why: "Buying a stock is saving, not a new tool for workers. Remember from Unit 3: buying stocks or bonds is not investment.",
      trap: {
        K: "A share of stock is a financial asset, not a tool anyone works with. Remember from Unit 3: buying stocks is not investment. What would capital be at a bakery?"
      } },

    { id: "n-bread", answer: "N",
      desc: "The loaves of bread the bakery sells.",
      why: "The bread is output (Y): what capital and labor produce, not an input.",
      trap: {
        K: "The bread is what comes out of the recipe, not a tool that goes into it. What do we call it?"
      } },

    { id: "n-wages", answer: "N",
      desc: "The wages the bakery pays its workers.",
      why: "Wages (W) are what labor is paid. The input is the time the workers spend working.",
      trap: {
        L: "Wages are what labor is paid, not labor itself. The input is the time workers spend working. Is a paycheck time spent working?"
      } }
  ]
};

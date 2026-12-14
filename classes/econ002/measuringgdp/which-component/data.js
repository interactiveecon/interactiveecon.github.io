// data.js — Which Component? C, I, G or NX
//
// Each purchase:
//   id     — permanent key (?item=<id> opens it, for instructors)
//   desc   — the purchase as the student reads it
//   who    — the first phrase of the chain
//   good   — short noun used in feedback
//   amount — dollars (shown with commas)
//   comp   — Q1 answer: "C", "I", "G", "EX" or "none"
//   type   — "dom" (U.S.-made, bought here), "ex" (export),
//            "imp" (foreign-made, bought here) or "none" (not production)
//   why1   — the reason the Q1 answer is right
//   trap   — optional { choice, feedback }: feedback for one tempting
//            wrong Q1 choice

window.WC_DATA = {
  items: [
    // ── Consumption ─────────────────────────────────────────────────────
    { id: "c1",
      desc: "A family in Ohio buys $150 of groceries grown and packed in the U.S.",
      who: "family buys groceries", good: "groceries", amount: 150,
      comp: "C", type: "dom",
      why1: "Food is a nondurable good bought by a household: consumption." },
    { id: "c2",
      desc: "A household buys a new $1,200 refrigerator made in Ohio.",
      who: "household buys a refrigerator", good: "refrigerator", amount: 1200,
      comp: "C", type: "dom",
      why1: "A refrigerator is a durable good bought by a household for its own use: consumption.",
      trap: { choice: "I", feedback: "A refrigerator lasts for years, but a household buying a good for its own use is consumption (a durable good). Investment is new capital for production, or a new house." } },
    { id: "c3",
      desc: "A patient pays $200 for a visit to a doctor in Florida.",
      who: "patient pays for a doctor's visit", good: "doctor's visit", amount: 200,
      comp: "C", type: "dom",
      why1: "Health care is a service bought by a household: consumption." },

    // ── Investment ──────────────────────────────────────────────────────
    { id: "i1",
      desc: "A bakery in Chicago buys a newly built $8,000 oven made in Ohio.",
      who: "bakery buys a new oven", good: "oven", amount: 8000,
      comp: "I", type: "dom",
      why1: "New equipment for a business is nonresidential investment.",
      trap: { choice: "C", feedback: "The bakery is a business, and the oven is equipment it will use to make bread for years. That is new capital." } },
    { id: "i2",
      desc: "A family buys a newly built $400,000 house in Arizona.",
      who: "family buys a new house", good: "house", amount: 400000,
      comp: "I", type: "dom",
      why1: "A new house is residential investment, even when a household buys it.",
      trap: { choice: "C", feedback: "A household is buying, but a newly built house is counted as residential investment, not consumption." } },
    { id: "i3",
      desc: "A toy maker produces $50,000 of toys this year that are still unsold in its warehouse at the end of the year.",
      who: "unsold toys go into inventory", good: "toys", amount: 50000,
      comp: "I", type: "dom",
      why1: "Unsold output goes into inventories, and the change in inventories is part of investment.",
      trap: { choice: "none", feedback: "The toys were produced this year, so they belong in this year's GDP. Unsold output is added to inventories. Which component includes the change in inventories?" } },
    { id: "i4",
      desc: "A trucking company buys $2,000,000 of new trucks made in Texas.",
      who: "trucking company buys new trucks", good: "trucks", amount: 2000000,
      comp: "I", type: "dom",
      why1: "New trucks for a business are new equipment: investment." },

    // ── Government purchases ────────────────────────────────────────────
    { id: "g1",
      desc: "A state government pays $2,000,000 in salaries to public school teachers.",
      who: "state pays teachers", good: "teaching", amount: 2000000,
      comp: "G", type: "dom",
      why1: "The state is buying a service, teaching: a government purchase." },
    { id: "g2",
      desc: "A city buys $500,000 of new police cars made in Michigan.",
      who: "city buys police cars", good: "police cars", amount: 500000,
      comp: "G", type: "dom",
      why1: "A government buying newly produced goods is a government purchase." },

    // ── Exports ─────────────────────────────────────────────────────────
    { id: "x1",
      desc: "Boeing sells a $100,000,000 airplane built in Washington State to an airline in France.",
      who: "French airline buys a U.S.-built plane", good: "airplane", amount: 100000000,
      comp: "EX", type: "ex",
      why1: "The plane was produced in the U.S. and bought abroad: an export.",
      trap: { choice: "I", feedback: "The airline is buying capital, but it is a French airline. A U.S.-made good bought by someone abroad is an export." } },
    { id: "x2",
      desc: "An Iowa farmer sells $1,000,000 of soybeans to a buyer in China.",
      who: "buyer in China buys U.S. soybeans", good: "soybeans", amount: 1000000,
      comp: "EX", type: "ex",
      why1: "The soybeans were grown in the U.S. and bought abroad: an export." },

    // ── Imports (bought here, made abroad) ──────────────────────────────
    { id: "m1",
      desc: "A U.S. household buys a new $30,000 car made in Japan.",
      who: "household buys a Japanese car", good: "car", amount: 30000,
      comp: "C", type: "imp",
      why1: "A household is buying a good for its own use, so it is consumption, even though the car was made abroad." },
    { id: "m2",
      desc: "A factory in Ohio buys a new $500,000 machine made in Germany.",
      who: "Ohio factory buys a German machine", good: "machine", amount: 500000,
      comp: "I", type: "imp",
      why1: "New equipment for a business is investment, even though it was made abroad." },
    { id: "m3",
      desc: "A family buys $40 of wine made in France.",
      who: "family buys French wine", good: "wine", amount: 40,
      comp: "C", type: "imp",
      why1: "A household is buying a good for its own use: consumption, even though the wine was made abroad." },
    { id: "m4",
      desc: "A city buys $3,000,000 of new buses made in Canada.",
      who: "city buys Canadian buses", good: "buses", amount: 3000000,
      comp: "G", type: "imp",
      why1: "A government buying goods is a government purchase, even when the goods were made abroad." },

    // ── Not part of GDP ─────────────────────────────────────────────────
    { id: "n1",
      desc: "Maria buys $5,000 of shares in a bakery company.",
      who: "Maria buys shares", good: "shares", amount: 5000,
      comp: "none", type: "none",
      why1: "A share is a paper asset: ownership changes hands, but nothing new is produced. Economists call this saving, not investment.",
      trap: { choice: "I", feedback: "In everyday speech this is \"investing,\" but to economists investment means spending on new capital, like the bakery's new oven. Buying shares is a paper transaction: economists call it saving." } },
    { id: "n2",
      desc: "The federal government sends a $1,800 Social Security check to a retiree.",
      who: "government sends a Social Security check", good: "Social Security check", amount: 1800,
      comp: "none", type: "none",
      why1: "Social Security is a transfer payment: the government buys no good or service in return, so it is not in G.",
      trap: { choice: "G", feedback: "The government is spending money, but it buys no good or service in return. That is a transfer payment, and G includes only purchases." } },
    { id: "n3",
      desc: "A student buys a used car from a neighbor for $6,000.",
      who: "student buys a used car", good: "used car", amount: 6000,
      comp: "none", type: "none",
      why1: "The car was counted in GDP the year it was made. Reselling it produces nothing new.",
      trap: { choice: "C", feedback: "A household is buying, but the car is used. It was already counted in the year it was made." } },
    { id: "n4",
      desc: "A family buys a $1,000 government bond.",
      who: "family buys a government bond", good: "bond", amount: 1000,
      comp: "none", type: "none",
      why1: "A bond is a paper asset: money is exchanged, but no good or service is produced.",
      trap: { choice: "G", feedback: "The government receives the money, but no good or service is produced or bought. A bond is a paper asset." } }
  ]
};

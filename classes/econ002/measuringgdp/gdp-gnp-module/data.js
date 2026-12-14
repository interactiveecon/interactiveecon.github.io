// data.js — GDP vs. GNP
//
// Activities (15). Each one:
//   where    — "in" (inside the U.S.) or "out" (outside the U.S.)
//   who      — "us" (U.S. citizens or U.S. companies) or "foreign"
//   takeaway — the one-line lesson shown after Question 4
//
// The region (GDP only, GNP only, both, neither) and the Question 4 answer
// (add, subtract, nothing) follow from `where` and `who` in app.js.
// Every amount is the income earned, as in the notes' Ford/Honda/Jeff/David example.

window.GNP_DATA = {
  activities: [
    // ── In the U.S., by U.S. citizens: both ───────────────────────────
    { id: "b1", title: "Ford in Detroit",
      desc: "Ford, a U.S. company, builds $25 million of trucks in Detroit.",
      where: "in", who: "us",
      takeaway: "Production in the U.S. by a U.S. company counts in both GDP and GNP." },
    { id: "b2", title: "A nurse in Texas",
      desc: "An American nurse earns $90,000 working at a hospital in Houston.",
      where: "in", who: "us",
      takeaway: "An American working in the U.S. is in both measures." },
    { id: "b3", title: "Americans at a Toyota plant",
      desc: "American workers earn $40 million in wages at a Toyota plant in Kentucky.",
      where: "in", who: "us",
      takeaway: "The plant is Japanese-owned, but these wages are earned by U.S. citizens in the U.S., so they count in both GDP and GNP. Only the profits that go to Toyota are GDP only." },
    { id: "b4", title: "A farm in Iowa",
      desc: "An American family earns $300,000 growing corn on its farm in Iowa.",
      where: "in", who: "us",
      takeaway: "Production in the U.S. by U.S. citizens counts in both." },

    // ── In the U.S., by non-U.S. citizens: GDP only ───────────────────
    { id: "g1", title: "Honda in Ohio",
      desc: "Honda, a Japanese company, earns $15 million in profit building Civics in Ohio.",
      where: "in", who: "foreign",
      takeaway: "The production happens in the U.S., so it is in GDP. The profit goes to a foreign company, so it is not in GNP: it is a factor payment to abroad." },
    { id: "g2", title: "David at RAND",
      desc: "David, a citizen of Ghana, earns $1.5 million working at the RAND Corporation in Santa Monica.",
      where: "in", who: "foreign",
      takeaway: "David's work happens in the U.S. (GDP), but he is not a U.S. citizen, so his wages are a factor payment to abroad." },
    { id: "g3", title: "A Canadian engineer in Michigan",
      desc: "A Canadian citizen earns $120,000 working as an engineer at a factory in Michigan.",
      where: "in", who: "foreign",
      takeaway: "Inside the U.S., by a non-citizen: GDP only." },
    { id: "g4", title: "Toyota's profits in Kentucky",
      desc: "Toyota, a Japanese company, earns $60 million in profit from its plant in Kentucky.",
      where: "in", who: "foreign",
      takeaway: "Compare with the American workers at the same plant: their wages are in both, but Toyota's profit is GDP only." },
    { id: "g5", title: "A French chef in New York",
      desc: "A French citizen earns $80,000 as a chef at a restaurant in New York.",
      where: "in", who: "foreign",
      takeaway: "Inside the U.S., by a non-citizen: GDP only." },

    // ── Outside the U.S., by U.S. citizens: GNP only ──────────────────
    { id: "n1", title: "Jeff in Switzerland",
      desc: "Jeff, an American citizen, earns $1 million teaching economics at a university in Switzerland.",
      where: "out", who: "us",
      takeaway: "Jeff's work happens outside the U.S., so it is not in U.S. GDP. He is a U.S. citizen, so it is in GNP: a factor payment from abroad." },
    { id: "n2", title: "A U.S. company in Mexico",
      desc: "A U.S. company earns $20 million in profit from its factory in Mexico.",
      where: "out", who: "us",
      takeaway: "Outside the U.S., by a U.S. company: GNP only." },
    { id: "n3", title: "An American engineer in Germany",
      desc: "An American citizen earns $150,000 working as an engineer in Germany.",
      where: "out", who: "us",
      takeaway: "Outside the U.S., by a U.S. citizen: GNP only." },
    { id: "n4", title: "Rent from Canada",
      desc: "An American earns $50,000 in rent from an apartment building she owns in Toronto.",
      where: "out", who: "us",
      takeaway: "Rent is a factor payment. Earned abroad by a U.S. citizen, it is in GNP but not in U.S. GDP." },

    // ── Outside the U.S., by non-U.S. citizens: neither ───────────────
    { id: "x1", title: "Toyota in Japan",
      desc: "Toyota, a Japanese company, earns $500 million in profit building cars in Japan.",
      where: "out", who: "foreign",
      takeaway: "Outside the U.S. and not by U.S. citizens, so it is in neither U.S. GDP nor U.S. GNP." },
    { id: "x2", title: "A Mexican worker in Mexico",
      desc: "A Mexican citizen earns $20,000 working at a factory in Monterrey.",
      where: "out", who: "foreign",
      takeaway: "Outside the U.S., by a non-citizen: neither U.S. measure." }
  ]
};

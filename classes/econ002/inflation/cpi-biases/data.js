// data.js — Is the CPI Overstating Inflation?
//
// Each story:
//   id       — permanent key (?item=<id> opens it, for instructors)
//   desc     — the story, as the student reads it
//   problem  — the answer to Question 1:
//                "sub"  substitution bias
//                "new"  introduction of new goods
//                "qual" unmeasured changes in quality
//                "none" no problem: prices really rose
//              The answer to Question 2 follows from it (see app.js):
//              the CPI overstates for sub / new / qual, gets it right for none.
//   why1     — shown after a correct answer to Question 1
//   why2     — shown after a correct answer to Question 2
//   takeaway — shown once Question 2 is answered correctly
//   (**…** renders as bold)

window.CPI_DATA = {
  stories: [
    // ── Substitution bias ──────────────────────────────────────────────
    { id: "sub-beef",
      problem: "sub",
      desc: "Beef doubles from $5 to $10 a pound. Chicken stays at $5. The Rivera family starts buying less beef and more chicken.",
      why1: "The family switched toward chicken, whose relative price fell. The CPI's fixed basket keeps the old amount of beef.",
      why2: "The CPI prices the old basket, with all that beef at $10. The family avoids part of the increase by switching, so its cost of living rose less than the CPI says.",
      takeaway: "**Substitution bias:** the fixed basket cannot show people switching toward goods that became relatively cheaper." },

    { id: "sub-cereal",
      problem: "sub",
      desc: "A name-brand cereal goes up 30% in price. Store-brand cereal stays the same, and many shoppers switch to the store brand.",
      why1: "Shoppers switched toward the store brand, whose relative price fell. The fixed basket keeps the old amount of the name brand.",
      why2: "The CPI counts the full 30% rise on the name brand as if shoppers kept buying it. Many did not, so their cost of living rose less.",
      takeaway: "**Substitution bias:** the fixed basket cannot show people switching toward goods that became relatively cheaper." },

    { id: "sub-apples",
      problem: "sub",
      desc: "A frost ruins the apple crop and apple prices jump 50%. Pear prices do not change, so families buy more pears and fewer apples.",
      why1: "Families switched toward pears, whose relative price fell. The CPI's fixed basket keeps the old amount of apples.",
      why2: "The CPI prices the old basket, with all those apples at the higher price. Families avoid part of the increase by switching.",
      takeaway: "**Substitution bias:** the fixed basket cannot show people switching toward goods that became relatively cheaper." },

    // ── Introduction of new goods ──────────────────────────────────────
    // Kept apart from substitution bias on purpose: nobody switches away
    // from an existing good, and no price in the basket changes.
    { id: "new-streaming",
      problem: "new",
      desc: "The first movie-streaming service appears: unlimited movies at home for $15 a month. The Rivera family signs up, and still goes to the theater as often as before. The price of a movie ticket does not change.",
      why1: "Streaming did not exist when the basket was chosen, so it is not in the fixed basket. It is not substitution bias: no relative price in the basket changed, and the family did not switch away from anything.",
      why2: "The CPI does not move, because the ticket price did not change. But the family can now buy something it values that was not for sale before: each dollar goes further. The CPI misses that gain.",
      takeaway: "**New goods** make consumers better off and raise the real value of the dollar, but they do not reduce the CPI." },

    { id: "new-medicine",
      problem: "new",
      desc: "A company invents the first medicine for a painful illness. Before this, there was nothing patients could buy to treat it. No other prices change.",
      why1: "The medicine did not exist when the basket was chosen, so it is not in the fixed basket. It is not substitution bias: patients had no other treatment to switch from.",
      why2: "The CPI keeps pricing the old basket, which did not change. Patients can now buy something that makes them much better off, and the CPI misses it.",
      takeaway: "**New goods** make consumers better off and raise the real value of the dollar, but they do not reduce the CPI." },

    { id: "new-video-call",
      problem: "new",
      desc: "The first free video-calling apps appear. Grandparents who live far away can now see their grandchildren face to face from home, which was not possible before at any price. No other prices change.",
      why1: "Video calling did not exist when the basket was chosen, so it is not in the fixed basket. It is not substitution bias: no relative price in the basket changed.",
      why2: "The CPI keeps pricing the old basket, which did not change. Families are better off, and the CPI misses it.",
      takeaway: "**New goods** make consumers better off and raise the real value of the dollar, but they do not reduce the CPI." },

    // ── Unmeasured changes in quality ──────────────────────────────────
    { id: "qual-phone",
      problem: "qual",
      desc: "Last year's phone cost $800. This year's model costs $840, but its battery lasts twice as long and its camera is much better. The CPI records a 5% price increase.",
      why1: "The phone itself got better. Part of the extra $40 buys a better product, not a higher price for the same product.",
      why2: "The CPI counts the whole 5% as a price rise. Part of it is really a better phone, so the true price increase is smaller.",
      takeaway: "**Unmeasured changes in quality:** quality improvements raise the value of the dollar but are often not fully measured." },

    { id: "qual-laptop",
      problem: "qual",
      desc: "A new laptop costs the same as last year's model but runs twice as fast. The CPI records no change in the laptop's price.",
      why1: "The laptop itself got better for the same price.",
      why2: "The same dollars now buy a much better laptop, so the effective price fell. Recording 'no change' makes the CPI's rise too big.",
      takeaway: "**Unmeasured changes in quality:** quality improvements raise the value of the dollar but are often not fully measured." },

    { id: "qual-car",
      problem: "qual",
      desc: "This year's car costs 2% more than last year's model, but it now comes with automatic emergency braking and better gas mileage.",
      why1: "The car itself got better. Part of the extra 2% buys a better product.",
      why2: "The CPI counts the whole 2% as a price rise. With the improvements, the true price change is smaller.",
      takeaway: "**Unmeasured changes in quality:** quality improvements raise the value of the dollar but are often not fully measured." },

    // ── No problem: prices really rose ─────────────────────────────────
    { id: "none-haircut",
      problem: "none",
      desc: "A haircut goes from $20 to $22. It is exactly the same haircut, and people get haircuts as often as before.",
      why1: "Nothing changed except the price: no switching, no new product and no better product. This is simply a price increase.",
      why2: "The fixed basket fits this case: the same haircut, bought as often, now costs 10% more. The CPI shows exactly that.",
      takeaway: "Not every price rise is a measurement problem. When the product and people's buying stay the same, the CPI gets it right." },

    { id: "none-bus",
      problem: "none",
      desc: "Bus fares rise from $2.00 to $2.20. The buses and routes are the same, and riders take the bus as often as before.",
      why1: "Nothing changed except the price: no switching, no new product and no better product. This is simply a price increase.",
      why2: "The same rides, taken as often, now cost 10% more. The fixed basket measures this correctly.",
      takeaway: "Not every price rise is a measurement problem. When the product and people's buying stay the same, the CPI gets it right." }
  ]
};

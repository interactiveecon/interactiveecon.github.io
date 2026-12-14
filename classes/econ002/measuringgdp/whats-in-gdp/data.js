// data.js — What Counts in GDP?
//
// Each item:
//   id       — permanent key
//   title    — short name shown on the item card
//   desc     — one-sentence description
//   counted  — true if it is counted in this year's U.S. GDP
//   rule     — the rule that decides it (one of the seven keys in RULES)
//   hint     — feedback when Q1 (counted or not?) is answered wrong
//   takeaway — the one-sentence lesson, shown after Q2 is answered right
//
// Every rule comes from the Unit 3 notes (Section 1: what counts;
// Section 4: what GDP misses).

(function (root) {
  'use strict';

  // Q2 choices, in the fixed order shown. `fb` is the feedback for a wrong tap.
  const RULES = {
    final: {
      counted: true,
      text: 'It is a new final good or service produced this year',
      fb: 'A final good is bought by its final user, not used up making something else. Is that what happens here? And was it produced this year?'
    },
    fee: {
      counted: true,
      text: 'It is a fee or commission: a new service produced this year',
      fb: 'A fee or commission pays for a service, such as an agent’s or a broker’s work. Is someone being paid for a service here?'
    },
    intermediate: {
      counted: false,
      text: 'It is an intermediate good: its value is already in the final good',
      fb: 'An intermediate good is bought by a firm to use in making something else. Who is the buyer here, and what do they do with it?'
    },
    used: {
      counted: false,
      text: 'It is a used good: it was counted in the year it was made',
      fb: 'A used good was made in an earlier year. Was this made in an earlier year?'
    },
    paper: {
      counted: false,
      text: 'It is a paper asset: money changes hands but nothing new is produced',
      fb: 'A paper asset is a stock or a bond. Is a stock or bond changing hands here?'
    },
    transfer: {
      counted: false,
      text: 'It is a transfer payment: nothing is bought in return',
      fb: 'A transfer payment is money paid with no good or service in return, such as Social Security. Is that what happens here?'
    },
    nonmarket: {
      counted: false,
      text: 'It is nonmarket activity: nothing is sold',
      fb: 'Nonmarket activity is work people do for themselves, with no sale. Is anything sold here?'
    }
  };

  const ITEMS = [
    // ── Counted: new final goods and services ──────────────────────────
    { id: 'c1', title: 'A new car',
      desc: 'A factory in Ohio builds a new car this year, and a family buys it.',
      counted: true, rule: 'final',
      hint: 'Was the car newly produced this year? Who uses it?',
      takeaway: 'A new final good produced in the U.S. this year is counted in GDP.' },
    { id: 'c2', title: 'A haircut',
      desc: 'You pay a barber in Texas for a haircut.',
      counted: true, rule: 'final',
      hint: 'GDP counts services as well as goods. Was a new service produced?',
      takeaway: 'Services produced this year count in GDP, just like goods.' },
    { id: 'c3', title: 'Flour for home baking',
      desc: 'A family buys a bag of flour to bake cookies at home.',
      counted: true, rule: 'final',
      hint: 'Who is the final user of the flour here: a firm or the family?',
      takeaway: 'The same good can be intermediate for one buyer and final for another. Here the family is the final user, so the flour is a final good.' },
    { id: 'c4', title: 'New tires for your car',
      desc: 'A driver buys four new tires at a tire shop for her own car.',
      counted: true, rule: 'final',
      hint: 'Is the driver a firm that uses the tires to make something to sell?',
      takeaway: 'Bought by the driver for her own use, the tires are a final good. Sold to a car maker, the same tires would be intermediate.' },
    { id: 'c5', title: 'A newly built house',
      desc: 'A builder finishes a new house this year, and a family buys it.',
      counted: true, rule: 'final',
      hint: 'Was the house newly produced this year?',
      takeaway: 'A new house is new production this year, so it counts in GDP.' },
    { id: 'c6', title: 'Private university tuition',
      desc: 'A student pays tuition to a private university.',
      counted: true, rule: 'final',
      hint: 'What does the tuition pay for? Is that a newly produced service?',
      takeaway: 'Tuition pays for a service produced this year, education, so it counts.' },
    { id: 'c7', title: 'A new oven for a bakery',
      desc: 'A bakery buys a newly built oven.',
      counted: true, rule: 'final',
      hint: 'The bakery will use the oven for years. Is the oven used up inside the bread, like flour is?',
      takeaway: 'New equipment is a final good: it is not used up in one product. It counts in GDP when it is produced.' },
    { id: 'c8', title: 'Repaving a road',
      desc: 'A city pays a construction company to repave a road.',
      counted: true, rule: 'final',
      hint: 'Is the city buying a newly produced service?',
      takeaway: 'Government purchases of goods and services are new production and count in GDP.' },
    { id: 'c9', title: 'A tractor sold to Canada',
      desc: 'A factory in Iowa builds a tractor this year and sells it to a farmer in Canada.',
      counted: true, rule: 'final',
      hint: 'Where was the tractor produced? Does it matter where the buyer lives?',
      takeaway: 'GDP counts production inside the U.S., whoever buys it.' },

    // ── Counted: fees and commissions ──────────────────────────────────
    { id: 'f1', title: 'A real estate agent’s commission',
      desc: 'An agent earns a $9,000 commission selling a house that was built in 1995.',
      counted: true, rule: 'fee',
      hint: 'The house is old, but is the agent’s work this year new?',
      takeaway: 'The old house is not counted again, but the agent’s commission pays for a new service, so it counts.' },
    { id: 'f2', title: 'A stockbroker’s fee',
      desc: 'A broker charges you a $20 fee to buy shares of stock for you.',
      counted: true, rule: 'fee',
      hint: 'The shares are a paper asset, but is the broker’s service new?',
      takeaway: 'The stock is a paper asset, but the broker’s fee pays for a new service, so it counts.' },
    { id: 'f3', title: 'An auction house fee',
      desc: 'An auction house charges a seller a $300 fee to sell an old painting.',
      counted: true, rule: 'fee',
      hint: 'The painting is old, but did the auction house do new work this year?',
      takeaway: 'The painting was counted when it was made. The auction house’s fee pays for a new service, so it counts.' },

    // ── Not counted: intermediate goods ────────────────────────────────
    { id: 'i1', title: 'Flour for a bakery',
      desc: 'A mill sells flour to a bakery, which uses it to bake bread to sell.',
      counted: false, rule: 'intermediate',
      hint: 'Where does the value of the flour end up? Would counting the flour and the bread count it twice?',
      takeaway: 'The flour’s value is already in the price of the bread, so counting it again would be double counting.' },
    { id: 'i2', title: 'Tires for an auto plant',
      desc: 'A tire company sells tires to an auto plant, which puts them on new cars.',
      counted: false, rule: 'intermediate',
      hint: 'Where does the value of the tires end up?',
      takeaway: 'The tires’ value is already in the price of the new cars, so they are not counted separately.' },
    { id: 'i3', title: 'Boards for a furniture factory',
      desc: 'A lumber mill sells boards to a factory that makes tables.',
      counted: false, rule: 'intermediate',
      hint: 'Where does the value of the boards end up?',
      takeaway: 'The boards are an input. Their value is already in the price of the tables.' },
    { id: 'i4', title: 'Coffee beans for a café',
      desc: 'A café buys coffee beans to brew the drinks it sells.',
      counted: false, rule: 'intermediate',
      hint: 'The café sells drinks, not beans. Where does the value of the beans end up?',
      takeaway: 'The beans’ value is in the price of the drinks the café sells, so the beans are not counted separately.' },

    // ── Not counted: used goods ────────────────────────────────────────
    { id: 'u1', title: 'A used car',
      desc: 'You buy a used car from your neighbor.',
      counted: false, rule: 'used',
      hint: 'When was the car produced? Was it already counted then?',
      takeaway: 'The car was counted in the year it was made. Counting it again would be double counting.' },
    { id: 'u2', title: 'An older house',
      desc: 'A family buys a house that was built in 1995.',
      counted: false, rule: 'used',
      hint: 'When was the house produced?',
      takeaway: 'The house was counted in 1995. Only the agent’s commission, if there is one, is new production.' },
    { id: 'u3', title: 'A used textbook',
      desc: 'A student sells last year’s textbook to another student.',
      counted: false, rule: 'used',
      hint: 'When was the book produced?',
      takeaway: 'The book was counted when it was printed. Reselling it produces nothing new.' },

    // ── Not counted: paper assets ──────────────────────────────────────
    { id: 'p1', title: 'Shares of stock',
      desc: 'An investor buys shares of stock in a technology company.',
      counted: false, rule: 'paper',
      hint: 'Is anything newly produced when shares change hands?',
      takeaway: 'A share is a paper asset. Ownership changes hands, but nothing new is produced.' },
    { id: 'p2', title: 'A government bond',
      desc: 'A family buys a government bond.',
      counted: false, rule: 'paper',
      hint: 'Is anything newly produced when a bond is bought?',
      takeaway: 'A bond is a paper asset. Money is exchanged, but no good or service is produced.' },
    { id: 'p3', title: 'Shares in a company building a factory',
      desc: 'You buy shares in a company that is building a new factory.',
      counted: false, rule: 'paper',
      hint: 'Are you buying the factory, or a piece of paper?',
      takeaway: 'Your shares are a paper asset. The factory will count in GDP when it is built, but buying the shares does not.' },

    // ── Not counted: transfer payments ─────────────────────────────────
    { id: 't1', title: 'A Social Security check',
      desc: 'A retiree receives her monthly Social Security check.',
      counted: false, rule: 'transfer',
      hint: 'What does the government get in return for the check?',
      takeaway: 'Social Security is a transfer payment: no good or service is bought, so it is not counted.' },
    { id: 't2', title: 'Unemployment insurance',
      desc: 'A laid-off worker receives an unemployment insurance payment.',
      counted: false, rule: 'transfer',
      hint: 'What does the government get in return for the payment?',
      takeaway: 'Unemployment insurance is a transfer payment: nothing is produced in exchange, so it is not counted.' },

    // ── Not counted: nonmarket activity ────────────────────────────────
    { id: 'n1', title: 'Caring for your own children',
      desc: 'A parent stays home to care for their own children.',
      counted: false, rule: 'nonmarket',
      hint: 'Is anyone paid? Is anything sold?',
      takeaway: 'Care at home is valuable, but nothing is sold, so GDP does not count it. Paid childcare at a daycare would count.' },
    { id: 'n2', title: 'Cleaning your own apartment',
      desc: 'You clean your own apartment instead of hiring a cleaner.',
      counted: false, rule: 'nonmarket',
      hint: 'Is anyone paid for the cleaning?',
      takeaway: 'Housework you do yourself is not sold, so GDP does not count it, even though the same cleaning gets done.' },
    { id: 'n3', title: 'Painting your own house',
      desc: 'A homeowner spends a weekend painting his own house.',
      counted: false, rule: 'nonmarket',
      hint: 'Is anyone paid for the painting?',
      takeaway: 'Work people do for themselves is not counted. Hiring a painter would count.' }
  ];

  root.GDP_DATA = { RULES, ITEMS };
})(typeof window !== 'undefined' ? window : globalThis);

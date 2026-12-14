/* ECON 002 Review — Unit 1: Introduction to Economics.
   Format: CLAUDE.md, "ECON 002 Review App". Section 3.1 (Types of
   Economics) is left out on purpose: no Unit 1 goal covers it. */
REVIEW.registerUnit({
  unit: 1,
  title: "Introduction to Economics",
  goals: [
    { id: "U1-G1", text: "Define economics and scarcity, and explain how scarcity creates trade-offs." },
    { id: "U1-G2", text: "List the four assumptions we use to solve problems economically." },
    { id: "U1-G3", text: "Explain what an opportunity cost is and why it matters." },
    { id: "U1-G4", text: "Use marginal reasoning to find the best decision: TB rises but MB falls; TC rises and MC rises; net benefit (TB − TC) is largest where MB = MC." },
    { id: "U1-G5", text: "Identify positive and normative statements, and the four criteria for judging economic outcomes (efficiency, equity, growth, stability)." },
    { id: "U1-G6", text: "Describe the business cycle (peak, trough, recession, expansion) and the three key macroeconomic variables." }
  ],
  sections: [
    { id: "U1-S1",   label: "1 What is Economics?" },
    { id: "U1-S2.1", label: "2.1 The Four Assumptions" },
    { id: "U1-S2.2", label: "2.2 Marginal Benefit and Marginal Cost" },
    { id: "U1-S2.3", label: "2.3 Finding the Best Choice: MB = MC" },
    { id: "U1-S3.2", label: "3.2 Economic Analysis" },
    { id: "U1-S4",   label: "4 The Business Cycle" }
  ],
  resources: {
    labs: {
      "opportunity-cost":   { title: "Opportunity Cost", url: "/classes/econ002/introduction/opportunity-cost/" },
      "marginalism":        { title: "Marginal Benefit and Marginal Cost", url: "/classes/econ002/introduction/marginalism/" },
      "positive-normative": { title: "Positive vs. Normative Economics", url: "/classes/econ002/introduction/normative-positive/" },
      "business-cycle":     { title: "The Business Cycle", url: "/classes/econ002/introduction/business-cycle/" }
    },
    decks: {
      "disc-intro": { title: "Discussion: Thinking Like an Economist", url: "/classes/econ002/discussion/thinking-like-an-economist/" }
    }
  },
  questions: [

    /* ── Section 1: What is Economics? ─────────────────────────── */

    {
      id: "U1-Q001",
      type: "name_type",
      section: "U1-S1",
      goals: ["U1-G1"],
      prompt: "Your school has one computer lab. The chess club and the robotics club both want it on Tuesday evening, and only one can use it. Which term names the basic problem?",
      choices: [
        { text: "Scarcity", correct: true,
          feedback: "Right. The lab is limited, so both clubs cannot have what they want." },
        { text: "Opportunity cost",
          feedback: "Opportunity cost is what gets given up once a choice is made. The problem that forces the choice in the first place is that the lab is limited: scarcity." },
        { text: "An incentive",
          feedback: "An incentive is something that motivates an action. Nothing here is rewarding or penalizing either club; the problem is that there is only one lab." },
        { text: "Normative analysis",
          feedback: "Normative analysis is about how things should be. The problem here is a fact: there is one lab and two clubs." }
      ],
      explanation: "Scarcity means the resources needed to fulfill our wants are limited. One lab cannot serve two clubs at the same time, so someone has to choose.",
      review: { ps: ["Problem Set 1, Question 2"], labs: [], decks: ["disc-intro"] }
    },
    {
      id: "U1-Q002",
      type: "fill_blank",
      section: "U1-S1",
      goals: ["U1-G1"],
      prompt: "Economics is the study of how individuals, businesses, and governments make the best decisions, given their {1} resources. Using resources for one decision leaves fewer for other decisions; this is called a {2}.",
      blanks: [
        { accept: ["scarce"] },
        { accept: ["trade-off", "tradeoff"] }
      ],
      bank: ["scarce", "unlimited", "trade-off", "incentive", "margin"],
      wrong: {
        "unlimited": "If resources were unlimited, there would be no choices to make, and nothing for economics to study.",
        "incentive": "An incentive motivates an action. Having fewer resources left for other decisions is a trade-off.",
        "margin": "The margin is about one more unit of something. Having fewer resources left for other decisions is a trade-off."
      },
      explanation: "Scarcity is why choices exist at all: because resources are limited, every use of them leaves less for something else.",
      review: { ps: ["Problem Set 1, Question 1", "Problem Set 1, Question 3"], labs: [], decks: ["disc-intro"] }
    },
    {
      id: "U1-Q003",
      type: "spot_flaw",
      section: "U1-S1",
      goals: ["U1-G1"],
      prompt: "Two of these statements about scarcity reason correctly. Which one does not?",
      statements: [
        { text: "A billionaire still faces scarcity, because she has only 24 hours in a day." },
        { text: "If the price of a good fell to zero, it would no longer be scarce, because everyone could have as much as they want.", flawed: true },
        { text: "Because a city's budget is limited, spending more on roads means spending less on something else." }
      ],
      explanation: "A zero price does not create more of anything. The good still takes limited resources to produce, and at a price of zero people would want more of it than exists. Scarcity is about limited resources, not about prices.",
      review: { ps: ["Problem Set 1, Question 2"], labs: [], decks: ["disc-intro"] }
    },
    {
      id: "U1-Q004",
      type: "commit_compare",
      section: "U1-S1",
      goals: ["U1-G1"],
      prompt: "Name one thing that is scarce in your life this week, and describe one trade-off it forces you to make.",
      modelAnswer: "Time is scarce for me this week. I have an exam on Thursday and a work shift on Wednesday night. Every hour I spend at work is an hour I cannot spend studying, so working the shift means studying less.",
      lookFor: [
        "Names a resource that is genuinely limited (time, money, energy, a shared space), not just something you want.",
        "Describes using it for one thing, which leaves less of it for something else."
      ],
      explanation: "Scarcity creates trade-offs because using a limited resource one way means it is not available for another.",
      review: { ps: ["Problem Set 1, Question 3"], labs: [], decks: ["disc-intro"] }
    },

    /* ── Section 2.1: The Four Assumptions ─────────────────────── */

    {
      id: "U1-Q005",
      type: "fill_blank",
      section: "U1-S2.1",
      goals: ["U1-G2"],
      prompt: "The four assumptions we use to solve problems economically: People are {1}. People respond to {2}. Cost means {3} cost. Optimal decisions are made at the {4}.",
      blanks: [
        { accept: ["rational"] },
        { accept: ["incentives"] },
        { accept: ["opportunity"] },
        { accept: ["margin"] }
      ],
      bank: ["rational", "incentives", "opportunity", "margin", "average", "money", "selfish"],
      wrong: {
        "average": "Decisions are made by comparing the benefit and cost of one more unit, at the margin, not by looking at averages.",
        "money": "Cost means opportunity cost: what you give up, which is often not money at all.",
        "selfish": "Rational does not mean selfish. It means using the information you have, weighing costs and benefits, and trying to make the best decision."
      },
      explanation: "These four assumptions are the toolkit for every problem in the course: rational people respond to incentives, count what they give up, and decide one step at a time.",
      review: { ps: ["Problem Set 1, Question 4"], labs: [], decks: ["disc-intro"] }
    },
    {
      id: "U1-Q006",
      type: "classify",
      section: "U1-S2.1",
      goals: ["U1-G2", "U1-G3"],
      prompt: "Which assumption does each example show best?",
      categories: ["People are rational", "People respond to incentives", "Cost means opportunity cost", "Decisions at the margin"],
      items: [
        { text: "A city adds a 10-cent fee on plastic bags, and more shoppers bring their own bags.",
          answer: "People respond to incentives",
          why: "The fee is a penalty that changes behavior: an incentive." },
        { text: "Before buying a laptop, Ana compares prices, reviews and battery life.",
          answer: "People are rational",
          why: "She uses the information available and weighs costs and benefits to make the best decision she can." },
        { text: "Going to a free concert means Ben gives up the $60 he would have earned at his job.",
          answer: "Cost means opportunity cost",
          why: "The concert costs no money, but it costs Ben his next best option: $60 of work." },
        { text: "Kira is deciding whether to run one more mile, not whether to start running at all.",
          answer: "Decisions at the margin",
          why: "She is deciding about a little more of something: one more mile." }
      ],
      explanation: "Each assumption describes a different part of how people decide: using information (rational), reacting to rewards and penalties (incentives), counting what is given up (opportunity cost), and deciding one step at a time (the margin).",
      review: { ps: ["Problem Set 1, Question 4", "Problem Set 1, Question 6", "Problem Set 1, Question 10"], labs: [], decks: ["disc-intro"] }
    },
    {
      id: "U1-Q007",
      type: "name_type",
      section: "U1-S2.1",
      goals: ["U1-G3"],
      prompt: "Dev has one free evening. From favorite to least favorite, his options are: a soccer game with friends, a paid shift that earns $50, and a movie at home. He goes to the soccer game. What is his opportunity cost?",
      choices: [
        { text: "The $50 shift", correct: true,
          feedback: "Right. The shift is his next best option, so it is what he gives up." },
        { text: "The $50 shift and the movie",
          feedback: "Opportunity cost is only the next best option. He could only have done one other thing with the evening, so you do not add them up." },
        { text: "The movie",
          feedback: "The movie is his last choice. He would have worked the shift before watching a movie, so the shift is what he gives up." },
        { text: "Nothing, because the soccer game is free",
          feedback: "Free means no price, not no cost. The game uses an evening he could have spent earning $50." }
      ],
      explanation: "Opportunity cost is what you give up: your next best option. Rank the alternatives; the one just below your choice is the cost.",
      review: { ps: ["Problem Set 1, Question 7", "Problem Set 1, Question 8"], labs: ["opportunity-cost"], decks: ["disc-intro"] }
    },
    {
      id: "U1-Q008",
      type: "spot_flaw",
      section: "U1-S2.1",
      goals: ["U1-G3"],
      prompt: "All three sentences are about Dev's evening (soccer first, then the $50 shift, then a movie), and all three reach the right answer. Which one gets there with bad reasoning?",
      statements: [
        { text: "The opportunity cost is the shift, because that is what Dev would have done if he had not gone to the game." },
        { text: "The opportunity cost is the shift, because the shift is worth more money than the movie.", flawed: true },
        { text: "The opportunity cost is the shift and not the shift plus the movie, because he could only do one of them." }
      ],
      explanation: "What makes something the opportunity cost is that you would have chosen it next, not how much money it involves. If Dev liked the movie more than the $50 shift, the movie would be the cost, even though it involves no money. Ranking by price gives the right answer here only by luck.",
      review: { ps: ["Problem Set 1, Question 8"], labs: ["opportunity-cost"], decks: ["disc-intro"] }
    },
    {
      id: "U1-Q009",
      type: "name_type",
      section: "U1-S2.1",
      goals: ["U1-G3"],
      prompt: "Your club offers free pizza at a one-hour meeting. If you skip the meeting, you would spend that hour at your job, earning $15. What does going to the meeting cost you?",
      choices: [
        { text: "The $15 you would have earned at work", correct: true,
          feedback: "Right. Free pizza has no price, but the hour still has a cost: your next best use of it." },
        { text: "Nothing, because the pizza is free",
          feedback: "Free is a claim about price, not cost. You give up an hour you would have spent earning $15." },
        { text: "The price of the pizza",
          feedback: "You do not pay for the pizza, so its price is not something you give up. What you give up is the hour of work." },
        { text: "The $15 plus the price of the pizza",
          feedback: "You never pay for the pizza, so there is nothing to add. The cost is only your next best option: $15 of work." }
      ],
      explanation: "There is no such thing as a free lunch. Even when something costs no money, it uses scarce resources, including your time, and the cost is your next best use of them.",
      review: { ps: ["Problem Set 1, Question 9"], labs: ["opportunity-cost"], decks: ["disc-intro"] }
    },
    {
      id: "U1-Q010",
      type: "calculation",
      section: "U1-S2.1",
      goals: ["U1-G3"],
      prompt: "Mia has 3 free hours. She could tutor for $20 an hour, work at a café for $16 an hour, or rest. She would rather tutor than work at the café. She decides to rest. What is the opportunity cost of resting, in dollars?",
      answer: 60,
      tolerance: 0,
      prefix: "$",
      commonWrong: [
        { value: 48, feedback: "That is the café job. Mia would rather tutor, so tutoring is her next best option." },
        { value: 108, feedback: "Opportunity cost is only the next best option. She can only fill the 3 hours one way, so you do not add the two jobs." },
        { value: 20, feedback: "That is one hour of tutoring. Resting uses all 3 hours." }
      ],
      solution: [
        "Rank the alternatives to resting: tutoring is above the café job, so tutoring is the next best option.",
        "Tutoring for 3 hours at $20 an hour earns 3 × $20 = $60.",
        "The opportunity cost of resting is $60."
      ],
      explanation: "The opportunity cost is the value of the next best alternative only, not the sum of every alternative.",
      review: { ps: ["Problem Set 1, Question 7", "Problem Set 1, Question 8"], labs: ["opportunity-cost"], decks: ["disc-intro"] }
    },
    {
      id: "U1-Q011",
      type: "predict_direction",
      section: "U1-S2.1",
      goals: ["U1-G2"],
      prompt: "A city raises the fine for parking illegally downtown from $30 to $100. Mark what happens to each.",
      rows: [
        { label: "Illegal parking downtown", answer: "down",
          why: "A bigger fine is a stronger incentive not to park illegally." },
        { label: "Use of paid parking garages downtown", answer: "up",
          why: "Paying for a garage now looks better compared with risking a $100 fine." },
        { label: "Number of parking spaces downtown", answer: "same",
          why: "The fine changes how people behave, not how many spaces exist." }
      ],
      explanation: "People respond to incentives. Raising the penalty for an action leads people to do less of it and to switch toward the alternatives.",
      review: { ps: ["Problem Set 1, Question 6"], labs: [], decks: [] }
    },

    /* ── Section 2.2: Marginal Benefit and Marginal Cost ───────── */

    {
      id: "U1-Q012",
      type: "calculation",
      section: "U1-S2.2",
      goals: ["U1-G4"],
      prompt: "Leah's exam score is 54 if she studies for 2 hours and 72 if she studies for 3 hours. What is the marginal benefit of the 3rd hour, in points?",
      answer: 18,
      tolerance: 0,
      suffix: " points",
      commonWrong: [
        { value: 72, feedback: "72 is her total benefit at 3 hours. Marginal benefit is how much the total rises from the 3rd hour." },
        { value: 24, feedback: "That is the average per hour (72 ÷ 3). Marginal benefit is the change from one more hour." },
        { value: 126, feedback: "Marginal benefit is the difference between the totals, not their sum." }
      ],
      solution: [
        "Marginal benefit is how much total benefit rises: MB = ΔTB.",
        "MB of the 3rd hour = 72 − 54 = 18 points."
      ],
      explanation: "Marginal benefit is the change in total benefit from one more unit, not the total and not the average.",
      review: { ps: ["Problem Set 1, Question 12"], labs: ["marginalism"], decks: ["disc-intro"] }
    },
    {
      id: "U1-Q013",
      type: "calculation",
      section: "U1-S2.2",
      goals: ["U1-G4"],
      prompt: "Keeping a food truck open for 4 hours has a total cost of $40. Keeping it open for 5 hours has a total cost of $60. What is the marginal cost of the 5th hour?",
      answer: 20,
      tolerance: 0,
      prefix: "$",
      commonWrong: [
        { value: 60, feedback: "$60 is the total cost of 5 hours. Marginal cost is how much the total rises from the 5th hour." },
        { value: 12, feedback: "That is the average cost per hour ($60 ÷ 5). Marginal cost is the change from one more hour." },
        { value: 100, feedback: "Marginal cost is the difference between the totals, not their sum." }
      ],
      solution: [
        "Marginal cost is how much total cost rises: MC = ΔTC.",
        "MC of the 5th hour = $60 − $40 = $20."
      ],
      explanation: "Marginal cost is the change in total cost from one more unit.",
      review: { ps: ["Problem Set 1, Question 12"], labs: ["marginalism"], decks: ["disc-intro"] }
    },
    {
      id: "U1-Q014",
      type: "predict_direction",
      section: "U1-S2.2",
      goals: ["U1-G4"],
      prompt: "Sam studies more and more hours for an exam. Each extra hour helps his score less than the one before, and each extra hour costs him more than the one before. As he studies more hours, mark what happens to each.",
      rows: [
        { label: "Total benefit (TB)", answer: "up",
          why: "Every hour still raises his score, just by less each time." },
        { label: "Marginal benefit (MB)", answer: "down",
          why: "Each extra hour adds less than the hour before." },
        { label: "Total cost (TC)", answer: "up",
          why: "Every hour adds to what he gives up." },
        { label: "Marginal cost (MC)", answer: "up",
          why: "Each extra hour costs more than the one before: he gives up his more valuable time last." }
      ],
      explanation: "The classic mistake is to think falling MB means total benefit falls. It does not: a smaller increase is still an increase. TB keeps rising while MB falls.",
      review: { ps: ["Problem Set 1, Question 21", "Problem Set 1, Question 22"], labs: ["marginalism"], decks: ["disc-intro"] }
    },
    {
      id: "U1-Q015",
      type: "name_type",
      section: "U1-S2.2",
      goals: ["U1-G4"],
      prompt: "On a graph of total benefit (TB), where do you see the marginal benefit of a given hour?",
      choices: [
        { text: "The rise in TB from the hour before to that hour", correct: true,
          feedback: "Right. MB is how much TB goes up from one more hour: how steep the TB curve is there." },
        { text: "The height of the TB curve at that hour",
          feedback: "The height is total benefit. Marginal benefit is how much that height rises from one more hour." },
        { text: "The vertical gap between TB and TC at that hour",
          feedback: "That gap is net benefit (TB − TC), not marginal benefit." },
        { text: "TB divided by the number of hours",
          feedback: "That is the average benefit per hour. Marginal benefit is the change from one more hour." }
      ],
      explanation: "Marginal benefit measures how much total benefit rises with one more unit, so on a TB graph it shows up as the rise, or slope, of the curve.",
      review: { ps: ["Problem Set 1, Question 18", "Problem Set 1, Question 21"], labs: ["marginalism"], decks: ["disc-intro"] }
    },
    {
      id: "U1-Q016",
      type: "spot_flaw",
      section: "U1-S2.2",
      goals: ["U1-G4"],
      prompt: "Two of these statements reason correctly about studying for an exam. Which one does not?",
      statements: [
        { text: "Because my marginal benefit is falling, each extra hour adds less to my score than the hour before." },
        { text: "Because my marginal benefit is falling, my score goes down with each extra hour I study.", flawed: true },
        { text: "Because my marginal cost is rising, each extra hour costs me more than the hour before." }
      ],
      explanation: "Falling MB means each hour raises the score by less, not that the score falls. A smaller increase is still an increase, so total benefit keeps rising.",
      review: { ps: ["Problem Set 1, Question 21"], labs: ["marginalism"], decks: ["disc-intro"] }
    },
    {
      id: "U1-Q017",
      type: "fill_blank",
      section: "U1-S2.2",
      goals: ["U1-G4"],
      prompt: "Marginal benefit is how much {1} rises when you do one more unit. As you do more, marginal benefit usually {2}, so total benefit rises more and more {3}.",
      blanks: [
        { accept: ["total benefit"] },
        { accept: ["falls"] },
        { accept: ["slowly"] }
      ],
      bank: ["total benefit", "total cost", "falls", "rises", "slowly", "quickly"],
      wrong: {
        "total cost": "How much total cost rises is marginal cost. Marginal benefit is the rise in total benefit.",
        "rises": "Each extra unit usually adds less than the one before, so marginal benefit falls.",
        "quickly": "If each unit adds less than the last, total benefit is rising more slowly, not more quickly."
      },
      explanation: "Falling marginal benefit means the total benefit curve gets flatter: it keeps rising, but more slowly.",
      review: { ps: ["Problem Set 1, Question 21"], labs: ["marginalism"], decks: ["disc-intro"] }
    },

    /* ── Section 2.3: Finding the Best Choice: MB = MC ─────────── */

    {
      id: "U1-Q018",
      type: "tap_graph",
      section: "U1-S2.3",
      goals: ["U1-G4"],
      prompt: "The graph shows Rosa's marginal benefit (MB) and marginal cost (MC) of practicing guitar, in dollars. Tap the point that shows the number of hours that gives her the largest net benefit.",
      graph: {
        x: { label: "Hours of practice", max: 10 },
        y: { label: "Dollars", max: 32 },
        curves: [
          { label: "MB", points: [[0, 30], [10, 0]], style: "solid" },
          { label: "MC", points: [[0, 0], [10, 20]], style: "dashed" }
        ]
      },
      targets: [
        { id: "A", at: [6, 12],
          feedback: "Right. MB = MC = 12 at 6 hours. Before this, each hour adds more benefit than cost; after it, less." },
        { id: "B", at: [10, 0],
          feedback: "At 10 hours MB reaches zero, so total benefit is at its highest. But MC (20) is far above MB, so net benefit has been falling since 6 hours." },
        { id: "C", at: [2, 24],
          feedback: "At 2 hours, MB (24) is still above MC (4), so another hour adds to net benefit. Keep going." },
        { id: "D", at: [2, 4],
          feedback: "At 2 hours, MC (4) is still below MB (24), so another hour adds to net benefit. Keep going." }
      ],
      answer: "A",
      explanation: "Net benefit (TB − TC) is largest where MB = MC. Before that point MB > MC, so practicing more raises net benefit; after it MB < MC, so practicing more lowers it.",
      review: { ps: ["Problem Set 1, Question 13", "Problem Set 1, Question 16"], labs: ["marginalism"], decks: ["disc-intro"] }
    },
    {
      id: "U1-Q019",
      type: "name_type",
      section: "U1-S2.3",
      goals: ["U1-G4"],
      prompt: "At 4 hours of studying, Rosa's marginal benefit is $20 and her marginal cost is $12. What should she do?",
      choices: [
        { text: "Study a little more", correct: true,
          feedback: "Right. MB > MC, so one more hour adds more to total benefit than to total cost, and net benefit rises." },
        { text: "Study a little less",
          feedback: "Studying less would give up an hour whose benefit ($20) is more than its cost ($12)." },
        { text: "Stop at exactly 4 hours",
          feedback: "She stops where MB = MC. At 4 hours MB is still above MC, so she has not reached that point yet." },
        { text: "Stop, because her marginal benefit is falling",
          feedback: "MB falls the whole way, so falling MB is not a reason to stop. Compare MB with MC." }
      ],
      explanation: "If MB > MC, do a little more; if MB < MC, do a little less. The best choice is where they are equal.",
      review: { ps: ["Problem Set 1, Question 14"], labs: ["marginalism"], decks: ["disc-intro"] }
    },
    {
      id: "U1-Q020",
      type: "calculation",
      section: "U1-S2.3",
      goals: ["U1-G4"],
      prompt: "At her best choice, a student's total benefit from studying is 130 and her total cost is 50 (both in points). What is her net benefit?",
      answer: 80,
      tolerance: 0,
      commonWrong: [
        { value: 180, feedback: "Net benefit subtracts total cost from total benefit; it does not add them." },
        { value: 130, feedback: "That is total benefit. Net benefit subtracts total cost." },
        { value: -80, feedback: "Net benefit is total benefit minus total cost: 130 − 50, not 50 − 130." }
      ],
      solution: [
        "Net benefit = TB − TC.",
        "NB = 130 − 50 = 80 points."
      ],
      explanation: "Net benefit is what you care about: total benefit minus total cost. It is the vertical gap between the TB and TC curves.",
      review: { ps: ["Problem Set 1, Question 15"], labs: ["marginalism"], decks: ["disc-intro"] }
    },
    {
      id: "U1-Q021",
      type: "spot_flaw",
      section: "U1-S2.3",
      goals: ["U1-G4"],
      prompt: "A club is deciding whether to keep its fundraiser table open a 6th hour. The 6th hour raises $8 and costs the club $14 worth of members' time. Which statement gives bad advice?",
      statements: [
        { text: "The 6th hour adds $8 of benefit but $14 of cost, so it lowers net benefit by $6." },
        { text: "The table raises more money in total with 6 hours than with 5, so it should stay open 6 hours.", flawed: true },
        { text: "Total money raised still rises in the 6th hour, but net benefit falls, so the club should close after 5." }
      ],
      explanation: "The fact in the flawed statement is true (total benefit does rise), but it answers the wrong question. The decision is whether the next hour is worth what it costs: $8 in, $14 out. A rule that says \"keep going while the total rises\" would never let you stop.",
      review: { ps: ["Problem Set 1, Question 17", "Problem Set 1, Question 19"], labs: ["marginalism"], decks: ["disc-intro"] }
    },
    {
      id: "U1-Q022",
      type: "predict_direction",
      section: "U1-S2.3",
      goals: ["U1-G4"],
      prompt: "A food truck is open for the number of hours where MB = MC. The owner decides to stay open one more hour. Mark what happens to each.",
      rows: [
        { label: "Total benefit (TB)", answer: "up",
          why: "The extra hour still brings in some money, so total benefit rises." },
        { label: "Total cost (TC)", answer: "up",
          why: "The extra hour still costs something, so total cost rises." },
        { label: "Net benefit (TB − TC)", answer: "down",
          why: "Past MB = MC, the extra hour adds more to total cost than to total benefit, so net benefit falls." }
      ],
      explanation: "Going past the best choice raises both totals, but total cost rises by more. Net benefit falls even though total benefit keeps rising.",
      review: { ps: ["Problem Set 1, Question 17"], labs: ["marginalism"], decks: ["disc-intro"] }
    },
    {
      id: "U1-Q023",
      type: "name_type",
      section: "U1-S2.3",
      goals: ["U1-G4"],
      prompt: "On a graph of total benefit (TB) and total cost (TC), where is the best choice?",
      choices: [
        { text: "Where the vertical gap between TB and TC is widest", correct: true,
          feedback: "Right. That gap is net benefit (TB − TC), and it is widest where MB = MC." },
        { text: "Where TB is at its highest point",
          feedback: "Total benefit can keep rising after the best choice. What matters is TB minus TC, and TC rises faster past the best choice." },
        { text: "Where the TB and TC curves cross",
          feedback: "Where TB = TC, net benefit is zero: the worst outcome, not the best." },
        { text: "Where TC is at its lowest point",
          feedback: "Total cost is lowest when you do nothing at all, which also gives no benefit." }
      ],
      explanation: "Net benefit is the vertical gap between TB and TC. It is widest where the two curves rise at the same rate, which is where MB = MC.",
      review: { ps: ["Problem Set 1, Question 16", "Problem Set 1, Question 20"], labs: ["marginalism"], decks: ["disc-intro"] }
    },
    {
      id: "U1-Q024",
      type: "commit_compare",
      section: "U1-S2.3",
      goals: ["U1-G4"],
      prompt: "Explain why you should stop studying where MB = MC, even though one more hour would still raise your exam score.",
      modelAnswer: "What I care about is net benefit, total benefit minus total cost. Up to the point where MB = MC, each extra hour adds more to total benefit than to total cost, so net benefit rises. After that point, MC is above MB. One more hour still raises my score, so total benefit rises, but it raises total cost by more, so net benefit falls. Net benefit is largest where MB = MC.",
      lookFor: [
        "Says the goal is net benefit (TB − TC), not total benefit.",
        "Before MB = MC: MB > MC, so studying more raises net benefit.",
        "After MB = MC: MC > MB, so net benefit falls even though total benefit still rises."
      ],
      explanation: "The best choice maximizes net benefit, not total benefit, and that happens where the marginal benefit of one more unit equals its marginal cost.",
      review: { ps: ["Problem Set 1, Question 17", "Problem Set 1, Question 20"], labs: ["marginalism"], decks: ["disc-intro"] }
    },

    /* ── Section 3.2: Economic Analysis ────────────────────────── */

    {
      id: "U1-Q025",
      type: "classify",
      section: "U1-S3.2",
      goals: ["U1-G5"],
      prompt: "Is each statement positive or normative?",
      categories: ["Positive", "Normative"],
      items: [
        { text: "The unemployment rate rose last year.", answer: "Positive",
          why: "A fact that can be checked against data." },
        { text: "The government should spend more on job training.", answer: "Normative",
          why: "'Should' signals a judgment about what is better." },
        { text: "Raising the gas tax would reduce how much people drive.", answer: "Positive",
          why: "A prediction about what would happen, which evidence can test." },
        { text: "It is unfair that some full-time workers cannot afford rent.", answer: "Normative",
          why: "Whether workers can afford rent is a fact; calling it unfair is a judgment." },
        { text: "Cutting taxes raises the government's tax revenue.", answer: "Positive",
          why: "Economists disagree about whether this is true, but evidence can test it. A false or disputed statement is still positive." }
      ],
      explanation: "Ask one question: could evidence settle this, even evidence we do not have yet? If yes, it is positive. If it depends on what you value, it is normative.",
      review: { ps: ["Problem Set 1, Question 23", "Problem Set 1, Question 24"], labs: ["positive-normative"], decks: ["disc-intro"] }
    },
    {
      id: "U1-Q026",
      type: "spot_flaw",
      section: "U1-S3.2",
      goals: ["U1-G5"],
      prompt: "Three students classify the claim \"A higher minimum wage reduces teen employment.\" Which one reasons badly?",
      statements: [
        { text: "It is positive, because data on past minimum-wage increases can test it." },
        { text: "It is normative, because economists disagree about whether it is true.", flawed: true },
        { text: "It is positive, even if it turns out to be false." }
      ],
      explanation: "Disagreement is not the test. A statement is positive if evidence could settle it, and evidence about past minimum-wage increases can. Economists can argue about a positive statement, and it can even be false; it is normative only if it rests on a judgment about what is better.",
      review: { ps: ["Problem Set 1, Question 23"], labs: ["positive-normative"], decks: ["disc-intro"] }
    },
    {
      id: "U1-Q027",
      type: "classify",
      section: "U1-S3.2",
      goals: ["U1-G5"],
      prompt: "Each statement is normative. Which criterion for judging economic outcomes does each one appeal to?",
      categories: ["Efficiency", "Equity", "Growth", "Stability"],
      items: [
        { text: "Factories should produce goods at the lowest possible cost.", answer: "Efficiency",
          why: "Producing what people want at the least possible cost is efficiency." },
        { text: "Rich households should pay a larger share of taxes.", answer: "Equity",
          why: "It is about fairness in who pays." },
        { text: "We should invest in research so the economy produces more in the future.", answer: "Growth",
          why: "Growth is an increase in the total output of the economy." },
        { text: "The government should act to prevent the next recession.", answer: "Stability",
          why: "Stability means output growing steadily, with low inflation and full employment." }
      ],
      explanation: "The four criteria are efficiency (producing what people want at the least possible cost), equity (fairness), growth (an increase in total output) and stability (output growing steadily, with low inflation and full employment of resources).",
      review: { ps: ["Problem Set 1, Question 25", "Problem Set 1, Question 26"], labs: ["positive-normative"], decks: ["disc-intro"] }
    },
    {
      id: "U1-Q028",
      type: "name_type",
      section: "U1-S3.2",
      goals: ["U1-G5"],
      prompt: "\"Inflation is too high right now.\" How should you classify this statement?",
      choices: [
        { text: "Normative, appealing to stability", correct: true,
          feedback: "Right. 'Too high' is a judgment, and low inflation is part of stability." },
        { text: "Positive, because inflation can be measured",
          feedback: "The inflation rate can be measured, but whether it is too high depends on what you value. That makes the statement a judgment." },
        { text: "Positive, because it does not use the word 'should'",
          feedback: "'Should' is a hint, not a rule. 'Too high' is a judgment, even without 'should'." },
        { text: "Normative, appealing to equity",
          feedback: "It is normative, but the criterion is stability: low inflation is part of a stable economy. Equity is about fairness." }
      ],
      explanation: "A statement can be normative without the word \"should.\" Words like \"too high,\" \"unfair\" or \"unacceptable\" signal a judgment about what is better.",
      review: { ps: ["Problem Set 1, Question 24", "Problem Set 1, Question 26"], labs: ["positive-normative"], decks: ["disc-intro"] }
    },
    {
      id: "U1-Q029",
      type: "fill_blank",
      section: "U1-S3.2",
      goals: ["U1-G5"],
      prompt: "Positive analysis is about how the economy {1} work. Normative analysis is about how we think the economy {2} work.",
      blanks: [
        { accept: ["does"] },
        { accept: ["should"] }
      ],
      bank: ["does", "should", "might", "used to"],
      wrong: {
        "might": "Positive analysis describes how the economy does work, including predictions that evidence can check. Normative analysis is about how it should work.",
        "used to": "Positive analysis covers the present and predictions too, not just the past. The key word is 'does'."
      },
      explanation: "Positive analysis describes; normative analysis judges.",
      review: { ps: ["Problem Set 1, Question 23", "Problem Set 1, Question 24"], labs: ["positive-normative"], decks: ["disc-intro"] }
    },
    {
      id: "U1-Q030",
      type: "name_type",
      section: "U1-S3.2",
      goals: ["U1-G5"],
      prompt: "An economy that produces what people want at the least possible cost has achieved which goal?",
      choices: [
        { text: "Efficiency", correct: true,
          feedback: "Right. Efficiency means producing what people want at the least possible cost." },
        { text: "Equity",
          feedback: "Equity is fairness: how outcomes are shared, not how cheaply things are produced." },
        { text: "Growth",
          feedback: "Growth is an increase in total output. An economy can be producing efficiently without growing." },
        { text: "Stability",
          feedback: "Stability is output growing steadily, with low inflation and full employment." }
      ],
      explanation: "Each criterion asks a different question about outcomes: efficiency (least cost), equity (fairness), growth (more output) and stability (steady output, low inflation, full employment).",
      review: { ps: ["Problem Set 1, Question 25"], labs: ["positive-normative"], decks: ["disc-intro"] }
    },

    /* ── Section 4: The Business Cycle ─────────────────────────── */

    {
      id: "U1-Q031",
      type: "tap_graph",
      section: "U1-S4",
      goals: ["U1-G6"],
      prompt: "The graph shows an economy's output over time. Tap the point where the first recession ends.",
      graph: {
        x: { label: "Time", max: 10 },
        y: { label: "Output", max: 10 },
        values: false,   /* time and output here have no units to show */
        /* One path, drawn as five straight segments. The engine joins them
           into one curve and draws the label once. */
        curves: [
          { label: "Output", points: [[0, 5], [2, 8]], style: "solid" },
          { label: "Output", points: [[2, 8], [4, 4]], style: "solid" },
          { label: "Output", points: [[4, 4], [6, 9]], style: "solid" },
          { label: "Output", points: [[6, 9], [8, 6]], style: "solid" },
          { label: "Output", points: [[8, 6], [10, 9]], style: "solid" }
        ]
      },
      targets: [
        { id: "A", at: [2, 8],
          feedback: "A is a peak. The first recession begins here, as output starts to fall." },
        { id: "B", at: [4, 4],
          feedback: "Right. B is a trough: output stops falling and starts rising, so the recession ends and an expansion begins." },
        { id: "C", at: [6, 9],
          feedback: "C is a peak, where the second recession begins." },
        { id: "D", at: [8, 6],
          feedback: "D is a trough, but it ends the second recession, not the first." }
      ],
      answer: "B",
      explanation: "A recession runs from a peak to the next trough. The first recession runs from A to B, so it ends at the trough, B.",
      review: { ps: ["Problem Set 1, Question 27", "Problem Set 1, Question 29"], labs: ["business-cycle"], decks: [] }
    },
    {
      id: "U1-Q032",
      type: "name_type",
      section: "U1-S4",
      goals: ["U1-G6"],
      prompt: "The period from a trough to the next peak, when output is rising, is called",
      choices: [
        { text: "An expansion", correct: true,
          feedback: "Right. Output rises from a trough to the next peak." },
        { text: "A recession",
          feedback: "A recession runs the other way: from a peak down to a trough, when output is falling." },
        { text: "A peak",
          feedback: "A peak is a single turning point, the highest point before output falls, not a period." },
        { text: "A trough",
          feedback: "A trough is a single turning point, the lowest point before output rises, not a period." }
      ],
      explanation: "Peaks and troughs are turning points. Expansions (trough to peak) and recessions (peak to trough) are the periods between them.",
      review: { ps: ["Problem Set 1, Question 28"], labs: ["business-cycle"], decks: [] }
    },
    {
      id: "U1-Q033",
      type: "predict_direction",
      section: "U1-S4",
      goals: ["U1-G6"],
      prompt: "An economy goes from a peak into a recession. Until it reaches the trough, mark what usually happens to each.",
      rows: [
        { label: "Output (real GDP)", answer: "down",
          why: "A recession is a period when output falls." },
        { label: "The unemployment rate", answer: "up",
          why: "Firms produce less and need fewer workers, so unemployment rises. The unemployment graph in the notes shows it rising during the shaded recessions." }
      ],
      explanation: "Output and unemployment move in opposite directions over the business cycle: in a recession output falls and unemployment rises.",
      review: { ps: ["Problem Set 1, Question 30"], labs: ["business-cycle"], decks: [] }
    },
    {
      id: "U1-Q034",
      type: "calculation",
      section: "U1-S4",
      goals: ["U1-G6"],
      prompt: "An economy's real GDP in quarters 1 through 6 is 500, 520, 510, 490, 505 and 530. In which quarter is the trough? Type the quarter number.",
      answer: 4,
      tolerance: 0,
      commonWrong: [
        { value: 2, feedback: "Quarter 2 (520) is the peak, where the recession begins." },
        { value: 1, feedback: "Quarter 1 is just where the data start. Output rises after it, so it is not a trough." },
        { value: 6, feedback: "Quarter 6 is the highest value in the table, not the lowest turning point." }
      ],
      solution: [
        "Output rises from 500 to 520, then falls to 510 and 490, then rises to 505 and 530.",
        "The peak is quarter 2 (520). Output falls until quarter 4 (490), then rises.",
        "The trough is the turning point where output stops falling: quarter 4."
      ],
      explanation: "A trough is the turning point where output stops falling and starts rising. Here the recession runs from the peak in quarter 2 to the trough in quarter 4.",
      review: { ps: ["Problem Set 1, Question 27"], labs: ["business-cycle"], decks: [] }
    },
    {
      id: "U1-Q035",
      type: "fill_blank",
      section: "U1-S4",
      goals: ["U1-G6"],
      prompt: "The three key macroeconomic variables are {1}, the {2} rate, and {3}.",
      blanks: [
        { accept: ["output"] },
        { accept: ["unemployment"] },
        { accept: ["inflation"] }
      ],
      bank: ["output", "unemployment", "inflation", "interest", "stock prices", "exchange"],
      wrong: {
        "interest": "Interest rates matter later in the course, but the three key variables are output, the unemployment rate and inflation.",
        "stock prices": "Stock prices are watched closely, but they are not one of the three key macroeconomic variables.",
        "exchange": "Exchange rates matter for trade, but the three key variables are output, the unemployment rate and inflation."
      },
      explanation: "Output (measured with real GDP), the unemployment rate and inflation (measured with the CPI) are the three variables the course uses to describe the state of the economy.",
      review: { ps: ["Problem Set 1, Question 30"], labs: [], decks: ["disc-intro"] }
    },
    {
      id: "U1-Q036",
      type: "spot_flaw",
      section: "U1-S4",
      goals: ["U1-G6"],
      prompt: "Two of these statements about the business cycle are correct. Which one reasons badly?",
      statements: [
        { text: "The economy is in a recession from a peak until the next trough." },
        { text: "Output is below its long-run trend, so the economy must be in a recession.", flawed: true },
        { text: "A trough is the point where a recession ends and an expansion begins." }
      ],
      explanation: "What decides a recession is whether output is falling, from a peak to a trough. Right after a trough, output can still be below its trend while it is rising, which is an expansion. And just after a peak, output can still be above trend while it is falling, which is a recession.",
      review: { ps: ["Problem Set 1, Question 29"], labs: ["business-cycle"], decks: [] }
    }
  ]
});

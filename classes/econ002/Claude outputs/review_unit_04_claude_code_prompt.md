# Claude Code prompt: ECON 002 Review App — Unit 4: Unemployment

Read CLAUDE.md in full, especially "Course Notation — ECON 002" (including
the "Unemployment and the labor market (Unit 4)" block) and "ECON 002
Review App". The engine already exists. Do not edit engine.js.

## Task
1. Create classes/econ002/review/units/unit-04.js calling
   REVIEW.registerUnit with the content below, in the CLAUDE.md format.
   Use the content exactly; do not add, drop or reword questions.
2. Add its <script> line to the unit block in index.html, in syllabus
   order (after unit-03.js).
3. Run index.html?selftest and fix any problem in unit-04.js only.
4. Run the CLAUDE.md per-unit checklist and report the result.

Notes on the content below:
- Run this prompt after the five Unit 4 lab prompts and the Discussion
  5 deck prompt. The lab `rates-change` is a new folder; the other four
  labs keep their existing URLs. If any resource URL below does not
  open, stop and tell me rather than changing it.
- Choice-based questions list the correct choice first, marked ✓. The
  engine shuffles choices, so write them in this order.
- `spot_flaw` statements are marked (sound) or ✗ FLAWED.
- In `predict_direction` rows, "up" / "down" / "same" mean the value
  rises, falls or does not change.
- Every scenario uses people, contexts and numbers that do not appear in
  the lecture notes, Problem Set 4, the Unit 4 labs, the deck or the
  test bank, so the questions test understanding rather than recall. Do
  not swap in examples from those materials.
- Every labor-market graph uses the same deliberately new market:
  labor demand LD: W/P = 16 − L, labor supply LS: W/P = 4 + L,
  equilibrium A at L = 6, W/P = 10. After a fall in demand,
  LD′: W/P = 14 − L (new equilibrium C at L = 5, W/P = 9). The minimum
  wage is a real wage of 12. In graph curve labels (plain text), write
  "LD", "LS", "LD′" and "Minimum wage".
- Notation follows the notes and CLAUDE.md: real wage W/P, LD and LS,
  "the labor market model" (never "classical"), "below the natural
  rate" (never "negative cyclical unemployment"), U4–U6 in words only.
- Section U4-SNR is the notes' definition box "The Natural Rate of
  Unemployment", which has no section number; it sits after Section
  2.2.2. Its label below says so.
- Problem Set 4 references use the revised 35-question problem set
  (December 2026). Deck question numbers are not cited; the deck is
  linked by key only.

## Unit
unit: 4
title: "Unemployment"

## Goals
U4-G1: Identify who is in the working-age population and in the labor force (employed + unemployed), and recognize who is out of the labor force.
U4-G2: Use the three conditions (no job, available to work, actively looked in the last four weeks) to decide whether a person is unemployed, employed or out of the labor force.
U4-G3: Calculate the unemployment rate (unemployment ÷ labor force), and explain what U4–U6 add to the official rate (U3).
U4-G4: Explain who discouraged workers are and why they are not counted as unemployed even though they would take a job.
U4-G5: Calculate the labor force participation rate (labor force ÷ working-age population).
U4-G6: Explain why labor demand slopes downward.
U4-G7: Explain why labor supply slopes upward.
U4-G8: Explain why there is zero unemployment where labor demand equals labor supply.
U4-G9: Use the labor market graph to show that after a fall in labor demand, the surplus of labor pushes the real wage down until the market clears, so this model cannot explain long-term unemployment.
U4-G10: Define frictional unemployment, explain why it arises (finding the "right" job takes time, though the vacancy exists), and give examples.
U4-G11: Define structural unemployment, explain its causes (technological change; wages held above equilibrium by unions, minimum wages and efficiency wages), give examples, and show it on the graph.
U4-G12: State that the natural rate is frictional plus structural unemployment, that unemployment fluctuates around it, and that the economy returns to it in the long run.
U4-G13: Define cyclical unemployment as deviations from the natural rate, explain how a fall in labor demand with sticky wages creates it (and why wages are sticky), give examples, and show it on the graph.

## Sections
U4-S1.1: "1.1 Definitions"
U4-S1.3: "1.3 Labor Force Participation Rate"
U4-S2.1: "2.1 The Labor Market"
U4-S2.2.1: "2.2.1 Frictional Unemployment"
U4-S2.2.2: "2.2.2 Structural Unemployment"
U4-SNR: "The Natural Rate of Unemployment (box after 2.2.2)"
U4-S2.2.3: "2.2.3 Cyclical Unemployment"

## Resources
labs:
  who-counts: "Employed, Unemployed or Out of the Labor Force?", /classes/econ002/unemployment/unemploymentrate/
  rates-change: "Why Did the Unemployment Rate Change?", /classes/econ002/unemployment/rates-change/
  wage-adjust: "How Fast Does the Wage Fall?", /classes/econ002/unemployment/labor-wage-adjustment/
  cyc-struct: "Does It Go Away on Its Own?", /classes/econ002/unemployment/labor-cyclical-vs-structural/
  classify: "Classify the Unemployment", /classes/econ002/unemployment/labor-classify-unemployment/
decks:
  disc-unemp: "Discussion 5: Who Counts as Unemployed?", /classes/econ002/discussion/who-counts-as-unemployed/

## Questions

### Section U4-S1.1: Definitions (8)

U4-Q001 · classify · section U4-S1.1 · goals U4-G1, U4-G2
Prompt: How would the official statistics classify each person?
Categories: ["Employed", "Unemployed", "Out of the labor force", "Not in the working-age population"]
Items:
- "Tomás, 34, lost his job in May. He has emailed his résumé to six firms in the past two weeks and could start on Monday." → Unemployed — why: "No job, available, and actively looked in the last four weeks: all three conditions hold."
- "Keiko drives for a delivery app about 8 hours a week. She would like a full-time job." → Employed — why: "Part-time work counts as employed. Wanting more hours does not change the category."
- "Bao, 15, mows lawns for pay every Saturday." → Not in the working-age population — why: "The working-age population starts at 16, so Bao is outside the count before any condition is checked."
- "Imani has no job and would take one, but the last time she applied for a job was three months ago." → Out of the labor force — why: "She has not actively looked in the last four weeks, so she is not unemployed."
- "Rafael, 68, left his job last year and is not looking for work." → Out of the labor force — why: "There is no upper age limit, so Rafael is of working age. He is not working and not looking."
Explanation: Check the working-age screen first. Then anyone who worked is employed. Anyone else is unemployed only if all three conditions hold (no job, available, looked in the last four weeks); otherwise they are out of the labor force.
Review: ps ["Problem Set 4, Question 1", "Problem Set 4, Question 2", "Problem Set 4, Question 3", "Problem Set 4, Question 12"], labs [who-counts], decks [disc-unemp]

U4-Q002 · name_type · section U4-S1.1 · goals U4-G2
Prompt: Wen has no job and has applied to several hospitals in the last two weeks. But she has just started a two-month training course, and she has told employers she cannot start any job until it ends. How is Wen classified?
Choices:
- ✓ "Out of the labor force, because she is not available to work" — feedback: "Right. She is looking, but she could not start a job now, so one of the three conditions fails."
- "Unemployed, because she has no job and is actively looking" — feedback: "Two of the three conditions hold. All three must. Could Wen start a job if one were offered today?"
- "Employed, because the training course counts as work" — feedback: "Wen is not paid to work during the survey week. A course is not a job."
- "A discouraged worker, because she cannot find a job" — feedback: "A discouraged worker has stopped looking because they think no jobs are available. Wen is still applying."
Explanation: To be unemployed, a person must have no job, be available to work, and have actively looked in the last four weeks. Looking is not enough if the person could not take a job now.
Review: ps ["Problem Set 4, Question 1"], labs [who-counts], decks [disc-unemp]

U4-Q003 · fill_blank · section U4-S1.1 · goals U4-G2, U4-G4
Prompt: Someone who has no job and would like one, but has stopped looking because they believe no jobs are available, is called a {1} worker. Because they have not {2} for work in the last four weeks, they are counted as {3}.
Blanks: {1} accept ["discouraged"]; {2} accept ["looked"]; {3} accept ["out of the labor force"]
Bank: ["discouraged", "part-time", "looked", "worked", "out of the labor force", "unemployed", "employed"]
Wrong:
- "part-time": "Part-time workers have a job, so they are employed. This person has no job."
- "worked": "Nobody without a job has worked. The condition that fails is about searching."
- "unemployed": "Wanting a job is not enough. Without an active search in the last four weeks, a person cannot be unemployed."
- "employed": "This person has no job, so they cannot be employed."
Explanation: Discouraged workers want a job but have stopped searching. The search condition fails, so they are out of the labor force, even though they would take a job if offered one.
Review: ps ["Problem Set 4, Question 7"], labs [who-counts], decks [disc-unemp]

U4-Q004 · spot_flaw · section U4-S1.1 · goals U4-G3, U4-G4
Prompt: Last month, 5,000 unemployed people in a state gave up looking for work because they believed no jobs were available. Nothing else changed. Two of these statements are correct. Which one is not?
Statements:
- "These 5,000 people are now out of the labor force." (sound)
- ✗ FLAWED: "The unemployment rate rose, because more people now want a job and cannot find one."
- "The unemployment rate fell, even though nobody found a job." (sound)
Explanation: The same people wanted jobs before and after. What changed is that they stopped searching, so they left both the unemployed and the labor force. A fraction loses the same amount from its top and its bottom, and because the top is much smaller, the rate falls.
Review: ps ["Problem Set 4, Question 8"], labs [rates-change], decks [disc-unemp]

U4-Q005 · calculation · section U4-S1.1 · goals U4-G3
Prompt: A county has 400 working-age residents: 276 are employed, 24 are unemployed, and 100 are out of the labor force. What is the unemployment rate, in percent?
Answer: 8
Tolerance: 0.05
Suffix: "%"
Common wrong:
- 6: "You divided by the working-age population (400). The unemployment rate divides by the labor force: the employed plus the unemployed."
- 8.7: "You divided by the number employed (276). The denominator is the labor force: the employed plus the unemployed."
- 75: "That is the labor force participation rate (300 ÷ 400). The unemployment rate is the unemployed as a share of the labor force."
Solution:
- "Labor force = employed + unemployed = 276 + 24 = 300."
- "Unemployment rate = 24 ÷ 300 = 0.08 = 8%."
Explanation: The unemployment rate asks what share of the people working or looking for work do not have a job. People out of the labor force are left out of the top and the bottom.
Review: ps ["Problem Set 4, Question 4", "Problem Set 4, Question 5"], labs [rates-change], decks [disc-unemp]

U4-Q006 · name_type · section U4-S1.1 · goals U4-G3
Prompt: Two people: a part-time worker who wants full-time work, and a jobless person who wants a job and could start now but last looked for one two months ago. The official rate (U3) counts neither of them. Which measure counts both?
Choices:
- ✓ "U6" — feedback: "Right. U6 adds the marginally attached and people working part time for economic reasons."
- "U4" — feedback: "U4 adds only discouraged workers. Is the part-time worker discouraged?"
- "U5" — feedback: "U5 adds the jobless person (marginally attached), but not the part-time worker. Which measure adds people working part time for economic reasons?"
- "U3" — feedback: "The prompt says U3 counts neither: the part-time worker is employed, and the jobless person has not looked in the last four weeks."
Explanation: Each broader measure adds a group to the one before: U4 adds discouraged workers, U5 the rest of the marginally attached, and U6 people working part time for economic reasons. The measures trend together, so what matters is using the same one over time.
Review: ps ["Problem Set 4, Question 9", "Problem Set 4, Question 10"], labs [], decks []

U4-Q007 · commit_compare · section U4-S1.1 · goals U4-G3, U4-G4
Prompt: A news report says the unemployment rate fell last year. Explain why that is not always good news.
Model answer: The unemployment rate is the number unemployed divided by the labor force. It falls when unemployed people find jobs, which is good news. But it also falls when unemployed people stop looking, because discouraged workers leave both the unemployed and the labor force. In that case nobody found work. To tell the two apart, check whether employment rose or whether the participation rate fell.
Look for:
- "Says the unemployment rate is unemployed ÷ labor force."
- "Names the good reason: unemployed people found jobs."
- "Names the bad reason: people stopped looking (discouraged workers), leaving the labor force."
- "Suggests a check: employment or the participation rate."
Explanation: A fraction can fall because its top shrinks for a good reason or a bad one. Discouraged workers make the unemployment rate look better while nobody is better off.
Review: ps ["Problem Set 4, Question 8", "Problem Set 4, Question 14"], labs [rates-change], decks [disc-unemp]

U4-Q008 · name_type · section U4-S1.1 · goals U4-G1
Prompt: Which person is in the labor force?
Choices:
- ✓ "A 70-year-old who applied for part-time jobs this month and could start now" — feedback: "Right. There is no upper age limit. Actively looking and available means unemployed, which is part of the labor force."
- "A 25-year-old graduate student who studies full time and is not looking for work" — feedback: "Not working and not looking: out of the labor force."
- "A parent who would like a job someday but is not looking now" — feedback: "Wanting a job someday is not enough. Not working and not looking means out of the labor force."
- "A 30-year-old serving on active duty in the Navy" — feedback: "People on active duty are left out of the working-age population, so they cannot be in the labor force."
Explanation: The labor force is the employed plus the unemployed. Age does not keep the 70-year-old out; actively looking puts them in.
Review: ps ["Problem Set 4, Question 3", "Problem Set 4, Question 12"], labs [who-counts], decks [disc-unemp]

### Section U4-S1.3: Labor Force Participation Rate (5)

U4-Q009 · calculation · section U4-S1.3 · goals U4-G5
Prompt: A city has a working-age population of 80,000. Of these, 49,000 are employed and 3,000 are unemployed. What is the labor force participation rate, in percent?
Answer: 65
Tolerance: 0.05
Suffix: "%"
Common wrong:
- 61.25: "You used only the employed. The labor force includes the unemployed too: 49,000 + 3,000."
- 5.77: "That is the unemployment rate (3,000 ÷ 52,000). The participation rate is the labor force as a share of the working-age population."
- 35: "That is the share out of the labor force. The participation rate is the share in it."
Solution:
- "Labor force = 49,000 + 3,000 = 52,000."
- "Participation rate = 52,000 ÷ 80,000 = 0.65 = 65%."
Explanation: The participation rate asks what share of the working-age population is working or looking for work.
Review: ps ["Problem Set 4, Question 11"], labs [rates-change], decks [disc-unemp]

U4-Q010 · predict_direction · section U4-S1.3 · goals U4-G3, U4-G5
Prompt: In a town, 300 full-time caregivers who were not looking for work start applying for jobs. None has been hired yet. Mark what happens to each.
Rows:
- "Labor force" → up — why: "Once they are actively looking, they are unemployed, and the unemployed are part of the labor force."
- "Unemployment rate" → up — why: "The unemployed and the labor force both grow by 300, and the unemployed are a small share of the labor force, so the fraction rises."
- "Labor force participation rate" → up — why: "The labor force grows while the working-age population stays the same."
- "Working-age population" → same — why: "They were already of working age; only their category changed."
Explanation: Ask which group people leave and which they join. These people move from out of the labor force to unemployed, so the labor force, the unemployment rate and the participation rate all rise.
Review: ps ["Problem Set 4, Question 13"], labs [rates-change], decks [disc-unemp]

U4-Q011 · name_type · section U4-S1.3 · goals U4-G4, U4-G5
Prompt: Over a year, the number of people employed does not change, but many unemployed people become discouraged and stop looking. What happens to the two rates?
Choices:
- ✓ "The unemployment rate falls and the participation rate falls" — feedback: "Right. Discouraged workers leave the labor force: the unemployed and the labor force both shrink."
- "The unemployment rate falls and the participation rate rises" — feedback: "The unemployment rate does fall. But the people who stopped looking are still of working age. Did the labor force grow or shrink?"
- "The unemployment rate rises and the participation rate falls" — feedback: "The people who left were all unemployed. What happens to the number unemployed when they stop looking?"
- "Neither rate changes, because nobody found or lost a job" — feedback: "No job changed hands, but people changed category. Are discouraged workers still counted as unemployed?"
Explanation: When both rates fall together while employment stays the same, people are giving up, not finding work.
Review: ps ["Problem Set 4, Question 8", "Problem Set 4, Question 14"], labs [rates-change], decks [disc-unemp]

U4-Q012 · classify · section U4-S1.3 · goals U4-G1
Prompt: Is each person in the labor force or out of it?
Categories: ["In the labor force", "Out of the labor force"]
Items:
- "A college senior who works 10 hours a week at a campus library." → In the labor force — why: "Part-time work counts as employed."
- "A college senior who studies full time and is not looking for work." → Out of the labor force — why: "Not working and not looking."
- "A laid-off pilot who has applied to three airlines this month." → In the labor force — why: "No job, available and actively looking: unemployed, which is part of the labor force."
- "Someone who wants a job but gave up looking because they think none are available." → Out of the labor force — why: "A discouraged worker has stopped looking, so they are not unemployed."
- "A stay-at-home parent who started sending out job applications last week." → In the labor force — why: "Once they are actively looking, they are unemployed."
Explanation: The labor force is the employed plus the unemployed. What moves someone in or out is whether they are working or actively looking, not whether they would like a job.
Review: ps ["Problem Set 4, Question 12", "Problem Set 4, Question 13"], labs [who-counts], decks [disc-unemp]

U4-Q013 · spot_flaw · section U4-S1.3 · goals U4-G5, U4-G3
Prompt: A country's labor force participation rate fell from 64% to 62% over ten years. Two of these statements are correct. Which one is not?
Statements:
- "A smaller share of the working-age population is working or looking for work." (sound)
- ✗ FLAWED: "The unemployment rate must have risen, since fewer people are in the labor force."
- "This could happen if more people retired, even if nobody lost a job." (sound)
Explanation: The two rates have different tops and bottoms. People leaving the labor force can raise, lower or leave unchanged the unemployment rate, depending on whether they were employed or unemployed when they left.
Review: ps ["Problem Set 4, Question 11", "Problem Set 4, Question 14"], labs [rates-change], decks [disc-unemp]

### Section U4-S2.1: The Labor Market (8)

U4-Q014 · name_type · section U4-S2.1 · goals U4-G6
Prompt: A landscaping company would hire 15 workers at a real wage of $20 an hour, but only 11 at $25 an hour. Which reasoning explains the difference?
Choices:
- ✓ "At $25, each worker costs the company more, so it hires fewer" — feedback: "Right. Labor demand is the number of workers firms want to hire, and they want fewer when each one costs more."
- "At $25, more people want landscaping jobs, so the company needs fewer" — feedback: "More people do want jobs at a higher wage, but that is labor supply. Why would the company itself want fewer workers?"
- "At $25, fewer people want to work, so the company can find only 11" — feedback: "A higher wage makes more people want to work, not fewer. The 11 is how many the company wants to hire."
- "At $25, the company's demand for labor has shifted to the left" — feedback: "Only the wage changed, so the company moves along its labor demand curve. A shift would need something other than the wage to change."
Explanation: Labor demand slopes downward because a higher real wage makes each worker cost more, so firms want to hire fewer workers.
Review: ps ["Problem Set 4, Question 17"], labs [wage-adjust], decks [disc-unemp]

U4-Q015 · fill_blank · section U4-S2.1 · goals U4-G6, U4-G7
Prompt: Labor demand is the number of workers firms want to {1}. A higher real wage makes each worker {2}, so labor demand slopes downward. Labor supply is the number of people {3} for jobs. A higher real wage makes working pay more compared with not working, so labor supply slopes {4}.
Blanks: {1} accept ["hire"]; {2} accept ["cost more"]; {3} accept ["looking"]; {4} accept ["upward"]
Bank: ["hire", "fire", "cost more", "cost less", "looking", "hired", "upward", "downward"]
Wrong:
- "fire": "Labor demand counts the jobs firms want to fill: the workers they want to hire."
- "cost less": "A higher wage means each worker costs the firm more, not less."
- "hired": "Labor supply counts everyone looking for a job, whether or not they are hired."
- "downward": "When work pays more, more people want jobs. Quantity rises with the wage, so the curve rises from left to right."
Explanation: The two curves describe different people: firms decide how many workers to hire, and people decide whether to look for work. A higher real wage pushes the two in opposite directions.
Review: ps ["Problem Set 4, Question 17", "Problem Set 4, Question 18"], labs [wage-adjust], decks [disc-unemp]

U4-Q016 · classify · section U4-S2.1 · goals U4-G6, U4-G7
Prompt: Which curve does each decision belong to?
Categories: ["Labor demand", "Labor supply"]
Items:
- "When cooks' real wage rises, a restaurant decides to hire one fewer cook." → Labor demand — why: "A firm is deciding how many workers to hire."
- "When pay for part-time work rises, a retiree decides to look for a job." → Labor supply — why: "A person is deciding whether to look for work."
- "A hospital posts fewer openings for orderlies after orderlies' real wage rises." → Labor demand — why: "Each orderly now costs more, so the hospital wants fewer."
- "A student starts looking for a job because work now pays more than staying home." → Labor supply — why: "Working pays more compared with not working, so more people look."
Explanation: Labor demand is about firms and the jobs they offer. Labor supply is about people and whether they look for work.
Review: ps ["Problem Set 4, Question 17", "Problem Set 4, Question 18"], labs [wage-adjust], decks [disc-unemp]

U4-Q017 · tap_graph · section U4-S2.1 · goals U4-G9
Prompt: The labor market starts at A. Labor demand falls from LD to LD′, and the real wage is free to adjust. Tap where the labor market ends up.
Graph:
  x: { label: "Labor (L)", max: 12 }
  y: { label: "Real wage (W/P)", max: 16 }
  curves:
    - { label: "LD", points: [[0,16],[12,4]], style: "dashed" }
    - { label: "LS", points: [[0,4],[12,16]], style: "solid" }
    - { label: "LD′", points: [[0,14],[10,4]], style: "solid" }
Targets:
- C at [5,9] — feedback: "Right. The surplus of workers pushes the real wage down until LD′ meets LS: 5 workers at a real wage of 9."
- B at [4,10] — feedback: "At the old wage of 10, firms want 4 workers but 6 people want jobs. Can that surplus last if the wage is free to fall?"
- A at [6,10] — feedback: "A is where the old labor demand curve met LS. Labor demand has fallen, so firms no longer want 6 workers at 10."
- D at [6,8] — feedback: "At a real wage of 8, firms want 6 workers but only 4 people want jobs. Would the wage stay there?"
Answer: C
Explanation: With a flexible wage, a fall in labor demand creates a surplus at the old wage, and the surplus pushes the real wage down until the market clears. Unemployment is only temporary.
Review: ps ["Problem Set 4, Question 20", "Problem Set 4, Question 33"], labs [wage-adjust], decks [disc-unemp]

U4-Q018 · predict_direction · section U4-S2.1 · goals U4-G9
Prompt: Labor demand is W/P = 14 − L and labor supply is W/P = 4 + L. The real wage is 10, above the market-clearing wage, and it is free to fall. As the market moves to equilibrium, mark what happens to each.
Rows:
- "The real wage" → down — why: "At 10, 6 people want jobs but firms want only 4. The unemployed accept a lower wage, so it falls (to 9)."
- "Number of workers firms want to hire" → up — why: "As the wage falls, each worker costs less, so firms move down LD′ and hire more (4 to 5)."
- "Number of people looking for jobs" → down — why: "As the wage falls, working pays less, so some people stop looking (6 to 5)."
- "Unemployment" → down — why: "The gap closes from both sides, from 2 to 0."
Explanation: A real wage above equilibrium leaves a surplus of labor. With a flexible wage, the surplus pushes the wage down, and the quantities demanded and supplied move toward each other until unemployment is gone.
Review: ps ["Problem Set 4, Question 20", "Problem Set 4, Question 33"], labs [wage-adjust], decks [disc-unemp]

U4-Q019 · calculation · section U4-S2.1 · goals U4-G8, U4-G1
Prompt: In the labor market model, the market is at equilibrium. At the equilibrium real wage, 6 million people are employed. The working-age population is 9 million. How many people are unemployed, in millions?
Answer: 0
Tolerance: 0
Suffix: " million"
Common wrong:
- 3: "Those 3 million are not working at the equilibrium wage, but they are not looking either: at this wage they do not want a job. That makes them out of the labor force, not unemployed."
- 6: "6 million is employment. At equilibrium, how many people who want a job at the going wage are without one?"
Solution:
- "At equilibrium, the number of jobs equals the number of people looking for jobs."
- "Everyone looking has a job, so unemployment = 0."
- "The other 3 million are out of the labor force."
Explanation: Where labor demand equals labor supply, everyone who wants a job at the going wage has one. People who would work only at a higher wage are not looking, so they are not unemployed.
Review: ps ["Problem Set 4, Question 19", "Problem Set 4, Question 34"], labs [wage-adjust], decks [disc-unemp]

U4-Q020 · spot_flaw · section U4-S2.1 · goals U4-G8, U4-G9
Prompt: Labor demand falls, and the real wage is free to adjust. At the new equilibrium, fewer people are employed than before. Two of these statements are correct. Which one is not?
Statements:
- "Unemployment is zero at the new equilibrium." (sound)
- ✗ FLAWED: "The people who no longer have jobs are unemployed, because employment fell."
- "Some people who worked at the old wage are not looking for work at the new, lower wage." (sound)
Explanation: A fall in employment is not the same as a rise in unemployment. At the lower wage, some people move down the labor supply curve and stop looking, so they are out of the labor force, not unemployed.
Review: ps ["Problem Set 4, Question 34"], labs [wage-adjust], decks [disc-unemp]

U4-Q021 · connect_units · section U4-S2.1 · goals U4-G9 · units [2, 4]
Prompt: In Unit 2, a price above equilibrium creates excess supply, which pushes the price down. In the labor market model, what does a real wage above equilibrium create?
Choices:
- ✓ "A surplus of labor (unemployment), which pushes the real wage down" — feedback: "Right. The same logic as Unit 2: more people want to sell their labor than firms want to buy."
- "A shortage of workers, which pushes the real wage up" — feedback: "At a wage above equilibrium, more people want jobs and firms want fewer workers. Is that too many workers or too few?"
- "Excess demand for labor, which pushes employment up" — feedback: "Excess demand happens below equilibrium. Above it, firms want fewer workers than people want jobs."
- "Nothing: the labor market does not work like other markets" — feedback: "The notes treat the labor market like any other market, with supply, demand and an equilibrium."
Explanation: The labor market model is Unit 2's supply and demand applied to labor. A wage above equilibrium means quantity supplied exceeds quantity demanded, and with a flexible wage the surplus pushes the wage down. That is why the model cannot explain long-lasting unemployment.
Review: ps ["Problem Set 4, Question 20", "Problem Set 4, Question 26"], labs [wage-adjust], decks [disc-unemp]
Extra notes: ["Unit 2 notes, Section 4.1: Excess Supply"]

### Section U4-S2.2.1: Frictional Unemployment (4)

U4-Q022 · name_type · section U4-S2.2.1 · goals U4-G10
Prompt: Which person is frictionally unemployed?
Choices:
- ✓ "A pharmacist moves to Phoenix when her partner takes a job there. Several Phoenix pharmacies are hiring, and she is interviewing." — feedback: "Right. Jobs that match her skills exist; finding the right one takes time."
- "A film-lab technician lost his job when photography went digital. Local employers want IT skills he does not have." — feedback: "Do jobs that match his skills exist? If the change is permanent, searching longer will not find one."
- "A boat-dealership salesperson is laid off when a recession cuts boat sales. Pay at the dealership has not changed." — feedback: "What caused this job loss: a search for a better match, or the business cycle?"
- "A former teacher would like a job but stopped looking because she thinks no schools are hiring." — feedback: "Is she looking for work? If not, can she be unemployed at all?"
Explanation: The test for frictional unemployment is whether a vacancy that matches the person's skills exists. If it does, the unemployment comes from the time it takes to find the right job, and it is usually short.
Review: ps ["Problem Set 4, Question 21", "Problem Set 4, Question 22"], labs [classify], decks [disc-unemp]

U4-Q023 · spot_flaw · section U4-S2.2.1 · goals U4-G10, U4-G2
Prompt: A chef quits her job to find a restaurant with better hours. Several kitchens nearby are hiring, and she is applying to them. Two of these statements reason correctly. Which one does not?
Statements:
- "She is unemployed: she has no job, is available and is actively looking." (sound)
- ✗ FLAWED: "She is frictionally unemployed because she is between jobs."
- "She is frictionally unemployed because jobs that fit her skills exist and she is searching for the right one." (sound)
Explanation: The conclusion is right, but "between jobs" is true of almost every unemployed person who ever had a job, so it cannot tell frictional from structural or cyclical unemployment. What makes it frictional is that a matching vacancy exists.
Review: ps ["Problem Set 4, Question 21", "Problem Set 4, Question 22"], labs [classify], decks [disc-unemp]

U4-Q024 · fill_blank · section U4-S2.2.1 · goals U4-G10
Prompt: In frictional unemployment, the right job {1}, but finding it takes {2}. Because the search ends when the match is found, frictional unemployment usually lasts a {3} time.
Blanks: {1} accept ["exists"]; {2} accept ["time"]; {3} accept ["short"]
Bank: ["exists", "does not exist", "time", "retraining", "short", "long"]
Wrong:
- "does not exist": "If the job for your skills does not exist, searching longer will not help. That is a different type of unemployment."
- "retraining": "Retraining is the remedy when jobs for your skills are gone. In frictional unemployment, the job is there."
- "long": "Long spells (27+ weeks) are typical of structural unemployment. Frictional spells end when the match is found."
Explanation: Frictional unemployment comes from people switching jobs and searching for the right match. The vacancy is there, so the unemployment ends on its own, usually within weeks.
Review: ps ["Problem Set 4, Question 21"], labs [classify], decks [disc-unemp]

U4-Q025 · predict_direction · section U4-S2.2.1 · goals U4-G10
Prompt: Every hospital in a region starts posting its openings on one shared website, so nurses can find jobs that match their skills much faster. Nothing else changes. Mark what happens to each.
Rows:
- "Frictional unemployment" → down — why: "Faster matching shortens the search between jobs."
- "Structural unemployment" → same — why: "No skills became obsolete and no wage is held above equilibrium."
- "Cyclical unemployment" → same — why: "Nothing happened to labor demand over the business cycle."
- "The unemployment rate" → down — why: "With frictional unemployment lower and nothing else changed, the rate falls."
Explanation: Frictional unemployment depends on how long it takes to find the right job. Anything that speeds up matching lowers it without creating a single new job.
Review: ps ["Problem Set 4, Question 21"], labs [classify], decks [disc-unemp]

### Section U4-S2.2.2: Structural Unemployment (6)

U4-Q026 · classify · section U4-S2.2.2 · goals U4-G11
Prompt: Is each one structural unemployment? If so, what causes it?
Categories: ["Structural: technological change", "Structural: wage held above equilibrium", "Not structural"]
Items:
- "Tax software lets people file their own returns, and many tax preparers lose their jobs. Firms that are hiring want software skills." → Structural: technological change — why: "A permanent change in technology left too few jobs for their skills."
- "A city sets the minimum wage for parking attendants well above the market wage. Many more people want these jobs than there are openings." → Structural: wage held above equilibrium — why: "A minimum wage keeps the wage above equilibrium, so the surplus does not close."
- "A hospital union negotiates a wage for orderlies well above the market wage. Hundreds apply for each opening." → Structural: wage held above equilibrium — why: "A union wage above equilibrium leaves more people wanting jobs than there are jobs."
- "A consulting firm pays well above the market wage so its analysts stay and work hard. Many applicants stay jobless for months." → Structural: wage held above equilibrium — why: "Efficiency wages are chosen by the firm, but they still hold the wage above equilibrium."
- "A recession cuts restaurant visits, and a restaurant lays off servers. Servers' pay has not changed." → Not structural — why: "A temporary fall in demand with sticky wages is cyclical unemployment."
- "A dental hygienist quits to find an office closer to home. Several nearby dental offices are hiring." → Not structural — why: "Matching jobs exist; she is searching. That is frictional."
Explanation: Structural unemployment means too few jobs for a set of skills, either because the economy's structure changed or because something keeps the wage above equilibrium. Either way, it does not go away on its own.
Review: ps ["Problem Set 4, Question 23", "Problem Set 4, Question 25", "Problem Set 4, Question 27"], labs [classify, cyc-struct], decks [disc-unemp]

U4-Q027 · tap_graph · section U4-S2.2.2 · goals U4-G11
Prompt: A minimum wage is set at a real wage of 12, above the equilibrium at A. Tap the point that shows how many jobs firms offer at the minimum wage.
Graph:
  x: { label: "Labor (L)", max: 12 }
  y: { label: "Real wage (W/P)", max: 16 }
  curves:
    - { label: "LD", points: [[0,16],[12,4]], style: "solid" }
    - { label: "LS", points: [[0,4],[12,16]], style: "solid" }
    - { label: "Minimum wage", points: [[0,12],[12,12]], style: "dashed" }
Targets:
- B at [4,12] — feedback: "Right. At a real wage of 12, labor demand shows firms want 4 workers."
- B′ at [8,12] — feedback: "That point is on labor supply: it shows how many people want jobs at 12. Which curve shows the jobs firms offer?"
- A at [6,10] — feedback: "A is the equilibrium at a real wage of 10. The minimum wage keeps the wage at 12."
Answer: B
Explanation: At a wage above equilibrium, firms offer fewer jobs (4) than people want (8). The gap of 4 is structural unemployment, and since the wage cannot fall below the minimum, it does not close.
Review: ps ["Problem Set 4, Question 24", "Problem Set 4, Question 26"], labs [cyc-struct], decks [disc-unemp]

U4-Q028 · calculation · section U4-S2.2.2 · goals U4-G11, U4-G3
Prompt: Labor demand is W/P = 16 − L and labor supply is W/P = 4 + L. A minimum wage holds the real wage at 12. What is the unemployment rate, in percent?
Answer: 50
Tolerance: 0.05
Suffix: "%"
Common wrong:
- 66.7: "You divided by 6, the equilibrium employment. At the minimum wage, the labor force is everyone looking for a job at 12: 8 people."
- 4: "4 is the number unemployed. The question asks for the rate: unemployed ÷ labor force."
- 100: "You divided by the number employed (4). Divide by the labor force: everyone working or looking."
Solution:
- "At W/P = 12, firms want 16 − 12 = 4 workers; 12 − 4 = 8 people want jobs."
- "Unemployed = 8 − 4 = 4. Labor force = 8."
- "Unemployment rate = 4 ÷ 8 = 50%."
Explanation: The labor force is everyone working or looking at the going wage. At the minimum wage, that is the 8 people on the labor supply curve, not the number employed at the old equilibrium. (The numbers are exaggerated to keep the graph readable.)
Review: ps ["Problem Set 4, Question 5", "Problem Set 4, Question 24"], labs [cyc-struct], decks [disc-unemp]

U4-Q029 · spot_flaw · section U4-S2.2.2 · goals U4-G11, U4-G13
Prompt: In a recession with sticky wages, and under a minimum wage above equilibrium, the real wage is above the market-clearing level and there is unemployment. Two of these statements are correct. Which one is not?
Statements:
- "The minimum wage's unemployment is structural, because the law keeps the wage up for good." (sound)
- ✗ FLAWED: "Both are structural unemployment, because in both the wage is above equilibrium."
- "The recession's unemployment fades as the wage eventually falls or labor demand recovers." (sound)
Explanation: The two graphs can look the same at first. What separates them is what keeps the wage up and for how long: sticky wages give way in time, so that unemployment is cyclical; a wage floor does not, so that unemployment is structural.
Review: ps ["Problem Set 4, Question 25", "Problem Set 4, Question 31"], labs [cyc-struct], decks [disc-unemp]

U4-Q030 · name_type · section U4-S2.2.2 · goals U4-G11
Prompt: Machine translation spreads, and demand for human translators falls for good. Many translators have now been searching for work for over a year. According to the notes, what would typically help them most?
Choices:
- ✓ "Retraining for jobs that do exist" — feedback: "Right. The jobs for their skills are gone, so they need new skills."
- "Waiting for the economy to recover" — feedback: "There is no recession here. The change is permanent, so waiting will not bring the jobs back."
- "Searching harder for translation jobs" — feedback: "Searching helps when matching jobs exist. Here they mostly do not."
- "A higher minimum wage for translators" — feedback: "A higher wage floor would mean even fewer jobs offered, not more."
Explanation: Structural unemployment comes from too few jobs for a set of skills. Searching or waiting does not create those jobs, so the usual remedy is retraining.
Review: ps ["Problem Set 4, Question 27"], labs [classify], decks [disc-unemp]

U4-Q031 · commit_compare · section U4-S2.2.2 · goals U4-G11
Prompt: A new technology and a minimum wage above equilibrium can both cause structural unemployment. Explain what the two have in common.
Model answer: In both cases, at the going wage there are fewer jobs than people who want them for that set of skills, and the gap does not close on its own. New technology permanently reduces the demand for certain skills, so the jobs are gone. A minimum wage holds the wage above equilibrium, so it cannot fall to clear the market. Either way, waiting does not help, and the unemployment tends to last a long time.
Look for:
- "Says there are fewer jobs than people who want them, for that set of skills."
- "Technology: demand for the skills falls permanently."
- "Minimum wage: the wage is held above equilibrium and cannot fall."
- "Says the unemployment does not go away on its own (long-lasting)."
Explanation: Structural unemployment is defined by a lasting shortage of jobs, not by its cause. Both causes create a gap that time alone does not close.
Review: ps ["Problem Set 4, Question 23", "Problem Set 4, Question 25"], labs [cyc-struct, classify], decks [disc-unemp]

### Section U4-SNR: The Natural Rate of Unemployment (box after 2.2.2) (5)

U4-Q032 · classify · section U4-SNR · goals U4-G12
Prompt: Is each part of the natural rate of unemployment?
Categories: ["Part of the natural rate", "Not part of the natural rate"]
Items:
- "A web developer leaves a job to find one that allows remote work. Several firms with remote jobs are hiring." → Part of the natural rate — why: "This is frictional unemployment."
- "Airline ticket agents whose jobs disappeared when check-in moved to phone apps." → Part of the natural rate — why: "This is structural unemployment: technology removed the jobs."
- "Workers kept out of jobs by a union wage set above equilibrium." → Part of the natural rate — why: "This is structural unemployment: the wage is held above equilibrium."
- "Store clerks laid off when a recession cuts sales, while their wages have not yet fallen." → Not part of the natural rate — why: "This is cyclical unemployment, the deviation from the natural rate."
- "A retiree who is not looking for work." → Not part of the natural rate — why: "A retiree who is not looking is out of the labor force, so not unemployed at all."
Explanation: The natural rate is frictional plus structural unemployment. Cyclical unemployment is the deviation from it, and people out of the labor force are not unemployed at all.
Review: ps ["Problem Set 4, Question 28"], labs [cyc-struct], decks [disc-unemp]

U4-Q033 · name_type · section U4-SNR · goals U4-G12, U4-G13
Prompt: A country's unemployment rate is above its natural rate of unemployment. What can you conclude?
Choices:
- ✓ "There is cyclical unemployment, as in a downturn" — feedback: "Right. The gap above the natural rate is cyclical unemployment."
- "Frictional unemployment must have risen" — feedback: "Frictional unemployment is part of the natural rate. What is the gap between the actual rate and the natural rate called?"
- "Structural unemployment must have risen" — feedback: "Structural unemployment is part of the natural rate. A gap above the natural rate is something else."
- "The natural rate will rise until it equals the unemployment rate" — feedback: "The natural rate is treated as not varying over time. The actual rate moves around it."
Explanation: The unemployment rate fluctuates around the natural rate. The gap between them is cyclical unemployment: above the natural rate in downturns, and below it in a strong boom.
Review: ps ["Problem Set 4, Question 28", "Problem Set 4, Question 29"], labs [cyc-struct], decks [disc-unemp]

U4-Q034 · calculation · section U4-SNR · goals U4-G12
Prompt: In an economy, frictional unemployment is 1.8%, structural unemployment is 2.7%, and the unemployment rate is 6.1%. What is the natural rate of unemployment, in percent?
Answer: 4.5
Tolerance: 0.05
Suffix: "%"
Common wrong:
- 6.1: "6.1% is the actual unemployment rate. The natural rate leaves out cyclical unemployment."
- 1.6: "1.6 is cyclical unemployment: the gap between the actual rate and the natural rate."
- 10.6: "You added all three numbers. The natural rate is only frictional plus structural."
Solution:
- "Natural rate = frictional + structural = 1.8% + 2.7% = 4.5%."
Explanation: The natural rate is the unemployment that exists in good times and bad: frictional plus structural. The rest of the actual rate (here 1.6 points) is cyclical.
Review: ps ["Problem Set 4, Question 28", "Problem Set 4, Question 35"], labs [], decks [disc-unemp]

U4-Q035 · predict_direction · section U4-SNR · goals U4-G12, U4-G13
Prompt: An economy is in a recession, with unemployment above the natural rate. Over the long run, with nothing else changing, mark what happens to each.
Rows:
- "The unemployment rate" → down — why: "In the long run, the economy returns to the natural rate."
- "Cyclical unemployment" → down — why: "It shrinks to zero as wages fall or labor demand recovers."
- "The natural rate" → same — why: "The notes treat frictional and structural unemployment as not varying over time."
- "Frictional unemployment" → same — why: "People keep switching jobs in good times and bad."
Explanation: The unemployment rate fluctuates around the natural rate. In the long run, cyclical unemployment disappears and the economy is back at the natural rate, which is not zero.
Review: ps ["Problem Set 4, Question 29"], labs [cyc-struct, wage-adjust], decks [disc-unemp]

U4-Q036 · spot_flaw · section U4-SNR · goals U4-G12
Prompt: During a strong boom, the unemployment rate falls below the natural rate. Two of these statements are correct. Which one is not?
Statements:
- "The gap below the natural rate is a cyclical deviation." (sound)
- ✗ FLAWED: "Frictional and structural unemployment must have disappeared, since unemployment is so low."
- "In the long run, the unemployment rate returns to the natural rate." (sound)
Explanation: Unemployment is still positive in a boom: people still switch jobs, and some skills are still not in demand. The economy is simply below the natural rate for a while, which is a cyclical deviation.
Review: ps ["Problem Set 4, Question 28", "Problem Set 4, Question 29"], labs [], decks [disc-unemp]

### Section U4-S2.2.3: Cyclical Unemployment (7)

U4-Q037 · tap_graph · section U4-S2.2.3 · goals U4-G13
Prompt: The labor market starts at A. A recession shifts labor demand from LD to LD′, but wages are sticky and the real wage stays at 10. Tap the point that shows how many workers are employed.
Graph:
  x: { label: "Labor (L)", max: 12 }
  y: { label: "Real wage (W/P)", max: 16 }
  curves:
    - { label: "LD", points: [[0,16],[12,4]], style: "dashed" }
    - { label: "LS", points: [[0,4],[12,16]], style: "solid" }
    - { label: "LD′", points: [[0,14],[10,4]], style: "solid" }
Targets:
- B at [4,10] — feedback: "Right. At a real wage of 10, firms on LD′ want only 4 workers."
- A at [6,10] — feedback: "A shows how many people want jobs at 10 (6). Firms no longer want 6 workers at that wage."
- C at [5,9] — feedback: "C is where the market would clear if the wage fell to 9. With sticky wages, it is still 10."
Answer: B
Explanation: With the wage stuck at 10, employment is what firms want on the new demand curve (4), while 6 people still want jobs. The gap is cyclical unemployment.
Review: ps ["Problem Set 4, Question 30", "Problem Set 4, Question 31"], labs [wage-adjust], decks [disc-unemp]

U4-Q038 · calculation · section U4-S2.2.3 · goals U4-G13, U4-G3
Prompt: Labor demand has fallen to W/P = 14 − L, labor supply is W/P = 4 + L, and sticky wages keep the real wage at 10. What is the unemployment rate, in percent?
Answer: 33.3
Tolerance: 0.1
Suffix: "%"
Common wrong:
- 50: "You divided by the number employed (4). Divide by the labor force: the 6 people looking for jobs at 10."
- 2: "2 is the number unemployed. The question asks for the rate."
Solution:
- "At W/P = 10, firms want 14 − 10 = 4 workers; 10 − 4 = 6 people want jobs."
- "Unemployed = 6 − 4 = 2. Labor force = 6."
- "Unemployment rate = 2 ÷ 6 ≈ 33.3%."
Explanation: With the real wage stuck above the new market-clearing wage, more people want jobs than firms offer. (The numbers are exaggerated to keep the graph readable.)
Review: ps ["Problem Set 4, Question 30"], labs [wage-adjust], decks [disc-unemp]

U4-Q039 · spot_flaw · section U4-S2.2.3 · goals U4-G13, U4-G9
Prompt: A recession lowers labor demand. Two of these statements are correct. Which one reasons badly?
Statements:
- ✗ FLAWED: "Cyclical unemployment appears because labor demand falls; nothing else is needed."
- "If the real wage fell right away, employment would fall but unemployment would not rise." (sound)
- "Unemployment appears because the real wage stays above the new market-clearing level." (sound)
Explanation: The first statement is not false, but it is unfinished. A fall in labor demand on its own, with a flexible wage, lowers employment and leaves unemployment at zero. Cyclical unemployment needs a second ingredient: a wage that will not fall.
Review: ps ["Problem Set 4, Question 31", "Problem Set 4, Question 33"], labs [wage-adjust], decks [disc-unemp]

U4-Q040 · classify · section U4-S2.2.3 · goals U4-G13
Prompt: A recession hits, but these employers do not cut pay. Which reason for sticky wages does each describe?
Categories: ["Social (implicit) contract", "Explicit contract", "Relative wages"]
Items:
- "The union agreement fixes pay through the end of next year." → Explicit contract — why: "A written agreement sets the wage for a period."
- "Managers fear that a pay cut would feel unfair and hurt morale." → Social (implicit) contract — why: "An unwritten understanding that pay does not get cut."
- "Workers at one store refuse a pay cut unless workers at the company's other stores take one too." → Relative wages — why: "Workers care about their pay compared with others, so no group wants to go first."
- "Each employee signed a one-year contract that sets their hourly pay." → Explicit contract — why: "The contract legally fixes the wage until it ends."
- "Nurses won't accept less than the nurses at the hospital across town are paid." → Relative wages — why: "What matters to them is pay compared with similar workers."
Explanation: Wages are sticky in the short run for three reasons: social (implicit) contracts, explicit contracts, and concern about relative wages. Each one delays the wage cut that would clear the market.
Review: ps ["Problem Set 4, Question 32"], labs [wage-adjust], decks [disc-unemp]

U4-Q041 · predict_direction · section U4-S2.2.3 · goals U4-G13
Prompt: A recession lowers labor demand, and wages are sticky. In the short run, before the wage adjusts, mark what happens to each.
Rows:
- "The real wage" → same — why: "Sticky wages do not fall right away."
- "Employment" → down — why: "At the same wage, firms on the new, lower demand curve want fewer workers."
- "Number of people looking for jobs" → same — why: "The wage has not changed, so labor supply gives the same number of people looking."
- "Unemployment" → up — why: "The same number want jobs, but fewer jobs are offered."
Explanation: With a sticky wage, the whole fall in demand shows up as fewer jobs at the old wage. The gap between people looking and jobs offered is cyclical unemployment.
Review: ps ["Problem Set 4, Question 30", "Problem Set 4, Question 31"], labs [wage-adjust], decks [disc-unemp]

U4-Q042 · connect_units · section U4-S2.2.3 · goals U4-G13 · units [1, 4]
Prompt: In Unit 1, the business cycle moves between recessions and expansions. Which type of unemployment rises in recessions and falls in expansions, and why?
Choices:
- ✓ "Cyclical: in a recession labor demand falls while wages are slow to fall" — feedback: "Right. Cyclical unemployment is the deviation from the natural rate over the business cycle."
- "Structural: recessions permanently destroy jobs for some skills" — feedback: "Structural unemployment comes from lasting changes, such as technology or a wage floor. Does recession unemployment last for good?"
- "Frictional: more people quit to search for better jobs in recessions" — feedback: "Frictional unemployment is with us in good times and bad. What happens to labor demand in a recession?"
- "None: unemployment does not move with the business cycle" — feedback: "Unemployment goes up in recessions. Which type is the part that moves?"
Explanation: Frictional and structural unemployment make up the natural rate, which does not vary with the cycle. The part that moves with recessions and expansions is cyclical unemployment.
Review: ps ["Problem Set 4, Question 31"], labs [cyc-struct], decks [disc-unemp]
Extra notes: ["Unit 1 notes, Section 4: The Business Cycle"]

U4-Q043 · commit_compare · section U4-S2.2.3 · goals U4-G13, U4-G9
Prompt: Two economies suffer the same fall in labor demand. In one, wages fall quickly; in the other, wages are sticky. Explain why only one ends up with cyclical unemployment, and what happens to it in the long run.
Model answer: In both economies, firms want fewer workers at every wage. Where wages fall quickly, the real wage drops to the new equilibrium: employment falls, but everyone who wants a job at the lower wage has one, so unemployment stays at zero. Where wages are sticky, the wage stays above the new equilibrium, so more people want jobs than firms offer: that gap is cyclical unemployment. In the long run, the wage eventually falls (or labor demand recovers), and the cyclical unemployment disappears.
Look for:
- "Flexible wage: the wage falls to the new equilibrium, and unemployment stays zero."
- "Sticky wage: the wage stays above equilibrium, creating a surplus of labor (cyclical unemployment)."
- "Says the cause is the fall in demand plus a wage that will not fall."
- "Long run: the wage falls or demand recovers, and the cyclical unemployment goes away."
Explanation: A fall in labor demand alone does not create unemployment in the labor market model. It takes a wage that will not fall, and that is why cyclical unemployment is temporary.
Review: ps ["Problem Set 4, Question 31", "Problem Set 4, Question 33"], labs [wage-adjust, cyc-struct], decks [disc-unemp]

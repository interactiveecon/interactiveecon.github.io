// data.js — Why Did the Unemployment Rate Change?
//
// The starting town is the same for every event. Groups:
//   E — employed, U — unemployed, N — out of the labor force
//
// Each event:
//   id       — permanent key (?item=<id> opens it, for instructors)
//   title    — short name shown above the event
//   desc     — what happens, as the student reads it
//   move     — { from, to, n }: n people leave `from` and join `to`.
//              `from` is null when people join the working-age population.
//   u, p     — answers for the unemployment rate and the participation
//              rate: "up", "down" or "same"
//   hintU    — feedback for a wrong answer to Question 1
//   hintP    — feedback for a wrong answer to Question 2
//   takeaway — shown with the Before / After table
//   (**…** in hints and takeaways renders as bold)

window.RC_DATA = {
  start: { E: 570, U: 30, N: 400 },

  events: [
    { id: "hired",
      title: "Job seekers are hired",
      desc: "10 unemployed people find jobs.",
      move: { from: "U", to: "E", n: 10 },
      u: "down", p: "same",
      hintU: "The 10 move from unemployed to employed. Both groups are in the labor force. What happens to the numerator (unemployed) and the denominator (labor force)?",
      hintP: "Both groups are in the labor force. Did the labor force or the working-age population change?",
      takeaway: "The good way for the unemployment rate to fall: people found jobs. The labor force did not change, so the participation rate stayed at 60%." },

    { id: "discouraged",
      title: "Job seekers give up",
      desc: "10 unemployed people stop looking because they believe no jobs are available. Nobody is hired.",
      move: { from: "U", to: "N", n: 10 },
      u: "down", p: "down",
      hintU: "Discouraged workers are not counted as unemployed. They leave the unemployed **and** the labor force. Compare 30 ÷ 600 with 20 ÷ 590.",
      hintP: "They leave the labor force but are still of working age. What happens to the numerator of the participation rate? The denominator?",
      takeaway: "The unemployment rate fell from 5.0% to 3.4%, yet nobody found a job. When both rates fall together, it can be a sign that people are giving up." },

    { id: "students",
      title: "Students start looking",
      desc: "40 students who were not looking for work start applying for jobs. None is hired yet.",
      move: { from: "N", to: "U", n: 40 },
      u: "up", p: "up",
      hintU: "Once they start looking, the students are unemployed. Both the unemployed and the labor force grow by 40. Compare 30 ÷ 600 with 70 ÷ 640.",
      hintP: "The students join the labor force. Did the working-age population change?",
      takeaway: "More people looking for work raises the unemployment rate, even though nobody lost a job. The participation rate rises too." },

    { id: "layoffs",
      title: "Layoffs",
      desc: "30 workers are laid off, and all of them start looking for new jobs.",
      move: { from: "E", to: "U", n: 30 },
      u: "up", p: "same",
      hintU: "The 30 move from employed to unemployed. Did the labor force change? What about the number unemployed?",
      hintP: "Employed and unemployed are both in the labor force. Did the labor force change?",
      takeaway: "Job losers who keep looking stay in the labor force, so only the unemployment rate moves." },

    { id: "retire",
      title: "Workers retire",
      desc: "30 workers retire and do not look for work.",
      move: { from: "E", to: "N", n: 30 },
      u: "up", p: "down",
      hintU: "Nobody became unemployed, but the labor force shrank from 600 to 570. What happens to 30 ÷ 600 when the denominator gets smaller?",
      hintP: "Retirees leave the labor force but stay in the working-age population.",
      takeaway: "A surprise: the unemployment rate rose (5.0% to 5.3%) even though nobody lost a job they wanted. The labor force, the denominator, got smaller." },

    { id: "parents",
      title: "Parents go back to work",
      desc: "30 stay-at-home parents take jobs right away, without spending any time searching.",
      move: { from: "N", to: "E", n: 30 },
      u: "down", p: "up",
      hintU: "Nobody joined the unemployed, but the labor force grew from 600 to 630. What happens to 30 ÷ 600 when the denominator gets bigger?",
      hintP: "The parents join the labor force as employed. Did the working-age population change?",
      takeaway: "The unemployment rate fell (5.0% to 4.8%) because the labor force grew, not because any job seeker was hired." },

    { id: "birthdays",
      title: "Teenagers turn 16",
      desc: "20 teenagers in town turn 16. None of them works or looks for work.",
      move: { from: null, to: "N", n: 20 },
      u: "same", p: "down",
      hintU: "The teenagers are not working and not looking. Are they in the labor force? Then did the unemployed or the labor force change?",
      hintP: "They join the working-age population (the denominator) but not the labor force (the numerator).",
      takeaway: "New people who are out of the labor force leave the unemployment rate unchanged but lower the participation rate (60.0% to 58.8%)." }
  ]
};

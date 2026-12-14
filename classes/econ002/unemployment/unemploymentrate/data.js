// data.js — Employed, Unemployed or Out of the Labor Force?
//
// Each person:
//   id       — permanent key (?item=<id> opens it, for instructors)
//   title    — short name shown above the description
//   desc     — the person as the student reads it
//   wap      — true if in the working-age population (Q1 answer)
//   group    — Q2 answer: "E", "U" or "N"; null when wap is false
//   hint1    — feedback for a wrong Q1 answer
//   takeaway — shown after the last correct answer; **…** renders as bold
//
// Every rule here comes from the Unit 4 notes, Sections 1.1 and 1.3.

(typeof window !== 'undefined' ? window : globalThis).EU_DATA = {
  people: [
    // ── Not in the working-age population ───────────────────────────────
    { id: "w1", title: "Sam, age 15",
      desc: "Sam is 15 and delivers newspapers for pay every weekend.",
      wap: false, group: null,
      hint1: "How old do you have to be to be in the working-age population?",
      takeaway: "The working-age population starts at 16. Sam's paid work is real, but he is outside the count: not employed, not unemployed and not out of the labor force." },
    { id: "w2", title: "Alex, a soldier",
      desc: "Alex is on active duty in the Army.",
      wap: false, group: null,
      hint1: "Are people on active duty in the Armed Forces counted?",
      takeaway: "People on active duty in the Armed Forces are left out of the working-age population, so Alex is not in any of the three groups." },
    { id: "w3", title: "An inmate",
      desc: "Marcus is serving a two-year sentence in a state prison.",
      wap: false, group: null,
      hint1: "Are inmates of institutions, such as prisons, counted?",
      takeaway: "Inmates of institutions (prisons, mental health facilities, homes for the aged) are left out of the working-age population." },
    { id: "w4", title: "Lena in Paris",
      desc: "Lena is a U.S. citizen who lives and works in Paris.",
      wap: false, group: null,
      hint1: "Where must a person live to be counted?",
      takeaway: "The working-age population counts only people who live in the 50 states and the District of Columbia." },

    // ── Employed ────────────────────────────────────────────────────────
    { id: "e1", title: "Dev, part time",
      desc: "Dev works 10 hours a week at a coffee shop. He wants full-time work and is applying for it.",
      wap: true, group: "E",
      hint1: "Dev is 16 or older and lives here. Is anything keeping him out of the count?",
      takeaway: "Dev has a job, so he is employed, even though he wants more hours. He is counted in U6, not in the official rate." },
    { id: "e2", title: "Maria, a nurse",
      desc: "Maria works full time as a nurse.",
      wap: true, group: "E",
      hint1: "Maria is 16 or older and lives here. Is anything keeping her out of the count?",
      takeaway: "A full-time job means employed." },
    { id: "e3", title: "Jordan, temp work",
      desc: "Jordan did two days of temporary work at a warehouse during the survey week.",
      wap: true, group: "E",
      hint1: "Jordan is 16 or older and lives here. Is anything keeping him out of the count?",
      takeaway: "Temporary work during the survey week counts as employed, even if it is only a few days." },
    { id: "e4", title: "A working retiree",
      desc: "Gloria, 70, retired from teaching but now works 15 hours a week at the public library.",
      wap: true, group: "E",
      hint1: "Is there an upper age limit on the working-age population?",
      takeaway: "There is no upper age limit. Gloria works part time, so she is employed." },
    { id: "e5", title: "A working student",
      desc: "A full-time college student works 12 hours a week at the campus bookstore.",
      wap: true, group: "E",
      hint1: "The student is 16 or older and lives here. Is anything keeping them out of the count?",
      takeaway: "Being a student does not matter. The student has a part-time job, so they are employed." },

    // ── Unemployed ──────────────────────────────────────────────────────
    { id: "u1", title: "Maya, new graduate",
      desc: "Maya graduated in May. She has no job, applied to twelve jobs last week, and could start right away.",
      wap: true, group: "U",
      hint1: "Maya is 16 or older and lives here. Is anything keeping her out of the count?",
      takeaway: "No job, available, and actively looking: all three conditions hold, so Maya is unemployed. You do not need to have had a job before." },
    { id: "u2", title: "Carlos, laid off",
      desc: "Carlos was laid off last month. He has sent out resumes every week since then and can start any time.",
      wap: true, group: "U",
      hint1: "Carlos is 16 or older and lives here. Is anything keeping him out of the count?",
      takeaway: "No job, available, and actively looking: Carlos is unemployed." },
    { id: "u3", title: "A retiree looking for work",
      desc: "Helen retired last year, but she is bored. She has applied for three part-time jobs this month and could start next week.",
      wap: true, group: "U",
      hint1: "Is there an upper age limit on the working-age population?",
      takeaway: "Once a retiree starts actively looking for work, she is unemployed, not out of the labor force." },
    { id: "u4", title: "Priya, between jobs",
      desc: "Priya quit her job to find a better one. She has no job now, is interviewing at three firms, and could start any time.",
      wap: true, group: "U",
      hint1: "Priya is 16 or older and lives here. Is anything keeping her out of the count?",
      takeaway: "It does not matter that Priya quit. She has no job, is available and is actively looking, so she is unemployed." },

    // ── Out of the labor force ──────────────────────────────────────────
    { id: "n1", title: "Ruth, discouraged",
      desc: "Ruth was laid off eight months ago. She would take a job if one were offered, but she stopped applying in March because she believes no jobs are available.",
      wap: true, group: "N",
      hint1: "Ruth is 16 or older and lives here. Is anything keeping her out of the count?",
      takeaway: "Ruth is a **discouraged worker**: she wants a job but has stopped looking. Because she is not actively looking, she is out of the labor force, not unemployed." },
    { id: "n2", title: "A full-time student",
      desc: "A full-time college student is not working and is not looking for a job.",
      wap: true, group: "N",
      hint1: "The student is 16 or older and lives here. Is anything keeping them out of the count?",
      takeaway: "Not working and not looking: out of the labor force." },
    { id: "n3", title: "A retiree",
      desc: "Frank, 72, is retired and is not looking for work.",
      wap: true, group: "N",
      hint1: "Is there an upper age limit on the working-age population?",
      takeaway: "Frank is in the working-age population (there is no upper age limit), but he is not working or looking, so he is out of the labor force." },
    { id: "n4", title: "Nina, caregiver",
      desc: "Nina left her job to care for an aging parent and is not looking for work.",
      wap: true, group: "N",
      hint1: "Nina is 16 or older and lives here. Is anything keeping her out of the count?",
      takeaway: "Nina is not working and not looking, so she is out of the labor force, the same group as a stay-at-home parent." },
    { id: "n5", title: "Looked two months ago",
      desc: "Omar has no job. He would take one if offered, but the last time he applied for a job was two months ago.",
      wap: true, group: "N",
      hint1: "Omar is 16 or older and lives here. Is anything keeping him out of the count?",
      takeaway: "To be unemployed, you must have actively looked in the **last four weeks**. Omar last looked two months ago, so he is out of the labor force." }
  ]
};

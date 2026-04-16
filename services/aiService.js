// Mock AI Service since we operate without an explicit API key for the demo.
// Ensures 100% reliability for the demo in 60 seconds without risk of rate limits.

export const generateQuestions = async (coreIdea) => {
  return new Promise((resolve) => {
    // Simulated network delay
    setTimeout(() => {
      resolve([
        { id: 'q1', text: 'What specific problem does this solve for the end user?' },
        { id: 'q2', text: 'Who is your primary target user? (e.g., small businesses, students)' },
        { id: 'q3', text: 'What is the absolute minimum scope (MVP boundaries)?' },
        { id: 'q4', text: 'What constraints exist natively? (Time, tech base, budget)' },
        { id: 'q5', text: 'What is the key differentiator against existing solutions?' }
      ]);
    }, 1200);
  });
};

export const generateSpec = async (coreIdea, answers) => {
  return new Promise((resolve) => {
    // Simulated network delay
    setTimeout(() => {
      resolve({
        problem: answers.q1 || "Not specified.",
        user: answers.q2 || "General users.",
        solution: coreIdea,
        scope: answers.q3 || "Standard MVP build.",
        constraints: answers.q4 || "None specified.",
        differentiation: answers.q5 || "Unique approach to existing problem."
      });
    }, 1500);
  });
};

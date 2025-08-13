// utils/personality.js

export const traits = [
    "Openness to Experience",
    "Conscientiousness",
    "Extraversion",
    "Agreeableness",
    "Neuroticism"
];

export const classify = (score) => {
    if (score >= 4.2) return "Very High";
    if (score >= 3.5) return "High";
    if (score >= 2.5) return "Medium";
    if (score >= 1.8) return "Low";
    return "Very Low";
};

const templates = {
    "Openness to Experience": {
        low: "You prefer routine and familiarity, valuing practicality over abstract ideas.",
        medium: "You balance creativity and tradition, open at times but grounded.",
        high: "You are imaginative, curious, and love exploring new ideas.",
        veryhigh: "You are exceptionally creative and open-minded, thriving on novelty and intellectual challenge."
    },
    // Add templates for other traits here
};

export const processAnswers = (questions, answers) => {
    const traitMap = {};
    traits.forEach(tr => traitMap[tr] = []);
    questions.forEach(q => {
        const ans = answers.find(a => a.questionId === q.id);
        if (ans) traitMap[q.category].push(ans.score);
    });

    const results = {};
    Object.entries(traitMap).forEach(([trait, vals]) => {
        if (vals.length) {
            const avg = vals.reduce((a, b) => a + b, 0) / vals.length;
            const category = classify(avg);
            let lvlKey = category.replace(" ", "").toLowerCase();
            results[trait] = {
                avg,
                category,
                explanation: templates[trait][lvlKey]
            };
        }
    });

    return results;
};

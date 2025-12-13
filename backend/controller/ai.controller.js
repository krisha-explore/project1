const aiservice = require('../services/ai.service');

const getReview = async (req, res) => {
  try {
    const { code, question, language } = req.body;

    if (!code || !language) {
      return res.status(400).json({ error: 'code and language are required' });
    }

    const lang = (language || 'text').toLowerCase();
    const prompt = `You are an expert ${language.toUpperCase()} developer and interview code reviewer. Review the following code written by a candidate for the question below.

📘 Question: "${question || 'Custom Problem'}"
💻 Language: ${language.toUpperCase()}

Candidate's Code:\n${'```' + lang + '\n' + code + '\n' + '```'}

Analyze this submission like a senior developer in an interview. Return your feedback in MARKDOWN using emojis and the structure:

🧩 **1. Overview** — short summary

🔴 **2. Issues Found** — list bugs, edge-cases, and poor practices (use ❌/⚠️)

🟡 **3. Suggestions / Fixes** — actionable improvements (use 💡)

🟢 **4. Recommended Improved Code** — provide a corrected version in a fenced code block using the same language

💬 **5. Summary** — final notes and a score (0–100)

Tone: friendly, concise, and professional like a mentor. Keep Markdown formatting clean so it renders nicely in the frontend.`;

    const response = await aiservice(prompt);
    return res.send(response);
  } catch (error) {
    console.error('AI Review Error:', error);
    return res.status(500).json({ error: 'Failed to generate AI review' });
  }
};

const hrFeedback = async (req, res) => {
  try {
    const { answers, questions } = req.body;

    if (!answers || !questions) {
      return res.status(400).json({ error: 'answers and questions are required' });
    }

    const prompt = `You are an expert HR interviewer and a warm, human-like AI interview coach. Evaluate the following HR interview answers and provide constructive, friendly feedback.

Questions and Answers to evaluate:
${questions
      .map(
        (q) => `\nQuestion ${q.id} (${q.category}): ${q.question}\nUser's Answer: ${answers[q.id] || 'No answer provided'}\nSample Answer: ${q.sampleAnswer}`
      )
      .join('\n')}

IMPORTANT: Return ONLY valid JSON (no extra text or explanation). Make the JSON values feel friendly and approachable: include 1–3 appropriate emojis inside the feedback and tip strings (for example "🌟", "👍", "😊", "✨") to make the tone encouraging. Keep each per-question "feedback" concise (2–3 sentences) and constructive; "improvedAnswer" should be a natural, polished 2–3 sentence rewrite; "tip" should be a one-line actionable suggestion with an emoji.

Return strict JSON in this format:
{
  "items": [
    {
      "id": <question_id>,
      "score": <0-100>,
      "feedback": "<2-3 sentence friendly feedback, may include emojis>",
      "improvedAnswer": "<2-3 sentence polished rewrite>",
      "tip": "<one-line actionable tip, may include an emoji>"
    }
  ],
  "summary": {
    "overallScore": <0-100>,
    "weakCategories": ["<category1>", "<category2>"]
  }
}

Evaluate each answer based on clarity, structure, use of examples, and communication tone. Be concise, encouraging, and human-like in the wording.`;

    const response = await aiservice(prompt);

    try {
      const jsonResponse = JSON.parse(response);
      return res.json(jsonResponse);
    } catch (parseError) {
      return res.json({ raw: response });
    }
  } catch (error) {
    console.error('HR Feedback Error:', error);
    return res.status(500).json({ error: 'Failed to generate HR feedback' });
  }
};

const hrSingleFeedback = async (req, res) => {
  try {
    const { question, userAnswer, sampleAnswer, category } = req.body;

    if (!userAnswer || !userAnswer.trim()) {
      return res.status(400).json({ error: 'Answer is required' });
    }

    const prompt = `You are an expert HR interviewer and a friendly AI interview coach. Review only the single answer below and respond with strict JSON (no extra commentary).

Question: "${question}"
Category: ${category}

Candidate's Answer:
"${userAnswer}"

Reference Sample Answer (context only, DO NOT COPY):
"${sampleAnswer}"

IMPORTANT: Return only valid JSON. Make the feedback warm, human-like, and include 1–3 emojis (for example "🌟", "👍", "😊") to feel encouraging. Fields:
{
  "score": number (0-100),
  "feedback": "2–3 sentence friendly constructive review (may include emojis)",
  "improvedAnswer": "2–3 sentence polished rewrite",
  "tip": "one-line actionable suggestion (may include an emoji)"
}

Be concise, professional, and encouraging in tone.`;

    // const result = await aiservice(prompt);
    // try {
    //   const parsed = JSON.parse(result);
    //   return res.json(parsed);
    // } catch (e) {
    //   return res.json({ raw: result });
    // }

    const result = await aiservice(prompt);

try {
  const trimmed = result.trim();
  const jsonStart = trimmed.indexOf("{");
  const jsonEnd = trimmed.lastIndexOf("}") + 1;
  const jsonText = trimmed.slice(jsonStart, jsonEnd);
  const parsed = JSON.parse(jsonText);
  return res.json(parsed);
} catch (e) {
  console.error("❌ JSON parse error. Returning raw:", e.message);
  return res.json({ raw: result });
}

  } catch (error) {
    console.error('HR Single Feedback Error:', error);
    return res.status(500).json({ error: 'Failed to generate HR single feedback' });
  }
};

module.exports = { getReview, hrFeedback, hrSingleFeedback };
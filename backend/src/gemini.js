import 'dotenv/config';
import Groq from 'groq-sdk';

function getGroqClient() {
  if (!process.env.GROQ_API_KEY || process.env.GROQ_API_KEY === 'paste_your_groq_key_here') {
    throw new Error('GROQ_API_KEY is missing in backend/.env');
  }
  return new Groq({ apiKey: process.env.GROQ_API_KEY });
}

async function pickModel(groq) {
  const { data: models } = await groq.models.list();
  const ids = (models || []).map((m) => m.id);

  // Exclude audio, guard, vision-only, or embedding models
  const chatModels = ids.filter(
    (id) => !/whisper|guard|tts|embed|speech|playai|orpheus/i.test(id)
  );

  const preferred = [
    'llama-3.3-70b-versatile',
    'llama-3.1-8b-instant',
    'openai/gpt-oss-120b',
    'openai/gpt-oss-20b',
    'qwen/qwen3-32b',
    'meta-llama/llama-4-scout-17b-16e-instruct',
    'meta-llama/llama-4-maverick-17b-128e-instruct',
  ];

  for (const p of preferred) {
    if (chatModels.includes(p)) return p;
  }
  if (chatModels.length > 0) return chatModels[0];
  throw new Error('No chat models available for this Groq API key.');
}

/**
 * Generates a personalized 60-day learning path using Groq.
 * @param {Object} profile - User's quiz answers
 * @returns {Object} - Structured path JSON
 */
export async function generatePath(profile) {
  const groq = getGroqClient();
  const model = await pickModel(groq);
  console.log(`🤖 Using Groq model: ${model}`);

  const completion = await groq.chat.completions.create({
    model,
    messages: [{ role: 'user', content: buildPrompt(profile) }],
    temperature: 0.7,
    max_tokens: 4096,
  });

  const rawText = completion.choices[0].message.content.trim();

  // Strip <think>...</think> reasoning blocks or markdown fences if present
  const withoutThink = rawText.replace(/<think>[\s\S]*?<\/think>/gi, '').trim();
  const cleaned = withoutThink
    .replace(/^```json\s*/i, '')
    .replace(/^```\s*/i, '')
    .replace(/\s*```$/, '')
    .trim();

  try {
    return JSON.parse(cleaned);
  } catch {
    // Fallback: extract first JSON object if extra text surrounded it
    const match = cleaned.match(/\{[\s\S]*\}/);
    if (match) {
      return JSON.parse(match[0]);
    }
    throw new Error('AI returned invalid JSON — please try again.');
  }
}

function buildPrompt(profile) {
  return `You are BitPath — an intelligent curriculum designer for BitElevate, Cynbit's 60-day remote software engineering internship program. BitElevate has 6 tracks: Full Stack SaaS, Python Backend, AI & Vector Intelligence, Frontend Architecture, QA & Automation, and UI/UX & Design Systems.

A user has completed a personalized onboarding quiz. Based on their profile, generate a detailed, personalized 60-day learning path.

USER PROFILE:
- Skill Level: ${profile.skillLevel}
- Track: ${profile.track}
- Daily Commitment: ${profile.hoursPerDay}/day
- Primary Goal: ${profile.goal}
- Technologies of Interest: ${profile.technologies || 'General/Flexible'}

INSTRUCTIONS:
- Structure the 60 days into exactly 8 weeks (8 entries in the weeks array)
- Adapt difficulty and depth to their skill level
- Align projects and deliverables to their goal
- Be specific — real tools, real projects, real skills (not generic advice)
- Week themes should escalate: foundations → core skills → applied projects → capstone
- Each week needs a memorable emoji that fits the theme

Respond with ONLY valid JSON (no markdown, no explanation, no extra text) matching this exact schema:

{
  "title": "String — e.g. 'AI-Native Full Stack Path for Placement'",
  "tagline": "String — one bold, motivating sentence about this path",
  "overview": "String — 2-3 sentences describing what they will achieve in 60 days",
  "totalWeeks": 8,
  "weeklyHours": "${profile.hoursPerDay}/day",
  "estimatedProjects": 6,
  "skillsUnlocked": ["Array of 6-8 specific skills/technologies they will gain"],
  "weeks": [
    {
      "week": 1,
      "theme": "String — short week theme name",
      "emoji": "Single emoji",
      "topics": ["Array of 3-4 specific topics for this week"],
      "project": "String — name and one-line description of the week mini-project",
      "deliverable": "String — what they submit or demo at week end",
      "resources": ["Array of 2 specific free resources"]
    }
  ],
  "capstoneProject": {
    "title": "String — final project name",
    "description": "String — 2-3 sentences describing the capstone",
    "techStack": ["Array of 3-5 technologies used in the capstone"]
  },
  "enrollmentCTA": "String — a personalized, compelling sentence to enroll in BitElevate based on their goal"
}`;
}

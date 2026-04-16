import type { ComponentProps } from "react";

import { MaterialCommunityIcons } from "@expo/vector-icons";
import type { Href } from "expo-router";

type IconName = ComponentProps<typeof MaterialCommunityIcons>["name"];

export const homeStats = {
  greeting: "Welcome back, Alex",
  headline: "Focus on today.",
  dailyGoal: 75,
  goalCopy: "Almost there.",
  dayStreak: 12,
  wordsLearned: 450,
  peakTag: "TODAY'S PEAK",
  peakTitle: "Mastering Idioms in Business",
  peakDescription: "15 minutes of immersive contextual practice.",
};

export const modulesDashboard = {
  greeting: "Welcome back, Alex",
  headline: "Focus on today.",
  dailyGoal: 75,
  dailyGoalCopy: "Almost there.",
  peakEyebrow: "TODAY'S PEAK",
  peakTitle: "Mastering Idioms in Business",
  peakDescription: "15 minutes of immersive contextual practice.",
  streakValue: "12",
  streakLabel: "Day Streak",
  wordValue: "450",
  wordLabel: "Words Learned",
};

export const dailyPlanStack = {
  date: "MARCH 14, 2024",
  title: "Your Daily\nFlow",
  tag: "SPEAKING",
  status: "NEXT UP",
  lessonTitle: "The Art of\nNegotiation",
  lessonCopy: "Practice key phrases for professional business meetings.",
  learners: "12 students practicing now",
  footerCards: [
    { id: "grammar", eyebrow: "GRAMMAR", title: "Modal Verbs", icon: "book-open-variant" as IconName },
    { id: "vocab", eyebrow: "VOCABULARY", title: "Modern Tech", icon: "cards-outline" as IconName },
  ],
};

export const continueLesson = {
  eyebrow: "CURRENT MODULE",
  title: "Present Perfect",
  description: "Mastering the connection between past and present through conversation.",
  progress: 70,
};

export const progressSnapshot = {
  eyebrow: "DAILY MOMENTUM",
  title: "Your Progress",
  streak: "5",
  xp: "240",
  weeklyGain: "+12%",
  days: [
    { id: "MON", value: 0.18, active: true },
    { id: "TUE", value: 0.42, active: true },
    { id: "WED", value: 0.58, active: true },
    { id: "THU", value: 0.48, active: true },
    { id: "FRI", value: 0.82, active: "strong" },
    { id: "SAT", value: 0.16, active: false },
    { id: "SUN", value: 0.1, active: false },
  ],
};

export const dailyFlowVariant = {
  greeting: "Welcome back, Scholar",
  headline: "Daily Flow",
  resumeTag: "ADVANCED B2",
  resumeTitle: "Mastering\nPhrasal Verbs",
  streakValue: "12",
  pointsValue: "840",
  upcoming: [
    { id: "accent", title: "Accent Perfect", subtitle: "5 mins", icon: "account-voice" as IconName },
    { id: "gatsby", title: "The Great Gatsby", subtitle: "Reading", icon: "book-open-variant" as IconName },
  ],
};

export const emptyHomeState = {
  title: "All caught up!",
  description: "You've mastered all your current goals. Time for a well-deserved break or a quick recap.",
};

export const aiRecommendation = {
  greeting: "Hello, Julian",
  streakCopy: "Day 12 of your streak",
  tag: "AI RECOMMENDATION",
  title: "Try Speaking\nPractice\nnext.",
  subtitle: "Based on your A2 level.",
  progressCards: [
    { id: "vocabulary", title: "VOCABULARY", value: "420/500", progress: 0.84, icon: "book-open-variant" as IconName },
    { id: "goal", title: "TODAY'S GOAL", value: "15m", progress: 0.6, icon: "timer-outline" as IconName },
  ],
  recentActivity: {
    title: "Grammar Basics",
    subtitle: "Completed 2 hours ago",
    icon: "book-open-page-variant-outline" as IconName,
  },
};

export const recentWords = {
  title: "Recent Words",
  subtitle: "Your lexicon is expanding. You've mastered 5 new terms today.",
  badgeTitle: "GROWTH STREAK",
  badgeCopy: "Your vocabulary is in the top 5%\nthis week.",
  badgeMeta: "+12 Words",
  items: [
    { id: "ephemeral", title: "Ephemeral", type: "ADJECTIVE", icon: "star-four-points" as IconName, state: "done" },
    { id: "resilience", title: "Resilience", type: "NOUN", icon: "star-four-points" as IconName, state: "done" },
    { id: "eloquent", title: "Eloquent", type: "ADJECTIVE", icon: "hand-pointing-right" as IconName, state: "menu", highlighted: true },
    { id: "cognitive", title: "Cognitive", type: "ADJECTIVE", icon: "head-cog-outline" as IconName, state: "done" },
    { id: "luminous", title: "Luminous", type: "ADJECTIVE", icon: "lightbulb-outline" as IconName, state: "done" },
  ],
};

export const notificationEntry = {
  title: "Recent Activity",
  badge: "2 NEW",
  items: [
    {
      id: "promotion",
      title: "League Promotion",
      subtitle: "You've moved up to the Emerald League!",
      icon: "trophy-outline" as IconName,
    },
    {
      id: "weekly",
      title: "Weekly Report",
      subtitle: "Your vocabulary increased by 14% this week.",
      icon: "hand-pointing-right" as IconName,
    },
  ],
  backgroundCards: [
    { id: "morning", title: "Morning Review", subtitle: "12 new phrasal verbs" },
    { id: "streak", title: "14", subtitle: "Day Streak" },
    { id: "xp", title: "2.4k", subtitle: "Exp Points" },
  ],
};

export const quickPracticeItems = [
  {
    id: "flashcards",
    eyebrow: "FLASHCARDS",
    title: "5-min Vocab",
    icon: "book-open-page-variant-outline" as IconName,
    route: "/practice/flashcards" as Href,
  },
  {
    id: "audio",
    eyebrow: "AUDIO",
    title: "Quick\nListening",
    icon: "headphones" as IconName,
    route: "/practice/listening-series" as Href,
  },
  {
    id: "rules",
    eyebrow: "RULES",
    title: "Grammar\nCheck",
    icon: "scale-balance" as IconName,
    route: "/practice/grammar-modules" as Href,
  },
  {
    id: "oral",
    eyebrow: "ORAL",
    title: "Speak Now",
    icon: "microphone-outline" as IconName,
    route: "/practice/speaking-intro" as Href,
  },
];

export const practiceExploreItems = [
  {
    id: "writing",
    title: "Writing Prompt",
    subtitle: "Describe your day and get started with a focused reflection.",
    icon: "pencil-outline" as IconName,
    route: "/practice/writing-prompt" as Href,
  },
  {
    id: "listening-question",
    title: "Listen & Identify",
    subtitle: "Choose the phrase that matches the audio clip accurately.",
    icon: "ear-hearing" as IconName,
    route: "/practice/listening-question" as Href,
  },
];

export const topicCards = [
  {
    id: "nature",
    title: "Nature",
    subtitle: "124 words",
    icon: "pine-tree" as IconName,
  },
  {
    id: "business",
    title: "Business",
    subtitle: "85% MASTERED",
    icon: "briefcase-outline" as IconName,
  },
  {
    id: "travel",
    title: "Travel",
    subtitle: "Fresh module",
    icon: "airplane-takeoff" as IconName,
  },
  {
    id: "cuisine",
    title: "Cuisine & Dining",
    subtitle: "Master the art of conversation over meals.",
    icon: "silverware-fork-knife" as IconName,
  },
  {
    id: "science",
    title: "Science",
    subtitle: "72 words",
    icon: "microscope" as IconName,
  },
  {
    id: "arts",
    title: "Fine Arts",
    subtitle: "49 words",
    icon: "palette-outline" as IconName,
  },
];

export const flashcardDeck = [
  {
    id: "ephemeral",
    label: "VOCABULARY",
    phonetic: "/əˈfem(ə)rəl/",
    word: "Ephemeral",
    definition: "Lasting for a short time.",
    example: "The beauty of the sunset was ephemeral, fading into darkness within minutes.",
    tags: ["transient", "fleeting", "momentary", "short-lived"],
  },
  {
    id: "luminous",
    label: "VOCABULARY",
    phonetic: "/ˈlo͞omənəs/",
    word: "Luminous",
    definition: "Emitting or reflecting a soft, radiant light.",
    example: "The luminous dial of the old watch glowed softly in the velvet darkness of the library.",
    tags: ["radiant", "glowing", "shining", "soft-lit"],
  },
];

export const aiTutorActions = [
  {
    id: "session",
    title: "Start Session",
    subtitle: "Resume your last lesson",
    badge: "RECOMMENDED",
    icon: "message-outline" as IconName,
    route: "/ai/session" as Href,
    featured: true,
  },
  {
    id: "translate",
    title: "Translate",
    subtitle: "Real-time help",
    icon: "translate" as IconName,
    route: "/ai/translate" as Href,
  },
  {
    id: "review",
    title: "Review",
    subtitle: "Speaking & writing feedback",
    icon: "chart-line-variant" as IconName,
    route: "/ai/feedback" as Href,
  },
];

export const aiSession = {
  eyebrow: "ADAPTIVE COACH",
  title: "Your AI session is warmed up.",
  subtitle:
    "Jump back into a guided lesson with personalized prompts, quick corrections, and context-rich examples.",
  streak: "12 day streak",
  duration: "8 min focus block",
  level: "B1 to B2",
  highlights: [
    {
      id: "conversation",
      label: "TODAY'S FOCUS",
      value: "Small talk in real conversations",
    },
    {
      id: "goal",
      label: "MICRO GOAL",
      value: "Answer naturally in 3 complete sentences",
    },
  ],
  prompts: [
    "Help me answer like a native speaker.",
    "Turn this into a more confident reply.",
    "Give me one easier and one more advanced version.",
  ],
};

export const aiExamples = [
  {
    id: "luminous",
    focus: "VOCABULARY FOCUS",
    word: "Luminous",
    phonetic: "/ˈlo͞omənəs/",
    etymology: "Latin: lumen (light)",
    difficulty: "B2",
    example: "The luminous dial of the old watch glowed softly in the velvet darkness of the library.",
    translation:
      "La esfera luminosa del viejo reloj brillaba suavemente en la oscuridad aterciopelada de la biblioteca.",
    nuance:
      "While bright refers to raw intensity, luminous often implies a soft, steady glow or a quality of reflecting light from within.",
  },
  {
    id: "resilience",
    focus: "WORD OF THE DAY",
    word: "Resilience",
    phonetic: "/rɪˈzɪl.i.əns/",
    etymology: "Latin resilire, meaning to leap back.",
    difficulty: "B2",
    example: "His resilience in the face of adversity was truly inspiring to the entire team.",
    translation: "Su resiliencia frente a la adversidad fue realmente inspiradora para todo el equipo.",
    nuance:
      "Resilience highlights recovery after strain, while endurance focuses more on lasting through difficulty over time.",
  },
];

export const aiTranslate = {
  sourceLabel: "SOURCE",
  sourceText: "Could you help me phrase this more politely for a work message?",
  detectedLanguage: "English",
  targetLabel: "TRANSLATION",
  targetText: "Ban co the giup toi dien dat cau nay lich su hon cho mot tin nhan cong viec duoc khong?",
  targetLanguage: "Vietnamese",
  notes: [
    "Keeps a respectful tone suitable for workplace chat.",
    "Preserves the user's intent without sounding too formal.",
  ],
  alternatives: [
    "Could you make this sound more professional?",
    "Can you rewrite this in a softer tone?",
    "Help me say this more naturally.",
  ],
};

export const aiFeedback = {
  title: "AI Feedback Snapshot",
  subtitle:
    "Your delivery is clear and understandable. The next improvement comes from smoother endings and more confident rhythm.",
  scores: [
    { id: "pronunciation", label: "Pronunciation", value: "88%" },
    { id: "fluency", label: "Fluency", value: "81%" },
    { id: "grammar", label: "Grammar", value: "92%" },
  ],
  wins: [
    "Strong vowel clarity on the first phrase.",
    "Natural sentence pacing through the middle.",
  ],
  nextSteps: [
    "Hold the final consonant a little longer in 'botanique'.",
    "Pause slightly less between the article and noun.",
    "Repeat once at a slower speed, then once naturally.",
  ],
};

export const quizOverview = {
  module: "LEXICON MODULE",
  title: "Advanced Verb Mastery",
  items: [
    {
      label: "10 Questions",
      caption: "Multiple Choice",
      icon: "checkbox-marked-circle-outline" as IconName,
    },
    { label: "3 Minutes", caption: "Timed Session", icon: "timer-outline" as IconName },
  ],
  description:
    "Test your comprehension of nuanced academic verbs. This session focuses on context clues and synonym selection from our recent editorial reading series.",
  rewards: ["+150 XP Mastery Reward", "Precision Badge Eligibility"],
  footnote: "Required score for passing: 70%",
};

export const grammarModules = [
  {
    id: "articles",
    title: "Articles",
    subtitle: "A/AN • THE",
    icon: "alpha-a-box-outline" as IconName,
    route: "/practice/quiz-ready" as Href,
  },
  {
    id: "prepositions",
    title: "Prepositions",
    subtitle: "Place, time & direction",
    icon: "map-marker-path" as IconName,
    route: "/practice/writing-prompt" as Href,
  },
  {
    id: "tenses",
    title: "Tenses",
    subtitle: "Master timelines & aspects",
    icon: "timeline-clock-outline" as IconName,
    route: "/practice/quiz" as Href,
  },
];

export const listeningSeries = {
  heading: "Audio Paths",
  eyebrow: "LISTENING SERIES",
  current: {
    title: "Modern Marketplace",
    subtitle: "Conversational nuances in commerce.",
    meta: ["12:40", "Intermediate"],
    route: "/practice/listening-question" as Href,
  },
  items: [
    { id: "botanical", title: "Botanical Terms", meta: ["8:15", "Beginner"] },
    { id: "city", title: "City Orchestration", meta: ["15:50", "Advanced"] },
    { id: "etiquette", title: "Evening Etiquette", meta: ["10:20", "Intermediate"] },
  ],
};

export const listeningQuestion = {
  title: "Listen & Identify",
  subtitle: "Choose the phrase that matches the audio clip accurately.",
  options: [
    {
      id: "A",
      phrase: "Le vent souffle fort",
      translation: "The wind is blowing hard",
    },
    {
      id: "B",
      phrase: "Le soleil se lève",
      translation: "The sun is rising",
      correct: true,
    },
    {
      id: "C",
      phrase: "La pluie tombe doucement",
      translation: "The rain falls softly",
    },
  ],
};

export const writingPrompt = {
  eyebrow: "THE DAILY REFLECTION",
  title: "Describe your day.",
  cta: "Start writing",
};

export const speakingIntro = {
  title: "Find Your Voice.",
  subtitle: "Master the art of natural conversation with our adaptive acoustic feedback.",
  goal: "15 Min Daily Fluency",
};

export const speakingRecording = {
  eyebrow: "PRONUNCIATION PRACTICE",
  phrase: "Le jardin botanique",
  phonetic: "/lə ʒaʁ.dɛ̃ bɔ.ta.nik/",
  timer: "00:04",
  status: "Listening to your voice...",
};

export const profile = {
  name: "Julian Thorne",
  specialty: "Advanced Botany & Latin",
  xp: "12.4k",
  streak: 42,
};

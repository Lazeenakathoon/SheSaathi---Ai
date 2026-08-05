import { CategoryInfo } from '../types';

export const CATEGORIES: CategoryInfo[] = [
  {
    id: 'relationship',
    title: 'Relationship',
    subtitle: 'Heartbreak, distance, communication, boundary doubts',
    icon: 'Heart',
    color: 'text-rose-600',
    bgGradient: 'from-rose-50 to-pink-50 dark:from-rose-950/30 dark:to-pink-950/20',
    borderColor: 'border-rose-200 dark:border-rose-800/40',
    badgeColor: 'bg-rose-100 text-rose-700 dark:bg-rose-900/50 dark:text-rose-300',
    starters: [
      "I'm confused about my relationship.",
      "My partner has been distant lately and I don't know why.",
      "How do I set healthy boundaries without causing a fight?",
      "I feel like I'm giving way more than I'm receiving.",
    ]
  },
  {
    id: 'feeling_low',
    title: 'Feeling Low',
    subtitle: 'Loneliness, stress, heartbreak, emotional fatigue',
    icon: 'Sparkles',
    color: 'text-amber-600',
    bgGradient: 'from-amber-50 to-orange-50 dark:from-amber-950/30 dark:to-orange-950/20',
    borderColor: 'border-amber-200 dark:border-amber-800/40',
    badgeColor: 'bg-amber-100 text-amber-700 dark:bg-amber-900/50 dark:text-amber-300',
    starters: [
      "I've been feeling really low and overwhelmed lately.",
      "I feel lonely even when I'm surrounded by people.",
      "Everything feels heavy right now, I just need a gentle chat.",
      "I keep doubting myself and my decisions.",
    ]
  },
  {
    id: 'family',
    title: 'Family',
    subtitle: 'Expectations, marriage pressure, conflict, boundaries',
    icon: 'Users',
    color: 'text-purple-600',
    bgGradient: 'from-purple-50 to-indigo-50 dark:from-purple-950/30 dark:to-indigo-950/20',
    borderColor: 'border-purple-200 dark:border-purple-800/40',
    badgeColor: 'bg-purple-100 text-purple-700 dark:bg-purple-900/50 dark:text-purple-300',
    starters: [
      "My family doesn't understand what I'm going through.",
      "I'm facing constant pressure regarding marriage and career.",
      "How do I deal with overly controlling family expectations?",
      "There is a lot of tension at home right now.",
    ]
  },
  {
    id: 'career',
    title: 'Career & Study',
    subtitle: 'Confusion, job pressure, exams, financial independence',
    icon: 'GraduationCap',
    color: 'text-teal-600',
    bgGradient: 'from-teal-50 to-emerald-50 dark:from-teal-950/30 dark:to-emerald-950/20',
    borderColor: 'border-teal-200 dark:border-teal-800/40',
    badgeColor: 'bg-teal-100 text-teal-700 dark:bg-teal-900/50 dark:text-teal-300',
    starters: [
      "I'm confused about my career direction.",
      "I feel burnt out from exam stress and expectations.",
      "I want to become financially independent but don't know where to start.",
      "I lost my confidence after a failure.",
    ]
  },
  {
    id: 'workplace',
    title: 'Workplace',
    subtitle: 'Bullying, unfairness, pressure, harassment, burnout',
    icon: 'Briefcase',
    color: 'text-blue-600',
    bgGradient: 'from-blue-50 to-cyan-50 dark:from-blue-950/30 dark:to-cyan-950/20',
    borderColor: 'border-blue-200 dark:border-blue-800/40',
    badgeColor: 'bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300',
    starters: [
      "I'm experiencing a difficult situation at work.",
      "My boss or coworker is making me feel uncomfortable.",
      "How do I advocate for myself in meetings without being labelled aggressive?",
      "I feel underappreciated and overworked.",
    ]
  },
  {
    id: 'safety',
    title: 'Safety Support',
    subtitle: 'Harassment, stalking, unsafe feelings, crisis guidance',
    icon: 'Shield',
    color: 'text-rose-700',
    bgGradient: 'from-red-50 to-rose-50 dark:from-red-950/40 dark:to-rose-950/30',
    borderColor: 'border-red-300 dark:border-red-800/50',
    badgeColor: 'bg-red-100 text-red-800 dark:bg-red-900/60 dark:text-red-200',
    starters: [
      "I don't feel safe in my current environment.",
      "Someone is harassing or stalking me online or offline.",
      "What steps should I take if I'm facing domestic or personal threats?",
      "I need emergency contacts and safety planning resources.",
    ]
  },
  {
    id: 'just_talk',
    title: 'Just Talk',
    subtitle: 'No advice needed — just a warm space to share your day',
    icon: 'MessageCircle',
    color: 'text-pink-600',
    bgGradient: 'from-pink-50 to-rose-50 dark:from-pink-950/30 dark:to-rose-950/20',
    borderColor: 'border-pink-200 dark:border-pink-800/40',
    badgeColor: 'bg-pink-100 text-pink-700 dark:bg-pink-900/50 dark:text-pink-300',
    starters: [
      "I just want someone to listen to my day.",
      "Can we just chat about random things? I had a weird day.",
      "I don't need solutions, just want to express how I feel.",
      "Tell me something encouraging today ❤️",
    ]
  }
];

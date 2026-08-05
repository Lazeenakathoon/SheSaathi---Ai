export type ConversationMode = 'listen' | 'solve';

export type LanguageCode = 
  | 'English' 
  | 'Hindi' 
  | 'Hinglish' 
  | 'Bengali' 
  | 'Marathi' 
  | 'Tamil' 
  | 'Telugu' 
  | 'Gujarati' 
  | 'Punjabi';

export type CategoryId = 
  | 'relationship' 
  | 'feeling_low' 
  | 'family' 
  | 'career' 
  | 'workplace' 
  | 'safety' 
  | 'just_talk';

export interface CategoryInfo {
  id: CategoryId;
  title: string;
  subtitle: string;
  icon: string;
  color: string;
  bgGradient: string;
  borderColor: string;
  badgeColor: string;
  starters: string[];
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  category?: CategoryId;
  mode?: ConversationMode;
  suggestedScript?: string;
  isSafetyWarning?: boolean;
}

export interface SafetyResource {
  country: string;
  countryCode: string;
  resources: {
    name: string;
    phone: string;
    description: string;
    availableHours: string;
    type: 'emergency' | 'domestic_violence' | 'mental_health' | 'cyber_safety';
  }[];
}

export interface SavedSession {
  id: string;
  title: string;
  date: string;
  messages: ChatMessage[];
  category: CategoryId;
}

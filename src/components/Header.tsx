import React from 'react';
import { Shield, Sparkles, HeartHandshake, Settings, RotateCcw, Languages, Lock } from 'lucide-react';
import { ConversationMode, LanguageCode } from '../types';

interface HeaderProps {
  mode: ConversationMode;
  onModeChange: (newMode: ConversationMode) => void;
  language: LanguageCode;
  onLanguageChange: (lang: LanguageCode) => void;
  onOpenSafetyModal: () => void;
  onOpenPrivacyModal: () => void;
  onResetChat: () => void;
  hasMessages: boolean;
  onNavigateHome: () => void;
}

const LANGUAGES: { label: string; code: LanguageCode }[] = [
  { label: 'English', code: 'English' },
  { label: 'Hindi (हिंदी)', code: 'Hindi' },
  { label: 'Hinglish', code: 'Hinglish' },
  { label: 'Bengali (বাংলা)', code: 'Bengali' },
  { label: 'Marathi (मराठी)', code: 'Marathi' },
  { label: 'Tamil (தமிழ்)', code: 'Tamil' },
  { label: 'Telugu (తెలుగు)', code: 'Telugu' },
  { label: 'Gujarati (ગુજરાતી)', code: 'Gujarati' },
  { label: 'Punjabi (ਪੰਜਾਬੀ)', code: 'Punjabi' },
];

export const Header: React.FC<HeaderProps> = ({
  mode,
  onModeChange,
  language,
  onLanguageChange,
  onOpenSafetyModal,
  onOpenPrivacyModal,
  onResetChat,
  hasMessages,
  onNavigateHome,
}) => {
  return (
    <header className="sticky top-0 z-30 bg-white/40 dark:bg-zinc-950/40 backdrop-blur-xl border-b border-white/60 dark:border-zinc-800/50 px-4 py-3 transition-all shadow-xs">
      <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-3">
        {/* Brand Logo & Name */}
        <button
          onClick={onNavigateHome}
          id="brand-logo-button"
          className="flex items-center gap-2.5 text-left group focus:outline-none focus:ring-2 focus:ring-rose-400 rounded-2xl p-1 transition-transform active:scale-95 cursor-pointer"
        >
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-rose-400 via-pink-400 to-amber-300 p-0.5 shadow-sm shadow-rose-300/40 dark:shadow-none flex items-center justify-center">
            <div className="w-full h-full rounded-full bg-white/90 dark:bg-zinc-900 flex items-center justify-center text-lg">
              🌸
            </div>
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-serif font-bold text-lg text-rose-950 dark:text-rose-100 tracking-tight group-hover:text-rose-600 dark:group-hover:text-rose-300 transition-colors">
                SheSaathi <span className="text-rose-600 font-sans text-[10px] font-bold uppercase tracking-wider bg-rose-100/80 dark:bg-rose-950/80 border border-rose-200/60 px-1.5 py-0.5 rounded-full">AI</span>
              </span>
            </div>
            <p className="text-xs text-rose-800/80 dark:text-rose-300/70 hidden sm:block">
              A safe space to talk & grow
            </p>
          </div>
        </button>

        {/* Center: Mode Switcher Toggle */}
        <div className="flex items-center bg-white/60 dark:bg-zinc-900/60 p-1 rounded-full border border-white/80 dark:border-zinc-800 shadow-inner backdrop-blur-md">
          <button
            id="mode-listen-button"
            onClick={() => onModeChange('listen')}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
              mode === 'listen'
                ? 'bg-rose-600 text-white shadow-xs font-semibold'
                : 'text-zinc-700 dark:text-zinc-300 hover:text-rose-700 dark:hover:text-rose-300'
            }`}
            title="AI listens and validates without giving unasked advice"
          >
            <HeartHandshake className="w-3.5 h-3.5" />
            <span>🫂 Just Listen</span>
          </button>
          <button
            id="mode-solve-button"
            onClick={() => onModeChange('solve')}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
              mode === 'solve'
                ? 'bg-rose-600 text-white shadow-xs font-semibold'
                : 'text-zinc-700 dark:text-zinc-300 hover:text-rose-700 dark:hover:text-rose-300'
            }`}
            title="AI provides gentle suggestions and next step guidance"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            <span>💡 Help Me Solve</span>
          </button>
        </div>

        {/* Right Actions: Language, Safety, Privacy, Reset */}
        <div className="flex items-center gap-2">
          {/* Language Selector */}
          <div className="relative flex items-center">
            <Languages className="w-3.5 h-3.5 absolute left-2.5 text-rose-600 pointer-events-none" />
            <select
              id="language-select"
              value={language}
              onChange={(e) => onLanguageChange(e.target.value as LanguageCode)}
              className="pl-7 pr-3 py-1.5 bg-white/70 dark:bg-zinc-900/70 backdrop-blur-md text-xs font-medium text-rose-950 dark:text-rose-100 rounded-xl border border-white/80 dark:border-zinc-800 focus:outline-none focus:ring-2 focus:ring-rose-400 cursor-pointer shadow-xs"
            >
              {LANGUAGES.map((lang) => (
                <option key={lang.code} value={lang.code}>
                  {lang.label}
                </option>
              ))}
            </select>
          </div>

          {/* Safety Button */}
          <button
            id="header-safety-button"
            onClick={onOpenSafetyModal}
            className="flex items-center gap-1 px-3 py-1.5 bg-rose-100/80 dark:bg-rose-950/60 hover:bg-rose-200/80 dark:hover:bg-rose-900 text-rose-900 dark:text-rose-200 text-xs font-semibold rounded-xl border border-rose-200/80 dark:border-rose-800 transition-colors shadow-xs cursor-pointer"
            title="Access safety check and emergency hotlines"
          >
            <Shield className="w-3.5 h-3.5 text-rose-600 dark:text-rose-400" />
            <span className="hidden md:inline">Safety</span>
          </button>

          {/* Privacy & Settings */}
          <button
            id="header-privacy-button"
            onClick={onOpenPrivacyModal}
            className="p-1.5 text-rose-800 dark:text-rose-300 hover:bg-white/60 dark:hover:bg-zinc-800 rounded-xl transition-colors cursor-pointer"
            title="Privacy badge & settings"
          >
            <Lock className="w-4 h-4" />
          </button>

          {/* New Chat Reset Button */}
          {hasMessages && (
            <button
              id="header-reset-button"
              onClick={onResetChat}
              className="p-1.5 text-rose-800 dark:text-rose-300 hover:bg-white/60 dark:hover:bg-zinc-800 rounded-xl transition-colors cursor-pointer"
              title="Start a new chat session"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </header>
  );
};

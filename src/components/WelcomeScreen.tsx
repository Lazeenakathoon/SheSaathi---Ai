import React from 'react';
import { CATEGORIES } from '../data/categories';
import { CategoryCard } from './CategoryCard';
import { CategoryInfo, ConversationMode } from '../types';
import { Shield, Sparkles, HeartHandshake, Lock, ArrowRight, Heart } from 'lucide-react';

interface WelcomeScreenProps {
  onStartChat: (starter?: string, category?: CategoryInfo) => void;
  onOpenSafetyModal: () => void;
  mode: ConversationMode;
  onModeChange: (mode: ConversationMode) => void;
}

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({
  onStartChat,
  onOpenSafetyModal,
  mode,
  onModeChange,
}) => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8 flex flex-col items-center">
      {/* Hero Welcome Card with Frosted Glass Panel */}
      <div className="w-full text-center glass-panel rounded-3xl p-8 md:p-12 relative overflow-hidden shadow-xl border border-white/70 dark:border-zinc-800">
        {/* Subtle Decorative Ambient Blurs */}
        <div className="absolute top-0 left-10 w-32 h-32 bg-rose-200/40 dark:bg-rose-900/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-10 w-36 h-36 bg-amber-200/40 dark:bg-amber-900/20 rounded-full blur-3xl pointer-events-none" />

        <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/70 dark:bg-rose-950/80 border border-white/80 dark:border-rose-800/60 rounded-full text-xs font-bold text-rose-900 dark:text-rose-200 mb-6 shadow-xs backdrop-blur-md">
          <Heart className="w-3.5 h-3.5 text-rose-600 fill-rose-500 animate-pulse" />
          <span>A safe AI companion for women</span>
        </div>

        <h1 className="font-serif text-3xl sm:text-5xl font-bold text-zinc-900 dark:text-zinc-50 tracking-tight leading-tight">
          🌸 SheSaathi AI
        </h1>

        <p className="font-serif italic text-lg sm:text-xl text-rose-800 dark:text-rose-300 mt-2 font-medium">
          "Your safe space to talk."
        </p>

        <p className="text-sm sm:text-base text-zinc-700 dark:text-zinc-300 max-w-xl mx-auto mt-3 leading-relaxed">
          Talk freely. Feel heard. Find your next step without judgment.
          You don't have to figure everything out alone. ❤️
        </p>

        {/* Mode Selector Pill on Hero */}
        <div className="mt-6 inline-flex flex-wrap items-center justify-center gap-2 p-1.5 bg-white/60 dark:bg-zinc-900/60 rounded-2xl border border-white/80 dark:border-zinc-800 shadow-xs backdrop-blur-md">
          <button
            id="hero-mode-listen"
            onClick={() => onModeChange('listen')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all cursor-pointer ${
              mode === 'listen'
                ? 'bg-rose-600 text-white shadow-xs font-semibold'
                : 'text-zinc-700 dark:text-zinc-300 hover:text-rose-700 dark:hover:text-rose-300'
            }`}
          >
            <HeartHandshake className="w-4 h-4" />
            <span>🫂 Just Listen Mode</span>
          </button>

          <button
            id="hero-mode-solve"
            onClick={() => onModeChange('solve')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all cursor-pointer ${
              mode === 'solve'
                ? 'bg-rose-600 text-white shadow-xs font-semibold'
                : 'text-zinc-700 dark:text-zinc-300 hover:text-rose-700 dark:hover:text-rose-300'
            }`}
          >
            <Sparkles className="w-4 h-4 text-amber-300" />
            <span>💡 Help Me Solve Mode</span>
          </button>
        </div>

        {/* Start Talking Button */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            id="start-talking-main-button"
            onClick={() => onStartChat("Hi ❤️ I'm reaching out because I need someone to talk to.")}
            className="w-full sm:w-auto px-8 py-3.5 bg-rose-600 hover:bg-rose-700 text-white font-semibold text-base rounded-2xl shadow-lg shadow-rose-500/25 active:scale-95 transition-all flex items-center justify-center gap-2.5 cursor-pointer"
          >
            <span>Start Talking</span>
            <ArrowRight className="w-5 h-5" />
          </button>

          <button
            id="start-talking-safety-button"
            onClick={onOpenSafetyModal}
            className="w-full sm:w-auto px-6 py-3.5 bg-white/80 dark:bg-zinc-900/80 hover:bg-white dark:hover:bg-rose-950/40 text-rose-900 dark:text-rose-200 font-semibold text-sm rounded-2xl border border-white dark:border-rose-900 transition-all flex items-center justify-center gap-2 cursor-pointer shadow-xs backdrop-blur-md"
          >
            <Shield className="w-4 h-4 text-rose-600 dark:text-rose-400" />
            <span>Emergency & Safety Check</span>
          </button>
        </div>
      </div>

      {/* Safety Banner Check */}
      <div className="w-full mt-6 glass-card rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left shadow-xs border-red-200/60 dark:border-red-900/40">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-red-100/90 dark:bg-red-900/50 text-red-700 dark:text-red-300 shadow-xs">
            <Shield className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-rose-900 dark:text-rose-300">
              🛡️ Safety Check
            </h4>
            <p className="text-xs text-zinc-700 dark:text-rose-200 mt-0.5 font-medium">
              Do you feel safe right now? If you are facing harassment or danger, access verified support options.
            </p>
          </div>
        </div>

        <button
          id="safety-banner-check-button"
          onClick={onOpenSafetyModal}
          className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white text-xs font-bold rounded-xl transition-colors whitespace-nowrap shadow-xs cursor-pointer"
        >
          Access Safety Resources
        </button>
      </div>

      {/* Conversation Categories Header */}
      <div className="w-full mt-10 text-center sm:text-left">
        <h2 className="font-serif text-2xl font-bold text-zinc-900 dark:text-zinc-100">
          What would you like to talk about?
        </h2>
        <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1">
          Select a category to begin with gentle guidance or pick a quick starter prompt.
        </p>
      </div>

      {/* Grid of Categories */}
      <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-5">
        {CATEGORIES.map((cat) => (
          <CategoryCard
            key={cat.id}
            category={cat}
            onSelectCategory={(selectedCat, starter) => onStartChat(starter, selectedCat)}
          />
        ))}
      </div>

      {/* Trust & Privacy Footer Banner */}
      <div className="w-full mt-10 text-center py-6 px-4 border-t border-white/60 dark:border-zinc-800 text-xs text-zinc-600 dark:text-zinc-400 flex flex-col items-center gap-2">
        <div className="flex items-center gap-1.5 text-rose-800 dark:text-rose-300 font-semibold">
          <Lock className="w-3.5 h-3.5" />
          <span>Private & Safe Environment</span>
        </div>
        <p className="max-w-md">
          SheSaathi AI is an empathetic conversational companion. It is not a substitute for professional mental health, legal, or medical services.
        </p>
      </div>
    </div>
  );
};

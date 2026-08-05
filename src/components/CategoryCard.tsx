import React from 'react';
import { Heart, Sparkles, Users, GraduationCap, Briefcase, Shield, MessageCircle } from 'lucide-react';
import { CategoryInfo } from '../types';

interface CategoryCardProps {
  category: CategoryInfo;
  onSelectCategory: (category: CategoryInfo, starter?: string) => void;
}

const ICON_MAP: Record<string, React.ElementType> = {
  Heart,
  Sparkles,
  Users,
  GraduationCap,
  Briefcase,
  Shield,
  MessageCircle,
};

export const CategoryCard: React.FC<CategoryCardProps> = ({ category, onSelectCategory }) => {
  const IconComponent = ICON_MAP[category.icon] || MessageCircle;

  return (
    <div
      className="group relative flex flex-col justify-between p-5 rounded-2xl glass-card hover:bg-white/70 dark:hover:bg-zinc-800/70 border border-white/70 dark:border-zinc-800 shadow-sm hover:shadow-md transition-all duration-200"
    >
      <div>
        <div className="flex items-center justify-between mb-3">
          <div className={`p-2.5 rounded-xl bg-white/80 dark:bg-zinc-900/80 shadow-xs ${category.color} backdrop-blur-md border border-white/80 dark:border-zinc-800`}>
            <IconComponent className="w-5 h-5" />
          </div>
          <span className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full ${category.badgeColor} backdrop-blur-md`}>
            {category.title}
          </span>
        </div>

        <h3 className="font-serif font-bold text-base text-zinc-900 dark:text-zinc-100 group-hover:text-rose-700 dark:group-hover:text-rose-300 transition-colors">
          {category.title}
        </h3>
        <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1 line-clamp-2 leading-relaxed">
          {category.subtitle}
        </p>
      </div>

      <div className="mt-4 pt-3 border-t border-white/60 dark:border-zinc-800/80 flex flex-col gap-1.5">
        <span className="text-[10px] uppercase tracking-wider font-bold text-rose-800/70 dark:text-rose-300/70">
          Quick conversation starters:
        </span>
        {category.starters.slice(0, 2).map((starter, idx) => (
          <button
            key={idx}
            id={`category-${category.id}-starter-${idx}`}
            onClick={() => onSelectCategory(category, starter)}
            className="text-left text-xs font-medium text-rose-950 dark:text-rose-100 bg-white/70 dark:bg-zinc-900/70 hover:bg-rose-100 dark:hover:bg-rose-950/80 px-3 py-1.5 rounded-xl border border-white/80 dark:border-zinc-800 transition-colors line-clamp-1 cursor-pointer shadow-2xs"
          >
            "{starter}"
          </button>
        ))}
      </div>
    </div>
  );
};

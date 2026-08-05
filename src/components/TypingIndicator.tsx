import React from 'react';

export const TypingIndicator: React.FC = () => {
  return (
    <div className="flex items-center gap-2.5 my-3 p-3 sm:p-4 rounded-2xl bg-white dark:bg-zinc-900 border border-rose-100 dark:border-zinc-800 max-w-xs shadow-xs">
      <div className="w-6 h-6 rounded-full bg-rose-200 dark:bg-rose-950 text-rose-700 dark:text-rose-300 flex items-center justify-center text-xs font-semibold">
        🌸
      </div>
      <div className="flex flex-col gap-0.5">
        <span className="text-xs font-medium text-rose-950 dark:text-rose-200">
          SheSaathi is thinking & listening...
        </span>
        <div className="flex items-center gap-1.5 mt-1">
          <span className="w-2 h-2 rounded-full bg-rose-400 animate-bounce" style={{ animationDelay: '0ms' }} />
          <span className="w-2 h-2 rounded-full bg-rose-400 animate-bounce" style={{ animationDelay: '150ms' }} />
          <span className="w-2 h-2 rounded-full bg-rose-400 animate-bounce" style={{ animationDelay: '300ms' }} />
        </div>
      </div>
    </div>
  );
};

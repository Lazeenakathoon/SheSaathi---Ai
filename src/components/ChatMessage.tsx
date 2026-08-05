import React, { useState } from 'react';
import { Volume2, VolumeX, Copy, Check, Heart, Sparkles, MessageSquare, ShieldAlert } from 'lucide-react';
import { ChatMessage as ChatMessageType } from '../types';

interface ChatMessageProps {
  message: ChatMessageType;
  onGenerateScript?: (content: string) => void;
}

export const ChatMessage: React.FC<ChatMessageProps> = ({ message, onGenerateScript }) => {
  const [copied, setCopied] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  const isUser = message.role === 'user';

  const handleCopy = () => {
    navigator.clipboard.writeText(message.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSpeech = () => {
    if ('speechSynthesis' in window) {
      if (isPlaying) {
        window.speechSynthesis.cancel();
        setIsPlaying(false);
      } else {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(message.content);
        utterance.rate = 0.95;
        utterance.pitch = 1.0;
        utterance.onend = () => setIsPlaying(false);
        utterance.onerror = () => setIsPlaying(false);
        setIsPlaying(true);
        window.speechSynthesis.speak(utterance);
      }
    }
  };

  return (
    <div
      className={`flex flex-col gap-1 my-3.5 max-w-3xl ${
        isUser ? 'ml-auto items-end' : 'mr-auto items-start'
      }`}
    >
      {/* Sender Header info */}
      <div className="flex items-center gap-1.5 px-1 text-[11px] text-zinc-500 dark:text-zinc-400 font-medium">
        {!isUser ? (
          <>
            <span className="w-5 h-5 rounded-full bg-rose-200 dark:bg-rose-950 text-rose-700 dark:text-rose-300 flex items-center justify-center text-xs">
              🌸
            </span>
            <span className="font-semibold text-rose-950 dark:text-rose-200">SheSaathi</span>
            {message.mode && (
              <span className="text-[10px] bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300 px-1.5 py-0.2 rounded-full border border-rose-200/50">
                {message.mode === 'listen' ? '🫂 Listening' : '💡 Helping'}
              </span>
            )}
          </>
        ) : (
          <span className="text-zinc-500 dark:text-zinc-400">You</span>
        )}
        <span>•</span>
        <span>{message.timestamp}</span>
      </div>

      {/* Main Message Bubble */}
      <div
        className={`relative group p-4 sm:p-5 rounded-2xl text-sm leading-relaxed shadow-xs transition-all ${
          isUser
            ? 'bg-rose-700 dark:bg-rose-800 text-white rounded-tr-xs shadow-md shadow-rose-900/10 backdrop-blur-md font-medium'
            : message.isSafetyWarning
            ? 'bg-red-50/90 dark:bg-red-950/60 backdrop-blur-md text-red-950 dark:text-red-100 border border-red-200 dark:border-red-900 rounded-tl-xs'
            : 'bg-white/75 dark:bg-zinc-900/75 backdrop-blur-md text-zinc-900 dark:text-zinc-100 border border-white/80 dark:border-zinc-800/80 rounded-tl-xs shadow-xs'
        }`}
      >
        {/* Safety Warning Header Banner if applicable */}
        {message.isSafetyWarning && (
          <div className="flex items-center gap-2 mb-2 pb-2 border-b border-red-200 dark:border-red-800 text-xs font-semibold text-red-700 dark:text-red-300">
            <ShieldAlert className="w-4 h-4 text-red-600" />
            <span>Safety Guidance Notice</span>
          </div>
        )}

        {/* Message Content formatted with line breaks */}
        <div className="whitespace-pre-wrap font-sans text-sm sm:text-base">
          {message.content}
        </div>

        {/* Action Controls for AI Messages */}
        {!isUser && (
          <div className="mt-3 pt-2 border-t border-rose-100/60 dark:border-zinc-800/60 flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-1.5 text-zinc-500 dark:text-zinc-400">
              {/* Read Aloud */}
              <button
                onClick={handleSpeech}
                className="flex items-center gap-1 px-2 py-1 rounded-md hover:bg-rose-50 dark:hover:bg-zinc-800 transition-colors text-[11px]"
                title={isPlaying ? 'Stop reading' : 'Read message aloud'}
              >
                {isPlaying ? (
                  <>
                    <VolumeX className="w-3.5 h-3.5 text-rose-500 animate-pulse" />
                    <span className="text-rose-600 font-medium">Stop</span>
                  </>
                ) : (
                  <>
                    <Volume2 className="w-3.5 h-3.5 text-rose-600 dark:text-rose-400" />
                    <span>Listen</span>
                  </>
                )}
              </button>

              {/* Copy Button */}
              <button
                onClick={handleCopy}
                className="flex items-center gap-1 px-2 py-1 rounded-md hover:bg-rose-50 dark:hover:bg-zinc-800 transition-colors text-[11px]"
                title="Copy message"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    <span className="text-emerald-600 font-medium">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-zinc-500 dark:text-zinc-400" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            {/* Script Generator trigger */}
            {onGenerateScript && (
              <button
                onClick={() => onGenerateScript(message.content)}
                className="flex items-center gap-1 px-2.5 py-1 bg-rose-50 dark:bg-rose-950/60 hover:bg-rose-100 dark:hover:bg-rose-900/80 text-rose-700 dark:text-rose-300 text-[11px] font-medium rounded-md border border-rose-200/60 dark:border-rose-800/50 transition-colors"
                title="Generate a message template you can send"
              >
                <Sparkles className="w-3 h-3 text-rose-500" />
                <span>Help Me Say It 💬</span>
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

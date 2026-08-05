import React, { useState } from 'react';
import { X, Sparkles, Copy, Check, MessageSquare, Send } from 'lucide-react';
import { LanguageCode } from '../types';

interface ScriptGeneratorModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialContext: string;
  language: LanguageCode;
}

export const ScriptGeneratorModal: React.FC<ScriptGeneratorModalProps> = ({
  isOpen,
  onClose,
  initialContext,
  language,
}) => {
  const [topic, setTopic] = useState('Setting a boundaries in a relationship');
  const [customContext, setCustomContext] = useState(initialContext || '');
  const [generatedScript, setGeneratedScript] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handleGenerate = async () => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/suggest-script', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topic,
          context: customContext || 'User wants to express their feeling gently and clearly.',
          language,
        }),
      });
      const data = await res.json();
      if (data.script) {
        setGeneratedScript(data.script);
      } else {
        setGeneratedScript('Unable to generate script. Please try again.');
      }
    } catch (err) {
      console.error(err);
      setGeneratedScript('Network error. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = () => {
    if (!generatedScript) return;
    navigator.clipboard.writeText(generatedScript);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/60 backdrop-blur-md animate-fade-in">
      <div className="glass-panel bg-white/85 dark:bg-zinc-900/90 border border-white/80 dark:border-rose-900/60 w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="bg-gradient-to-r from-amber-500 via-rose-500 to-pink-500 p-5 text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Sparkles className="w-5 h-5" />
            <h2 className="font-serif font-bold text-lg">Help Me Say It 💬</h2>
          </div>
          <button
            id="close-script-modal-button"
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-white/20 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto space-y-4 text-sm">
          <p className="text-xs text-zinc-600 dark:text-zinc-400">
            Generate gentle, respectful message templates to send or speak when dealing with tricky relationship, family, or workplace situations.
          </p>

          <div>
            <label className="block text-xs font-bold text-zinc-800 dark:text-zinc-200 mb-1">
              Conversation Situation / Topic:
            </label>
            <input
              id="script-topic-input"
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="e.g., Telling my partner I need space, or talking to my boss about burnout"
              className="w-full px-3 py-2 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl text-xs text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-rose-400"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-zinc-800 dark:text-zinc-200 mb-1">
              Additional Details / Context:
            </label>
            <textarea
              id="script-context-input"
              rows={3}
              value={customContext}
              onChange={(e) => setCustomContext(e.target.value)}
              placeholder="What specifically happened and how do you want to sound?"
              className="w-full px-3 py-2 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl text-xs text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-rose-400 resize-none"
            />
          </div>

          <button
            id="generate-script-submit-button"
            onClick={handleGenerate}
            disabled={isLoading}
            className="w-full py-2.5 bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white font-semibold text-xs rounded-xl shadow-xs transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            {isLoading ? (
              <span>Crafting gentle script templates...</span>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span>Generate Communication Templates</span>
              </>
            )}
          </button>

          {/* Generated Result */}
          {generatedScript && (
            <div className="mt-4 p-4 bg-rose-50 dark:bg-zinc-800/80 border border-rose-200 dark:border-zinc-700 rounded-2xl animate-fade-in">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-rose-900 dark:text-rose-200 flex items-center gap-1.5">
                  <MessageSquare className="w-3.5 h-3.5 text-rose-500" />
                  <span>Suggested Templates:</span>
                </span>
                <button
                  id="copy-generated-script-button"
                  onClick={handleCopy}
                  className="px-2.5 py-1 bg-white dark:bg-zinc-700 text-xs font-medium rounded-lg border border-rose-200 dark:border-zinc-600 flex items-center gap-1 text-rose-800 dark:text-rose-200 hover:bg-rose-100 transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span className="text-emerald-600 font-bold">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-rose-600" />
                      <span>Copy All</span>
                    </>
                  )}
                </button>
              </div>

              <div className="whitespace-pre-wrap font-sans text-xs text-zinc-800 dark:text-zinc-200 leading-relaxed bg-white/80 dark:bg-zinc-900 p-3 rounded-xl border border-rose-100 dark:border-zinc-800">
                {generatedScript}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 bg-zinc-50 dark:bg-zinc-950 border-t border-zinc-200 dark:border-zinc-800 flex justify-end">
          <button
            id="close-script-generator-button"
            onClick={onClose}
            className="px-4 py-2 bg-zinc-200 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 text-xs font-semibold rounded-xl hover:bg-zinc-300 transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

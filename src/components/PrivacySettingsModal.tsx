import React, { useState } from 'react';
import { X, Lock, ShieldCheck, Trash2, Download, Save, Check } from 'lucide-react';
import { ChatMessage, LanguageCode } from '../types';

interface PrivacySettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: LanguageCode;
  onLanguageChange: (lang: LanguageCode) => void;
  messages: ChatMessage[];
  onClearChat: () => void;
}

export const PrivacySettingsModal: React.FC<PrivacySettingsModalProps> = ({
  isOpen,
  onClose,
  language,
  onLanguageChange,
  messages,
  onClearChat,
}) => {
  const [downloaded, setDownloaded] = useState(false);

  if (!isOpen) return null;

  const handleDownloadTranscript = () => {
    if (messages.length === 0) return;
    const textContent = messages
      .map(
        (m) =>
          `[${m.timestamp}] ${m.role === 'user' ? 'You' : 'SheSaathi AI'}:\n${m.content}\n`
      )
      .join('\n----------------------------------------\n\n');

    const blob = new Blob([textContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `shesaathi-transcript-${new Date().toISOString().slice(0, 10)}.txt`;
    link.click();
    URL.revokeObjectURL(url);

    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/60 backdrop-blur-md animate-fade-in">
      <div className="glass-panel bg-white/85 dark:bg-zinc-900/90 border border-white/80 dark:border-rose-900/60 w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="bg-gradient-to-r from-rose-500 to-pink-600 p-5 text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Lock className="w-5 h-5" />
            <h2 className="font-serif font-bold text-lg">Privacy & Session Settings</h2>
          </div>
          <button
            id="close-privacy-modal-button"
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-white/20 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto space-y-5 text-sm">
          {/* Privacy Pledge Card */}
          <div className="p-4 bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900 rounded-2xl flex items-start gap-3">
            <ShieldCheck className="w-6 h-6 text-rose-600 shrink-0 mt-0.5" />
            <div>
              <h3 className="font-bold text-rose-950 dark:text-rose-200 text-sm">
                Our Privacy Pledge
              </h3>
              <p className="text-xs text-rose-900/80 dark:text-rose-300 mt-1 leading-relaxed">
                SheSaathi AI does not ask for or store passwords, OTPs, financial card PINs, or sensitive identity numbers. Your chat stays in your active browser session.
              </p>
            </div>
          </div>

          {/* Transcript & Data Management */}
          <div>
            <h4 className="font-serif font-bold text-zinc-900 dark:text-zinc-100 mb-2">
              Session Data Management
            </h4>
            <div className="flex flex-col gap-2">
              <button
                id="download-transcript-button"
                onClick={handleDownloadTranscript}
                disabled={messages.length === 0}
                className={`flex items-center justify-between p-3 rounded-xl border text-xs font-semibold transition-all ${
                  messages.length > 0
                    ? 'bg-zinc-50 dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700 hover:border-rose-400 text-zinc-800 dark:text-zinc-200 cursor-pointer'
                    : 'bg-zinc-100 dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 text-zinc-400 cursor-not-allowed'
                }`}
              >
                <div className="flex items-center gap-2">
                  <Download className="w-4 h-4 text-rose-500" />
                  <span>Download Chat Transcript (.txt)</span>
                </div>
                {downloaded ? (
                  <span className="text-emerald-600 font-bold flex items-center gap-1">
                    <Check className="w-3.5 h-3.5" /> Downloaded
                  </span>
                ) : (
                  <span className="text-zinc-400 font-normal">
                    {messages.length} messages
                  </span>
                )}
              </button>

              <button
                id="clear-chat-history-button"
                onClick={() => {
                  if (confirm('Are you sure you want to clear your current conversation?')) {
                    onClearChat();
                    onClose();
                  }
                }}
                disabled={messages.length === 0}
                className={`flex items-center justify-between p-3 rounded-xl border text-xs font-semibold transition-all ${
                  messages.length > 0
                    ? 'bg-red-50 dark:bg-red-950/30 border-red-200 dark:border-red-900 text-red-700 dark:text-red-300 hover:bg-red-100 cursor-pointer'
                    : 'bg-zinc-100 dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 text-zinc-400 cursor-not-allowed'
                }`}
              >
                <div className="flex items-center gap-2">
                  <Trash2 className="w-4 h-4 text-red-500" />
                  <span>Clear Conversation History</span>
                </div>
                <span className="text-[10px] uppercase font-bold text-red-600">
                  Irreversible
                </span>
              </button>
            </div>
          </div>

          {/* Important Disclaimer */}
          <div className="p-3 bg-zinc-50 dark:bg-zinc-800/50 rounded-xl text-xs text-zinc-500 dark:text-zinc-400 space-y-1">
            <p className="font-bold text-zinc-700 dark:text-zinc-300">
              Disclaimer:
            </p>
            <p>
              SheSaathi AI is an empathetic AI companion. It provides emotional support, reflective listening, and practical guidance. It does not provide certified medical diagnoses, legal representation, or emergency dispatch services.
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-zinc-50 dark:bg-zinc-950 border-t border-zinc-200 dark:border-zinc-800 flex justify-end">
          <button
            id="done-privacy-settings-button"
            onClick={onClose}
            className="px-5 py-2 bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold rounded-xl transition-colors shadow-xs"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};

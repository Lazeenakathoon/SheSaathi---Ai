import React, { useState, useRef, useEffect } from 'react';
import { Send, Mic, MicOff, HeartHandshake, Sparkles, Shield, RefreshCw } from 'lucide-react';
import { ConversationMode } from '../types';

interface ChatInputProps {
  onSendMessage: (text: string) => void;
  isLoading: boolean;
  mode: ConversationMode;
  onModeChange: (mode: ConversationMode) => void;
  onOpenSafetyModal: () => void;
  quickStarters?: string[];
}

export const ChatInput: React.FC<ChatInputProps> = ({
  onSendMessage,
  isLoading,
  mode,
  onModeChange,
  onOpenSafetyModal,
  quickStarters = [],
}) => {
  const [input, setInput] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const recognitionRef = useRef<any>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Initialize Speech Recognition if supported
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const SpeechRecognition =
        (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      if (SpeechRecognition) {
        const recognition = new SpeechRecognition();
        recognition.continuous = false;
        recognition.interimResults = false;
        recognition.lang = 'en-US';

        recognition.onresult = (event: any) => {
          const transcript = event.results[0][0].transcript;
          setInput((prev) => (prev ? `${prev} ${transcript}` : transcript));
          setIsRecording(false);
        };

        recognition.onerror = (event: any) => {
          console.error('Speech recognition error:', event.error);
          setIsRecording(false);
        };

        recognition.onend = () => {
          setIsRecording(false);
        };

        recognitionRef.current = recognition;
      }
    }
  }, []);

  const toggleRecording = () => {
    if (!recognitionRef.current) {
      alert('Speech recognition is not supported in this browser. You can type your message!');
      return;
    }

    if (isRecording) {
      recognitionRef.current.stop();
      setIsRecording(false);
    } else {
      try {
        recognitionRef.current.start();
        setIsRecording(true);
      } catch (err) {
        console.error('Failed to start speech recognition:', err);
      }
    }
  };

  const handleSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!input.trim() || isLoading) return;
    onSendMessage(input.trim());
    setInput('');
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const handleTextareaInput = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInput(e.target.value);
    e.target.style.height = 'auto';
    e.target.style.height = `${Math.min(e.target.scrollHeight, 120)}px`;
  };

  return (
    <div className="sticky bottom-0 z-20 bg-gradient-to-t from-white/60 via-white/40 to-transparent dark:from-zinc-950/80 dark:via-zinc-950/40 pb-4 pt-2 px-4 backdrop-blur-md">
      <div className="max-w-3xl mx-auto flex flex-col gap-2">
        {/* Quick Conversation Starters Carousel */}
        {quickStarters.length > 0 && (
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 text-xs">
            <span className="text-[10px] font-bold uppercase tracking-wider text-rose-900/80 dark:text-rose-300/70 whitespace-nowrap">
              Try asking:
            </span>
            {quickStarters.map((starter, idx) => (
              <button
                key={idx}
                id={`chat-starter-${idx}`}
                onClick={() => onSendMessage(starter)}
                disabled={isLoading}
                className="px-3.5 py-1 bg-white/70 dark:bg-zinc-900/70 hover:bg-rose-100 dark:hover:bg-rose-950/80 text-rose-950 dark:text-rose-100 text-xs font-medium rounded-full border border-white/80 dark:border-zinc-800 whitespace-nowrap shadow-2xs backdrop-blur-md transition-all cursor-pointer"
              >
                {starter}
              </button>
            ))}
          </div>
        )}

        {/* Input Bar Container with Frosted Glass */}
        <div className="relative flex flex-col glass-input rounded-3xl border border-white/80 dark:border-zinc-800 shadow-lg focus-within:ring-2 focus-within:ring-rose-400 focus-within:border-transparent transition-all overflow-hidden">
          {/* Mode Indicator bar inside input */}
          <div className="flex items-center justify-between px-4 py-1.5 border-b border-white/60 dark:border-zinc-800/60 bg-white/40 dark:bg-zinc-950/40 text-[11px]">
            <div className="flex items-center gap-1.5 text-rose-950 dark:text-rose-200 font-medium">
              {mode === 'listen' ? (
                <>
                  <HeartHandshake className="w-3.5 h-3.5 text-rose-600" />
                  <span>🫂 <strong>Just Listen Mode</strong> — Focus on listening without unasked advice</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                  <span>💡 <strong>Help Me Solve</strong> — Interactive suggestions & scripts</span>
                </>
              )}
            </div>

            <button
              onClick={() => onModeChange(mode === 'listen' ? 'solve' : 'listen')}
              className="text-[10px] font-bold text-rose-700 dark:text-rose-400 hover:underline cursor-pointer"
            >
              Switch mode
            </button>
          </div>

          {/* Textarea and Action Buttons */}
          <div className="flex items-end gap-2 p-2.5">
            <textarea
              id="chat-message-input"
              ref={textareaRef}
              value={input}
              onChange={handleTextareaInput}
              onKeyDown={handleKeyDown}
              placeholder={
                mode === 'listen'
                  ? "What's on your mind? Take your time..."
                  : "Tell me what's happening or ask for a suggestion..."
              }
              rows={1}
              className="w-full resize-none bg-transparent px-3 py-1 text-sm sm:text-base text-zinc-900 dark:text-zinc-100 focus:outline-none placeholder:text-zinc-500 dark:placeholder:text-zinc-400 max-h-32"
            />

            {/* Mic / Voice Record Button */}
            <button
              id="mic-record-button"
              type="button"
              onClick={toggleRecording}
              className={`p-2.5 rounded-full transition-colors cursor-pointer ${
                isRecording
                  ? 'bg-red-500 text-white animate-pulse'
                  : 'text-rose-700 dark:text-rose-400 hover:bg-rose-100/80 dark:hover:bg-zinc-800'
              }`}
              title={isRecording ? 'Listening... click to stop' : 'Talk instead of type'}
            >
              {isRecording ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
            </button>

            {/* Send Button */}
            <button
              id="send-message-button"
              type="button"
              onClick={() => handleSubmit()}
              disabled={!input.trim() || isLoading}
              className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-all ${
                input.trim() && !isLoading
                  ? 'bg-rose-700 hover:bg-rose-800 text-white shadow-md shadow-rose-900/20 cursor-pointer active:scale-95'
                  : 'bg-zinc-200/80 dark:bg-zinc-800 text-zinc-400 cursor-not-allowed'
              }`}
              title="Send message"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Safety Quick Trigger Bar */}
        <div className="flex items-center justify-between text-[11px] px-2 text-zinc-600 dark:text-zinc-400 font-medium">
          <span>🔒 Confidential & Private local session</span>
          <button
            id="chat-input-safety-link"
            onClick={onOpenSafetyModal}
            className="flex items-center gap-1 text-rose-800 dark:text-rose-400 hover:underline font-semibold cursor-pointer"
          >
            <Shield className="w-3 h-3" />
            <span>Need emergency safety help?</span>
          </button>
        </div>
      </div>
    </div>
  );
};

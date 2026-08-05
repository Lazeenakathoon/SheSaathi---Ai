import React, { useState, useRef, useEffect } from 'react';
import { Header } from './components/Header';
import { WelcomeScreen } from './components/WelcomeScreen';
import { ChatMessage } from './components/ChatMessage';
import { ChatInput } from './components/ChatInput';
import { TypingIndicator } from './components/TypingIndicator';
import { SafetyAlertModal } from './components/SafetyAlertModal';
import { PrivacySettingsModal } from './components/PrivacySettingsModal';
import { ScriptGeneratorModal } from './components/ScriptGeneratorModal';
import { ChatMessage as ChatMessageType, ConversationMode, LanguageCode, CategoryInfo } from './types';
import { CATEGORIES } from './data/categories';
import { Heart, ShieldAlert, Sparkles, MessageCircle, RotateCcw } from 'lucide-react';

export default function App() {
  const [mode, setMode] = useState<ConversationMode>('listen');
  const [language, setLanguage] = useState<LanguageCode>('English');
  const [activeCategory, setActiveCategory] = useState<CategoryInfo | null>(null);
  const [messages, setMessages] = useState<ChatMessageType[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  // Modals
  const [isSafetyModalOpen, setIsSafetyModalOpen] = useState(false);
  const [isPrivacyModalOpen, setIsPrivacyModalOpen] = useState(false);
  const [isScriptModalOpen, setIsScriptModalOpen] = useState(false);
  const [scriptContext, setScriptContext] = useState('');

  const chatContainerRef = useRef<HTMLDivElement>(null);

  // Auto scroll to bottom when messages update
  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const formatTimestamp = () => {
    return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const handleStartChat = async (starter?: string, category?: CategoryInfo) => {
    if (category) {
      setActiveCategory(category);
    }
    const initialPrompt = starter || "Hi ❤️ I need someone to talk to right now.";
    await sendMessage(initialPrompt, category?.id);
  };

  const sendMessage = async (text: string, categoryId?: string) => {
    if (!text.trim() || isLoading) return;

    const userMsg: ChatMessageType = {
      id: Date.now().toString(),
      role: 'user',
      content: text,
      timestamp: formatTimestamp(),
      mode,
    };

    const updatedMessages = [...messages, userMsg];
    setMessages(updatedMessages);
    setIsLoading(true);

    // Check for extreme safety keywords in user input
    const safetyRegex = /(suicide|kill myself|end my life|abuse|beating me|hitting me|stalker|in danger|threatened|domestic violence)/i;
    const hasSafetyKeywords = safetyRegex.test(text);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          messages: updatedMessages.map((m) => ({ role: m.role, content: m.content })),
          mode,
          language,
          category: categoryId || activeCategory?.id || 'general',
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to connect to SheSaathi server');
      }

      const aiMsg: ChatMessageType = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: data.reply,
        timestamp: formatTimestamp(),
        mode,
        isSafetyWarning: hasSafetyKeywords,
      };

      setMessages((prev) => [...prev, aiMsg]);

      // If extreme safety keywords detected, suggest opening safety modal
      if (hasSafetyKeywords) {
        setIsSafetyModalOpen(true);
      }
    } catch (err: any) {
      console.error('Chat error:', err);
      const errorMsg: ChatMessageType = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: `I'm here with you ❤️ ${err.message || "I had a momentary glitch connecting. Please try sending your message again."}`,
        timestamp: formatTimestamp(),
        mode,
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleResetChat = () => {
    setMessages([]);
    setActiveCategory(null);
  };

  const handleOpenScriptGenerator = (contextText: string) => {
    setScriptContext(contextText);
    setIsScriptModalOpen(true);
  };

  const currentCategoryStarters = activeCategory
    ? activeCategory.starters
    : CATEGORIES[0].starters;

  return (
    <div className="min-h-screen frosted-bg text-zinc-900 dark:text-zinc-100 flex flex-col font-sans selection:bg-rose-200 selection:text-rose-900">
      {/* Header */}
      <Header
        mode={mode}
        onModeChange={setMode}
        language={language}
        onLanguageChange={setLanguage}
        onOpenSafetyModal={() => setIsSafetyModalOpen(true)}
        onOpenPrivacyModal={() => setIsPrivacyModalOpen(true)}
        onResetChat={handleResetChat}
        hasMessages={messages.length > 0}
        onNavigateHome={handleResetChat}
      />

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col max-w-5xl w-full mx-auto relative px-2 sm:px-4 py-2">
        {messages.length === 0 ? (
          /* Landing Screen */
          <WelcomeScreen
            onStartChat={handleStartChat}
            onOpenSafetyModal={() => setIsSafetyModalOpen(true)}
            mode={mode}
            onModeChange={setMode}
          />
        ) : (
          /* Active Chat View Container with Frosted Glass */
          <div className="flex-1 flex flex-col min-h-0 relative glass-panel rounded-3xl my-2 overflow-hidden border border-white/60 dark:border-zinc-800 shadow-xl">
            {/* Active Category Header Bar */}
            {activeCategory && (
              <div className="bg-white/40 dark:bg-zinc-900/40 backdrop-blur-md border-b border-rose-100/60 dark:border-zinc-800/60 px-4 py-2.5 flex items-center justify-between text-xs text-zinc-700 dark:text-zinc-300">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-rose-800 dark:text-rose-300">
                    Category: {activeCategory.title}
                  </span>
                  <span className="text-zinc-400">•</span>
                  <span className="hidden sm:inline italic">"{activeCategory.subtitle}"</span>
                </div>
                <button
                  onClick={() => setActiveCategory(null)}
                  className="text-[11px] font-medium text-rose-700 dark:text-rose-400 hover:underline cursor-pointer"
                >
                  Change Category
                </button>
              </div>
            )}

            {/* Chat Messages Scroll Container */}
            <div
              ref={chatContainerRef}
              className="flex-1 overflow-y-auto px-4 sm:px-6 py-6 space-y-3 pb-28"
            >
              {messages.map((msg) => (
                <ChatMessage
                  key={msg.id}
                  message={msg}
                  onGenerateScript={
                    msg.role === 'assistant' ? handleOpenScriptGenerator : undefined
                  }
                />
              ))}

              {isLoading && <TypingIndicator />}
            </div>

            {/* Fixed Bottom Input Bar */}
            <ChatInput
              onSendMessage={(text) => sendMessage(text)}
              isLoading={isLoading}
              mode={mode}
              onModeChange={setMode}
              onOpenSafetyModal={() => setIsSafetyModalOpen(true)}
              quickStarters={currentCategoryStarters}
            />
          </div>
        )}
      </main>

      {/* Modals */}
      <SafetyAlertModal
        isOpen={isSafetyModalOpen}
        onClose={() => setIsSafetyModalOpen(false)}
      />

      <PrivacySettingsModal
        isOpen={isPrivacyModalOpen}
        onClose={() => setIsPrivacyModalOpen(false)}
        language={language}
        onLanguageChange={setLanguage}
        messages={messages}
        onClearChat={handleResetChat}
      />

      <ScriptGeneratorModal
        isOpen={isScriptModalOpen}
        onClose={() => setIsScriptModalOpen(false)}
        initialContext={scriptContext}
        language={language}
      />
    </div>
  );
}

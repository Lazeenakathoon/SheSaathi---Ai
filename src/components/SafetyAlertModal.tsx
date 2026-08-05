import React, { useState } from 'react';
import { X, Shield, Phone, Copy, Check, ExternalLink, AlertTriangle, CheckCircle2, Heart } from 'lucide-react';
import { SAFETY_RESOURCES, SAFETY_STEPS } from '../data/safetyResources';

interface SafetyAlertModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SafetyAlertModal: React.FC<SafetyAlertModalProps> = ({ isOpen, onClose }) => {
  const [selectedCountryCode, setSelectedCountryCode] = useState('IN');
  const [copiedPhone, setCopiedPhone] = useState<string | null>(null);
  const [copiedScript, setCopiedScript] = useState(false);
  const [userSafeChoice, setUserSafeChoice] = useState<'yes' | 'no' | null>(null);

  if (!isOpen) return null;

  const activeCountry = SAFETY_RESOURCES.find((c) => c.countryCode === selectedCountryCode) || SAFETY_RESOURCES[0];

  const handleCopyPhone = (phone: string) => {
    navigator.clipboard.writeText(phone);
    setCopiedPhone(phone);
    setTimeout(() => setCopiedPhone(null), 2000);
  };

  const alertScriptText = "Hi, I'm currently feeling unsafe and wanted to check in with you. Can you please give me a call as soon as you see this?";

  const handleCopyAlertScript = () => {
    navigator.clipboard.writeText(alertScriptText);
    setCopiedScript(true);
    setTimeout(() => setCopiedScript(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/60 backdrop-blur-md animate-fade-in">
      <div className="glass-panel bg-white/85 dark:bg-zinc-900/90 border border-white/80 dark:border-rose-900/60 w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="bg-gradient-to-r from-rose-600 via-red-600 to-rose-700 p-5 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-white/20 backdrop-blur-md">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="font-serif font-bold text-lg sm:text-xl">
                Safety Support & Verified Helplines
              </h2>
              <p className="text-xs text-rose-100">
                Your safety and well-being are the highest priority
              </p>
            </div>
          </div>
          <button
            id="close-safety-modal-button"
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-white/20 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Scroll Area */}
        <div className="p-6 overflow-y-auto space-y-6">
          {/* Quick Safety Questionnaire */}
          <div className="bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900 p-4 rounded-2xl">
            <h3 className="text-sm font-bold text-rose-950 dark:text-rose-200 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-rose-600" />
              <span>Do you feel safe right now?</span>
            </h3>

            <div className="flex items-center gap-3 mt-3">
              <button
                id="safety-question-yes"
                onClick={() => setUserSafeChoice('yes')}
                className={`flex-1 py-2 px-3 rounded-xl text-xs font-semibold border transition-all ${
                  userSafeChoice === 'yes'
                    ? 'bg-emerald-600 text-white border-emerald-600 shadow-xs'
                    : 'bg-white dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border-zinc-200 dark:border-zinc-700 hover:border-emerald-500'
                }`}
              >
                Yes, I am in a safe space
              </button>
              <button
                id="safety-question-no"
                onClick={() => setUserSafeChoice('no')}
                className={`flex-1 py-2 px-3 rounded-xl text-xs font-semibold border transition-all ${
                  userSafeChoice === 'no'
                    ? 'bg-red-600 text-white border-red-600 shadow-xs'
                    : 'bg-white dark:bg-zinc-800 text-red-700 dark:text-red-400 border-red-200 dark:border-red-900 hover:border-red-500'
                }`}
              >
                No, I do not feel safe
              </button>
            </div>

            {userSafeChoice === 'no' && (
              <div className="mt-3 p-3 bg-red-100 dark:bg-red-900/40 rounded-xl border border-red-300 dark:border-red-800 text-xs text-red-950 dark:text-red-100 animate-fade-in">
                <p className="font-bold">Immediate Safety Notice:</p>
                <p className="mt-1">
                  Please step into a locked room, public store, or trusted neighbor's space if possible. Use the emergency hotline numbers below for immediate assistance.
                </p>
              </div>
            )}
          </div>

          {/* Region Selector */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-serif font-bold text-base text-zinc-900 dark:text-zinc-100">
                Verified Emergency Helplines
              </h3>
              <select
                id="safety-country-select"
                value={selectedCountryCode}
                onChange={(e) => setSelectedCountryCode(e.target.value)}
                className="px-3 py-1.5 bg-rose-50 dark:bg-zinc-800 border border-rose-200 dark:border-zinc-700 rounded-xl text-xs font-semibold text-rose-950 dark:text-rose-100"
              >
                {SAFETY_RESOURCES.map((res) => (
                  <option key={res.countryCode} value={res.countryCode}>
                    {res.country}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {activeCountry.resources.map((item, idx) => (
                <div
                  key={idx}
                  className="p-4 bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200/80 dark:border-zinc-700/60 rounded-2xl flex flex-col justify-between gap-3 shadow-xs"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-zinc-900 dark:text-zinc-100">
                        {item.name}
                      </span>
                      <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300">
                        {item.availableHours}
                      </span>
                    </div>
                    <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1">
                      {item.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-zinc-200 dark:border-zinc-700/60">
                    <span className="font-mono font-bold text-rose-700 dark:text-rose-400 text-base">
                      {item.phone}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <button
                        id={`copy-phone-${idx}`}
                        onClick={() => handleCopyPhone(item.phone)}
                        className="px-2.5 py-1 bg-white dark:bg-zinc-700 hover:bg-rose-50 text-xs font-medium rounded-lg border border-zinc-300 dark:border-zinc-600 flex items-center gap-1 transition-colors"
                      >
                        {copiedPhone === item.phone ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-600" />
                            <span className="text-emerald-600">Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5 text-zinc-600 dark:text-zinc-300" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>

                      <a
                        href={`tel:${item.phone.replace(/[^0-9+]/g, '')}`}
                        className="px-2.5 py-1 bg-rose-600 hover:bg-rose-700 text-white text-xs font-medium rounded-lg flex items-center gap-1 transition-colors shadow-xs"
                      >
                        <Phone className="w-3.5 h-3.5" />
                        <span>Call</span>
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Safety Steps Guide */}
          <div className="bg-gradient-to-br from-rose-50 to-pink-50 dark:from-zinc-800 dark:to-zinc-800/80 p-5 rounded-2xl border border-rose-200/60 dark:border-zinc-700">
            <h3 className="font-serif font-bold text-sm text-zinc-900 dark:text-zinc-100 mb-3">
              Step-by-Step Personal Safety Plan
            </h3>
            <div className="space-y-3">
              {SAFETY_STEPS.map((step) => (
                <div key={step.step} className="flex gap-3 text-xs">
                  <div className="w-6 h-6 rounded-full bg-rose-500 text-white flex items-center justify-center font-bold shrink-0 text-xs">
                    {step.step}
                  </div>
                  <div>
                    <h4 className="font-bold text-zinc-900 dark:text-zinc-100">
                      {step.title}
                    </h4>
                    <p className="text-zinc-600 dark:text-zinc-400 mt-0.5">
                      {step.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Trusted Contact SOS Message Script */}
          <div className="p-4 bg-zinc-50 dark:bg-zinc-800/40 border border-zinc-200 dark:border-zinc-700 rounded-2xl">
            <h4 className="text-xs font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-1.5">
              <Heart className="w-3.5 h-3.5 text-rose-500" />
              <span>Quick Alert Text for Trusted Friend / Family</span>
            </h4>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1 italic bg-white dark:bg-zinc-900 p-3 rounded-xl border border-zinc-200 dark:border-zinc-800">
              "{alertScriptText}"
            </p>
            <button
              id="copy-alert-script-button"
              onClick={handleCopyAlertScript}
              className="mt-2 text-xs px-3 py-1.5 bg-rose-100 dark:bg-rose-950 text-rose-800 dark:text-rose-200 rounded-lg border border-rose-300 dark:border-rose-800 font-medium flex items-center gap-1.5 hover:bg-rose-200 transition-colors"
            >
              {copiedScript ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5 text-rose-600" />}
              <span>{copiedScript ? 'Message Copied' : 'Copy SOS Text Message'}</span>
            </button>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-zinc-50 dark:bg-zinc-950 border-t border-zinc-200 dark:border-zinc-800 flex justify-end">
          <button
            id="done-safety-modal-button"
            onClick={onClose}
            className="px-5 py-2 bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold rounded-xl transition-colors shadow-xs"
          >
            Close Safety Directory
          </button>
        </div>
      </div>
    </div>
  );
};

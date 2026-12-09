import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Cookie, ShieldCheck, Settings, X, Check, ChevronDown, ChevronUp } from "lucide-react";

interface CookiePreferences {
  necessary: boolean;
  analytics: boolean;
  marketing: boolean;
}

const STORAGE_KEY = "webnox_cookie_consent_v1";

export default function CookieConsent() {
  const [isVisible, setIsVisible] = useState(false);
  const [showPreferences, setShowPreferences] = useState(false);
  const [preferences, setPreferences] = useState<CookiePreferences>({
    necessary: true,
    analytics: true,
    marketing: false,
  });

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (!saved) {
        const timer = setTimeout(() => setIsVisible(true), 800);
        return () => clearTimeout(timer);
      } else {
        const parsed = JSON.parse(saved);
        if (parsed && typeof parsed === "object") {
          setPreferences({
            necessary: true,
            analytics: Boolean(parsed.analytics),
            marketing: Boolean(parsed.marketing),
          });
        }
      }
    } catch {
      setIsVisible(true);
    }
  }, []);

  const saveConsent = (prefs: CookiePreferences) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
    } catch {
      // fallback if storage fails
    }
    setPreferences(prefs);
    setIsVisible(false);
    setShowPreferences(false);
  };

  const handleAcceptAll = () => {
    saveConsent({ necessary: true, analytics: true, marketing: true });
  };

  const handleRejectNonEssential = () => {
    saveConsent({ necessary: true, analytics: false, marketing: false });
  };

  const handleSavePreferences = () => {
    saveConsent(preferences);
  };

  const togglePreference = (key: keyof CookiePreferences) => {
    if (key === "necessary") return;
    setPreferences((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  return (
    <>
      <AnimatePresence>
        {isVisible && (
          <motion.div
            initial={{ y: 80, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 80, opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.4, ease: [0.19, 1, 0.22, 1] }}
            className="fixed bottom-4 left-4 right-4 md:bottom-6 md:left-6 md:max-w-xl z-50 pointer-events-auto"
          >
            <div className="relative overflow-hidden bg-[#0c0c12]/95 backdrop-blur-2xl border border-white/10 rounded-[1.5rem] p-5 md:p-6 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.85),inset_0_0_0_1px_rgba(255,255,255,0.08),inset_0_0_5vw_rgba(255,255,255,0.03)] bg-[radial-gradient(140%_107%_at_50%_10%,transparent_40%,rgba(255,255,255,0.03)_75%,rgba(255,255,255,0.07)_100%)] text-foreground">
              {/* Subtle background grid noise effect matching home sections */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 [background-image:linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] [background-position:center] [background-size:2rem_2rem] opacity-40"
              />

              <div className="relative z-10">
                {/* Header section */}
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-[#f4f2ee] shrink-0 flex items-center justify-center">
                      <Cookie className="w-5 h-5 text-[#f4f2ee]" />
                    </div>
                    <div>
                      <p className="text-[10px] md:text-[11px] font-sans uppercase tracking-[0.2em] text-white/50">
                        Webnox Studios respects your privacy
                      </p>
                      <h3 className="font-(family-name:--font-heading) font-normal text-xl md:text-2xl text-[#f4f2ee] tracking-tight leading-none mt-0.5">
                        Cookie Preferences
                      </h3>
                    </div>
                  </div>

                  <button
                    onClick={handleRejectNonEssential}
                    aria-label="Close cookie banner"
                    className="text-white/50 hover:text-white p-2 rounded-xl hover:bg-white/10 border border-transparent hover:border-white/10 transition-all cursor-pointer shrink-0"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Description */}
                <p className="text-xs md:text-sm text-white/65 leading-relaxed mb-4 font-sans">
                  We use cookies and similar technologies to optimize website performance, analyze web traffic, and personalize your experience across our studio showcase.
                </p>

                {/* Granular preferences panel */}
                <AnimatePresence>
                  {showPreferences && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden mb-4 space-y-2.5 border-t border-white/10 pt-3.5"
                    >
                      {/* Necessary */}
                      <div className="flex items-center justify-between p-3.5 rounded-xl bg-white/[0.03] border border-white/10 transition-colors hover:bg-white/[0.05] gap-3">
                        <div>
                          <div className="flex items-center gap-1.5">
                            <ShieldCheck className="w-4 h-4 text-emerald-400" />
                            <span className="text-xs font-medium text-[#f4f2ee]">Essential Cookies</span>
                          </div>
                          <p className="text-[11px] text-white/60 mt-0.5 leading-normal">
                            Required for security, navigation, and core functionality. Always active.
                          </p>
                        </div>
                        <span className="text-[10px] font-medium tracking-wider uppercase text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20 shrink-0 flex items-center gap-1">
                          Always Active
                        </span>
                      </div>

                      {/* Analytics */}
                      <div className="flex items-center justify-between p-3.5 rounded-xl bg-white/[0.03] border border-white/10 transition-colors hover:bg-white/[0.05] gap-3">
                        <div>
                          <span className="text-xs font-medium text-[#f4f2ee]">Performance & Analytics</span>
                          <p className="text-[11px] text-white/60 mt-0.5 leading-normal">
                            Helps us measure visitor traffic and site interaction metrics.
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => togglePreference("analytics")}
                          className={`relative w-11 h-6 rounded-full transition-colors duration-200 focus:outline-none p-0.5 cursor-pointer shrink-0 ${
                            preferences.analytics ? "bg-[#f4f2ee]" : "bg-white/10 hover:bg-white/15"
                          }`}
                        >
                          <span
                            className={`inline-block w-5 h-5 transform rounded-full transition-transform duration-200 ${
                              preferences.analytics
                                ? "bg-[#020206] translate-x-5"
                                : "bg-white/50 translate-x-0"
                            }`}
                          />
                        </button>
                      </div>

                      {/* Marketing */}
                      <div className="flex items-center justify-between p-3.5 rounded-xl bg-white/[0.03] border border-white/10 transition-colors hover:bg-white/[0.05] gap-3">
                        <div>
                          <span className="text-xs font-medium text-[#f4f2ee]">Personalization</span>
                          <p className="text-[11px] text-white/60 mt-0.5 leading-normal">
                            Allows tailored content and saved interactive preferences.
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => togglePreference("marketing")}
                          className={`relative w-11 h-6 rounded-full transition-colors duration-200 focus:outline-none p-0.5 cursor-pointer shrink-0 ${
                            preferences.marketing ? "bg-[#f4f2ee]" : "bg-white/10 hover:bg-white/15"
                          }`}
                        >
                          <span
                            className={`inline-block w-5 h-5 transform rounded-full transition-transform duration-200 ${
                              preferences.marketing
                                ? "bg-[#020206] translate-x-5"
                                : "bg-white/50 translate-x-0"
                            }`}
                          />
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Actions */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 pt-1">
                  {showPreferences ? (
                    <>
                      <button
                        onClick={handleSavePreferences}
                        className="flex-1 bg-[#f4f2ee] text-[#020206] hover:bg-white font-medium text-xs md:text-sm py-2.5 px-4 rounded-full transition-all duration-200 flex items-center justify-center gap-1.5 shadow-[0_2px_12px_rgba(255,255,255,0.12)] hover:scale-[1.01] active:scale-[0.99] cursor-pointer"
                      >
                        <Check className="w-3.5 h-3.5" />
                        Save Preferences
                      </button>
                      <button
                        onClick={() => setShowPreferences(false)}
                        className="bg-white/[0.05] hover:bg-white/[0.1] text-white/70 hover:text-[#f4f2ee] border border-white/10 font-medium text-xs md:text-sm py-2.5 px-4 rounded-full transition-all duration-200 flex items-center justify-center cursor-pointer hover:scale-[1.01] active:scale-[0.99]"
                      >
                        Back
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        onClick={handleAcceptAll}
                        className="flex-1 bg-[#f4f2ee] text-[#020206] hover:bg-white font-medium text-xs md:text-sm py-2.5 px-4 rounded-full transition-all duration-200 flex items-center justify-center shadow-[0_2px_12px_rgba(255,255,255,0.12)] hover:scale-[1.01] active:scale-[0.99] cursor-pointer"
                      >
                        Accept All
                      </button>
                      <button
                        onClick={handleRejectNonEssential}
                        className="flex-1 bg-white/[0.05] hover:bg-white/[0.1] text-[#f4f2ee] border border-white/10 font-medium text-xs md:text-sm py-2.5 px-4 rounded-full transition-all duration-200 flex items-center justify-center cursor-pointer hover:scale-[1.01] active:scale-[0.99]"
                      >
                        Essential Only
                      </button>
                      <button
                        onClick={() => setShowPreferences((prev) => !prev)}
                        className="bg-white/[0.05] hover:bg-white/[0.1] text-white/60 hover:text-[#f4f2ee] border border-white/10 p-2.5 rounded-full transition-all duration-200 flex items-center justify-center cursor-pointer hover:scale-[1.02] active:scale-[0.98]"
                        title="Customize cookie settings"
                      >
                        <Settings className="w-4 h-4" />
                        <span className="sr-only sm:not-sr-only sm:inline-block sm:ml-1.5 sm:text-xs">Customize</span>
                        {showPreferences ? (
                          <ChevronUp className="w-3.5 h-3.5 ml-1 hidden sm:inline-block" />
                        ) : (
                          <ChevronDown className="w-3.5 h-3.5 ml-1 hidden sm:inline-block" />
                        )}
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating icon to reopen cookie settings when banner is hidden */}
      {!isVisible && (
        <button
          onClick={() => {
            setShowPreferences(true);
            setIsVisible(true);
          }}
          className="fixed bottom-6 left-6 z-40 p-3.5 rounded-full bg-[#0c0c12]/90 hover:bg-[#0c0c12] backdrop-blur-xl border border-white/10 text-white/60 hover:text-[#f4f2ee] transition-all duration-300 shadow-[0_15px_35px_rgba(0,0,0,0.8),inset_0_0_0_1px_rgba(255,255,255,0.1)] hover:scale-110 group cursor-pointer"
          title="Cookie Settings"
          aria-label="Reopen cookie settings"
        >
          <Cookie className="w-4.5 h-4.5 group-hover:rotate-12 transition-transform duration-300" />
        </button>
      )}
    </>
  );
}

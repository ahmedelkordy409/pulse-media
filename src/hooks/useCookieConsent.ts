import { useState, useEffect } from 'react';

export interface CookiePreferences {
  necessary: boolean;
  analytics: boolean;
  marketing: boolean;
  functional: boolean;
}

const COOKIE_CONSENT_KEY = 'kemetsoft-cookie-consent';

export const useCookieConsent = () => {
  const [preferences, setPreferences] = useState<CookiePreferences>({
    necessary: true,
    analytics: false,
    marketing: false,
    functional: false,
  });

  const [hasConsent, setHasConsent] = useState<boolean>(false);

  useEffect(() => {
    const savedConsent = localStorage.getItem(COOKIE_CONSENT_KEY);
    if (savedConsent) {
      const savedPreferences = JSON.parse(savedConsent);
      setPreferences(savedPreferences);
      setHasConsent(true);
    }
  }, []);

  const savePreferences = (newPreferences: CookiePreferences) => {
    setPreferences(newPreferences);
    localStorage.setItem(COOKIE_CONSENT_KEY, JSON.stringify(newPreferences));
    setHasConsent(true);
    
    // Initialize services based on preferences
    initializeServices(newPreferences);
  };

  const acceptAll = () => {
    const allAccepted: CookiePreferences = {
      necessary: true,
      analytics: true,
      marketing: true,
      functional: true,
    };
    savePreferences(allAccepted);
  };

  const rejectAll = () => {
    const onlyNecessary: CookiePreferences = {
      necessary: true,
      analytics: false,
      marketing: false,
      functional: false,
    };
    savePreferences(onlyNecessary);
  };

  const updatePreference = (key: keyof CookiePreferences, value: boolean) => {
    if (key === 'necessary') return; // Cannot disable necessary cookies
    
    const newPreferences = { ...preferences, [key]: value };
    setPreferences(newPreferences);
  };

  const resetConsent = () => {
    localStorage.removeItem(COOKIE_CONSENT_KEY);
    setPreferences({
      necessary: true,
      analytics: false,
      marketing: false,
      functional: false,
    });
    setHasConsent(false);
  };

  const initializeServices = (prefs: CookiePreferences) => {
    // Google Analytics
    if (prefs.analytics && typeof window !== 'undefined') {
      // Initialize Google Analytics
      if (window.gtag) {
        window.gtag('consent', 'update', {
          analytics_storage: 'granted'
        });
      }
    } else if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('consent', 'update', {
        analytics_storage: 'denied'
      });
    }

    // Marketing tools
    if (prefs.marketing && typeof window !== 'undefined') {
      // Initialize marketing tools (Facebook Pixel, etc.)
      console.log('Marketing cookies enabled');
    }

    // Functional services
    if (prefs.functional && typeof window !== 'undefined') {
      // Initialize functional services
      console.log('Functional cookies enabled');
    }
  };

  return {
    preferences,
    hasConsent,
    savePreferences,
    acceptAll,
    rejectAll,
    updatePreference,
    resetConsent,
  };
};

// Google Analytics consent configuration
export const initializeGoogleAnalytics = (preferences: CookiePreferences) => {
  if (typeof window === 'undefined') return;

  // Configure Google Analytics consent
  window.gtag = window.gtag || function() {
    (window.gtag as any).q = (window.gtag as any).q || [];
    (window.gtag as any).q.push(arguments);
  };

  window.gtag('consent', 'default', {
    analytics_storage: preferences.analytics ? 'granted' : 'denied',
    ad_storage: preferences.marketing ? 'granted' : 'denied',
    functionality_storage: preferences.functional ? 'granted' : 'denied',
    personalization_storage: preferences.marketing ? 'granted' : 'denied',
    security_storage: 'granted', // Always granted for necessary cookies
  });
};

// Declare gtag function for TypeScript
declare global {
  interface Window {
    gtag: (...args: any[]) => void;
  }
}

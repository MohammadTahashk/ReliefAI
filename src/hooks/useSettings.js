// Persisted notification + privacy settings
import { useState, useEffect } from 'react';
import { storage } from '../services/storage';

const DEFAULTS = {
  sosAlerts:        true,
  rescueUpdates:    true,
  announcements:    true,
  appNotifications: true,
  emailNotifications: false,
  smsNotifications: true,
  locationSharing:  true,
  contactVisibility: true,
  profilePublic:    false,
};

export const useSettings = () => {
  const [settings, setSettings] = useState(() => {
    const saved = storage.get('reliefai_settings');
    return saved ? { ...DEFAULTS, ...saved } : DEFAULTS;
  });

  const toggle = (key) => {
    setSettings(prev => {
      const next = { ...prev, [key]: !prev[key] };
      storage.set('reliefai_settings', next);
      return next;
    });
  };

  const save = (updates) => {
    setSettings(prev => {
      const next = { ...prev, ...updates };
      storage.set('reliefai_settings', next);
      return next;
    });
  };

  return { settings, toggle, save };
};

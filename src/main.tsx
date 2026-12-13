import React from 'react';
import ReactDOM from 'react-dom/client';
import { App as CapacitorApp } from '@capacitor/app';
import { Capacitor } from '@capacitor/core';
import { StatusBar, Style } from '@capacitor/status-bar';

import App from './App';
import { AuthProvider } from './context/AuthContext';
import { loadDisplayPreferences } from './utils/preferences';

import './index.css';

try {
  document.documentElement.classList.toggle(
    'compact-layout',
    loadDisplayPreferences().compact,
  );
} catch (error) {
  console.error('Unable to load saved display preferences.', error);
}

if (Capacitor.isNativePlatform()) {
  void CapacitorApp.addListener('backButton', ({ canGoBack }) => {
    if (canGoBack) {
      window.history.back();
    } else {
      void CapacitorApp.exitApp();
    }
  }).catch((error: unknown) => {
    console.error('Unable to register Android back-button handling.', error);
  });

  void StatusBar.setStyle({ style: Style.Light }).catch((error: unknown) => {
    console.error('Unable to set the Android status-bar style.', error);
  });
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <AuthProvider>
      <App />
    </AuthProvider>
  </React.StrictMode>,
)

if ('serviceWorker' in navigator && import.meta.env.PROD) {
  window.addEventListener('load', () => {
    void navigator.serviceWorker.register('/sw.js');
  });
}
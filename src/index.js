import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { SidebarProvider } from './context/sidebarContext';
import { MealProvider } from './context/mealContext';
import { LanguageProvider } from './context/languageContext';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <SidebarProvider>
    <MealProvider>
      <LanguageProvider>
        <App />
      </LanguageProvider>
    </MealProvider>
  </SidebarProvider>
);


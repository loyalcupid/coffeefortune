import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from './state';
import { MoodSelect } from './pages/MoodSelect';
import { CardDraw } from './pages/CardDraw';
import { Result } from './pages/Result';

const App: React.FC = () => {
  return (
    <AppProvider>
      <HashRouter>
        <Routes>
          <Route path="/" element={<MoodSelect />} />
          <Route path="/draw" element={<CardDraw />} />
          <Route path="/result" element={<Result />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </HashRouter>
    </AppProvider>
  );
};

export default App;

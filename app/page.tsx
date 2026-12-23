'use client';

import { useState, useEffect, useCallback } from 'react';
import Navbar from '@/components/Navbar';
import Humanizer from '@/components/Humanizer';
import BatchHumanizer from '@/components/BatchHumanizer';
import Detector from '@/components/Detector';
import History from '@/components/History';
import Settings from '@/components/Settings';
import ObservabilityDashboard from '@/components/ObservabilityDashboard';
import Toast from '@/components/Toast';
import Footer from '@/components/Footer';
import { Toast as ToastType, Tab } from '@/lib/types';
import { getTheme, setTheme as saveTheme, hasVisited, markVisited } from '@/lib/storage';

const scrollToHumanizer = () => {
  document.getElementById('humanizer-section')?.scrollIntoView({ behavior: 'smooth' });
};

function HeroSection() {
  return (
    <section className="sx-hero">
      <h1>Say it naturally.</h1>
      <p>Rewrite stiff drafts in the style you choose, with the AI provider you choose.</p>
      <button onClick={scrollToHumanizer} className="sx-cta">Start writing</button>
    </section>
  );
}

function Tiles({ onOpen }: { onOpen: (tab: Tab) => void }) {
  const tiles: { title: string; desc: string; action: string; run: () => void }[] = [
    { title: 'Rewrite', desc: 'Seven writing styles and four intensity levels.', action: 'Open editor', run: scrollToHumanizer },
    { title: 'Batch', desc: 'Work through several texts in one go.', action: 'Open batch', run: () => onOpen('batch') },
    { title: 'Detector', desc: 'Get an estimate of how machine-like a text reads.', action: 'Open detector', run: () => onOpen('detector') },
    { title: 'Your keys', desc: 'Pick a provider and add your own API key.', action: 'Open settings', run: () => onOpen('settings') },
  ];
  return (
    <section className="sx-tiles" aria-label="Tools">
      {tiles.map((t) => (
        <article key={t.title} className="sx-tile">
          <h2>{t.title}</h2>
          <p>{t.desc}</p>
          <button onClick={() => { t.run(); }}>{t.action}</button>
        </article>
      ))}
    </section>
  );
}

export default function Home() {
  const [activeTab, setActiveTab] = useState<Tab>('humanizer');
  const [theme, setThemeState] = useState<'dark' | 'light'>('dark');
  const [toasts, setToasts] = useState<ToastType[]>([]);
  const [isReturningUser, setIsReturningUser] = useState(false);

  useEffect(() => {
    const saved = getTheme();
    setThemeState(saved);
    document.documentElement.classList.toggle('light', saved === 'light');
    document.documentElement.classList.toggle('dark', saved === 'dark');

    const visited = hasVisited();
    setIsReturningUser(visited);
    if (!visited) markVisited();
  }, []);

  const toggleTheme = () => {
    const t = theme === 'dark' ? 'light' : 'dark';
    setThemeState(t); saveTheme(t);
    document.documentElement.classList.toggle('light', t === 'light');
    document.documentElement.classList.toggle('dark', t === 'dark');
  };

  const showToast = useCallback((type: ToastType['type'], message: string) => {
    const id = crypto.randomUUID();
    setToasts(prev => [...prev, { id, type, message }]);
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 4000);
  }, []);

  return (
    <div className={`min-h-screen ${theme} flex flex-col`}>
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} theme={theme} toggleTheme={toggleTheme} />

      {activeTab === 'humanizer' && (
        <>
          {!isReturningUser && <HeroSection />}
          {!isReturningUser && <Tiles onOpen={(tab) => { setActiveTab(tab); window.scrollTo(0, 0); }} />}
          <main className={`container mx-auto px-4 py-6 max-w-7xl ${isReturningUser ? 'pt-24' : ''}`} id="humanizer-section">
            <Humanizer showToast={showToast} onGoToSettings={() => setActiveTab('settings')} isFirstVisit={!isReturningUser} />
          </main>
        </>
      )}

      {activeTab === 'batch' && (
        <main className="container mx-auto px-4 py-6 max-w-7xl flex-1">
          <BatchHumanizer showToast={showToast} />
        </main>
      )}

      {activeTab !== 'humanizer' && activeTab !== 'batch' && (
        <main className="container mx-auto px-4 py-6 max-w-7xl flex-1">
          {activeTab === 'detector' && <Detector showToast={showToast} />}
          {activeTab === 'dashboard' && <ObservabilityDashboard showToast={showToast} />}
          {activeTab === 'history' && <History showToast={showToast} setActiveTab={setActiveTab} />}
          {activeTab === 'settings' && <Settings showToast={showToast} />}
        </main>
      )}

      <div className="fixed top-20 right-4 z-50 flex flex-col gap-2">
        {toasts.map(t => <Toast key={t.id} toast={t} onClose={() => setToasts(prev => prev.filter(x => x.id !== t.id))} />)}
      </div>
      <Footer />
    </div>
  );
}

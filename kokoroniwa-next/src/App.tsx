import React, { useEffect, useState } from 'react';
import { Box, Sparkles, ShieldCheck, MessageSquareDashed, HeartHandshake, FileCheck2, Type, RotateCcw } from 'lucide-react';
import { HacoStone, loadStonesFromVault, saveStonesToVault } from './lib/localVault';
import { logPocEvent } from './lib/supabase';
import { OneQuestionEntry } from './components/OneQuestionEntry';
import { GardenCanvas } from './components/GardenCanvas';
import { ThreeAICouncil } from './components/ThreeAICouncil';
import { HirakuRehearsal } from './components/HirakuRehearsal';
import { KidsMode } from './components/KidsMode';
import { CareCardBuilder } from './components/CareCardBuilder';

type TabKey = 'garden' | 'council' | 'hiraku' | 'kids' | 'care';

export function App() {
  const [entered, setEntered] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState('夜の整え');
  const [activeTab, setActiveTab] = useState<TabKey>('garden');
  const [largeText, setLargeText] = useState(false);
  const [stones, setStones] = useState<HacoStone[]>([]);

  useEffect(() => {
    loadStonesFromVault().then((loaded) => {
      setStones(loaded);
      if (loaded.length > 0) setEntered(true);
    });
  }, []);

  const persistStones = (next: HacoStone[]) => {
    setStones(next);
    saveStonesToVault(next);
  };

  const handleAddStone = (stone: Omit<HacoStone, 'id' | 'createdAt'>) => {
    const newStone: HacoStone = {
      ...stone,
      id: 'st_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
      createdAt: new Date().toISOString(),
    };
    persistStones([newStone, ...stones]);
    logPocEvent('todoku', 'first_stone');
  };

  const handleDeleteStone = (id: string) => {
    persistStones(stones.filter((s) => s.id !== id));
  };

  const handleTopicSelected = (topic: string, tab: 'garden' | 'council' | 'hiraku' | 'kids') => {
    setSelectedTopic(topic);
    setActiveTab(tab);
    setEntered(true);
    logPocEvent(tab, 'onboarding_done');
  };

  const TABS: Array<{ key: TabKey; label: string; icon: React.ComponentType<{ className?: string }> }> = [
    { key: 'garden', label: '箱庭・1タップ', icon: Sparkles },
    { key: 'council', label: '3AI評議会', icon: ShieldCheck },
    { key: 'hiraku', label: '予行演習', icon: MessageSquareDashed },
    { key: 'kids', label: 'こども', icon: HeartHandshake },
    { key: 'care', label: '配慮カード', icon: FileCheck2 },
  ];

  return (
    <div className={`min-h-screen flex flex-col bg-slate-50 ${largeText ? 'haco-large-text' : ''}`}>
      {/* ヘッダー */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-20">
        <div className="max-w-4xl mx-auto px-4 h-14 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-slate-900 text-white flex items-center justify-center">
              <Box className="w-4 h-4 text-sky-300" />
            </div>
            <div>
              <span className="font-bold text-slate-900 text-base tracking-tight">Haco</span>
              <span className="hidden sm:inline text-xs text-slate-500 ml-2">自分の心を守る箱庭・安全地帯</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setLargeText(!largeText)}
              className={`inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1.5 rounded-lg border transition-colors ${
                largeText
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
              }`}
              title="文字サイズ切り替え"
            >
              <Type className="w-3.5 h-3.5" />
              文字：{largeText ? '大' : '標準'}
            </button>
            {entered && (
              <button
                type="button"
                onClick={() => setEntered(false)}
                className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-slate-900 px-2 py-1.5 rounded-lg"
                title="最初の1問に戻る"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">導入へ</span>
              </button>
            )}
          </div>
        </div>

        {entered && (
          <nav className="max-w-4xl mx-auto px-4 pb-2 flex gap-1.5 overflow-x-auto">
            {TABS.map((t) => {
              const Icon = t.icon;
              const isActive = activeTab === t.key;
              return (
                <button
                  key={t.key}
                  type="button"
                  onClick={() => setActiveTab(t.key)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                    isActive
                      ? 'bg-slate-900 text-white shadow-sm'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {t.label}
                </button>
              );
            })}
          </nav>
        )}
      </header>

      {/* メイン領域 */}
      <main className="flex-1 max-w-4xl w-full mx-auto px-4 py-6">
        {!entered ? (
          <OneQuestionEntry onSelectTopic={handleTopicSelected} />
        ) : (
          <>
            {activeTab === 'garden' && (
              <GardenCanvas
                stones={stones}
                selectedTopic={selectedTopic}
                onAddStone={handleAddStone}
                onDeleteStone={handleDeleteStone}
              />
            )}
            {activeTab === 'council' && (
              <ThreeAICouncil
                selectedTopic={selectedTopic}
                onSaveClosingStone={(title, note) => {
                  handleAddStone({
                    mood: 'calm',
                    title,
                    note,
                    topic: selectedTopic,
                    x: 25 + Math.round(Math.random() * 50),
                    y: 30 + Math.round(Math.random() * 45),
                  });
                  setActiveTab('garden');
                }}
              />
            )}
            {activeTab === 'hiraku' && <HirakuRehearsal />}
            {activeTab === 'kids' && <KidsMode />}
            {activeTab === 'care' && <CareCardBuilder />}
          </>
        )}
      </main>

      <footer className="py-4 text-center text-[11px] text-slate-400 border-t border-slate-200 bg-white">
        Haco（ハコ）｜本音テキスト・日記データはすべて端末内暗号化（Zero-Knowledge）
      </footer>
    </div>
  );
}

export default App;

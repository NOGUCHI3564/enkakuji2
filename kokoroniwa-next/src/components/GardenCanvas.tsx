import React, { useState } from 'react';
import { Sparkles, CheckCircle2, Trash2, Lock, Plus } from 'lucide-react';
import { HacoStone, StoneMood } from '../lib/localVault';

interface Props {
  stones: HacoStone[];
  selectedTopic: string;
  onAddStone: (stone: Omit<HacoStone, 'id' | 'createdAt'>) => void;
  onDeleteStone: (id: string) => void;
}

const MOOD_PRESETS: Array<{ mood: StoneMood; label: string; color: string; bg: string; desc: string }> = [
  { mood: 'calm', label: 'おだやか', color: '#38bdf8', bg: 'bg-sky-100 text-sky-900 border-sky-300', desc: '少し落ち着いている' },
  { mood: 'tired', label: 'ぐったり', color: '#fbbf24', bg: 'bg-amber-100 text-amber-900 border-amber-300', desc: 'とにかく休みたい' },
  { mood: 'heavy', label: 'ずっしり', color: '#64748b', bg: 'bg-slate-200 text-slate-900 border-slate-400', desc: '重荷を下ろしたい' },
  { mood: 'anxious', label: 'ソワソワ', color: '#a78bfa', bg: 'bg-violet-100 text-violet-900 border-violet-300', desc: '先が気になり眠れない' },
  { mood: 'warm', label: 'ほっとした', color: '#34d399', bg: 'bg-emerald-100 text-emerald-900 border-emerald-300', desc: '小さな安心があった' },
];

export const GardenCanvas: React.FC<Props> = ({ stones, selectedTopic, onAddStone, onDeleteStone }) => {
  const [note, setNote] = useState('');
  const [selectedMood, setSelectedMood] = useState<StoneMood>('tired');
  const [justPlaced, setJustPlaced] = useState<string | null>(null);
  const [activeStone, setActiveStone] = useState<HacoStone | null>(null);

  const handleQuickTapPlace = (mood: StoneMood, label: string) => {
    const x = 18 + Math.round(Math.random() * 64);
    const y = 25 + Math.round(Math.random() * 52);
    onAddStone({
      mood,
      title: `今夜の「${label}」の石`,
      note: note.trim() || `（1タップ記録：${label}）`,
      topic: selectedTopic || '夜の整え',
      x,
      y,
    });
    setNote('');
    setJustPlaced(label);
    setTimeout(() => setJustPlaced(null), 2600);
  };

  return (
    <div className="space-y-6">
      {/* 1タップ完結（Todoku）パネル */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div>
            <h2 className="text-lg font-bold text-slate-900">1タップで重荷を置く（Todoku 記録）</h2>
            <p className="text-xs text-slate-500">
              書けない夜は文字入力なしでOK。いまの気分に近い石を1つタップするだけで今日のケアは完了です。
            </p>
          </div>
          <span className="inline-flex items-center gap-1 text-xs text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
            <Lock className="w-3 h-3" /> 端末内AES暗号化保存
          </span>
        </div>

        <div className="flex flex-wrap gap-2 mb-4">
          {MOOD_PRESETS.map((m) => (
            <button
              key={m.mood}
              type="button"
              onClick={() => {
                setSelectedMood(m.mood);
                handleQuickTapPlace(m.mood, m.label);
              }}
              className={`px-3.5 py-2 rounded-xl border text-xs sm:text-sm font-bold transition-transform active:scale-95 flex items-center gap-2 ${m.bg}`}
            >
              <span className="w-3 h-3 rounded-full inline-block" style={{ backgroundColor: m.color }} />
              {m.label}
            </button>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row gap-2">
          <input
            type="text"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="もしひとことだけ預けたいことがあれば（例：会議が長くて疲れた）"
            className="flex-1 rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
          />
          <button
            type="button"
            onClick={() => {
              const preset = MOOD_PRESETS.find((p) => p.mood === selectedMood) || MOOD_PRESETS[1];
              handleQuickTapPlace(preset.mood, preset.label);
            }}
            className="inline-flex items-center justify-center gap-1.5 bg-slate-900 hover:bg-slate-800 text-white text-sm font-bold px-5 py-2.5 rounded-xl shrink-0"
          >
            <Plus className="w-4 h-4" /> 箱庭に置いて手放す
          </button>
        </div>

        {justPlaced && (
          <div className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-lg">
            <CheckCircle2 className="w-4 h-4" />
            「{justPlaced}」の石をあなたのHacoに置きました。今日はここまでで大丈夫です。
          </div>
        )}
      </div>

      {/* 自分の心の部屋 / 箱庭キャンバス */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-sky-600" />
            <h3 className="text-base font-bold text-slate-900">あなたの心の部屋（Haco 箱庭）</h3>
          </div>
          <span className="text-xs font-semibold text-slate-500">預けた石：{stones.length}個</span>
        </div>

        <div className="relative w-full h-72 rounded-2xl overflow-hidden border border-slate-200 bg-gradient-to-b from-sky-50 via-slate-50 to-stone-100">
          {/* やわらかな砂紋・水面のSVG背景 */}
          <svg viewBox="0 0 800 320" className="w-full h-full opacity-50 pointer-events-none">
            <ellipse cx="400" cy="210" rx="340" ry="90" fill="none" stroke="#cbd5e1" strokeWidth="1.5" />
            <ellipse cx="400" cy="210" rx="250" ry="62" fill="none" stroke="#cbd5e1" strokeWidth="1.5" />
            <ellipse cx="400" cy="210" rx="160" ry="36" fill="none" stroke="#cbd5e1" strokeWidth="1.5" />
          </svg>

          {stones.length === 0 ? (
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6">
              <p className="text-sm font-semibold text-slate-500">まだ石はありません</p>
              <p className="text-xs text-slate-400 mt-1">上のボタンを1タップすると、ここにあなただけの安心の石が並びます。</p>
            </div>
          ) : (
            stones.map((st) => {
              const preset = MOOD_PRESETS.find((p) => p.mood === st.mood) || MOOD_PRESETS[0];
              return (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => setActiveStone(st)}
                  style={{ left: `${st.x}%`, top: `${st.y}%`, backgroundColor: preset.color }}
                  title={st.title}
                  className="absolute -translate-x-1/2 -translate-y-1/2 w-10 h-8 rounded-[45%_55%_50%_50%/55%_45%_55%_45%] shadow-md border-2 border-white/80 hover:scale-110 transition-transform cursor-pointer"
                />
              );
            })
          )}
        </div>

        {activeStone && (
          <div className="mt-4 p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-start justify-between gap-3">
            <div>
              <div className="text-xs text-slate-500">{new Date(activeStone.createdAt).toLocaleString('ja-JP')}</div>
              <div className="font-bold text-slate-900 text-sm mt-0.5">{activeStone.title}</div>
              <div className="text-sm text-slate-700 mt-1">{activeStone.note}</div>
            </div>
            <button
              type="button"
              onClick={() => {
                onDeleteStone(activeStone.id);
                setActiveStone(null);
              }}
              className="text-rose-600 hover:bg-rose-50 p-2 rounded-lg"
              title="この石を箱庭から片付ける"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

import React from 'react';
import { Moon, Briefcase, Users, BatteryLow, HeartHandshake, Lock } from 'lucide-react';

interface Props {
  onSelectTopic: (topic: string, recommendedTab: 'garden' | 'council' | 'hiraku' | 'kids') => void;
}

const TOPICS = [
  {
    id: 'sleep',
    label: '今夜、頭を空っぽにしてよく眠りたい',
    sub: '言葉にしなくてOK。1タップで重荷を置いて休む',
    icon: Moon,
    tab: 'garden' as const,
    accent: 'border-indigo-200 hover:border-indigo-400 bg-indigo-50/50',
  },
  {
    id: 'work',
    label: '仕事やタスクのモヤモヤを整理したい',
    sub: '3つの視点（3AI）で抱え込みを切り分ける',
    icon: Briefcase,
    tab: 'council' as const,
    accent: 'border-sky-200 hover:border-sky-400 bg-sky-50/50',
  },
  {
    id: 'relation',
    label: '上司・同僚・家族への伝え方や断り方を試したい',
    sub: '傷つく前にAIと安全な予行演習（HIRAKU）をする',
    icon: Users,
    tab: 'hiraku' as const,
    accent: 'border-emerald-200 hover:border-emerald-400 bg-emerald-50/50',
  },
  {
    id: 'tired',
    label: 'とにかく疲れた（何も考えたくない）',
    sub: '1タップだけで今日の石を置いて完了にする',
    icon: BatteryLow,
    tab: 'garden' as const,
    accent: 'border-amber-200 hover:border-amber-400 bg-amber-50/50',
  },
  {
    id: 'kids',
    label: '子ども・家族のきもちをやさしく話したい',
    sub: 'ひらがな中心・やさしい質問モードへ切り替え',
    icon: HeartHandshake,
    tab: 'kids' as const,
    accent: 'border-rose-200 hover:border-rose-400 bg-rose-50/50',
  },
];

export const OneQuestionEntry: React.FC<Props> = ({ onSelectTopic }) => {
  return (
    <div className="max-w-2xl mx-auto py-8 px-4">
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 sm:p-8">
        <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full mb-4">
          <Lock className="w-3.5 h-3.5" />
          登録不要・端末内暗号化（Zero-Knowledge）
        </div>

        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 leading-snug mb-2">
          ようこそ、あなただけの『Haco』へ
        </h1>
        <p className="text-sm text-slate-600 mb-6">
          プロフィール入力はありません。いま、いちばん手放したいモヤモヤに近いものを1つ選んでください。
        </p>

        <div className="space-y-3">
          {TOPICS.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTopic(item.label, item.tab)}
                className={`w-full text-left p-4 rounded-xl border transition-all flex items-start gap-3.5 ${item.accent}`}
              >
                <div className="p-2.5 rounded-lg bg-white shadow-sm border border-slate-100 shrink-0">
                  <Icon className="w-5 h-5 text-slate-700" />
                </div>
                <div>
                  <div className="font-bold text-slate-900 text-sm sm:text-base">{item.label}</div>
                  <div className="text-xs text-slate-600 mt-0.5">{item.sub}</div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

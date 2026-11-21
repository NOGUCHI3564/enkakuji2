import React, { useState } from 'react';
import { MessageSquareDashed, Copy, Check, Send } from 'lucide-react';
import { applyKurokoMask } from '../lib/kurokofude';
import { invokeHacoDialogue, HirakuResponse } from '../lib/supabase';

export const HirakuRehearsal: React.FC = () => {
  const [target, setTarget] = useState('上司');
  const [goal, setGoal] = useState('無理な業務を角を立てずに断る・調整する');
  const [draft, setDraft] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<HirakuResponse | null>(null);
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);

  const handleRun = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.trim()) return;
    setLoading(true);
    try {
      const { maskedText } = applyKurokoMask(draft);
      const res = await invokeHacoDialogue<HirakuResponse>({
        mode: 'hiraku',
        maskedText,
        rehearsalTarget: target,
        rehearsalGoal: goal,
      });
      setResult(res);
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = (text: string, idx: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIdx(idx);
    setTimeout(() => setCopiedIdx(null), 1800);
  };

  return (
    <div className="space-y-5">
      <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm">
        <div className="flex items-center gap-2 mb-2">
          <MessageSquareDashed className="w-5 h-5 text-emerald-600" />
          <h2 className="text-lg font-bold text-slate-900">事前予行演習（HIRAKU リハーサル）</h2>
        </div>
        <p className="text-xs text-slate-600 mb-4">
          上司や家族に話して傷つく前に、AI相手で「相手の反応」と「角が立たない言い回し」を安全に予行演習できます。
        </p>

        <form onSubmit={handleRun} className="space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">伝える相手</label>
              <select
                value={target}
                onChange={(e) => setTarget(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm bg-white"
              >
                <option value="上司">上司・マネージャー</option>
                <option value="同僚">同僚・チームメンバー</option>
                <option value="家族・パートナー">家族・パートナー</option>
                <option value="取引先">取引先・クライアント</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">今回のゴール</label>
              <select
                value={goal}
                onChange={(e) => setGoal(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm bg-white"
              >
                <option value="無理な業務を角を立てずに断る・調整する">無理な依頼を断る・期限を調整する</option>
                <option value="業務負荷や体調について相談する">業務負荷・体調について相談する</option>
                <option value="自分の希望や境界線を伝える">自分の希望・境界線を伝える</option>
              </select>
            </div>
          </div>

          <textarea
            rows={3}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="例：来週までに新しい案件も追加と言われましたが、今のままでは正直パンクします。どう言えば角が立ちませんか？"
            className="w-full rounded-xl border border-slate-300 p-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={loading || !draft.trim()}
              className="inline-flex items-center gap-2 bg-emerald-700 hover:bg-emerald-800 disabled:opacity-50 text-white text-sm font-bold px-5 py-2.5 rounded-xl"
            >
              <Send className="w-4 h-4" />
              {loading ? 'リハーサル生成中...' : '安全に予行演習する'}
            </button>
          </div>
        </form>
      </div>

      {result && (
        <div className="space-y-4">
          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 text-sm text-amber-950">
            <div className="font-bold text-xs text-amber-800 mb-1">🎭 相手の予想される反応</div>
            {result.simulatedReaction}
          </div>

          <div className="space-y-3">
            {result.phrases.map((ph, idx) => (
              <div key={idx} className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm flex items-start justify-between gap-3">
                <div>
                  <div className="text-xs font-bold text-emerald-700 mb-1">{ph.style}</div>
                  <p className="text-sm text-slate-800">{ph.text}</p>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(ph.text, idx)}
                  className="shrink-0 inline-flex items-center gap-1 text-xs font-bold px-3 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50"
                >
                  {copiedIdx === idx ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  {copiedIdx === idx ? 'コピー済' : 'コピー'}
                </button>
              </div>
            ))}
          </div>

          <div className="bg-slate-100 rounded-xl p-3.5 text-xs text-slate-700">
            <strong>💡 自分を守るヒント：</strong> {result.rehearsalTip}
          </div>
        </div>
      )}
    </div>
  );
};

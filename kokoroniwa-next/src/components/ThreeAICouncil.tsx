import React, { useState } from 'react';
import { ShieldCheck, Eye, Send, Sparkles, AlertTriangle } from 'lucide-react';
import { applyKurokoMask } from '../lib/kurokofude';
import { invokeHacoDialogue, CouncilResponse } from '../lib/supabase';

interface Props {
  selectedTopic: string;
  onSaveClosingStone: (title: string, note: string) => void;
}

export const ThreeAICouncil: React.FC<Props> = ({ selectedTopic, onSaveClosingStone }) => {
  const [rawInput, setRawInput] = useState('');
  const [customBlock, setCustomBlock] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<CouncilResponse | null>(null);
  const [showTrace, setShowTrace] = useState(false);

  const maskPreview = applyKurokoMask(
    rawInput,
    customBlock.split(/[,、\s]+/).filter(Boolean)
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!maskPreview.maskedText.trim()) return;
    setLoading(true);
    try {
      const res = await invokeHacoDialogue<CouncilResponse>({
        mode: 'council',
        maskedText: maskPreview.maskedText,
        topic: selectedTopic,
      });
      setResult(res);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-5">
      <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm">
        <div className="flex items-center gap-2 mb-2">
          <ShieldCheck className="w-5 h-5 text-emerald-600" />
          <h2 className="text-lg font-bold text-slate-900">3AI 内なる評議会（黒子筆ローカル関所つき）</h2>
        </div>
        <p className="text-xs text-slate-600 mb-4">
          入力した人名・社名・部署名は、外部AIへ送る前に<strong>あなたの端末内（黒子筆）で自動的に伏せ字化</strong>されます。また、AIサーバーには会話ログを一切保存しません。
        </p>

        <form onSubmit={handleSubmit} className="space-y-3">
          <textarea
            rows={4}
            value={rawInput}
            onChange={(e) => setRawInput(e.target.value)}
            placeholder="例：営業部の佐藤課長から急に無茶な資料作成を頼まれて、今夜も眠れそうにありません。"
            className="w-full rounded-xl border border-slate-300 p-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
          />

          <div className="flex flex-col sm:flex-row gap-2 items-start sm:items-center">
            <input
              type="text"
              value={customBlock}
              onChange={(e) => setCustomBlock(e.target.value)}
              placeholder="追加で隠したい固有名詞（カンマ区切り）"
              className="w-full sm:w-72 rounded-xl border border-slate-300 px-3 py-2 text-xs"
            />
            <button
              type="submit"
              disabled={loading || !rawInput.trim()}
              className="inline-flex items-center justify-center gap-2 bg-indigo-700 hover:bg-indigo-800 disabled:opacity-50 text-white text-sm font-bold px-5 py-2.5 rounded-xl ml-auto"
            >
              <Send className="w-4 h-4" />
              {loading ? '3AIが整理中...' : '黒子筆を通して3AIに相談'}
            </button>
          </div>
        </form>

        {/* 黒子筆のリアルタイム・マスキング確認 */}
        {rawInput.trim() && (
          <div className="mt-4 p-3.5 rounded-xl bg-slate-900 text-slate-100 text-xs space-y-1.5">
            <div className="font-bold text-sky-300 flex items-center justify-between">
              <span>🛡️ 黒子筆ローカル関所 通過後の送信テキスト（プレビュー）</span>
              <span>検出マスク：{maskPreview.replacements.length}件</span>
            </div>
            <div className="text-slate-200 leading-relaxed">{maskPreview.maskedText}</div>
          </div>
        )}
      </div>

      {result && (
        <div className="space-y-4">
          {result.safetyAlert?.triggered && (
            <div className="p-4 rounded-xl bg-rose-50 border border-rose-300 text-rose-900 text-sm">
              <div className="font-bold flex items-center gap-1.5 mb-1">
                <AlertTriangle className="w-4 h-4" /> 大切なお知らせ
              </div>
              <p className="mb-2">{result.safetyAlert.message}</p>
              <div className="flex flex-wrap gap-2">
                {result.safetyAlert.contacts?.map((c) => (
                  <span key={c.phone} className="bg-white border border-rose-200 px-3 py-1 rounded-lg text-xs font-bold">
                    {c.name}: {c.phone}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {result.perspectives.map((p, idx) => (
              <div key={idx} className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
                <div className="text-xs font-bold text-indigo-700 mb-1.5">視点 {idx + 1}：{p.role}</div>
                <p className="text-sm text-slate-700 leading-relaxed">{p.message}</p>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <button
                type="button"
                onClick={() => setShowTrace(!showTrace)}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-slate-900"
              >
                <Eye className="w-4 h-4" />
                Tsugumi 透明性ログ（AIがどう考えたか）を{showTrace ? '閉じる' : '見る'}
              </button>
              {showTrace && (
                <ul className="mt-2 text-xs text-slate-500 list-disc pl-5 space-y-1">
                  {result.tsugumiTrace.map((t, i) => (
                    <li key={i}>{t}</li>
                  ))}
                </ul>
              )}
            </div>

            <button
              type="button"
              onClick={() => onSaveClosingStone(result.closingStoneTitle, maskPreview.maskedText)}
              className="inline-flex items-center gap-1.5 bg-emerald-700 hover:bg-emerald-800 text-white text-xs sm:text-sm font-bold px-4 py-2 rounded-xl"
            >
              <Sparkles className="w-4 h-4" />
              「{result.closingStoneTitle}」として箱庭に置いて手放す
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

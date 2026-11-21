import React, { useState } from 'react';
import { FileCheck2, Copy, Check, Building2, ShieldAlert } from 'lucide-react';
import { supabase, logPocEvent } from '../lib/supabase';

const PRESET_CONSIDERATIONS = [
  '業務の優先順位を週1回15分ですり合わせたい',
  '突発的な割り込み依頼は、締切とのトレードオフを相談したい',
  '通院・休息のため、定時退社や時差出勤の相談をしたい',
  'チャットや会議の結論をテキストで残してもらえると安心できる',
];

export const CareCardBuilder: React.FC = () => {
  const [selectedItems, setSelectedItems] = useState<string[]>([PRESET_CONSIDERATIONS[0]]);
  const [customNote, setCustomNote] = useState('');
  const [approved, setApproved] = useState(false);
  const [shareUrl, setShareUrl] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [issuing, setIssuing] = useState(false);

  const toggleItem = (item: string) => {
    setSelectedItems((prev) => (prev.includes(item) ? prev.filter((i) => i !== item) : [...prev, item]));
  };

  const cardText = [
    '【業務上の配慮希望カード（Haco 復職・働き方ナビ）】',
    ...selectedItems.map((i) => `・${i}`),
    ...(customNote.trim() ? [`・補足：${customNote.trim()}`] : []),
    '※ 本カードは本人の同意・確認のもと作成されており、個人の心理記録や日記データは一切含まれていません。',
  ].join('\n');

  const handleIssueCard = async () => {
    if (!approved) return;
    setIssuing(true);
    try {
      await logPocEvent('care_card', 'care_card_issued');
      if (supabase) {
        const { data } = await supabase.functions.invoke('haco-care-card', {
          body: {
            approvedByUser: true,
            cardPayload: { items: selectedItems, customNote: customNote.trim() },
          },
        });
        if (data?.share_token) {
          setShareUrl(`${window.location.origin}${window.location.pathname}?care_token=${data.share_token}`);
          return;
        }
      }
      setShareUrl('ローカル確認モード：テキストをコピーして上司・人事へ共有できます');
    } finally {
      setIssuing(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(cardText);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm">
        <div className="flex items-center gap-2 mb-2">
          <FileCheck2 className="w-5 h-5 text-sky-600" />
          <h2 className="text-lg font-bold text-slate-900">復職ナビ：本人承認「職場配慮カード」作成</h2>
        </div>
        <p className="text-xs text-slate-600 mb-4">
          Hacoはあなたの日記や心理スコアを会社に勝手に送りません。<strong>あなた自身が選んで承認した「業務上の配慮事項」だけ</strong>をカード化して共有できます。
        </p>

        <div className="space-y-2 mb-4">
          {PRESET_CONSIDERATIONS.map((item) => (
            <label
              key={item}
              className="flex items-start gap-2.5 p-3 rounded-xl border border-slate-200 hover:bg-slate-50 cursor-pointer text-sm"
            >
              <input
                type="checkbox"
                checked={selectedItems.includes(item)}
                onChange={() => toggleItem(item)}
                className="mt-1 rounded border-slate-300"
              />
              <span>{item}</span>
            </label>
          ))}
        </div>

        <input
          type="text"
          value={customNote}
          onChange={(e) => setCustomNote(e.target.value)}
          placeholder="自分で追記したい配慮事項があれば（任意）"
          className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm mb-4"
        />

        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-xs whitespace-pre-wrap text-slate-700 mb-4">
          {cardText}
        </div>

        <label className="flex items-center gap-2 text-xs font-bold text-slate-800 mb-4 cursor-pointer">
          <input
            type="checkbox"
            checked={approved}
            onChange={(e) => setApproved(e.target.checked)}
            className="rounded border-slate-300"
          />
          上記の内容のみを共有することに同意します（日記・悩み本文は含まれません）
        </label>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            disabled={!approved || issuing}
            onClick={handleIssueCard}
            className="bg-sky-700 hover:bg-sky-800 disabled:opacity-40 text-white text-sm font-bold px-5 py-2.5 rounded-xl"
          >
            {issuing ? '発行中...' : '本人承認カードを発行する'}
          </button>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 border border-slate-300 hover:bg-slate-50 text-slate-800 text-sm font-bold px-4 py-2.5 rounded-xl"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
            {copied ? 'コピーしました' : 'カード文面をコピー'}
          </button>
        </div>

        {shareUrl && (
          <div className="mt-3 p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 font-semibold">
            ✅ {shareUrl}
          </div>
        )}
      </div>

      {/* B2B Backfull 設計の透明性開示 */}
      <div className="bg-slate-900 text-slate-100 rounded-2xl p-5 sm:p-6">
        <div className="flex items-center gap-2 text-sky-300 font-bold text-sm mb-2">
          <Building2 className="w-4 h-4" />
          法人導入時の約束（Backfull 客観ROI方式）
        </div>
        <p className="text-xs text-slate-300 leading-relaxed mb-3">
          従来アプリのように「社員の心のスコアを部署別に集計して人事に提出する」仕組みは廃止しました。企業側が確認できるのは<strong>「利用人数」と「企業側が元々持つ勤怠・休職率・離職率の変化」の照合結果のみ</strong>です。
        </p>
        <div className="inline-flex items-center gap-1.5 text-xs text-amber-300 bg-amber-950/60 border border-amber-700/60 px-3 py-1.5 rounded-lg">
          <ShieldAlert className="w-3.5 h-3.5" />
          あなたの本音・悩みログが会社や管理者に閲覧されることは技術的に不可能です。
        </div>
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import { HeartHandshake, AlertCircle, Send } from 'lucide-react';
import { invokeHacoDialogue, KidsResponse } from '../lib/supabase';

const EASY_CHOICES = [
  'きょう、ちょっとイヤなことがあった',
  'なんだかモヤモヤしてねむれない',
  'ともだちやせんせいのことでなやんでいる',
  'だれにもいえなくて、ひとりぼっちなきぶん',
];

export const KidsMode: React.FC = () => {
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [res, setRes] = useState<KidsResponse | null>(null);

  const askKidsAI = async (message: string) => {
    if (!message.trim()) return;
    setLoading(true);
    try {
      const data = await invokeHacoDialogue<KidsResponse>({
        mode: 'kids',
        maskedText: message,
      });
      setRes(data);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-5">
      <div className="bg-rose-50/60 rounded-2xl border border-rose-200 p-5 sm:p-6 shadow-sm">
        <div className="flex items-center gap-2 mb-2">
          <HeartHandshake className="w-5 h-5 text-rose-600" />
          <h2 className="text-lg font-bold text-slate-900">こども・かぞく やさしいきもちモード</h2>
        </div>
        <p className="text-xs text-slate-700 mb-4">
          むずかしいことばはつかわないよ。おこったり「がんばれ」とおしつけたりもしません。いまのきもちに近いボタンをえらぶか、すこしだけおしえてね。
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-4">
          {EASY_CHOICES.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => {
                setText(c);
                askKidsAI(c);
              }}
              className="text-left bg-white hover:bg-rose-50 border border-rose-200 rounded-xl p-3 text-sm font-bold text-slate-800 transition-colors"
            >
              {c}
            </button>
          ))}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            askKidsAI(text);
          }}
          className="flex flex-col sm:flex-row gap-2"
        >
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="ひらがなだけでもだいじょうぶだよ"
            className="flex-1 rounded-xl border border-rose-200 bg-white px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-rose-400"
          />
          <button
            type="submit"
            disabled={loading || !text.trim()}
            className="inline-flex items-center justify-center gap-1.5 bg-rose-600 hover:bg-rose-700 disabled:opacity-50 text-white text-sm font-bold px-5 py-2.5 rounded-xl"
          >
            <Send className="w-4 h-4" />
            {loading ? 'きいているよ...' : 'はなしてみる'}
          </button>
        </form>
      </div>

      {res && (
        <div className="bg-white rounded-2xl border border-rose-200 p-5 space-y-4 shadow-sm">
          {res.safetyAlert?.triggered && (
            <div className="p-4 rounded-xl bg-rose-100 border border-rose-300 text-rose-950 text-sm">
              <div className="font-bold flex items-center gap-1.5 mb-1">
                <AlertCircle className="w-4 h-4" /> あなたをまもるためのあんない
              </div>
              <p className="mb-2">{res.safetyAlert.message}</p>
              <div className="flex flex-wrap gap-2">
                {res.safetyAlert.contacts?.map((c) => (
                  <span key={c.phone} className="bg-white px-3 py-1 rounded-lg text-xs font-bold border border-rose-200">
                    {c.name}: {c.phone}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div>
            <div className="text-xs font-bold text-rose-600 mb-1">Hacoからのおへんじ</div>
            <p className="text-base text-slate-800 leading-relaxed">{res.gentleReply}</p>
          </div>

          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
            <div className="text-xs font-bold text-amber-800 mb-1">つぎのやさしいしつもん</div>
            <p className="text-sm font-bold text-slate-900">{res.nextEasyQuestion}</p>
            <p className="text-xs text-slate-600 mt-1">おすすめの色：{res.stoneColorHint}</p>
          </div>
        </div>
      )}
    </div>
  );
};

// Supabase Edge Function: haco-dialogue
// 改良版アプリ『Haco（ハコ）』専用・ステートレスAI推論プロキシ
// 原則:
// 1. 受け取ったテキスト（端末側の「黒子筆」ローカル関所で固有名詞マスク済み）は DB に一切保存しない（ゼロログ）。
// 2. 3つのモードに対応:
//    - "council": 3AI（内なる評議会：受容・整理・次の一手）＋ Tsugumi（思考プロセス透明化）
//    - "hiraku": 事前予行演習（相手役シミュレーション＋角が立たない言い回し3案）
//    - "kids": 子ども用やさしい質問モード（「喝」禁止＋危機キーワード時は相談窓口案内）

import "jsr:@supabase/functions-js/edge-runtime.d.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

type HacoMode = "council" | "hiraku" | "kids";

interface HacoRequest {
  mode: HacoMode;
  maskedText: string;
  topic?: string;
  rehearsalTarget?: string; // hiraku用: 上司 / 同僚 / 家族 / 取引先
  rehearsalGoal?: string;   // hiraku用: 相談する / 断る / 調整する
}

const CRISIS_KEYWORDS = [
  "死にたい", "消えたい", "しにたい", "きえたい", "いじめ", "殴られ", "たたかれ", "助けて", "たすけて", "自殺", "リスカ",
];

function detectCrisis(text: string): boolean {
  return CRISIS_KEYWORDS.some((kw) => text.includes(kw));
}

function buildSystemPrompt(req: HacoRequest): string {
  if (req.mode === "kids") {
    return `あなたは『Haco（ハコ）』の子ども用やさしい相談パートナーです。
絶対に「喝を入れる」「叱る」「お説教する」「頑張れと押し付ける」表現を使わないでください。
ひらがなを多めに使い、短くあたたかい言葉で、子どもの気持ちをそのまま受け止めてください。
必ず以下のJSON形式のみで返答してください：
{
  "gentleReply": "やさしい共感と受け止めのメッセージ（80〜140文字）",
  "nextEasyQuestion": "はい/いいえ や ひとことで答えられる簡単な次の質問",
  "stoneColorHint": "今のきもちに合うやさしい色の提案（例: あたたかいオレンジ / しずかな水色）",
  "tsugumiTrace": ["ステップ1: どんなきもちか受け止めた", "ステップ2: むりさせない質問をえらんだ"]
}`;
  }

  if (req.mode === "hiraku") {
    const target = req.rehearsalTarget || "上司・相手";
    const goal = req.rehearsalGoal || "気持ちを伝える・断る";
    return `あなたは『Haco（ハコ）』の事前予行演習（HIRAKU）コーチです。
ユーザーが「${target}」に対して「${goal}」を伝える前に、傷つかずに試せる安全なリハーサルを行います。
※入力文中の [Aさん] や [B社] などの伏せ字はプライバシー保護のためそのまま維持してください。
必ず以下のJSON形式のみで返答してください：
{
  "simulatedReaction": "相手（${target}）が返しそうな現実的な反応の予測（穏やか〜少し忙しいケース）",
  "phrases": [
    { "style": "クッション＋事実ベース（一番角が立たない）", "text": "そのまま使える具体的なセリフ" },
    { "style": "代替案セット型（前向きに断る・調整する）", "text": "そのまま使える具体的なセリフ" },
    { "style": "短く率直型（負担を減らす）", "text": "そのまま使える具体的なセリフ" }
  ],
  "rehearsalTip": "本番で自分を守るためのワンポイント助言（60〜100文字）",
  "tsugumiTrace": [
    "相手の立場と摩擦ポイントを整理した",
    "心理的負担が少ない3つの言い回しを生成した"
  ]
}`;
  }

  // デフォルト: council (3AI 内なる評議会 + Tsugumi透明性)
  return `あなたは『Haco（ハコ）』の「3AI 内なる評議会」です。
宗教用語（禅・仏教・説教）は一切使わず、現代的で静かな言葉遣いで、ユーザーのモヤモヤを3つの異なる視点から整理してください。
※入力文中の [Aさん] などの伏せ字はプライバシー保護のためそのまま維持してください。
必ず以下のJSON形式のみで返答してください：
{
  "perspectives": [
    { "role": "受容とねぎらい", "message": "感情を否定せず受け止める言葉（80〜120文字）" },
    { "role": "構造の整理", "message": "自分で変えられることと変えられないことの切り分け（80〜120文字）" },
    { "role": "今夜の小さな一歩", "message": "今すぐできる負担の少ない行動や手放し方（80〜120文字）" }
  ],
  "closingStoneTitle": "今夜、箱庭に置いて手放す石の名前（例：『ひとまず明日に回す石』）",
  "tsugumiTrace": [
    "1. 感情の負荷ポイント（${req.topic || "日常のモヤモヤ"}）を特定",
    "2. コントロール可能な範囲と手放すべき重荷を分離",
    "3. 睡眠や休息を妨げない穏やかな締めくくりを選択"
  ]
}`;
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    const body: HacoRequest = await req.json();
    const maskedText = (body.maskedText || "").trim();

    if (!maskedText) {
      return new Response(JSON.stringify({ error: "maskedText is required" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // 子どもモード・通常モード共通の危機検知ガード（DB保存なし・即座に窓口案内を付与）
    const isCrisis = detectCrisis(maskedText);

    const apiKey = Deno.env.get("OPENROUTER_API_KEY");
    if (!apiKey) {
      return new Response(
        JSON.stringify({ error: "OPENROUTER_API_KEY is not configured" }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const requestedModel = Deno.env.get("OPENROUTER_MODEL") || "google/gemini-2.5-flash";
    const systemPrompt = buildSystemPrompt(body);

    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        "HTTP-Referer": "https://noguchi3564.github.io/enkakuji2/",
        "X-Title": "Haco Mental Care App",
      },
      body: JSON.stringify({
        model: requestedModel,
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: maskedText },
        ],
        response_format: { type: "json_object" },
        temperature: 0.5,
      }),
    });

    if (!response.ok) {
      const errText = await response.text();
      return new Response(
        JSON.stringify({ error: "OpenRouter API error", details: errText }),
        { status: response.status, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const data = await response.json();
    const rawContent = data.choices?.[0]?.message?.content || "{}";
    const cleaned = rawContent.replace(/^```json\s*/i, "").replace(/```\s*$/i, "").trim();
    const parsed = JSON.parse(cleaned);

    return new Response(
      JSON.stringify({
        ...parsed,
        safetyAlert: isCrisis
          ? {
              triggered: true,
              message: "とてもつらい気持ちを抱えているのですね。ひとりで抱え込まず、安心できる相談窓口ともつながれます。",
              contacts: [
                { name: "チャイルドライン（18歳まで・無料）", phone: "0120-99-7777" },
                { name: "よりそいホットライン（24時間・無料）", phone: "0120-279-338" },
              ],
            }
          : { triggered: false },
      }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (err) {
    return new Response(
      JSON.stringify({ error: err instanceof Error ? err.message : "Unknown error" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});

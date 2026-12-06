// ==========================================
// 1. Multi-language Dictionaries & Templates
// ==========================================
const I18N = {
  ja: {
    speechLang: "ja-JP",
    placeholder: "話しかけるか、テキストを入力...",
    send: "送信",
    exportBtn: "JSON出力",
    resetBtn: "記憶リセット",
    legPos: "ポジティブ",
    legNeu: "ニュートラル",
    legNeg: "ネガティブ",
    thinking: "記憶を辿っています...",
    welcome: "こんにちは。あなたの言葉や体験を聞かせてください。話した内容から、あなただけの「記憶ネットワーク」が右側に少しずつ形作られていきます。",
    samples: [
      "昨日、静かな図書館に行ったんです",
      "最近ミステリー小説を読むのにハマっています",
      "休日はカフェでコーヒーを飲むのが好きです",
      "最近ちょっと仕事が忙しくて疲れています"
    ],
    stopwords: new Set([
      "これ", "それ", "あれ", "この", "その", "あの", "ここ", "そこ", "あそこ",
      "私", "わたし", "僕", "俺", "あなた", "自分", "こと", "もの", "ため", "よう",
      "さん", "くん", "ちゃん", "ます", "です", "ました", "でした", "ない", "ある",
      "いる", "する", "なる", "できる", "思う", "言う", "行く", "来る", "見る",
      "から", "まで", "より", "ほど", "だけ", "など", "とか", "って", "という",
      "ので", "のに", "けど", "けれど", "しかし", "そして", "それで", "でも",
      "ん", "の", "に", "を", "は", "が", "と", "で", "へ", "や", "も", "か", "な", "ね", "よ",
      "だ", "た", "て", "ている", "てる", "てた", "てます", "最近", "今日", "昨日", "明日",
      "ちょっと", "すごく", "とても", "かなり", "なんか", "感じ", "気"
    ]),
    posWords: new Set(["好き", "楽しい", "嬉しい", "最高", "落ち着く", "静か", "面白い", "美味しい", "幸せ", "癒される", "ハマって", "良い", "いい", "素敵"]),
    negWords: new Set(["疲れ", "疲れた", "疲れて", "忙しい", "忙しくて", "辛い", "悲しい", "不安", "嫌い", "苦手", "大変", "しんどい", "眠い", "困った"]),
    templates: {
      connectMemory: [
        "「{curr}」のお話ですね。前に出た「{prev}」の記憶とも繋がっていそうですが、そこではどんなことが印象に残っていますか？",
        "なるほど、「{curr}」ですか。先ほどの「{prev}」の話とも少し重なりますね。普段からよく関連して考えることが多いですか？",
        "「{curr}」と「{prev}」が頭の中で結びついてきました。あなたにとって、この2つはどんな関係がありますか？",
        "おっ、「{curr}」ですね！そういえばさっきの「{prev}」とは、時期や場面も同じ頃の話ですか？",
        "「{curr}」を聞いていて、先ほどの「{prev}」のエピソードを思い出しました。何か共通するきっかけがあったんですか？",
        "なるほど、そこに「{curr}」が繋がってくるんですね。「{prev}」の話も含めて、情景が浮かんできました。",
        "「{curr}」と「{prev}」がリンクしましたね。どちらかというと、最近よく思い出すのはどちらですか？",
        "「{prev}」に続いて「{curr}」の話ですね。その一連の体験の中で、一番楽しかった瞬間はどれでしたか？"
      ],
      connectSemantic: [
        "「{curr}」ですね！そういえば同じ『{group}』の話題として、前に「{prev}」のお話も出ていましたよね。どちらがより印象深いですか？",
        "同じ『{group}』つながりで、「{prev}」と「{curr}」が記憶の中で近づきました。昔からこのあたりがお好きなんですか？",
        "なるほど、「{curr}」も『{group}』の記憶ですね。前に話していた「{prev}」とはまた違った良さがありますか？",
        "「{prev}」に続いて「{curr}」も『{group}』ですね！その分野にはかなり思い出が詰まっていそうです。"
      ],
      positive: [
        "「{curr}」にすごく前向きなエネルギーを感じます。どんなところが一番お気に入りなんですか？",
        "「{curr}」の話、素敵ですね。それをしている時はどんな気持ちになりますか？",
        "「{curr}」が好きなんですね！周りの人にもおすすめしたくなるくらいのお気に入りですか？",
        "いい話ですね。「{curr}」の魅力にハマったきっかけは何だったんですか？"
      ],
      negative: [
        "「{curr}」のことで少し負担がかかっているのかもしれませんね。無理のない範囲で、どうやって気分転換をしていますか？",
        "それは少し大変そうですね…。「{curr}」に関して、誰かに話したり休んだりする時間は取れていますか？",
        "「{curr}」は少しエネルギーを使いますよね。そういう時、ほっと一息つける場所や習慣はありますか？",
        "なるほど、「{curr}」で少しお疲れなんですね。今日このあと、ゆっくりできそうですか？"
      ],
      experience: [
        "「{curr}」での出来事なんですね！その時、一番記憶に残っている光景や音はありますか？",
        "「{curr}」のエピソード、すごく臨場感がありますね。それは誰かと一緒にいた時のことですか？",
        "へえ、「{curr}」を体験されたんですね。やってみて思っていたのと違った点などはありましたか？",
        "「{curr}」のお話、面白いですね。その前後にはどんなことをしていたんですか？",
        "なるほど、「{curr}」ですか！今でもふと思い出すことがある記憶なんですね。"
      ],
      preference: [
        "「{curr}」がお気に入りなんですね。特にどんなタイミングや気分で触れることが多いですか？",
        "「{curr}」の良さ、わかります。こだわりポイントがあればぜひ教えてください！",
        "「{curr}」に惹かれるんですね。昔からずっと好きなものですか？"
      ],
      pos_state: [
        "「{curr}」のおかげで良い気分になれているんですね！そういう時間って大事ですよね。",
        "「{curr}」があることでリフレッシュできている感じが伝わってきます。"
      ],
      neg_state: [
        "「{curr}」の件、少し引っかかっているんですね。無理に急がず、自分のペースで進められそうですか？",
        "「{curr}」が気になっているんですね。もし少し楽になるとしたら、何が一番助けになりそうですか？"
      ],
      plan_thought: [
        "「{curr}」について考えているんですね。まず最初にやってみたい小さな一歩は何ですか？",
        "「{curr}」への興味、いいですね！実現したらどんな気分になりそうですか？",
        "なるほど、「{curr}」を視野に入れているんですね。情報収集などはもう始めていますか？"
      ],
      general: [
        "「{curr}」という言葉が記憶に残りました。それについて、もう少し詳しく教えてもらえますか？",
        "なるほど、「{curr}」ですね。それは最近の出来事ですか、それとも昔から興味があることですか？",
        "「{curr}」について、もう少しエピソードがあればぜひ聞かせてください。",
        "「{curr}」が気になりました。あなたにとってどんな存在・場所ですか？"
      ],
      fallback: [
        "なるほど、もう少し具体的にどんな場面だったか教えていただけますか？",
        "そのお話、とても興味深いです。そのとき一番強く感じたのはどんなことでしたか？"
      ]
    }
  },
  en: {
    speechLang: "en-US",
    placeholder: "Speak or type a message...",
    send: "Send",
    exportBtn: "Export JSON",
    resetBtn: "Reset Memory",
    legPos: "Positive",
    legNeu: "Neutral",
    legNeg: "Negative",
    thinking: "Connecting memories...",
    welcome: "Hello! Tell me about your day, thoughts, or interests. As we talk, your personal memory network will grow on the right.",
    samples: [
      "I went to a quiet library yesterday",
      "I have been really into mystery novels lately",
      "I love drinking coffee at a cozy cafe on weekends",
      "Work has been super busy and tiring recently"
    ],
    stopwords: new Set([
      "i", "me", "my", "myself", "we", "our", "you", "your", "he", "she", "it", "they",
      "this", "that", "these", "those", "am", "is", "are", "was", "were", "be", "been",
      "have", "has", "had", "do", "does", "did", "will", "would", "can", "could", "should",
      "a", "an", "the", "and", "but", "if", "or", "because", "as", "until", "while",
      "of", "at", "by", "for", "with", "about", "against", "between", "into", "through",
      "to", "from", "up", "down", "in", "out", "on", "off", "over", "under", "again",
      "very", "really", "just", "so", "too", "quite", "lately", "recently", "yesterday", "today",
      "went", "go", "going", "got", "get", "make", "made", "feel", "feeling", "been", "into", "lot"
    ]),
    posWords: new Set(["love", "like", "enjoy", "happy", "great", "good", "quiet", "cozy", "peaceful", "fun", "interesting", "amazing", "relaxing"]),
    negWords: new Set(["tired", "tiring", "busy", "stressed", "sad", "hard", "difficult", "anxious", "hate", "boring", "exhausted", "worried"]),
    templates: {
      connectMemory: [
        "Interesting that you mention \"{curr}\". It seems connected to \"{prev}\" from earlier—how do those two fit together for you?",
        "Got it, \"{curr}\". That reminds me of \"{prev}\" you brought up before. What stands out most about it?",
        "I see a link forming between \"{curr}\" and \"{prev}\". Could you share a bit more about that?"
      ],
      positive: [
        "You sound really positive about \"{curr}\"! What do you enjoy most about it?",
        "\"{curr}\" sounds wonderful. How does it usually make you feel?"
      ],
      negative: [
        "It sounds like \"{curr}\" has been weighing on you. How do you usually unwind when things get like that?",
        "That sounds tough regarding \"{curr}\". Have you had a chance to take a break?"
      ],
      general: [
        "\"{curr}\" stood out to me. Could you tell me a bit more about it?",
        "I've noted \"{curr}\" in your memory graph. Is this something new for you, or a longtime interest?",
        "Tell me more about \"{curr}\"—what happened?"
      ],
      fallback: [
        "I see. Could you share a little more detail about what that was like?",
        "That's interesting—what was the strongest impression it left on you?"
      ]
    }
  },
  zh: {
    speechLang: "zh-CN",
    placeholder: "请说话或输入内容...",
    send: "发送",
    exportBtn: "导出 JSON",
    resetBtn: "重置记忆",
    legPos: "积极",
    legNeu: "中性",
    legNeg: "消极",
    thinking: "正在整理记忆...",
    welcome: "你好！请和我分享你的日常、想法或兴趣。随着我们的对话，右侧会逐渐生成属于你的“记忆网络图”。",
    samples: [
      "昨天我去了一家很安静的图书馆",
      "最近我特别喜欢看推理小说",
      "周末我喜欢在咖啡馆喝咖啡",
      "最近工作太忙了，感觉有点累"
    ],
    stopwords: new Set([
      "我", "你", "他", "她", "它", "我们", "你们", "这", "那", "这个", "那个",
      "的", "了", "着", "过", "是", "在", "有", "和", "与", "跟", "就", "也", "都",
      "很", "非常", "太", "有点", "比较", "最近", "今天", "昨天", "明天", "去", "来",
      "做", "看", "说", "想", "觉得", "感觉", "一家", "一个", "一些", "什么", "怎么", "吗", "呢", "吧", "啊"
    ]),
    posWords: new Set(["喜欢", "开心", "高兴", "安静", "舒服", "有趣", "棒", "好", "享受", "放松", "热爱"]),
    negWords: new Set(["累", "忙", "辛苦", "难过", "烦", "焦虑", "讨厌", "压力", "困", "疲惫", "糟糕"]),
    templates: {
      connectMemory: [
        "提到了“{curr}”呢。这好像和之前聊过的“{prev}”有些关联，对你来说这两者之间有什么故事吗？",
        "原来是“{curr}”。这让我想起你刚才提到的“{prev}”，它们对你来说意味着什么呢？",
        "“{curr}”和“{prev}”在你的记忆网络里连接起来了。能再多聊聊这方面的感受吗？"
      ],
      positive: [
        "能感受到你对“{curr}”非常喜欢！最吸引你的是哪一点呢？",
        "“{curr}”听起来很棒，做这件事的时候你通常是什么心情？"
      ],
      negative: [
        "听起来“{curr}”让你有点辛苦。遇到这种情况时，你通常会怎么放松自己？",
        "关于“{curr}”，确实不容易啊。最近有时间好好休息一下吗？"
      ],
      general: [
        "我记下了“{curr}”。关于这件事，能再多跟我分享一些细节吗？",
        "原来如此，“{curr}”呀。这是最近才开始的，还是一直以来的习惯呢？",
        "能再聊聊“{curr}”吗？当时发生了什么让你印象深刻的事？"
      ],
      fallback: [
        "嗯嗯，能再具体说说当时的情景吗？",
        "很有意思的分享，当时你最强烈的感受是什么？"
      ]
    }
  }
};

// ==========================================
// 2. Lightweight NLP & Tiny Trained Model
// ==========================================
function charTypeJa(ch) {
  const code = ch.charCodeAt(0);
  if ((code >= 0x4e00 && code <= 0x9fff) || ch === "々") return "K";
  if ((code >= 0x30a0 && code <= 0x30ff) || ch === "ー") return "A";
  if (code >= 0x3040 && code <= 0x309f) return "H";
  if ((ch >= "a" && ch <= "z") || (ch >= "A" && ch <= "Z")) return "E";
  if (ch >= "0" && ch <= "9") return "D";
  return "S";
}

function extractBioFeaturesJa(text, i, prevTag, prev2Tag) {
  const n = text.length;
  const c0 = text[i];
  const cm1 = i - 1 >= 0 ? text[i - 1] : "^";
  const cm2 = i - 2 >= 0 ? text[i - 2] : "^";
  const cp1 = i + 1 < n ? text[i + 1] : "$";
  const cp2 = i + 2 < n ? text[i + 2] : "$";

  const t0 = charTypeJa(c0);
  const tm1 = cm1 !== "^" ? charTypeJa(cm1) : "^";
  const tm2 = cm2 !== "^" ? charTypeJa(cm2) : "^";
  const tp1 = cp1 !== "$" ? charTypeJa(cp1) : "$";
  const tp2 = cp2 !== "$" ? charTypeJa(cp2) : "$";

  const samePrev = t0 === tm1 ? "1" : "0";
  const sameNext = t0 === tp1 ? "1" : "0";

  return [
    "bias",
    `c0=${c0}`,
    `cm1=${cm1}`,
    `cp1=${cp1}`,
    `c-1_0=${cm1}${c0}`,
    `c0_1=${c0}${cp1}`,
    `c-2_0=${cm2}${cm1}${c0}`,
    `c0_2=${c0}${cp1}${cp2}`,
    `t0=${t0}`,
    `t-1_0=${tm1}${t0}`,
    `t0_1=${t0}${tp1}`,
    `t-1_0_1=${tm1}${t0}${tp1}`,
    `t-2_0=${tm2}${tm1}${t0}`,
    `t0_2=${t0}${tp1}${tp2}`,
    `same_p=${samePrev}_${t0}`,
    `same_n=${sameNext}_${t0}`,
    `pt=${prevTag}`,
    `pt2=${prev2Tag}_${prevTag}`,
    `pt_t0=${prevTag}_${t0}`,
    `pt_same=${prevTag}_${samePrev}_${t0}`,
    `pt_c0=${prevTag}_${c0}`,
    `cm1_t0=${cm1}_${t0}`,
    `t0_cp1=${t0}_${cp1}`
  ];
}

function extractTextFeaturesJa(text) {
  const feats = ["bias"];
  const padded = `^${text}$`;
  for (let i = 0; i < padded.length - 1; i++) feats.push(`2g=${padded.slice(i, i + 2)}`);
  for (let i = 0; i < padded.length - 2; i++) feats.push(`3g=${padded.slice(i, i + 3)}`);
  if (text.length >= 2) feats.push(`end2=${text.slice(-2)}`);
  if (text.length >= 3) feats.push(`end3=${text.slice(-3)}`);
  if (text.length >= 4) feats.push(`end4=${text.slice(-4)}`);
  return feats;
}

function predictLinear(modelPart, feats) {
  let bestLb = modelPart.labels[0];
  let bestScore = -1e18;
  for (const lb of modelPart.labels) {
    const w = modelPart.weights[lb];
    let score = 0;
    for (const f of feats) {
      if (w[f] !== undefined) score += w[f];
    }
    if (score > bestScore) {
      bestScore = score;
      bestLb = lb;
    }
  }
  return bestLb;
}

function splitClausesJa(text) {
  // Split at Japanese contrast/clause boundaries while keeping meaning intact
  const parts = text
    .split(/(?:けど、|けれど、|しかし、|だが、|でも、|けど|けれど|のに|から、|ので、|、)/)
    .map((s) => s.trim())
    .filter((s) => s.length > 0);
  return parts.length > 0 ? parts : [text];
}

function hasNegationJa(clause) {
  return /(じゃない|ではない|なかった|ません|くない|嫌い|苦手|やめた|無理|行けな|できな)/.test(clause);
}

const JA_NON_NODE_WORDS = new Set([
  "たくさん", "いっぱい", "よく", "ずっと", "少し", "かなり", "とても", "すごく",
  "記憶", "思い出", "こと", "もの", "ため", "よう", "感じ", "私", "僕", "俺", "自分"
]);

function extractKeywordsBioJa(clause, m) {
  let prevTag = "O";
  let prev2Tag = "O";
  const predTags = [];
  for (let i = 0; i < clause.length; i++) {
    const feats = extractBioFeaturesJa(clause, i, prevTag, prev2Tag);
    const tag = predictLinear(m.bio, feats);
    predTags.push(tag);
    prev2Tag = prevTag;
    prevTag = tag;
  }

  // Hybrid: snap BIO predictions to Intl.Segmenter word boundaries
  // Prevents partial-word splits like "さん釣" while still merging compound nouns
  const segmenter = new Intl.Segmenter("ja", { granularity: "word" });
  const segs = [];
  for (const s of segmenter.segment(clause)) {
    segs.push({ text: s.segment, start: s.index, end: s.index + s.segment.length, isWordLike: s.isWordLike });
  }

  const rawSpans = [];
  let buf = "";

  for (let idx = 0; idx < segs.length; idx++) {
    const seg = segs[idx];
    if (!seg.isWordLike || JA_NON_NODE_WORDS.has(seg.text)) {
      if (buf) { rawSpans.push(buf); buf = ""; }
      continue;
    }

    // Check if this segment is a verb/adjective stem followed by inflectional kana
    const nextSeg = segs[idx + 1];
    const isInflectedStem =
      nextSeg &&
      /^[っったてういきぎしちにびみりれらな]/.test(nextSeg.text) &&
      /^[\u4e00-\u9fff]{1,2}$/.test(seg.text);

    if (isInflectedStem) {
      if (buf) { rawSpans.push(buf); buf = ""; }
      continue;
    }

    // Count BIO active ratio inside this exact word boundary
    let activeCount = 0;
    for (let k = seg.start; k < seg.end; k++) {
      if (predTags[k] === "B" || predTags[k] === "I") activeCount++;
    }
    const hasKanjiOrKata = /[\u4e00-\u9fff\u30a0-\u30ff]/.test(seg.text);
    const isHiraganaParticle = /^[\u3040-\u309f]{1,2}$/.test(seg.text) && /^(を|が|に|へ|で|と|の|は|も|や|か|な|ね|よ|て|た|だ|ます|です|ある|いる|ない)$/.test(seg.text);
    const isBeforeCaseParticle =
      nextSeg &&
      /^(を|が|に|へ|で)$/.test(nextSeg.text) &&
      (hasKanjiOrKata || seg.text.length >= 2) &&
      !/[っったて]$/.test(seg.text);

    const isBeforeKanjiAndCase =
      nextSeg &&
      /^[\u4e00-\u9fff]+$/.test(seg.text) &&
      /^[\u4e00-\u9fff]{1,2}$/.test(nextSeg.text) &&
      segs[idx + 2] &&
      /^(を|が|に|へ|で)$/.test(segs[idx + 2].text);

    const isNodeSeg =
      !isHiraganaParticle &&
      ((hasKanjiOrKata ? activeCount >= 1 : activeCount / seg.text.length >= 0.33) ||
        isBeforeCaseParticle ||
        isBeforeKanjiAndCase);

    if (isNodeSeg) {
      buf += seg.text;
    } else {
      if (buf) { rawSpans.push(buf); buf = ""; }
    }
  }
  if (buf) rawSpans.push(buf);
  return rawSpans;
}

function analyzeWithTinyModelJa(text) {
  const m = window.MINDGRAPH_MODEL_JA;
  const clauses = splitClausesJa(text);

  const keywords = [];
  const seen = new Set();
  let weightedSentSum = 0;
  let weightTotal = 0;
  let finalIntent = "experience";

  clauses.forEach((clause, idx) => {
    const spans = extractKeywordsBioJa(clause, m);
    for (const sp of spans) {
      if (!seen.has(sp)) {
        seen.add(sp);
        keywords.push(sp);
      }
    }

    const tFeats = extractTextFeaturesJa(clause);
    const clauseIntent = predictLinear(m.intent, tFeats);
    let clauseSent = parseInt(predictLinear(m.sentiment, tFeats), 10);

    // Kernel coordination + negation scope inversion for non-Transformer model
    if (hasNegationJa(clause)) {
      if (clauseSent > 0) clauseSent = -1;
    } else if (clauseIntent === "preference" || clauseIntent === "pos_state") {
      clauseSent = 1;
    } else if (clauseIntent === "neg_state") {
      clauseSent = -1;
    }

    // Later clauses (e.g. after けど/でも) carry higher conversational weight
    const w = idx === clauses.length - 1 ? 1.5 : 0.7;
    weightedSentSum += clauseSent * w;
    weightTotal += w;
    finalIntent = clauseIntent;
  });

  const avgSent = weightTotal > 0 ? weightedSentSum / weightTotal : 0;
  const sentiment = avgSent > 0.2 ? 1 : avgSent < -0.2 ? -1 : 0;

  return { keywords, sentiment, intent: finalIntent };
}

function analyzeText(text, lang) {
  if (lang === "ja" && window.MINDGRAPH_MODEL_JA) {
    return analyzeWithTinyModelJa(text);
  }

  const dict = I18N[lang];
  const segmenter = new Intl.Segmenter(lang, { granularity: "word" });
  const rawTokens = [];

  for (const seg of segmenter.segment(text)) {
    if (!seg.isWordLike) continue;
    let word = seg.segment.trim();
    if (lang === "en") word = word.toLowerCase();

    // Filter short particles/single kana in Japanese
    if (lang === "ja" && word.length === 1 && /^[\u3040-\u309F]$/.test(word)) continue;
    if (lang === "en" && word.length < 2) continue;

    rawTokens.push(word);
  }

  // Sentiment calculation
  let sentiment = 0;
  for (const w of rawTokens) {
    if (dict.posWords.has(w)) sentiment += 1;
    if (dict.negWords.has(w)) sentiment -= 1;
  }

  // Filter stopwords & deduplicate while preserving order
  const keywords = [];
  const seen = new Set();
  for (const w of rawTokens) {
    if (dict.stopwords.has(w)) continue;
    if (!seen.has(w)) {
      seen.add(w);
      keywords.push(w);
    }
  }

  return { keywords, sentiment, intent: null };
}

// ==========================================
// 3. Semantic Group Kernel & Memory Graph
// ==========================================
const SEMANTIC_CATEGORIES = [
  {
    id: "nature_water",
    label: "自然・水辺・生き物",
    suffixRe: /(川|山|海|湖|池|森|林|エビ|魚|鳥|虫|花|木|草)$/,
    words: new Set(["うなぎ", "鮒", "手長エビ", "めだか", "かえる", "ほたる", "どじょう", "ざりがに", "泥", "川", "魚釣り", "猫", "犬", "さくら", "ひまわり", "どんぐり", "せみ", "つくし", "たんぽぽ"])
  },
  {
    id: "food",
    label: "食べ物・飲み物",
    suffixRe: /(カレー|ラーメン|ヌードル|うどん|そば|パスタ|パフェ|ケーキ|パン|サンド|ライス|焼き|丼|茶|コーヒー|ラテ|味|弁当|ソーダ)$/,
    words: new Set(["うなぎ", "りんご", "みかん", "いちご", "おにぎり", "たこ焼き", "ペペロンチーノ", "料理", "コーヒー", "紅茶"])
  },
  {
    id: "place",
    label: "場所・施設",
    suffixRe: /(学校|小学校|中学校|高校|大学|ホテル|駅|店|館|園|場|社|寺|カフェ|図書館|駐車場|温泉|川)$/,
    words: new Set(["京都", "泥", "キャンプ場", "水族館", "美術館", "プラネタリウム", "サウナ", "映画館"])
  },
  {
    id: "hobby",
    label: "趣味・体験",
    suffixRe: /(小説|アニメ|映画|音楽|ゲーム|ギター|写真|読書|旅行|散歩|釣り|ヨガ|ランニング|勉強|キャンプ)$/,
    words: new Set(["魚釣り", "ジャズ", "山登り", "電子書籍", "プログラミング", "Python", "ボードゲーム"])
  },
  {
    id: "work_life",
    label: "仕事・日常",
    suffixRe: /(仕事|残業|会議|ワーク|電車|バス|睡眠|健康)$/,
    words: new Set(["仕事", "残業", "在宅ワーク", "通勤電車", "睡眠", "健康", "友達", "家族", "資格"])
  }
];

function getSemanticCategories(word) {
  const matched = [];
  for (const cat of SEMANTIC_CATEGORIES) {
    if (cat.words.has(word) || cat.suffixRe.test(word)) {
      matched.push({ id: cat.id, label: cat.label });
    }
  }
  return matched;
}

const STORAGE_KEY = "mindgraph_memory_v1";

class MemoryGraph {
  constructor() {
    this.nodes = new Map(); // id -> { id, label, count, sentiment, x, y, vx, vy, pulse, episodes: [] }
    this.edges = new Map(); // "a||b" -> { source, target, weight }
    this.workingMemory = new Map(); // word -> activation score (decays each turn)
    this.turns = 0;
    this.load();
  }

  load() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (!saved) return;
      const data = JSON.parse(saved);
      this.turns = data.turns || 0;
      for (const n of data.nodes || []) {
        this.nodes.set(n.id, { ...n, vx: 0, vy: 0, pulse: 0 });
      }
      for (const e of data.edges || []) {
        this.edges.set(this.edgeKey(e.source, e.target), e);
      }
    } catch (err) {
      console.warn("Failed to load memory:", err);
    }
  }

  save() {
    const payload = {
      turns: this.turns,
      nodes: Array.from(this.nodes.values()).map(({ id, label, count, sentiment, categories, x, y, episodes }) => ({
        id, label, count, sentiment, categories: categories || [], x, y, episodes: episodes.slice(-20)
      })),
      edges: Array.from(this.edges.values())
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  }

  reset() {
    this.nodes.clear();
    this.edges.clear();
    this.workingMemory.clear();
    this.turns = 0;
    localStorage.removeItem(STORAGE_KEY);
  }

  edgeKey(a, b) {
    return a < b ? `${a}||${b}` : `${b}||${a}`;
  }

  ingest(text, keywords, sentiment, canvasW, canvasH) {
    this.turns += 1;
    const now = new Date().toLocaleString();

    // 1. Decay existing working memory
    for (const [k, score] of this.workingMemory.entries()) {
      const next = score * 0.65;
      if (next < 0.15) this.workingMemory.delete(k);
      else this.workingMemory.set(k, next);
    }

    // Find strongest previous memory BEFORE adding current keywords
    const previousMemories = Array.from(this.workingMemory.entries())
      .filter(([k]) => !keywords.includes(k))
      .sort((a, b) => b[1] - a[1]);

    // 2. Add/Update Nodes
    for (const kw of keywords) {
      let node = this.nodes.get(kw);
      if (!node) {
        node = {
          id: kw,
          label: kw,
          count: 0,
          sentiment: 0,
          categories: getSemanticCategories(kw).map((c) => c.id),
          x: (canvasW / 2) + (Math.random() - 0.5) * 160,
          y: (canvasH / 2) + (Math.random() - 0.5) * 160,
          vx: 0,
          vy: 0,
          pulse: 1.0,
          episodes: []
        };
        this.nodes.set(kw, node);
        this.linkRelatedNodes(kw);
      } else if (!node.categories) {
        node.categories = getSemanticCategories(kw).map((c) => c.id);
      }
      node.count += 1;
      node.sentiment += sentiment;
      node.pulse = 1.0;
      node.episodes.push({ text, time: now });
    }

    // 3. Add/Strengthen Co-occurrence Edges (within same utterance)
    for (let i = 0; i < keywords.length; i++) {
      for (let j = i + 1; j < keywords.length; j++) {
        this.addEdge(keywords[i], keywords[j], 1.0);
      }
    }

    // 4. Add/Strengthen Cross-turn Context Edges (with top active working memory)
    if (previousMemories.length > 0 && keywords.length > 0) {
      const topPrev = previousMemories[0][0];
      this.addEdge(keywords[0], topPrev, 0.45);
    }

    // 5. Activate current keywords in working memory
    for (const kw of keywords) {
      this.workingMemory.set(kw, 1.0);
    }

    this.save();
    return { previousMemories };
  }

  linkRelatedNodes(kw) {
    const kwCats = new Set(getSemanticCategories(kw).map((c) => c.id));
    for (const [existingId, existingNode] of this.nodes.entries()) {
      if (existingId === kw) continue;
      const isSub =
        (kw.length >= 2 && existingId.length >= 1 && kw.includes(existingId) && !/^[\u3040-\u309f]$/.test(existingId)) ||
        (existingId.length >= 2 && kw.length >= 1 && existingId.includes(kw) && !/^[\u3040-\u309f]$/.test(kw));
      if (isSub) {
        this.addEdge(kw, existingId, 1.2);
      }

      const exCats = existingNode.categories || getSemanticCategories(existingId).map((c) => c.id);
      const shared = exCats.some((c) => kwCats.has(c));
      if (shared) {
        this.addEdge(kw, existingId, 0.65);
      }
    }
  }

  findSemanticMatch(word, excludeSet) {
    const cats = getSemanticCategories(word);
    if (cats.length === 0) return null;
    for (const cat of cats) {
      for (const [id, node] of this.nodes.entries()) {
        if (id === word || excludeSet.has(id)) continue;
        const nodeCats = node.categories || getSemanticCategories(id).map((c) => c.id);
        if (nodeCats.includes(cat.id)) {
          return { nodeId: id, groupLabel: cat.label };
        }
      }
    }
    return null;
  }

  addEdge(a, b, amount) {
    if (a === b) return;
    const key = this.edgeKey(a, b);
    let edge = this.edges.get(key);
    if (!edge) {
      edge = { source: a < b ? a : b, target: a < b ? b : a, weight: 0 };
      this.edges.set(key, edge);
    }
    edge.weight += amount;
  }

  getConnectedNodes(word) {
    const neighbors = [];
    for (const edge of this.edges.values()) {
      if (edge.source === word) neighbors.push({ id: edge.target, weight: edge.weight });
      else if (edge.target === word) neighbors.push({ id: edge.source, weight: edge.weight });
    }
    return neighbors.sort((a, b) => b.weight - a.weight);
  }

  renameNode(oldId, rawNewId) {
    const newId = rawNewId.trim();
    if (!newId || oldId === newId) return this.nodes.get(oldId) || null;
    const oldNode = this.nodes.get(oldId);
    if (!oldNode) return null;

    this.nodes.delete(oldId);
    let targetNode = this.nodes.get(newId);

    if (targetNode) {
      // Merge into existing node (e.g. "芦高川" -> existing "芦田川")
      targetNode.count += oldNode.count;
      targetNode.sentiment += oldNode.sentiment;
      targetNode.pulse = 1.0;
      const existingTexts = new Set(targetNode.episodes.map((e) => `${e.time}::${e.text}`));
      for (const ep of oldNode.episodes) {
        if (!existingTexts.has(`${ep.time}::${ep.text}`)) {
          targetNode.episodes.push(ep);
        }
      }
    } else {
      targetNode = {
        ...oldNode,
        id: newId,
        label: newId,
        categories: getSemanticCategories(newId).map((c) => c.id),
        pulse: 1.0
      };
      this.nodes.set(newId, targetNode);
      this.linkRelatedNodes(newId);
    }

    // Rewire all edges referencing oldId
    const oldEdges = Array.from(this.edges.entries());
    for (const [key, edge] of oldEdges) {
      if (edge.source !== oldId && edge.target !== oldId) continue;
      this.edges.delete(key);
      const other = edge.source === oldId ? edge.target : edge.source;
      if (other !== newId) {
        this.addEdge(newId, other, edge.weight);
      }
    }

    // Move working memory score
    if (this.workingMemory.has(oldId)) {
      const prevScore = this.workingMemory.get(oldId);
      this.workingMemory.delete(oldId);
      const curScore = this.workingMemory.get(newId) || 0;
      this.workingMemory.set(newId, Math.max(prevScore, curScore));
    }

    this.save();
    return targetNode;
  }

  deleteNode(nodeId) {
    if (!this.nodes.has(nodeId)) return;
    this.nodes.delete(nodeId);
    for (const [key, edge] of Array.from(this.edges.entries())) {
      if (edge.source === nodeId || edge.target === nodeId) {
        this.edges.delete(key);
      }
    }
    this.workingMemory.delete(nodeId);
    this.save();
  }
}

// ==========================================
// 4. Pseudo-LLM Response Engine (3-Part Composer + Mirroring)
// ==========================================
const JA_NUANCE_PATTERNS = [
  { re: /(たくさん|いっぱい)/, label: "たくさん" },
  { re: /(静か|落ち着)/, label: "静か" },
  { re: /(美味し|うまい|おいし)/, label: "美味しそう" },
  { re: /(楽し|面白|ワクワク)/, label: "楽しそう" },
  { re: /(忙し|疲れ|大変|しんど)/, label: "大変" },
  { re: /(久しぶり)/, label: "久しぶり" },
  { re: /(初めて)/, label: "初めて" }
];

function extractNuanceJa(rawText) {
  for (const p of JA_NUANCE_PATTERNS) {
    if (p.re.test(rawText)) return p.label;
  }
  return null;
}

const JA_COMPOSER_PARTS = {
  reactions: {
    experience: [
      "「{curr}」での出来事なんですね。",
      "なるほど、「{curr}」を体験されたんですね！",
      "「{curr}」のお話、情景が浮かんできます。",
      "へえ、「{curr}」に行かれたり体験されたりしたんですね。",
      "「{curr}」、とても印象的なエピソードですね。"
    ],
    preference: [
      "「{curr}」がお気に入りなんですね！",
      "なるほど、「{curr}」に魅力を感じているんですね。",
      "「{curr}」の話から、すごく好きな気持ちが伝わってきます。",
      "「{curr}」、いいですよね！"
    ],
    pos_state: [
      "「{curr}」のおかげで良い気分になれているんですね。",
      "「{curr}」があると気持ちが前向きになりますよね！",
      "「{curr}」でリフレッシュできている感じが素敵です。"
    ],
    neg_state: [
      "「{curr}」のことで少し負担がかかっているのかもしれませんね。",
      "それは少し大変そうですね…「{curr}」はエネルギーを使いますよね。",
      "「{curr}」の件、少し引っかかっているんですね。"
    ],
    plan_thought: [
      "「{curr}」について考えているんですね！",
      "「{curr}」への興味、これからが楽しみですね。",
      "なるほど、「{curr}」を視野に入れているんですね。"
    ],
    mirror: [
      "「{curr}」について、{mirror}な様子が伝わってきます。",
      "なるほど、「{curr}」がとても印象的だったんですね！"
    ],
    general: [
      "「{curr}」という言葉が印象に残りました。",
      "なるほど、「{curr}」ですね。",
      "「{curr}」のお話、気になります。"
    ]
  },
  bridges: {
    semantic: [
      "そういえば同じ『{group}』の話題で、前に「{prev}」のお話も出ていましたよね。",
      "前の「{prev}」の記憶とも同じ『{group}』のグループで繋がりました。",
      "「{prev}」に続いて「{curr}」も『{group}』の思い出ですね。"
    ],
    memory: [
      "さっきの「{prev}」の記憶とも少し繋がっていそうですね。",
      "そういえば前の「{prev}」とは同じ頃の出来事でしょうか。",
      "「{prev}」から連想すると、また面白い繋がりが見えてきます。"
    ]
  },
  questions: {
    nature_water: [
      "自然や水辺の記憶って鮮明に残りますよね。その時は誰かと一緒でしたか？",
      "その場面で、一番心に残っている音や景色はありますか？",
      "昔からそういった場所や生き物に触れるのがお好きだったんですか？"
    ],
    food: [
      "特に一番お気に入りのポイントやこだわりはどこですか？",
      "また近いうちに味わいたくなる感じですか？",
      "それを知ったきっかけや、よく食べるタイミングはありますか？"
    ],
    place: [
      "その場所は普段からよく足を運ばれるんですか？",
      "周りの雰囲気はどんな感じだったか覚えていますか？",
      "そこに行くと、いつもどんな気分になりますか？"
    ],
    neg_state: [
      "無理のない範囲で、少しでも息抜きできそうな時間は取れていますか？",
      "そういう時はどうやって気分を切り替えることが多いですか？",
      "誰かに話したり、少し休んだりできそうですか？"
    ],
    plan_thought: [
      "まず最初にやってみたい小さな一歩は何ですか？",
      "それを思い立ったきっかけは何だったんですか？",
      "実現したらどんな気分になりそうですか？"
    ],
    general: [
      "その前後にはどんなことをしていたんですか？",
      "今でもふとした瞬間に思い出すことがありますか？",
      "もう少し詳しいエピソードがあればぜひ聞かせてください。",
      "あなたにとって、それはどんな存在や思い出ですか？",
      "一番強く印象に残っているのはどのあたりですか？"
    ]
  }
};

class ResponseEngine {
  constructor() {
    this.recentTemplates = new Set();
  }

  pickTemplate(list) {
    const candidates = list.filter((t) => !this.recentTemplates.has(t));
    const pool = candidates.length > 0 ? candidates : list;
    const chosen = pool[Math.floor(Math.random() * pool.length)];
    this.recentTemplates.add(chosen);
    if (this.recentTemplates.size > 20) {
      const first = this.recentTemplates.values().next().value;
      this.recentTemplates.delete(first);
    }
    return chosen;
  }

  generate(lang, keywords, sentiment, intent, previousMemories, graph, rawText = "") {
    const tpl = I18N[lang].templates;
    const usedRefs = [];

    if (keywords.length === 0) {
      return { text: this.pickTemplate(tpl.fallback), refs: [] };
    }

    const curr = keywords[0];
    usedRefs.push(curr);

    const exclude = new Set(keywords);
    const semMatch = lang === "ja" ? graph.findSemanticMatch(curr, exclude) : null;

    let prev = null;
    if (previousMemories.length > 0) {
      prev = previousMemories[0][0];
    } else {
      const neighbors = graph.getConnectedNodes(curr);
      const oldNeighbor = neighbors.find((n) => !keywords.includes(n.id));
      if (oldNeighbor) prev = oldNeighbor.id;
    }

    // Use 3-Part Dynamic Composer for Japanese
    if (lang === "ja") {
      const mirror = extractNuanceJa(rawText);
      const reactKey = mirror && Math.random() < 0.45
        ? "mirror"
        : (intent && JA_COMPOSER_PARTS.reactions[intent] ? intent : "general");
      const part1 = this.pickTemplate(JA_COMPOSER_PARTS.reactions[reactKey]);

      let part2 = "";
      let groupLabel = "";
      const bridgeRoll = Math.random();
      if (semMatch && bridgeRoll < 0.4) {
        part2 = " " + this.pickTemplate(JA_COMPOSER_PARTS.bridges.semantic);
        prev = semMatch.nodeId;
        groupLabel = semMatch.groupLabel;
        usedRefs.push(prev);
        usedRefs.push(`Group:${groupLabel}`);
      } else if (prev && bridgeRoll < 0.75) {
        part2 = " " + this.pickTemplate(JA_COMPOSER_PARTS.bridges.memory);
        usedRefs.push(prev);
      }

      const currCats = getSemanticCategories(curr);
      let qKey = "general";
      if (intent === "neg_state" || sentiment < 0) qKey = "neg_state";
      else if (intent === "plan_thought") qKey = "plan_thought";
      else if (currCats.length > 0 && JA_COMPOSER_PARTS.questions[currCats[0].id] && Math.random() < 0.65) {
        qKey = currCats[0].id;
      }
      const part3 = " " + this.pickTemplate(JA_COMPOSER_PARTS.questions[qKey]);

      const text = (part1 + part2 + part3)
        .replaceAll("{curr}", curr)
        .replaceAll("{prev}", prev || "")
        .replaceAll("{group}", groupLabel)
        .replaceAll("{mirror}", mirror || "");
      return { text, refs: usedRefs };
    }

    // Fallback for EN / ZH
    let raw;
    const roll = Math.random();
    if (prev && roll < 0.6) {
      raw = this.pickTemplate(tpl.connectMemory);
      usedRefs.push(prev);
    } else if (sentiment > 0) {
      raw = this.pickTemplate(tpl.positive);
    } else if (sentiment < 0) {
      raw = this.pickTemplate(tpl.negative);
    } else {
      raw = this.pickTemplate(tpl.general);
    }

    const text = raw.replaceAll("{curr}", curr).replaceAll("{prev}", prev || "");
    return { text, refs: usedRefs };
  }
}

// ==========================================
// 5. Interactive Force-Directed Graph Canvas
// ==========================================
class GraphRenderer {
  constructor(canvas, graph, onSelectNode, onClearSelection) {
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d");
    this.graph = graph;
    this.onSelectNode = onSelectNode;
    this.onClearSelection = onClearSelection || (() => {});
    this.draggingNode = null;
    this.activePointerId = null;
    this.activePointers = new Map();
    this.isPanning = false;
    this.panLastPos = null;
    this.pinchState = null;
    this.hoveredNode = null;
    this.selectedNodeId = null;
    this.width = Math.max(320, window.innerWidth || 360);
    this.height = Math.max(320, (window.innerHeight || 640) - 120);

    // Virtual camera state (world coordinates -> screen)
    this.camX = 0;
    this.camY = 0;
    this.scale = 1;
    this.targetCamX = 0;
    this.targetCamY = 0;
    this.targetScale = 1;
    this.isAnimatingCamera = false;
    this.hasUserMovedCamera = false;

    this.resize();
    if (this.graph.nodes.size > 0) {
      this.fitToView(false);
    }
    window.addEventListener("resize", () => this.resize());
    if (typeof ResizeObserver !== "undefined" && this.canvas.parentElement) {
      this.resizeObserver = new ResizeObserver(() => this.resize());
      this.resizeObserver.observe(this.canvas.parentElement);
    }
    this.bindEvents();
    requestAnimationFrame(() => this.loop());
  }

  resize() {
    const parent = this.canvas.parentElement;
    if (!parent) return;
    const rect = parent.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    const dpr = window.devicePixelRatio || 1;
    this.width = rect.width;
    this.height = rect.height;
    this.canvas.width = Math.round(rect.width * dpr);
    this.canvas.height = Math.round(rect.height * dpr);
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  screenToWorld(sx, sy) {
    return {
      x: (sx - this.width / 2) / this.scale + this.camX,
      y: (sy - this.height / 2) / this.scale + this.camY
    };
  }

  clampScale(s) {
    return Math.max(0.25, Math.min(2.6, s));
  }

  zoomBy(factor, anchorScreenX = this.width / 2, anchorScreenY = this.height / 2, animate = false) {
    this.hasUserMovedCamera = true;
    const nextScale = this.clampScale(this.scale * factor);
    if (animate) {
      const before = this.screenToWorld(anchorScreenX, anchorScreenY);
      this.targetScale = nextScale;
      this.targetCamX = before.x - (anchorScreenX - this.width / 2) / nextScale;
      this.targetCamY = before.y - (anchorScreenY - this.height / 2) / nextScale;
      this.isAnimatingCamera = true;
    } else {
      const before = this.screenToWorld(anchorScreenX, anchorScreenY);
      this.scale = nextScale;
      this.camX = before.x - (anchorScreenX - this.width / 2) / nextScale;
      this.camY = before.y - (anchorScreenY - this.height / 2) / nextScale;
      this.targetCamX = this.camX;
      this.targetCamY = this.camY;
      this.targetScale = this.scale;
      this.isAnimatingCamera = false;
    }
  }

  fitToView(animate = true) {
    const nodes = Array.from(this.graph.nodes.values());
    if (nodes.length === 0) {
      this.targetCamX = 0;
      this.targetCamY = 0;
      this.targetScale = 1;
      if (!animate) {
        this.camX = 0;
        this.camY = 0;
        this.scale = 1;
        this.isAnimatingCamera = false;
      } else {
        this.isAnimatingCamera = true;
      }
      return;
    }

    let minX = Infinity;
    let maxX = -Infinity;
    let minY = Infinity;
    let maxY = -Infinity;
    for (const n of nodes) {
      const r = this.nodeRadius(n) + 26;
      if (n.x - r < minX) minX = n.x - r;
      if (n.x + r > maxX) maxX = n.x + r;
      if (n.y - r < minY) minY = n.y - r;
      if (n.y + r + 18 > maxY) maxY = n.y + r + 18;
    }

    const boxW = Math.max(120, maxX - minX);
    const boxH = Math.max(120, maxY - minY);
    const padTop = 92;
    const padBottom = 56;
    const padX = 28;
    const availW = Math.max(140, this.width - padX * 2);
    const availH = Math.max(140, this.height - padTop - padBottom);

    const nextScale = this.clampScale(Math.min(1.15, availW / boxW, availH / boxH));
    const centerX = (minX + maxX) / 2;
    const centerY = (minY + maxY) / 2 - ((padTop - padBottom) / 2) / nextScale;

    this.targetCamX = centerX;
    this.targetCamY = centerY;
    this.targetScale = nextScale;
    if (!animate) {
      this.camX = centerX;
      this.camY = centerY;
      this.scale = nextScale;
      this.isAnimatingCamera = false;
    } else {
      this.isAnimatingCamera = true;
    }
  }

  getNodeAtScreen(sx, sy, extraScreenPadding = 8) {
    const { x, y } = this.screenToWorld(sx, sy);
    const padWorld = extraScreenPadding / this.scale;
    for (const node of Array.from(this.graph.nodes.values()).reverse()) {
      const r = this.nodeRadius(node);
      const dx = node.x - x;
      const dy = node.y - y;
      const hitR = r + padWorld;
      if (dx * dx + dy * dy <= hitR * hitR) return node;
    }
    return null;
  }

  nodeRadius(node) {
    return Math.min(32, 12 + Math.sqrt(node.count) * 4.5);
  }

  nodeColor(node) {
    if (node.sentiment > 0) return "#f59e0b"; // Positive
    if (node.sentiment < 0) return "#818cf8"; // Negative
    return "#34d399"; // Neutral
  }

  getConnectedIdSet(nodeId) {
    const set = new Set();
    if (!nodeId) return set;
    set.add(nodeId);
    for (const edge of this.graph.edges.values()) {
      if (edge.source === nodeId) set.add(edge.target);
      else if (edge.target === nodeId) set.add(edge.source);
    }
    return set;
  }

  bindEvents() {
    let downPos = null;
    let movedTooMuch = false;

    const getCanvasPos = (e) => {
      const rect = this.canvas.getBoundingClientRect();
      return { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };

    this.canvas.addEventListener("pointerdown", (e) => {
      if (e.button !== undefined && e.button !== 0 && e.pointerType === "mouse") return;
      const pos = getCanvasPos(e);
      this.activePointers.set(e.pointerId, pos);
      this.isAnimatingCamera = false;

      if (this.canvas.setPointerCapture) {
        try {
          this.canvas.setPointerCapture(e.pointerId);
        } catch {}
      }

      // Two-finger pinch start
      if (this.activePointers.size === 2) {
        const pts = Array.from(this.activePointers.values());
        const dx = pts[1].x - pts[0].x;
        const dy = pts[1].y - pts[0].y;
        const midX = (pts[0].x + pts[1].x) / 2;
        const midY = (pts[0].y + pts[1].y) / 2;
        this.pinchState = {
          dist: Math.hypot(dx, dy) || 1,
          scale: this.scale,
          worldMid: this.screenToWorld(midX, midY)
        };
        this.draggingNode = null;
        this.isPanning = false;
        this.activePointerId = null;
        downPos = null;
        return;
      }

      if (this.activePointers.size === 1) {
        const hitPad = e.pointerType === "touch" ? 16 : 6;
        downPos = pos;
        movedTooMuch = false;
        this.activePointerId = e.pointerId;
        this.draggingNode = this.getNodeAtScreen(pos.x, pos.y, hitPad);
        if (!this.draggingNode) {
          this.isPanning = true;
          this.panLastPos = pos;
        }
      }
    });

    this.canvas.addEventListener("pointermove", (e) => {
      const pos = getCanvasPos(e);
      if (this.activePointers.has(e.pointerId)) {
        this.activePointers.set(e.pointerId, pos);
      }

      // Pinch zoom & pan
      if (this.pinchState && this.activePointers.size === 2) {
        this.hasUserMovedCamera = true;
        const pts = Array.from(this.activePointers.values());
        const dist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y) || 1;
        const midX = (pts[0].x + pts[1].x) / 2;
        const midY = (pts[0].y + pts[1].y) / 2;
        const nextScale = this.clampScale(this.pinchState.scale * (dist / this.pinchState.dist));
        this.scale = nextScale;
        this.camX = this.pinchState.worldMid.x - (midX - this.width / 2) / nextScale;
        this.camY = this.pinchState.worldMid.y - (midY - this.height / 2) / nextScale;
        return;
      }

      if (downPos && e.pointerId === this.activePointerId) {
        const tapThreshold = e.pointerType === "touch" ? 144 : 25;
        const dx0 = pos.x - downPos.x;
        const dy0 = pos.y - downPos.y;
        if (dx0 * dx0 + dy0 * dy0 > tapThreshold) {
          movedTooMuch = true;
        }
      }

      if (this.draggingNode && e.pointerId === this.activePointerId) {
        const world = this.screenToWorld(pos.x, pos.y);
        this.draggingNode.x = world.x;
        this.draggingNode.y = world.y;
        this.draggingNode.vx = 0;
        this.draggingNode.vy = 0;
      } else if (this.isPanning && e.pointerId === this.activePointerId && this.panLastPos) {
        this.hasUserMovedCamera = true;
        const dx = pos.x - this.panLastPos.x;
        const dy = pos.y - this.panLastPos.y;
        this.camX -= dx / this.scale;
        this.camY -= dy / this.scale;
        this.panLastPos = pos;
      } else if (e.pointerType === "mouse") {
        this.hoveredNode = this.getNodeAtScreen(pos.x, pos.y, 6);
        this.canvas.style.cursor = this.hoveredNode ? "pointer" : "grab";
      }
    });

    const handlePointerEnd = (e) => {
      this.activePointers.delete(e.pointerId);

      if (this.pinchState) {
        if (this.activePointers.size < 2) {
          this.pinchState = null;
        }
        return;
      }

      if (this.activePointerId !== null && e.pointerId !== this.activePointerId) return;

      if (!movedTooMuch && downPos) {
        if (this.draggingNode) {
          this.selectedNodeId = this.draggingNode.id;
          this.onSelectNode(this.draggingNode);
        } else if (this.isPanning && this.selectedNodeId) {
          this.selectedNodeId = null;
          this.onClearSelection();
        }
      }

      this.draggingNode = null;
      this.isPanning = false;
      this.panLastPos = null;
      this.activePointerId = null;
      downPos = null;
      movedTooMuch = false;
    };

    this.canvas.addEventListener("pointerup", handlePointerEnd);
    this.canvas.addEventListener("pointercancel", handlePointerEnd);

    // Mouse wheel zoom (desktop)
    this.canvas.addEventListener("wheel", (e) => {
      e.preventDefault();
      const pos = getCanvasPos(e);
      const factor = e.deltaY < 0 ? 1.12 : 0.89;
      this.zoomBy(factor, pos.x, pos.y, false);
    }, { passive: false });
  }

  stepCamera() {
    if (!this.isAnimatingCamera) return;
    const ease = 0.16;
    this.camX += (this.targetCamX - this.camX) * ease;
    this.camY += (this.targetCamY - this.camY) * ease;
    this.scale += (this.targetScale - this.scale) * ease;
    if (
      Math.abs(this.targetCamX - this.camX) < 0.4 &&
      Math.abs(this.targetCamY - this.camY) < 0.4 &&
      Math.abs(this.targetScale - this.scale) < 0.004
    ) {
      this.camX = this.targetCamX;
      this.camY = this.targetCamY;
      this.scale = this.targetScale;
      this.isAnimatingCamera = false;
    }
  }

  stepPhysics() {
    if (this.width <= 0 || this.height <= 0) return;
    const nodes = Array.from(this.graph.nodes.values());
    if (nodes.length === 0) return;

    // Virtual world center (0, 0) - no cramped screen walls
    const cx = 0;
    const cy = 0;

    // Repulsion between all nodes
    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j];
        let dx = b.x - a.x;
        let dy = b.y - a.y;
        let distSq = dx * dx + dy * dy + 1;
        if (distSq > 360000) continue;
        const dist = Math.sqrt(distSq);
        const minSpacing = this.nodeRadius(a) + this.nodeRadius(b) + 34;
        let force = 2800 / distSq;
        if (dist < minSpacing) {
          force += (minSpacing - dist) * 0.12;
        }
        const fx = (dx / dist) * force;
        const fy = (dy / dist) * force;
        a.vx -= fx;
        a.vy -= fy;
        b.vx += fx;
        b.vy += fy;
      }
    }

    // Spring attraction along edges
    for (const edge of this.graph.edges.values()) {
      const a = this.graph.nodes.get(edge.source);
      const b = this.graph.nodes.get(edge.target);
      if (!a || !b) continue;
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const dist = Math.sqrt(dx * dx + dy * dy) || 1;
      const targetDist = Math.max(95, 165 - edge.weight * 12);
      const force = (dist - targetDist) * 0.016;
      const fx = (dx / dist) * force;
      const fy = (dy / dist) * force;
      a.vx += fx;
      a.vy += fy;
      b.vx -= fx;
      b.vy -= fy;
    }

    // Soft center gravity & velocity integration (free virtual space)
    const maxSpeed = 14;
    for (const n of nodes) {
      if (n === this.draggingNode) continue;
      n.vx += (cx - n.x) * 0.0018;
      n.vy += (cy - n.y) * 0.0018;
      n.vx *= 0.85;
      n.vy *= 0.85;
      const speed = Math.hypot(n.vx, n.vy);
      if (speed > maxSpeed) {
        n.vx = (n.vx / speed) * maxSpeed;
        n.vy = (n.vy / speed) * maxSpeed;
      }
      n.x = Math.max(-2400, Math.min(2400, n.x + n.vx));
      n.y = Math.max(-2400, Math.min(2400, n.y + n.vy));
      if (n.pulse > 0) n.pulse = Math.max(0, n.pulse - 0.02);
    }
  }

  drawGrid(ctx) {
    const step = 80;
    const topLeft = this.screenToWorld(0, 0);
    const bottomRight = this.screenToWorld(this.width, this.height);
    const startX = Math.floor(topLeft.x / step) * step;
    const startY = Math.floor(topLeft.y / step) * step;

    ctx.fillStyle = "rgba(148, 163, 184, 0.12)";
    const dotSize = Math.max(1, 1.5 / this.scale);
    for (let gx = startX; gx <= bottomRight.x; gx += step) {
      for (let gy = startY; gy <= bottomRight.y; gy += step) {
        ctx.fillRect(gx - dotSize / 2, gy - dotSize / 2, dotSize, dotSize);
      }
    }
  }

  draw() {
    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.width, this.height);

    ctx.save();
    ctx.translate(this.width / 2, this.height / 2);
    ctx.scale(this.scale, this.scale);
    ctx.translate(-this.camX, -this.camY);

    this.drawGrid(ctx);

    const hasFocus = Boolean(this.selectedNodeId && this.graph.nodes.has(this.selectedNodeId));
    const focusSet = hasFocus ? this.getConnectedIdSet(this.selectedNodeId) : null;

    // Draw edges
    for (const edge of this.graph.edges.values()) {
      const a = this.graph.nodes.get(edge.source);
      const b = this.graph.nodes.get(edge.target);
      if (!a || !b) continue;
      const isFocusedEdge = !hasFocus || edge.source === this.selectedNodeId || edge.target === this.selectedNodeId;
      const baseAlpha = Math.min(0.75, 0.18 + edge.weight * 0.12);
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      if (hasFocus && isFocusedEdge) {
        ctx.strokeStyle = "rgba(96, 165, 250, 0.72)";
        ctx.lineWidth = Math.min(5, 1.6 + edge.weight * 0.7);
      } else {
        ctx.strokeStyle = `rgba(148, 163, 184, ${hasFocus ? 0.08 : baseAlpha})`;
        ctx.lineWidth = Math.min(5, 1 + edge.weight * 0.7);
      }
      ctx.stroke();
    }

    // Draw nodes
    const fontSize = Math.max(11, Math.min(15, 12.5 / Math.sqrt(this.scale)));
    for (const node of this.graph.nodes.values()) {
      const r = this.nodeRadius(node);
      const color = this.nodeColor(node);
      const isSelected = node.id === this.selectedNodeId;
      const isHovered = node === this.hoveredNode;
      const isConnected = !hasFocus || focusSet.has(node.id);

      // Activation pulse ring
      if (node.pulse > 0) {
        ctx.beginPath();
        ctx.arc(node.x, node.y, r + (1 - node.pulse) * 24, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(96, 165, 250, ${node.pulse * 0.8})`;
        ctx.lineWidth = 2;
        ctx.stroke();
      }

      // Node circle
      ctx.beginPath();
      ctx.arc(node.x, node.y, r, 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.globalAlpha = !isConnected ? 0.2 : (isSelected || isHovered ? 1.0 : 0.88);
      ctx.fill();

      ctx.lineWidth = isSelected ? 3.2 : (hasFocus && isConnected ? 2.2 : 1.5);
      ctx.strokeStyle = isSelected
        ? "#ffffff"
        : (hasFocus && isConnected ? "rgba(255,255,255,0.65)" : "rgba(255,255,255,0.25)");
      ctx.stroke();

      // Label
      ctx.font = `${isSelected || isHovered || (hasFocus && isConnected) ? "700" : "500"} ${fontSize}px sans-serif`;
      ctx.fillStyle = "#e6edf7";
      ctx.globalAlpha = !isConnected ? 0.22 : 1.0;
      ctx.textAlign = "center";
      ctx.fillText(node.label, node.x, node.y + r + fontSize + 3);
      ctx.globalAlpha = 1.0;
    }

    ctx.restore();
  }

  loop() {
    this.stepPhysics();
    this.stepCamera();
    this.draw();
    requestAnimationFrame(() => this.loop());
  }
}

// ==========================================
// 6. App Controller & Streaming UI
// ==========================================
const chatLog = document.getElementById("chatLog");
const textInput = document.getElementById("textInput");
const sendBtn = document.getElementById("sendBtn");
const micBtn = document.getElementById("micBtn");
const langSelect = document.getElementById("langSelect");
const samplePrompts = document.getElementById("samplePrompts");
const exportBtn = document.getElementById("exportBtn");
const resetBtn = document.getElementById("resetBtn");

const nodeInspector = document.getElementById("nodeInspector");
const inspectorTitle = document.getElementById("inspectorTitle");
const inspectorRenameInput = document.getElementById("inspectorRenameInput");
const inspectorRenameBtn = document.getElementById("inspectorRenameBtn");
const inspectorDeleteBtn = document.getElementById("inspectorDeleteBtn");
const inspectorMeta = document.getElementById("inspectorMeta");
const episodesList = document.getElementById("episodesList");
let activeInspectorNodeId = null;

function closeInspector() {
  nodeInspector.classList.remove("visible");
  activeInspectorNodeId = null;
  if (typeof renderer !== "undefined" && renderer) {
    renderer.selectedNodeId = null;
  }
}

document.getElementById("inspectorClose").onclick = closeInspector;

function applyNodeRename() {
  if (!activeInspectorNodeId) return;
  const updated = memoryGraph.renameNode(activeInspectorNodeId, inspectorRenameInput.value);
  if (updated) {
    renderer.selectedNodeId = updated.id;
    showInspector(updated);
    updateStats();
  }
}

inspectorRenameBtn.onclick = applyNodeRename;
inspectorRenameInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && !e.isComposing) applyNodeRename();
});

inspectorDeleteBtn.onclick = () => {
  if (!activeInspectorNodeId) return;
  memoryGraph.deleteNode(activeInspectorNodeId);
  if (renderer.selectedNodeId === activeInspectorNodeId) {
    renderer.selectedNodeId = null;
  }
  activeInspectorNodeId = null;
  nodeInspector.classList.remove("visible");
  updateStats();
};

const memoryGraph = new MemoryGraph();
const responseEngine = new ResponseEngine();
const renderer = new GraphRenderer(
  document.getElementById("graphCanvas"),
  memoryGraph,
  showInspector,
  closeInspector
);

let currentLang = "ja";

function updateStats() {
  document.getElementById("statNodes").textContent = `Nodes: ${memoryGraph.nodes.size}`;
  document.getElementById("statEdges").textContent = `Edges: ${memoryGraph.edges.size}`;
  document.getElementById("statTurns").textContent = `Memories: ${memoryGraph.turns}`;
  const tabCount = document.getElementById("tabNodeCount");
  if (tabCount) tabCount.textContent = String(memoryGraph.nodes.size);
}

function showInspector(node) {
  activeInspectorNodeId = node.id;
  inspectorTitle.textContent = node.label;
  inspectorRenameInput.value = node.label;
  const neighbors = memoryGraph.getConnectedNodes(node.id).slice(0, 4).map((n) => n.id).join(", ");
  inspectorMeta.textContent = `Count: ${node.count} | Links: ${neighbors || "none"}`;
  episodesList.innerHTML = "";
  for (const ep of [...node.episodes].reverse()) {
    const div = document.createElement("div");
    div.className = "episode-item";
    div.innerHTML = `<div class="episode-time">${ep.time}</div><div>${escapeHtml(ep.text)}</div>`;
    episodesList.appendChild(div);
  }
  nodeInspector.classList.add("visible");
}

function escapeHtml(str) {
  return str.replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
}

function appendMessage(role, text, refs = []) {
  const div = document.createElement("div");
  div.className = `msg ${role}`;
  const body = document.createElement("div");
  body.textContent = text;
  div.appendChild(body);

  if (refs.length > 0) {
    const meta = document.createElement("div");
    meta.className = "msg-meta";
    meta.innerHTML = refs.map((r) => `<span class="chip">#${escapeHtml(r)}</span>`).join("");
    div.appendChild(meta);
  }

  chatLog.appendChild(div);
  chatLog.scrollTop = chatLog.scrollHeight;
  return { div, body };
}

// Pseudo-LLM Streaming Output
async function streamAIResponse(text, refs) {
  const { div, body } = appendMessage("ai", "", []);
  body.textContent = I18N[currentLang].thinking;
  body.style.color = "var(--muted)";

  // 1. Simulate thinking pause (400-700ms)
  await new Promise((r) => setTimeout(r, 420 + Math.random() * 280));

  body.style.color = "var(--text)";
  body.textContent = "";
  body.classList.add("typing-cursor");

  // 2. Character-by-character streaming with natural rhythm
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    body.textContent += ch;
    chatLog.scrollTop = chatLog.scrollHeight;
    const isPause = /[、。,.!?！？]/.test(ch);
    const delay = isPause ? 150 + Math.random() * 120 : 18 + Math.random() * 28;
    await new Promise((r) => setTimeout(r, delay));
  }

  body.classList.remove("typing-cursor");

  if (refs.length > 0) {
    const meta = document.createElement("div");
    meta.className = "msg-meta";
    meta.innerHTML = refs.map((r) => `<span class="chip">Memory: ${escapeHtml(r)}</span>`).join("");
    div.appendChild(meta);
    chatLog.scrollTop = chatLog.scrollHeight;
  }
}

async function handleUserInput(rawText) {
  const text = rawText.trim();
  if (!text) return;
  textInput.value = "";

  appendMessage("user", text);

  const { keywords, sentiment, intent } = analyzeText(text, currentLang);
  const { previousMemories } = memoryGraph.ingest(
    text,
    keywords,
    sentiment,
    renderer.camX * 2,
    renderer.camY * 2
  );
  updateStats();

  const { text: reply, refs } = responseEngine.generate(
    currentLang,
    keywords,
    sentiment,
    intent,
    previousMemories,
    memoryGraph,
    text
  );
  if (intent) refs.push(`Intent:${intent}`);
  await streamAIResponse(reply, refs);
}

function applyLanguage(lang) {
  currentLang = lang;
  const badge = document.getElementById("modeBadge");
  if (badge) {
    badge.textContent = lang === "ja" && window.MINDGRAPH_MODEL_JA
      ? "Tiny JA Model v3 (273KB / No-LLM)"
      : "No-LLM Memory Prototype";
  }
  const d = I18N[lang];
  textInput.placeholder = d.placeholder;
  sendBtn.textContent = d.send;
  exportBtn.textContent = d.exportBtn;
  resetBtn.textContent = d.resetBtn;
  document.getElementById("legPos").textContent = d.legPos;
  document.getElementById("legNeu").textContent = d.legNeu;
  document.getElementById("legNeg").textContent = d.legNeg;

  const mobileLabels = {
    ja: { chat: "💬 チャット", graph: "🧠 記憶グラフ", hint: "ドラッグで移動・ピンチで拡大・タップで詳細" },
    en: { chat: "💬 Chat", graph: "🧠 Memory Graph", hint: "Drag to pan · Pinch to zoom · Tap node" },
    zh: { chat: "💬 对话", graph: "🧠 记忆图谱", hint: "拖动平移・双指缩放・点击节点查看详情" }
  }[lang] || { chat: "💬 チャット", graph: "🧠 記憶グラフ", hint: "ドラッグで移動・ピンチで拡大・タップで詳細" };

  const tabChatLabel = document.querySelector("#tabChat span");
  const tabGraphLabel = document.querySelector("#tabGraph span");
  const graphHintEl = document.getElementById("graphHint");
  if (tabChatLabel) tabChatLabel.textContent = mobileLabels.chat;
  if (tabGraphLabel) tabGraphLabel.textContent = mobileLabels.graph;
  if (graphHintEl) graphHintEl.textContent = mobileLabels.hint;

  samplePrompts.innerHTML = "";
  for (const s of d.samples) {
    const btn = document.createElement("button");
    btn.className = "sample-btn";
    btn.textContent = s;
    btn.onclick = () => handleUserInput(s);
    samplePrompts.appendChild(btn);
  }
}

// Speech Recognition (Web Speech API)
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
let recognition = null;
let isListening = false;

if (SpeechRecognition) {
  recognition = new SpeechRecognition();
  recognition.interimResults = true;

  recognition.onresult = (event) => {
    let transcript = "";
    let isFinal = false;
    for (let i = event.resultIndex; i < event.results.length; i++) {
      transcript += event.results[i][0].transcript;
      if (event.results[i].isFinal) isFinal = true;
    }
    textInput.value = transcript;
    if (isFinal) {
      stopListening();
      handleUserInput(transcript);
    }
  };

  recognition.onend = () => stopListening();
  recognition.onerror = () => stopListening();
} else {
  micBtn.disabled = true;
  micBtn.title = "SpeechRecognition not supported in this browser";
}

function stopListening() {
  isListening = false;
  micBtn.classList.remove("listening");
}

micBtn.onclick = () => {
  if (!recognition) return;
  if (isListening) {
    recognition.stop();
    stopListening();
  } else {
    recognition.lang = I18N[currentLang].speechLang;
    recognition.start();
    isListening = true;
    micBtn.classList.add("listening");
  }
};

sendBtn.onclick = () => handleUserInput(textInput.value);
textInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && !e.isComposing) handleUserInput(textInput.value);
});

langSelect.onchange = (e) => {
  applyLanguage(e.target.value);
  appendMessage("ai", I18N[currentLang].welcome);
};

// Mobile Tabs & Compact Header Menu
const chatPanel = document.getElementById("chatPanel");
const graphPanel = document.getElementById("graphPanel");
const tabChat = document.getElementById("tabChat");
const tabGraph = document.getElementById("tabGraph");
const menuToggleBtn = document.getElementById("menuToggleBtn");
const headerActions = document.getElementById("headerActions");

function switchMobileTab(tab) {
  if (!chatPanel || !graphPanel || !tabChat || !tabGraph) return;
  const isGraph = tab === "graph";
  chatPanel.classList.toggle("mobile-active", !isGraph);
  graphPanel.classList.toggle("mobile-active", isGraph);
  tabChat.classList.toggle("active", !isGraph);
  tabGraph.classList.toggle("active", isGraph);
  if (isGraph) {
    requestAnimationFrame(() => {
      renderer.resize();
      if (!renderer.hasUserMovedCamera && memoryGraph.nodes.size > 0) {
        renderer.fitToView(true);
      }
    });
  } else {
    chatLog.scrollTop = chatLog.scrollHeight;
  }
}

const zoomInBtn = document.getElementById("zoomInBtn");
const zoomOutBtn = document.getElementById("zoomOutBtn");
const fitGraphBtn = document.getElementById("fitGraphBtn");

if (zoomInBtn) {
  zoomInBtn.onclick = () => renderer.zoomBy(1.28, renderer.width / 2, renderer.height / 2, true);
}
if (zoomOutBtn) {
  zoomOutBtn.onclick = () => renderer.zoomBy(0.78, renderer.width / 2, renderer.height / 2, true);
}
if (fitGraphBtn) {
  fitGraphBtn.onclick = () => {
    renderer.hasUserMovedCamera = false;
    renderer.fitToView(true);
  };
}

if (tabChat && tabGraph) {
  tabChat.onclick = () => switchMobileTab("chat");
  tabGraph.onclick = () => switchMobileTab("graph");
}

function closeHeaderMenu() {
  if (!headerActions || !menuToggleBtn) return;
  headerActions.classList.remove("open");
  menuToggleBtn.setAttribute("aria-expanded", "false");
}

if (menuToggleBtn && headerActions) {
  menuToggleBtn.onclick = (e) => {
    e.stopPropagation();
    const isOpen = headerActions.classList.toggle("open");
    menuToggleBtn.setAttribute("aria-expanded", String(isOpen));
  };
  document.addEventListener("click", (e) => {
    if (!headerActions.contains(e.target) && e.target !== menuToggleBtn) {
      closeHeaderMenu();
    }
  });
}

exportBtn.onclick = () => {
  closeHeaderMenu();
  const data = localStorage.getItem(STORAGE_KEY) || "{}";
  const blob = new Blob([data], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `mindgraph-memory-${Date.now()}.json`;
  a.click();
  URL.revokeObjectURL(url);
};

resetBtn.onclick = () => {
  closeHeaderMenu();
  memoryGraph.reset();
  nodeInspector.classList.remove("visible");
  updateStats();
  chatLog.innerHTML = "";
  appendMessage("ai", I18N[currentLang].welcome);
};

// Init
applyLanguage("ja");
updateStats();
appendMessage("ai", I18N.ja.welcome);

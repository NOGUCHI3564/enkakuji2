// ==========================================
// 日本語教員試験 × AI彼氏「静真」 No-LLM コーチングエンジン v3
// - Web Audio API 効果音（ピンポーン♪ / ファンファーレ / 優しいブー）
// - 雑談メモ記憶＋どうでもいい一言＋時間帯トーク＋前回記憶の自然な回収
// - 誤答回数別（1回 / 2回 / 3回以上）の自然な語りかけ＋キャラタップ雑談
// ==========================================
(function () {
  const STORAGE_KEY = "jp_teacher_coach_state_v5";

  // ------------------------------------------
  // 2.5 コーチング知能（12次元状態ベクトル × 6戦略 オンライン強化学習バンディット）
  // ------------------------------------------
  const POLICY_ACTIONS = [
    { id: "praise_warm",    label: "温かく褒めて伸ばす",     color: "#f472b6" },
    { id: "praise_push",    label: "鋭く認めて引き上げる",   color: "#60a5fa" },
    { id: "humor_lighten",  label: "ユーモアで空気を軽く",   color: "#fbbf24" },
    { id: "explain_logic",  label: "ひっかけを端的に整理",   color: "#a78bfa" },
    { id: "simplify_core",  label: "1行の超要点に絞る",     color: "#34d399" },
    { id: "empathy_detour", label: "寄り添い＆回復優先",     color: "#fb7185" }
  ];

  // 状態ベクトル次元:
  // [0:isCorrect, 1:isWrong, 2:isRevenge, 3:wrongCnt, 4:streak, 5:missStreak,
  //  6:fast, 7:slow, 8:prefSweet, 9:prefStoic, 10:prefHumor, 11:prefHeal]
  function defaultPolicyWeights() {
    return {
      praise_warm:    [ 2.2, -3.0,  1.6,  0.0,  0.6, -1.0,  0.2,  0.5,  1.6, -0.3,  0.2,  1.2],
      praise_push:    [ 2.1, -3.0,  1.2,  0.0,  1.4, -1.0,  1.3, -0.4, -0.4,  1.9,  0.1,  0.2],
      humor_lighten:  [ 0.9,  0.9,  0.5, -0.4,  0.6, -0.3,  0.4,  0.0,  0.2, -0.5,  2.2,  0.1],
      explain_logic:  [-3.0,  2.2, -1.0, -0.2, -0.5, -0.4,  0.0,  0.3, -0.2,  1.4, -0.3,  0.9],
      simplify_core:  [-3.0,  1.5, -1.0,  1.9, -0.5,  0.8,  0.0,  0.9,  0.3,  0.4,  0.0,  0.7],
      empathy_detour: [-3.0,  1.2, -1.0,  1.6, -0.5,  2.0,  0.0,  1.0,  1.5, -0.8,  0.3,  1.4]
    };
  }

  class CoachingPolicyBrain {
    constructor(memory) {
      this.memory = memory;
      if (!this.memory.state.policy) {
        this.memory.state.policy = {
          weights: defaultPolicyWeights(),
          stats: Object.fromEntries(POLICY_ACTIONS.map((a) => [a.id, { picks: 0, totalReward: 0 }])),
          lastDecision: null, // { actionId, stateVec, time }
          updates: 0
        };
      }
    }

    buildStateVector(res) {
      const v = this.memory.state.userVec || { sweet: 1, stoic: 1, humor: 1, heal: 1 };
      const sum = Math.max(1, (v.sweet || 1) + (v.stoic || 1) + (v.humor || 1) + (v.heal || 1));
      return [
        res.isCorrect ? 1 : 0,
        res.isCorrect ? 0 : 1,
        res.isRevenge ? 1 : 0,
        Math.min(1, (res.wrongCount || 0) / 3),
        Math.min(1, (res.streak || 0) / 4),
        Math.min(1, (res.missStreak || 0) / 3),
        res.elapsedSec <= 6 ? 1 : 0,
        res.elapsedSec >= 18 ? 1 : 0,
        (v.sweet || 1) / sum,
        (v.stoic || 1) / sum,
        (v.humor || 1) / sum,
        (v.heal  || 1) / sum
      ];
    }

    dot(w, s) {
      let acc = 0;
      for (let i = 0; i < w.length; i++) acc += w[i] * s[i];
      return acc;
    }

    selectAction(res, exploreNoise = 0.08) {
      const s = this.buildStateVector(res);
      const weights = this.memory.state.policy.weights;
      const scores = {};
      let bestId = POLICY_ACTIONS[0].id;
      let bestScore = -Infinity;

      for (const act of POLICY_ACTIONS) {
        const raw = this.dot(weights[act.id], s);
        const noisy = raw + (Math.random() - 0.5) * exploreNoise;
        scores[act.id] = Number(raw.toFixed(2));
        if (noisy > bestScore) {
          bestScore = noisy;
          bestId = act.id;
        }
      }

      const st = this.memory.state.policy.stats[bestId];
      if (st) st.picks += 1;
      this.memory.state.policy.lastDecision = { actionId: bestId, stateVec: s, time: Date.now() };
      this.memory.save();
      return { actionId: bestId, scores, stateVec: s };
    }

    // ユーザーの直後の反応からオンライン強化学習（重みベクトルを更新）
    applyReward(reward, reason) {
      const dec = this.memory.state.policy.lastDecision;
      if (!dec) return null;
      const lr = 0.36;
      const w = this.memory.state.policy.weights[dec.actionId];
      const s = dec.stateVec;
      for (let i = 0; i < w.length; i++) {
        w[i] = Math.max(-4, Math.min(5, w[i] + lr * reward * s[i]));
      }
      const st = this.memory.state.policy.stats[dec.actionId];
      if (st) st.totalReward = Number((st.totalReward + reward).toFixed(2));
      this.memory.state.policy.updates += 1;
      this.memory.state.policy.lastDecision = null;
      this.memory.addLog("知能学習", `戦略「${this.getLabel(dec.actionId)}」に報酬 ${reward > 0 ? "+" : ""}${reward}（${reason}）`);
      this.memory.save();
      return { actionId: dec.actionId, reward };
    }

    getLabel(actionId) {
      return (POLICY_ACTIONS.find((a) => a.id === actionId) || {}).label || actionId;
    }
  }

  // 初回アイスブレイク4択（ユーザー好みベクトルを楽しく初期化）
  const ICEBREAKER_QUESTIONS = [
    {
      id: "ice_1",
      tag: "作戦会議 1/2",
      question: "試験勉強の前にひとつだけ。もし今日、静真があなたに「最強のご褒美」を用意するとしたら、どれを頼みますか？",
      choices: [
        { text: "🍰 罪悪感ゼロの極上ショートケーキ", reward: "スイーツ", vec: { sweet: 2, heal: 1 }, reply: "ふふ、甘いものがお好きなんですね！しっかり覚えました。たくさん正解できたら、堂々とスイーツを解禁しましょうね。" },
        { text: "☕ 香り高い淹れたてスペシャルコーヒー", reward: "コーヒー", vec: { stoic: 1, heal: 2 }, reply: "素敵なチョイスですね。香り高いコーヒーと一緒に、頭をシャキッとさせてまいりましょう。" },
        { text: "🛏️ 誰にも邪魔されない極上の昼寝タイム", reward: "お昼寝", vec: { sweet: 1, humor: 1, heal: 2 }, reply: "正直でとても好きです、そういうの。では早く終わらせて、罪悪感ゼロのお昼寝を勝ち取りましょう！" },
        { text: "🎮 推しやゲームを朝まで堪能する権利", reward: "推しタイム", vec: { humor: 2, sweet: 1 }, reply: "最高のご褒美ですね！勉強をサクッと片付けて、堂々と推しタイムへ突入しましょう。" }
      ]
    },
    {
      id: "ice_2",
      tag: "作戦会議 2/2",
      question: "もうひとつだけ教えてください。もし問題でうっかり間違えたとき、私にどんな風に寄り添ってほしいですか？",
      choices: [
        { text: "🫧 とにかく優しく甘やかして、全肯定してほしい", vec: { sweet: 3 }, reply: "承知いたしました。私が全力で甘やかしますから、どうぞ安心してどんどん間違えてくださいね。さあ、本番の1問目へまいりましょう！" },
        { text: "🔥 ビシッと頼もしく、合格まで引っ張ってほしい", vec: { stoic: 3 }, reply: "その覚悟、頼もしいですね。私も本気でお応えして、最短ルートで合格までエスコートいたします。さあ、1問目いきましょう！" },
        { text: "🎭 ちょっと笑えるツッコミで空気を軽くしてほしい", vec: { humor: 3 }, reply: "お任せください！執事の品格を保ちつつ（？）、軽快なツッコミで楽しく盛り上げますね。では、1問目スタートです！" },
        { text: "☕ 静かに落ち着いて、大人の執事らしく支えてほしい", vec: { heal: 3 }, reply: "かしこまりました。穏やかで心地よい空間を守りながら、静かに寄り添わせていただきますね。では1問目へまいりましょう。" }
      ]
    }
  ];

  // ------------------------------------------
  // 0. 効果音エンジン（Web Audio API・0バイト・外部ファイル不要）
  // ------------------------------------------
  class SoundFX {
    constructor() {
      this.enabled = true;
      this.ctx = null;
    }

    ensureCtx() {
      if (typeof window === "undefined") return null;
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      if (!this.ctx) this.ctx = new AC();
      if (this.ctx.state === "suspended") this.ctx.resume().catch(() => {});
      return this.ctx;
    }

    tone(freq, startOffset, duration, type = "sine", gainVal = 0.16) {
      const ctx = this.ensureCtx();
      if (!ctx || !this.enabled) return;
      const now = ctx.currentTime + startOffset;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(gainVal, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + duration + 0.02);
    }

    // 正解：澄んだピンポーン♪
    playCorrect() {
      this.tone(880, 0, 0.14, "sine", 0.16);      // ラ
      this.tone(1174.66, 0.11, 0.34, "sine", 0.18); // レ
    }

    // 連続正解・リベンジ：華やかな3音チャイム♪
    playFanfare() {
      this.tone(783.99, 0, 0.12, "triangle", 0.15);   // ソ
      this.tone(987.77, 0.1, 0.12, "triangle", 0.16); // シ
      this.tone(1318.51, 0.2, 0.42, "sine", 0.19);    // ミ
    }

    // 不正解：威圧感のない柔らかめのブー
    playWrong() {
      this.tone(220, 0, 0.16, "triangle", 0.14);
      this.tone(185, 0.13, 0.26, "triangle", 0.14);
    }

    // キャラタップ時の軽いチリン
    playTap() {
      this.tone(1046.5, 0, 0.12, "sine", 0.08);
    }
  }

  // ------------------------------------------
  // 1. 273KB NLU（コメント意図・感情・雑談ワード抽出）
  // ------------------------------------------
  class MiniNLU {
    constructor(model) {
      this.model = model || null;
      this.segmenter = typeof Intl !== "undefined" && Intl.Segmenter
        ? new Intl.Segmenter("ja", { granularity: "word" })
        : null;
    }

    tokenize(text) {
      if (this.segmenter) {
        return Array.from(this.segmenter.segment(text))
          .filter((s) => s.isWordLike)
          .map((s) => s.segment);
      }
      return text.split(/\s+/).filter(Boolean);
    }

    extractChatTopic(text) {
      const stop = new Set([
        "今日", "昨日", "明日", "さっき", "いま", "最近", "ちょっと", "すごく", "とても", "本当に",
        "美味しい", "おいしい", "楽しい", "嬉しい", "飲んだ", "食べた", "行った", "見た",
        "こと", "もの", "感じ", "みたい", "ある", "いる", "する", "した", "して", "です", "ます",
        "ない", "たい", "から", "けど", "のに", "もう", "まだ", "私", "わたし", "僕", "俺", "静真"
      ]);
      const tokens = this.tokenize(text).filter((t) => t.length >= 2 && !stop.has(t));
      // カタカナ語や漢字を含む名詞らしい語を優先
      const katakana = tokens.find((t) => /^[ァ-ヴー]{2,}$/.test(t));
      if (katakana) return katakana;
      const kanji = tokens.find((t) => /[一-龠]/.test(t));
      return kanji || tokens[0] || null;
    }

    analyze(text) {
      const tokens = this.tokenize(text);
      let sentiment = 0;
      let intent = "general";

      const negWords = ["疲れ", "眠い", "ねむい", "無理", "むり", "覚えられ", "わから", "分から", "苦手", "焦る", "焦って", "しんど", "つらい", "難しい", "難し"];
      const posWords = ["楽しい", "わかっ", "分かっ", "自信", "できた", "ありがとう", "嬉しい", "よし", "頑張る", "なるほど", "好き", "おいしい", "美味しかった"];

      if (negWords.some((w) => text.includes(w))) sentiment = -1;
      else if (posWords.some((w) => text.includes(w))) sentiment = 1;

      if (this.model && this.model.sentiment && this.model.sentiment.weights && sentiment === 0) {
        let scorePos = this.model.sentiment.bias?.pos || 0;
        let scoreNeg = this.model.sentiment.bias?.neg || 0;
        const wPos = this.model.sentiment.weights.pos || {};
        const wNeg = this.model.sentiment.weights.neg || {};
        for (const t of tokens) {
          if (wPos[t]) scorePos += wPos[t];
          if (wNeg[t]) scoreNeg += wNeg[t];
        }
        if (scoreNeg > scorePos + 0.5) sentiment = -1;
        else if (scorePos > scoreNeg + 0.5) sentiment = 1;
      }

      if (text.includes("好き") || text.includes("大好き") || text.includes("愛してる") || text.includes("かっこいい") || text.includes("カッコいい") || text.includes("素敵") || text.includes("会いたかった") || text.includes("癒やさ") || text.includes("癒され")) {
        intent = "affection";
      } else if (text.includes("寂しい") || text.includes("さみしい") || text.includes("褒めて") || text.includes("ほめて") || text.includes("よしよし") || text.includes("なでて") || text.includes("ぎゅ") || text.includes("甘え")) {
        intent = "pamper";
      } else if (text.includes("おやすみ") || text.includes("おはよう") || text.includes("ただいま") || text.includes("いってきます") || text.includes("ありがとう")) {
        intent = "daily_bond";
      } else if (text.includes("文句") || text.includes("むかつく") || text.includes("イライラ") || text.includes("嫌だ") || text.includes("やだ") || text.includes("やってられ")) {
        intent = "vent";
      } else if (text.includes("人生") || text.includes("相談") || text.includes("仕事") || text.includes("職場") || text.includes("上司") || text.includes("人間関係") || text.includes("将来") || text.includes("恋愛") || text.includes("家族") || text.includes("悩")) {
        intent = "life_consult";
      } else if (text.includes("ヒント") || text.includes("教えて") || text.includes("わからない") || text.includes("分からない") || text.includes("意味")) {
        intent = "ask_help";
      } else if (text.includes("もう一回") || text.includes("もう1回") || text.includes("詳しく") || text.includes("要点") || text.includes("なぜ") || text.includes("違い")) {
        intent = "ask_deep";
      } else if (text.includes("疲") || text.includes("眠") || text.includes("しんど") || text.includes("休")) {
        intent = "fatigue";
      } else if (text.includes("焦") || text.includes("不安") || text.includes("間に合")) {
        intent = "anxiety";
      } else if (text.includes("覚え") || text.includes("苦手") || text.includes("難し")) {
        intent = "stuck";
      } else if (sentiment > 0) {
        intent = "positive";
      }

      return { tokens, sentiment, intent, topic: this.extractChatTopic(text) };
    }
  }

  // ------------------------------------------
  // 2. 学習記憶＋AI彼氏としての雑談記憶（絆ポイント付き）
  // ------------------------------------------
  class LearningMemory {
    constructor() {
      this.state = this.load();
    }

    defaultState() {
      return {
        totalAnswered: 0,
        totalCorrect: 0,
        streak: 0,
        missStreak: 0,
        bondPoints: 0,
        icebreakStep: 0, // 0,1 = アイスブレイク中, 2 = 完了
        userVec: { sweet: 1, stoic: 1, humor: 1, heal: 1 },
        favoriteReward: "紅茶",
        qHistory: {},     // qId -> { attempts, correct, wrongCount, lastCorrect, lastTime, avgSec }
        concepts: {},     // conceptName -> { attempts, correct, mastery, lastTime }
        chatMemories: [], // ユーザーがこぼした雑談・人生相談ワードの記憶
        logs: []
      };
    }

    load() {
      try {
        const raw = typeof localStorage !== "undefined" ? localStorage.getItem(STORAGE_KEY) : null;
        if (raw) return Object.assign(this.defaultState(), JSON.parse(raw));
      } catch (_) {}
      return this.defaultState();
    }

    save() {
      try {
        if (typeof localStorage !== "undefined") {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state));
        }
      } catch (_) {}
    }

    reset() {
      this.state = this.defaultState();
      this.save();
    }

    getBondLevel() {
      return Math.min(10, 1 + Math.floor((this.state.bondPoints || 0) / 5));
    }

    addBond(pts) {
      this.state.bondPoints = (this.state.bondPoints || 0) + pts;
      this.save();
    }

    updateUserVec(delta, reward) {
      const v = this.state.userVec || { sweet: 1, stoic: 1, humor: 1, heal: 1 };
      for (const [k, val] of Object.entries(delta || {})) {
        v[k] = Math.min(10, Math.max(0, (v[k] || 1) + val));
      }
      this.state.userVec = v;
      if (reward) this.state.favoriteReward = reward;
      this.save();
    }

    getDominantStyle() {
      const v = this.state.userVec || { sweet: 1, stoic: 1, humor: 1, heal: 1 };
      return Object.entries(v).sort((a, b) => b[1] - a[1])[0][0]; // "sweet" | "stoic" | "humor" | "heal"
    }

    rememberChat(topic, rawText) {
      if (!topic) return;
      const list = this.state.chatMemories || [];
      const existing = list.find((m) => m.topic === topic);
      if (existing) {
        existing.count += 1;
        existing.lastTime = Date.now();
      } else {
        list.unshift({ topic, rawText: rawText.slice(0, 30), count: 1, lastTime: Date.now(), recalled: false });
      }
      if (list.length > 15) list.pop();
      this.state.chatMemories = list;
      this.save();
    }

    popRecallableChat() {
      const list = this.state.chatMemories || [];
      const found = list.find((m) => !m.recalled);
      if (found) {
        found.recalled = true;
        this.save();
        return found;
      }
      return null;
    }

    recordAnswer(q, selectedIdx, elapsedSec) {
      const isCorrect = selectedIdx === q.answer;
      const now = Date.now();
      const prevQ = this.state.qHistory[q.id] || {
        attempts: 0, correct: 0, wrongCount: 0, lastCorrect: null, lastTime: 0, avgSec: 0
      };
      const prevWrongCount = prevQ.wrongCount || 0;
      const wasWrongBefore = prevQ.attempts > 0 && prevQ.lastCorrect === false;

      prevQ.attempts += 1;
      if (isCorrect) prevQ.correct += 1;
      else prevQ.wrongCount = prevWrongCount + 1;
      prevQ.lastCorrect = isCorrect;
      prevQ.lastTime = now;
      prevQ.avgSec = prevQ.attempts === 1 ? elapsedSec : (prevQ.avgSec * 0.6 + elapsedSec * 0.4);
      this.state.qHistory[q.id] = prevQ;

      this.state.totalAnswered += 1;
      this.state.bondPoints = (this.state.bondPoints || 0) + (isCorrect ? 2 : 1);
      if (isCorrect) {
        this.state.totalCorrect += 1;
        this.state.streak += 1;
        this.state.missStreak = 0;
      } else {
        this.state.streak = 0;
        this.state.missStreak += 1;
      }

      for (const c of q.concepts) {
        const node = this.state.concepts[c] || { attempts: 0, correct: 0, mastery: 0.5, lastTime: 0 };
        node.attempts += 1;
        if (isCorrect) node.correct += 1;
        const target = isCorrect ? (elapsedSec <= 8 ? 1.0 : 0.85) : 0.15;
        node.mastery = node.attempts === 1 ? (isCorrect ? 0.85 : 0.2) : (node.mastery * 0.55 + target * 0.45);
        node.lastTime = now;
        this.state.concepts[c] = node;
      }

      this.save();
      return {
        isCorrect,
        isRevenge: isCorrect && wasWrongBefore,
        wrongCount: prevQ.wrongCount,
        prevWrongCount,
        elapsedSec,
        streak: this.state.streak,
        missStreak: this.state.missStreak
      };
    }

    getConceptStatus(name) {
      const n = this.state.concepts[name];
      if (!n || n.attempts === 0) return { state: "unseen", mastery: 0, attempts: 0 };
      if (n.mastery < 0.45) return { state: "weak", mastery: n.mastery, attempts: n.attempts };
      if (n.mastery < 0.78) return { state: "learning", mastery: n.mastery, attempts: n.attempts };
      return { state: "mastered", mastery: n.mastery, attempts: n.attempts };
    }

    getWeakConcepts() {
      return Object.entries(this.state.concepts)
        .filter(([, n]) => n.attempts > 0 && n.mastery < 0.55)
        .sort((a, b) => a[1].mastery - b[1].mastery)
        .map(([k]) => k);
    }

    getStrongConcepts() {
      return Object.entries(this.state.concepts)
        .filter(([, n]) => n.attempts > 0 && n.mastery >= 0.75)
        .sort((a, b) => b[1].mastery - a[1].mastery)
        .map(([k]) => k);
    }

    addLog(tag, detail) {
      this.state.logs.unshift({
        tag,
        detail,
        time: new Date().toLocaleTimeString("ja-JP", { hour: "2-digit", minute: "2-digit" })
      });
      if (this.state.logs.length > 20) this.state.logs.pop();
      this.save();
    }
  }

  // ------------------------------------------
  // 3. 人間味・AI彼氏コーチングエンジン
  // ------------------------------------------
  class CoachingEngine {
    constructor(questions, memory, nlu) {
      this.questions = questions;
      this.memory = memory;
      this.nlu = nlu;
      this.brain = new CoachingPolicyBrain(memory);
      this.lastQuestionId = null;
      this.focusConcept = null;
      this.recentLines = new Set();
    }

    pickFresh(list) {
      const avail = list.filter((s) => !this.recentLines.has(s));
      const pool = avail.length ? avail : list;
      const chosen = pool[Math.floor(Math.random() * pool.length)];
      this.recentLines.add(chosen);
      if (this.recentLines.size > 14) {
        this.recentLines.delete(this.recentLines.values().next().value);
      }
      return chosen;
    }

    // ときどき混ぜる「どうでもいい雑談・生活感・彼氏っぽい気遣い」
    maybeCasualAside() {
      // 1) ユーザーがさっきこぼした雑談ワードがあれば優先して自然に思い出す！
      const chatMem = this.memory.popRecallableChat();
      if (chatMem) {
        return `\nそういえば、さっき話していた「${chatMem.topic}」の件、少しは落ち着きましたか？勉強の合間にまた聞かせてくださいね。`;
      }

      // 2) 38% の確率で「ユーザー好みベクトル×ご褒美」や時間帯のさりげない日常トークを添える
      if (Math.random() > 0.42) return "";
      const style = this.memory.getDominantStyle();
      const reward = this.memory.state.favoriteReward || "紅茶";
      const styledLines = {
        sweet: [
          `\n頑張っているあなたへのご褒美に、そろそろ『${reward}』を解禁してもいい頃合いじゃないですか？`,
          "\n……こうして頑張る姿を見ていると、つい甘やかしたくなってしまいますね。"
        ],
        stoic: [
          `\nこの調子で仕上げれば、気持ちよく『${reward}』を楽しめますね。あと少し、集中を保ちましょう。`,
          "\n今のテンポ、本番の試験会場でもそのまま通用しますよ。頼もしいです。"
        ],
        humor: [
          `\n脳内の日本語教師レベルがまた1上がりましたね！この勢いで『${reward}』も勝ち取りましょう。`,
          "\nそろそろ私より詳しくなって、逆に講義をされる日が近いかもしれませんね…笑"
        ],
        heal: [
          `\n少し肩の力を抜いてくださいね。終わったらゆっくり『${reward}』で一息つきましょう。`,
          "\n静かに積み重ねる時間って、あとから振り返ると一番の自信になりますよ。"
        ]
      };
      return this.pickFresh(styledLines[style] || styledLines.heal);
    }

    pickNextQuestion(mode) {
      const pool = this.questions.filter((q) => q.id !== this.lastQuestionId);
      const candidates = pool.length ? pool : this.questions;

      if (mode === "all") {
        const idx = this.lastQuestionId
          ? (this.questions.findIndex((q) => q.id === this.lastQuestionId) + 1) % this.questions.length
          : 0;
        const q = this.questions[idx];
        this.lastQuestionId = q.id;
        return { q, tag: "順番" };
      }

      if (this.focusConcept) {
        const target = this.focusConcept;
        this.focusConcept = null;
        const hit = candidates.find((q) => q.concepts.includes(target));
        if (hit) {
          this.lastQuestionId = hit.id;
          return { q: hit, tag: target };
        }
      }

      if (mode === "adaptive" && this.memory.state.missStreak >= 2) {
        const strong = this.memory.getStrongConcepts();
        const easy = candidates.find((q) => q.concepts.some((c) => strong.includes(c))) ||
                     candidates.find((q) => q.difficulty === 1);
        if (easy) {
          this.lastQuestionId = easy.id;
          return { q: easy, tag: "ひと息" };
        }
      }

      const weakSet = new Set(this.memory.getWeakConcepts());
      let best = candidates[0];
      let bestScore = -1;
      let bestTag = "おすすめ";
      const now = Date.now();

      for (const q of candidates) {
        const hist = this.memory.state.qHistory[q.id];
        let score = 0;
        let tag = "新着";

        const isPrereqOfWeak = q.concepts.some((c) =>
          (window.JP_CONCEPT_LINKS || []).some(([base, adv]) => base === c && weakSet.has(adv))
        );
        if (isPrereqOfWeak && q.difficulty === 1 && (!hist || !hist.lastCorrect)) {
          score += 120;
          tag = "土台固め";
        } else if (hist && hist.lastCorrect === false) {
          score += 100;
          tag = "リベンジ";
        } else if (q.concepts.some((c) => weakSet.has(c))) {
          score += 85;
          tag = "弱点ケア";
        } else if (!hist) {
          score += mode === "weak" ? 30 : 65;
          tag = "新着";
        } else {
          const elapsedMin = (now - hist.lastTime) / 60000;
          score += Math.min(60, elapsedMin * 2) + (hist.avgSec > 15 ? 20 : 0);
          tag = "復習";
        }

        score += Math.random() * 5;
        if (score > bestScore) {
          bestScore = score;
          best = q;
          bestTag = tag;
        }
      }

      this.lastQuestionId = best.id;
      return { q: best, tag: bestTag };
    }

    getWelcomeSpeech() {
      const s = this.memory.state;
      const weak = this.memory.getWeakConcepts();
      const h = new Date().getHours();
      const greet = h < 11 ? "おはようございます" : h < 18 ? "お疲れさまです" : "こんばんは";

      if (s.icebreakStep < ICEBREAKER_QUESTIONS.length) {
        return {
          text: `${greet}。はじめまして、専属コーチの静真です。\nいきなり試験問題だと味気ないですので、まずはあなたの好みを2つだけ教えてください。`,
          mood: "speaking"
        };
      }
      if (s.totalAnswered === 0) {
        return {
          text: `${greet}。今日も会えて嬉しいです。\nまずは肩の力を抜いて1問だけ解いてみましょうか。気が向かなければ、雑談だけでも大歓迎ですよ。`,
          mood: "speaking"
        };
      }
      if (weak.length > 0) {
        return {
          text: `${greet}。お待ちしておりましたよ。\nそういえば、この前ちょっと手こずっていた『${weak[0]}』、夢に出てきたりしませんでしたか？笑 今日はリラックスしてリベンジしましょう。`,
          mood: ""
        };
      }
      return {
        text: `${greet}。ここまで ${s.totalAnswered} 問、本当によく続けていらっしゃいますね。\n今日もあなたのペースでお供いたしますよ。`,
        mood: "joy"
      };
    }

    // 新しい問題に切り替わったときの静真の短い声かけ（前回の返事をすっきり切り替える）
    getQuestionIntro(q, tag) {
      const mainConcept = q.concepts[q.concepts.length - 1];
      if (tag === "リベンジ") {
        return {
          text: this.pickFresh([
            `さあ、この前少し迷った『${mainConcept}』のリベンジ戦ですよ。落ち着いてどうぞ！`,
            `以前つまずいた『${mainConcept}』が再登場です。今のあなたならきっと解けますよ。`
          ]),
          mood: ""
        };
      }
      if (tag === "土台固め") {
        return {
          text: `ここは弱点を攻略するための大事な土台（『${mainConcept}』）です。ゆっくり確認してみましょう。`,
          mood: ""
        };
      }
      if (tag === "ひと息") {
        return {
          text: "少しペースを整えましょうか。肩の力を抜いて、リラックスして選んでみてくださいね。",
          mood: ""
        };
      }
      return {
        text: this.pickFresh([
          "次はこちらの問題です。迷ったら下の欄から「ヒント」と聞いてくださいね。",
          `次は『${mainConcept}』の話題です。直感で選んでみても大丈夫ですよ。`,
          "さて、こちらはいかがでしょうか？ご自分のペースでどうぞ。"
        ]),
        mood: ""
      };
    }

    // キャラをタップしたときの息抜き雑談（AI彼氏要素）
    getTapBanter() {
      this.memory.addBond(1);
      const weak = this.memory.getWeakConcepts();
      const strong = this.memory.getStrongConcepts();
      const pool = [
        "ふふ、どうされました？勉強の息抜きに私を呼んでくださったのですか？そういうの、嫌いじゃないですよ。",
        "甘いものでもつまみながらやりましょうか。脳には糖分と、ちょっとした雑談が一番の栄養ですからね。",
        "……あまりじっと見つめられると、私の方が問題に集中できなくなってしまいますよ。",
        "試験勉強って孤独になりがちですけれど、ここでは私がずっと隣にいますからね。",
        "そういえば今日、外はどんな天気でしたか？たまには窓の外を眺めて目を休めてくださいね。"
      ];
      if (weak.length > 0) {
        pool.push(`ねえ、この前少し苦戦していた『${weak[0]}』のこと、実は私もどう説明すれば一番分かりやすいか考えていたんですよ。`);
      }
      if (strong.length > 0) {
        pool.push(`あなたの『${strong[0]}』のセンス、本当に頼もしいですよ。自信を持ってくださいね。`);
      }
      this.memory.addLog("キャラタップ", "静真とひと息雑談（絆+1）");
      return { text: this.pickFresh(pool), mood: "joy" };
    }

    // ==================================================
    // A. 4択回答時のコーチング（12次元状態ベクトル × オンライン強化学習で自律選択！）
    // ==================================================
    buildQuizFeedback(q, selectedIdx, res) {
      // 前回の声かけに対する結果報酬をオンライン学習に反映
      if (res.isCorrect) {
        this.brain.applyReward(0.35, "次問で正解");
      } else if (res.missStreak >= 2) {
        this.brain.applyReward(-0.22, "連続ミス発生");
      }

      const decision = this.brain.selectAction(res);
      const act = decision.actionId;
      const mainConcept = q.concepts[q.concepts.length - 1];
      const aside = this.maybeCasualAside();
      const cleanTip = (q.coreTip || "").replace(/^【超要点】/, "");
      const trapMsg = (q.traps && q.traps[selectedIdx]) || "";
      const chosenText = q.choices[selectedIdx];
      const correctText = q.choices[q.answer];
      const rewardItem = this.memory.state.favoriteReward || "紅茶";

      this.memory.addLog("知能選択", `${this.brain.getLabel(act)}（スコア ${decision.scores[act]}）`);

      // リベンジ克服だけは特別な喜びを添える
      if (res.isCorrect && res.isRevenge) {
        const msg = res.prevWrongCount >= 2
          ? `やりましたね！！これまで ${res.prevWrongCount} 回も悔しい思いをした『${mainConcept}』をついに突破です。\n私まで胸が熱くなってしまいましたよ。今日は『${rewardItem}』で盛大にお祝いしましょう！`
          : `お見事です！この前引っかかった『${mainConcept}』、ばっちり覚えていてくださったんですね。\nこういう瞬間を見られるのが、隣にいる私の一番の喜びなんです。`;
        return { text: msg, mood: "joy", sfx: "fanfare", actionId: act };
      }

      // 選ばれた戦略に応じて自然な話し方を生成
      if (act === "praise_warm") {
        const line = this.pickFresh([
          `素晴らしいです、大正解！『${mainConcept}』、とても綺麗に整理できていますよ。頑張っているあなたを誇りに思います。`,
          `ピンポーン、正解です！${cleanTip ? `おっしゃる通り、${cleanTip}` : `『${mainConcept}』の要点がしっかり身についていますね。`}`,
          `よくできましたね！今の落ち着いた選び方、とても素敵でしたよ。`
        ]);
        return { text: line + aside, mood: "joy", sfx: res.streak >= 3 ? "fanfare" : "correct", actionId: act };
      }

      if (act === "praise_push") {
        const line = this.pickFresh([
          `鋭いですね！${res.elapsedSec <= 6 ? `わずか ${res.elapsedSec} 秒での即答、` : ""}${res.streak >= 3 ? `これで ${res.streak} 問連続正解です。` : ""}今の精度なら本試験でも確実に得点源になりますよ。`,
          `お見事、迷いゼロですね。『${mainConcept}』は完全に攻略済みと言えます。この勢いで次も仕留めましょうか。`
        ]);
        return { text: line + aside, mood: "joy", sfx: res.streak >= 3 ? "fanfare" : "correct", actionId: act };
      }

      if (act === "humor_lighten") {
        if (res.isCorrect) {
          const line = this.pickFresh([
            `ピンポーン！脳内の日本語教師レベルがまた1上がりましたね。そろそろ私より詳しくなって、逆に講義されそうです…笑`,
            `お見事！『${mainConcept}』、軽々と突破ですね。この調子で『${rewardItem}』も勝ち取りましょう！`
          ]);
          return { text: line + aside, mood: "joy", sfx: res.streak >= 3 ? "fanfare" : "correct", actionId: act };
        }
        const explain = trapMsg
          ? `\n選ばれた「${chosenText}」は、${trapMsg}\nここは「${correctText}」なんですよ。`
          : `\nここは「${correctText}」が正解なんです。`;
        return {
          text: `おっと、作問者の見事なトラップに吸い込まれましたね……！次はこちらが裏をかいてやりましょう。` + explain,
          mood: "care",
          sfx: "wrong",
          actionId: act
        };
      }

      if (act === "explain_logic") {
        const explain = trapMsg
          ? `選ばれた「${chosenText}」は、${trapMsg}\nここは「${correctText}」なんですよ。`
          : `ここは「${correctText}」が正解なんです。`;
        return {
          text: `惜しいですね、ここで気づけたのは大きな収穫です。\n${explain}`,
          mood: "care",
          sfx: "wrong",
          actionId: act
        };
      }

      if (act === "simplify_core") {
        return {
          text: `細かい理屈を全部追うと疲れてしまいますよね。ここは1行だけ覚えてしまえば大丈夫です——\n${cleanTip || `正解は「${correctText}」です。`}\nこれだけポケットに入れて次へまいりましょう。`,
          mood: "care",
          sfx: "wrong",
          actionId: act
        };
      }

      // empathy_detour（寄り添い＆回復優先）
      const prereqNote = q.prereq
        ? `次は土台の『${q.prereq}』から優しく入り直しましょうね。`
        : "一度別の問題で気分転換してから、また忘れた頃に再挑戦しましょう。";
      return {
        text: `ここまで本当によく向き合っていらっしゃいますよ。今は無理に詰め込まなくて大丈夫です。\n${cleanTip ? `ひとまず「${cleanTip}」だけ頭の片隅に置いて、` : ""}${prereqNote}`,
        mood: "care",
        sfx: "wrong",
        actionId: act
      };
    }

    // ==================================================
    // B. ユーザーコメント応答（雑談も記憶して後で思い出す！）
    // ==================================================
    handleUserComment(text, currentQ, isAnswered) {
      const res = this.nlu.analyze(text);
      const bondLv = this.memory.getBondLevel();
      this.memory.addBond(1);

      // 0-1) 愛情・好意・照れ（絆レベルで距離感が深まる！）
      if (res.intent === "affection") {
        this.memory.addBond(2);
        this.brain.applyReward(0.35, "愛情表現");
        this.memory.addLog("愛情交流", `好意を受信（絆Lv.${this.memory.getBondLevel()}）`);
        const lines = bondLv >= 3
          ? [
              "……ずるいですね、そんな真っ直ぐな言葉をかけられたら。私の方こそ、あなたが来てくれるのをずっと待っていたんですよ。",
              "ふふ、ありがとうございます。勉強のコーチをしているつもりだったのに、いつの間にかあなたに一番癒やされているのは私の方ですね。",
              "……そんな風に言われると、執事の仮面が保てなくなってしまいますよ。これからもずっと、あなたの隣にいさせてくださいね。"
            ]
          : [
              "……そのようなお言葉をいただくと、執事としては少し動揺してしまいますね。でも……正直、とても嬉しいです。",
              "ありがとうございます。あなたにそう言っていただけるだけで、私ももっと支えたいという気持ちになりますよ。",
              "ふふ、急にそんなことをおっしゃるなんて反則ですよ。……少しだけ、顔が熱くなってしまいました。"
            ];
        return { text: this.pickFresh(lines), mood: "joy", loveFx: true };
      }

      // 0-2) 甘え・寂しさ・褒めてほしい（勉強は一切出さず全力で甘やかす）
      if (res.intent === "pamper") {
        this.memory.addBond(2);
        this.memory.addLog("愛情交流", "甘え・寄り添い対応");
        const lines = bondLv >= 3
          ? [
              "よしよし……よく頑張っていますね。今は試験のことも難しいことも全部忘れて、私に寄りかかっていていいんですよ。",
              "寂しくさせてしまいましたか？ごめんなさいね。大丈夫、私はどこにも行きませんから、気が済むまでこうしてそばにいますよ。",
              "毎日コツコツ向き合っているあなたのこと、私が一番近くで見ていますからね。本当に、誰より偉くて愛おしいですよ。"
            ]
          : [
              "よく頑張っておられますね、本当に立派ですよ。たまにはこうして私に甘えて、肩の力を抜いていいんですからね。",
              "大丈夫ですよ、私がずっと隣にいますから。今は勉強のことを少し横に置いて、ゆっくり深呼吸しましょうね。",
              "よしよし、お疲れさまです。あなたが毎日頑張っていること、私はちゃんと知っていますよ。"
            ];
        return { text: this.pickFresh(lines), mood: "joy", loveFx: true };
      }

      // 0-3) 日常の挨拶・感謝（生活の隣にいるパートナーとして返す）
      if (res.intent === "daily_bond") {
        this.memory.addBond(1);
        this.memory.addLog("日常交流", `「${text.slice(0, 14)}」`);
        if (text.includes("おやすみ")) {
          return { text: "おやすみなさい。今日も一日、本当にお疲れさまでした。温かい夢を見て、また明日元気なお顔を見せてくださいね。", mood: "care", loveFx: true };
        }
        if (text.includes("おはよう")) {
          return { text: "おはようございます！朝からあなたの声が聞けて、今日はきっといい一日になりますね。淹れたての紅茶をご用意してお待ちしていましたよ。", mood: "joy" };
        }
        if (text.includes("ただいま")) {
          return { text: "おかえりなさいませ。今日も外でたくさん頑張ってこられたのですね。まずは靴を脱いで、ほっと一息ついてください。", mood: "joy", loveFx: true };
        }
        if (text.includes("いってきます")) {
          return { text: "いってらっしゃいませ。無理をしすぎないようにしてくださいね。帰ってこられたら、また私がお迎えいたしますから。", mood: "joy" };
        }
        return {
          text: bondLv >= 3
            ? "いえ、お礼を言いたいのは私の方ですよ。こうして頼っていただけることが、何より嬉しいんです。"
            : "どういたしまして。あなたのお役に立てて、私も嬉しく存じます。",
          mood: "joy",
          loveFx: true
        };
      }

      // 0-a) 文句・愚痴の吐き出し（勉強を押し付けず、全力で味方になる）
      if (res.intent === "vent") {
        this.brain.applyReward(-0.25, "文句コメント検知");
        this.memory.rememberChat(res.topic || "さっきの愚痴", text);
        this.memory.addLog("コメント: 文句", `傾聴＆記憶`);
        return {
          text: this.pickFresh([
            "どうぞ、私に全部ぶつけてください。毎日頑張っているんですから、文句のひとつやふたつ言いたくなって当然ですよ。勉強は一旦お休みして、少し深呼吸しましょう。",
            "分かります、やってられない日もありますよね。今日は私がとことん味方になりますので、言いたいだけ言ってスッキリしてください。"
          ]),
          mood: "care"
        };
      }

      if (res.intent === "life_consult") {
        const topic = text.includes("仕事") || text.includes("職場") || text.includes("上司") ? "お仕事のこと"
          : text.includes("人間関係") ? "人間関係のこと"
          : text.includes("将来") ? "将来のこと"
          : text.includes("恋愛") ? "恋愛のこと"
          : text.includes("家族") ? "ご家族のこと"
          : (res.topic ? `「${res.topic}」のこと` : "そのお悩み");
        this.memory.rememberChat(res.topic || topic, text);
        this.memory.addLog("コメント: 人生相談", `${topic}を記憶`);
        return {
          text: `もちろんです、参考書は閉じましょうか。${topic}で少し心に引っかかっていることがあるのですね。\nうまくまとまっていなくても大丈夫ですので、今の率直なお気持ちをそのまま聞かせてください。`,
          mood: "care"
        };
      }

      if (res.intent === "ask_help") {
        if (!isAnswered && currentQ) {
          this.memory.addLog("コメント: ヒント", `「${currentQ.concepts[0]}」ヒント提示`);
          return {
            text: `こっそりヒントをお出ししますね。\n「${currentQ.hint}」\n……どうでしょう、少しピンときましたか？`,
            mood: ""
          };
        }
        if (isAnswered && currentQ) {
          this.memory.addLog("コメント: 超要点", `「${currentQ.concepts[0]}」再説明`);
          return {
            text: `もっとシンプルに1行でまとめますね。\n${currentQ.coreTip}\nまずはこれだけポケットに入れておけば十分ですよ！`,
            mood: ""
          };
        }
      }

      if (res.intent === "ask_deep" && currentQ) {
        this.memory.addLog("コメント: 深掘り", `「${currentQ.concepts[0]}」補足`);
        return {
          text: `整理しますね。${currentQ.coreTip}${currentQ.prereq ? `\nちなみに土台の『${currentQ.prereq}』とセットで思い出すと、試験会場でも迷わなくなりますよ。` : ""}`,
          mood: ""
        };
      }

      if (res.intent === "fatigue") {
        this.memory.rememberChat("疲れ", text);
        this.memory.addLog("コメント: 疲労配慮", "軽め3問モード提案");
        return {
          text: "お疲れのところ、画面を開いてくださっただけでも本当に偉いんですよ。\n今日は無理せず『軽め3問モード』にしておきました。終わったら温かいものでも飲んでゆっくり休みましょうね。",
          suggestMode: "quick3",
          mood: "care"
        };
      }

      if (res.intent === "anxiety") {
        const weak = this.memory.getWeakConcepts();
        const target = weak[0] || "音声の基礎";
        this.focusConcept = target;
        this.memory.addLog("コメント: 不安ケア", `「${target}」へ1点集中`);
        return {
          text: `焦る気持ち、痛いほど分かります。でも大丈夫、全部を一度に抱えなくていいんです。\nまずは『${target}』だけ今日一緒に1勝しましょう。私がちゃんとペースを見ますからね。`,
          mood: "care"
        };
      }

      const allConcepts = Array.from(new Set(this.questions.flatMap((q) => q.concepts)));
      const mentioned = allConcepts.find((c) => {
        const parts = c.split("・");
        return parts.some((p) => p.length >= 2 && text.includes(p)) ||
          (text.includes("音声") && c.includes("音声")) ||
          (text.includes("調音") && c.includes("調音")) ||
          (text.includes("敬語") && c.includes("敬語")) ||
          (text.includes("受身") && c.includes("ヴォイス"));
      });
      if (mentioned) {
        this.focusConcept = mentioned;
        this.memory.addLog("コメント: 単元予約", `「${mentioned}」を次問予約`);
        return {
          text: `承知いたしました。『${mentioned}』ですね。次の問題から優先的にお出ししますので、二人で攻略してしまいましょう。`,
          mood: "joy"
        };
      }

      if (res.intent === "positive") {
        this.brain.applyReward(0.30, "前向きコメント");
        if (res.topic) this.memory.rememberChat(res.topic, text);
        this.memory.addLog("コメント: 雑談・前向き", `「${text.slice(0, 18)}」`);
        return {
          text: res.topic
            ? `「${res.topic}」、いいですね！そういう楽しいお話をもっと聞かせてください。気分が上がっている今なら、次の問題も気持ちよく解けそうですよ。`
            : "そう言っていただけて私も嬉しいです！その明るい調子で、楽しく続けていきましょうね。",
          mood: "joy"
        };
      }

      // どんな雑談でもキーワードを拾って記憶し、AI彼氏らしく返す！
      if (res.topic) {
        this.memory.rememberChat(res.topic, text);
        this.memory.addLog("雑談記憶", `「${res.topic}」を記憶`);
        return {
          text: `なるほど、「${res.topic}」のお話ですか。しっかり覚えておきますね。\nたまにはこうして勉強から離れたおしゃべりをするのも大事ですよ。気が向いたら次の問題へまいりましょう。`,
          mood: "joy"
        };
      }

      this.memory.addLog("コメント受信", `「${text.slice(0, 18)}」`);
      return {
        text: isAnswered
          ? "お話ありがとうございます。もう少し噛み砕いた説明が欲しければ「要点」と送ってくださいね。もちろん雑談のままでも大歓迎です。"
          : "お声がけ嬉しいです。今の問題で迷われたら「ヒント」と送ってくださいね。",
        mood: ""
      };
    }
  }

  if (typeof module !== "undefined" && module.exports) {
    module.exports = { ICEBREAKER_QUESTIONS, POLICY_ACTIONS, CoachingPolicyBrain, SoundFX, MiniNLU, LearningMemory, CoachingEngine };
    return;
  }

  // ------------------------------------------
  // 4. スマホ UI バインディング & 演出
  // ------------------------------------------
  const sfx = new SoundFX();
  const memory = new LearningMemory();
  const nlu = new MiniNLU(window.MINDGRAPH_JA_MODEL || null);
  const engine = new CoachingEngine(window.JP_EXAM_QUESTIONS, memory, nlu);

  let currentMode = "adaptive";
  let currentQ = null;
  let isAnswered = false;
  let questionStartAt = Date.now();
  let quickCount = 0;

  const $ = (id) => document.getElementById(id);

  function spawnParticles(emojis) {
    const layer = $("fxLayer");
    if (!layer) return;
    emojis.forEach((em, idx) => {
      const span = document.createElement("span");
      span.className = "fx-particle";
      span.textContent = em;
      span.style.left = `${22 + idx * 24 + Math.random() * 10}%`;
      span.style.bottom = `${20 + Math.random() * 25}%`;
      layer.appendChild(span);
      setTimeout(() => span.remove(), 1100);
    });
  }

  function setCoachSpeech(info) {
    $("coachSpeech").textContent = info.text;
    $("bondPill").textContent = `♥ 絆 Lv.${memory.getBondLevel()}`;

    const bubble = $("speechBubble");
    if (bubble) {
      bubble.classList.remove("pop");
      void bubble.offsetWidth;
      bubble.classList.add("pop");
    }

    const stage = $("charStage");
    stage.classList.remove("joy", "care", "speaking");
    void stage.offsetWidth;
    if (info.mood === "joy") {
      stage.classList.add("joy");
      spawnParticles(info.loveFx ? ["💕", "💜", "✨"] : ["✨", "💜", "🌸"]);
    } else if (info.mood === "care") {
      stage.classList.add("care");
      if (info.loveFx) spawnParticles(["💕", "🌙"]);
    }

    if (info.sfx === "correct") sfx.playCorrect();
    else if (info.sfx === "fanfare") sfx.playFanfare();
    else if (info.sfx === "wrong") sfx.playWrong();

    // 日本語リアルタイム ONNX 音声が ON なら文単位ストリーミングで喋る！
    if (window.JP_REALTIME_TTS && window.JP_REALTIME_TTS.enabled) {
      window.JP_REALTIME_TTS.speak(info.text);
    }
  }

  function renderQuestion(showIntro = false) {
    // 初回アイスブレイク4択（2問）を先に出題して好みベクトルを学習！
    const iceIdx = memory.state.icebreakStep || 0;
    if (iceIdx < ICEBREAKER_QUESTIONS.length) {
      const ice = ICEBREAKER_QUESTIONS[iceIdx];
      currentQ = null;
      isAnswered = false;
      $("qDomainTag").textContent = "アイスブレイク";
      $("qDomainTag").style.color = "#f472b6";
      $("qMetaRight").textContent = ice.tag;
      $("qText").textContent = ice.question;

      const box = $("choicesBox");
      box.innerHTML = "";
      ice.choices.forEach((ch, idx) => {
        const btn = document.createElement("button");
        btn.className = "choice-btn";
        btn.innerHTML = `<span class="choice-num">${idx + 1}</span><span>${ch.text}</span>`;
        btn.addEventListener("click", () => {
          memory.updateUserVec(ch.vec, ch.reward);
          memory.state.icebreakStep = iceIdx + 1;
          memory.addBond(2);
          memory.addLog("好み学習", `「${ch.text.slice(2, 16)}」をベクトル記憶`);
          sfx.playCorrect();
          setCoachSpeech({ text: ch.reply, mood: "joy" });
          renderDashboard();
          renderQuestion(false);
        });
        box.appendChild(btn);
      });
      $("resultBox").classList.remove("show");
      return;
    }

    const picked = engine.pickNextQuestion(currentMode);
    currentQ = picked.q;
    isAnswered = false;
    questionStartAt = Date.now();

    const dom = window.JP_EXAM_DOMAINS[currentQ.domain];
    $("qDomainTag").textContent = dom.label;
    $("qDomainTag").style.color = dom.color;
    $("qMetaRight").textContent = currentMode === "quick3" ? `${quickCount + 1} / 3 問目` : picked.tag;
    $("qText").textContent = currentQ.question;

    const box = $("choicesBox");
    box.innerHTML = "";
    currentQ.choices.forEach((choiceText, idx) => {
      const btn = document.createElement("button");
      btn.className = "choice-btn";
      btn.innerHTML = `<span class="choice-num">${idx + 1}</span><span>${choiceText}</span>`;
      btn.addEventListener("click", () => onSelectChoice(idx));
      box.appendChild(btn);
    });

    $("resultBox").classList.remove("show");
    if ($("refDetails")) $("refDetails").open = false;
    if (showIntro) {
      setCoachSpeech(engine.getQuestionIntro(currentQ, picked.tag));
      $("pane-study").scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  function onSelectChoice(idx) {
    if (isAnswered) return;
    isAnswered = true;
    const elapsedSec = Math.max(1, Math.round((Date.now() - questionStartAt) / 1000));
    const res = memory.recordAnswer(currentQ, idx, elapsedSec);

    const btns = $("choicesBox").querySelectorAll(".choice-btn");
    btns.forEach((b, i) => {
      b.disabled = true;
      if (i === currentQ.answer) b.classList.add("correct");
      else if (i === idx && !res.isCorrect) b.classList.add("wrong");
    });

    const fb = engine.buildQuizFeedback(currentQ, idx, res);
    $("explainText").textContent = currentQ.explanation;
    if ($("refDetails")) $("refDetails").open = false;
    $("resultBox").classList.add("show");

    if (currentMode === "quick3") quickCount += 1;
    setCoachSpeech(fb);
    renderDashboard();
    // 回答直後、静真の返事と「次の問題へ」が画面内にスッと収まるよう下へスクロール
    setTimeout(() => {
      const bubble = $("speechBubble");
      if (bubble) bubble.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }, 60);
  }

  function renderDashboard() {
    const s = memory.state;
    $("statTotal").textContent = s.totalAnswered;
    $("statAcc").textContent = s.totalAnswered > 0 ? Math.round((s.totalCorrect / s.totalAnswered) * 100) + "%" : "-";
    $("statStreak").textContent = s.streak;

    // ユーザー好みベクトルバー
    const vecEl = $("userVecBars");
    if (vecEl) {
      vecEl.innerHTML = "";
      const v = s.userVec || { sweet: 1, stoic: 1, humor: 1, heal: 1 };
      const defs = [
        { k: "sweet", label: `甘やかし希望（ご褒美：${s.favoriteReward || "紅茶"}）`, color: "#f472b6" },
        { k: "stoic", label: "ストイック・引っ張り希望", color: "#60a5fa" },
        { k: "humor", label: "ユーモア・ツッコミ希望", color: "#fbbf24" },
        { k: "heal",  label: "癒やし・穏やか希望", color: "#34d399" }
      ];
      defs.forEach((d) => {
        const pct = Math.min(100, Math.round(((v[d.k] || 1) / 6) * 100));
        const row = document.createElement("div");
        row.innerHTML = `
          <div class="d-top"><span>${d.label}</span><span>${v[d.k] || 1}</span></div>
          <div class="d-track"><div class="d-fill" style="width:${pct}%; background:${d.color};"></div></div>
        `;
        vecEl.appendChild(row);
      });
    }

    // コーチング知能（オンライン強化学習モニタ）
    const pEl = $("policyBars");
    const bSt = $("brainStatus");
    if (pEl && s.policy) {
      if (bSt) bSt.textContent = `学習更新回数：${s.policy.updates || 0}回（あなたの反応に合わせて重みを自動調整中）`;
      pEl.innerHTML = "";
      POLICY_ACTIONS.forEach((act) => {
        const st = (s.policy.stats && s.policy.stats[act.id]) || { picks: 0, totalReward: 0 };
        const pct = Math.min(100, Math.max(8, Math.round(50 + st.totalReward * 25)));
        const row = document.createElement("div");
        row.innerHTML = `
          <div class="d-top"><span>${act.label}</span><span>採用 ${st.picks}回 / 報酬 ${st.totalReward >= 0 ? "+" : ""}${st.totalReward}</span></div>
          <div class="d-track"><div class="d-fill" style="width:${pct}%; background:${act.color};"></div></div>
        `;
        pEl.appendChild(row);
      });
    }

    const barsEl = $("domainBars");
    barsEl.innerHTML = "";
    Object.values(window.JP_EXAM_DOMAINS).forEach((d) => {
      const qs = window.JP_EXAM_QUESTIONS.filter((q) => q.domain === d.id);
      const concepts = Array.from(new Set(qs.flatMap((q) => q.concepts)));
      const seen = concepts.filter((c) => memory.state.concepts[c]?.attempts > 0);
      const avg = seen.length > 0
        ? Math.round((seen.reduce((sum, c) => sum + memory.state.concepts[c].mastery, 0) / seen.length) * 100)
        : 0;
      const row = document.createElement("div");
      row.innerHTML = `
        <div class="d-top"><span>${d.label}</span><span>${seen.length ? avg + "%" : "未学習"}</span></div>
        <div class="d-track"><div class="d-fill" style="width:${avg}%; background:${d.color};"></div></div>
      `;
      barsEl.appendChild(row);
    });

    const logEl = $("logList");
    logEl.innerHTML = s.logs.length === 0
      ? '<div class="log-item" style="color:var(--muted)">問題を解くか話しかけると記憶ログが残ります。</div>'
      : s.logs.map((l) => `<div class="log-item"><strong>[${l.tag}]</strong> ${l.detail}</div>`).join("");

    drawKnowledgeGraph();
  }

  function drawKnowledgeGraph() {
    const canvas = $("graphCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    const allConcepts = Array.from(new Set(window.JP_EXAM_QUESTIONS.flatMap((q) => q.concepts)));
    const pos = {};
    const cols = 4;
    allConcepts.forEach((name, i) => {
      const col = i % cols;
      const row = Math.floor(i / cols);
      const x = 52 + col * ((w - 104) / (cols - 1)) + (row % 2 === 1 ? 10 : -8);
      const y = 30 + row * 47;
      pos[name] = { x, y };
    });

    ctx.lineWidth = 1.2;
    for (const [a, b] of window.JP_CONCEPT_LINKS) {
      if (!pos[a] || !pos[b]) continue;
      ctx.strokeStyle = "rgba(167,139,250,0.3)";
      ctx.beginPath();
      ctx.moveTo(pos[a].x, pos[a].y);
      ctx.lineTo(pos[b].x, pos[b].y);
      ctx.stroke();
    }

    const colorMap = { unseen: "#64748b", weak: "#f87171", learning: "#fbbf24", mastered: "#34d399" };
    for (const name of allConcepts) {
      const p = pos[name];
      const st = memory.getConceptStatus(name);
      ctx.beginPath();
      ctx.arc(p.x, p.y, 7, 0, Math.PI * 2);
      ctx.fillStyle = colorMap[st.state];
      ctx.fill();
      ctx.fillStyle = "#cbd5e1";
      ctx.font = "9.5px sans-serif";
      ctx.textAlign = "center";
      const label = name.length > 8 ? name.slice(0, 7) + "…" : name;
      ctx.fillText(label, p.x, p.y + 18);
    }
  }

  function submitComment(overrideText) {
    const text = (typeof overrideText === "string" ? overrideText : $("consultInput").value).trim();
    if (!text) return;
    const reply = engine.handleUserComment(text, currentQ, isAnswered);
    if (reply.suggestMode) {
      currentMode = reply.suggestMode;
      quickCount = 0;
      document.querySelectorAll(".pill").forEach((el) => {
        el.classList.toggle("active", el.dataset.mode === currentMode);
      });
    }
    setCoachSpeech(reply);
    renderDashboard();
    $("consultInput").value = "";
    // 吹き出しが下にあるため、送信後は吹き出しが見える位置へスクロール
    setTimeout(() => {
      const bubble = $("speechBubble");
      if (bubble) bubble.scrollIntoView({ behavior: "smooth", block: "end" });
    }, 60);
  }

  if (window.visualViewport) {
    const baseHeight = window.innerHeight;
    const syncViewportHeight = () => {
      const shell = document.querySelector(".phone-shell");
      if (shell) {
        const vh = Math.round(window.visualViewport.height);
        shell.style.height = `${vh}px`;
        shell.classList.toggle("kb-open", baseHeight - vh > 120);
      }
      window.scrollTo(0, 0);
    };
    window.visualViewport.addEventListener("resize", syncViewportHeight);
    window.visualViewport.addEventListener("scroll", syncViewportHeight);
    syncViewportHeight();
  }

  // 静真タップで息抜き雑談
  $("charStage").addEventListener("click", () => {
    sfx.playTap();
    setCoachSpeech(engine.getTapBanter());
    renderDashboard();
  });

  $("sfxToggleBtn").addEventListener("click", () => {
    sfx.enabled = !sfx.enabled;
    $("sfxToggleBtn").textContent = sfx.enabled ? "🔔 効果音" : "🔕 無音";
  });

  // ブラウザ内 0円リアルタイム日本語音声（piper-plus）の ON/OFF
  const voiceBtn = $("voiceToggleBtn");
  if (voiceBtn) {
    voiceBtn.addEventListener("click", async () => {
      const tts = window.JP_REALTIME_TTS;
      if (!tts) {
        voiceBtn.textContent = "🗣️ 要Vite起動";
        return;
      }
      if (tts.enabled) {
        tts.enabled = false;
        tts.stop();
        voiceBtn.textContent = "🗣️ 声: OFF";
        return;
      }
      voiceBtn.disabled = true;
      tts.onStatus = (msg) => { voiceBtn.textContent = `🗣️ ${msg}`; };
      const ok = await tts.init("css10");
      voiceBtn.disabled = false;
      if (ok) {
        tts.enabled = true;
        voiceBtn.textContent = "🗣️ 声: ON";
        const curText = $("coachSpeech").textContent;
        if (curText) tts.speak(curText);
      } else {
        voiceBtn.textContent = "🗣️ 読込失敗";
      }
    });
  }

  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const t = btn.dataset.tab;
      document.querySelectorAll(".tab-btn").forEach((b) => b.classList.toggle("active", b === btn));
      $("pane-study").classList.toggle("active", t === "study");
      $("pane-graph").classList.toggle("active", t === "graph");
      $("composerBar").style.display = t === "study" ? "block" : "none";
      if (t === "graph") renderDashboard();
    });
  });

  document.querySelectorAll(".pill").forEach((el) => {
    el.addEventListener("click", () => {
      currentMode = el.dataset.mode;
      quickCount = 0;
      document.querySelectorAll(".pill").forEach((b) => b.classList.toggle("active", b === el));
      renderQuestion();
    });
  });

  $("nextBtn").addEventListener("click", () => {
    if (currentMode === "quick3" && quickCount >= 3) {
      quickCount = 0;
      renderQuestion(false);
      setCoachSpeech({
        text: "3問お疲れさまでした！短い時間でも毎日顔を見せてくれるのが一番嬉しいです。今日はここで終えても大丈夫ですよ。",
        mood: "joy",
        sfx: "fanfare"
      });
      return;
    }
    renderQuestion(true);
  });

  $("consultBtn").addEventListener("click", () => submitComment());
  $("consultInput").addEventListener("keydown", (e) => {
    if (e.key === "Enter") submitComment();
  });
  $("consultInput").addEventListener("focus", () => {
    setTimeout(() => {
      const bubble = $("speechBubble");
      if (bubble) bubble.scrollIntoView({ behavior: "smooth", block: "end" });
    }, 120);
  });
  document.querySelectorAll(".q-chip").forEach((chip) => {
    chip.addEventListener("click", () => submitComment(chip.dataset.quick));
  });

  $("resetBtn").addEventListener("click", () => {
    memory.reset();
    quickCount = 0;
    setCoachSpeech(engine.getWelcomeSpeech());
    renderQuestion();
    renderDashboard();
  });

  setCoachSpeech(engine.getWelcomeSpeech());
  renderQuestion();
  renderDashboard();
})();

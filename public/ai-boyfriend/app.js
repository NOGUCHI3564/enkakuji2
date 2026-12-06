// ==========================================
// 1. Personas Loaded from personas.js
// ==========================================
const PERSONAS = window.BOYFRIEND_PERSONAS;

const SAMPLE_PROMPTS = [
  "昨日、芦田川でうなぎを取ろうとしたんだ",
  "最近チリトマトヌードルにハマってるんだよね",
  "仕事は好きじゃないけど、カフェは落ち着くんだ",
  "ちょっと仕事が忙しくて疲れちゃった"
];

// ==========================================
// 2. Hybrid Local NLU (Tiny JA Model v3 + Segmenter)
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
    "bias", `c0=${c0}`, `cm1=${cm1}`, `cp1=${cp1}`,
    `c-1_0=${cm1}${c0}`, `c0_1=${c0}${cp1}`,
    `c-2_0=${cm2}${cm1}${c0}`, `c0_2=${c0}${cp1}${cp2}`,
    `t0=${t0}`, `t-1_0=${tm1}${t0}`, `t0_1=${t0}${tp1}`,
    `t-1_0_1=${tm1}${t0}${tp1}`, `t-2_0=${tm2}${tm1}${t0}`, `t0_2=${t0}${tp1}${tp2}`,
    `same_p=${samePrev}_${t0}`, `same_n=${sameNext}_${t0}`,
    `pt=${prevTag}`, `pt2=${prev2Tag}_${prevTag}`, `pt_t0=${prevTag}_${t0}`,
    `pt_same=${prevTag}_${samePrev}_${t0}`, `pt_c0=${prevTag}_${c0}`,
    `cm1_t0=${cm1}_${t0}`, `t0_cp1=${t0}_${cp1}`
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
  "記憶", "思い出", "こと", "もの", "ため", "よう", "感じ", "私", "僕", "俺", "自分", "キミ", "今日", "昨日", "最近"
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

    const nextSeg = segs[idx + 1];
    const isInflectedStem =
      nextSeg &&
      /^[っったてういきぎしちにびみりれらな]/.test(nextSeg.text) &&
      /^[\u4e00-\u9fff]{1,2}$/.test(seg.text);
    if (isInflectedStem) {
      if (buf) { rawSpans.push(buf); buf = ""; }
      continue;
    }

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

function analyzeText(text) {
  const m = window.MINDGRAPH_MODEL_JA;
  if (!m) return { keywords: [], sentiment: 0, intent: "general" };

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

    if (hasNegationJa(clause)) {
      if (clauseSent > 0) clauseSent = -1;
    } else if (clauseIntent === "preference" || clauseIntent === "pos_state") {
      clauseSent = 1;
    } else if (clauseIntent === "neg_state") {
      clauseSent = -1;
    }

    const w = idx === clauses.length - 1 ? 1.5 : 0.7;
    weightedSentSum += clauseSent * w;
    weightTotal += w;
    finalIntent = clauseIntent;
  });

  const avgSent = weightTotal > 0 ? weightedSentSum / weightTotal : 0;
  const sentiment = avgSent > 0.2 ? 1 : avgSent < -0.2 ? -1 : 0;
  return { keywords, sentiment, intent: finalIntent };
}

// ==========================================
// 3. Semantic Group Kernel & Memory Graph
// ==========================================
const SEMANTIC_CATEGORIES = [
  {
    id: "nature_water",
    label: "自然・水辺",
    suffixRe: /(川|山|海|湖|池|森|林|エビ|魚|鳥|虫|花|木|草)$/,
    words: new Set(["うなぎ", "鮒", "手長エビ", "めだか", "かえる", "ほたる", "泥", "川", "魚釣り", "猫", "犬"])
  },
  {
    id: "food",
    label: "食べ物・飲み物",
    suffixRe: /(カレー|ラーメン|ヌードル|うどん|そば|パスタ|パフェ|ケーキ|パン|サンド|ライス|焼き|丼|茶|コーヒー|ラテ|味|弁当|ソーダ)$/,
    words: new Set(["うなぎ", "りんご", "みかん", "いちご", "おにぎり", "たこ焼き", "料理", "コーヒー", "紅茶"])
  },
  {
    id: "place",
    label: "場所・思い出の地",
    suffixRe: /(学校|小学校|中学校|高校|大学|ホテル|駅|店|館|園|場|社|寺|カフェ|図書館|駐車場|温泉|川)$/,
    words: new Set(["京都", "泥", "キャンプ場", "水族館", "美術館", "プラネタリウム", "サウナ", "映画館"])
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

const STORAGE_KEY = "ai_boyfriend_memory_v1";

class MemoryGraph {
  constructor() {
    this.nodes = new Map();
    this.edges = new Map();
    this.workingMemory = new Map();
    this.turns = 0;
    this.bondPoints = 0;
    this.userName = "";
    this.recentStress = null;
    this.recentPlan = null;
    this.load();
  }

  load() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (!saved) return;
      const data = JSON.parse(saved);
      this.turns = data.turns || 0;
      this.bondPoints = data.bondPoints || 0;
      this.userName = data.userName || "";
      this.recentStress = data.recentStress || null;
      this.recentPlan = data.recentPlan || null;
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
      bondPoints: this.bondPoints,
      userName: this.userName,
      recentStress: this.recentStress,
      recentPlan: this.recentPlan,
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
    this.bondPoints = 0;
    this.recentStress = null;
    this.recentPlan = null;
    localStorage.removeItem(STORAGE_KEY);
  }

  getBondLevel() {
    return Math.floor(this.bondPoints / 5) + 1;
  }

  edgeKey(a, b) {
    return a < b ? `${a}||${b}` : `${b}||${a}`;
  }

  ingest(text, keywords, sentiment, canvasW, canvasH, intent = "experience") {
    this.turns += 1;
    this.bondPoints += sentiment > 0 ? 2 : 1;
    const now = new Date().toLocaleString();

    // Track care memory (stress & future plans)
    if (sentiment < 0 && keywords.length > 0) {
      this.recentStress = keywords[0];
    }
    if (intent === "plan_thought" && keywords.length > 0) {
      this.recentPlan = keywords[0];
    }

    for (const [k, score] of this.workingMemory.entries()) {
      const next = score * 0.65;
      if (next < 0.15) this.workingMemory.delete(k);
      else this.workingMemory.set(k, next);
    }

    const previousMemories = Array.from(this.workingMemory.entries())
      .filter(([k]) => !keywords.includes(k))
      .sort((a, b) => b[1] - a[1]);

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
      }
      node.count += 1;
      node.sentiment += sentiment;
      node.pulse = 1.0;
      node.episodes.push({ text, time: now });
    }

    for (let i = 0; i < keywords.length; i++) {
      for (let j = i + 1; j < keywords.length; j++) {
        this.addEdge(keywords[i], keywords[j], 1.0);
      }
    }

    if (previousMemories.length > 0 && keywords.length > 0) {
      this.addEdge(keywords[0], previousMemories[0][0], 0.45);
    }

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
      if (isSub) this.addEdge(kw, existingId, 1.2);

      const exCats = existingNode.categories || getSemanticCategories(existingId).map((c) => c.id);
      if (exCats.some((c) => kwCats.has(c))) {
        this.addEdge(kw, existingId, 0.65);
      }
    }
  }

  findSemanticMatch(word, excludeSet) {
    const cats = getSemanticCategories(word);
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

  pickFavoriteOrStaleNode() {
    const all = Array.from(this.nodes.values());
    if (all.length === 0) return null;
    const favorites = all.filter((n) => n.sentiment > 0);
    const pool = favorites.length > 0 ? favorites : all;
    return pool[Math.floor(Math.random() * pool.length)];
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
      targetNode.count += oldNode.count;
      targetNode.sentiment += oldNode.sentiment;
      targetNode.pulse = 1.0;
      const existingTexts = new Set(targetNode.episodes.map((e) => `${e.time}::${e.text}`));
      for (const ep of oldNode.episodes) {
        if (!existingTexts.has(`${ep.time}::${ep.text}`)) targetNode.episodes.push(ep);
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

    for (const [key, edge] of Array.from(this.edges.entries())) {
      if (edge.source !== oldId && edge.target !== oldId) continue;
      this.edges.delete(key);
      const other = edge.source === oldId ? edge.target : edge.source;
      if (other !== newId) this.addEdge(newId, other, edge.weight);
    }

    if (this.workingMemory.has(oldId)) {
      const prevScore = this.workingMemory.get(oldId);
      this.workingMemory.delete(oldId);
      this.workingMemory.set(newId, Math.max(prevScore, this.workingMemory.get(newId) || 0));
    }

    this.save();
    return targetNode;
  }

  deleteNode(nodeId) {
    if (!this.nodes.has(nodeId)) return;
    this.nodes.delete(nodeId);
    for (const [key, edge] of Array.from(this.edges.entries())) {
      if (edge.source === nodeId || edge.target === nodeId) this.edges.delete(key);
    }
    this.workingMemory.delete(nodeId);
    this.save();
  }
}

// ==========================================
// 4. Boyfriend Response & Proactive Engine
// ==========================================
function getTimeGreeting() {
  const h = new Date().getHours();
  if (h >= 5 && h < 11) return "おはよう";
  if (h >= 11 && h < 18) return "お疲れさま";
  return "こんばんは";
}

class BoyfriendEngine {
  constructor() {
    this.recentParts = new Set();
  }

  pickIndexed(list) {
    const candidates = list
      .map((text, idx) => ({ text, idx }))
      .filter((item) => !this.recentParts.has(item.text));
    const pool = candidates.length > 0 ? candidates : list.map((text, idx) => ({ text, idx }));
    const chosen = pool[Math.floor(Math.random() * pool.length)];
    this.recentParts.add(chosen.text);
    if (this.recentParts.size > 16) {
      const first = this.recentParts.values().next().value;
      this.recentParts.delete(first);
    }
    return chosen;
  }

  pick(list) {
    return this.pickIndexed(list).text;
  }

  generateReply(personaKey, keywords, sentiment, intent, previousMemories, graph) {
    const p = PERSONAS[personaKey];
    const refs = [];
    const audioKeys = [];

    if (keywords.length === 0) {
      const picked = this.pickIndexed(p.proactiveCold);
      audioKeys.push(`proactive_cold_${picked.idx}`);
      return {
        text: picked.text.replace("{greeting}", getTimeGreeting()),
        refs: [],
        audioKeys
      };
    }

    const curr = keywords[0];
    refs.push(curr);

    const exclude = new Set(keywords);
    const semMatch = graph.findSemanticMatch(curr, exclude);

    let prev = null;
    if (previousMemories.length > 0) {
      prev = previousMemories[0][0];
    } else {
      const neighbors = graph.getConnectedNodes(curr);
      const oldNeighbor = neighbors.find((n) => !keywords.includes(n.id));
      if (oldNeighbor) prev = oldNeighbor.id;
    }

    const reactKey = intent && p.reactions[intent] ? intent : "general";
    const part1 = this.pick(p.reactions[reactKey]);

    let part2 = "";
    let groupLabel = "";
    const bridgeRoll = Math.random();
    if (semMatch && bridgeRoll < 0.42) {
      part2 = " " + this.pick(p.bridges.semantic);
      prev = semMatch.nodeId;
      groupLabel = semMatch.groupLabel;
      refs.push(prev);
    } else if (prev && bridgeRoll < 0.76) {
      part2 = " " + this.pick(p.bridges.memory);
      refs.push(prev);
    }

    const currCats = getSemanticCategories(curr);
    let qKey = "general";
    if (intent === "neg_state" || sentiment < 0) qKey = "neg_state";
    else if (currCats.length > 0 && p.questions[currCats[0].id] && Math.random() < 0.65) {
      qKey = currCats[0].id;
    }
    const qPicked = this.pickIndexed(p.questions[qKey]);
    const part3 = " " + qPicked.text;
    audioKeys.push(`q_${qKey}_${qPicked.idx}`);

    // Bond Level 2+: occasionally add an intimate/caring closing line
    let part4 = "";
    if (graph.getBondLevel() >= 2 && p.intimateLines && Math.random() < 0.35) {
      const intPicked = this.pickIndexed(p.intimateLines);
      part4 = " " + intPicked.text;
      audioKeys.push(`intimate_${intPicked.idx}`);
    }

    const userCall = graph.userName || p.defaultCall || "キミ";
    const text = (part1 + part2 + part3 + part4)
      .replaceAll("{curr}", curr)
      .replaceAll("{prev}", prev || "")
      .replaceAll("{group}", groupLabel)
      .replaceAll("{user}", userCall);
    return { text, refs, audioKeys };
  }

  generateProactive(personaKey, graph) {
    const p = PERSONAS[personaKey];
    const greeting = getTimeGreeting();
    const userCall = graph.userName || p.defaultCall || "キミ";

    // Priority 1: Follow up on recent stress/fatigue
    if (graph.recentStress && p.careStress) {
      const stress = graph.recentStress;
      graph.recentStress = null;
      graph.save();
      const raw = this.pick(p.careStress);
      return {
        text: raw.replaceAll("{stress}", stress).replaceAll("{user}", userCall),
        refs: [stress],
        audioKeys: []
      };
    }

    // Priority 2: Follow up on recent plan/wish
    if (graph.recentPlan && p.carePlan) {
      const plan = graph.recentPlan;
      graph.recentPlan = null;
      graph.save();
      const raw = this.pick(p.carePlan);
      return {
        text: raw.replaceAll("{plan}", plan).replaceAll("{user}", userCall),
        refs: [plan],
        audioKeys: []
      };
    }

    const memNode = graph.pickFavoriteOrStaleNode();
    if (memNode) {
      const raw = this.pick(p.proactiveWithMemory);
      return {
        text: raw.replaceAll("{greeting}", greeting).replaceAll("{mem}", memNode.label).replaceAll("{user}", userCall),
        refs: [memNode.label],
        audioKeys: []
      };
    }

    const picked = this.pickIndexed(p.proactiveCold);
    return {
      text: picked.text.replaceAll("{greeting}", greeting).replaceAll("{user}", userCall),
      refs: [],
      audioKeys: [`proactive_cold_${picked.idx}`]
    };
  }

  generateTapReaction(personaKey, graph) {
    const p = PERSONAS[personaKey];
    const userCall = graph.userName || p.defaultCall || "キミ";
    const list = p.tapLines || ["どうしたの？"];
    const picked = this.pickIndexed(list);
    return {
      text: picked.text.replaceAll("{user}", userCall),
      audioKeys: [`tap_${picked.idx}`]
    };
  }
}

// ==========================================
// 5. Force-Directed Memory Graph Canvas
// ==========================================
class GraphRenderer {
  constructor(canvas, graph, onSelectNode) {
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d");
    this.graph = graph;
    this.onSelectNode = onSelectNode;
    this.draggingNode = null;
    this.hoveredNode = null;
    this.selectedNodeId = null;

    this.resize();
    window.addEventListener("resize", () => this.resize());
    this.bindEvents();
    requestAnimationFrame(() => this.loop());
  }

  resize() {
    const rect = this.canvas.parentElement.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    this.width = rect.width;
    this.height = rect.height;
    this.canvas.width = rect.width * dpr;
    this.canvas.height = rect.height * dpr;
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  getNodeAt(x, y) {
    for (const node of Array.from(this.graph.nodes.values()).reverse()) {
      const r = this.nodeRadius(node);
      const dx = node.x - x;
      const dy = node.y - y;
      if (dx * dx + dy * dy <= (r + 6) * (r + 6)) return node;
    }
    return null;
  }

  nodeRadius(node) {
    return Math.min(34, 12 + Math.sqrt(node.count) * 5);
  }

  nodeColor(node) {
    if (node.sentiment > 0) return "#fbbf24";
    if (node.sentiment < 0) return "#818cf8";
    return "#34d399";
  }

  bindEvents() {
    let downPos = null;
    const getXY = (clientX, clientY) => {
      const rect = this.canvas.getBoundingClientRect();
      return { x: clientX - rect.left, y: clientY - rect.top };
    };

    const startDrag = (clientX, clientY) => {
      const { x, y } = getXY(clientX, clientY);
      downPos = { x, y };
      this.draggingNode = this.getNodeAt(x, y);
    };

    const moveDrag = (clientX, clientY) => {
      const { x, y } = getXY(clientX, clientY);
      if (this.draggingNode) {
        this.draggingNode.x = x;
        this.draggingNode.y = y;
        this.draggingNode.vx = 0;
        this.draggingNode.vy = 0;
      } else {
        this.hoveredNode = this.getNodeAt(x, y);
        this.canvas.style.cursor = this.hoveredNode ? "pointer" : "grab";
      }
    };

    const endDrag = (clientX, clientY) => {
      if (this.draggingNode && downPos) {
        const { x, y } = getXY(clientX, clientY);
        const dx = x - downPos.x;
        const dy = y - downPos.y;
        if (dx * dx + dy * dy < 36) {
          this.selectedNodeId = this.draggingNode.id;
          this.onSelectNode(this.draggingNode);
        }
      }
      this.draggingNode = null;
      downPos = null;
    };

    this.canvas.addEventListener("mousedown", (e) => startDrag(e.clientX, e.clientY));
    window.addEventListener("mousemove", (e) => moveDrag(e.clientX, e.clientY));
    window.addEventListener("mouseup", (e) => endDrag(e.clientX, e.clientY));

    this.canvas.addEventListener("touchstart", (e) => {
      if (e.touches[0]) startDrag(e.touches[0].clientX, e.touches[0].clientY);
    }, { passive: true });
    this.canvas.addEventListener("touchmove", (e) => {
      if (this.draggingNode && e.touches[0]) {
        e.preventDefault();
        moveDrag(e.touches[0].clientX, e.touches[0].clientY);
      }
    }, { passive: false });
    this.canvas.addEventListener("touchend", (e) => {
      const t = e.changedTouches[0];
      if (t) endDrag(t.clientX, t.clientY);
    });
  }

  stepPhysics() {
    const nodes = Array.from(this.graph.nodes.values());
    const cx = this.width / 2;
    const cy = this.height / 2;

    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j];
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const distSq = dx * dx + dy * dy + 0.01;
        if (distSq > 90000) continue;
        const dist = Math.sqrt(distSq);
        const force = 1800 / distSq;
        const fx = (dx / dist) * force;
        const fy = (dy / dist) * force;
        a.vx -= fx; a.vy -= fy;
        b.vx += fx; b.vy += fy;
      }
    }

    for (const edge of this.graph.edges.values()) {
      const a = this.graph.nodes.get(edge.source);
      const b = this.graph.nodes.get(edge.target);
      if (!a || !b) continue;
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const dist = Math.sqrt(dx * dx + dy * dy) || 1;
      const targetDist = Math.max(70, 140 - edge.weight * 12);
      const force = (dist - targetDist) * 0.018;
      const fx = (dx / dist) * force;
      const fy = (dy / dist) * force;
      a.vx += fx; a.vy += fy;
      b.vx -= fx; b.vy -= fy;
    }

    for (const n of nodes) {
      if (n === this.draggingNode) continue;
      n.vx += (cx - n.x) * 0.0025;
      n.vy += (cy - n.y) * 0.0025;
      n.vx *= 0.86;
      n.vy *= 0.86;
      n.x = Math.max(30, Math.min(this.width - 30, n.x + n.vx));
      n.y = Math.max(30, Math.min(this.height - 30, n.y + n.vy));
      if (n.pulse > 0) n.pulse = Math.max(0, n.pulse - 0.02);
    }
  }

  draw() {
    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.width, this.height);

    for (const edge of this.graph.edges.values()) {
      const a = this.graph.nodes.get(edge.source);
      const b = this.graph.nodes.get(edge.target);
      if (!a || !b) continue;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.strokeStyle = `rgba(244, 114, 182, ${Math.min(0.55, 0.14 + edge.weight * 0.1)})`;
      ctx.lineWidth = Math.min(5, 1 + edge.weight * 0.7);
      ctx.stroke();
    }

    for (const node of this.graph.nodes.values()) {
      const r = this.nodeRadius(node);
      const color = this.nodeColor(node);
      const isSelected = node.id === this.selectedNodeId;
      const isHovered = node === this.hoveredNode;

      if (node.pulse > 0) {
        ctx.beginPath();
        ctx.arc(node.x, node.y, r + (1 - node.pulse) * 22, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(244, 114, 182, ${node.pulse * 0.8})`;
        ctx.lineWidth = 2;
        ctx.stroke();
      }

      ctx.beginPath();
      ctx.arc(node.x, node.y, r, 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.globalAlpha = isSelected || isHovered ? 1.0 : 0.85;
      ctx.fill();
      ctx.globalAlpha = 1.0;

      ctx.lineWidth = isSelected ? 3 : 1.5;
      ctx.strokeStyle = isSelected ? "#ffffff" : "rgba(255,255,255,0.25)";
      ctx.stroke();

      ctx.font = `${isSelected || isHovered ? "700" : "500"} 12px sans-serif`;
      ctx.fillStyle = "#f3edf7";
      ctx.textAlign = "center";
      ctx.fillText(node.label, node.x, node.y + r + 14);
    }
  }

  loop() {
    this.stepPhysics();
    this.draw();
    requestAnimationFrame(() => this.loop());
  }
}

// ==========================================
// 6. App Controller & Proactive Timer
// ==========================================
const chatLog = document.getElementById("chatLog");
const textInput = document.getElementById("textInput");
const sendBtn = document.getElementById("sendBtn");
const micBtn = document.getElementById("micBtn");
const personaSelect = document.getElementById("personaSelect");
const proactiveBtn = document.getElementById("proactiveBtn");
const autoTalkBtn = document.getElementById("autoTalkBtn");
const resetBtn = document.getElementById("resetBtn");
const samplePrompts = document.getElementById("samplePrompts");

const nodeInspector = document.getElementById("nodeInspector");
const inspectorTitle = document.getElementById("inspectorTitle");
const inspectorRenameInput = document.getElementById("inspectorRenameInput");
const inspectorRenameBtn = document.getElementById("inspectorRenameBtn");
const inspectorDeleteBtn = document.getElementById("inspectorDeleteBtn");
const inspectorMeta = document.getElementById("inspectorMeta");
const episodesList = document.getElementById("episodesList");
let activeInspectorNodeId = null;

const memoryGraph = new MemoryGraph();
const boyfriendEngine = new BoyfriendEngine();
const renderer = new GraphRenderer(
  document.getElementById("graphCanvas"),
  memoryGraph,
  showInspector
);

let currentPersona = "gentle";
let autoTalkEnabled = false;
let idleTimer = null;

function scheduleAutoTalk() {
  if (idleTimer) clearTimeout(idleTimer);
  if (!autoTalkEnabled) return;
  idleTimer = setTimeout(() => {
    triggerProactiveTalk();
  }, 15000);
}

function updateStats() {
  const statEl = document.getElementById("statNodes");
  if (statEl) statEl.textContent = `記憶: ${memoryGraph.nodes.size} | 繋がり: ${memoryGraph.edges.size}`;
  const tabCnt = document.getElementById("tabNodeCount");
  if (tabCnt) tabCnt.textContent = String(memoryGraph.nodes.size);
  document.getElementById("bondBadge").textContent = `絆 Lv.${memoryGraph.getBondLevel()}`;
}

function escapeHtml(str) {
  return str.replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
}

function showInspector(node) {
  activeInspectorNodeId = node.id;
  inspectorTitle.textContent = node.label;
  inspectorRenameInput.value = node.label;
  const neighbors = memoryGraph.getConnectedNodes(node.id).slice(0, 4).map((n) => n.id).join(", ");
  inspectorMeta.textContent = `登場: ${node.count}回 | 繋がり: ${neighbors || "なし"}`;
  episodesList.innerHTML = "";
  for (const ep of [...node.episodes].reverse()) {
    const div = document.createElement("div");
    div.className = "episode-item";
    div.innerHTML = `<div class="episode-time">${ep.time}</div><div>${escapeHtml(ep.text)}</div>`;
    episodesList.appendChild(div);
  }
  nodeInspector.classList.add("visible");
}

document.getElementById("inspectorClose").onclick = () => {
  nodeInspector.classList.remove("visible");
  activeInspectorNodeId = null;
};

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
  if (renderer.selectedNodeId === activeInspectorNodeId) renderer.selectedNodeId = null;
  activeInspectorNodeId = null;
  nodeInspector.classList.remove("visible");
  updateStats();
};

function appendMessage(role, text, refs = []) {
  const div = document.createElement("div");
  div.className = `msg ${role}`;
  const body = document.createElement("div");
  body.textContent = text;
  div.appendChild(body);

  if (refs.length > 0) {
    const meta = document.createElement("div");
    meta.className = "msg-meta";
    meta.innerHTML = refs.map((r) => `<span class="chip">覚えた記憶: ${escapeHtml(r)}</span>`).join("");
    div.appendChild(meta);
  }

  chatLog.appendChild(div);
  chatLog.scrollTop = chatLog.scrollHeight;
  return { div, body };
}

const characterStage = document.getElementById("characterStage");
const stageStatus = document.getElementById("stageStatus");
const charPortrait = document.getElementById("charPortrait");
const particlesLayer = document.getElementById("particlesLayer");

function spawnParticles(emojis) {
  if (!particlesLayer) return;
  for (let i = 0; i < 4; i++) {
    setTimeout(() => {
      const span = document.createElement("span");
      span.className = "particle";
      span.textContent = emojis[Math.floor(Math.random() * emojis.length)];
      span.style.left = `${30 + Math.random() * 40}%`;
      span.style.bottom = `${35 + Math.random() * 25}%`;
      particlesLayer.appendChild(span);
      setTimeout(() => span.remove(), 1650);
    }, i * 160);
  }
}

let voiceEnabled = true;
let activeAudio = null;
let audioPlayToken = 0;

function stopAudioQueue() {
  audioPlayToken++;
  if (activeAudio) {
    activeAudio.pause();
    activeAudio = null;
  }
}

const LOCAL_TTS_API = "http://127.0.0.1:5050/tts";

async function playRealtimeOrFallback(personaKey, text, sentiment, audioKeys) {
  stopAudioQueue();
  if (!voiceEnabled) return;
  const myToken = audioPlayToken;
  const emotion = sentiment > 0 ? "pos" : sentiment < 0 ? "neg" : "neu";

  // 1. Try local Real-Time Emotional TTS Bridge (Style-Bert-VITS2 -> VOICEVOX)
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 10000);
    const resp = await fetch(LOCAL_TTS_API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text, persona: personaKey, emotion }),
      signal: controller.signal
    });
    clearTimeout(timer);
    if (resp.ok && myToken === audioPlayToken) {
      const blob = await resp.blob();
      const url = URL.createObjectURL(blob);
      await new Promise((resolve) => {
        const audio = new Audio(url);
        activeAudio = audio;
        audio.onended = () => { URL.revokeObjectURL(url); resolve(); };
        audio.onerror = () => { URL.revokeObjectURL(url); resolve(); };
        audio.play().catch(() => { URL.revokeObjectURL(url); resolve(); });
      });
      if (myToken === audioPlayToken) activeAudio = null;
      return;
    }
  } catch (_) {
    // Bridge server not running -> silently fall back to pre-generated MP3 parts
  }

  // 2. Fallback: pre-generated MP3 queue
  if (myToken !== audioPlayToken || !audioKeys || audioKeys.length === 0) return;
  for (const key of audioKeys) {
    if (myToken !== audioPlayToken) return;
    const src = `./assets/audio/${personaKey}/${key}.mp3`;
    await new Promise((resolve) => {
      const audio = new Audio(src);
      activeAudio = audio;
      audio.onended = () => resolve();
      audio.onerror = () => resolve();
      audio.play().catch(() => resolve());
    });
  }
  if (myToken === audioPlayToken) activeAudio = null;
}

async function streamBoyfriendMessage(text, refs, sentiment = 0, audioKeys = []) {
  const p = PERSONAS[currentPersona];
  const { div, body } = appendMessage("ai", "", []);
  body.textContent = `${p.name}が考え中...`;
  body.style.color = "var(--muted)";

  if (characterStage) {
    characterStage.classList.remove("speaking");
    characterStage.classList.add("thinking");
    if (stageStatus) stageStatus.textContent = "考え中...";
  }

  await new Promise((r) => setTimeout(r, 380 + Math.random() * 260));

  if (characterStage) {
    characterStage.classList.remove("thinking");
    characterStage.classList.add("speaking");
    if (stageStatus) stageStatus.textContent = "お話し中";
  }
  if (sentiment > 0) spawnParticles(["✨", "💖", "🌸"]);
  playRealtimeOrFallback(currentPersona, text, sentiment, audioKeys);

  body.style.color = "var(--text)";
  body.textContent = "";
  body.classList.add("typing-cursor");

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    body.textContent += ch;
    chatLog.scrollTop = chatLog.scrollHeight;
    const isPause = /[、。,.!?！？]/.test(ch);
    const delay = isPause ? 140 + Math.random() * 110 : 18 + Math.random() * 26;
    await new Promise((r) => setTimeout(r, delay));
  }

  body.classList.remove("typing-cursor");
  if (characterStage) {
    characterStage.classList.remove("speaking");
    if (stageStatus) stageStatus.textContent = "待機中";
  }

  if (refs.length > 0) {
    const meta = document.createElement("div");
    meta.className = "msg-meta";
    meta.innerHTML = refs.map((r) => `<span class="chip">覚えた記憶: ${escapeHtml(r)}</span>`).join("");
    div.appendChild(meta);
    chatLog.scrollTop = chatLog.scrollHeight;
  }
}

async function handleUserInput(rawText) {
  const text = rawText.trim();
  if (!text) return;
  textInput.value = "";
  if (idleTimer) clearTimeout(idleTimer);

  appendMessage("user", text);

  const { keywords, sentiment, intent } = analyzeText(text);
  const { previousMemories } = memoryGraph.ingest(
    text,
    keywords,
    sentiment,
    renderer.width,
    renderer.height,
    intent
  );
  updateStats();

  const { text: reply, refs, audioKeys } = boyfriendEngine.generateReply(
    currentPersona,
    keywords,
    sentiment,
    intent,
    previousMemories,
    memoryGraph
  );
  await streamBoyfriendMessage(reply, refs, sentiment, audioKeys);
  scheduleAutoTalk();
}

async function triggerProactiveTalk() {
  const { text, refs, audioKeys } = boyfriendEngine.generateProactive(currentPersona, memoryGraph);
  await streamBoyfriendMessage(text, refs, 1, audioKeys);
}

function applyPersona(key) {
  currentPersona = key;
  const p = PERSONAS[key];
  const av = document.getElementById("avatarIcon");
  av.textContent = p.avatar;
  av.style.background = `linear-gradient(135deg, ${p.color}, #7c3aed)`;
  document.documentElement.style.setProperty("--accent", p.color);
  if (charPortrait) {
    charPortrait.src = `./assets/char_${key}.jpg`;
    charPortrait.alt = p.name;
  }
  if (personaSelect.value !== key) personaSelect.value = key;
}

function computePersonaMatches(graph) {
  const nodes = Array.from(graph.nodes.values());
  let posCount = 0;
  let negCount = 0;
  const catCounts = { nature_water: 0, food: 0, place: 0 };

  for (const n of nodes) {
    if (n.sentiment > 0) posCount += n.count;
    else if (n.sentiment < 0) negCount += n.count;
    for (const c of n.categories || []) {
      if (catCounts[c] !== undefined) catCounts[c] += n.count;
    }
  }

  const total = Math.max(1, posCount + negCount + nodes.length);
  const posRatio = posCount / total;
  const negRatio = negCount / total;

  const ranked = Object.values(PERSONAS).map((p) => {
    const mp = p.matchProfile || { negBias: 1, posBias: 1, cats: {} };
    let rawScore = 60 + posRatio * 25 * mp.posBias + negRatio * 25 * mp.negBias;
    for (const [catId, weight] of Object.entries(mp.cats || {})) {
      rawScore += Math.min(18, (catCounts[catId] || 0) * 4 * weight);
    }
    const score = Math.min(99, Math.max(62, Math.round(rawScore)));
    return { persona: p, score };
  });

  return ranked.sort((a, b) => b.score - a.score);
}

const matchModal = document.getElementById("matchModal");
const matchBtn = document.getElementById("matchBtn");
const matchClose = document.getElementById("matchClose");
const matchSummary = document.getElementById("matchSummary");
const matchList = document.getElementById("matchList");

if (matchBtn && matchModal) {
  matchBtn.onclick = () => {
    const top3 = computePersonaMatches(memoryGraph).slice(0, 3);
    matchSummary.textContent = memoryGraph.nodes.size === 0
      ? "まだ記憶が少ないですが、現在の初期傾向からおすすめを表示しています。"
      : `記憶ノード（${memoryGraph.nodes.size}個）の感情と話題の傾向から、今あなたに合う相手を診断しました。`;

    matchList.innerHTML = "";
    for (const item of top3) {
      const p = item.persona;
      const row = document.createElement("div");
      row.className = "match-item";
      row.innerHTML = `
        <div class="avatar" style="background: linear-gradient(135deg, ${p.color}, #7c3aed); flex-shrink:0;">${p.avatar}</div>
        <div style="flex:1; min-width:0;">
          <div style="font-weight:700; font-size:0.9rem;">${p.name} <span style="font-weight:400; font-size:0.75rem; color:var(--muted);">(${p.tag})</span></div>
          <div style="font-size:0.76rem; color:var(--muted); margin-top:2px;">${p.matchReason}</div>
        </div>
        <div class="match-score" style="color:${p.color};">${item.score}%</div>
      `;
      row.onclick = () => {
        matchModal.classList.remove("visible");
        applyPersona(p.id);
        appendMessage("ai", p.welcome(getTimeGreeting()));
      };
      matchList.appendChild(row);
    }
    matchModal.classList.add("visible");
  };
  matchClose.onclick = () => matchModal.classList.remove("visible");
  matchModal.onclick = (e) => {
    if (e.target === matchModal) matchModal.classList.remove("visible");
  };
}

// Populate 8 personas selector
for (const p of Object.values(PERSONAS)) {
  const opt = document.createElement("option");
  opt.value = p.id;
  opt.textContent = p.title;
  personaSelect.appendChild(opt);
}

// Sample buttons
for (const s of SAMPLE_PROMPTS) {
  const btn = document.createElement("button");
  btn.className = "sample-btn";
  btn.textContent = s;
  btn.onclick = () => handleUserInput(s);
  samplePrompts.appendChild(btn);
}

// Speech Recognition
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
let recognition = null;
let isListening = false;

if (SpeechRecognition) {
  recognition = new SpeechRecognition();
  recognition.lang = "ja-JP";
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
    recognition.start();
    isListening = true;
    micBtn.classList.add("listening");
  }
};

sendBtn.onclick = () => handleUserInput(textInput.value);
textInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && !e.isComposing) handleUserInput(textInput.value);
});

personaSelect.onchange = (e) => {
  applyPersona(e.target.value);
  appendMessage("ai", PERSONAS[currentPersona].welcome(getTimeGreeting()));
};

proactiveBtn.onclick = () => triggerProactiveTalk();

// Mobile Tab Switcher
const tabChatBtn = document.getElementById("tabChatBtn");
const tabGraphBtn = document.getElementById("tabGraphBtn");
const chatView = document.getElementById("chatView");
const graphView = document.getElementById("graphView");

if (tabChatBtn && tabGraphBtn) {
  tabChatBtn.onclick = () => {
    tabChatBtn.classList.add("active");
    tabGraphBtn.classList.remove("active");
    chatView.classList.add("active");
    graphView.classList.remove("active");
  };
  tabGraphBtn.onclick = () => {
    tabGraphBtn.classList.add("active");
    tabChatBtn.classList.remove("active");
    graphView.classList.add("active");
    chatView.classList.remove("active");
    requestAnimationFrame(() => renderer.resize());
  };
}

autoTalkBtn.onclick = () => {
  autoTalkEnabled = !autoTalkEnabled;
  autoTalkBtn.textContent = `🔔 ${autoTalkEnabled ? "ON" : "OFF"}`;
  autoTalkBtn.classList.toggle("active", autoTalkEnabled);
  scheduleAutoTalk();
};

resetBtn.onclick = () => {
  memoryGraph.reset();
  nodeInspector.classList.remove("visible");
  updateStats();
  chatLog.innerHTML = "";
  appendMessage("ai", PERSONAS[currentPersona].welcome(getTimeGreeting()));
};

// Voice Toggle, Name Modal & Portrait Tap Reaction
const voiceBtn = document.getElementById("voiceBtn");
if (voiceBtn) {
  voiceBtn.textContent = `🔊 ${voiceEnabled ? "ON" : "OFF"}`;
  voiceBtn.classList.toggle("active", voiceEnabled);
  voiceBtn.onclick = () => {
    voiceEnabled = !voiceEnabled;
    voiceBtn.textContent = `🔊 ${voiceEnabled ? "ON" : "OFF"}`;
    voiceBtn.classList.toggle("active", voiceEnabled);
    if (!voiceEnabled) stopAudioQueue();
  };
}

const nameModal = document.getElementById("nameModal");
const nameBtn = document.getElementById("nameBtn");
const nameClose = document.getElementById("nameClose");
const userNameInput = document.getElementById("userNameInput");
const userNameSaveBtn = document.getElementById("userNameSaveBtn");

if (nameBtn && nameModal) {
  nameBtn.onclick = () => {
    userNameInput.value = memoryGraph.userName || "";
    nameModal.classList.add("visible");
  };
  nameClose.onclick = () => nameModal.classList.remove("visible");
  nameModal.onclick = (e) => {
    if (e.target === nameModal) nameModal.classList.remove("visible");
  };
  const saveName = () => {
    memoryGraph.userName = userNameInput.value.trim();
    memoryGraph.save();
    nameModal.classList.remove("visible");
    const call = memoryGraph.userName || PERSONAS[currentPersona].defaultCall;
    streamBoyfriendMessage(`わかった、これからは「${call}」って呼ぶね！`, [], 1);
  };
  userNameSaveBtn.onclick = saveName;
  userNameInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !e.isComposing) saveName();
  });
}

if (charPortrait) {
  charPortrait.onclick = () => {
    spawnParticles(["💖", "✨"]);
    const { text, audioKeys } = boyfriendEngine.generateTapReaction(currentPersona, memoryGraph);
    streamBoyfriendMessage(text, [], 1, audioKeys);
  };
}

// Init
applyPersona("gentle");
updateStats();
appendMessage("ai", PERSONAS[currentPersona].welcome(getTimeGreeting()));

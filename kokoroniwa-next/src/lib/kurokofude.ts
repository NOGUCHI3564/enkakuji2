// 黒子筆（Kuroko-Fude）ローカル関所
// 外部のLLMへ送信する前に、端末内で固有名詞・組織名・連絡先を自動検出してマスキングする。

export interface MaskResult {
  maskedText: string;
  replacements: Array<{ original: string; token: string; reason: string }>;
}

export function applyKurokoMask(input: string, customBlockedWords: string[] = []): MaskResult {
  let text = input;
  const replacements: Array<{ original: string; token: string; reason: string }> = [];
  let personIdx = 1;
  let orgIdx = 1;
  let deptIdx = 1;

  const addReplacement = (original: string, token: string, reason: string) => {
    if (!replacements.some((r) => r.original === original)) {
      replacements.push({ original, token, reason });
    }
  };

  // 0. ユーザー指定の伏せ字ワード
  for (const word of customBlockedWords) {
    const clean = word.trim();
    if (!clean) continue;
    if (text.includes(clean)) {
      const token = `[指定伏せ字]`;
      text = text.split(clean).join(token);
      addReplacement(clean, token, 'ユーザー指定');
    }
  }

  // 1. メールアドレス・電話番号
  text = text.replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, (m) => {
    addReplacement(m, '[連絡先メール]', '個人情報');
    return '[連絡先メール]';
  });
  text = text.replace(/0\d{1,4}-\d{1,4}-\d{3,4}/g, (m) => {
    addReplacement(m, '[電話番号]', '個人情報');
    return '[電話番号]';
  });

  // 2. 会社名・学校名（株式会社〇〇、〇〇株式会社、〇〇高校・大学等）
  text = text.replace(/(?:株式会社|有限会社|合同会社)[^\s、。・「」()（）]{1,15}|[^\s、。・「」()（）]{1,15}(?:株式会社|有限会社|合同会社|中学|高校|大学)/g, (m) => {
    const token = `[組織${String.fromCharCode(64 + orgIdx++)}]`;
    addReplacement(m, token, '組織・学校名');
    return token;
  });

  // 3. 部署・チーム名（〇〇部、〇〇課、〇〇チーム）
  text = text.replace(/[^\s、。・「」()（）]{1,10}(?:営業部|開発部|人事部|総務部|経理部|企画部|部|課|チーム)/g, (m) => {
    if (['一部', '全部', '外部', '内部', '詳細部'].includes(m)) return m;
    const token = `[部署${String.fromCharCode(64 + deptIdx++)}]`;
    addReplacement(m, token, '部署名');
    return token;
  });

  // 4. 人名＋敬称（〇〇さん、〇〇様、〇〇部長、〇〇課長、〇〇先生）
  text = text.replace(/([^\s、。・「」()（）]{1,8})(?:さん|様|くん|ちゃん|部長|課長|社長|先生|先輩)/g, (m, name) => {
    if (['みな', 'お父', 'お母', 'お姉', 'お兄', '自分', '相手'].includes(name)) return m;
    const token = `[人物${String.fromCharCode(64 + personIdx++)}]`;
    addReplacement(m, token, '人名・役職');
    return token;
  });

  return { maskedText: text, replacements };
}

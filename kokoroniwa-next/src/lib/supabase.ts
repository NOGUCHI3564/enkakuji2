import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { getAnonDeviceHash } from './localVault';

const supabaseUrl =
  (import.meta.env.VITE_SUPABASE_URL as string | undefined) || 'https://nybcarmfsnqqfuebdaoq.supabase.co';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

export const supabase: SupabaseClient | null =
  supabaseUrl && supabaseAnonKey ? createClient(supabaseUrl, supabaseAnonKey) : null;

export type HacoMode = 'council' | 'hiraku' | 'kids';

export interface SafetyAlert {
  triggered: boolean;
  message?: string;
  contacts?: Array<{ name: string; phone: string }>;
}

export interface CouncilResponse {
  perspectives: Array<{ role: string; message: string }>;
  closingStoneTitle: string;
  tsugumiTrace: string[];
  safetyAlert?: SafetyAlert;
  isDemoFallback?: boolean;
}

export interface HirakuResponse {
  simulatedReaction: string;
  phrases: Array<{ style: string; text: string }>;
  rehearsalTip: string;
  tsugumiTrace: string[];
  safetyAlert?: SafetyAlert;
  isDemoFallback?: boolean;
}

export interface KidsResponse {
  gentleReply: string;
  nextEasyQuestion: string;
  stoneColorHint: string;
  tsugumiTrace: string[];
  safetyAlert?: SafetyAlert;
  isDemoFallback?: boolean;
}

const CRISIS_WORDS = ['死にたい', '消えたい', 'しにたい', 'きえたい', 'いじめ', '殴られ', 'たたかれ', '助けて'];

export async function logPocEvent(
  modeUsed: 'garden' | 'todoku' | 'council' | 'hiraku' | 'kids' | 'care_card',
  eventName: 'onboarding_done' | 'first_stone' | 'ai_session' | 'care_card_issued'
): Promise<void> {
  if (!supabase) return;
  try {
    await supabase.from('haco_poc_events').insert({
      anon_device_hash: getAnonDeviceHash(),
      channel_type: 'b2c_lp',
      mode_used: modeUsed,
      event_name: eventName,
    });
  } catch {
    // 計測失敗でユーザー体験を止めない
  }
}

export async function invokeHacoDialogue<T>(payload: {
  mode: HacoMode;
  maskedText: string;
  topic?: string;
  rehearsalTarget?: string;
  rehearsalGoal?: string;
}): Promise<T> {
  if (supabase) {
    const { data, error } = await supabase.functions.invoke('haco-dialogue', { body: payload });
    if (!error && data && !data.error) {
      return data as T;
    }
  } else {
    try {
      const resp = await fetch(`${supabaseUrl}/functions/v1/haco-dialogue`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (resp.ok) {
        const data = await resp.json();
        if (data && !data.error) return data as T;
      }
    } catch {
      // フォールバックへ
    }
  }

  // Supabase未接続・オフライン時のローカルデモ応答（UI検証用）
  const isCrisis = CRISIS_WORDS.some((w) => payload.maskedText.includes(w));
  const safetyAlert: SafetyAlert = isCrisis
    ? {
        triggered: true,
        message: 'とてもつらい気持ちを抱えているのですね。ひとりで抱え込まず、安心できる相談窓口ともつながれます。',
        contacts: [
          { name: 'チャイルドライン（18歳まで・無料）', phone: '0120-99-7777' },
          { name: 'よりそいホットライン（24時間・無料）', phone: '0120-279-338' },
        ],
      }
    : { triggered: false };

  if (payload.mode === 'kids') {
    return {
      gentleReply: 'そうだったんだね。いままでよくがまんして、ここにはなしてくれてありがとう。あなたのせいにしなくていいんだよ。',
      nextEasyQuestion: 'いまのきもちは、「ちょっとこわい」と「モヤモヤする」のどっちにちかいかな？',
      stoneColorHint: 'あたたかいオレンジの石',
      tsugumiTrace: ['つらいきもちをそのままうけとめた', 'おせっきょうや「かつ」をつかわず、やさしいしつもんをえらんだ'],
      safetyAlert,
      isDemoFallback: true,
    } as T;
  }

  if (payload.mode === 'hiraku') {
    const target = payload.rehearsalTarget || '相手';
    return {
      simulatedReaction: `${target}：「急だね。ちなみに今どのあたりが一番負担になってる？スケジュール調整できるか見てみるよ」`,
      phrases: [
        {
          style: 'クッション＋事実ベース（一番角が立たない）',
          text: 'お忙しいところ恐れ入ります。現在の業務を確実に進めるため、優先順位のすり合わせを10分ほどお願いできますでしょうか。',
        },
        {
          style: '代替案セット型（前向きに断る・調整する）',
          text: '今週中の対応は難しい状況ですが、来週火曜日までであれば品質を保って対応できます。そちらで調整可能でしょうか。',
        },
        {
          style: '短く率直型（負担を減らす）',
          text: '少し体調・集中力の波が出ており、今週は定時ベースで業務を調整させていただけますと幸いです。',
        },
      ],
      rehearsalTip: '最初から100点の返事を期待せず、「事実と代替案」だけを短く伝えると心が傷つきにくくなります。',
      tsugumiTrace: ['相手の立場と摩擦ポイントを整理した', '心理的負担が少ない3つの言い回しを生成した'],
      safetyAlert,
      isDemoFallback: true,
    } as T;
  }

  return {
    perspectives: [
      {
        role: '受容とねぎらい',
        message: 'ここまでよく一人で抱えてきましたね。今夜は問題をすべて解決しようとせず、まず「重かった」と認めるだけで十分です。',
      },
      {
        role: '構造の整理',
        message: '今すぐ自分で動かせることと、相手や明日の環境に委ねるべきことが混ざっています。今夜は境界線を引くだけで大丈夫です。',
      },
      {
        role: '今夜の小さな一歩',
        message: 'このモヤモヤに名前をつけて箱庭に石をひとつ置き、寝るまでの時間はスマホを閉じて温かい飲み物だけ意識してみましょう。',
      },
    ],
    closingStoneTitle: 'ひとまず明日に委ねる石',
    tsugumiTrace: [
      `1. 負荷テーマ（${payload.topic || '日常の整理'}）を抽出`,
      '2. コントロール可能領域と手放す領域を分離',
      '3. 睡眠前でも負担にならない着地点を選択',
    ],
    safetyAlert,
    isDemoFallback: true,
  } as T;
}

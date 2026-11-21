// Zero-Knowledge 端末内暗号化ストレージ (localVault.ts)
// 本音テキスト・箱庭の石の記録・AI対話はすべてユーザー端末内に閉じ込め、外部サーバーへ保存しない。

export type StoneMood = 'calm' | 'tired' | 'heavy' | 'anxious' | 'warm';

export interface HacoStone {
  id: string;
  mood: StoneMood;
  title: string;
  note: string; // 端末内のみ保存
  topic: string;
  x: number; // 箱庭内の配置座標 (%)
  y: number;
  createdAt: string;
}

const VAULT_KEY = 'haco_encrypted_vault_v1';
const CRYPTO_KEY_STORAGE = 'haco_device_aes_key_v1';
const DEVICE_HASH_KEY = 'haco_anon_device_hash_v1';

async function getOrCreateAesKey(): Promise<CryptoKey | null> {
  if (typeof window === 'undefined' || !window.crypto?.subtle) return null;
  try {
    const rawStored = localStorage.getItem(CRYPTO_KEY_STORAGE);
    if (rawStored) {
      const rawBytes = Uint8Array.from(atob(rawStored), (c) => c.charCodeAt(0));
      return await window.crypto.subtle.importKey('raw', rawBytes, 'AES-GCM', true, ['encrypt', 'decrypt']);
    }
    const key = await window.crypto.subtle.generateKey({ name: 'AES-GCM', length: 256 }, true, ['encrypt', 'decrypt']);
    const exported = new Uint8Array(await window.crypto.subtle.exportKey('raw', key));
    localStorage.setItem(CRYPTO_KEY_STORAGE, btoa(String.fromCharCode(...exported)));
    return key;
  } catch {
    return null;
  }
}

export async function saveStonesToVault(stones: HacoStone[]): Promise<void> {
  const json = JSON.stringify(stones);
  const key = await getOrCreateAesKey();
  if (!key) {
    localStorage.setItem(VAULT_KEY, json);
    return;
  }
  const iv = window.crypto.getRandomValues(new Uint8Array(12));
  const encoded = new TextEncoder().encode(json);
  const cipher = new Uint8Array(await window.crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, encoded));
  localStorage.setItem(
    VAULT_KEY,
    JSON.stringify({
      encrypted: true,
      iv: btoa(String.fromCharCode(...iv)),
      data: btoa(String.fromCharCode(...cipher)),
    })
  );
}

export async function loadStonesFromVault(): Promise<HacoStone[]> {
  const raw = localStorage.getItem(VAULT_KEY);
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) return parsed;
    if (parsed?.encrypted) {
      const key = await getOrCreateAesKey();
      if (!key) return [];
      const iv = Uint8Array.from(atob(parsed.iv), (c) => c.charCodeAt(0));
      const data = Uint8Array.from(atob(parsed.data), (c) => c.charCodeAt(0));
      const plain = await window.crypto.subtle.decrypt({ name: 'AES-GCM', iv }, key, data);
      return JSON.parse(new TextDecoder().decode(plain));
    }
  } catch {
    return [];
  }
  return [];
}

export function getAnonDeviceHash(): string {
  let hash = localStorage.getItem(DEVICE_HASH_KEY);
  if (!hash) {
    hash = 'haco_' + Math.random().toString(36).slice(2, 14) + Date.now().toString(36);
    localStorage.setItem(DEVICE_HASH_KEY, hash);
  }
  return hash;
}

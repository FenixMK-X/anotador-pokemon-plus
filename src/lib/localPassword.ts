/**
 * Contraseñas de las cuentas LOCALES (modo sin Supabase).
 *
 * Se guardan como PBKDF2-SHA256 con sal aleatoria: `pbkdf2$<iteraciones>$<sal>$<hash>` (base64).
 * Las cuentas creadas antes de v52.0 usaban un hash FNV-1a de 32 bits, que se rompe en segundos;
 * `verifyLocalPassword` las sigue aceptando e indica que hay que re-guardarlas con PBKDF2.
 */

const PREFIX = 'pbkdf2';
const ITERATIONS = 210_000;
const SALT_BYTES = 16;
const HASH_BITS = 256;

function toBase64(bytes: Uint8Array): string {
  let bin = '';
  for (const b of bytes) bin += String.fromCharCode(b);
  return btoa(bin);
}

function fromBase64(b64: string): Uint8Array {
  const bin = atob(b64);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

/** Hash FNV-1a de 32 bits. Solo para identificadores y para leer cuentas antiguas, nunca para guardar contraseñas nuevas. */
export function legacyFnvHash(input: string): string {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0).toString(16);
}

function getSubtle(): SubtleCrypto {
  const subtle = globalThis.crypto?.subtle;
  if (!subtle) {
    throw new Error('Este navegador no permite guardar contraseñas de forma segura (Web Crypto no disponible).');
  }
  return subtle;
}

async function derive(password: string, salt: Uint8Array, iterations: number): Promise<Uint8Array> {
  const subtle = getSubtle();
  const key = await subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveBits']);
  const bits = await subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt, iterations }, key, HASH_BITS);
  return new Uint8Array(bits);
}

function constantTimeEqual(a: Uint8Array, b: Uint8Array): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a[i] ^ b[i];
  return diff === 0;
}

export async function hashLocalPassword(password: string): Promise<string> {
  const salt = globalThis.crypto.getRandomValues(new Uint8Array(SALT_BYTES));
  const hash = await derive(password, salt, ITERATIONS);
  return `${PREFIX}$${ITERATIONS}$${toBase64(salt)}$${toBase64(hash)}`;
}

export interface LocalPasswordCheck {
  ok: boolean;
  /** true si la contraseña era correcta pero estaba guardada con el formato antiguo. */
  needsRehash: boolean;
}

export async function verifyLocalPassword(password: string, stored: string): Promise<LocalPasswordCheck> {
  if (!stored) return { ok: false, needsRehash: false };

  if (!stored.startsWith(`${PREFIX}$`)) {
    const ok = legacyFnvHash(password) === stored;
    return { ok, needsRehash: ok };
  }

  const [, iterStr, saltB64, hashB64] = stored.split('$');
  const iterations = Number(iterStr);
  if (!iterations || !saltB64 || !hashB64) return { ok: false, needsRehash: false };

  const expected = fromBase64(hashB64);
  const actual = await derive(password, fromBase64(saltB64), iterations);
  const ok = constantTimeEqual(actual, expected);
  return { ok, needsRehash: ok && iterations < ITERATIONS };
}

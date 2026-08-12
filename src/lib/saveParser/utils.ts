// Permutaciones lexicográficas de 4 bloques (Gen 3: G/A/E/M).
export const PERMS: number[][] = (() => {
  const out: number[][] = [];
  const build = (rest: number[], acc: number[]) => {
    if (!rest.length) { out.push(acc); return; }
    rest.forEach((v, i) => build([...rest.slice(0, i), ...rest.slice(i + 1)], [...acc, v]));
  };
  build([0, 1, 2, 3], []);
  return out;
})();

export function sum16(buf: Uint8Array, start: number, length: number): number {
  let s = 0;
  for (let i = 0; i < length; i += 2) s = (s + (buf[start + i] | (buf[start + i + 1] << 8))) & 0xffff;
  return s;
}

export function readUtf16(buf: Uint8Array, start: number, maxChars: number): string {
  let out = '';
  for (let i = 0; i < maxChars; i++) {
    const c = buf[start + i * 2] | (buf[start + i * 2 + 1] << 8);
    if (c === 0 || c === 0xffff) break;
    out += String.fromCharCode(c);
  }
  return out.trim();
}

// Desencriptado por PRNG lineal usado en Gen 4+.
export function cryptBlocks(data: Uint8Array, seedInit: number, start: number, length: number) {
  let seed = seedInit >>> 0;
  for (let i = 0; i < length; i += 2) {
    seed = (Math.imul(seed, 0x41c64e6d) + 0x00006073) >>> 0;
    const key = (seed >>> 16) & 0xffff;
    data[start + i] ^= key & 0xff;
    data[start + i + 1] ^= (key >> 8) & 0xff;
  }
}

export function unshuffle(data: Uint8Array, start: number, blockSize: number, order: number[]): Uint8Array {
  const body = new Uint8Array(blockSize * 4);
  for (let i = 0; i < 4; i++) {
    const srcOffset = start + order[i] * blockSize;
    body.set(data.subarray(srcOffset, srcOffset + blockSize), i * blockSize);
  }
  return body;
}

export function unshuffle67(data: Uint8Array, start: number, blockSize: number, sv: number): Uint8Array {
  const perm = new Uint8Array([0, 1, 2, 3]);
  const slotOf = new Uint8Array([0, 1, 2, 3]);
  const shuffle = PERMS_67[sv];

  const body = new Uint8Array(blockSize * 4);
  body.set(data.subarray(start, start + blockSize * 4));

  for (let i = 0; i < 3; i++) {
    const desired = shuffle[i];
    const j = slotOf[desired];
    if (j === i) continue;

    // Swap blocks i and j
    for (let k = 0; k < blockSize; k++) {
      const temp = body[i * blockSize + k];
      body[i * blockSize + k] = body[j * blockSize + k];
      body[j * blockSize + k] = temp;
    }

    // Update reverse map
    const swappedBlock = perm[i];
    perm[i] = perm[j];
    perm[j] = swappedBlock;
    slotOf[perm[i]] = i;
    slotOf[perm[j]] = j;
  }
  return body;
}

// Mapa de caracteres de la Generación 4 (juegos NDS)
// A-Z empieza en 0x012B
// a-z empieza en 0x0145
// 0-9 empieza en 0x0121
export function readGen4Text(buf: Uint8Array, start: number, maxChars: number): string {
  let out = '';
  for (let i = 0; i < maxChars; i++) {
    const c = buf[start + i * 2] | (buf[start + i * 2 + 1] << 8);
    if (c === 0 || c === 0xffff) break; // Terminadores
    
    // Mapeo básico de caracteres alfanuméricos
    if (c >= 0x012B && c <= 0x0144) { // A-Z
      out += String.fromCharCode(65 + (c - 0x012B));
    } else if (c >= 0x0145 && c <= 0x015E) { // a-z
      out += String.fromCharCode(97 + (c - 0x0145));
    } else if (c >= 0x0121 && c <= 0x012A) { // 0-9
      out += String.fromCharCode(48 + (c - 0x0121));
    } else if (c === 0x01DE) { // Espacio
      out += ' ';
    } else {
      // Carácter desconocido, podemos ignorarlo o poner un fallback genérico.
      // Generalmente no pondremos caracteres basura para que no arruine el renderizado.
      out += ' ';
    }
  }
  return out.trim();
}

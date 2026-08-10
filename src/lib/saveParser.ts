import { ParsedPokemon, SaveParseResult } from '../types/teamViewer';

const SHUFFLE_ORDERS = [
  [0, 1, 2, 3], [0, 1, 3, 2], [0, 2, 1, 3], [0, 3, 1, 2], [0, 2, 3, 1], [0, 3, 2, 1],
  [1, 0, 2, 3], [1, 0, 3, 2], [2, 0, 1, 3], [3, 0, 1, 2], [2, 0, 3, 1], [3, 0, 2, 1],
  [1, 2, 0, 3], [1, 3, 0, 2], [2, 1, 0, 3], [3, 1, 0, 2], [2, 3, 0, 1], [3, 2, 0, 1],
  [1, 2, 3, 0], [1, 3, 2, 0], [2, 1, 3, 0], [3, 1, 2, 0], [2, 3, 1, 0], [3, 2, 1, 0]
];

function advancePRNG(seed: number): number {
  return (Math.imul(0x41C64E6D, seed) + 0x6073) >>> 0;
}

function stripDesmumeFooter(buffer: ArrayBuffer): ArrayBuffer {
  if (buffer.byteLength < 40) return buffer;
  const view = new DataView(buffer);
  const footerOffset = buffer.byteLength - 16;
  const footerString = "|-DESMUME SAVE-|";
  let isDesmume = true;
  for (let i = 0; i < 16; i++) {
    if (view.getUint8(footerOffset + i) !== footerString.charCodeAt(i)) {
      isDesmume = false;
      break;
    }
  }
  if (isDesmume) {
    return buffer.slice(0, buffer.byteLength - 40);
  }
  return buffer;
}

function decodeString(view: DataView, offset: number, maxLength: number): string {
  let result = "";
  for (let i = 0; i < maxLength; i += 2) {
    const charCode = view.getUint16(offset + i, true);
    if (charCode === 0x0000 || charCode === 0xFFFF) break;
    result += String.fromCharCode(charCode);
  }
  return result;
}

function parseGen4_5Pokemon(view: DataView, offset: number, isGen5: boolean): ParsedPokemon | null {
  const pid = view.getUint32(offset + 0x00, true);
  const checksum = view.getUint16(offset + 0x06, true);
  
  // Decrypt blocks
  const encryptedBlocks = new Uint8Array(128);
  const encryptedView = new DataView(encryptedBlocks.buffer);
  let seed = checksum;
  for (let i = 0; i < 128; i += 2) {
    seed = advancePRNG(seed);
    const val = view.getUint16(offset + 0x08 + i, true);
    encryptedView.setUint16(i, val ^ (seed >>> 16), true);
  }

  // Unshuffle
  const shiftValue = ((pid >>> 13) & 0x1F) % 24;
  const order = SHUFFLE_ORDERS[shiftValue];
  const decryptedBlocks = new Uint8Array(128);
  for (let i = 0; i < 4; i++) {
    const sourceBlock = i;
    const destBlock = order.indexOf(sourceBlock);
    decryptedBlocks.set(new Uint8Array(encryptedBlocks.buffer, sourceBlock * 32, 32), destBlock * 32);
  }
  
  const dView = new DataView(decryptedBlocks.buffer);
  
  const speciesId = dView.getUint16(0x08, true);
  if (speciesId === 0) return null;

  const heldItem = dView.getUint16(0x0A, true);
  const otId = dView.getUint16(0x0C, true);
  const otSid = dView.getUint16(0x0E, true);
  const friendship = dView.getUint8(0x14);
  const abilityIndex = dView.getUint8(0x15);
  
  const evs = {
    hp: dView.getUint8(0x18),
    atk: dView.getUint8(0x19),
    def: dView.getUint8(0x1A),
    spe: dView.getUint8(0x1B),
    spa: dView.getUint8(0x1C),
    spd: dView.getUint8(0x1D),
  };

  const moves = [
    dView.getUint16(0x28, true),
    dView.getUint16(0x2A, true),
    dView.getUint16(0x2C, true),
    dView.getUint16(0x2E, true)
  ];

  const iv32 = dView.getUint32(0x38, true);
  const ivs = {
    hp: iv32 & 0x1F,
    atk: (iv32 >>> 5) & 0x1F,
    def: (iv32 >>> 10) & 0x1F,
    spe: (iv32 >>> 15) & 0x1F,
    spa: (iv32 >>> 20) & 0x1F,
    spd: (iv32 >>> 25) & 0x1F
  };
  const isEgg = ((iv32 >>> 30) & 1) === 1;

  const form = (dView.getUint8(0x40) >>> 3) & 0x1F;
  const nickname = decodeString(dView, 0x48, 22);

  // Decrypt battle stats
  const statCount = isGen5 ? 84 : 100;
  const battleStats = new Uint8Array(statCount);
  const bView = new DataView(battleStats.buffer);
  let bSeed = pid;
  for (let i = 0; i < statCount; i += 2) {
    bSeed = advancePRNG(bSeed);
    const val = view.getUint16(offset + 0x88 + i, true);
    bView.setUint16(i, val ^ (bSeed >>> 16), true);
  }

  const level = bView.getUint8(0x04); // offset 0x8C - 0x88
  const currentHp = bView.getUint16(0x06, true);
  const maxHp = bView.getUint16(0x08, true);

  const nature = pid % 25;
  const isShiny = (otId ^ otSid ^ (pid >>> 16) ^ (pid & 0xFFFF)) < 8;

  return {
    speciesId,
    nickname,
    level,
    moves,
    heldItem,
    nature,
    ivs,
    evs,
    isShiny,
    isEgg,
    friendship,
    form,
    currentHp,
    maxHp,
    abilityIndex
  };
}

function parseGen6_7Pokemon(view: DataView, offset: number): ParsedPokemon | null {
  const ec = view.getUint32(offset + 0x00, true);
  const checksum = view.getUint16(offset + 0x06, true);

  // Decrypt blocks
  const encryptedBlocks = new Uint8Array(224);
  const encryptedView = new DataView(encryptedBlocks.buffer);
  let seed = checksum;
  for (let i = 0; i < 224; i += 2) {
    seed = advancePRNG(seed);
    const val = view.getUint16(offset + 0x08 + i, true);
    encryptedView.setUint16(i, val ^ (seed >>> 16), true);
  }

  // Unshuffle
  const shiftValue = ((ec >>> 13) & 0x1F) % 24;
  const order = SHUFFLE_ORDERS[shiftValue];
  const decryptedBlocks = new Uint8Array(224);
  for (let i = 0; i < 4; i++) {
    const sourceBlock = i;
    const destBlock = order.indexOf(sourceBlock);
    decryptedBlocks.set(new Uint8Array(encryptedBlocks.buffer, sourceBlock * 56, 56), destBlock * 56);
  }
  
  const dView = new DataView(decryptedBlocks.buffer);

  const speciesId = dView.getUint16(0x08, true);
  if (speciesId === 0) return null;

  const heldItem = dView.getUint16(0x0A, true);
  const otId = dView.getUint16(0x0C, true);
  const otSid = dView.getUint16(0x0E, true);
  const abilityIndex = dView.getUint8(0x14);
  const pid = dView.getUint32(0x18, true);
  const nature = dView.getUint8(0x1C);

  const evs = {
    hp: dView.getUint8(0x1E),
    atk: dView.getUint8(0x1F),
    def: dView.getUint8(0x20),
    spe: dView.getUint8(0x21),
    spa: dView.getUint8(0x22),
    spd: dView.getUint8(0x23),
  };

  const nickname = decodeString(dView, 0x40, 24);
  
  const moves = [
    dView.getUint16(0x5A, true),
    dView.getUint16(0x5C, true),
    dView.getUint16(0x5E, true),
    dView.getUint16(0x60, true)
  ];

  const iv32 = dView.getUint32(0x74, true);
  const ivs = {
    hp: iv32 & 0x1F,
    atk: (iv32 >>> 5) & 0x1F,
    def: (iv32 >>> 10) & 0x1F,
    spe: (iv32 >>> 15) & 0x1F,
    spa: (iv32 >>> 20) & 0x1F,
    spd: (iv32 >>> 25) & 0x1F
  };
  const isEgg = ((iv32 >>> 30) & 1) === 1;

  // Party stats are unencrypted in Gen 6/7
  const level = view.getUint8(offset + 0xEC);
  const currentHp = view.getUint16(offset + 0xF0, true);
  const maxHp = view.getUint16(offset + 0xF2, true);

  const isShiny = (otId ^ otSid ^ (pid >>> 16) ^ (pid & 0xFFFF)) < 16;

  return {
    speciesId,
    nickname,
    level,
    moves,
    heldItem,
    nature,
    ivs,
    evs,
    isShiny,
    isEgg,
    friendship: 0, // In block C, skipping for brevity as main stats are gathered
    form: 0, // Form data is complex in Gen 6+, default to 0
    currentHp,
    maxHp,
    abilityIndex
  };
}

export function parseSaveFile(buffer: ArrayBuffer, fileName: string): SaveParseResult {
  try {
    const cleanBuffer = stripDesmumeFooter(buffer.slice(0));
    const view = new DataView(cleanBuffer);
    const size = cleanBuffer.byteLength;

    let game = "";
    let generation = 0;
    let partyOffset = 0;
    let partyCountOffset = 0;
    let partySize = 0;
    let isGen5 = false;

    if (size === 0x80000) {
      // Gen 4 or 5
      const blocks4 = [
        { game: 'DP', size: 0xC100, footer: 0xC0EC, pOffset: 0x98, cOffset: 0x94 },
        { game: 'Pt', size: 0xCF2C, footer: 0xCF18, pOffset: 0xA4, cOffset: 0xA0 },
        { game: 'HGSS', size: 0xF628, footer: 0xF614, pOffset: 0x98, cOffset: 0x94 }
      ];

      let matched4 = false;
      for (const b of blocks4) {
        let activeOffset = -1;
        let maxSaveCount = -1;
        for (const copy of [0x00000, 0x40000]) {
          const footerStart = copy + b.footer;
          const blockType = view.getUint16(footerStart + 16, true);
          if (blockType === 0) {
            const saveCount = view.getUint32(footerStart + 4, true);
            if (saveCount > maxSaveCount) {
              maxSaveCount = saveCount;
              activeOffset = copy;
            }
          }
        }

        if (activeOffset !== -1) {
          game = b.game;
          generation = 4;
          partyOffset = activeOffset + b.pOffset;
          partyCountOffset = activeOffset + b.cOffset;
          partySize = 236;
          matched4 = true;
          break;
        }
      }

      if (!matched4) {
        // Try Gen 5
        const blocks5 = [
          { game: 'BW', size: 0x24000, pOffset: 0x18E08, copy2: 0x24000 },
          { game: 'B2W2', size: 0x26000, pOffset: 0x19508, copy2: 0x26000 }
        ];

        for (const b of blocks5) {
          let activeOffset = 0; // Simplified active logic
          const testPartyCount = view.getUint32(activeOffset + b.pOffset - 4, true);
          if (testPartyCount >= 0 && testPartyCount <= 6) {
            game = b.game;
            generation = 5;
            partyOffset = activeOffset + b.pOffset;
            partyCountOffset = activeOffset + b.pOffset - 4;
            partySize = 220;
            isGen5 = true;
            break;
          }
        }
      }
    } else if (size === 0x65600) {
      game = 'XY';
      generation = 6;
      partyOffset = 0x14200;
      partySize = 260;
    } else if (size === 0x76000) {
      game = 'ORAS';
      generation = 6;
      partyOffset = 0x14200;
      partySize = 260;
    } else if (size === 0x6BE00) {
      game = 'SM';
      generation = 7;
      partyOffset = 0x14E00;
      partySize = 260;
    } else if (size === 0x6CC00) {
      game = 'USUM';
      generation = 7;
      partyOffset = 0x14E00;
      partySize = 260;
    }

    if (!game) {
      return { success: false, error: "Unsupported save file or unrecognized size." };
    }

    const party: ParsedPokemon[] = [];
    const pkmCount = generation <= 5 ? view.getUint32(partyCountOffset, true) : 6; // Gen 6/7 counts aren't directly next to party

    const toParse = Math.min(Math.max(pkmCount, 0), 6);

    for (let i = 0; i < toParse; i++) {
      const pOffset = partyOffset + (i * partySize);
      let pkm = null;
      if (generation <= 5) {
        pkm = parseGen4_5Pokemon(view, pOffset, isGen5);
      } else {
        pkm = parseGen6_7Pokemon(view, pOffset);
      }
      
      if (pkm) {
        party.push(pkm);
      }
    }

    return {
      success: true,
      game,
      generation,
      party
    };
  } catch (err: any) {
    return { success: false, error: err.message || "Failed to parse save file" };
  }
}

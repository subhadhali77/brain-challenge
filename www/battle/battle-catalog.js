/**
 * Brain Challenge — 2D Battle Arena Frozen Catalog
 * All stats, prices, starter unlocks, and cosmetic definitions are Object.freeze()'d
 * so client-side console tampering cannot alter damage, fire rate, or diamond prices.
 * Zero external image/MP3 assets — pure SVG/Canvas/Web Audio definitions.
 */
(function (root) {
  'use strict';

  function deepFreeze(obj) {
    if (obj && typeof obj === 'object' && !Object.isFrozen(obj)) {
      Object.freeze(obj);
      Object.keys(obj).forEach((k) => deepFreeze(obj[k]));
    }
    return obj;
  }

  const WEAPONS = [
    {
      id: 'wpn_m9',
      name: 'M9 Pistol',
      tier: 'Starter',
      free: true,
      price: 0,
      damage: 16,
      fireRate: 3.6,     // shots per second
      range: 520,
      reloadMs: 1200,
      magSize: 12,
      bulletSpeed: 900,
      pellets: 1,
      spread: 0.03,
      splash: 0,
      color: '#94A3B8',
      accent: '#E2E8F0',
      length: 20,
      sound: 'pistol',
      stats: { dmg: 32, rate: 45, rng: 52, rld: 78 }
    },
    {
      id: 'wpn_mp5',
      name: 'Basic MP5',
      tier: 'Starter',
      free: true,
      price: 0,
      damage: 13,
      fireRate: 7.5,
      range: 460,
      reloadMs: 1500,
      magSize: 28,
      bulletSpeed: 880,
      pellets: 1,
      spread: 0.065,
      splash: 0,
      color: '#64748B',
      accent: '#38BDF8',
      length: 26,
      sound: 'smg',
      stats: { dmg: 26, rate: 72, rng: 46, rld: 68 }
    },
    {
      id: 'wpn_ak47',
      name: 'AK-47',
      tier: 'Rare',
      free: false,
      price: 180,
      damage: 27,
      fireRate: 6.2,
      range: 660,
      reloadMs: 1750,
      magSize: 30,
      bulletSpeed: 1080,
      pellets: 1,
      spread: 0.045,
      splash: 0,
      color: '#B45309',
      accent: '#F59E0B',
      length: 34,
      sound: 'ar',
      stats: { dmg: 68, rate: 64, rng: 70, rld: 58 }
    },
    {
      id: 'wpn_m4a1',
      name: 'M4A1',
      tier: 'Rare',
      free: false,
      price: 220,
      damage: 24,
      fireRate: 7.8,
      range: 700,
      reloadMs: 1450,
      magSize: 32,
      bulletSpeed: 1140,
      pellets: 1,
      spread: 0.025,
      splash: 0,
      color: '#0EA5E9',
      accent: '#00F0FF',
      length: 33,
      sound: 'ar',
      stats: { dmg: 60, rate: 80, rng: 76, rld: 74 }
    },
    {
      id: 'wpn_m1887',
      name: 'M1887 Shotgun',
      tier: 'Epic',
      free: false,
      price: 300,
      damage: 19,
      fireRate: 1.5,
      range: 300,
      reloadMs: 1900,
      magSize: 4,
      bulletSpeed: 860,
      pellets: 6,
      spread: 0.16,
      splash: 0,
      color: '#F43F5E',
      accent: '#FDA4AF',
      length: 31,
      sound: 'shotgun',
      stats: { dmg: 95, rate: 30, rng: 32, rld: 50 }
    },
    {
      id: 'wpn_awm',
      name: 'AWM Sniper',
      tier: 'Legendary',
      free: false,
      price: 420,
      damage: 82,
      fireRate: 0.85,
      range: 980,
      reloadMs: 2150,
      magSize: 5,
      bulletSpeed: 1650,
      pellets: 1,
      spread: 0.004,
      splash: 0,
      color: '#10B981',
      accent: '#6EE7B7',
      length: 42,
      sound: 'sniper',
      stats: { dmg: 100, rate: 22, rng: 100, rld: 44 }
    },
    {
      id: 'wpn_plasma',
      name: 'Plasma Launcher',
      tier: 'Mythic',
      free: false,
      price: 550,
      damage: 46,
      fireRate: 3.1,
      range: 640,
      reloadMs: 1800,
      magSize: 10,
      bulletSpeed: 760,
      pellets: 1,
      spread: 0.02,
      splash: 68,
      color: '#A855F7',
      accent: '#FF2E93',
      length: 36,
      sound: 'plasma',
      stats: { dmg: 88, rate: 52, rng: 66, rld: 60 }
    }
  ];

  const GUN_SKINS = [
    { id: 'skin_default', name: 'Factory Matte', free: true, price: 0, body: null, glow: null, trail: null },
    { id: 'skin_gold', name: 'Royal Gold', free: false, price: 150, body: '#FACC15', glow: '#FEF08A', trail: '#FFD700' },
    { id: 'skin_neon', name: 'Cyber Neon', free: false, price: 200, body: '#00F0FF', glow: '#22D3EE', trail: '#00F0FF' },
    { id: 'skin_dragon', name: 'Dragon Flame', free: false, price: 320, body: '#FF2E93', glow: '#FB923C', trail: '#FF4500' }
  ];

  const OUTFITS = [
    {
      id: 'out_recruit',
      name: 'Arena Recruit',
      tier: 'Starter',
      free: true,
      price: 0,
      suit: '#334155',
      trim: '#38BDF8',
      helmet: '#1E293B',
      visor: '#00F0FF',
      cape: null,
      aura: null,
      jetFlame: '#38BDF8'
    },
    {
      id: 'out_commando',
      name: 'Commando Strike',
      tier: 'Rare',
      free: false,
      price: 200,
      suit: '#166534',
      trim: '#84CC16',
      helmet: '#14532D',
      visor: '#FACC15',
      cape: '#15803D',
      aura: 'rgba(132,204,22,0.22)',
      jetFlame: '#F59E0B'
    },
    {
      id: 'out_cyberninja',
      name: 'Cyber Ninja',
      tier: 'Epic',
      free: false,
      price: 350,
      suit: '#0F172A',
      trim: '#00F0FF',
      helmet: '#1E1B4B',
      visor: '#FF2E93',
      cape: '#06B6D4',
      aura: 'rgba(0,240,255,0.28)',
      jetFlame: '#00F0FF'
    },
    {
      id: 'out_shadow',
      name: 'Shadow Assassin',
      tier: 'Legendary',
      free: false,
      price: 480,
      suit: '#18181B',
      trim: '#A855F7',
      helmet: '#09090B',
      visor: '#C084FC',
      cape: '#6B21A8',
      aura: 'rgba(168,85,247,0.32)',
      jetFlame: '#A855F7'
    },
    {
      id: 'out_phoenix',
      name: 'Phoenix Sovereign',
      tier: 'Mythic',
      free: false,
      price: 650,
      suit: '#7C2D12',
      trim: '#FFD700',
      helmet: '#450A0A',
      visor: '#FDE047',
      cape: '#EF4444',
      aura: 'rgba(255,107,0,0.38)',
      jetFlame: '#FF6B00'
    }
  ];

  const GLOO_SKINS = [
    {
      id: 'gloo_ice',
      name: 'Classic Ice Wall',
      tier: 'Starter',
      free: true,
      price: 0,
      fill: 'rgba(56, 189, 248, 0.72)',
      stroke: '#E0F2FE',
      glow: '#00F0FF',
      hp: 180
    },
    {
      id: 'gloo_fire',
      name: 'Inferno Fire Wall',
      tier: 'Epic',
      free: false,
      price: 240,
      fill: 'rgba(249, 115, 22, 0.78)',
      stroke: '#FEF08A',
      glow: '#FF4500',
      hp: 180
    },
    {
      id: 'gloo_cyber',
      name: 'Cyber Shield',
      tier: 'Legendary',
      free: false,
      price: 360,
      fill: 'rgba(168, 85, 247, 0.78)',
      stroke: '#FF2E93',
      glow: '#00F0FF',
      hp: 180
    }
  ];

  const EMOTES = [
    { id: 'emo_gg', name: 'GG Wave', icon: '👋', free: true, price: 0, color: '#38BDF8' },
    { id: 'emo_crown', name: 'Booyah Crown', icon: '👑', free: false, price: 120, color: '#FFD700' },
    { id: 'emo_fire', name: 'Flame Flex', icon: '🔥', free: false, price: 140, color: '#FF6B00' },
    { id: 'emo_skull', name: 'Shadow KO', icon: '💀', free: false, price: 160, color: '#C084FC' },
    { id: 'emo_trophy', name: 'Pro Trophy', icon: '🏆', free: false, price: 200, color: '#10B981' }
  ];

  const VOICE_LINES = [
    { id: 'voc_booyah', text: 'Booyah!', icon: '🎉', free: true, price: 0, pitch: 1.15, rate: 1.05 },
    { id: 'voc_cover', text: 'Cover Me!', icon: '🛡️', free: true, price: 0, pitch: 0.95, rate: 1.1 },
    { id: 'voc_enemy', text: 'Enemy Spotted!', icon: '👁️', free: false, price: 90, pitch: 1.05, rate: 1.15 },
    { id: 'voc_medkit', text: 'Need Medkit!', icon: '➕', free: false, price: 90, pitch: 1.2, rate: 1.1 },
    { id: 'voc_nice', text: 'Nice Shot!', icon: '🎯', free: false, price: 110, pitch: 1.1, rate: 1.0 }
  ];

  const STARTER_UNLOCKED = [
    ...WEAPONS.filter((x) => x.free).map((x) => x.id),
    ...GUN_SKINS.filter((x) => x.free).map((x) => x.id),
    ...OUTFITS.filter((x) => x.free).map((x) => x.id),
    ...GLOO_SKINS.filter((x) => x.free).map((x) => x.id),
    ...EMOTES.filter((x) => x.free).map((x) => x.id),
    ...VOICE_LINES.filter((x) => x.free).map((x) => x.id)
  ];

  const DEFAULT_EQUIPPED = {
    weapon: 'wpn_m9',
    weaponSkin: 'skin_default',
    outfit: 'out_recruit',
    glooSkin: 'gloo_ice',
    emote: 'emo_gg',
    voice: 'voc_booyah'
  };

  const DIAMOND_ECONOMY = {
    AD_REWARD_DIAMONDS: 15,
    AD_COOLDOWN_SEC: 30,
    AD_DAILY_MAX: 20,
    STREAK_BONUS_BY_DAY: [5, 8, 10, 12, 15, 20, 30],
    MAX_WIN_RANK_POINTS: 45,
    LOSS_RANK_POINTS: 12,
    KILL_RANK_POINTS: 5
  };

  const BATTLE_MODES = {
    '1v1': { id: '1v1', label: '1v1 Duel', maxPlayers: 2, teamSize: 1, allowKnockdown: false, defaultDuration: 180 },
    '2v2': { id: '2v2', label: '2v2 Duo', maxPlayers: 4, teamSize: 2, allowKnockdown: true, defaultDuration: 240 },
    '4v4': { id: '4v4', label: '4v4 Squad', maxPlayers: 8, teamSize: 4, allowKnockdown: true, defaultDuration: 300 }
  };

  const PHYSICS_BOUNDS = {
    WORLD_W: 2400,
    WORLD_H: 1200,
    GRAVITY: 980,
    MAX_RUN_SPEED: 340,
    MAX_JET_SPEED: 420,
    MAX_PLAYER_HP: 100,
    MAX_ARMOR: 100,
    MAX_HELMET: 100,
    PLAYER_RADIUS: 22,
    GLOO_COOLDOWN_MS: 900,
    MEDKIT_HEAL: 75,
    MEDKIT_DURATION_MS: 2000,
    REVIVE_DURATION_MS: 2500,
    KNOCKDOWN_DURATION_MS: 10000,
    GRENADE_FUSE_MS: 2100,
    GRENADE_RADIUS: 135,
    GRENADE_MAX_DMG: 88
  };

  function buildPriceIndex() {
    const map = {};
    [...WEAPONS, ...GUN_SKINS, ...OUTFITS, ...GLOO_SKINS, ...EMOTES, ...VOICE_LINES].forEach((item) => {
      map[item.id] = item;
    });
    return map;
  }

  const ITEM_INDEX = buildPriceIndex();

  const BattleCatalog = deepFreeze({
    WEAPONS,
    GUN_SKINS,
    OUTFITS,
    GLOO_SKINS,
    EMOTES,
    VOICE_LINES,
    STARTER_UNLOCKED,
    DEFAULT_EQUIPPED,
    DIAMOND_ECONOMY,
    BATTLE_MODES,
    PHYSICS_BOUNDS,
    ITEM_INDEX,
    getItem(id) { return ITEM_INDEX[id] || null; },
    getWeapon(id) { return WEAPONS.find((w) => w.id === id) || WEAPONS[0]; },
    getGunSkin(id) { return GUN_SKINS.find((s) => s.id === id) || GUN_SKINS[0]; },
    getOutfit(id) { return OUTFITS.find((o) => o.id === id) || OUTFITS[0]; },
    getGlooSkin(id) { return GLOO_SKINS.find((g) => g.id === id) || GLOO_SKINS[0]; },
    getEmote(id) { return EMOTES.find((e) => e.id === id) || EMOTES[0]; },
    getVoiceLine(id) { return VOICE_LINES.find((v) => v.id === id) || VOICE_LINES[0]; },
    isValidItemId(id) { return typeof id === 'string' && Object.prototype.hasOwnProperty.call(ITEM_INDEX, id); }
  });

  root.BattleCatalog = BattleCatalog;
})(window);

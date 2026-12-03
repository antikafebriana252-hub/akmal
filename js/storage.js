/**
 * StorageManager: LocalStorage persistence, badges, trophies, and player progress.
 */
const StorageManager = (() => {
  const STORAGE_KEY = 'matematika_quest_save_v1';

  const BADGES = [
    { id: 'first_step', icon: '🌟', name: 'Penjelajah Pertama', desc: 'Selesaikan level pertamamu di Negeri Angka.' },
    { id: 'on_fire', icon: '🔥', name: 'Otak ON FIRE!', desc: 'Jawab 5 soal berturut-turut dengan benar.' },
    { id: 'kilat_master', icon: '⚡', name: 'Juara Hitung Kilat', desc: 'Selesaikan tantangan Hitung Kilat dengan nilai minimal 80%.' },
    { id: 'detective', icon: '🕵️', name: 'Detektif Angka', desc: 'Pecahkan kasus di mode Detektif Matematika.' },
    { id: 'formula_architect', icon: '🧩', name: 'Arsitek Rumus', desc: 'Selesaikan level Susun Rumus dengan sukses.' },
    { id: 'match_pro', icon: '🔗', name: 'Jagoan Cocokkan', desc: 'Selesaikan level Cocokkan Jawaban.' },
    { id: 'first_boss', icon: '🐉', name: 'Penakluk Bos Pertama', desc: 'Kalahkan salah satu Bos Matematika!' },
    { id: 'star_15', icon: '🌠', name: 'Pemburu 15 Bintang', desc: 'Kumpulkan total 15 bintang.' },
    { id: 'star_35', icon: '👑', name: 'Kolektor 35 Bintang', desc: 'Kumpulkan total 35 bintang.' },
    { id: 'fashionista', icon: '🎭', name: 'Kolektor Kostum', desc: 'Beli minimal 1 kostum keren untuk MIMO.' },
    { id: 'all_worlds', icon: '🏆', name: 'Penyelamat Negeri Angka', desc: 'Kalahkan semua Bos di 6 Dunia Matematika!' }
  ];

  const WORLD_REWARDS = {
    1: { icon: '🛡️', name: 'Perisai Tambah-Kurang', desc: 'Hadiah spesial dari Dunia Penjumlahan & Pengurangan!' },
    2: { icon: '⚔️', name: 'Pedang Perkalian', desc: 'Hadiah spesial dari Dunia Perkalian & Pembagian!' },
    3: { icon: '💎', name: 'Kristal Pecahan', desc: 'Hadiah spesial dari Dunia Pecahan!' },
    4: { icon: '🔮', name: 'Tongkat Variabel X', desc: 'Hadiah spesial dari Dunia Aljabar!' },
    5: { icon: '📐', name: 'Kompas Geometri Emas', desc: 'Hadiah spesial dari Dunia Bangun Datar & Ruang!' },
    6: { icon: '🏅', name: 'Medali Raja Persen', desc: 'Hadiah spesial dari Dunia Persentase & Perbandingan!' }
  };

  function getDefaultState() {
    return {
      profile: {
        name: 'Penjelajah Angka',
        grade: 'Kelas 7'
      },
      coins: 40,
      unlockedLevelIndex: 0, // 0..23 linear index across 6 worlds x 4 levels
      unlockAllWorlds: false,
      levelResults: {}, // { '1-1': { stars: 3, bestScore: 100, attempts: 1 } }
      badges: [],
      ownedCostumes: ['classic'],
      equippedCostume: 'classic',
      worldTrophies: [], // [1, 2, ...]
      history: [], // [{ date, worldId, levelId, title, mode, score, stars, coins }]
      stats: {
        totalCorrect: 0,
        totalAnswered: 0,
        bestStreak: 0
      },
      settings: {
        sfx: true,
        bgm: true
      }
    };
  }

  let state = load();

  function load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return getDefaultState();
      const parsed = JSON.parse(raw);
      const def = getDefaultState();
      return {
        ...def,
        ...parsed,
        profile: { ...def.profile, ...(parsed.profile || {}) },
        stats: { ...def.stats, ...(parsed.stats || {}) },
        settings: { ...def.settings, ...(parsed.settings || {}) },
        levelResults: parsed.levelResults || {},
        badges: Array.isArray(parsed.badges) ? parsed.badges : [],
        ownedCostumes: Array.isArray(parsed.ownedCostumes) && parsed.ownedCostumes.length
          ? parsed.ownedCostumes : ['classic'],
        worldTrophies: Array.isArray(parsed.worldTrophies) ? parsed.worldTrophies : [],
        history: Array.isArray(parsed.history) ? parsed.history : []
      };
    } catch {
      return getDefaultState();
    }
  }

  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota errors cleanly
    }
  }

  function getTotalStars() {
    return Object.values(state.levelResults).reduce((sum, r) => sum + (r.stars || 0), 0);
  }

  function isLevelUnlocked(globalIndex) {
    if (state.unlockAllWorlds) return true;
    return globalIndex <= state.unlockedLevelIndex;
  }

  function isWorldUnlocked(worldId) {
    if (state.unlockAllWorlds) return true;
    const firstLevelIdx = (worldId - 1) * 4;
    return firstLevelIdx <= state.unlockedLevelIndex;
  }

  function unlockBadge(badgeId) {
    if (!state.badges.includes(badgeId)) {
      state.badges.push(badgeId);
      save();
      return BADGES.find((b) => b.id === badgeId) || null;
    }
    return null;
  }

  function recordQuestionResult(isCorrect, currentStreak) {
    state.stats.totalAnswered += 1;
    if (isCorrect) {
      state.stats.totalCorrect += 1;
      state.coins += 10;
    }
    if (currentStreak > state.stats.bestStreak) {
      state.stats.bestStreak = currentStreak;
    }
    const newlyUnlocked = [];
    if (currentStreak >= 5) {
      const b = unlockBadge('on_fire');
      if (b) newlyUnlocked.push(b);
    }
    save();
    return newlyUnlocked;
  }

  function completeLevel({ worldId, levelNum, globalIndex, title, mode, scorePercent, stars, bonusCoins }) {
    const key = `${worldId}-${levelNum}`;
    const prev = state.levelResults[key] || { stars: 0, bestScore: 0, attempts: 0 };

    state.levelResults[key] = {
      stars: Math.max(prev.stars, stars),
      bestScore: Math.max(prev.bestScore, scorePercent),
      attempts: prev.attempts + 1
    };

    state.coins += bonusCoins;

    if (stars >= 1 && globalIndex + 1 > state.unlockedLevelIndex && globalIndex + 1 < 24) {
      state.unlockedLevelIndex = globalIndex + 1;
    }

    const newlyUnlockedBadges = [];
    let newTrophy = null;

    if (stars >= 1) {
      const bFirst = unlockBadge('first_step');
      if (bFirst) newlyUnlockedBadges.push(bFirst);

      if (mode === 'kilat' && scorePercent >= 80) {
        const b = unlockBadge('kilat_master');
        if (b) newlyUnlockedBadges.push(b);
      }
      if (mode === 'detektif') {
        const b = unlockBadge('detective');
        if (b) newlyUnlockedBadges.push(b);
      }
      if (mode === 'susun') {
        const b = unlockBadge('formula_architect');
        if (b) newlyUnlockedBadges.push(b);
      }
      if (mode === 'cocokkan') {
        const b = unlockBadge('match_pro');
        if (b) newlyUnlockedBadges.push(b);
      }
      if (mode === 'bos') {
        const bBoss = unlockBadge('first_boss');
        if (bBoss) newlyUnlockedBadges.push(bBoss);
        if (!state.worldTrophies.includes(worldId)) {
          state.worldTrophies.push(worldId);
          newTrophy = WORLD_REWARDS[worldId] || null;
        }
        if (state.worldTrophies.length >= 6) {
          const bAll = unlockBadge('all_worlds');
          if (bAll) newlyUnlockedBadges.push(bAll);
        }
      }
    }

    const totalStars = getTotalStars();
    if (totalStars >= 15) {
      const b = unlockBadge('star_15');
      if (b) newlyUnlockedBadges.push(b);
    }
    if (totalStars >= 35) {
      const b = unlockBadge('star_35');
      if (b) newlyUnlockedBadges.push(b);
    }

    state.history.unshift({
      date: new Date().toLocaleString('id-ID', {
        day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit'
      }),
      worldId,
      levelNum,
      title,
      mode,
      score: scorePercent,
      stars,
      coins: bonusCoins
    });
    if (state.history.length > 30) {
      state.history = state.history.slice(0, 30);
    }

    save();
    return { newlyUnlockedBadges, newTrophy };
  }

  function buyOrEquipCostume(costumeId, price) {
    if (state.ownedCostumes.includes(costumeId)) {
      state.equippedCostume = costumeId;
      save();
      return { ok: true, action: 'equipped', newlyUnlockedBadges: [] };
    }
    if (state.coins < price) {
      return { ok: false, reason: 'Koin belum cukup!' };
    }
    state.coins -= price;
    state.ownedCostumes.push(costumeId);
    state.equippedCostume = costumeId;
    const newlyUnlockedBadges = [];
    const b = unlockBadge('fashionista');
    if (b) newlyUnlockedBadges.push(b);
    save();
    return { ok: true, action: 'bought', newlyUnlockedBadges };
  }

  function updateProfile(name, grade) {
    state.profile.name = (name || '').trim() || 'Penjelajah Angka';
    state.profile.grade = grade || 'Kelas 7';
    save();
  }

  function updateSettings(partial) {
    state.settings = { ...state.settings, ...partial };
    save();
  }

  function setUnlockAllWorlds(enabled) {
    state.unlockAllWorlds = !!enabled;
    save();
  }

  function resetAll() {
    state = getDefaultState();
    save();
  }

  return {
    BADGES,
    WORLD_REWARDS,
    getState: () => state,
    getTotalStars,
    isLevelUnlocked,
    isWorldUnlocked,
    recordQuestionResult,
    completeLevel,
    buyOrEquipCostume,
    updateProfile,
    updateSettings,
    setUnlockAllWorlds,
    resetAll
  };
})();

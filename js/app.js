/**
 * AppController: Main navigation, Home, World Map, Level Selector, Guide, Rewards, Profile & History.
 */
(() => {
  const mainEl = document.getElementById('app-main');
  const hudNameEl = document.getElementById('hud-player-name');
  const hudCoinsEl = document.getElementById('hud-coins');
  const hudStarsEl = document.getElementById('hud-stars');
  const btnToggleSfx = document.getElementById('btn-toggle-sfx');
  const btnToggleBgm = document.getElementById('btn-toggle-bgm');
  const btnNavHome = document.getElementById('btn-nav-home');
  const btnNavProfile = document.getElementById('btn-nav-profile');

  let currentView = 'home'; // 'home' | 'worlds' | 'levels' | 'guide' | 'rewards' | 'profile' | 'play'
  let selectedWorldId = 1;
  let rewardsTab = 'costumes'; // 'costumes' | 'badges' | 'trophies'
  let homeQuoteIndex = 0;

  function refreshTopHud() {
    const st = StorageManager.getState();
    hudNameEl.textContent = st.profile.name;
    hudCoinsEl.textContent = st.coins;
    hudStarsEl.textContent = StorageManager.getTotalStars();

    AudioManager.setSettings(st.settings);
    btnToggleSfx.textContent = st.settings.sfx ? '🔊 Suara' : '🔇 Bisu';
    btnToggleSfx.classList.toggle('is-off', !st.settings.sfx);

    btnToggleBgm.textContent = st.settings.bgm ? '🎵 Musik' : '🎵 Off';
    btnToggleBgm.classList.toggle('is-off', !st.settings.bgm);
  }
  window.refreshTopHud = refreshTopHud;

  function launchConfetti() {
    const layer = document.getElementById('confetti-layer');
    if (!layer) return;
    layer.innerHTML = '';
    const colors = ['#7C3AED', '#38BDF8', '#FACC15', '#EC4899', '#10B981'];
    for (let i = 0; i < 36; i++) {
      const piece = document.createElement('span');
      piece.className = 'confetti-piece';
      piece.style.left = `${Math.random() * 100}%`;
      piece.style.backgroundColor = colors[i % colors.length];
      piece.style.animationDelay = `${Math.random() * 0.45}s`;
      piece.style.transform = `rotate(${Math.random() * 360}deg)`;
      layer.appendChild(piece);
    }
    setTimeout(() => {
      layer.innerHTML = '';
    }, 2600);
  }
  window.launchConfetti = launchConfetti;

  function findWorldAndLevelByGlobalIndex(globalIndex) {
    for (const w of WORLDS_DATA) {
      for (const lv of w.levels) {
        if (lv.globalIndex === globalIndex) return { world: w, level: lv };
      }
    }
    return { world: WORLDS_DATA[0], level: WORLDS_DATA[0].levels[0] };
  }

  function navigate(view, payload) {
    LevelRunner.cleanup();
    currentView = view;
    if (view === 'levels' && payload) selectedWorldId = payload;
    renderView(payload);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function renderHome() {
    const st = StorageManager.getState();
    const totalStars = StorageManager.getTotalStars();
    const quotes = MimoCharacter.QUOTES.greeting;
    const greeting = quotes[homeQuoteIndex % quotes.length];

    mainEl.innerHTML = `
      <section class="home-hero animate-pop">
        <div class="hero-badge">🎮 Game Edukasi SMP Kelas 7–9</div>
        <h1 class="game-logo">
          <span class="logo-top">MATEMATIKA QUEST</span>
          <span class="logo-sub">Petualangan di Negeri Angka</span>
        </h1>

        <div class="mimo-stage">
          <button id="btn-poke-mimo" class="mimo-poke-btn" title="Ketuk MIMO untuk mendengar celotehannya!">
            ${MimoCharacter.renderSVG('happy', st.equippedCostume, 'mimo-float')}
            <span class="poke-hint">Ketuk MIMO!</span>
          </button>
          <div class="hero-speech" id="hero-speech">
            <strong>MIMO si Monster Angka:</strong>
            <p>"${greeting}"</p>
          </div>
        </div>

        <div class="home-stats-strip">
          <div class="strip-item">🪙 <strong>${st.coins}</strong> Koin</div>
          <div class="strip-item">⭐ <strong>${totalStars}</strong> / 72 Bintang</div>
          <div class="strip-item">🏆 <strong>${st.worldTrophies.length}</strong> / 6 Dunia</div>
        </div>

        <div class="home-menu-grid">
          <button id="btn-start-adventure" class="btn btn-primary btn-xl menu-main-btn">
            🚀 Mulai Petualangan
            <small>Lanjutkan level terbarumu!</small>
          </button>
          <button id="btn-choose-level" class="btn btn-sky btn-lg">
            🗺️ Pilih Level
          </button>
          <button id="btn-guide" class="btn btn-yellow btn-lg">
            📖 Panduan
          </button>
          <button id="btn-rewards" class="btn btn-pink btn-lg">
            🎁 Koleksi Hadiah
          </button>
          <button id="btn-profile-home" class="btn btn-white btn-lg">
            👤 Profil & Riwayat
          </button>
        </div>
      </section>
    `;

    mainEl.querySelector('#btn-poke-mimo').addEventListener('click', () => {
      AudioManager.click();
      homeQuoteIndex = (homeQuoteIndex + 1) % quotes.length;
      const moods = ['happy', 'excited', 'confused', 'shocked'];
      const nextMood = moods[homeQuoteIndex % moods.length];
      const pokeBtn = mainEl.querySelector('#btn-poke-mimo');
      pokeBtn.innerHTML = `
        ${MimoCharacter.renderSVG(nextMood, st.equippedCostume, 'mimo-float')}
        <span class="poke-hint">Ketuk MIMO!</span>
      `;
      mainEl.querySelector('#hero-speech p').textContent = `"${quotes[homeQuoteIndex]}"`;
    });

    mainEl.querySelector('#btn-start-adventure').addEventListener('click', () => {
      AudioManager.click();
      const targetIdx = Math.min(st.unlockedLevelIndex, 23);
      const { world, level } = findWorldAndLevelByGlobalIndex(targetIdx);
      selectedWorldId = world.id;
      startLevel(world, level);
    });

    mainEl.querySelector('#btn-choose-level').addEventListener('click', () => {
      AudioManager.click();
      navigate('worlds');
    });

    mainEl.querySelector('#btn-guide').addEventListener('click', () => {
      AudioManager.click();
      navigate('guide');
    });

    mainEl.querySelector('#btn-rewards').addEventListener('click', () => {
      AudioManager.click();
      navigate('rewards');
    });

    mainEl.querySelector('#btn-profile-home').addEventListener('click', () => {
      AudioManager.click();
      navigate('profile');
    });
  }

  function renderWorlds() {
    const st = StorageManager.getState();

    mainEl.innerHTML = `
      <section class="page-section animate-pop">
        <div class="section-header">
          <button id="btn-back-home" class="btn btn-white btn-sm">⬅ Beranda</button>
          <div>
            <h2>🗺️ Peta Dunia Negeri Angka</h2>
            <p>Buka dunia satu per satu dari Kelas 7 hingga tantangan Kelas 8–9!</p>
          </div>
          <label class="toggle-chip" title="Cocok untuk siswa kelas 8 atau 9 yang ingin langsung mencoba dunia lanjutan">
            <input type="checkbox" id="chk-unlock-all" ${st.unlockAllWorlds ? 'checked' : ''} />
            <span>Buka Semua Dunia (Mode Kelas 8–9)</span>
          </label>
        </div>

        <div class="worlds-grid">
          ${WORLDS_DATA.map((w) => {
            const unlocked = StorageManager.isWorldUnlocked(w.id);
            const worldStars = w.levels.reduce((sum, lv) => {
              const res = st.levelResults[`${w.id}-${lv.levelNum}`];
              return sum + (res ? res.stars : 0);
            }, 0);
            const trophyWon = st.worldTrophies.includes(w.id);

            return `
              <article class="world-card ${unlocked ? '' : 'locked'}" style="--world-bg:${w.bgGradient}">
                <div class="world-banner">
                  <span class="world-icon">${w.icon}</span>
                  <span class="world-grade">${w.gradeRange}</span>
                </div>
                <div class="world-body">
                  <h3>${w.id}. ${w.name}</h3>
                  <p>${w.desc}</p>
                  <div class="world-meta">
                    <span>⭐ ${worldStars}/12 Bintang</span>
                    <span>${trophyWon ? '🏆 Bos Dikalahkan!' : unlocked ? '🔓 Terbuka' : '🔒 Terkunci'}</span>
                  </div>
                  <button class="btn ${unlocked ? 'btn-primary' : 'btn-disabled'} btn-block mt-12"
                    data-open-world="${w.id}" ${unlocked ? '' : 'disabled'}>
                    ${unlocked ? 'Masuk ke Dunia ➜' : 'Selesaikan Dunia Sebelumnya'}
                  </button>
                </div>
              </article>
            `;
          }).join('')}
        </div>
      </section>
    `;

    mainEl.querySelector('#btn-back-home').addEventListener('click', () => {
      AudioManager.click();
      navigate('home');
    });

    mainEl.querySelector('#chk-unlock-all').addEventListener('change', (e) => {
      AudioManager.click();
      StorageManager.setUnlockAllWorlds(e.target.checked);
      renderWorlds();
    });

    mainEl.querySelectorAll('[data-open-world]').forEach((btn) => {
      btn.addEventListener('click', () => {
        AudioManager.click();
        const wid = Number(btn.getAttribute('data-open-world'));
        navigate('levels', wid);
      });
    });
  }

  function renderLevels() {
    const st = StorageManager.getState();
    const world = WORLDS_DATA.find((w) => w.id === selectedWorldId) || WORLDS_DATA[0];

    mainEl.innerHTML = `
      <section class="page-section animate-pop">
        <div class="section-header">
          <button id="btn-back-worlds" class="btn btn-white btn-sm">⬅ Peta Dunia</button>
          <div>
            <span class="badge-chip">${world.icon} ${world.gradeRange}</span>
            <h2>${world.name}</h2>
          </div>
        </div>

        <div class="levels-list">
          ${world.levels.map((lv) => {
            const unlocked = StorageManager.isLevelUnlocked(lv.globalIndex);
            const res = st.levelResults[`${world.id}-${lv.levelNum}`] || { stars: 0, bestScore: 0 };
            const isBoss = lv.mode === 'bos';
            return `
              <div class="level-card ${unlocked ? '' : 'locked'} ${isBoss ? 'boss-card' : ''}">
                <div class="level-num-badge">${isBoss ? '🐉' : lv.levelNum}</div>
                <div class="level-info">
                  <div class="level-tags">
                    <span class="mode-tag mode-${lv.mode}">${lv.modeLabel}</span>
                    <span class="grade-tag">${lv.grade}</span>
                  </div>
                  <h3>Level ${lv.levelNum}: ${lv.title}</h3>
                  <div class="level-stars">
                    ${[1, 2, 3].map((s) => `<span class="mini-star ${s <= res.stars ? 'lit' : ''}">★</span>`).join('')}
                    <span class="best-score">${res.bestScore > 0 ? `Nilai Terbaik: ${res.bestScore}%` : 'Belum dimainkan'}</span>
                  </div>
                </div>
                <button class="btn ${unlocked ? (isBoss ? 'btn-pink' : 'btn-primary') : 'btn-disabled'}"
                  data-play-global="${lv.globalIndex}" ${unlocked ? '' : 'disabled'}>
                  ${unlocked ? (res.stars > 0 ? 'Main Lagi' : 'Mainkan ▶') : '🔒 Terkunci'}
                </button>
              </div>
            `;
          }).join('')}
        </div>
      </section>
    `;

    mainEl.querySelector('#btn-back-worlds').addEventListener('click', () => {
      AudioManager.click();
      navigate('worlds');
    });

    mainEl.querySelectorAll('[data-play-global]').forEach((btn) => {
      btn.addEventListener('click', () => {
        AudioManager.click();
        const gIdx = Number(btn.getAttribute('data-play-global'));
        const { world: w, level: lv } = findWorldAndLevelByGlobalIndex(gIdx);
        startLevel(w, lv);
      });
    });
  }

  function startLevel(world, level) {
    currentView = 'play';
    LevelRunner.start(world, level, mainEl, (action, nextGlobalIdx) => {
      if (action === 'levels') navigate('levels', world.id);
      else if (action === 'worlds') navigate('worlds');
      else if (action === 'next' && typeof nextGlobalIdx === 'number') {
        const nextPair = findWorldAndLevelByGlobalIndex(nextGlobalIdx);
        selectedWorldId = nextPair.world.id;
        startLevel(nextPair.world, nextPair.level);
      } else {
        navigate('home');
      }
    });
  }

  function renderGuide() {
    mainEl.innerHTML = `
      <section class="page-section animate-pop">
        <div class="section-header">
          <button id="btn-back-home" class="btn btn-white btn-sm">⬅ Beranda</button>
          <h2>📖 Panduan Petualangan Matematika Quest</h2>
        </div>

        <div class="guide-grid">
          <div class="guide-card">
            <h3>👾 Siapa itu MIMO?</h3>
            <p>MIMO adalah monster ungu imut yang suka matematika, tapi kadang masih sering salah hitung. Tugasmu adalah menemani MIMO menaklukkan <strong>6 Dunia Matematika</strong> dan mengalahkan para Bos!</p>
          </div>
          <div class="guide-card">
            <h3>📚 Sistem Belajar 4 Langkah</h3>
            <ol>
              <li><strong>Materi Singkat:</strong> Pahami konsep & rumus intinya.</li>
              <li><strong>Contoh Soal:</strong> Lihat langkah penyelesaian mudahnya.</li>
              <li><strong>Latihan Interaktif:</strong> Pemanasan tanpa takut salah.</li>
              <li><strong>Kuis & Pembahasan:</strong> Jawab tantangan seru dan pelajari pembahasannya!</li>
            </ol>
          </div>
          <div class="guide-card">
            <h3>🎮 6 Jenis Tantangan Seru</h3>
            <ul>
              <li><strong>Tebak Angka:</strong> Pilih jawaban paling tepat.</li>
              <li><strong>Hitung Kilat:</strong> Jawab cepat sebelum waktu habis!</li>
              <li><strong>Susun Rumus:</strong> Susun ubin angka & simbol sesuai target.</li>
              <li><strong>Detektif Matematika:</strong> Pecahkan misteri dari petunjuk.</li>
              <li><strong>Cocokkan Jawaban:</strong> Pasangkan soal dan hasilnya.</li>
              <li><strong>Bos Matematika:</strong> Serang bos dengan jawaban benarmu!</li>
            </ul>
          </div>
          <div class="guide-card">
            <h3>🎓 Tingkatan SMP Kelas 7–9</h3>
            <p>Mulai dari materi dasar <strong>Kelas 7</strong> (Bilangan Bulat, FPB-KPK, Pecahan) hingga tantangan <strong>Kelas 8–9</strong> (SPLDV, Pythagoras, Tabung/Kerucut/Bola, Perbandingan Berbalik Nilai & Diskon Bertingkat). Siswa kelas 8–9 bisa mengaktifkan tombol <em>"Buka Semua Dunia"</em> di halaman Peta Dunia!</p>
          </div>
        </div>

        <div class="center-actions">
          <button id="btn-guide-play" class="btn btn-primary btn-lg">🗺️ Pergi ke Peta Dunia</button>
        </div>
      </section>
    `;

    mainEl.querySelector('#btn-back-home').addEventListener('click', () => {
      AudioManager.click();
      navigate('home');
    });
    mainEl.querySelector('#btn-guide-play').addEventListener('click', () => {
      AudioManager.click();
      navigate('worlds');
    });
  }

  function renderRewards() {
    const st = StorageManager.getState();

    mainEl.innerHTML = `
      <section class="page-section animate-pop">
        <div class="section-header">
          <button id="btn-back-home" class="btn btn-white btn-sm">⬅ Beranda</button>
          <div>
            <h2>🎁 Koleksi Hadiah & Toko Kostum</h2>
            <p>Koinmu: <strong>🪙 ${st.coins}</strong> • Bintangmu: <strong>⭐ ${StorageManager.getTotalStars()}</strong></p>
          </div>
        </div>

        <div class="tabs-bar">
          <button class="tab-btn ${rewardsTab === 'costumes' ? 'active' : ''}" data-rtab="costumes">🎭 Kostum MIMO</button>
          <button class="tab-btn ${rewardsTab === 'badges' ? 'active' : ''}" data-rtab="badges">🏅 Badge (${st.badges.length}/${StorageManager.BADGES.length})</button>
          <button class="tab-btn ${rewardsTab === 'trophies' ? 'active' : ''}" data-rtab="trophies">🏆 Hadiah Dunia (${st.worldTrophies.length}/6)</button>
        </div>

        <div id="rewards-body"></div>
      </section>
    `;

    mainEl.querySelector('#btn-back-home').addEventListener('click', () => {
      AudioManager.click();
      navigate('home');
    });

    mainEl.querySelectorAll('[data-rtab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        AudioManager.click();
        rewardsTab = btn.getAttribute('data-rtab');
        renderRewards();
      });
    });

    const body = mainEl.querySelector('#rewards-body');

    if (rewardsTab === 'costumes') {
      body.innerHTML = `
        <div class="rewards-grid">
          ${MimoCharacter.COSTUMES.map((c) => {
            const owned = st.ownedCostumes.includes(c.id);
            const equipped = st.equippedCostume === c.id;
            const canBuy = st.coins >= c.price;
            return `
              <div class="reward-card ${equipped ? 'equipped' : ''}">
                <div class="reward-preview">${MimoCharacter.renderSVG('happy', c.id)}</div>
                <h3>${c.name}</h3>
                <p>${c.desc}</p>
                <button class="btn ${equipped ? 'btn-yellow' : owned ? 'btn-sky' : canBuy ? 'btn-primary' : 'btn-disabled'} btn-block mt-12"
                  data-costume-id="${c.id}" data-costume-price="${c.price}" ${(!owned && !canBuy) ? 'disabled' : ''}>
                  ${equipped ? '✅ Sedang Dipakai' : owned ? 'Pakai Kostum' : `Beli 🪙 ${c.price}`}
                </button>
              </div>
            `;
          }).join('')}
        </div>
      `;

      body.querySelectorAll('[data-costume-id]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const cid = btn.getAttribute('data-costume-id');
          const price = Number(btn.getAttribute('data-costume-price'));
          const res = StorageManager.buyOrEquipCostume(cid, price);
          if (res.ok) {
            if (res.action === 'bought') AudioManager.victory();
            else AudioManager.click();
            refreshTopHud();
            renderRewards();
          } else {
            AudioManager.wrong();
          }
        });
      });
    } else if (rewardsTab === 'badges') {
      body.innerHTML = `
        <div class="rewards-grid">
          ${StorageManager.BADGES.map((b) => {
            const got = st.badges.includes(b.id);
            return `
              <div class="reward-card ${got ? 'unlocked-badge' : 'locked-badge'}">
                <div class="big-emoji">${got ? b.icon : '🔒'}</div>
                <h3>${b.name}</h3>
                <p>${b.desc}</p>
                <span class="status-pill ${got ? 'ok' : ''}">${got ? 'Terbuka!' : 'Belum Terbuka'}</span>
              </div>
            `;
          }).join('')}
        </div>
      `;
    } else {
      body.innerHTML = `
        <div class="rewards-grid">
          ${WORLDS_DATA.map((w) => {
            const rew = StorageManager.WORLD_REWARDS[w.id];
            const got = st.worldTrophies.includes(w.id);
            return `
              <div class="reward-card ${got ? 'unlocked-badge' : 'locked-badge'}">
                <div class="big-emoji">${got ? rew.icon : '🎁'}</div>
                <h3>${rew.name}</h3>
                <p>${got ? rew.desc : `Kalahkan Bos ${w.levels[3].bossName} di Dunia ${w.id} untuk membuka hadiah ini!`}</p>
                <span class="status-pill ${got ? 'ok' : ''}">${got ? 'Dimiliki!' : 'Terkunci'}</span>
              </div>
            `;
          }).join('')}
        </div>
      `;
    }
  }

  function renderProfile() {
    const st = StorageManager.getState();
    const acc = st.stats.totalAnswered > 0
      ? Math.round((st.stats.totalCorrect / st.stats.totalAnswered) * 100)
      : 0;

    mainEl.innerHTML = `
      <section class="page-section animate-pop">
        <div class="section-header">
          <button id="btn-back-home" class="btn btn-white btn-sm">⬅ Beranda</button>
          <h2>👤 Profil Pemain & Perkembangan Belajar</h2>
        </div>

        <div class="profile-grid">
          <div class="profile-card">
            <div class="profile-mimo">${MimoCharacter.renderSVG('happy', st.equippedCostume)}</div>
            <form id="profile-form" class="profile-form">
              <label>
                Nama Panggilan
                <input type="text" id="inp-player-name" maxlength="20" value="${st.profile.name.replace(/"/g, '&quot;')}" required />
              </label>
              <label>
                Jenjang SMP
                <select id="sel-player-grade">
                  <option value="Kelas 7" ${st.profile.grade === 'Kelas 7' ? 'selected' : ''}>Kelas 7</option>
                  <option value="Kelas 8" ${st.profile.grade === 'Kelas 8' ? 'selected' : ''}>Kelas 8</option>
                  <option value="Kelas 9" ${st.profile.grade === 'Kelas 9' ? 'selected' : ''}>Kelas 9</option>
                </select>
              </label>
              <button type="submit" class="btn btn-primary btn-block">💾 Simpan Profil</button>
              <div id="profile-saved-msg" class="inline-ok hidden">Profil tersimpan!</div>
            </form>

            <div class="settings-box">
              <h4>⚙️ Pengaturan</h4>
              <label class="switch-row">
                <span>Efek Suara (SFX)</span>
                <input type="checkbox" id="chk-sfx" ${st.settings.sfx ? 'checked' : ''} />
              </label>
              <label class="switch-row">
                <span>Musik Latar</span>
                <input type="checkbox" id="chk-bgm" ${st.settings.bgm ? 'checked' : ''} />
              </label>
              <label class="switch-row">
                <span>Buka Semua Dunia (Mode Kelas 8–9)</span>
                <input type="checkbox" id="chk-open-worlds" ${st.unlockAllWorlds ? 'checked' : ''} />
              </label>
              <button id="btn-reset-save" class="btn btn-outline-danger btn-sm mt-12">🗑️ Reset Semua Progres</button>
            </div>
          </div>

          <div class="progress-card">
            <h3>📊 Statistik Belajar</h3>
            <div class="result-stats">
              <div class="stat-box"><span>Akurasi</span><strong>${acc}%</strong></div>
              <div class="stat-box"><span>Soal Benar</span><strong>${st.stats.totalCorrect}/${st.stats.totalAnswered}</strong></div>
              <div class="stat-box"><span>Streak Terbaik</span><strong>🔥 ${st.stats.bestStreak}</strong></div>
            </div>

            <h4 class="mt-16">🌍 Penguasaan Tiap Dunia</h4>
            <div class="world-bars">
              ${WORLDS_DATA.map((w) => {
                const stars = w.levels.reduce((s, lv) => s + ((st.levelResults[`${w.id}-${lv.levelNum}`] || {}).stars || 0), 0);
                const pct = Math.round((stars / 12) * 100);
                return `
                  <div class="wbar-row">
                    <div class="wbar-head"><span>${w.icon} ${w.shortName}</span><span>⭐ ${stars}/12</span></div>
                    <div class="wbar-track"><div class="wbar-fill" style="width:${pct}%"></div></div>
                  </div>
                `;
              }).join('')}
            </div>

            <h4 class="mt-16">🕒 Riwayat Permainan Terakhir</h4>
            ${st.history.length === 0
              ? '<p class="empty-history">Belum ada riwayat permainan. Yuk mulai petualangan pertamamu!</p>'
              : `<div class="history-list">
                  ${st.history.slice(0, 10).map((h) => `
                    <div class="history-item">
                      <div>
                        <strong>${h.title}</strong>
                        <small>${h.date} • Dunia ${h.worldId} Lv.${h.levelNum}</small>
                      </div>
                      <div class="history-right">
                        <span>${h.score}%</span>
                        <span>${'★'.repeat(h.stars)}${'☆'.repeat(3 - h.stars)}</span>
                      </div>
                    </div>
                  `).join('')}
                </div>`}
          </div>
        </div>
      </section>
    `;

    mainEl.querySelector('#btn-back-home').addEventListener('click', () => {
      AudioManager.click();
      navigate('home');
    });

    mainEl.querySelector('#profile-form').addEventListener('submit', (e) => {
      e.preventDefault();
      AudioManager.correct();
      const name = mainEl.querySelector('#inp-player-name').value;
      const grade = mainEl.querySelector('#sel-player-grade').value;
      StorageManager.updateProfile(name, grade);
      refreshTopHud();
      const msg = mainEl.querySelector('#profile-saved-msg');
      msg.classList.remove('hidden');
      setTimeout(() => msg.classList.add('hidden'), 2000);
    });

    mainEl.querySelector('#chk-sfx').addEventListener('change', (e) => {
      StorageManager.updateSettings({ sfx: e.target.checked });
      refreshTopHud();
      if (e.target.checked) AudioManager.click();
    });

    mainEl.querySelector('#chk-bgm').addEventListener('change', (e) => {
      StorageManager.updateSettings({ bgm: e.target.checked });
      refreshTopHud();
      AudioManager.click();
    });

    mainEl.querySelector('#chk-open-worlds').addEventListener('change', (e) => {
      AudioManager.click();
      StorageManager.setUnlockAllWorlds(e.target.checked);
    });

    mainEl.querySelector('#btn-reset-save').addEventListener('click', () => {
      if (confirm('Yakin ingin menghapus semua koin, bintang, dan progres level?')) {
        StorageManager.resetAll();
        refreshTopHud();
        renderProfile();
      }
    });
  }

  function renderView() {
    if (currentView === 'home') renderHome();
    else if (currentView === 'worlds') renderWorlds();
    else if (currentView === 'levels') renderLevels();
    else if (currentView === 'guide') renderGuide();
    else if (currentView === 'rewards') renderRewards();
    else if (currentView === 'profile') renderProfile();
  }

  // Global HUD events
  btnNavHome.addEventListener('click', () => {
    AudioManager.click();
    navigate('home');
  });

  btnNavProfile.addEventListener('click', () => {
    AudioManager.click();
    navigate('profile');
  });

  btnToggleSfx.addEventListener('click', () => {
    const next = !StorageManager.getState().settings.sfx;
    StorageManager.updateSettings({ sfx: next });
    refreshTopHud();
    if (next) AudioManager.click();
  });

  btnToggleBgm.addEventListener('click', () => {
    const next = !StorageManager.getState().settings.bgm;
    StorageManager.updateSettings({ bgm: next });
    refreshTopHud();
    AudioManager.click();
  });

  // Unlock Web Audio on first gesture
  document.addEventListener('pointerdown', () => {
    AudioManager.unlock();
  }, { once: true });

  // Register Service Worker for offline use
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }

  refreshTopHud();
  navigate('home');
})();

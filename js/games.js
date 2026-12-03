/**
 * LevelRunner: Manages the 4-stage learning loop (Materi -> Contoh -> Latihan -> Kuis)
 * and all 6 interactive game modes (tebak, kilat, susun, detektif, cocokkan, bos).
 */
const LevelRunner = (() => {
  let currentWorld = null;
  let currentLevel = null;
  let currentStage = 'materi'; // 'materi' | 'contoh' | 'latihan' | 'kuis' | 'hasil'
  let containerEl = null;
  let onExitCallback = null;

  // Quiz state
  let qIndex = 0;
  let correctCount = 0;
  let totalItems = 0;
  let streak = 0;
  let earnedCoins = 0;
  let questionAnswered = false;
  let timerId = null;
  let timeLeft = 0;

  // Susun state
  let selectedTileIndices = [];

  // Cocokkan state
  let matchLeftItems = [];
  let matchRightItems = [];
  let selectedLeftIdx = null;
  let matchedPairs = []; // [{leftIdx, rightIdx}]
  let matchMistakes = 0;

  // Boss state
  let bossHp = 4;
  let bossMaxHp = 4;
  let playerHearts = 3;

  function clearTimers() {
    if (timerId) {
      clearInterval(timerId);
      timerId = null;
    }
  }

  /**
   * Safe recursive-descent arithmetic evaluator supporting +, −/-, ×/*, ÷//, parentheses, and variables.
   */
  function safeEvalExpression(tokens, vars = {}) {
    // Normalize tokens to standard operators
    const normalized = tokens.map((t) => {
      if (t === '×') return '*';
      if (t === '÷') return '/';
      if (t === '−') return '-';
      if (Object.prototype.hasOwnProperty.call(vars, t)) return String(vars[t]);
      return t;
    });

    let pos = 0;

    function peek() {
      return normalized[pos];
    }
    function consume() {
      return normalized[pos++];
    }

    function parseExpr() {
      let left = parseTerm();
      while (peek() === '+' || peek() === '-') {
        const op = consume();
        const right = parseTerm();
        left = op === '+' ? left + right : left - right;
      }
      return left;
    }

    function parseTerm() {
      let left = parseFactor();
      while (peek() === '*' || peek() === '/') {
        const op = consume();
        const right = parseFactor();
        if (op === '/') {
          if (right === 0) throw new Error('Bagi nol');
          left = left / right;
        } else {
          left = left * right;
        }
      }
      return left;
    }

    function parseFactor() {
      const tok = peek();
      if (tok === '(') {
        consume();
        const val = parseExpr();
        if (peek() !== ')') throw new Error('Kurung tidak lengkap');
        consume();
        return val;
      }
      if (tok !== undefined && /^-?\d+(\.\d+)?$/.test(tok)) {
        consume();
        return Number(tok);
      }
      throw new Error('Susunan belum valid');
    }

    const result = parseExpr();
    if (pos !== normalized.length) {
      throw new Error('Susunan belum lengkap');
    }
    return result;
  }

  function start(world, level, container, onExit) {
    clearTimers();
    currentWorld = world;
    currentLevel = level;
    containerEl = container;
    onExitCallback = onExit;
    currentStage = 'materi';
    qIndex = 0;
    correctCount = 0;
    streak = 0;
    earnedCoins = 0;
    questionAnswered = false;
    render();
  }

  function getEquippedCostume() {
    return StorageManager.getState().equippedCostume || 'classic';
  }

  function renderStepper() {
    const stages = [
      { id: 'materi', label: '1. Materi' },
      { id: 'contoh', label: '2. Contoh' },
      { id: 'latihan', label: '3. Latihan' },
      { id: 'kuis', label: '4. Kuis' }
    ];
    return `
      <div class="stage-stepper">
        ${stages.map((s) => `
          <button class="step-pill ${currentStage === s.id ? 'active' : ''}" data-jump="${s.id}">
            ${s.label}
          </button>
        `).join('')}
      </div>
    `;
  }

  function attachHeaderEvents() {
    const backBtn = containerEl.querySelector('#btn-back-levels');
    if (backBtn) {
      backBtn.addEventListener('click', () => {
        AudioManager.click();
        clearTimers();
        if (onExitCallback) onExitCallback('levels');
      });
    }

    containerEl.querySelectorAll('[data-jump]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.getAttribute('data-jump');
        if (target === currentStage) return;
        AudioManager.click();
        clearTimers();
        currentStage = target;
        qIndex = 0;
        questionAnswered = false;
        if (target === 'kuis') initQuizState();
        render();
      });
    });
  }

  function renderHeader() {
    return `
      <div class="play-topbar">
        <button id="btn-back-levels" class="btn btn-white btn-sm">⬅ Kembali</button>
        <div class="play-title-wrap">
          <span class="badge-chip">${currentWorld.icon} ${currentWorld.shortName} • Level ${currentLevel.levelNum}</span>
          <h2>${currentLevel.title}</h2>
        </div>
        <span class="mode-tag mode-${currentLevel.mode}">${currentLevel.modeLabel}</span>
      </div>
      ${currentStage !== 'hasil' ? renderStepper() : ''}
    `;
  }

  function renderMateri() {
    const m = currentLevel.materi;
    containerEl.innerHTML = `
      ${renderHeader()}
      <div class="lesson-card animate-pop">
        <div class="mimo-inline">
          <div class="mimo-mini">${MimoCharacter.renderSVG('happy', getEquippedCostume())}</div>
          <div class="speech-bubble">
            <strong>MIMO berkata:</strong> "Sebelum bertarung, yuk baca jurus singkatnya dulu! Gampang kok!"
          </div>
        </div>
        <h3 class="lesson-heading">📘 ${m.heading}</h3>
        <p class="lesson-text">${m.text}</p>
        <div class="formula-box">
          <span class="formula-label">Rumus / Kunci Penting</span>
          <div class="formula-content">${m.formula}</div>
        </div>
        <div class="lesson-actions">
          <button id="btn-to-contoh" class="btn btn-primary btn-lg">Lihat Contoh Soal ➜</button>
        </div>
      </div>
    `;
    attachHeaderEvents();
    containerEl.querySelector('#btn-to-contoh').addEventListener('click', () => {
      AudioManager.click();
      currentStage = 'contoh';
      render();
    });
  }

  function renderContoh() {
    const c = currentLevel.contoh;
    containerEl.innerHTML = `
      ${renderHeader()}
      <div class="lesson-card animate-pop">
        <h3 class="lesson-heading">💡 Contoh Soal & Penyelesaian</h3>
        <div class="example-soal">${c.soal}</div>
        <div class="steps-list">
          ${c.steps.map((st, idx) => `
            <div class="step-item">
              <span class="step-num">Langkah ${idx + 1}</span>
              <p>${st}</p>
            </div>
          `).join('')}
        </div>
        <div class="mimo-inline mt-16">
          <div class="mimo-mini">${MimoCharacter.renderSVG('excited', getEquippedCostume())}</div>
          <div class="speech-bubble">
            "Wah, ternyata semudah itu ya! Sekarang yuk coba latihan pemanasan!"
          </div>
        </div>
        <div class="lesson-actions">
          <button id="btn-to-latihan" class="btn btn-yellow btn-lg">Mulai Latihan Interaktif ➜</button>
        </div>
      </div>
    `;
    attachHeaderEvents();
    containerEl.querySelector('#btn-to-latihan').addEventListener('click', () => {
      AudioManager.click();
      currentStage = 'latihan';
      qIndex = 0;
      questionAnswered = false;
      render();
    });
  }

  function renderLatihan() {
    const list = currentLevel.latihan;
    const item = list[qIndex];
    containerEl.innerHTML = `
      ${renderHeader()}
      <div class="lesson-card animate-pop">
        <div class="quiz-meta">
          <span>Latihan Pemanasan ${qIndex + 1} / ${list.length}</span>
          <button id="btn-hint" class="btn btn-outline btn-sm">💡 Petunjuk MIMO</button>
        </div>
        <div id="hint-box" class="hint-box hidden"></div>
        <div class="question-text">${item.q}</div>
        <div class="options-grid">
          ${item.options.map((opt) => `
            <button class="option-btn" data-opt="${opt}">${opt}</button>
          `).join('')}
        </div>
        <div id="feedback-area" class="feedback-area hidden"></div>
      </div>
    `;
    attachHeaderEvents();

    const hintBtn = containerEl.querySelector('#btn-hint');
    const hintBox = containerEl.querySelector('#hint-box');
    hintBtn.addEventListener('click', () => {
      AudioManager.click();
      hintBox.textContent = `💡 Petunjuk MIMO: ${item.hint}`;
      hintBox.classList.remove('hidden');
    });

    containerEl.querySelectorAll('.option-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const chosen = btn.getAttribute('data-opt');
        const isCorrect = chosen === item.answer;
        const feedback = containerEl.querySelector('#feedback-area');

        if (isCorrect) {
          AudioManager.correct();
          containerEl.querySelectorAll('.option-btn').forEach((b) => {
            b.disabled = true;
            if (b.getAttribute('data-opt') === item.answer) b.classList.add('correct');
          });
          feedback.className = 'feedback-area success animate-pop';
          feedback.innerHTML = `
            <div class="feedback-mimo">
              <div class="mimo-mini">${MimoCharacter.renderSVG('excited', getEquippedCostume())}</div>
              <div>
                <strong>WOW! Otak kamu lagi ON FIRE! 🔥</strong>
                <p>${item.explain}</p>
              </div>
            </div>
            <button id="btn-next-latihan" class="btn btn-primary btn-lg mt-12">
              ${qIndex + 1 < list.length ? 'Latihan Berikutnya ➜' : 'Siap! Masuk ke Kuis Utama 🚀'}
            </button>
          `;
          feedback.querySelector('#btn-next-latihan').addEventListener('click', () => {
            AudioManager.click();
            if (qIndex + 1 < list.length) {
              qIndex++;
              renderLatihan();
            } else {
              currentStage = 'kuis';
              initQuizState();
              render();
            }
          });
        } else {
          AudioManager.wrong();
          btn.classList.add('wrong');
          btn.disabled = true;
          feedback.className = 'feedback-area retry animate-pop';
          feedback.innerHTML = `
            <div class="feedback-mimo">
              <div class="mimo-mini">${MimoCharacter.renderSVG('confused', getEquippedCostume())}</div>
              <div>
                <strong>Hehehe, hampir benar! Yuk coba lagi. MIMO percaya kamu pasti bisa!</strong>
                <p><em>Petunjuk:</em> ${item.hint}</p>
              </div>
            </div>
          `;
        }
      });
    });
  }

  function initQuizState() {
    clearTimers();
    qIndex = 0;
    correctCount = 0;
    streak = 0;
    earnedCoins = 0;
    questionAnswered = false;
    const mode = currentLevel.mode;
    const kuis = currentLevel.kuis;

    if (mode === 'cocokkan') {
      totalItems = kuis.reduce((acc, b) => acc + b.pairs.length, 0);
      initMatchBoard();
    } else if (mode === 'bos') {
      totalItems = kuis.length;
      bossMaxHp = kuis.length;
      bossHp = kuis.length;
      playerHearts = 3;
    } else {
      totalItems = kuis.length;
    }
  }

  function initMatchBoard() {
    const board = currentLevel.kuis[qIndex];
    matchLeftItems = board.pairs.map((p, idx) => ({ text: p.left, pairId: idx }));
    matchRightItems = board.pairs
      .map((p, idx) => ({ text: p.right, pairId: idx }))
      .sort(() => Math.random() - 0.5);
    selectedLeftIdx = null;
    matchedPairs = [];
    matchMistakes = 0;
  }

  function showFeedbackAndNext({ isCorrect, explain, customMsg, nextLabel }) {
    const feedback = containerEl.querySelector('#feedback-area');
    if (!feedback) return;

    const badgeAlerts = StorageManager.recordQuestionResult(isCorrect, streak);
    if (isCorrect) {
      earnedCoins += 10;
      AudioManager.coin();
    }

    const mood = isCorrect ? 'excited' : 'confused';
    const titleMsg = customMsg || (isCorrect
      ? 'WOW! Otak kamu lagi ON FIRE! 🔥 (+10 Koin)'
      : 'Hehehe, hampir benar! Yuk coba lagi. MIMO percaya kamu pasti bisa!');

    const badgeHtml = badgeAlerts.length
      ? `<div class="badge-unlock-banner">🏅 Badge Terbuka: <strong>${badgeAlerts.map((b) => `${b.icon} ${b.name}`).join(', ')}</strong></div>`
      : '';

    feedback.className = `feedback-area ${isCorrect ? 'success' : 'retry'} animate-pop`;
    feedback.innerHTML = `
      <div class="feedback-mimo">
        <div class="mimo-mini">${MimoCharacter.renderSVG(mood, getEquippedCostume())}</div>
        <div>
          <strong>${titleMsg}</strong>
          <p><strong>Pembahasan:</strong> ${explain}</p>
          ${badgeHtml}
        </div>
      </div>
      <button id="btn-quiz-next" class="btn btn-primary btn-lg mt-12">
        ${nextLabel || (qIndex + 1 < currentLevel.kuis.length ? 'Lanjut Soal Berikutnya ➜' : 'Lihat Hasil Nilai 🏆')}
      </button>
    `;

    feedback.querySelector('#btn-quiz-next').addEventListener('click', () => {
      AudioManager.click();
      clearTimers();
      if (currentLevel.mode === 'bos' && (playerHearts <= 0 || bossHp <= 0)) {
        finishLevel();
        return;
      }
      if (qIndex + 1 < currentLevel.kuis.length) {
        qIndex++;
        questionAnswered = false;
        if (currentLevel.mode === 'cocokkan') initMatchBoard();
        renderKuis();
      } else {
        finishLevel();
      }
    });
  }

  function renderKuis() {
    const mode = currentLevel.mode;
    if (mode === 'tebak') renderTebakOrDetektif(false);
    else if (mode === 'detektif') renderTebakOrDetektif(true);
    else if (mode === 'kilat') renderHitungKilat();
    else if (mode === 'susun') renderSusunRumus();
    else if (mode === 'cocokkan') renderCocokkan();
    else if (mode === 'bos') renderBos();
  }

  function renderTebakOrDetektif(isDetective) {
    const item = currentLevel.kuis[qIndex];
    const total = currentLevel.kuis.length;
    containerEl.innerHTML = `
      ${renderHeader()}
      <div class="lesson-card animate-pop">
        <div class="quiz-meta">
          <span>${isDetective ? '🕵️ Kasus' : '🎯 Soal'} ${qIndex + 1} / ${total}</span>
          <span class="streak-pill">🔥 Streak: ${streak}</span>
          <button id="btn-hint" class="btn btn-outline btn-sm">💡 Petunjuk</button>
        </div>
        <div id="hint-box" class="hint-box hidden"></div>
        ${isDetective ? `
          <div class="detective-case">
            <h4>${item.caseTitle}</h4>
            <ul class="clue-list">
              ${item.clues.map((cl, i) => `<li><strong>Petunjuk ${i + 1}:</strong> ${cl}</li>`).join('')}
            </ul>
          </div>
        ` : `<div class="question-text">${item.q}</div>`}
        <div class="options-grid">
          ${item.options.map((opt) => `<button class="option-btn" data-opt="${opt}">${opt}</button>`).join('')}
        </div>
        <div id="feedback-area" class="feedback-area hidden"></div>
      </div>
    `;
    attachHeaderEvents();

    containerEl.querySelector('#btn-hint').addEventListener('click', () => {
      AudioManager.click();
      const hb = containerEl.querySelector('#hint-box');
      hb.textContent = `💡 Petunjuk MIMO: ${item.hint}`;
      hb.classList.remove('hidden');
    });

    containerEl.querySelectorAll('.option-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (questionAnswered) return;
        questionAnswered = true;
        const chosen = btn.getAttribute('data-opt');
        const isCorrect = chosen === item.answer;

        containerEl.querySelectorAll('.option-btn').forEach((b) => {
          b.disabled = true;
          if (b.getAttribute('data-opt') === item.answer) b.classList.add('correct');
        });

        if (isCorrect) {
          correctCount++;
          streak++;
          AudioManager.correct();
        } else {
          btn.classList.add('wrong');
          streak = 0;
          AudioManager.wrong();
        }

        showFeedbackAndNext({ isCorrect, explain: item.explain });
      });
    });
  }

  function renderHitungKilat() {
    clearTimers();
    const item = currentLevel.kuis[qIndex];
    const total = currentLevel.kuis.length;
    const maxTime = currentLevel.timePerQuestion || 20;
    timeLeft = maxTime;

    containerEl.innerHTML = `
      ${renderHeader()}
      <div class="lesson-card animate-pop">
        <div class="quiz-meta">
          <span>⚡ Hitung Kilat ${qIndex + 1} / ${total}</span>
          <span class="streak-pill">🔥 Streak: ${streak}</span>
          <button id="btn-hint" class="btn btn-outline btn-sm">💡 Petunjuk</button>
        </div>
        <div class="timer-wrap">
          <div class="timer-label">⏱️ Sisa Waktu: <strong id="timer-sec">${timeLeft}</strong> detik</div>
          <div class="timer-track"><div id="timer-fill" class="timer-fill" style="width:100%"></div></div>
        </div>
        <div id="hint-box" class="hint-box hidden"></div>
        <div class="question-text">${item.q}</div>
        <div class="options-grid">
          ${item.options.map((opt) => `<button class="option-btn" data-opt="${opt}">${opt}</button>`).join('')}
        </div>
        <div id="feedback-area" class="feedback-area hidden"></div>
      </div>
    `;
    attachHeaderEvents();

    const timerSecEl = containerEl.querySelector('#timer-sec');
    const timerFillEl = containerEl.querySelector('#timer-fill');

    timerId = setInterval(() => {
      if (questionAnswered) {
        clearTimers();
        return;
      }
      timeLeft -= 1;
      if (timerSecEl) timerSecEl.textContent = String(Math.max(0, timeLeft));
      if (timerFillEl) {
        const pct = Math.max(0, (timeLeft / maxTime) * 100);
        timerFillEl.style.width = `${pct}%`;
        if (pct < 35) timerFillEl.classList.add('danger');
      }
      if (timeLeft <= 0) {
        clearTimers();
        questionAnswered = true;
        streak = 0;
        AudioManager.wrong();
        containerEl.querySelectorAll('.option-btn').forEach((b) => {
          b.disabled = true;
          if (b.getAttribute('data-opt') === item.answer) b.classList.add('correct');
        });
        showFeedbackAndNext({
          isCorrect: false,
          customMsg: '⏰ Waktu habis! Jangan panik, kalkulator aja butuh istirahat!',
          explain: item.explain
        });
      }
    }, 1000);

    containerEl.querySelector('#btn-hint').addEventListener('click', () => {
      AudioManager.click();
      const hb = containerEl.querySelector('#hint-box');
      hb.textContent = `💡 Petunjuk MIMO: ${item.hint}`;
      hb.classList.remove('hidden');
    });

    containerEl.querySelectorAll('.option-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (questionAnswered) return;
        questionAnswered = true;
        clearTimers();
        const chosen = btn.getAttribute('data-opt');
        const isCorrect = chosen === item.answer;

        containerEl.querySelectorAll('.option-btn').forEach((b) => {
          b.disabled = true;
          if (b.getAttribute('data-opt') === item.answer) b.classList.add('correct');
        });

        if (isCorrect) {
          correctCount++;
          streak++;
          AudioManager.correct();
        } else {
          btn.classList.add('wrong');
          streak = 0;
          AudioManager.wrong();
        }

        showFeedbackAndNext({ isCorrect, explain: item.explain });
      });
    });
  }

  function renderSusunRumus() {
    const item = currentLevel.kuis[qIndex];
    const total = currentLevel.kuis.length;
    selectedTileIndices = [];

    function drawSusun() {
      const builtTokens = selectedTileIndices.map((idx) => item.tiles[idx]);
      containerEl.innerHTML = `
        ${renderHeader()}
        <div class="lesson-card animate-pop">
          <div class="quiz-meta">
            <span>🧩 Susun Rumus ${qIndex + 1} / ${total}</span>
            <button id="btn-hint" class="btn btn-outline btn-sm">💡 Petunjuk</button>
          </div>
          <div id="hint-box" class="hint-box hidden"></div>
          <div class="question-text">${item.prompt}</div>
          <div class="target-pill">🎯 Target Hasil: <strong>${item.target}</strong></div>

          <div class="susun-dropzone" aria-label="Area rumus tersusun">
            ${builtTokens.length === 0
              ? '<span class="placeholder-text">Ketuk ubin angka & simbol di bawah untuk menyusun rumus!</span>'
              : selectedTileIndices.map((tileIdx, pos) => `
                  <button class="tile-btn placed" data-remove-pos="${pos}">${item.tiles[tileIdx]}</button>
                `).join('')}
          </div>

          <div class="tiles-bank">
            ${item.tiles.map((tok, idx) => {
              const used = selectedTileIndices.includes(idx);
              return `<button class="tile-btn ${used ? 'used' : ''}" data-tile-idx="${idx}" ${used ? 'disabled' : ''}>${tok}</button>`;
            }).join('')}
          </div>

          <div class="susun-actions">
            <button id="btn-clear-susun" class="btn btn-white">🔄 Bersihkan</button>
            <button id="btn-check-susun" class="btn btn-primary btn-lg">✅ Cek Rumus</button>
          </div>
          <div id="susun-error" class="inline-warn hidden"></div>
          <div id="feedback-area" class="feedback-area hidden"></div>
        </div>
      `;
      attachHeaderEvents();

      containerEl.querySelector('#btn-hint').addEventListener('click', () => {
        AudioManager.click();
        const hb = containerEl.querySelector('#hint-box');
        hb.textContent = `💡 Petunjuk MIMO: ${item.hint}`;
        hb.classList.remove('hidden');
      });

      containerEl.querySelectorAll('[data-tile-idx]').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (questionAnswered) return;
          AudioManager.click();
          selectedTileIndices.push(Number(btn.getAttribute('data-tile-idx')));
          drawSusun();
        });
      });

      containerEl.querySelectorAll('[data-remove-pos]').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (questionAnswered) return;
          AudioManager.click();
          const pos = Number(btn.getAttribute('data-remove-pos'));
          selectedTileIndices.splice(pos, 1);
          drawSusun();
        });
      });

      containerEl.querySelector('#btn-clear-susun').addEventListener('click', () => {
        if (questionAnswered) return;
        AudioManager.click();
        selectedTileIndices = [];
        drawSusun();
      });

      containerEl.querySelector('#btn-check-susun').addEventListener('click', () => {
        if (questionAnswered) return;
        const errBox = containerEl.querySelector('#susun-error');
        if (selectedTileIndices.length < item.tiles.length) {
          errBox.textContent = `Gunakan seluruh ${item.tiles.length} ubin yang tersedia agar rumusnya lengkap!`;
          errBox.classList.remove('hidden');
          AudioManager.wrong();
          return;
        }

        const tokens = selectedTileIndices.map((idx) => item.tiles[idx]);
        try {
          const val = safeEvalExpression(tokens, item.evalVars || {});
          const isCorrect = Math.abs(val - item.target) < 1e-6;
          questionAnswered = true;
          containerEl.querySelector('#btn-check-susun').disabled = true;
          containerEl.querySelector('#btn-clear-susun').disabled = true;

          if (isCorrect) {
            correctCount++;
            streak++;
            AudioManager.correct();
            showFeedbackAndNext({
              isCorrect: true,
              explain: `${tokens.join(' ')} = ${val}. ${item.explain}`
            });
          } else {
            streak = 0;
            AudioManager.wrong();
            showFeedbackAndNext({
              isCorrect: false,
              customMsg: `Hasil susunanmu adalah ${val}, belum sama dengan ${item.target}.`,
              explain: item.explain
            });
          }
        } catch (err) {
          errBox.textContent = `Susunan belum valid (${err.message}). Cek urutan angka dan simbolnya ya!`;
          errBox.classList.remove('hidden');
          AudioManager.wrong();
        }
      });
    }

    drawSusun();
  }

  function renderCocokkan() {
    const board = currentLevel.kuis[qIndex];
    const totalBoards = currentLevel.kuis.length;

    function drawBoard() {
      const doneCount = matchedPairs.length;
      const totalPairs = board.pairs.length;

      containerEl.innerHTML = `
        ${renderHeader()}
        <div class="lesson-card animate-pop">
          <div class="quiz-meta">
            <span>🔗 Papan ${qIndex + 1} / ${totalBoards}: ${board.title}</span>
            <span class="streak-pill">Cocok: ${doneCount}/${totalPairs}</span>
          </div>
          <p class="match-instruction">Ketuk satu soal di <strong>Kiri</strong>, lalu ketuk jawaban yang tepat di <strong>Kanan</strong>!</p>

          <div class="match-grid">
            <div class="match-col">
              ${matchLeftItems.map((item, idx) => {
                const isMatched = matchedPairs.some((m) => m.leftIdx === idx);
                const isSelected = selectedLeftIdx === idx;
                return `
                  <button class="match-card left ${isMatched ? 'matched' : ''} ${isSelected ? 'selected' : ''}"
                    data-left-idx="${idx}" ${isMatched ? 'disabled' : ''}>
                    ${item.text}
                  </button>
                `;
              }).join('')}
            </div>
            <div class="match-col">
              ${matchRightItems.map((item, idx) => {
                const isMatched = matchedPairs.some((m) => m.rightIdx === idx);
                return `
                  <button class="match-card right ${isMatched ? 'matched' : ''}"
                    data-right-idx="${idx}" ${isMatched ? 'disabled' : ''}>
                    ${item.text}
                  </button>
                `;
              }).join('')}
            </div>
          </div>
          <div id="match-toast" class="inline-warn hidden"></div>
          <div id="feedback-area" class="feedback-area hidden"></div>
        </div>
      `;
      attachHeaderEvents();

      containerEl.querySelectorAll('[data-left-idx]').forEach((btn) => {
        btn.addEventListener('click', () => {
          AudioManager.click();
          selectedLeftIdx = Number(btn.getAttribute('data-left-idx'));
          drawBoard();
        });
      });

      containerEl.querySelectorAll('[data-right-idx]').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (selectedLeftIdx === null) {
            const t = containerEl.querySelector('#match-toast');
            t.textContent = 'Pilih soal di kolom kiri dulu ya!';
            t.classList.remove('hidden');
            return;
          }
          const rightIdx = Number(btn.getAttribute('data-right-idx'));
          const leftItem = matchLeftItems[selectedLeftIdx];
          const rightItem = matchRightItems[rightIdx];

          if (leftItem.pairId === rightItem.pairId) {
            matchedPairs.push({ leftIdx: selectedLeftIdx, rightIdx });
            selectedLeftIdx = null;
            correctCount++;
            streak++;
            earnedCoins += 10;
            StorageManager.recordQuestionResult(true, streak);
            AudioManager.correct();

            if (matchedPairs.length === board.pairs.length) {
              drawBoard();
              const feedback = containerEl.querySelector('#feedback-area');
              feedback.className = 'feedback-area success animate-pop';
              feedback.innerHTML = `
                <div class="feedback-mimo">
                  <div class="mimo-mini">${MimoCharacter.renderSVG('excited', getEquippedCostume())}</div>
                  <div>
                    <strong>WOW! Otak kamu lagi ON FIRE! 🔥</strong>
                    <p>${board.explain}</p>
                  </div>
                </div>
                <button id="btn-next-board" class="btn btn-primary btn-lg mt-12">
                  ${qIndex + 1 < totalBoards ? 'Papan Berikutnya ➜' : 'Lihat Hasil Nilai 🏆'}
                </button>
              `;
              feedback.querySelector('#btn-next-board').addEventListener('click', () => {
                AudioManager.click();
                if (qIndex + 1 < totalBoards) {
                  qIndex++;
                  initMatchBoard();
                  drawBoard();
                } else {
                  finishLevel();
                }
              });
            } else {
              drawBoard();
            }
          } else {
            matchMistakes++;
            streak = 0;
            StorageManager.recordQuestionResult(false, 0);
            AudioManager.wrong();
            btn.classList.add('wrong');
            const t = containerEl.querySelector('#match-toast');
            t.textContent = 'Hehehe, hampir benar! Yuk coba pasangan lain!';
            t.classList.remove('hidden');
            selectedLeftIdx = null;
            setTimeout(() => {
              btn.classList.remove('wrong');
            }, 450);
          }
        });
      });
    }

    drawBoard();
  }

  function renderBos() {
    const item = currentLevel.kuis[qIndex];
    const bossPct = Math.max(0, Math.round((bossHp / bossMaxHp) * 100));
    const heartsStr = '❤️'.repeat(playerHearts) + '🖤'.repeat(Math.max(0, 3 - playerHearts));

    containerEl.innerHTML = `
      ${renderHeader()}
      <div class="lesson-card boss-arena animate-pop">
        <div class="boss-hud">
          <div class="player-hud">
            <span class="hud-name">🛡️ Nyawa MIMO</span>
            <div class="hearts-row">${heartsStr}</div>
          </div>
          <div class="boss-hp-wrap">
            <span class="hud-name">🐉 ${currentLevel.bossName} (HP: ${bossHp}/${bossMaxHp})</span>
            <div class="boss-hp-track"><div class="boss-hp-fill" style="width:${bossPct}%"></div></div>
          </div>
        </div>

        <div class="boss-stage">
          <div class="boss-sprite" id="boss-sprite">
            ${MimoCharacter.renderBossSVG(currentWorld.id)}
          </div>
          <div class="boss-taunt">"${currentLevel.bossTaunt}"</div>
        </div>

        <div class="quiz-meta">
          <span>⚔️ Serangan ${qIndex + 1} / ${currentLevel.kuis.length}</span>
          <button id="btn-hint" class="btn btn-outline btn-sm">💡 Petunjuk MIMO</button>
        </div>
        <div id="hint-box" class="hint-box hidden"></div>
        <div class="question-text">${item.q}</div>
        <div class="options-grid">
          ${item.options.map((opt) => `<button class="option-btn" data-opt="${opt}">${opt}</button>`).join('')}
        </div>
        <div id="feedback-area" class="feedback-area hidden"></div>
      </div>
    `;
    attachHeaderEvents();

    containerEl.querySelector('#btn-hint').addEventListener('click', () => {
      AudioManager.click();
      const hb = containerEl.querySelector('#hint-box');
      hb.textContent = `💡 Petunjuk MIMO: ${item.hint}`;
      hb.classList.remove('hidden');
    });

    containerEl.querySelectorAll('.option-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (questionAnswered) return;
        questionAnswered = true;
        const chosen = btn.getAttribute('data-opt');
        const isCorrect = chosen === item.answer;

        containerEl.querySelectorAll('.option-btn').forEach((b) => {
          b.disabled = true;
          if (b.getAttribute('data-opt') === item.answer) b.classList.add('correct');
        });

        if (isCorrect) {
          correctCount++;
          streak++;
          bossHp = Math.max(0, bossHp - 1);
          AudioManager.bossHit();
          const bossEl = containerEl.querySelector('#boss-sprite');
          if (bossEl) bossEl.classList.add('boss-hit');
          showFeedbackAndNext({
            isCorrect: true,
            customMsg: bossHp === 0
              ? `💥 TELAK! ${MimoCharacter.getRandomQuote('bossWin')}`
              : '⚔️ SERANGAN TELAK! WOW! Otak kamu lagi ON FIRE! 🔥',
            explain: item.explain,
            nextLabel: bossHp === 0 ? 'Klaim Hadiah Kemenangan! 🏆' : undefined
          });
        } else {
          btn.classList.add('wrong');
          streak = 0;
          playerHearts = Math.max(0, playerHearts - 1);
          AudioManager.wrong();
          showFeedbackAndNext({
            isCorrect: false,
            customMsg: playerHearts === 0
              ? '😵 Nyawa MIMO habis! Tapi jangan menyerah, ayo coba lawan lagi!'
              : 'Hehehe, hampir benar! Bos menyerang balik (-1 ❤️), ayo fokus lagi!',
            explain: item.explain,
            nextLabel: playerHearts === 0 ? 'Lihat Hasil Pertarungan' : undefined
          });
        }
      });
    });
  }

  function finishLevel() {
    clearTimers();
    currentStage = 'hasil';

    let scorePercent = 0;
    if (currentLevel.mode === 'cocokkan') {
      const denom = totalItems + matchMistakes;
      scorePercent = denom > 0 ? Math.round((totalItems / denom) * 100) : 100;
    } else if (currentLevel.mode === 'bos') {
      if (playerHearts <= 0 && bossHp > 0) {
        scorePercent = Math.round((correctCount / totalItems) * 60);
      } else {
        scorePercent = totalItems > 0 ? Math.round((correctCount / totalItems) * 100) : 0;
      }
    } else {
      scorePercent = totalItems > 0 ? Math.round((correctCount / totalItems) * 100) : 0;
    }

    let stars = 0;
    if (currentLevel.mode === 'bos') {
      if (bossHp === 0 || (playerHearts > 0 && scorePercent >= 50)) {
        stars = scorePercent >= 90 ? 3 : scorePercent >= 75 ? 2 : 1;
      }
    } else {
      stars = scorePercent >= 90 ? 3 : scorePercent >= 75 ? 2 : scorePercent >= 50 ? 1 : 0;
    }

    const bonusCoins = stars * 20 + (stars > 0 ? 15 : 5);
    const totalCoinsThisRun = earnedCoins + bonusCoins;

    const { newlyUnlockedBadges, newTrophy } = StorageManager.completeLevel({
      worldId: currentWorld.id,
      levelNum: currentLevel.levelNum,
      globalIndex: currentLevel.globalIndex,
      title: currentLevel.title,
      mode: currentLevel.mode,
      scorePercent,
      stars,
      bonusCoins
    });

    if (stars >= 1) {
      AudioManager.victory();
      if (window.launchConfetti) window.launchConfetti();
    } else {
      AudioManager.wrong();
    }

    const mood = stars >= 2 ? 'excited' : stars === 1 ? 'happy' : 'sad';
    const headline = stars >= 3
      ? 'LUAR BIASA! SEMPURNA!'
      : stars === 2
        ? 'KEREN BANGET! HAMPIR SEMPURNA!'
        : stars === 1
          ? 'BAGUS! LEVEL BERHASIL DISELESAIKAN!'
          : 'YAH, BELUM LOLOS! COBA LAGI YUK!';

    const hasNext = currentLevel.globalIndex + 1 < 24 && stars >= 1;

    containerEl.innerHTML = `
      ${renderHeader()}
      <div class="result-card animate-pop">
        <div class="result-stars">
          ${[1, 2, 3].map((n) => `<span class="big-star ${n <= stars ? 'lit' : ''}">★</span>`).join('')}
        </div>
        <h2>${headline}</h2>
        <div class="result-mimo">
          <div class="mimo-medium">${MimoCharacter.renderSVG(mood, getEquippedCostume())}</div>
          <p class="speech-bubble">
            ${stars >= 1
              ? '"Yey! Satu langkah lebih dekat menjadi Master Matematika!"'
              : '"Jangan panik, kalkulator aja butuh istirahat! Ulangi sekali lagi pasti dapat bintang!"'}
          </p>
        </div>

        <div class="result-stats">
          <div class="stat-box"><span>Nilai Akhir</span><strong>${scorePercent}%</strong></div>
          <div class="stat-box"><span>Bintang</span><strong>⭐ ${stars}/3</strong></div>
          <div class="stat-box"><span>Total Koin</span><strong>🪙 +${totalCoinsThisRun}</strong></div>
        </div>

        ${newTrophy ? `
          <div class="trophy-banner animate-pop">
            <div class="trophy-icon">${newTrophy.icon}</div>
            <div>
              <strong>HADIAH SPESIAL DUNIA TERBUKA!</strong>
              <p>${newTrophy.name} — ${newTrophy.desc}</p>
            </div>
          </div>
        ` : ''}

        ${newlyUnlockedBadges.length ? `
          <div class="badge-unlock-banner">
            🏅 Badge Baru: ${newlyUnlockedBadges.map((b) => `<strong>${b.icon} ${b.name}</strong>`).join(' • ')}
          </div>
        ` : ''}

        <div class="result-actions">
          <button id="btn-replay" class="btn btn-yellow btn-lg">🔄 Ulangi Permainan</button>
          ${hasNext ? `<button id="btn-next-level" class="btn btn-primary btn-lg">Level Berikutnya ➜</button>` : ''}
          <button id="btn-to-map" class="btn btn-white btn-lg">🗺️ Peta Dunia</button>
        </div>
      </div>
    `;

    containerEl.querySelector('#btn-replay').addEventListener('click', () => {
      AudioManager.click();
      start(currentWorld, currentLevel, containerEl, onExitCallback);
    });

    const nextBtn = containerEl.querySelector('#btn-next-level');
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        AudioManager.click();
        if (onExitCallback) onExitCallback('next', currentLevel.globalIndex + 1);
      });
    }

    containerEl.querySelector('#btn-to-map').addEventListener('click', () => {
      AudioManager.click();
      if (onExitCallback) onExitCallback('worlds');
    });

    if (window.refreshTopHud) window.refreshTopHud();
  }

  function render() {
    if (currentStage === 'materi') renderMateri();
    else if (currentStage === 'contoh') renderContoh();
    else if (currentStage === 'latihan') renderLatihan();
    else if (currentStage === 'kuis') renderKuis();
  }

  return {
    start,
    cleanup: clearTimers
  };
})();

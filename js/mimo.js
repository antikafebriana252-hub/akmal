/**
 * MimoCharacter: SVG cartoon renderer for MIMO, costumes, world bosses, and humor quotes.
 */
const MimoCharacter = (() => {
  const COSTUMES = [
    {
      id: 'classic',
      name: 'MIMO Klasik',
      desc: 'Tampilan asli si monster ungu pecinta matematika!',
      price: 0,
      badge: 'Monster Ungu'
    },
    {
      id: 'detective',
      name: 'MIMO Detektif',
      desc: 'Lengkap dengan topi detektif dan kaca pembesar pencari angka X!',
      price: 80,
      badge: 'Detektif Angka'
    },
    {
      id: 'wizard',
      name: 'MIMO Penyihir Rumus',
      desc: 'Topi penyihir berbintang untuk menaklukkan Aljabar!',
      price: 140,
      badge: 'Penyihir'
    },
    {
      id: 'astronaut',
      name: 'MIMO Astronot',
      desc: 'Siap menjelajahi galaksi angka sampai ke Mars!',
      price: 200,
      badge: 'Penjelajah Galaksi'
    },
    {
      id: 'ninja',
      name: 'MIMO Cyber Ninja',
      desc: 'Cepat menghitung secepat kilat dengan ikat kepala keren!',
      price: 260,
      badge: 'Hitung Kilat'
    },
    {
      id: 'king',
      name: 'MIMO Raja Angka',
      desc: 'Mahkota emas berkilau milik penguasa Negeri Matematika!',
      price: 350,
      badge: 'Legenda'
    }
  ];

  const QUOTES = {
    greeting: [
      'Halo, Penjelajah Angka! Siap menyelamatkan Negeri Matematika? Jangan takut salah, yang penting berani mencoba!',
      'Waduh, angka 8 kabur ke mana? Bantu MIMO mencarinya yuk!',
      'Jangan panik, kalkulator aja butuh istirahat! Kita hitung pelan-pelan bareng ya!',
      'MIMO sempat mengira 2 + 2 = 22. Untung ada kamu yang jago matematika!'
    ],
    correct: [
      'WOW! Otak kamu lagi ON FIRE! 🔥',
      'Yey! Kamu hebat banget! MIMO sampai lompat kegirangan!',
      'Satu soal lagi, lalu kita pesta angka!',
      'Mantap! Kalkulator pun iri lihat kecepatanmu!'
    ],
    wrong: [
      'Hehehe, hampir benar! Yuk coba lagi. MIMO percaya kamu pasti bisa!',
      'Jangan panik, kalkulator aja butuh istirahat! Yuk baca pembahasannya!',
      'Ups, angka-angkanya lagi usil! Tenang, kita pelajari caranya bareng-bareng!'
    ],
    bossWin: [
      'Yey! Kamu berhasil mengalahkan monster matematika!',
      'Luar biasa! Bosnya langsung pusing lihat kehebatanmu!'
    ]
  };

  function getRandomQuote(category = 'greeting') {
    const list = QUOTES[category] || QUOTES.greeting;
    return list[Math.floor(Math.random() * list.length)];
  }

  function renderCostumeTop(costumeId) {
    switch (costumeId) {
      case 'detective':
        return `
          <g class="mimo-hat">
            <ellipse cx="100" cy="46" rx="44" ry="9" fill="#92400E"/>
            <path d="M68 46 Q74 16 100 16 Q126 16 132 46 Z" fill="#B45309"/>
            <rect x="70" y="38" width="60" height="7" rx="3" fill="#451A03"/>
            <circle cx="152" cy="128" r="16" fill="#E0F2FE" stroke="#F59E0B" stroke-width="5"/>
            <line x1="142" y1="140" x2="128" y2="156" stroke="#78350F" stroke-width="6" stroke-linecap="round"/>
          </g>`;
      case 'wizard':
        return `
          <g class="mimo-hat">
            <ellipse cx="100" cy="48" rx="46" ry="10" fill="#4C1D95"/>
            <path d="M68 47 L103 6 L132 47 Z" fill="#5B21B6"/>
            <path d="M74 42 Q100 48 126 42" stroke="#FACC15" stroke-width="5" fill="none"/>
            <polygon points="102,19 105,26 112,26 106,30 108,37 102,33 96,37 98,30 92,26 99,26" fill="#FACC15"/>
          </g>`;
      case 'astronaut':
        return `
          <g class="mimo-hat">
            <circle cx="100" cy="100" r="64" fill="#38BDF8" fill-opacity="0.22" stroke="#E0F2FE" stroke-width="5"/>
            <path d="M56 72 Q68 54 88 52" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" fill="none" opacity="0.8"/>
          </g>`;
      case 'ninja':
        return `
          <g class="mimo-hat">
            <path d="M56 76 Q100 64 144 76 L142 88 Q100 76 58 88 Z" fill="#0F172A"/>
            <rect x="88" y="69" width="24" height="12" rx="4" fill="#38BDF8"/>
            <path d="M142 80 L166 70 L160 84 Z" fill="#0F172A"/>
            <path d="M142 84 L168 92 L158 98 Z" fill="#1E293B"/>
          </g>`;
      case 'king':
        return `
          <g class="mimo-hat">
            <path d="M68 48 L64 20 L84 34 L100 12 L116 34 L136 20 L132 48 Z" fill="#FACC15" stroke="#D97706" stroke-width="3" stroke-linejoin="round"/>
            <circle cx="100" cy="34" r="5" fill="#EC4899"/>
            <circle cx="80" cy="38" r="4" fill="#38BDF8"/>
            <circle cx="120" cy="38" r="4" fill="#38BDF8"/>
          </g>`;
      default:
        return '';
    }
  }

  function renderEyes(mood) {
    if (mood === 'excited') {
      return `
        <path d="M68 95 L80 86 L92 95" stroke="#1E1B4B" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
        <path d="M108 95 L120 86 L132 95" stroke="#1E1B4B" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
        <text x="45" y="72" font-size="18">✨</text>
        <text x="142" y="72" font-size="18">🔥</text>
      `;
    }
    if (mood === 'confused') {
      return `
        <circle cx="80" cy="92" r="13" fill="#FFFFFF"/>
        <circle cx="120" cy="92" r="10" fill="#FFFFFF"/>
        <circle cx="83" cy="90" r="6" fill="#1E1B4B"/>
        <circle cx="118" cy="94" r="5" fill="#1E1B4B"/>
        <path d="M68 74 Q80 70 90 76" stroke="#1E1B4B" stroke-width="3.5" stroke-linecap="round" fill="none"/>
        <path d="M110 78 Q122 68 132 74" stroke="#1E1B4B" stroke-width="3.5" stroke-linecap="round" fill="none"/>
        <text x="144" y="64" font-size="22" font-weight="900" fill="#FACC15">?</text>
      `;
    }
    if (mood === 'shocked') {
      return `
        <circle cx="80" cy="92" r="15" fill="#FFFFFF"/>
        <circle cx="120" cy="92" r="15" fill="#FFFFFF"/>
        <circle cx="80" cy="92" r="4.5" fill="#1E1B4B"/>
        <circle cx="120" cy="92" r="4.5" fill="#1E1B4B"/>
        <text x="145" y="65" font-size="20" font-weight="900" fill="#F43F5E">!</text>
      `;
    }
    if (mood === 'sad') {
      return `
        <circle cx="80" cy="94" r="12" fill="#FFFFFF"/>
        <circle cx="120" cy="94" r="12" fill="#FFFFFF"/>
        <circle cx="80" cy="97" r="6" fill="#1E1B4B"/>
        <circle cx="120" cy="97" r="6" fill="#1E1B4B"/>
        <path d="M68 80 L90 85" stroke="#1E1B4B" stroke-width="3.5" stroke-linecap="round"/>
        <path d="M132 80 L110 85" stroke="#1E1B4B" stroke-width="3.5" stroke-linecap="round"/>
        <circle cx="72" cy="110" r="3.5" fill="#38BDF8"/>
      `;
    }
    // happy (default)
    return `
      <circle cx="80" cy="92" r="13" fill="#FFFFFF"/>
      <circle cx="120" cy="92" r="13" fill="#FFFFFF"/>
      <circle cx="82" cy="92" r="6.5" fill="#1E1B4B"/>
      <circle cx="122" cy="92" r="6.5" fill="#1E1B4B"/>
      <circle cx="85" cy="89" r="2.4" fill="#FFFFFF"/>
      <circle cx="125" cy="89" r="2.4" fill="#FFFFFF"/>
    `;
  }

  function renderMouth(mood) {
    if (mood === 'excited') {
      return `<path d="M80 114 Q100 136 120 114 Z" fill="#EC4899" stroke="#1E1B4B" stroke-width="3.5" stroke-linejoin="round"/>`;
    }
    if (mood === 'confused') {
      return `<path d="M84 120 Q93 114 100 120 Q107 126 116 118" stroke="#1E1B4B" stroke-width="4" stroke-linecap="round" fill="none"/>`;
    }
    if (mood === 'shocked') {
      return `<ellipse cx="100" cy="122" rx="9" ry="11" fill="#1E1B4B"/>`;
    }
    if (mood === 'sad') {
      return `<path d="M84 126 Q100 114 116 126" stroke="#1E1B4B" stroke-width="4" stroke-linecap="round" fill="none"/>`;
    }
    return `<path d="M82 115 Q100 132 118 115" stroke="#1E1B4B" stroke-width="4.5" stroke-linecap="round" fill="none"/>`;
  }

  function renderSVG(mood = 'happy', costumeId = 'classic', sizeClass = '') {
    return `
      <svg class="mimo-svg ${sizeClass} mood-${mood}" viewBox="0 0 200 190" aria-label="Karakter MIMO">
        <defs>
          <linearGradient id="mimoBodyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#A855F7"/>
            <stop offset="100%" stop-color="#6D28D9"/>
          </linearGradient>
        </defs>
        <!-- Shadow -->
        <ellipse cx="100" cy="176" rx="52" ry="9" fill="#4C1D95" opacity="0.18"/>
        <!-- Little feet -->
        <ellipse cx="75" cy="166" rx="16" ry="9" fill="#5B21B6"/>
        <ellipse cx="125" cy="166" rx="16" ry="9" fill="#5B21B6"/>
        <!-- Cute horns -->
        <path d="M62 66 Q48 34 72 52 Z" fill="#FACC15"/>
        <path d="M138 66 Q152 34 128 52 Z" fill="#FACC15"/>
        <!-- Little arms -->
        <ellipse cx="42" cy="118" rx="14" ry="10" transform="rotate(-25 42 118)" fill="#8B5CF6"/>
        <ellipse cx="158" cy="118" rx="14" ry="10" transform="rotate(25 158 118)" fill="#8B5CF6"/>
        <!-- Body -->
        <ellipse cx="100" cy="112" rx="56" ry="54" fill="url(#mimoBodyGrad)"/>
        <!-- Belly -->
        <ellipse cx="100" cy="134" rx="34" ry="26" fill="#EDE9FE"/>
        <text x="100" y="142" text-anchor="middle" font-family="Nunito, Arial, sans-serif" font-weight="900" font-size="16" fill="#7C3AED">123</text>
        <!-- Cheeks -->
        <ellipse cx="62" cy="108" rx="8" ry="4.5" fill="#F472B6" opacity="0.75"/>
        <ellipse cx="138" cy="108" rx="8" ry="4.5" fill="#F472B6" opacity="0.75"/>
        <!-- Face -->
        ${renderEyes(mood)}
        ${renderMouth(mood)}
        <!-- Costume -->
        ${renderCostumeTop(costumeId)}
      </svg>
    `;
  }

  function renderBossSVG(worldId) {
    const configs = {
      1: { color: '#EF4444', dark: '#B91C1C', symbol: '−', horn: '#FACC15', label: 'Raja Minus' },
      2: { color: '#F97316', dark: '#C2410C', symbol: '×', horn: '#FEF08A', label: 'Monster Faktor' },
      3: { color: '#0EA5E9', dark: '#0369A1', symbol: '½', horn: '#FACC15', label: 'Ksatria Desimal' },
      4: { color: '#8B5CF6', dark: '#5B21B6', symbol: 'X', horn: '#38BDF8', label: 'Penyihir Variabel X' },
      5: { color: '#10B981', dark: '#047857', symbol: '△', horn: '#FACC15', label: 'Titan Kubus' },
      6: { color: '#EC4899', dark: '#BE185D', symbol: '%', horn: '#FEF08A', label: 'Bos Diskon' }
    };
    const cfg = configs[worldId] || configs[1];
    return `
      <svg class="boss-svg" viewBox="0 0 180 170" aria-label="${cfg.label}">
        <ellipse cx="90" cy="156" rx="52" ry="8" fill="#0F172A" opacity="0.18"/>
        <path d="M50 56 L30 22 L70 42 Z" fill="${cfg.horn}"/>
        <path d="M130 56 L150 22 L110 42 Z" fill="${cfg.horn}"/>
        <rect x="34" y="42" width="112" height="104" rx="34" fill="${cfg.color}" stroke="${cfg.dark}" stroke-width="5"/>
        <!-- Crown/Brows -->
        <path d="M52 72 L78 82" stroke="#1E1B4B" stroke-width="6" stroke-linecap="round"/>
        <path d="M128 72 L102 82" stroke="#1E1B4B" stroke-width="6" stroke-linecap="round"/>
        <circle cx="68" cy="88" r="10" fill="#FFFFFF"/>
        <circle cx="112" cy="88" r="10" fill="#FFFFFF"/>
        <circle cx="68" cy="88" r="5" fill="#1E1B4B"/>
        <circle cx="112" cy="88" r="5" fill="#1E1B4B"/>
        <!-- Zigzag grin -->
        <path d="M62 116 L74 124 L86 116 L98 124 L110 116 L118 122" stroke="#FFFFFF" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
        <circle cx="90" cy="42" r="18" fill="#FACC15" stroke="${cfg.dark}" stroke-width="3"/>
        <text x="90" y="48" text-anchor="middle" font-family="Nunito, Arial, sans-serif" font-weight="900" font-size="18" fill="#1E1B4B">${cfg.symbol}</text>
      </svg>
    `;
  }

  return {
    COSTUMES,
    QUOTES,
    getRandomQuote,
    renderSVG,
    renderBossSVG
  };
})();

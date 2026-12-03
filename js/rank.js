// Bytebound 11-Tier Unforgiving Semi-Ranking System & Linear Rank Ladder
// Ranks combine Lifetime Accuracy, Campaign Progress, Victories, and Rank-Scaled Loss Penalties.
(function (global) {
  const RANK_STORAGE_PREFIX = 'bytebound-rank-v1';

  const TIERS = [
    {
      index: 0,
      id: 'newbie',
      name: 'Newbie',
      shortCode: 'R01',
      desc: 'Brand new; learning the absolute basics.',
      color: '#8e9a94',
      bg: '#161b19',
      glow: 'rgba(142, 154, 148, 0.25)',
      minRP: 0,
      minRooms: 0,
      minAcc: 0,
      minWins: 0,
      lossMult: 0.25,
      svg: () => `
        <rect width="16" height="16" fill="#141817"/>
        <rect x="6" y="4" width="4" height="8" fill="#5e6863"/>
        <rect x="7" y="5" width="2" height="6" fill="#8e9a94"/>
        <rect x="5" y="6" width="1" height="4" fill="#464f4b"/>
        <rect x="10" y="6" width="1" height="4" fill="#464f4b"/>
        <rect x="7" y="6" width="1" height="2" fill="#c2ccc7"/>
      `,
    },
    {
      index: 1,
      id: 'novice',
      name: 'Novice',
      shortCode: 'R02',
      desc: 'Understands core concepts and can complete simple tasks.',
      color: '#c48a5a',
      bg: '#1b1410',
      glow: 'rgba(196, 138, 90, 0.3)',
      minRP: 100,
      minRooms: 1,
      minAcc: 40,
      minWins: 1,
      lossMult: 0.50,
      svg: () => `
        <rect width="16" height="16" fill="#18120e"/>
        <rect x="4" y="3" width="8" height="2" fill="#8a5a36"/>
        <rect x="5" y="4" width="6" height="6" fill="#c48a5a"/>
        <rect x="6" y="10" width="4" height="2" fill="#8a5a36"/>
        <rect x="7" y="12" width="2" height="1" fill="#e8b88e"/>
        <rect x="6" y="5" width="4" height="4" fill="#2b1b12"/>
        <rect x="7" y="6" width="2" height="2" fill="#e8b88e"/>
      `,
    },
    {
      index: 2,
      id: 'rookie',
      name: 'Rookie',
      shortCode: 'R03',
      desc: 'Has some hands-on experience; starting to build consistency.',
      color: '#78a6c8',
      bg: '#111a22',
      glow: 'rgba(120, 166, 200, 0.32)',
      minRP: 240,
      minRooms: 2,
      minAcc: 50,
      minWins: 4,
      lossMult: 0.75,
      svg: () => `
        <rect width="16" height="16" fill="#0f171f"/>
        <rect x="3" y="2" width="10" height="3" fill="#517896"/>
        <rect x="3" y="4" width="10" height="5" fill="#78a6c8"/>
        <rect x="4" y="9" width="8" height="2" fill="#517896"/>
        <rect x="6" y="11" width="4" height="2" fill="#78a6c8"/>
        <rect x="7" y="13" width="2" height="1" fill="#d5ecff"/>
        <rect x="5" y="4" width="6" height="5" fill="#162836"/>
        <rect x="6" y="5" width="4" height="1" fill="#b7dcf7"/>
        <rect x="6" y="7" width="4" height="1" fill="#78a6c8"/>
      `,
    },
    {
      index: 3,
      id: 'apprentice',
      name: 'Apprentice',
      shortCode: 'R04',
      desc: 'Knows the fundamentals well and applies them reliably.',
      color: '#48c78e',
      bg: '#0e1d17',
      glow: 'rgba(72, 199, 142, 0.35)',
      minRP: 430,
      minRooms: 4,
      minAcc: 58,
      minWins: 8,
      lossMult: 1.00,
      svg: () => `
        <rect width="16" height="16" fill="#0d1a14"/>
        <rect x="7" y="1" width="2" height="2" fill="#9effd0"/>
        <rect x="5" y="3" width="6" height="2" fill="#48c78e"/>
        <rect x="3" y="5" width="10" height="5" fill="#48c78e"/>
        <rect x="5" y="10" width="6" height="2" fill="#2c8f62"/>
        <rect x="7" y="12" width="2" height="2" fill="#9effd0"/>
        <rect x="5" y="5" width="6" height="5" fill="#133325"/>
        <rect x="7" y="6" width="2" height="3" fill="#9effd0"/>
        <rect x="6" y="7" width="4" height="1" fill="#48c78e"/>
        <rect x="2" y="6" width="1" height="3" fill="#2c8f62"/>
        <rect x="13" y="6" width="1" height="3" fill="#2c8f62"/>
      `,
    },
    {
      index: 4,
      id: 'adept',
      name: 'Adept',
      shortCode: 'R05',
      desc: 'Competent and independent; handles standard challenges smoothly.',
      color: '#41d6e8',
      bg: '#0d1b21',
      glow: 'rgba(65, 214, 232, 0.38)',
      minRP: 680,
      minRooms: 6,
      minAcc: 64,
      minWins: 14,
      lossMult: 1.35,
      svg: () => `
        <rect width="16" height="16" fill="#0b171d"/>
        <rect x="1" y="3" width="3" height="2" fill="#41d6e8"/>
        <rect x="12" y="3" width="3" height="2" fill="#41d6e8"/>
        <rect x="2" y="5" width="3" height="3" fill="#248b9e"/>
        <rect x="11" y="5" width="3" height="3" fill="#248b9e"/>
        <rect x="7" y="1" width="2" height="2" fill="#c9fbff"/>
        <rect x="5" y="3" width="6" height="8" fill="#41d6e8"/>
        <rect x="6" y="4" width="4" height="6" fill="#10323b"/>
        <rect x="7" y="5" width="2" height="4" fill="#c9fbff"/>
        <rect x="6" y="11" width="4" height="2" fill="#248b9e"/>
        <rect x="7" y="13" width="2" height="2" fill="#c9fbff"/>
      `,
    },
    {
      index: 5,
      id: 'veteran',
      name: 'Veteran',
      shortCode: 'R06',
      desc: 'Battle-tested with strong situational awareness and deeper knowledge.',
      color: '#f2bb61',
      bg: '#1f180e',
      glow: 'rgba(242, 187, 97, 0.42)',
      minRP: 1000,
      minRooms: 8,
      minAcc: 70,
      minWins: 22,
      lossMult: 1.80,
      svg: () => `
        <rect width="16" height="16" fill="#1a140b"/>
        <rect x="2" y="1" width="2" height="4" fill="#ffe6a6"/>
        <rect x="12" y="1" width="2" height="4" fill="#ffe6a6"/>
        <rect x="3" y="3" width="2" height="3" fill="#f2bb61"/>
        <rect x="11" y="3" width="2" height="3" fill="#f2bb61"/>
        <rect x="4" y="4" width="8" height="7" fill="#f2bb61"/>
        <rect x="5" y="11" width="6" height="2" fill="#b87e28"/>
        <rect x="7" y="13" width="2" height="2" fill="#ffe6a6"/>
        <rect x="5" y="6" width="6" height="2" fill="#291d0c"/>
        <rect x="5" y="6" width="2" height="1" fill="#fff3c4"/>
        <rect x="9" y="6" width="2" height="1" fill="#fff3c4"/>
        <rect x="7" y="8" width="2" height="3" fill="#593b12"/>
        <rect x="7" y="2" width="2" height="2" fill="#b87e28"/>
      `,
    },
    {
      index: 6,
      id: 'expert',
      name: 'Expert',
      shortCode: 'R07',
      desc: 'High-level execution; solves complex problems intuitively.',
      color: '#ff7b36',
      bg: '#21120c',
      glow: 'rgba(255, 123, 54, 0.46)',
      minRP: 1400,
      minRooms: 10,
      minAcc: 76,
      minWins: 32,
      lossMult: 2.35,
      svg: () => `
        <rect width="16" height="16" fill="#1b0e09"/>
        <rect x="1" y="1" width="2" height="3" fill="#ffd180"/>
        <rect x="13" y="1" width="2" height="3" fill="#ffd180"/>
        <rect x="1" y="4" width="3" height="5" fill="#ff7b36"/>
        <rect x="12" y="4" width="3" height="5" fill="#ff7b36"/>
        <rect x="6" y="1" width="4" height="2" fill="#ff4e26"/>
        <rect x="4" y="3" width="8" height="8" fill="#ff7b36"/>
        <rect x="5" y="5" width="6" height="4" fill="#2e1109"/>
        <rect x="5" y="5" width="2" height="2" fill="#ffe985"/>
        <rect x="9" y="5" width="2" height="2" fill="#ffe985"/>
        <rect x="7" y="7" width="2" height="2" fill="#ff3b24"/>
        <rect x="4" y="11" width="2" height="2" fill="#ffd180"/>
        <rect x="10" y="11" width="2" height="2" fill="#ffd180"/>
        <rect x="6" y="11" width="4" height="3" fill="#b83c14"/>
        <rect x="7" y="13" width="2" height="2" fill="#ffe985"/>
      `,
    },
    {
      index: 7,
      id: 'master',
      name: 'Master',
      shortCode: 'R08',
      desc: 'Near-complete command of mechanics, strategy, and optimization.',
      color: '#b96bff',
      bg: '#181024',
      glow: 'rgba(185, 107, 255, 0.48)',
      minRP: 1900,
      minRooms: 12,
      minAcc: 81,
      minWins: 45,
      lossMult: 3.10,
      svg: () => `
        <rect width="16" height="16" fill="#140c1f"/>
        <rect x="1" y="0" width="2" height="4" fill="#e0bdff"/>
        <rect x="13" y="0" width="2" height="4" fill="#e0bdff"/>
        <rect x="7" y="0" width="2" height="3" fill="#ffd966"/>
        <rect x="2" y="3" width="3" height="6" fill="#8938d6"/>
        <rect x="11" y="3" width="3" height="6" fill="#8938d6"/>
        <rect x="4" y="3" width="8" height="8" fill="#b96bff"/>
        <rect x="5" y="5" width="6" height="4" fill="#1b0e2e"/>
        <rect x="5" y="6" width="2" height="1" fill="#6fe3ff"/>
        <rect x="9" y="6" width="2" height="1" fill="#6fe3ff"/>
        <rect x="7" y="5" width="2" height="3" fill="#ffd966"/>
        <rect x="3" y="9" width="2" height="3" fill="#e0bdff"/>
        <rect x="11" y="9" width="2" height="3" fill="#e0bdff"/>
        <rect x="5" y="11" width="6" height="3" fill="#6e24b5"/>
        <rect x="7" y="12" width="2" height="3" fill="#ffd966"/>
      `,
    },
    {
      index: 8,
      id: 'grandmaster',
      name: 'Grandmaster',
      shortCode: 'R09',
      desc: 'Top-tier elite; operates well above the standard player or user base.',
      color: '#ff3b52',
      bg: '#210a10',
      glow: 'rgba(255, 59, 82, 0.52)',
      minRP: 2500,
      minRooms: 14,
      minAcc: 86,
      minWins: 60,
      lossMult: 4.10,
      svg: () => `
        <rect width="16" height="16" fill="#1a080d"/>
        <rect x="0" y="1" width="3" height="3" fill="#ff9ca8"/>
        <rect x="13" y="1" width="3" height="3" fill="#ff9ca8"/>
        <rect x="2" y="2" width="3" height="4" fill="#ff3b52"/>
        <rect x="11" y="2" width="3" height="4" fill="#ff3b52"/>
        <rect x="7" y="1" width="2" height="3" fill="#ffd24d"/>
        <rect x="0" y="6" width="3" height="4" fill="#a8162b"/>
        <rect x="13" y="6" width="3" height="4" fill="#a8162b"/>
        <rect x="4" y="4" width="8" height="7" fill="#ff3b52"/>
        <rect x="5" y="5" width="6" height="4" fill="#1e060b"/>
        <rect x="5" y="6" width="2" height="2" fill="#ffe66d"/>
        <rect x="9" y="6" width="2" height="2" fill="#ffe66d"/>
        <rect x="5" y="10" width="1" height="2" fill="#ffffff"/>
        <rect x="10" y="10" width="1" height="2" fill="#ffffff"/>
        <rect x="6" y="11" width="4" height="3" fill="#9c1428"/>
        <rect x="7" y="12" width="2" height="3" fill="#ff3b52"/>
      `,
    },
    {
      index: 9,
      id: 'legend',
      name: 'Legend',
      shortCode: 'R10',
      desc: 'Absolute pro status; reserved for the very best.',
      color: '#ffd23f',
      bg: '#21130b',
      glow: 'rgba(255, 210, 63, 0.56)',
      minRP: 3250,
      minRooms: 15,
      minAcc: 91,
      minWins: 80,
      lossMult: 5.40,
      svg: () => `
        <rect width="16" height="16" fill="#180d08"/>
        <rect x="1" y="0" width="2" height="4" fill="#fff7b8"/>
        <rect x="13" y="0" width="2" height="4" fill="#fff7b8"/>
        <rect x="4" y="0" width="2" height="3" fill="#ff2e63"/>
        <rect x="10" y="0" width="2" height="3" fill="#ff2e63"/>
        <rect x="7" y="0" width="2" height="4" fill="#ffd23f"/>
        <rect x="0" y="4" width="3" height="5" fill="#ff2e63"/>
        <rect x="13" y="4" width="3" height="5" fill="#ff2e63"/>
        <rect x="3" y="3" width="10" height="8" fill="#ffd23f"/>
        <rect x="4" y="5" width="8" height="4" fill="#2b0c14"/>
        <rect x="5" y="6" width="2" height="2" fill="#fff9cf"/>
        <rect x="9" y="6" width="2" height="2" fill="#fff9cf"/>
        <rect x="7" y="5" width="2" height="3" fill="#ff2e63"/>
        <rect x="2" y="9" width="2" height="3" fill="#ffd23f"/>
        <rect x="12" y="9" width="2" height="3" fill="#ffd23f"/>
        <rect x="5" y="11" width="6" height="3" fill="#c97a10"/>
        <rect x="6" y="12" width="4" height="3" fill="#ff2e63"/>
        <rect x="7" y="13" width="2" height="2" fill="#fff7b8"/>
      `,
    },
    {
      index: 10,
      id: 'singularity',
      name: 'Singularity',
      shortCode: 'R11',
      desc: 'The 11th prestige tier; transcended human limits and became one with the machine.',
      color: '#ff3d7f',
      secondaryColor: '#00f5ff',
      bg: '#090612',
      glow: 'rgba(255, 61, 127, 0.65)',
      minRP: 4200,
      minRooms: 16,
      minAcc: 95,
      minWins: 105,
      lossMult: 7.20,
      svg: () => `
        <rect width="16" height="16" fill="#090612"/>
        <rect x="0" y="0" width="2" height="3" fill="#00f5ff"/>
        <rect x="14" y="0" width="2" height="3" fill="#ff3d7f"/>
        <rect x="4" y="0" width="2" height="2" fill="#ff3d7f"/>
        <rect x="10" y="0" width="2" height="2" fill="#00f5ff"/>
        <rect x="7" y="0" width="2" height="3" fill="#ffffff"/>
        <rect x="0" y="5" width="2" height="6" fill="#ff3d7f"/>
        <rect x="14" y="5" width="2" height="6" fill="#00f5ff"/>
        <rect x="2" y="2" width="12" height="2" fill="#ff3d7f"/>
        <rect x="3" y="4" width="10" height="8" fill="#1c0d29"/>
        <rect x="3" y="4" width="2" height="8" fill="#ff3d7f"/>
        <rect x="11" y="4" width="2" height="8" fill="#00f5ff"/>
        <rect x="5" y="5" width="6" height="6" fill="#06040a"/>
        <rect x="5" y="6" width="2" height="2" fill="#ff3d7f"/>
        <rect x="9" y="6" width="2" height="2" fill="#00f5ff"/>
        <rect x="7" y="7" width="2" height="2" fill="#ffffff"/>
        <rect x="1" y="12" width="3" height="2" fill="#00f5ff"/>
        <rect x="12" y="12" width="3" height="2" fill="#ff3d7f"/>
        <rect x="5" y="12" width="6" height="2" fill="#ff3d7f"/>
        <rect x="7" y="14" width="2" height="2" fill="#ffffff"/>
      `,
    },
  ];

  const TIER_BY_ID = Object.fromEntries(TIERS.map((t) => [t.id, t]));

  let activeProfileId = '';
  let store = defaultStore();
  let modalOpen = false;
  let lastTriggerEl = null;

  function defaultStore() {
    return {
      campaignWins: 0,
      bossWins: 0,
      flawlessWins: 0,
      pvpWins: 0,
      pvpDraws: 0,
      losses: 0,
      lossStreak: 0,
      lossPenaltyPts: 0,
      maxRoomsCleared: 0,
      peakRankIdx: 0,
      lastDelta: 0,
      lastEventText: '',
    };
  }

  function esc(s) {
    return String(s ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function storageKey(profileId) {
    return `${RANK_STORAGE_PREFIX}:${encodeURIComponent(String(profileId || 'guest').trim().toLowerCase())}`;
  }

  function sanitizeStore(raw) {
    const base = defaultStore();
    if (!raw || typeof raw !== 'object') return base;
    base.campaignWins = Math.max(0, Math.round(Number(raw.campaignWins) || 0));
    base.bossWins = Math.max(0, Math.round(Number(raw.bossWins) || 0));
    base.flawlessWins = Math.max(0, Math.round(Number(raw.flawlessWins) || 0));
    base.pvpWins = Math.max(0, Math.round(Number(raw.pvpWins) || 0));
    base.pvpDraws = Math.max(0, Math.round(Number(raw.pvpDraws) || 0));
    base.losses = Math.max(0, Math.round(Number(raw.losses) || 0));
    base.lossStreak = Math.max(0, Math.round(Number(raw.lossStreak) || 0));
    base.lossPenaltyPts = Math.max(0, Math.min(4600, Math.round(Number(raw.lossPenaltyPts) || 0)));
    base.maxRoomsCleared = Math.max(0, Math.min(16, Math.round(Number(raw.maxRoomsCleared) || 0)));
    base.peakRankIdx = Math.max(0, Math.min(TIERS.length - 1, Math.round(Number(raw.peakRankIdx) || 0)));
    base.lastDelta = Math.round(Number(raw.lastDelta) || 0);
    base.lastEventText = typeof raw.lastEventText === 'string' ? raw.lastEventText.slice(0, 120) : '';
    return base;
  }

  function persistLocal() {
    if (!activeProfileId) return;
    try {
      localStorage.setItem(storageKey(activeProfileId), JSON.stringify(store));
    } catch {}
  }

  function readLiveMetrics() {
    let topicAttempted = 0;
    let topicCorrect = 0;
    try {
      const tracker = typeof global.getTopicProgressSnapshot === 'function'
        ? global.getTopicProgressSnapshot()
        : (typeof topicProgress !== 'undefined' ? topicProgress : null);
      if (tracker && typeof tracker === 'object') {
        for (const cat of Object.values(tracker)) {
          if (!cat || typeof cat !== 'object') continue;
          for (const t of Object.values(cat)) {
            topicAttempted += Number(t?.attempted || 0);
            topicCorrect += Number(t?.correct || 0);
          }
        }
      }
    } catch {}

    const runTotal = typeof stats !== 'undefined' ? Number(stats?.total || 0) : 0;
    const runCorrect = typeof stats !== 'undefined' ? Number(stats?.correct || 0) : 0;
    const achProg = typeof achievementProgress !== 'undefined' ? achievementProgress : {};
    const qLifetime = global.ByteboundQuests?.getState?.()?.lifetime || {};

    const totalAnswers = Math.max(topicAttempted, runTotal, Number(achProg.totalCorrect || 0));
    let totalCorrect = topicAttempted > 0 ? topicCorrect : runCorrect;
    if (totalAnswers === Number(achProg.totalCorrect || 0) && totalCorrect < totalAnswers && topicAttempted === 0 && runTotal === 0) {
      totalCorrect = totalAnswers;
    }
    totalCorrect = Math.min(totalAnswers, Math.max(0, totalCorrect));
    const accRatio = totalAnswers > 0 ? totalCorrect / totalAnswers : 0;
    const accuracyPct = totalAnswers > 0 ? Math.round(accRatio * 100) : 0;

    const currentCleared = typeof clearedRooms !== 'undefined' && clearedRooms?.size ? clearedRooms.size : 0;
    const questCleared = Array.isArray(qLifetime.roomsCleared) ? qLifetime.roomsCleared.length : 0;
    const roomsCleared = Math.max(0, Math.min(16, Math.max(store.maxRoomsCleared, currentCleared, questCleared)));

    const totalWins = Math.max(
      store.campaignWins + store.pvpWins,
      Number(achProg.kills || 0) + Number(achProg.pvpWins || 0)
    );
    const bossWins = Math.max(store.bossWins, Number(qLifetime.crolueKills || 0), Number(achProg.bosses || 0));
    const pvpWins = Math.max(store.pvpWins, Number(achProg.pvpWins || 0));
    const flawlessWins = Math.max(store.flawlessWins, Number(qLifetime.flawlessWins || 0));

    return {
      totalAnswers,
      totalCorrect,
      accRatio,
      accuracyPct,
      roomsCleared,
      campaignWins: Math.max(store.campaignWins, Number(achProg.kills || 0)),
      bossWins,
      pvpWins,
      flawlessWins,
      totalWins,
    };
  }

  function evaluateTierFromStats(netRP, metrics) {
    let idx = 0;
    for (let i = 0; i < TIERS.length; i++) {
      const t = TIERS[i];
      const rpOk = netRP >= t.minRP;
      const roomOk = metrics.roomsCleared >= t.minRooms;
      const accOk = t.minAcc === 0 || (metrics.totalAnswers >= 5 && metrics.accuracyPct >= t.minAcc);
      const winsOk = metrics.totalWins >= t.minWins;
      if (rpOk && roomOk && accOk && winsOk) {
        idx = i;
      }
    }
    return idx;
  }

  function computeState() {
    const m = readLiveMetrics();
    const accWeight = m.totalAnswers > 0 ? Math.min(1, m.totalAnswers / 40) : 0;
    const accRP = Math.round(1800 * Math.pow(m.accRatio, 1.85) * accWeight);
    const campRP = Math.round(1400 * Math.pow(m.roomsCleared / 16, 1.35));
    const winWeight = m.campaignWins + m.bossWins * 2 + m.pvpWins * 2.5 + m.flawlessWins * 0.75;
    const winRP = Math.round(1600 * Math.min(1, Math.pow(winWeight / 130, 0.88)));
    const grossRP = accRP + campRP + winRP;
    const netRP = Math.max(0, Math.min(4600, grossRP - store.lossPenaltyPts));

    const currentIdx = evaluateTierFromStats(netRP, m);
    if (currentIdx > store.peakRankIdx) {
      store.peakRankIdx = currentIdx;
    }

    const tier = TIERS[currentIdx];
    const nextTier = currentIdx < TIERS.length - 1 ? TIERS[currentIdx + 1] : null;

    let segmentPct = 100;
    const blockers = [];
    if (nextTier) {
      const span = Math.max(1, nextTier.minRP - tier.minRP);
      const rawPct = Math.max(0, Math.min(100, Math.round(((netRP - tier.minRP) / span) * 100)));
      if (m.roomsCleared < nextTier.minRooms) blockers.push(`Rooms ${m.roomsCleared}/${nextTier.minRooms}`);
      if (m.totalAnswers < 5 || m.accuracyPct < nextTier.minAcc) blockers.push(`Acc ${m.accuracyPct}%/${nextTier.minAcc}%`);
      if (m.totalWins < nextTier.minWins) blockers.push(`Wins ${m.totalWins}/${nextTier.minWins}`);
      // If RP meets/exceeds next threshold but hard gate blocks promotion, hold marker near top of segment (92%)
      segmentPct = blockers.length > 0 && netRP >= nextTier.minRP ? 92 : rawPct;
    }

    const nextCampaignLoss = Math.round(35 * tier.lossMult * (1 + 0.25 * Math.min(4, store.lossStreak)));
    const nextPvpLoss = Math.round(55 * tier.lossMult * (1 + 0.25 * Math.min(4, store.lossStreak)));

    return {
      tier,
      nextTier,
      currentIdx,
      metrics: m,
      accRP,
      campRP,
      winRP,
      grossRP,
      penaltyPts: store.lossPenaltyPts,
      netRP,
      segmentPct,
      blockers,
      losses: store.losses,
      lossStreak: store.lossStreak,
      lastDelta: store.lastDelta,
      lastEventText: store.lastEventText,
      nextCampaignLoss,
      nextPvpLoss,
      peakTier: TIERS[store.peakRankIdx] || tier,
    };
  }

  function renderRankSvg(tierOrId, size = 28, extraClass = '') {
    const t = typeof tierOrId === 'object' && tierOrId ? tierOrId : (TIER_BY_ID[tierOrId] || TIERS[0]);
    const cls = extraClass ? `rank-emblem-svg ${extraClass}` : 'rank-emblem-svg';
    return `<svg class="${cls}" width="${size}" height="${size}" viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true">${t.svg()}</svg>`;
  }

  const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
  const RANK_REGISTRY_KEY = 'bytebound-player-ranks-v1';
  let inspectedIdx = null;

  function readRankRegistry() {
    try {
      const parsed = JSON.parse(localStorage.getItem(RANK_REGISTRY_KEY) || '{}');
      return parsed && typeof parsed === 'object' ? parsed : {};
    } catch {
      return {};
    }
  }

  function syncPlayerRankRegistry(rankId = '') {
    const key = String(activeProfileId || '').trim().toLowerCase();
    if (!key) return;
    const clean = String(rankId || '').trim().toLowerCase();
    if (!TIER_BY_ID[clean]) return;
    try {
      const map = readRankRegistry();
      if (map[key] !== clean) {
        map[key] = clean;
        localStorage.setItem(RANK_REGISTRY_KEY, JSON.stringify(map));
      }
    } catch {}
  }

  function rememberPlayerRank(playerName, rankId) {
    const key = String(playerName || '').trim().toLowerCase();
    const clean = String(rankId || '').trim().toLowerCase();
    if (!key || !TIER_BY_ID[clean]) return;
    try {
      const map = readRankRegistry();
      if (map[key] !== clean) {
        map[key] = clean;
        localStorage.setItem(RANK_REGISTRY_KEY, JSON.stringify(map));
      }
    } catch {}
  }

  function getCurrentRankId() {
    return computeState().tier.id;
  }

  function getPlayerRankId(playerName) {
    const key = String(playerName || '').trim().toLowerCase();
    if (!key) return '';
    if (activeProfileId && key === activeProfileId) {
      return computeState().tier.id;
    }
    const map = readRankRegistry();
    const id = String(map[key] || '').trim().toLowerCase();
    return TIER_BY_ID[id] ? id : '';
  }

  function renderRankBadgeHtml(rankId, { compact = true, showTier = false } = {}) {
    const t = TIER_BY_ID[String(rankId || '').trim().toLowerCase()];
    if (!t) return '';
    return `<span class="rank-inline-badge${compact ? ' is-compact' : ''}${t.id === 'singularity' ? ' is-singularity' : ''}" data-rank-badge="${esc(t.id)}" style="--badge-rank-color:${t.color};--badge-rank-glow:${t.glow};" title="${esc(`${t.name} — ${t.desc}`)}">${renderRankSvg(t, compact ? 15 : 19, 'rank-inline-svg')}<span>${showTier ? `TIER ${ROMAN[t.index] || t.index + 1} · ` : ''}${esc(t.name)}</span></span>`;
  }

  function syncHubCard() {
    const state = computeState();
    const { tier, segmentPct } = state;
    syncPlayerRankRegistry(tier.id);
    if (global.mpUI?.syncExternalRank) {
      global.mpUI.syncExternalRank(tier.id, { silentBroadcast: true });
    }

    const btn = document.getElementById('rankInsightButton');
    if (btn) {
      btn.dataset.rankId = tier.id;
      btn.style.setProperty('--rank-color', tier.color);
      btn.style.setProperty('--rank-glow', tier.glow);
      if (tier.secondaryColor) btn.style.setProperty('--rank-color-2', tier.secondaryColor);
      else btn.style.removeProperty('--rank-color-2');

      const iconEl = document.getElementById('rankInsightIcon');
      const tagEl = document.getElementById('rankInsightTierTag');
      const nameEl = document.getElementById('rankInsightName');
      const fillEl = document.getElementById('rankInsightBarFill');
      const subEl = document.getElementById('rankInsightSub');

      if (iconEl) iconEl.innerHTML = renderRankSvg(tier, 34);
      if (tagEl) tagEl.textContent = `TIER ${ROMAN[tier.index] || tier.index + 1}`;
      if (nameEl) nameEl.textContent = tier.name.toUpperCase();
      if (fillEl) fillEl.style.width = `${segmentPct}%`;
      if (subEl) subEl.textContent = tier.desc;
    }
    if (modalOpen) renderModal();
    if (typeof global.syncLeaderboardPlayerCosmetics === 'function') {
      global.syncLeaderboardPlayerCosmetics({ rerender: false });
    }
  }

  function pushCloudRank() {
    if (typeof global.pushUserProfileToSupabase === 'function') {
      Promise.resolve(global.pushUserProfileToSupabase()).catch(() => {});
    }
  }

  function onCampaignWin({ isBoss = false, isFinal = false, flawless = false, roomLevel = 1, clearedRooms: clearedSet = null } = {}) {
    const before = computeState();
    store.campaignWins += 1;
    if (isBoss || isFinal) store.bossWins += 1;
    if (flawless) store.flawlessWins += 1;
    const setSize = clearedSet?.size ? clearedSet.size : 0;
    store.maxRoomsCleared = Math.max(store.maxRoomsCleared, Math.min(16, Math.max(Number(roomLevel) || 0, setSize)));
    store.lossStreak = 0;

    // Modest penalty recovery on decisive wins
    const recover = (isBoss || flawless) ? 22 : 12;
    if (store.lossPenaltyPts > 0) {
      store.lossPenaltyPts = Math.max(0, store.lossPenaltyPts - recover);
    }

    const after = computeState();
    const delta = after.netRP - before.netRP;
    store.lastDelta = delta;
    store.lastEventText = `${isFinal ? 'Citadel Cleared' : (isBoss ? 'Boss Defeated' : 'Battle Won')} (+${Math.max(0, delta)} RP)`;
    persistLocal();
    syncHubCard();
    if (global.mpUI?.syncExternalRank) {
      global.mpUI.syncExternalRank(after.tier.id);
    }
    pushCloudRank();
    return after;
  }

  function onCampaignLoss({ roomLevel = 1 } = {}) {
    const before = computeState();
    const rankMult = before.tier.lossMult;
    store.losses += 1;
    store.lossStreak += 1;
    const streakMult = 1 + 0.25 * Math.min(4, store.lossStreak - 1);
    const penalty = Math.max(6, Math.round(35 * rankMult * streakMult));
    store.lossPenaltyPts = Math.min(4600, store.lossPenaltyPts + penalty);
    if (roomLevel > 1) {
      store.maxRoomsCleared = Math.max(store.maxRoomsCleared, Math.min(16, (Number(roomLevel) || 1) - 1));
    }

    const after = computeState();
    const demoted = after.currentIdx < before.currentIdx;
    store.lastDelta = -penalty;
    store.lastEventText = demoted
      ? `DEFEAT at ${before.tier.name} (-${penalty} RP · Demoted to ${after.tier.name}!)`
      : `DEFEAT Penalty: -${penalty} RP (${rankMult.toFixed(2)}× tier penalty)`;
    persistLocal();
    syncHubCard();
    if (global.mpUI?.syncExternalRank) {
      global.mpUI.syncExternalRank(after.tier.id);
    }
    pushCloudRank();
    return { penalty, demoted, before, after };
  }

  function onPvpMatchFinished({ outcome = 'lost' } = {}) {
    if (outcome === 'draw') {
      store.pvpDraws += 1;
      store.lastDelta = 0;
      store.lastEventText = '1v1 Arena Draw (0 RP change)';
      persistLocal();
      syncHubCard();
      return computeState();
    }
    if (outcome === 'won') {
      const before = computeState();
      store.pvpWins += 1;
      store.lossStreak = 0;
      if (store.lossPenaltyPts > 0) {
        store.lossPenaltyPts = Math.max(0, store.lossPenaltyPts - 25);
      }
      const after = computeState();
      const delta = after.netRP - before.netRP;
      store.lastDelta = delta;
      store.lastEventText = `1v1 Arena Victory (+${Math.max(0, delta)} RP)`;
      persistLocal();
      syncHubCard();
      if (global.mpUI?.syncExternalRank) {
        global.mpUI.syncExternalRank(after.tier.id);
      }
      pushCloudRank();
      return after;
    }

    // 1v1 Arena loss is even more unforgiving at high tiers
    const before = computeState();
    const rankMult = before.tier.lossMult;
    store.losses += 1;
    store.lossStreak += 1;
    const streakMult = 1 + 0.25 * Math.min(4, store.lossStreak - 1);
    const penalty = Math.max(10, Math.round(55 * rankMult * streakMult));
    store.lossPenaltyPts = Math.min(4600, store.lossPenaltyPts + penalty);

    const after = computeState();
    const demoted = after.currentIdx < before.currentIdx;
    store.lastDelta = -penalty;
    store.lastEventText = demoted
      ? `1v1 LOSS at ${before.tier.name} (-${penalty} RP · Demoted to ${after.tier.name}!)`
      : `1v1 LOSS Penalty: -${penalty} RP (${rankMult.toFixed(2)}× tier penalty)`;
    persistLocal();
    syncHubCard();
    if (global.mpUI?.syncExternalRank) {
      global.mpUI.syncExternalRank(after.tier.id);
    }
    pushCloudRank();
    return { penalty, demoted, before, after };
  }

  function getModalAccentTarget(modal) {
    return modal?.querySelector('.rank-modal-shell') || modal;
  }

  function setModalAccent(tier) {
    const modal = document.getElementById('rankLadderModal');
    const accentTarget = getModalAccentTarget(modal);
    if (!accentTarget || !tier) return;
    accentTarget.style.setProperty('--active-rank-color', tier.color);
    accentTarget.style.setProperty('--active-rank-glow', tier.glow);
    if (tier.secondaryColor) accentTarget.style.setProperty('--active-rank-secondary', tier.secondaryColor);
    else accentTarget.style.removeProperty('--active-rank-secondary');
  }

  function restoreModalAccent() {
    const currentIdx = Number.isInteger(inspectedIdx) && inspectedIdx >= 0 && inspectedIdx < TIERS.length
      ? inspectedIdx
      : computeState().currentIdx;
    setModalAccent(TIERS[currentIdx]);
  }

  function centerNodeInViewport(targetIdx, smooth = false) {
    const viewport = document.getElementById('rankTrackViewport');
    if (!viewport) return;
    const node = viewport.querySelector(`.rank-node[data-rank-node-idx="${targetIdx}"]`);
    if (!node) return;
    const targetLeft = Math.max(0, node.offsetLeft + node.offsetWidth / 2 - viewport.clientWidth / 2);
    const reduceMotion = document.body?.classList?.contains('reduce-motion');
    if (smooth && !reduceMotion && typeof viewport.scrollTo === 'function') {
      viewport.scrollTo({ left: targetLeft, behavior: 'smooth' });
    } else {
      viewport.scrollLeft = targetLeft;
    }
  }

  function renderModal() {
    const modal = document.getElementById('rankLadderModal');
    if (!modal) return;
    const state = computeState();
    const { currentIdx, segmentPct } = state;

    if (inspectedIdx === null || inspectedIdx < 0 || inspectedIdx >= TIERS.length) {
      inspectedIdx = currentIdx;
    }

    const activeIdx = inspectedIdx;
    const activeTier = TIERS[activeIdx] || state.tier;
    const activeStatus =
      activeIdx === currentIdx ? 'CURRENT RANK' : (activeIdx < currentIdx ? 'CLEARED' : 'LOCKED');
    const activeStatusCls =
      activeIdx === currentIdx ? 'is-current' : (activeIdx < currentIdx ? 'is-passed' : 'is-locked');

    modal.dataset.activeRank = activeTier.id;
    setModalAccent(activeTier);

    const snapBtn = document.getElementById('rankSnapCurrentBtn');
    if (snapBtn) {
      snapBtn.hidden = activeIdx === currentIdx;
    }

    const spotlightEl = document.getElementById('rankSpotlight');
    if (spotlightEl) {
      spotlightEl.style.setProperty('--spotlight-rank-color', activeTier.color);
      spotlightEl.style.setProperty('--spotlight-rank-glow', activeTier.glow);
      spotlightEl.innerHTML = `
        <div class="rank-spotlight-crest${activeTier.id === 'singularity' ? ' is-singularity' : ''}">
          ${renderRankSvg(activeTier, 54)}
        </div>
        <div class="rank-spotlight-copy">
          <div class="rank-spotlight-meta">
            <span class="rank-spotlight-tier">TIER ${ROMAN[activeIdx] || activeIdx + 1} OF XI</span>
            <span class="rank-spotlight-status ${activeStatusCls}">${activeStatus}</span>
          </div>
          <h3>${esc(activeTier.name)}</h3>
          <p>${esc(activeTier.desc)}</p>
        </div>
      `;
    }

    const viewport = document.getElementById('rankTrackViewport');
    const prevScroll = viewport ? viewport.scrollLeft : 0;
    const stageEl = document.getElementById('rankTrackStage');
    if (stageEl) {
      stageEl.innerHTML = TIERS.map((t, idx) => {
        const isCurrent = idx === currentIdx;
        const isPassed = idx < currentIdx;
        const isInspected = idx === activeIdx;
        const nodeStateCls = isCurrent ? 'is-current' : (isPassed ? 'is-passed' : 'is-locked');
        const showNodeYou = isCurrent && (segmentPct <= 4 || idx === TIERS.length - 1);
        const hasNext = idx < TIERS.length - 1;
        const nextTierObj = hasNext ? TIERS[idx + 1] : null;
        const lineFill = isPassed ? 100 : (isCurrent ? segmentPct : 0);
        const showLineMarker = isCurrent && hasNext && segmentPct > 4;
        const markerLeft = Math.min(96, Math.max(8, segmentPct));

        return `
          <button
            type="button"
            class="rank-node ${nodeStateCls}${isInspected ? ' is-inspected' : ''}${t.id === 'singularity' ? ' is-singularity' : ''}"
            data-rank-node="${esc(t.id)}"
            data-rank-node-idx="${idx}"
            aria-label="${esc(`Tier ${ROMAN[idx] || idx + 1} ${t.name}`)}"
            aria-pressed="${isInspected ? 'true' : 'false'}"
            style="--node-color:${t.color};--node-glow:${t.glow};"
          >
            ${showNodeYou ? '<span class="rank-node-you">YOU</span>' : ''}
            <span class="rank-node-emblem">${renderRankSvg(t, 40)}</span>
            <span class="rank-node-tier">TIER ${ROMAN[idx] || idx + 1}</span>
            <span class="rank-node-name">${esc(t.name)}</span>
          </button>
          ${hasNext ? `
            <div class="rank-connector" aria-hidden="true" style="--from-color:${t.color};--to-color:${nextTierObj.color};">
              <div class="rank-connector-fill" style="width:${lineFill}%;"></div>
              ${showLineMarker ? `<span class="rank-line-marker" style="left:${markerLeft}%;"><span>YOU</span></span>` : ''}
            </div>
          ` : ''}
        `;
      }).join('');
    }
    if (viewport && prevScroll > 0) {
      viewport.scrollLeft = prevScroll;
    }
  }

  function openModal(triggerEl = null) {
    const modal = document.getElementById('rankLadderModal');
    if (!modal) return;
    lastTriggerEl = triggerEl || document.activeElement;
    const state = computeState();
    inspectedIdx = state.currentIdx;
    modalOpen = true;
    renderModal();
    modal.hidden = false;
    modal.setAttribute('aria-hidden', 'false');
    global.requestAnimationFrame(() => centerNodeInViewport(state.currentIdx, false));
    document.getElementById('closeRankLadderBtn')?.focus();
  }

  function closeModal({ restoreFocus = true } = {}) {
    const modal = document.getElementById('rankLadderModal');
    if (!modal) return;
    const wasOpen = modalOpen || !modal.hidden;
    modalOpen = false;
    inspectedIdx = null;
    modal.hidden = true;
    modal.setAttribute('aria-hidden', 'true');
    if (wasOpen && restoreFocus && lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
      try { lastTriggerEl.focus(); } catch {}
    }
    lastTriggerEl = null;
  }

  function selectProfile(profileId, cloudReview = null) {
    activeProfileId = String(profileId || '').trim().toLowerCase();
    store = defaultStore();
    inspectedIdx = null;
    if (activeProfileId) {
      try {
        const raw = JSON.parse(localStorage.getItem(storageKey(activeProfileId)) || 'null');
        if (raw && typeof raw === 'object') store = sanitizeStore(raw);
      } catch {}
    }
    if (cloudReview?.playerRank) {
      mergeCloudRank(cloudReview, { skipSync: true });
    }
    persistLocal();
    syncHubCard();
  }

  function mergeCloudRank(cloudReview, { skipSync = false } = {}) {
    const src = cloudReview?.playerRank;
    if (!src || typeof src !== 'object') return false;
    const clean = sanitizeStore(src);
    let changed = false;
    for (const key of ['campaignWins', 'bossWins', 'flawlessWins', 'pvpWins', 'pvpDraws', 'losses', 'maxRoomsCleared', 'peakRankIdx']) {
      if (clean[key] > store[key]) {
        store[key] = clean[key];
        changed = true;
      }
    }
    if (clean.lossPenaltyPts > store.lossPenaltyPts && clean.losses >= store.losses) {
      store.lossPenaltyPts = clean.lossPenaltyPts;
      store.lossStreak = clean.lossStreak;
      changed = true;
    }
    if (changed) {
      persistLocal();
      if (!skipSync) syncHubCard();
    }
    return changed;
  }

  function resetProfile() {
    const prevKey = activeProfileId;
    store = defaultStore();
    inspectedIdx = null;
    if (prevKey) {
      try { localStorage.removeItem(storageKey(prevKey)); } catch {}
      try {
        const map = readRankRegistry();
        if (map[prevKey]) {
          delete map[prevKey];
          localStorage.setItem(RANK_REGISTRY_KEY, JSON.stringify(map));
        }
      } catch {}
    }
    syncHubCard();
  }

  function bindEvents() {
    const insightBtn = document.getElementById('rankInsightButton');
    const modal = document.getElementById('rankLadderModal');
    const closeBtn = document.getElementById('closeRankLadderBtn');
    const snapBtn = document.getElementById('rankSnapCurrentBtn');
    const leftBtn = document.getElementById('rankScrollLeftBtn');
    const rightBtn = document.getElementById('rankScrollRightBtn');
    const viewport = document.getElementById('rankTrackViewport');
    const stage = document.getElementById('rankTrackStage');

    insightBtn?.addEventListener('click', () => {
      if (typeof global.hideUiHoverBubble === 'function') global.hideUiHoverBubble();
      openModal(insightBtn);
    });
    closeBtn?.addEventListener('click', () => closeModal());
    modal?.addEventListener('click', (event) => {
      if (event.target === modal) closeModal();
    });

    snapBtn?.addEventListener('click', () => {
      const { currentIdx } = computeState();
      inspectedIdx = currentIdx;
      renderModal();
      global.requestAnimationFrame(() => centerNodeInViewport(currentIdx, true));
    });

    const scrollByStep = (delta) => {
      if (!viewport) return;
      const reduceMotion = document.body?.classList?.contains('reduce-motion');
      if (!reduceMotion && typeof viewport.scrollBy === 'function') {
        viewport.scrollBy({ left: delta, behavior: 'smooth' });
      } else {
        viewport.scrollLeft += delta;
      }
    };

    leftBtn?.addEventListener('click', () => scrollByStep(-260));
    rightBtn?.addEventListener('click', () => scrollByStep(260));

    let dragged = false;
    let dragStartX = 0;
    let dragStartScroll = 0;
    let pointerDown = false;

    viewport?.addEventListener('pointerdown', (event) => {
      if (event.button !== 0) return;
      pointerDown = true;
      dragged = false;
      dragStartX = event.clientX;
      dragStartScroll = viewport.scrollLeft;
    });

    global.addEventListener('pointermove', (event) => {
      if (!pointerDown || !viewport) return;
      const dx = event.clientX - dragStartX;
      if (Math.abs(dx) > 6) {
        dragged = true;
        viewport.classList.add('is-dragging');
      }
      if (dragged) {
        viewport.scrollLeft = dragStartScroll - dx;
      }
    });

    const stopDrag = () => {
      if (!pointerDown) return;
      pointerDown = false;
      viewport?.classList.remove('is-dragging');
      if (dragged) {
        setTimeout(() => { dragged = false; }, 0);
      }
    };
    global.addEventListener('pointerup', stopDrag);
    global.addEventListener('pointercancel', stopDrag);

    viewport?.addEventListener('wheel', (event) => {
      if (Math.abs(event.deltaY) > Math.abs(event.deltaX)) {
        viewport.scrollLeft += event.deltaY;
        event.preventDefault();
      }
    }, { passive: false });

    stage?.addEventListener('pointerover', (event) => {
      const node = event.target?.closest?.('.rank-node');
      if (!node || !stage.contains(node)) return;
      const idx = Number(node.dataset.rankNodeIdx);
      if (Number.isInteger(idx) && idx >= 0 && idx < TIERS.length) {
        setModalAccent(TIERS[idx]);
      }
    });

    stage?.addEventListener('pointerout', (event) => {
      const node = event.target?.closest?.('.rank-node');
      if (!node || !stage.contains(node) || node.contains(event.relatedTarget)) return;
      restoreModalAccent();
    });

    stage?.addEventListener('click', (event) => {
      if (dragged) return;
      const node = event.target?.closest?.('.rank-node');
      if (!node) return;
      const idx = Number(node.dataset.rankNodeIdx);
      if (!Number.isInteger(idx) || idx < 0 || idx >= TIERS.length) return;
      inspectedIdx = idx;
      renderModal();
      global.requestAnimationFrame(() => centerNodeInViewport(idx, true));
    });

    global.addEventListener('keydown', (event) => {
      if (!modalOpen) return;
      if (event.key === 'Escape') {
        event.preventDefault();
        closeModal();
        return;
      }
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        event.preventDefault();
        const baseIdx = Number.isInteger(inspectedIdx) ? inspectedIdx : computeState().currentIdx;
        const nextIdx = Math.max(0, Math.min(TIERS.length - 1, baseIdx + (event.key === 'ArrowRight' ? 1 : -1)));
        if (nextIdx !== baseIdx) {
          inspectedIdx = nextIdx;
          renderModal();
          global.requestAnimationFrame(() => centerNodeInViewport(nextIdx, true));
        }
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      bindEvents();
      syncHubCard();
    });
  } else {
    bindEvents();
    syncHubCard();
  }

  global.ByteboundRank = {
    TIERS,
    TIER_BY_ID,
    ROMAN,
    computeState,
    getCurrentRankId,
    getPlayerRankId,
    rememberPlayerRank,
    renderRankSvg,
    renderRankBadgeHtml,
    syncHubCard,
    openModal,
    closeModal,
    isOpen: () => modalOpen,
    selectProfile,
    mergeCloudRank,
    getCloudSnapshot: () => ({ ...store }),
    resetProfile,
    onCampaignWin,
    onCampaignLoss,
    onPvpMatchFinished,
  };
})(window);

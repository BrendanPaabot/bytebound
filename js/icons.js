// General Player Profile Panel: 10 Starter Pixel Icons + 6 Condition-Locked Unique Prestige Icons + 13 Prestige Titles
// Shared across the Top-Right Unified Player Badge (Icon + Username + Title), 1v1 Multiplayer Arena, and Cloud Profile Sync.
(function (global) {
  const ICON_CATALOG = [
    // =========================================================================
    // 10 DISTINCT STARTER ICONS (Unlocked Immediately)
    // =========================================================================
    {
      id: 'cpu',
      name: 'Silicon Architect',
      shortLabel: 'CPU Core',
      category: 'starter',
      rarity: 'starter',
      rarityLabel: 'Starter',
      themeClass: 'pi-starter',
      tagline: 'Precision microchip forged for systems thinkers.',
      colors: { bg: '#141c1f', frame: '#f2bb61', light: '#ffe3a8', core: '#6fe3e8', dark: '#202b2f', accent: '#c98a2e' },
      svg: (c) => `
        <rect width="12" height="12" fill="${c.bg}"/>
        <rect x="3" y="0" width="1" height="2" fill="${c.frame}"/>
        <rect x="6" y="0" width="1" height="2" fill="${c.frame}"/>
        <rect x="8" y="0" width="1" height="2" fill="${c.frame}"/>
        <rect x="3" y="10" width="1" height="2" fill="${c.frame}"/>
        <rect x="6" y="10" width="1" height="2" fill="${c.frame}"/>
        <rect x="8" y="10" width="1" height="2" fill="${c.frame}"/>
        <rect x="0" y="3" width="2" height="1" fill="${c.frame}"/>
        <rect x="0" y="6" width="2" height="1" fill="${c.frame}"/>
        <rect x="0" y="8" width="2" height="1" fill="${c.frame}"/>
        <rect x="10" y="3" width="2" height="1" fill="${c.frame}"/>
        <rect x="10" y="6" width="2" height="1" fill="${c.frame}"/>
        <rect x="10" y="8" width="2" height="1" fill="${c.frame}"/>
        <rect x="2" y="2" width="8" height="8" fill="${c.frame}"/>
        <rect x="3" y="3" width="6" height="6" fill="${c.dark}"/>
        <rect x="4" y="4" width="4" height="4" fill="${c.core}"/>
        <rect x="5" y="5" width="2" height="2" fill="${c.light}"/>
      `,
    },
    {
      id: 'terminal',
      name: 'Root SysAdmin',
      shortLabel: 'Terminal',
      category: 'starter',
      rarity: 'starter',
      rarityLabel: 'Starter',
      themeClass: 'pi-starter',
      tagline: 'Command-line veteran living inside the shell.',
      colors: { bg: '#0e1915', frame: '#5fd48d', light: '#c7ffe0', core: '#2b6b49', dark: '#09120f', accent: '#f2bb61' },
      svg: (c) => `
        <rect width="12" height="12" fill="${c.bg}"/>
        <rect x="1" y="1" width="10" height="10" fill="${c.frame}"/>
        <rect x="2" y="2" width="8" height="1" fill="${c.core}"/>
        <rect x="2" y="2" width="1" height="1" fill="#ff736a"/>
        <rect x="4" y="2" width="1" height="1" fill="${c.accent}"/>
        <rect x="2" y="3" width="8" height="7" fill="${c.dark}"/>
        <rect x="3" y="4" width="1" height="1" fill="${c.light}"/>
        <rect x="4" y="5" width="1" height="1" fill="${c.light}"/>
        <rect x="5" y="6" width="1" height="1" fill="${c.light}"/>
        <rect x="4" y="7" width="1" height="1" fill="${c.light}"/>
        <rect x="3" y="8" width="1" height="1" fill="${c.light}"/>
        <rect x="6" y="8" width="3" height="1" fill="${c.frame}"/>
      `,
    },
    {
      id: 'shield',
      name: 'SecOps Firewall',
      shortLabel: 'Firewall',
      category: 'starter',
      rarity: 'starter',
      rarityLabel: 'Starter',
      themeClass: 'pi-starter',
      tagline: 'Zero-trust guardian blocking every intrusion.',
      colors: { bg: '#0f1b24', frame: '#59d7f0', light: '#e8fcff', core: '#f2bb61', dark: '#173142', accent: '#2c6c8c' },
      svg: (c) => `
        <rect width="12" height="12" fill="${c.bg}"/>
        <rect x="2" y="1" width="8" height="2" fill="${c.frame}"/>
        <rect x="1" y="2" width="10" height="4" fill="${c.frame}"/>
        <rect x="2" y="6" width="8" height="2" fill="${c.frame}"/>
        <rect x="3" y="8" width="6" height="2" fill="${c.frame}"/>
        <rect x="5" y="10" width="2" height="1" fill="${c.light}"/>
        <rect x="2" y="3" width="8" height="3" fill="${c.dark}"/>
        <rect x="3" y="6" width="6" height="2" fill="${c.dark}"/>
        <rect x="4" y="8" width="4" height="1" fill="${c.dark}"/>
        <rect x="5" y="3" width="2" height="5" fill="${c.core}"/>
        <rect x="4" y="4" width="4" height="2" fill="${c.core}"/>
        <rect x="5" y="4" width="1" height="1" fill="${c.light}"/>
      `,
    },
    {
      id: 'database',
      name: 'Cloud DBA',
      shortLabel: 'Server Rack',
      category: 'starter',
      rarity: 'starter',
      rarityLabel: 'Starter',
      themeClass: 'pi-starter',
      tagline: 'Keeper of high-availability clusters and clean schemas.',
      colors: { bg: '#1d1215', frame: '#e8706a', light: '#ffd485', core: '#6de39b', dark: '#2f191e', accent: '#8c3b3d' },
      svg: (c) => `
        <rect width="12" height="12" fill="${c.bg}"/>
        <rect x="2" y="1" width="8" height="2" fill="${c.frame}"/>
        <rect x="2" y="3" width="8" height="1" fill="${c.dark}"/>
        <rect x="3" y="2" width="3" height="1" fill="${c.accent}"/>
        <rect x="8" y="1" width="1" height="1" fill="${c.core}"/>
        <rect x="2" y="4" width="8" height="2" fill="${c.frame}"/>
        <rect x="2" y="6" width="8" height="1" fill="${c.dark}"/>
        <rect x="3" y="5" width="3" height="1" fill="${c.accent}"/>
        <rect x="8" y="4" width="1" height="1" fill="${c.light}"/>
        <rect x="2" y="7" width="8" height="2" fill="${c.frame}"/>
        <rect x="2" y="9" width="8" height="2" fill="${c.dark}"/>
        <rect x="3" y="8" width="3" height="1" fill="${c.accent}"/>
        <rect x="8" y="7" width="1" height="1" fill="${c.core}"/>
        <rect x="4" y="10" width="4" height="1" fill="${c.frame}"/>
      `,
    },
    {
      id: 'knight',
      name: 'Bytebound Knight',
      shortLabel: 'Knight Helm',
      category: 'starter',
      rarity: 'starter',
      rarityLabel: 'Starter',
      themeClass: 'pi-starter',
      tagline: 'Classic citadel adventurer armed with steel and grit.',
      colors: { bg: '#161b22', frame: '#b9c6d4', light: '#eef6ff', core: '#f2bb61', dark: '#27313d', accent: '#6fe3e8' },
      svg: (c) => `
        <rect width="12" height="12" fill="${c.bg}"/>
        <rect x="5" y="0" width="2" height="2" fill="${c.core}"/>
        <rect x="4" y="1" width="4" height="1" fill="${c.core}"/>
        <rect x="3" y="2" width="6" height="2" fill="${c.frame}"/>
        <rect x="2" y="4" width="8" height="5" fill="${c.frame}"/>
        <rect x="3" y="9" width="6" height="2" fill="${c.frame}"/>
        <rect x="3" y="3" width="2" height="1" fill="${c.light}"/>
        <rect x="3" y="5" width="6" height="2" fill="${c.dark}"/>
        <rect x="4" y="5" width="1" height="1" fill="${c.accent}"/>
        <rect x="7" y="5" width="1" height="1" fill="${c.accent}"/>
        <rect x="5" y="7" width="2" height="3" fill="${c.dark}"/>
        <rect x="4" y="8" width="1" height="1" fill="${c.dark}"/>
        <rect x="7" y="8" width="1" height="1" fill="${c.dark}"/>
      `,
    },
    {
      id: 'sword',
      name: 'Logic Blade',
      shortLabel: 'Energy Blade',
      category: 'starter',
      rarity: 'starter',
      rarityLabel: 'Starter',
      themeClass: 'pi-starter',
      tagline: 'Cuts cleanly through syntax bugs and boss armor.',
      colors: { bg: '#121923', frame: '#72ecff', light: '#ffffff', core: '#f2bb61', dark: '#276787', accent: '#e85d68' },
      svg: (c) => `
        <rect width="12" height="12" fill="${c.bg}"/>
        <rect x="9" y="1" width="2" height="2" fill="${c.light}"/>
        <rect x="8" y="2" width="2" height="2" fill="${c.frame}"/>
        <rect x="7" y="3" width="2" height="2" fill="${c.frame}"/>
        <rect x="6" y="4" width="2" height="2" fill="${c.frame}"/>
        <rect x="5" y="5" width="2" height="2" fill="${c.frame}"/>
        <rect x="8" y="3" width="1" height="1" fill="${c.light}"/>
        <rect x="6" y="5" width="1" height="1" fill="${c.light}"/>
        <rect x="3" y="5" width="2" height="1" fill="${c.core}"/>
        <rect x="4" y="6" width="2" height="2" fill="${c.core}"/>
        <rect x="6" y="7" width="1" height="2" fill="${c.core}"/>
        <rect x="3" y="8" width="2" height="1" fill="${c.dark}"/>
        <rect x="2" y="9" width="2" height="1" fill="${c.dark}"/>
        <rect x="1" y="9" width="2" height="2" fill="${c.accent}"/>
      `,
    },
    {
      id: 'router',
      name: 'Net Runner',
      shortLabel: 'Signal Node',
      category: 'starter',
      rarity: 'starter',
      rarityLabel: 'Starter',
      themeClass: 'pi-starter',
      tagline: 'Zero-latency packet routing across every subnet.',
      colors: { bg: '#101c1f', frame: '#4de1c4', light: '#d6fff7', core: '#f2bb61', dark: '#1c3338', accent: '#63b8ff' },
      svg: (c) => `
        <rect width="12" height="12" fill="${c.bg}"/>
        <rect x="3" y="1" width="6" height="1" fill="${c.accent}"/>
        <rect x="2" y="2" width="1" height="1" fill="${c.accent}"/>
        <rect x="9" y="2" width="1" height="1" fill="${c.accent}"/>
        <rect x="4" y="3" width="4" height="1" fill="${c.frame}"/>
        <rect x="3" y="4" width="1" height="3" fill="${c.light}"/>
        <rect x="8" y="4" width="1" height="3" fill="${c.light}"/>
        <rect x="1" y="7" width="10" height="4" fill="${c.frame}"/>
        <rect x="2" y="8" width="8" height="2" fill="${c.dark}"/>
        <rect x="3" y="8" width="1" height="1" fill="${c.core}"/>
        <rect x="5" y="8" width="1" height="1" fill="${c.light}"/>
        <rect x="7" y="8" width="2" height="1" fill="${c.accent}"/>
      `,
    },
    {
      id: 'bug',
      name: 'Debugger Bot',
      shortLabel: 'Cyber Bug',
      category: 'starter',
      rarity: 'starter',
      rarityLabel: 'Starter',
      themeClass: 'pi-starter',
      tagline: 'Tracks elusive edge cases and patches them on sight.',
      colors: { bg: '#131d12', frame: '#94eb59', light: '#e2ffbd', core: '#f2bb61', dark: '#21381b', accent: '#52b846' },
      svg: (c) => `
        <rect width="12" height="12" fill="${c.bg}"/>
        <rect x="3" y="1" width="1" height="2" fill="${c.light}"/>
        <rect x="8" y="1" width="1" height="2" fill="${c.light}"/>
        <rect x="4" y="2" width="4" height="2" fill="${c.accent}"/>
        <rect x="4" y="3" width="1" height="1" fill="${c.core}"/>
        <rect x="7" y="3" width="1" height="1" fill="${c.core}"/>
        <rect x="3" y="4" width="6" height="6" fill="${c.frame}"/>
        <rect x="4" y="10" width="4" height="1" fill="${c.accent}"/>
        <rect x="5" y="4" width="2" height="6" fill="${c.dark}"/>
        <rect x="4" y="5" width="1" height="1" fill="${c.light}"/>
        <rect x="7" y="7" width="1" height="1" fill="${c.light}"/>
        <rect x="1" y="5" width="2" height="1" fill="${c.frame}"/>
        <rect x="9" y="5" width="2" height="1" fill="${c.frame}"/>
        <rect x="1" y="8" width="2" height="1" fill="${c.frame}"/>
        <rect x="9" y="8" width="2" height="1" fill="${c.frame}"/>
      `,
    },
    {
      id: 'git',
      name: 'Merge Weaver',
      shortLabel: 'Branch Node',
      category: 'starter',
      rarity: 'starter',
      rarityLabel: 'Starter',
      themeClass: 'pi-starter',
      tagline: 'Clean commits, zero conflicts, unstoppable deploys.',
      colors: { bg: '#181326', frame: '#b98aff', light: '#efe3ff', core: '#f2bb61', dark: '#2c2247', accent: '#6fe3e8' },
      svg: (c) => `
        <rect width="12" height="12" fill="${c.bg}"/>
        <rect x="3" y="2" width="1" height="8" fill="${c.frame}"/>
        <rect x="4" y="6" width="3" height="1" fill="${c.accent}"/>
        <rect x="7" y="4" width="1" height="3" fill="${c.accent}"/>
        <rect x="2" y="1" width="3" height="3" fill="${c.core}"/>
        <rect x="3" y="2" width="1" height="1" fill="${c.light}"/>
        <rect x="6" y="2" width="3" height="3" fill="${c.accent}"/>
        <rect x="7" y="3" width="1" height="1" fill="${c.light}"/>
        <rect x="2" y="8" width="3" height="3" fill="${c.frame}"/>
        <rect x="3" y="9" width="1" height="1" fill="${c.light}"/>
      `,
    },
    {
      id: 'cloud',
      name: 'Cloud Ops',
      shortLabel: 'Cloud Uplink',
      category: 'starter',
      rarity: 'starter',
      rarityLabel: 'Starter',
      themeClass: 'pi-starter',
      tagline: 'Elastic uptime powered by pure distributed lightning.',
      colors: { bg: '#101b29', frame: '#7cc7ff', light: '#e8f6ff', core: '#ffd966', dark: '#2c5580', accent: '#4ea3f0' },
      svg: (c) => `
        <rect width="12" height="12" fill="${c.bg}"/>
        <rect x="4" y="2" width="4" height="2" fill="${c.light}"/>
        <rect x="2" y="3" width="7" height="3" fill="${c.frame}"/>
        <rect x="1" y="4" width="10" height="3" fill="${c.frame}"/>
        <rect x="2" y="6" width="8" height="1" fill="${c.accent}"/>
        <rect x="6" y="6" width="2" height="1" fill="${c.core}"/>
        <rect x="5" y="7" width="2" height="1" fill="${c.core}"/>
        <rect x="4" y="8" width="3" height="1" fill="${c.core}"/>
        <rect x="5" y="9" width="2" height="1" fill="${c.core}"/>
        <rect x="4" y="10" width="2" height="1" fill="#fff6c7"/>
      `,
    },

    // =========================================================================
    // 6 SUPER UNIQUE UNLOCKABLE PRESTIGE ICONS (Condition-Locked Like Titles)
    // Unified Rarity Colors: Rare (#38d9a9), Epic (#b975ff), Legendary (#ff9c38), Mythic (#ff3d7f)
    // =========================================================================
    {
      id: 'codex_owl',
      name: 'Grand Archivist',
      shortLabel: 'Sage Owl',
      category: 'unlockable',
      rarity: 'rare',
      rarityLabel: 'Rare',
      themeClass: 'pi-rare',
      tagline: 'Golden-eyed scholar watching over the CITCS archives.',
      requirement: 'Answer 10 IT questions correctly (or earn Bug Hunter / Scholar Prime).',
      colors: { bg: '#10211c', frame: '#38d9a9', light: '#fff2b0', core: '#f2bb61', dark: '#1a3b30', accent: '#c98a2e' },
      svg: (c) => `
        <rect width="12" height="12" fill="${c.bg}"/>
        <rect x="2" y="1" width="2" height="2" fill="${c.core}"/>
        <rect x="8" y="1" width="2" height="2" fill="${c.core}"/>
        <rect x="3" y="2" width="6" height="6" fill="${c.accent}"/>
        <rect x="2" y="4" width="8" height="4" fill="${c.core}"/>
        <rect x="3" y="3" width="2" height="2" fill="${c.light}"/>
        <rect x="7" y="3" width="2" height="2" fill="${c.light}"/>
        <rect x="4" y="4" width="1" height="1" fill="#111"/>
        <rect x="7" y="4" width="1" height="1" fill="#111"/>
        <rect x="5" y="5" width="2" height="1" fill="#ff9f43"/>
        <rect x="4" y="6" width="4" height="2" fill="${c.dark}"/>
        <rect x="2" y="8" width="8" height="3" fill="${c.frame}"/>
        <rect x="5" y="8" width="2" height="3" fill="${c.light}"/>
      `,
    },
    {
      id: 'arena_warlord',
      name: 'Arena Warlord',
      shortLabel: 'Duelist Visor',
      category: 'unlockable',
      rarity: 'epic',
      rarityLabel: 'Epic',
      themeClass: 'pi-epic',
      tagline: 'Battle-tested competitor of the synchronized 1v1 Arena.',
      requirement: 'Complete 1 online 1v1 Multiplayer duel (or earn Arena Contender / Gladiator).',
      colors: { bg: '#1b1126', frame: '#b975ff', light: '#efe0ff', core: '#6fe3e8', dark: '#301c47', accent: '#8e44e6' },
      svg: (c) => `
        <rect width="12" height="12" fill="${c.bg}"/>
        <rect x="1" y="1" width="2" height="2" fill="${c.core}"/>
        <rect x="9" y="1" width="2" height="2" fill="${c.frame}"/>
        <rect x="2" y="2" width="2" height="2" fill="${c.core}"/>
        <rect x="8" y="2" width="2" height="2" fill="${c.frame}"/>
        <rect x="3" y="3" width="6" height="6" fill="${c.accent}"/>
        <rect x="4" y="4" width="4" height="2" fill="${c.dark}"/>
        <rect x="4" y="4" width="4" height="1" fill="${c.light}"/>
        <rect x="5" y="6" width="2" height="2" fill="${c.frame}"/>
        <rect x="2" y="8" width="2" height="2" fill="${c.frame}"/>
        <rect x="8" y="8" width="2" height="2" fill="${c.core}"/>
        <rect x="1" y="9" width="2" height="2" fill="${c.light}"/>
        <rect x="9" y="9" width="2" height="2" fill="${c.light}"/>
      `,
    },
    {
      id: 'overburn_phoenix',
      name: 'Overburn Phoenix',
      shortLabel: 'Solar Phoenix',
      category: 'unlockable',
      rarity: 'legendary',
      rarityLabel: 'Legendary',
      themeClass: 'pi-legendary',
      tagline: 'Flawless streak blaze that incinerates every doubt.',
      requirement: 'Win a battle with 0 missed questions (Flawless Execution) or reach a 5-answer streak.',
      colors: { bg: '#21100d', frame: '#ff9c38', light: '#fff6b0', core: '#ff4242', dark: '#541812', accent: '#ffd04d' },
      svg: (c) => `
        <rect width="12" height="12" fill="${c.bg}"/>
        <rect x="5" y="1" width="2" height="2" fill="${c.light}"/>
        <rect x="1" y="2" width="3" height="2" fill="${c.core}"/>
        <rect x="8" y="2" width="3" height="2" fill="${c.core}"/>
        <rect x="2" y="4" width="8" height="2" fill="${c.frame}"/>
        <rect x="1" y="5" width="3" height="2" fill="${c.accent}"/>
        <rect x="8" y="5" width="3" height="2" fill="${c.accent}"/>
        <rect x="4" y="3" width="4" height="5" fill="${c.accent}"/>
        <rect x="5" y="4" width="2" height="3" fill="${c.light}"/>
        <rect x="4" y="8" width="4" height="2" fill="${c.frame}"/>
        <rect x="3" y="9" width="2" height="2" fill="${c.core}"/>
        <rect x="7" y="9" width="2" height="2" fill="${c.core}"/>
        <rect x="5" y="9" width="2" height="2" fill="${c.light}"/>
      `,
    },
    {
      id: 'crown_crolue',
      name: 'Citadel Sovereign',
      shortLabel: 'Royal Crown',
      category: 'unlockable',
      rarity: 'mythic',
      rarityLabel: 'Mythic',
      themeClass: 'pi-mythic',
      tagline: 'Trophy crest claimed from Final Boss King Crolue.',
      requirement: 'Defeat Final Boss King Crolue (or earn Citadel Champion).',
      colors: { bg: '#220b15', frame: '#ffd24d', light: '#fff9cf', core: '#ff3d7f', dark: '#541530', accent: '#d98f1e' },
      svg: (c) => `
        <rect width="12" height="12" fill="${c.bg}"/>
        <rect x="1" y="3" width="2" height="6" fill="${c.frame}"/>
        <rect x="5" y="2" width="2" height="7" fill="${c.frame}"/>
        <rect x="9" y="3" width="2" height="6" fill="${c.frame}"/>
        <rect x="3" y="5" width="2" height="4" fill="${c.accent}"/>
        <rect x="7" y="5" width="2" height="4" fill="${c.accent}"/>
        <rect x="1" y="8" width="10" height="2" fill="${c.frame}"/>
        <rect x="2" y="10" width="8" height="1" fill="${c.accent}"/>
        <rect x="5" y="1" width="2" height="1" fill="${c.light}"/>
        <rect x="1" y="2" width="1" height="1" fill="${c.light}"/>
        <rect x="10" y="2" width="1" height="1" fill="${c.light}"/>
        <rect x="5" y="6" width="2" height="2" fill="${c.core}"/>
        <rect x="3" y="8" width="1" height="1" fill="${c.core}"/>
        <rect x="8" y="8" width="1" height="1" fill="${c.core}"/>
      `,
    },
    {
      id: 'quantum_core',
      name: 'Quantum Singularity',
      shortLabel: 'Quantum Core',
      category: 'unlockable',
      rarity: 'mythic',
      rarityLabel: 'Mythic',
      themeClass: 'pi-mythic',
      tagline: 'Mastery over all 16 sectors of the Bytebound Citadel.',
      requirement: 'Clear all 16 Campaign Rooms (or earn Grand Cartographer).',
      colors: { bg: '#220b15', frame: '#ff3d7f', light: '#ffffff', core: '#ff9ec2', dark: '#4d142c', accent: '#ffd24d' },
      svg: (c) => `
        <rect width="12" height="12" fill="${c.bg}"/>
        <rect x="4" y="1" width="4" height="1" fill="${c.frame}"/>
        <rect x="4" y="10" width="4" height="1" fill="${c.frame}"/>
        <rect x="1" y="4" width="1" height="4" fill="${c.core}"/>
        <rect x="10" y="4" width="1" height="4" fill="${c.core}"/>
        <rect x="2" y="2" width="2" height="2" fill="${c.core}"/>
        <rect x="8" y="2" width="2" height="2" fill="${c.frame}"/>
        <rect x="2" y="8" width="2" height="2" fill="${c.frame}"/>
        <rect x="8" y="8" width="2" height="2" fill="${c.core}"/>
        <rect x="4" y="4" width="4" height="4" fill="${c.accent}"/>
        <rect x="5" y="5" width="2" height="2" fill="${c.light}"/>
        <rect x="5" y="2" width="2" height="1" fill="${c.light}"/>
        <rect x="5" y="9" width="2" height="1" fill="${c.light}"/>
      `,
    },
    {
      id: 'apex_prism',
      name: 'Apex Sovereign',
      shortLabel: 'Mythic Star',
      category: 'unlockable',
      rarity: 'mythic',
      rarityLabel: 'Mythic',
      themeClass: 'pi-mythic',
      tagline: 'Mythic sovereign star reserved for Bytebound elites.',
      requirement: 'Claim Rank #1 on any Leaderboard (Apex Sovereign) OR unlock 3 Prestige Titles.',
      colors: { bg: '#220b15', frame: '#ff3d7f', light: '#ffffff', core: '#ffd966', dark: '#4d142c', accent: '#ff82ad' },
      svg: (c) => `
        <rect width="12" height="12" fill="${c.bg}"/>
        <rect x="5" y="0" width="2" height="3" fill="${c.core}"/>
        <rect x="5" y="9" width="2" height="3" fill="${c.core}"/>
        <rect x="0" y="5" width="3" height="2" fill="${c.frame}"/>
        <rect x="9" y="5" width="3" height="2" fill="${c.frame}"/>
        <rect x="2" y="2" width="2" height="2" fill="${c.accent}"/>
        <rect x="8" y="2" width="2" height="2" fill="${c.accent}"/>
        <rect x="2" y="8" width="2" height="2" fill="${c.accent}"/>
        <rect x="8" y="8" width="2" height="2" fill="${c.accent}"/>
        <rect x="4" y="3" width="4" height="6" fill="${c.core}"/>
        <rect x="3" y="4" width="6" height="4" fill="${c.frame}"/>
        <rect x="4" y="4" width="4" height="4" fill="${c.accent}"/>
        <rect x="5" y="5" width="2" height="2" fill="${c.light}"/>
      `,
    },
  ];

  // =========================================================================
  // 15 DISTINCT OPEN-GAP PIXEL ICON FRAMES (1 Free + 14 Condition-Locked)
  // Every frame leaves open gaps on all 4 edges so the underlying icon rarity
  // border always remains clearly visible. Mythic frames use unified #ff3d7f.
  // =========================================================================
  const FREE_FRAME_ID = 'pixel_brackets';
  const FRAME_CATALOG = [
    {
      id: 'pixel_brackets',
      name: 'Corner Brackets',
      category: 'free',
      rarity: 'starter',
      rarityLabel: 'Free · Starter',
      difficultyLabel: 'Free',
      themeClass: 'pi-starter',
      tagline: 'Crisp tactical corner brackets leaving every edge wide open.',
      requirement: 'Unlocked free for all players.',
      svg: () => `
        <rect x="1" y="1" width="5" height="1" fill="#d4d8d2"/>
        <rect x="1" y="1" width="1" height="5" fill="#d4d8d2"/>
        <rect x="2" y="2" width="1" height="1" fill="#ffffff"/>
        <rect x="18" y="1" width="5" height="1" fill="#d4d8d2"/>
        <rect x="22" y="1" width="1" height="5" fill="#d4d8d2"/>
        <rect x="21" y="2" width="1" height="1" fill="#ffffff"/>
        <rect x="1" y="18" width="1" height="5" fill="#d4d8d2"/>
        <rect x="1" y="22" width="5" height="1" fill="#d4d8d2"/>
        <rect x="2" y="21" width="1" height="1" fill="#8b948e"/>
        <rect x="22" y="18" width="1" height="5" fill="#d4d8d2"/>
        <rect x="18" y="22" width="5" height="1" fill="#d4d8d2"/>
        <rect x="21" y="21" width="1" height="1" fill="#8b948e"/>
      `,
    },
    {
      id: 'copper_rivets',
      name: 'Brass Rivets',
      category: 'unlockable',
      rarity: 'starter',
      rarityLabel: 'Easy · Starter',
      difficultyLabel: 'Easy',
      themeClass: 'pi-starter',
      tagline: 'Riveted bronze corner guards forged for early defenders.',
      requirement: 'Answer 5 questions correctly across any mode.',
      svg: () => `
        <rect x="1" y="1" width="6" height="2" fill="#c48a5a"/>
        <rect x="1" y="1" width="2" height="6" fill="#c48a5a"/>
        <rect x="2" y="2" width="1" height="1" fill="#ffe1bd"/>
        <rect x="17" y="1" width="6" height="2" fill="#c48a5a"/>
        <rect x="21" y="1" width="2" height="6" fill="#c48a5a"/>
        <rect x="21" y="2" width="1" height="1" fill="#ffe1bd"/>
        <rect x="1" y="17" width="2" height="6" fill="#c48a5a"/>
        <rect x="1" y="21" width="6" height="2" fill="#c48a5a"/>
        <rect x="2" y="21" width="1" height="1" fill="#7d4f2d"/>
        <rect x="21" y="17" width="2" height="6" fill="#c48a5a"/>
        <rect x="17" y="21" width="6" height="2" fill="#c48a5a"/>
        <rect x="21" y="21" width="1" height="1" fill="#7d4f2d"/>
      `,
    },
    {
      id: 'iron_bolted',
      name: 'Iron Studs',
      category: 'unlockable',
      rarity: 'starter',
      rarityLabel: 'Easy · Starter',
      difficultyLabel: 'Easy',
      themeClass: 'pi-starter',
      tagline: 'Forged iron corner plates bolted at each diagonal vertex.',
      requirement: 'Answer 15 questions correctly across any mode.',
      svg: () => `
        <rect x="0" y="0" width="6" height="2" fill="#8f9ca3"/>
        <rect x="0" y="0" width="2" height="6" fill="#8f9ca3"/>
        <rect x="1" y="1" width="2" height="2" fill="#dce5eb"/>
        <rect x="5" y="0" width="1" height="1" fill="#4a555c"/>
        <rect x="18" y="0" width="6" height="2" fill="#8f9ca3"/>
        <rect x="22" y="0" width="2" height="6" fill="#8f9ca3"/>
        <rect x="21" y="1" width="2" height="2" fill="#dce5eb"/>
        <rect x="18" y="0" width="1" height="1" fill="#4a555c"/>
        <rect x="0" y="18" width="2" height="6" fill="#8f9ca3"/>
        <rect x="0" y="22" width="6" height="2" fill="#8f9ca3"/>
        <rect x="1" y="21" width="2" height="2" fill="#4a555c"/>
        <rect x="22" y="18" width="2" height="6" fill="#8f9ca3"/>
        <rect x="18" y="22" width="6" height="2" fill="#8f9ca3"/>
        <rect x="21" y="21" width="2" height="2" fill="#4a555c"/>
      `,
    },
    {
      id: 'circuit_nodes',
      name: 'Circuit Nodes',
      category: 'unlockable',
      rarity: 'rare',
      rarityLabel: 'Easy · Rare',
      difficultyLabel: 'Easy',
      themeClass: 'pi-rare',
      tagline: 'Conductive PCB corner traces with glowing solder terminals.',
      requirement: 'Clear at least 2 Campaign Rooms.',
      svg: () => `
        <rect x="0" y="1" width="6" height="1" fill="#38d9a9"/>
        <rect x="1" y="0" width="1" height="6" fill="#38d9a9"/>
        <rect x="0" y="0" width="3" height="3" fill="#18785c"/>
        <rect x="1" y="1" width="1" height="1" fill="#b8fff0"/>
        <rect x="18" y="1" width="6" height="1" fill="#38d9a9"/>
        <rect x="22" y="0" width="1" height="6" fill="#38d9a9"/>
        <rect x="21" y="0" width="3" height="3" fill="#18785c"/>
        <rect x="22" y="1" width="1" height="1" fill="#b8fff0"/>
        <rect x="0" y="22" width="6" height="1" fill="#38d9a9"/>
        <rect x="1" y="18" width="1" height="6" fill="#38d9a9"/>
        <rect x="0" y="21" width="3" height="3" fill="#18785c"/>
        <rect x="1" y="22" width="1" height="1" fill="#b8fff0"/>
        <rect x="18" y="22" width="6" height="1" fill="#38d9a9"/>
        <rect x="22" y="18" width="1" height="6" fill="#38d9a9"/>
        <rect x="21" y="21" width="3" height="3" fill="#18785c"/>
        <rect x="22" y="22" width="1" height="1" fill="#b8fff0"/>
        <rect x="11" y="0" width="2" height="1" fill="#6fe3e8"/>
        <rect x="11" y="23" width="2" height="1" fill="#6fe3e8"/>
      `,
    },
    {
      id: 'emerald_matrix',
      name: 'Matrix Brackets',
      category: 'unlockable',
      rarity: 'rare',
      rarityLabel: 'Easy-Med · Rare',
      difficultyLabel: 'Easy-Med',
      themeClass: 'pi-rare',
      tagline: 'Phosphor-green terminal brackets pulsed with binary edge ticks.',
      requirement: 'Clear 4 Campaign Rooms OR reach Rookie rank.',
      svg: () => `
        <rect x="0" y="0" width="5" height="2" fill="#22c55e"/>
        <rect x="0" y="0" width="2" height="5" fill="#22c55e"/>
        <rect x="1" y="1" width="2" height="1" fill="#bbf7d0"/>
        <rect x="6" y="0" width="1" height="1" fill="#86efac"/>
        <rect x="19" y="0" width="5" height="2" fill="#22c55e"/>
        <rect x="22" y="0" width="2" height="5" fill="#22c55e"/>
        <rect x="21" y="1" width="2" height="1" fill="#bbf7d0"/>
        <rect x="17" y="0" width="1" height="1" fill="#86efac"/>
        <rect x="0" y="19" width="2" height="5" fill="#22c55e"/>
        <rect x="0" y="22" width="5" height="2" fill="#22c55e"/>
        <rect x="1" y="22" width="2" height="1" fill="#14532d"/>
        <rect x="22" y="19" width="2" height="5" fill="#22c55e"/>
        <rect x="19" y="22" width="5" height="2" fill="#22c55e"/>
        <rect x="21" y="22" width="2" height="1" fill="#14532d"/>
        <rect x="0" y="10" width="1" height="4" fill="#86efac"/>
        <rect x="23" y="10" width="1" height="4" fill="#86efac"/>
        <rect x="10" y="23" width="4" height="1" fill="#22c55e"/>
      `,
    },
    {
      id: 'firewall_clamps',
      name: 'Firewall Clamps',
      category: 'unlockable',
      rarity: 'rare',
      rarityLabel: 'Easy-Med · Rare',
      difficultyLabel: 'Easy-Med',
      themeClass: 'pi-rare',
      tagline: 'Hardened perimeter clamps engineered for online arena duelists.',
      requirement: 'Complete 1 match in 1v1 Multiplayer Arena.',
      svg: () => `
        <rect x="1" y="1" width="7" height="2" fill="#4cc3f7"/>
        <rect x="1" y="1" width="2" height="7" fill="#4cc3f7"/>
        <rect x="3" y="0" width="3" height="1" fill="#b7f4ff"/>
        <rect x="0" y="3" width="1" height="3" fill="#b7f4ff"/>
        <rect x="16" y="1" width="7" height="2" fill="#4cc3f7"/>
        <rect x="21" y="1" width="2" height="7" fill="#4cc3f7"/>
        <rect x="18" y="0" width="3" height="1" fill="#b7f4ff"/>
        <rect x="23" y="3" width="1" height="3" fill="#b7f4ff"/>
        <rect x="1" y="21" width="7" height="2" fill="#4cc3f7"/>
        <rect x="1" y="16" width="2" height="7" fill="#4cc3f7"/>
        <rect x="3" y="23" width="3" height="1" fill="#22688a"/>
        <rect x="16" y="21" width="7" height="2" fill="#4cc3f7"/>
        <rect x="21" y="16" width="2" height="7" fill="#4cc3f7"/>
        <rect x="18" y="23" width="3" height="1" fill="#22688a"/>
        <rect x="10" y="0" width="4" height="2" fill="#4cc3f7"/>
        <rect x="11" y="0" width="2" height="1" fill="#ffffff"/>
        <rect x="10" y="22" width="4" height="2" fill="#4cc3f7"/>
      `,
    },
    {
      id: 'arcane_runes',
      name: 'Arcane Runes',
      category: 'unlockable',
      rarity: 'epic',
      rarityLabel: 'Medium · Epic',
      difficultyLabel: 'Medium',
      themeClass: 'pi-epic',
      tagline: 'Crystalline amethyst corner glyphs with a floating zenith prism.',
      requirement: 'Reach a 5-answer streak OR unlock 2 Prestige Titles.',
      svg: () => `
        <rect x="0" y="1" width="6" height="2" fill="#b975ff"/>
        <rect x="1" y="0" width="2" height="6" fill="#b975ff"/>
        <rect x="1" y="1" width="2" height="2" fill="#f1d9ff"/>
        <rect x="4" y="0" width="2" height="1" fill="#7cf7ff"/>
        <rect x="18" y="1" width="6" height="2" fill="#b975ff"/>
        <rect x="21" y="0" width="2" height="6" fill="#b975ff"/>
        <rect x="21" y="1" width="2" height="2" fill="#f1d9ff"/>
        <rect x="18" y="0" width="2" height="1" fill="#7cf7ff"/>
        <rect x="0" y="21" width="6" height="2" fill="#b975ff"/>
        <rect x="1" y="18" width="2" height="6" fill="#b975ff"/>
        <rect x="1" y="21" width="2" height="2" fill="#f1d9ff"/>
        <rect x="18" y="21" width="6" height="2" fill="#b975ff"/>
        <rect x="21" y="18" width="2" height="6" fill="#b975ff"/>
        <rect x="21" y="21" width="2" height="2" fill="#f1d9ff"/>
        <rect x="10" y="0" width="4" height="1" fill="#b975ff"/>
        <rect x="11" y="0" width="2" height="2" fill="#ffffff"/>
        <rect x="11" y="22" width="2" height="2" fill="#7cf7ff"/>
        <rect x="0" y="11" width="2" height="2" fill="#b975ff"/>
        <rect x="22" y="11" width="2" height="2" fill="#b975ff"/>
      `,
    },
    {
      id: 'prism_shards',
      name: 'Prism Shards',
      category: 'unlockable',
      rarity: 'epic',
      rarityLabel: 'Medium · Epic',
      difficultyLabel: 'Medium',
      themeClass: 'pi-epic',
      tagline: 'Faceted ultraviolet shards hovering cleanly around your emblem.',
      requirement: 'Unlock 2 Prestige Icons OR reach Apprentice rank.',
      svg: () => `
        <rect x="1" y="0" width="4" height="2" fill="#a855f7"/>
        <rect x="0" y="1" width="2" height="4" fill="#a855f7"/>
        <rect x="2" y="2" width="2" height="2" fill="#e9d5ff"/>
        <rect x="19" y="0" width="4" height="2" fill="#a855f7"/>
        <rect x="22" y="1" width="2" height="4" fill="#a855f7"/>
        <rect x="20" y="2" width="2" height="2" fill="#e9d5ff"/>
        <rect x="0" y="19" width="2" height="4" fill="#a855f7"/>
        <rect x="1" y="22" width="4" height="2" fill="#a855f7"/>
        <rect x="2" y="20" width="2" height="2" fill="#38bdf8"/>
        <rect x="22" y="19" width="2" height="4" fill="#a855f7"/>
        <rect x="19" y="22" width="4" height="2" fill="#a855f7"/>
        <rect x="20" y="20" width="2" height="2" fill="#38bdf8"/>
        <rect x="10" y="0" width="4" height="1" fill="#e9d5ff"/>
        <rect x="11" y="0" width="2" height="2" fill="#38bdf8"/>
        <rect x="0" y="10" width="1" height="4" fill="#38bdf8"/>
        <rect x="23" y="10" width="1" height="4" fill="#38bdf8"/>
        <rect x="10" y="23" width="4" height="1" fill="#e9d5ff"/>
      `,
    },
    {
      id: 'cyber_wings',
      name: 'Valkyrie Pinions',
      category: 'unlockable',
      rarity: 'epic',
      rarityLabel: 'Medium · Epic',
      difficultyLabel: 'Medium',
      themeClass: 'pi-epic',
      tagline: 'Twin stepped cyber-pinions flanking your crest with open vents.',
      requirement: 'Clear 8 Campaign Rooms OR win 3 1v1 matches.',
      svg: () => `
        <rect x="2" y="1" width="5" height="2" fill="#6fe3e8"/>
        <rect x="2" y="1" width="2" height="4" fill="#6fe3e8"/>
        <rect x="17" y="1" width="5" height="2" fill="#6fe3e8"/>
        <rect x="20" y="1" width="2" height="4" fill="#6fe3e8"/>
        <rect x="2" y="21" width="5" height="2" fill="#469eb8"/>
        <rect x="2" y="19" width="2" height="4" fill="#469eb8"/>
        <rect x="17" y="21" width="5" height="2" fill="#469eb8"/>
        <rect x="20" y="19" width="2" height="4" fill="#469eb8"/>
        <rect x="0" y="6" width="3" height="2" fill="#b7f8ff"/>
        <rect x="0" y="9" width="2" height="2" fill="#6fe3e8"/>
        <rect x="0" y="12" width="3" height="2" fill="#6fe3e8"/>
        <rect x="0" y="15" width="2" height="2" fill="#469eb8"/>
        <rect x="21" y="6" width="3" height="2" fill="#b7f8ff"/>
        <rect x="22" y="9" width="2" height="2" fill="#6fe3e8"/>
        <rect x="21" y="12" width="3" height="2" fill="#6fe3e8"/>
        <rect x="22" y="15" width="2" height="2" fill="#469eb8"/>
        <rect x="10" y="0" width="4" height="2" fill="#b975ff"/>
        <rect x="11" y="0" width="2" height="1" fill="#ffffff"/>
      `,
    },
    {
      id: 'inferno_fangs',
      name: 'Overburn Fangs',
      category: 'unlockable',
      rarity: 'legendary',
      rarityLabel: 'Hard · Legendary',
      difficultyLabel: 'Hard',
      themeClass: 'pi-legendary',
      tagline: 'Blazing magma fangs and serrated vents torn by heat.',
      requirement: 'Earn a Flawless Victory OR hold 75%+ accuracy (20+ answers).',
      svg: () => `
        <rect x="0" y="0" width="3" height="4" fill="#ff9c38"/>
        <rect x="1" y="1" width="5" height="2" fill="#ff5722"/>
        <rect x="4" y="0" width="2" height="2" fill="#ffe270"/>
        <rect x="0" y="4" width="2" height="3" fill="#ff5722"/>
        <rect x="21" y="0" width="3" height="4" fill="#ff9c38"/>
        <rect x="18" y="1" width="5" height="2" fill="#ff5722"/>
        <rect x="18" y="0" width="2" height="2" fill="#ffe270"/>
        <rect x="22" y="4" width="2" height="3" fill="#ff5722"/>
        <rect x="0" y="17" width="2" height="6" fill="#ff5722"/>
        <rect x="1" y="21" width="6" height="2" fill="#ff9c38"/>
        <rect x="4" y="22" width="2" height="2" fill="#ffe270"/>
        <rect x="22" y="17" width="2" height="6" fill="#ff5722"/>
        <rect x="17" y="21" width="6" height="2" fill="#ff9c38"/>
        <rect x="18" y="22" width="2" height="2" fill="#ffe270"/>
        <rect x="9" y="0" width="2" height="2" fill="#ffe270"/>
        <rect x="13" y="0" width="2" height="2" fill="#ffe270"/>
        <rect x="11" y="1" width="2" height="1" fill="#ffffff"/>
        <rect x="10" y="22" width="4" height="2" fill="#ff5722"/>
      `,
    },
    {
      id: 'solar_aegis',
      name: 'Solar Aegis',
      category: 'unlockable',
      rarity: 'legendary',
      rarityLabel: 'Hard · Legendary',
      difficultyLabel: 'Hard',
      themeClass: 'pi-legendary',
      tagline: 'Gilded sunburst shields with cardinal solar spears.',
      requirement: 'Hold 85%+ accuracy (30+ answers) OR win 5 1v1 duels OR reach Expert rank.',
      svg: () => `
        <rect x="0" y="0" width="5" height="2" fill="#f59e0b"/>
        <rect x="0" y="0" width="2" height="5" fill="#f59e0b"/>
        <rect x="2" y="2" width="2" height="2" fill="#fef08a"/>
        <rect x="19" y="0" width="5" height="2" fill="#f59e0b"/>
        <rect x="22" y="0" width="2" height="5" fill="#f59e0b"/>
        <rect x="20" y="2" width="2" height="2" fill="#fef08a"/>
        <rect x="0" y="19" width="2" height="5" fill="#ea580c"/>
        <rect x="0" y="22" width="5" height="2" fill="#ea580c"/>
        <rect x="2" y="20" width="2" height="2" fill="#fef08a"/>
        <rect x="22" y="19" width="2" height="5" fill="#ea580c"/>
        <rect x="19" y="22" width="5" height="2" fill="#ea580c"/>
        <rect x="20" y="20" width="2" height="2" fill="#fef08a"/>
        <rect x="9" y="0" width="6" height="2" fill="#f59e0b"/>
        <rect x="11" y="0" width="2" height="3" fill="#ffffff"/>
        <rect x="0" y="10" width="2" height="4" fill="#f59e0b"/>
        <rect x="22" y="10" width="2" height="4" fill="#f59e0b"/>
        <rect x="9" y="22" width="6" height="2" fill="#f59e0b"/>
      `,
    },
    {
      id: 'citadel_laurel',
      name: 'Citadel Crown',
      category: 'unlockable',
      rarity: 'legendary',
      rarityLabel: 'Hard · Legendary',
      difficultyLabel: 'Hard',
      themeClass: 'pi-legendary',
      tagline: 'Sovereign gold crown crest flanked by royal laurel clasps.',
      requirement: 'Defeat King Crolue OR reach Veteran rank or higher.',
      svg: () => `
        <rect x="8" y="0" width="2" height="2" fill="#ffd23f"/>
        <rect x="11" y="0" width="2" height="3" fill="#fff2a6"/>
        <rect x="14" y="0" width="2" height="2" fill="#ffd23f"/>
        <rect x="8" y="1" width="8" height="1" fill="#ff9c38"/>
        <rect x="1" y="1" width="5" height="2" fill="#ffd23f"/>
        <rect x="1" y="1" width="2" height="5" fill="#ffd23f"/>
        <rect x="18" y="1" width="5" height="2" fill="#ffd23f"/>
        <rect x="21" y="1" width="2" height="5" fill="#ffd23f"/>
        <rect x="0" y="10" width="2" height="4" fill="#ff9c38"/>
        <rect x="22" y="10" width="2" height="4" fill="#ff9c38"/>
        <rect x="1" y="16" width="2" height="6" fill="#c97a10"/>
        <rect x="1" y="21" width="6" height="2" fill="#ffd23f"/>
        <rect x="3" y="23" width="3" height="1" fill="#fff2a6"/>
        <rect x="21" y="16" width="2" height="6" fill="#c97a10"/>
        <rect x="17" y="21" width="6" height="2" fill="#ffd23f"/>
        <rect x="18" y="23" width="3" height="1" fill="#fff2a6"/>
        <rect x="10" y="22" width="4" height="2" fill="#ffd23f"/>
      `,
    },
    {
      id: 'void_seraph',
      name: 'Void Eclipse',
      category: 'unlockable',
      rarity: 'mythic',
      rarityLabel: 'Very Hard · Mythic',
      difficultyLabel: 'Very Hard',
      themeClass: 'pi-mythic',
      tagline: 'Barbed crimson-magenta scythes torn across an open void seal.',
      requirement: 'Clear all 16 Campaign Rooms OR reach Master rank or higher.',
      svg: () => `
        <rect x="0" y="0" width="4" height="2" fill="#ff3d7f"/>
        <rect x="0" y="0" width="2" height="5" fill="#ff3d7f"/>
        <rect x="2" y="2" width="4" height="1" fill="#ff9ec2"/>
        <rect x="5" y="0" width="2" height="2" fill="#ffffff"/>
        <rect x="20" y="0" width="4" height="2" fill="#ff3d7f"/>
        <rect x="22" y="0" width="2" height="5" fill="#ff3d7f"/>
        <rect x="18" y="2" width="4" height="1" fill="#ff9ec2"/>
        <rect x="17" y="0" width="2" height="2" fill="#ffffff"/>
        <rect x="0" y="19" width="2" height="5" fill="#ff3d7f"/>
        <rect x="0" y="22" width="5" height="2" fill="#ff3d7f"/>
        <rect x="2" y="21" width="3" height="1" fill="#ff9ec2"/>
        <rect x="22" y="19" width="2" height="5" fill="#ff3d7f"/>
        <rect x="19" y="22" width="5" height="2" fill="#ff3d7f"/>
        <rect x="19" y="21" width="3" height="1" fill="#ff9ec2"/>
        <rect x="9" y="0" width="6" height="2" fill="#ff3d7f"/>
        <rect x="11" y="0" width="2" height="3" fill="#ffffff"/>
        <rect x="0" y="9" width="2" height="6" fill="#ff3d7f"/>
        <rect x="0" y="11" width="1" height="2" fill="#ffffff"/>
        <rect x="22" y="9" width="2" height="6" fill="#ff3d7f"/>
        <rect x="23" y="11" width="1" height="2" fill="#ffffff"/>
        <rect x="9" y="22" width="6" height="2" fill="#ff3d7f"/>
        <rect x="11" y="23" width="2" height="1" fill="#ffffff"/>
      `,
    },
    {
      id: 'crimson_sovereign',
      name: 'Sovereign Crown',
      category: 'unlockable',
      rarity: 'mythic',
      rarityLabel: 'Extreme · Mythic',
      difficultyLabel: 'Extreme',
      themeClass: 'pi-mythic',
      tagline: 'Mythic winged sovereign crest tipped with golden citadel fangs.',
      requirement: 'Reach Singularity rank OR unlock 6 Prestige Titles.',
      svg: () => `
        <rect x="0" y="0" width="5" height="2" fill="#ff3d7f"/>
        <rect x="0" y="0" width="2" height="5" fill="#ff3d7f"/>
        <rect x="2" y="2" width="2" height="2" fill="#ffd24d"/>
        <rect x="19" y="0" width="5" height="2" fill="#ff3d7f"/>
        <rect x="22" y="0" width="2" height="5" fill="#ff3d7f"/>
        <rect x="20" y="2" width="2" height="2" fill="#ffd24d"/>
        <rect x="8" y="0" width="2" height="2" fill="#ffd24d"/>
        <rect x="14" y="0" width="2" height="2" fill="#ffd24d"/>
        <rect x="11" y="0" width="2" height="3" fill="#ffffff"/>
        <rect x="0" y="8" width="2" height="3" fill="#ff3d7f"/>
        <rect x="0" y="13" width="2" height="3" fill="#ffd24d"/>
        <rect x="22" y="8" width="2" height="3" fill="#ff3d7f"/>
        <rect x="22" y="13" width="2" height="3" fill="#ffd24d"/>
        <rect x="0" y="19" width="2" height="5" fill="#ff3d7f"/>
        <rect x="0" y="22" width="5" height="2" fill="#ff3d7f"/>
        <rect x="22" y="19" width="2" height="5" fill="#ff3d7f"/>
        <rect x="19" y="22" width="5" height="2" fill="#ff3d7f"/>
        <rect x="9" y="22" width="6" height="2" fill="#ff3d7f"/>
        <rect x="11" y="22" width="2" height="2" fill="#ffd24d"/>
      `,
    },
    {
      id: 'singularity_halo',
      name: 'Singularity Halo',
      category: 'unlockable',
      rarity: 'mythic',
      rarityLabel: 'Extreme · Mythic',
      difficultyLabel: 'Extreme',
      themeClass: 'pi-mythic',
      tagline: 'Transcendent triple-spired mythic crown & orbital prism shards.',
      requirement: 'Claim #1 on any Leaderboard OR unlock 4 Titles OR reach Legend rank.',
      svg: () => `
        <rect x="0" y="0" width="6" height="2" fill="#ff3d7f"/>
        <rect x="0" y="0" width="2" height="6" fill="#ff3d7f"/>
        <rect x="2" y="2" width="2" height="2" fill="#00f5ff"/>
        <rect x="4" y="0" width="2" height="1" fill="#ffffff"/>
        <rect x="18" y="0" width="6" height="2" fill="#ff3d7f"/>
        <rect x="22" y="0" width="2" height="6" fill="#ff3d7f"/>
        <rect x="20" y="2" width="2" height="2" fill="#00f5ff"/>
        <rect x="18" y="0" width="2" height="1" fill="#ffffff"/>
        <rect x="8" y="0" width="2" height="2" fill="#ff3d7f"/>
        <rect x="14" y="0" width="2" height="2" fill="#ff3d7f"/>
        <rect x="11" y="0" width="2" height="3" fill="#ffffff"/>
        <rect x="9" y="1" width="6" height="1" fill="#ff3d7f"/>
        <rect x="0" y="9" width="2" height="2" fill="#00f5ff"/>
        <rect x="0" y="13" width="2" height="2" fill="#ff3d7f"/>
        <rect x="22" y="9" width="2" height="2" fill="#00f5ff"/>
        <rect x="22" y="13" width="2" height="2" fill="#ff3d7f"/>
        <rect x="0" y="18" width="2" height="6" fill="#ff3d7f"/>
        <rect x="0" y="22" width="6" height="2" fill="#ff3d7f"/>
        <rect x="2" y="20" width="2" height="2" fill="#ffffff"/>
        <rect x="22" y="18" width="2" height="6" fill="#ff3d7f"/>
        <rect x="18" y="22" width="6" height="2" fill="#ff3d7f"/>
        <rect x="20" y="20" width="2" height="2" fill="#ffffff"/>
        <rect x="9" y="22" width="6" height="2" fill="#ff3d7f"/>
        <rect x="11" y="21" width="2" height="3" fill="#00f5ff"/>
      `,
    },
  ];

  const FRAME_BY_ID = Object.fromEntries(FRAME_CATALOG.map((item) => [item.id, item]));
  const ICON_BY_ID = Object.fromEntries(ICON_CATALOG.map((item) => [item.id, item]));
  const STARTER_IDS = ICON_CATALOG.filter((item) => item.category === 'starter').map((item) => item.id);
  const LEGACY_MAP = {
    gold: 'cpu',
    emerald: 'terminal',
    cyan: 'shield',
    crimson: 'database',
  };

  let activeProfileId = '';
  let equippedIconId = 'cpu';
  let unlockedIcons = {};
  let previewIconId = 'cpu';
  let equippedFrameId = FREE_FRAME_ID;
  let unlockedFrames = {};
  let previewFrameId = FREE_FRAME_ID;
  let activeTab = 'icons'; // 'icons' | 'frames' | 'titles'
  let modalOpen = false;
  let renderingModal = false;
  let lastTriggerEl = null;

  function esc(s) {
    return String(s ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function resolveIconKey(rawKey) {
    const clean = String(rawKey || '').trim().toLowerCase();
    if (ICON_BY_ID[clean]) return clean;
    if (LEGACY_MAP[clean]) return LEGACY_MAP[clean];
    return 'cpu';
  }

  function resolveKnownFrameKey(rawKey) {
    const clean = String(rawKey || '').trim().toLowerCase();
    if (!clean || clean === 'none') return '';
    return FRAME_BY_ID[clean] ? clean : '';
  }

  function defaultIconForName(name) {
    let hash = 0;
    const str = String(name || 'player').trim().toLowerCase() || 'player';
    for (let i = 0; i < str.length; i++) {
      hash = (hash * 31 + str.charCodeAt(i)) >>> 0;
    }
    return STARTER_IDS[hash % STARTER_IDS.length];
  }

  function storageKeyAvatar(profileId) {
    return `bytebound-avatar:${String(profileId || 'guest').trim().toLowerCase()}`;
  }

  function storageKeyUnlocks(profileId) {
    return `bytebound-unlocked-icons:${String(profileId || 'guest').trim().toLowerCase()}`;
  }

  function storageKeyFrame(profileId) {
    return `bytebound-frame:${String(profileId || 'guest').trim().toLowerCase()}`;
  }

  function storageKeyFrameUnlocks(profileId) {
    return `bytebound-unlocked-frames:${String(profileId || 'guest').trim().toLowerCase()}`;
  }

  function renderIconSvg(rawKey, size = 40, { extraClass = '' } = {}) {
    const key = resolveIconKey(rawKey);
    const meta = ICON_BY_ID[key] || ICON_BY_ID.cpu;
    const cls = extraClass ? `mp-avatar-svg ${extraClass}` : 'mp-avatar-svg';
    return `<svg class="${cls}" width="${size}" height="${size}" viewBox="0 0 12 12" shape-rendering="crispEdges" aria-hidden="true">${meta.svg(meta.colors)}</svg>`;
  }

  function renderFrameSvg(rawFrameId, extraClass = '') {
    const fid = resolveKnownFrameKey(rawFrameId);
    const frameMeta = fid ? FRAME_BY_ID[fid] : null;
    if (!frameMeta) return '';
    const cls = ['icon-frame-overlay', frameMeta.themeClass || 'pi-starter', extraClass].filter(Boolean).join(' ');
    return `<svg class="${cls}" data-frame-id="${esc(fid)}" viewBox="0 0 24 24" shape-rendering="crispEdges" aria-hidden="true">${frameMeta.svg()}</svg>`;
  }

  function renderFramedIconHtml(rawIconKey, size = 40, { frameId = '', extraClass = '', showRarityBorder = true } = {}) {
    const iconKey = resolveIconKey(rawIconKey);
    const iconMeta = ICON_BY_ID[iconKey] || ICON_BY_ID.cpu;
    const fid = resolveKnownFrameKey(frameId);
    const frameMeta = fid ? FRAME_BY_ID[fid] : null;
    const wrapClasses = [
      'framed-avatar-wrap',
      fid ? `has-frame frame-${fid}` : '',
      frameMeta?.rarity === 'mythic' ? 'is-mythic-frame' : '',
      extraClass,
    ].filter(Boolean).join(' ');
    const coreClasses = [
      'framed-avatar-core',
      showRarityBorder ? (iconMeta.themeClass || 'pi-starter') : '',
    ].filter(Boolean).join(' ');
    const iconSize = Math.max(12, Math.round(Number(size) || 40));
    const ringPad = fid ? Math.max(3, Math.round(iconSize * 0.18)) : 0;
    const frameSize = iconSize + ringPad * 2;
    return `<span class="${wrapClasses}" style="--avatar-size:${iconSize}px;--avatar-frame-size:${frameSize}px;"${fid ? ` data-frame-id="${esc(fid)}"` : ''}><span class="${coreClasses}">${renderIconSvg(iconKey, iconSize)}</span>${renderFrameSvg(fid)}</span>`;
  }

  function readProgressionContext() {
    const qState = global.ByteboundQuests?.getState?.() || {};
    const qLifetime = qState.lifetime || {};
    const qClaimed = qState.claimed || {};
    const qProgress = qState.progress || {};
    const unlockedTitles = new Set(global.ByteboundQuests?.getUnlockedTitleIds?.() || []);

    let totalTopicCorrect = 0;
    let totalTopicAttempted = 0;
    try {
      const tracker = typeof global.getTopicProgressSnapshot === 'function'
        ? global.getTopicProgressSnapshot()
        : (typeof topicProgress !== 'undefined' ? topicProgress : null);
      if (tracker && typeof tracker === 'object') {
        for (const topics of Object.values(tracker)) {
          if (!topics || typeof topics !== 'object') continue;
          for (const t of Object.values(topics)) {
            totalTopicAttempted += Number(t?.attempted || 0);
            totalTopicCorrect += Number(t?.correct || 0);
          }
        }
      }
    } catch {}

    const runCorrect = typeof stats !== 'undefined' ? Number(stats?.correct || 0) : 0;
    const runTotal = typeof stats !== 'undefined' ? Number(stats?.total || 0) : 0;
    const achProg = typeof achievementProgress !== 'undefined' ? achievementProgress : {};
    const achUnlocked = typeof unlockedAchievements !== 'undefined' ? unlockedAchievements : {};
    const roomsCount = Math.max(
      Array.isArray(qLifetime.roomsCleared) ? qLifetime.roomsCleared.length : 0,
      typeof clearedRooms !== 'undefined' && clearedRooms?.size ? clearedRooms.size : 0
    );
    const totalAnswers = Math.max(totalTopicAttempted, runTotal, Number(achProg.totalAnswers || 0));
    const correctTotal = Math.max(
      totalTopicCorrect,
      runCorrect,
      Number(achProg.totalCorrect || 0),
      Number(qLifetime.reviewCorrect || 0)
    );
    const rankState = global.ByteboundRank?.computeState?.() || null;
    const accuracyPct = rankState?.metrics?.accuracyPct ?? (totalAnswers > 0 ? Math.round((100 * correctTotal) / totalAnswers) : 0);
    const rankIdx = Number(rankState?.currentIdx || 0);
    const maxStreak = Math.max(Number(achProg.maxStreak || 0), Number(achProg.bestStreak || 0));
    const titleCount = unlockedTitles.size;
    const pvpPlayed = Math.max(
      Number(qLifetime.pvpPlayed || 0),
      Number(qProgress.friendly_spar || 0),
      Number(achProg.pvpMatches || 0),
      Number(achProg.pvpWins || 0)
    );
    const pvpWins = Math.max(Number(achProg.pvpWins || 0), Number(rankState?.metrics?.pvpWins || 0));
    const prestigeIconsCount = ICON_CATALOG.filter(
      (i) => i.category !== 'starter' && Boolean(unlockedIcons[i.id])
    ).length;

    return {
      qLifetime,
      qClaimed,
      qProgress,
      unlockedTitles,
      achProg,
      achUnlocked,
      roomsCount,
      totalAnswers,
      correctTotal,
      accuracyPct,
      maxStreak,
      titleCount,
      pvpPlayed,
      pvpWins,
      rankIdx,
      prestigeIconsCount,
    };
  }

  function getConditionStatus(iconId, ctx = readProgressionContext()) {
    const meta = ICON_BY_ID[iconId];
    if (!meta || meta.category === 'starter') {
      return { met: true, progressText: 'Unlocked' };
    }

    if (iconId === 'codex_owl') {
      const met = Boolean(
        ctx.correctTotal >= 10 ||
        ctx.unlockedTitles.has('bug_hunter') ||
        ctx.unlockedTitles.has('scholar_prime') ||
        ctx.unlockedTitles.has('codex_laureate')
      );
      return {
        met,
        progressText: met ? 'Unlocked' : `${Math.min(10, ctx.correctTotal)}/10 correct`,
      };
    }

    if (iconId === 'arena_warlord') {
      const met = Boolean(
        ctx.pvpPlayed >= 1 ||
        ctx.qClaimed.friendly_spar ||
        ctx.unlockedTitles.has('arena_contender') ||
        ctx.unlockedTitles.has('arena_gladiator')
      );
      return {
        met,
        progressText: met ? 'Unlocked' : `${Math.min(1, ctx.pvpPlayed)}/1 1v1 duel`,
      };
    }

    if (iconId === 'overburn_phoenix') {
      const flawless = Math.max(
        Number(ctx.qLifetime.flawlessWins || 0),
        Number(ctx.qProgress.flawless_execution || 0)
      );
      const met = Boolean(
        flawless >= 1 ||
        ctx.qClaimed.flawless_execution ||
        ctx.unlockedTitles.has('zero_miss') ||
        ctx.maxStreak >= 5 ||
        Boolean(ctx.achUnlocked['flawless-victory'])
      );
      return {
        met,
        progressText: met ? 'Unlocked' : `0 flawless · ${Math.min(5, ctx.maxStreak)}/5 streak`,
      };
    }

    if (iconId === 'crown_crolue') {
      const kills = Math.max(
        Number(ctx.qLifetime.crolueKills || 0),
        Number(ctx.qProgress.citadel_sovereign || 0)
      );
      const met = Boolean(
        kills >= 1 ||
        ctx.qClaimed.citadel_sovereign ||
        ctx.unlockedTitles.has('citadel_champion') ||
        Boolean(ctx.achUnlocked['crolue-vanquished'])
      );
      return {
        met,
        progressText: met ? 'Unlocked' : 'Defeat King Crolue',
      };
    }

    if (iconId === 'quantum_core') {
      const met = Boolean(
        ctx.roomsCount >= 16 ||
        ctx.unlockedTitles.has('grand_cartographer')
      );
      return {
        met,
        progressText: met ? 'Unlocked' : `${Math.min(16, ctx.roomsCount)}/16 rooms`,
      };
    }

    if (iconId === 'apex_prism') {
      const met = Boolean(
        ctx.qLifetime.topOneReached ||
        ctx.unlockedTitles.has('apex_sovereign') ||
        ctx.titleCount >= 3
      );
      return {
        met,
        progressText: met ? 'Unlocked' : `#1 Rank OR ${Math.min(3, ctx.titleCount)}/3 titles`,
      };
    }

    return { met: false, progressText: 'Locked' };
  }

  function getFrameConditionStatus(frameId, ctx = readProgressionContext()) {
    const meta = FRAME_BY_ID[frameId];
    if (!meta || meta.category === 'free') {
      return { met: true, progressText: 'Unlocked' };
    }

    if (frameId === 'copper_rivets') {
      const met = ctx.correctTotal >= 5;
      return { met, progressText: met ? 'Unlocked' : `${Math.min(5, ctx.correctTotal)}/5 correct` };
    }

    if (frameId === 'iron_bolted') {
      const met = ctx.correctTotal >= 15;
      return { met, progressText: met ? 'Unlocked' : `${Math.min(15, ctx.correctTotal)}/15 correct` };
    }

    if (frameId === 'circuit_nodes') {
      const met = ctx.roomsCount >= 2;
      return { met, progressText: met ? 'Unlocked' : `${Math.min(2, ctx.roomsCount)}/2 rooms` };
    }

    if (frameId === 'emerald_matrix') {
      const met = Boolean(ctx.roomsCount >= 4 || ctx.rankIdx >= 2);
      return { met, progressText: met ? 'Unlocked' : `${Math.min(4, ctx.roomsCount)}/4 rooms OR Rookie+` };
    }

    if (frameId === 'firewall_clamps') {
      const met = Boolean(
        ctx.pvpPlayed >= 1 ||
        ctx.qClaimed.friendly_spar ||
        ctx.unlockedTitles.has('arena_contender')
      );
      return { met, progressText: met ? 'Unlocked' : `${Math.min(1, ctx.pvpPlayed)}/1 1v1 duel` };
    }

    if (frameId === 'arcane_runes') {
      const met = Boolean(ctx.maxStreak >= 5 || ctx.titleCount >= 2);
      return { met, progressText: met ? 'Unlocked' : `${Math.min(5, ctx.maxStreak)}/5 streak OR ${Math.min(2, ctx.titleCount)}/2 titles` };
    }

    if (frameId === 'prism_shards') {
      const met = Boolean(ctx.prestigeIconsCount >= 2 || ctx.rankIdx >= 3);
      return { met, progressText: met ? 'Unlocked' : `${Math.min(2, ctx.prestigeIconsCount)}/2 prestige icons OR Apprentice+` };
    }

    if (frameId === 'cyber_wings') {
      const met = Boolean(ctx.roomsCount >= 8 || ctx.pvpWins >= 3);
      return { met, progressText: met ? 'Unlocked' : `${Math.min(8, ctx.roomsCount)}/8 rooms OR ${Math.min(3, ctx.pvpWins)}/3 1v1 wins` };
    }

    if (frameId === 'inferno_fangs') {
      const flawless = Math.max(
        Number(ctx.qLifetime.flawlessWins || 0),
        Number(ctx.qProgress.flawless_execution || 0)
      );
      const accOk = ctx.totalAnswers >= 20 && ctx.accuracyPct >= 75;
      const met = Boolean(flawless >= 1 || ctx.qClaimed.flawless_execution || Boolean(ctx.achUnlocked['flawless-victory']) || accOk);
      return { met, progressText: met ? 'Unlocked' : `Flawless OR 75%+ Acc (${ctx.totalAnswers}/20)` };
    }

    if (frameId === 'solar_aegis') {
      const accOk = ctx.totalAnswers >= 30 && ctx.accuracyPct >= 85;
      const met = Boolean(accOk || ctx.pvpWins >= 5 || ctx.rankIdx >= 6);
      return { met, progressText: met ? 'Unlocked' : `85%+ Acc (${ctx.totalAnswers}/30) OR Expert+` };
    }

    if (frameId === 'citadel_laurel') {
      const kills = Math.max(
        Number(ctx.qLifetime.crolueKills || 0),
        Number(ctx.qProgress.citadel_sovereign || 0)
      );
      const met = Boolean(
        kills >= 1 ||
        ctx.qClaimed.citadel_sovereign ||
        ctx.unlockedTitles.has('citadel_champion') ||
        Boolean(ctx.achUnlocked['crolue-vanquished']) ||
        ctx.rankIdx >= 5
      );
      return { met, progressText: met ? 'Unlocked' : 'King Crolue OR Veteran+' };
    }

    if (frameId === 'void_seraph') {
      const met = Boolean(
        ctx.roomsCount >= 16 ||
        ctx.unlockedTitles.has('grand_cartographer') ||
        ctx.rankIdx >= 7
      );
      return { met, progressText: met ? 'Unlocked' : `${Math.min(16, ctx.roomsCount)}/16 rooms OR Master+` };
    }

    if (frameId === 'crimson_sovereign') {
      const kills = Math.max(
        Number(ctx.qLifetime.crolueKills || 0),
        Number(ctx.qProgress.citadel_sovereign || 0)
      );
      const met = Boolean(
        ctx.rankIdx >= 10 ||
        ctx.titleCount >= 6 ||
        (kills >= 1 && ctx.roomsCount >= 16)
      );
      return { met, progressText: met ? 'Unlocked' : `Singularity Rank OR ${Math.min(6, ctx.titleCount)}/6 titles` };
    }

    if (frameId === 'singularity_halo') {
      const met = Boolean(
        ctx.qLifetime.topOneReached ||
        ctx.unlockedTitles.has('apex_sovereign') ||
        ctx.titleCount >= 4 ||
        ctx.rankIdx >= 9
      );
      return { met, progressText: met ? 'Unlocked' : `#1 Rank OR ${Math.min(4, ctx.titleCount)}/4 titles` };
    }

    return { met: false, progressText: 'Locked' };
  }

  function isIconUnlocked(iconId) {
    const key = resolveIconKey(iconId);
    const meta = ICON_BY_ID[key];
    if (!meta) return false;
    if (meta.category === 'starter') return true;
    return Boolean(unlockedIcons[key]);
  }

  function isFrameUnlocked(frameId) {
    const key = resolveKnownFrameKey(frameId);
    const meta = key ? FRAME_BY_ID[key] : null;
    if (!meta) return false;
    if (meta.category === 'free') return true;
    return Boolean(unlockedFrames[key]);
  }

  const ICON_REGISTRY_KEY = 'bytebound-player-icons-v1';
  const FRAME_REGISTRY_KEY = 'bytebound-player-frames-v1';

  function readIconRegistry() {
    try {
      const parsed = JSON.parse(localStorage.getItem(ICON_REGISTRY_KEY) || '{}');
      return parsed && typeof parsed === 'object' ? parsed : {};
    } catch {
      return {};
    }
  }

  function readFrameRegistry() {
    try {
      const parsed = JSON.parse(localStorage.getItem(FRAME_REGISTRY_KEY) || '{}');
      return parsed && typeof parsed === 'object' ? parsed : {};
    } catch {
      return {};
    }
  }

  function resolveKnownIconKey(rawKey) {
    const clean = String(rawKey || '').trim().toLowerCase();
    if (!clean) return '';
    if (ICON_BY_ID[clean]) return clean;
    if (LEGACY_MAP[clean]) return LEGACY_MAP[clean];
    return '';
  }

  function syncPlayerIconRegistry() {
    const key = String(activeProfileId || '').trim().toLowerCase();
    if (!key) return;
    try {
      const map = readIconRegistry();
      if (ICON_BY_ID[equippedIconId]) {
        map[key] = equippedIconId;
      } else {
        delete map[key];
      }
      localStorage.setItem(ICON_REGISTRY_KEY, JSON.stringify(map));
    } catch {}
  }

  function syncPlayerFrameRegistry() {
    const key = String(activeProfileId || '').trim().toLowerCase();
    if (!key) return;
    try {
      const map = readFrameRegistry();
      if (equippedFrameId && FRAME_BY_ID[equippedFrameId]) {
        map[key] = equippedFrameId;
      } else {
        delete map[key];
      }
      localStorage.setItem(FRAME_REGISTRY_KEY, JSON.stringify(map));
    } catch {}
  }

  function rememberPlayerIcon(playerName, rawKey) {
    const key = String(playerName || '').trim().toLowerCase();
    const resolved = resolveKnownIconKey(rawKey);
    if (!key || !resolved) return;
    try {
      const map = readIconRegistry();
      if (map[key] !== resolved) {
        map[key] = resolved;
        localStorage.setItem(ICON_REGISTRY_KEY, JSON.stringify(map));
      }
    } catch {}
  }

  function rememberPlayerFrame(playerName, rawFrameKey, { overwrite = false } = {}) {
    const key = String(playerName || '').trim().toLowerCase();
    const resolved = resolveKnownFrameKey(rawFrameKey);
    if (!key) return;
    if (!resolved && !overwrite) return;
    try {
      const map = readFrameRegistry();
      if (resolved) {
        if (map[key] === resolved) return;
        map[key] = resolved;
      } else {
        if (!map[key]) return;
        delete map[key];
      }
      localStorage.setItem(FRAME_REGISTRY_KEY, JSON.stringify(map));
    } catch {}
  }

  function getPlayerIcon(playerName) {
    const key = String(playerName || '').trim().toLowerCase();
    if (!key) return '';
    if (activeProfileId && key === activeProfileId) return equippedIconId || '';
    const map = readIconRegistry();
    const fromReg = resolveKnownIconKey(map[key]);
    if (fromReg) return fromReg;
    try {
      const direct = localStorage.getItem(storageKeyAvatar(key)) || '';
      const fromDirect = resolveKnownIconKey(direct);
      if (fromDirect) return fromDirect;
    } catch {}
    return '';
  }

  function getPlayerFrame(playerName) {
    const key = String(playerName || '').trim().toLowerCase();
    if (!key) return '';
    if (activeProfileId && key === activeProfileId) return equippedFrameId || '';
    const map = readFrameRegistry();
    const fromReg = resolveKnownFrameKey(map[key]);
    if (fromReg) return fromReg;
    try {
      const direct = localStorage.getItem(storageKeyFrame(key)) || '';
      const fromDirect = resolveKnownFrameKey(direct);
      if (fromDirect) return fromDirect;
    } catch {}
    return '';
  }

  function persistLocal() {
    if (!activeProfileId) return;
    try {
      localStorage.setItem(storageKeyAvatar(activeProfileId), equippedIconId);
      localStorage.setItem(storageKeyUnlocks(activeProfileId), JSON.stringify(unlockedIcons));
      localStorage.setItem(storageKeyFrame(activeProfileId), equippedFrameId ? equippedFrameId : 'none');
      localStorage.setItem(storageKeyFrameUnlocks(activeProfileId), JSON.stringify(unlockedFrames));
      syncPlayerIconRegistry();
      syncPlayerFrameRegistry();
    } catch {}
  }

  function evaluateUnlocks({ silent = false } = {}) {
    const ctx = readProgressionContext();
    let changed = false;
    const nowIso = new Date().toISOString();
    for (const item of ICON_CATALOG) {
      if (item.category === 'starter') continue;
      if (unlockedIcons[item.id]) continue;
      if (getConditionStatus(item.id, ctx).met) {
        unlockedIcons[item.id] = nowIso;
        changed = true;
      }
    }
    for (const frame of FRAME_CATALOG) {
      if (frame.category === 'free') continue;
      if (unlockedFrames[frame.id]) continue;
      if (getFrameConditionStatus(frame.id, ctx).met) {
        unlockedFrames[frame.id] = nowIso;
        changed = true;
      }
    }
    if (changed) {
      persistLocal();
      if (!silent && modalOpen) renderModal();
    }
    return changed;
  }

  function syncBadgeUi() {
    const iconSlot = document.getElementById('playerBadgeIcon');
    const titleSlot = document.getElementById('playerBadgeTitle');
    const badgeBtn = document.getElementById('playerBadge');
    const meta = ICON_BY_ID[equippedIconId] || ICON_BY_ID.cpu;
    const frameMeta = equippedFrameId ? FRAME_BY_ID[equippedFrameId] : null;
    const equippedTitleId = global.ByteboundQuests?.getEquippedTitleId?.() || '';
    const titleObj = equippedTitleId ? global.ByteboundQuests?.getTitleById?.(equippedTitleId) : null;

    if (iconSlot) {
      iconSlot.innerHTML = renderFramedIconHtml(equippedIconId, 18, { frameId: equippedFrameId });
      iconSlot.className = `player-badge-icon ${meta.themeClass || 'pi-starter'}${equippedFrameId ? ' has-frame' : ''}`;
    }
    if (titleSlot) {
      if (equippedTitleId && global.ByteboundQuests?.renderTitleBadgeHtml) {
        titleSlot.innerHTML = global.ByteboundQuests.renderTitleBadgeHtml(equippedTitleId, { compact: true });
        titleSlot.hidden = false;
      } else {
        titleSlot.innerHTML = '';
        titleSlot.hidden = true;
      }
    }
    if (badgeBtn) {
      badgeBtn.dataset.iconId = equippedIconId;
      badgeBtn.dataset.frameId = equippedFrameId;
      badgeBtn.dataset.titleId = equippedTitleId;
      badgeBtn.classList.toggle('has-title', Boolean(equippedTitleId));
      const parts = [meta.name, frameMeta ? frameMeta.name : '', titleObj ? titleObj.label : ''].filter(Boolean);
      badgeBtn.title = `${parts.join(' · ')} — Click to customize Icons, Frames & Titles`;
    }
  }

  function selectProfile(profileId, cloudReview = null) {
    activeProfileId = String(profileId || '').trim().toLowerCase();
    unlockedIcons = {};
    unlockedFrames = {};
    let storedAvatar = '';
    let storedFrameRaw = null;
    if (activeProfileId) {
      try {
        storedAvatar = localStorage.getItem(storageKeyAvatar(activeProfileId)) || '';
        const rawUnlocks = JSON.parse(localStorage.getItem(storageKeyUnlocks(activeProfileId)) || '{}');
        if (rawUnlocks && typeof rawUnlocks === 'object' && !Array.isArray(rawUnlocks)) {
          for (const [id, ts] of Object.entries(rawUnlocks)) {
            if (ICON_BY_ID[id] && ts) unlockedIcons[id] = String(ts);
          }
        }
        storedFrameRaw = localStorage.getItem(storageKeyFrame(activeProfileId));
        const rawFrameUnlocks = JSON.parse(localStorage.getItem(storageKeyFrameUnlocks(activeProfileId)) || '{}');
        if (rawFrameUnlocks && typeof rawFrameUnlocks === 'object' && !Array.isArray(rawFrameUnlocks)) {
          for (const [fid, ts] of Object.entries(rawFrameUnlocks)) {
            if (FRAME_BY_ID[fid] && ts) unlockedFrames[fid] = String(ts);
          }
        }
      } catch {}
    }

    if (cloudReview && typeof cloudReview === 'object') {
      if (cloudReview.unlockedIcons && typeof cloudReview.unlockedIcons === 'object' && !Array.isArray(cloudReview.unlockedIcons)) {
        for (const [id, ts] of Object.entries(cloudReview.unlockedIcons)) {
          if (ICON_BY_ID[id] && ts && !unlockedIcons[id]) {
            unlockedIcons[id] = String(ts);
          }
        }
      }
      if (!storedAvatar && typeof cloudReview.playerAvatar === 'string' && cloudReview.playerAvatar.trim()) {
        storedAvatar = cloudReview.playerAvatar.trim();
      }
      if (cloudReview.unlockedFrames && typeof cloudReview.unlockedFrames === 'object' && !Array.isArray(cloudReview.unlockedFrames)) {
        for (const [fid, ts] of Object.entries(cloudReview.unlockedFrames)) {
          if (FRAME_BY_ID[fid] && ts && !unlockedFrames[fid]) {
            unlockedFrames[fid] = String(ts);
          }
        }
      }
      if (storedFrameRaw === null && typeof cloudReview.playerFrame === 'string' && cloudReview.playerFrame.trim()) {
        storedFrameRaw = cloudReview.playerFrame.trim();
      }
    }

    evaluateUnlocks({ silent: true });

    const candidate = storedAvatar ? resolveIconKey(storedAvatar) : defaultIconForName(activeProfileId || 'knight');
    equippedIconId = isIconUnlocked(candidate) ? candidate : defaultIconForName(activeProfileId || 'knight');
    previewIconId = equippedIconId;

    if (storedFrameRaw === null || storedFrameRaw === '') {
      equippedFrameId = FREE_FRAME_ID;
    } else if (String(storedFrameRaw).trim().toLowerCase() === 'none') {
      equippedFrameId = '';
    } else {
      const candidateFrame = resolveKnownFrameKey(storedFrameRaw);
      equippedFrameId = candidateFrame && isFrameUnlocked(candidateFrame) ? candidateFrame : FREE_FRAME_ID;
    }
    previewFrameId = equippedFrameId || FREE_FRAME_ID;

    persistLocal();
    syncBadgeUi();
    if (global.mpUI?.syncExternalAvatar) {
      global.mpUI.syncExternalAvatar(equippedIconId, { silentBroadcast: true });
    }
    if (global.mpUI?.syncExternalFrame) {
      global.mpUI.syncExternalFrame(equippedFrameId, { silentBroadcast: true });
    }
    if (modalOpen) renderModal();
    return equippedIconId;
  }

  function mergeCloudIcons(cloudReview) {
    if (!cloudReview || typeof cloudReview !== 'object') return false;
    let changed = false;
    if (cloudReview.unlockedIcons && typeof cloudReview.unlockedIcons === 'object' && !Array.isArray(cloudReview.unlockedIcons)) {
      for (const [id, ts] of Object.entries(cloudReview.unlockedIcons)) {
        if (ICON_BY_ID[id] && ts && !unlockedIcons[id]) {
          unlockedIcons[id] = String(ts);
          changed = true;
        }
      }
    }
    if (typeof cloudReview.playerAvatar === 'string' && cloudReview.playerAvatar.trim()) {
      const resolved = resolveIconKey(cloudReview.playerAvatar);
      if (isIconUnlocked(resolved) && resolved !== equippedIconId) {
        equippedIconId = resolved;
        previewIconId = resolved;
        changed = true;
      }
    }
    if (cloudReview.unlockedFrames && typeof cloudReview.unlockedFrames === 'object' && !Array.isArray(cloudReview.unlockedFrames)) {
      for (const [fid, ts] of Object.entries(cloudReview.unlockedFrames)) {
        if (FRAME_BY_ID[fid] && ts && !unlockedFrames[fid]) {
          unlockedFrames[fid] = String(ts);
          changed = true;
        }
      }
    }
    if (typeof cloudReview.playerFrame === 'string' && cloudReview.playerFrame.trim()) {
      const rawF = cloudReview.playerFrame.trim().toLowerCase();
      if (rawF === 'none') {
        if (equippedFrameId !== '') {
          equippedFrameId = '';
          changed = true;
        }
      } else {
        const resolvedFrame = resolveKnownFrameKey(rawF);
        if (resolvedFrame && isFrameUnlocked(resolvedFrame) && resolvedFrame !== equippedFrameId) {
          equippedFrameId = resolvedFrame;
          previewFrameId = resolvedFrame;
          changed = true;
        }
      }
    }
    if (changed) {
      persistLocal();
      syncBadgeUi();
      if (global.mpUI?.syncExternalAvatar) {
        global.mpUI.syncExternalAvatar(equippedIconId, { silentBroadcast: true });
      }
      if (global.mpUI?.syncExternalFrame) {
        global.mpUI.syncExternalFrame(equippedFrameId, { silentBroadcast: true });
      }
      if (modalOpen) renderModal();
    }
    return changed;
  }

  function equipIcon(iconId) {
    const key = resolveIconKey(iconId);
    evaluateUnlocks({ silent: true });
    if (!isIconUnlocked(key)) return false;
    equippedIconId = key;
    previewIconId = key;
    persistLocal();
    syncBadgeUi();
    if (global.mpUI?.syncExternalAvatar) {
      global.mpUI.syncExternalAvatar(equippedIconId);
    }
    if (typeof global.syncLeaderboardPlayerCosmetics === 'function') {
      global.syncLeaderboardPlayerCosmetics();
    }
    if (typeof global.pushUserProfileToSupabase === 'function') {
      Promise.resolve(global.pushUserProfileToSupabase()).catch(() => {});
    }
    if (modalOpen) renderModal();
    return true;
  }

  function equipFrame(frameId = '') {
    const clean = String(frameId || '').trim().toLowerCase();
    if (clean === '' || clean === 'none') {
      equippedFrameId = '';
      persistLocal();
      syncBadgeUi();
      if (global.mpUI?.syncExternalFrame) {
        global.mpUI.syncExternalFrame('');
      }
      if (typeof global.syncLeaderboardPlayerCosmetics === 'function') {
        global.syncLeaderboardPlayerCosmetics();
      }
      if (typeof global.pushUserProfileToSupabase === 'function') {
        Promise.resolve(global.pushUserProfileToSupabase()).catch(() => {});
      }
      if (modalOpen) renderModal();
      return true;
    }
    const fid = resolveKnownFrameKey(clean);
    evaluateUnlocks({ silent: true });
    if (!fid || !isFrameUnlocked(fid)) return false;
    equippedFrameId = fid;
    previewFrameId = fid;
    persistLocal();
    syncBadgeUi();
    if (global.mpUI?.syncExternalFrame) {
      global.mpUI.syncExternalFrame(equippedFrameId);
    }
    if (typeof global.syncLeaderboardPlayerCosmetics === 'function') {
      global.syncLeaderboardPlayerCosmetics();
    }
    if (typeof global.pushUserProfileToSupabase === 'function') {
      Promise.resolve(global.pushUserProfileToSupabase()).catch(() => {});
    }
    if (modalOpen) renderModal();
    return true;
  }

  function resetProfile() {
    const prevKey = activeProfileId;
    unlockedIcons = {};
    unlockedFrames = {};
    equippedIconId = defaultIconForName(prevKey || 'knight');
    previewIconId = equippedIconId;
    equippedFrameId = FREE_FRAME_ID;
    previewFrameId = FREE_FRAME_ID;
    if (prevKey) {
      for (const k of [
        storageKeyAvatar(prevKey),
        storageKeyUnlocks(prevKey),
        storageKeyFrame(prevKey),
        storageKeyFrameUnlocks(prevKey),
      ]) {
        try { localStorage.removeItem(k); } catch {}
      }
      try {
        const iconMap = readIconRegistry();
        if (iconMap[prevKey]) {
          delete iconMap[prevKey];
          localStorage.setItem(ICON_REGISTRY_KEY, JSON.stringify(iconMap));
        }
      } catch {}
      try {
        const frameMap = readFrameRegistry();
        if (frameMap[prevKey]) {
          delete frameMap[prevKey];
          localStorage.setItem(FRAME_REGISTRY_KEY, JSON.stringify(frameMap));
        }
      } catch {}
    }
    syncBadgeUi();
  }

  function renderIconCard(item, ctx) {
    const unlocked = isIconUnlocked(item.id);
    const equipped = equippedIconId === item.id;
    const previewing = previewIconId === item.id;
    const status = getConditionStatus(item.id, ctx);
    const classes = [
      'icon-tile',
      item.themeClass || 'pi-starter',
      unlocked ? 'is-unlocked' : 'is-locked',
      equipped ? 'is-equipped' : '',
      previewing ? 'is-previewing' : '',
    ].filter(Boolean).join(' ');

    return `
      <button
        type="button"
        class="${classes}"
        data-icon-pick="${esc(item.id)}"
        aria-pressed="${equipped ? 'true' : 'false'}"
        title="${esc(unlocked ? `${item.name} — Click to equip` : `${item.name} (Locked) — ${item.requirement}`)}"
      >
        <span class="icon-tile-art ${item.themeClass || 'pi-starter'}">
          ${renderFramedIconHtml(item.id, 38, { frameId: '' })}
          ${!unlocked ? '<span class="icon-tile-lock" aria-hidden="true">LOCK</span>' : ''}
        </span>
        <span class="icon-tile-meta">
          <strong class="icon-tile-name">${esc(item.name)}</strong>
          ${equipped
            ? '<span class="icon-tile-pill is-equipped">EQUIPPED</span>'
            : (unlocked
              ? `<span class="icon-tile-pill ${item.themeClass || 'pi-starter'}">${esc(item.category === 'starter' ? item.shortLabel : item.rarityLabel)}</span>`
              : `<span class="icon-tile-pill is-locked">${esc(status.progressText)}</span>`)}
        </span>
      </button>
    `;
  }

  function renderFrameCard(frame, ctx) {
    const unlocked = isFrameUnlocked(frame.id);
    const equipped = equippedFrameId === frame.id;
    const previewing = previewFrameId === frame.id;
    const status = getFrameConditionStatus(frame.id, ctx);
    const classes = [
      'icon-tile',
      'frame-tile',
      frame.themeClass || 'pi-starter',
      unlocked ? 'is-unlocked' : 'is-locked',
      equipped ? 'is-equipped' : '',
      previewing ? 'is-previewing' : '',
    ].filter(Boolean).join(' ');

    return `
      <button
        type="button"
        class="${classes}"
        data-frame-pick="${esc(frame.id)}"
        aria-pressed="${equipped ? 'true' : 'false'}"
        title="${esc(unlocked ? `${frame.name} — Click to equip` : `${frame.name} (Locked) — ${frame.requirement}`)}"
      >
        <span class="icon-tile-art frame-tile-art ${frame.themeClass || 'pi-starter'}">
          ${renderFramedIconHtml(equippedIconId, 36, { frameId: frame.id })}
          ${!unlocked ? '<span class="icon-tile-lock" aria-hidden="true">LOCK</span>' : ''}
        </span>
        <span class="icon-tile-meta">
          <strong class="icon-tile-name">${esc(frame.name)}</strong>
          ${equipped
            ? '<span class="icon-tile-pill is-equipped">EQUIPPED</span>'
            : (unlocked
              ? `<span class="icon-tile-pill ${frame.themeClass || 'pi-starter'}">${esc(frame.rarityLabel)}</span>`
              : `<span class="icon-tile-pill is-locked">${esc(status.progressText)}</span>`)}
        </span>
      </button>
    `;
  }

  function renderFramesSection(ctx) {
    const preview = FRAME_BY_ID[previewFrameId] || FRAME_BY_ID[equippedFrameId] || FRAME_CATALOG[0];
    const previewUnlocked = isFrameUnlocked(preview.id);
    const previewEquipped = equippedFrameId === preview.id;
    const previewStatus = getFrameConditionStatus(preview.id, ctx);

    const previewArtEl = document.getElementById('framePreviewArt');
    const previewRarityEl = document.getElementById('framePreviewRarity');
    const previewNameEl = document.getElementById('framePreviewName');
    const previewDescEl = document.getElementById('framePreviewDesc');
    const previewReqEl = document.getElementById('framePreviewReq');
    const previewActionBtn = document.getElementById('framePreviewEquipBtn');
    const unequipBtn = document.getElementById('frameUnequipBtn');
    const freeGridEl = document.getElementById('freeFramesGrid');
    const unlockableGridEl = document.getElementById('unlockableFramesGrid');

    if (previewArtEl) {
      previewArtEl.innerHTML = renderFramedIconHtml(equippedIconId, 52, { frameId: preview.id }) + (!previewUnlocked ? '<span class="icon-preview-lock" aria-hidden="true">LOCK</span>' : '');
      previewArtEl.className = `icon-preview-frame ${preview.themeClass || 'pi-starter'}${previewUnlocked ? '' : ' is-locked'}`;
    }
    if (previewRarityEl) {
      previewRarityEl.textContent = preview.rarityLabel;
      previewRarityEl.className = `icon-rarity-chip ${preview.themeClass || 'pi-starter'}`;
    }
    if (previewNameEl) previewNameEl.textContent = preview.name;
    if (previewDescEl) previewDescEl.textContent = preview.tagline;
    if (previewReqEl) {
      if (preview.category === 'free') {
        previewReqEl.textContent = 'Free starter frame · Leaves gaps so icon rarity border always shines through.';
        previewReqEl.className = 'icon-preview-req is-unlocked';
      } else if (previewUnlocked) {
        const unlockedDate = unlockedFrames[preview.id] ? new Date(unlockedFrames[preview.id]).toLocaleDateString() : '';
        previewReqEl.textContent = `Unlocked${unlockedDate ? ` (${unlockedDate})` : ''} — ${preview.requirement}`;
        previewReqEl.className = 'icon-preview-req is-unlocked';
      } else {
        previewReqEl.textContent = `Locked · ${preview.requirement} (${previewStatus.progressText})`;
        previewReqEl.className = 'icon-preview-req is-locked';
      }
    }
    if (previewActionBtn) {
      if (previewEquipped) {
        previewActionBtn.textContent = 'Equipped ✓';
        previewActionBtn.disabled = true;
      } else if (previewUnlocked) {
        previewActionBtn.textContent = 'Equip Frame';
        previewActionBtn.disabled = false;
      } else {
        previewActionBtn.textContent = 'Locked';
        previewActionBtn.disabled = true;
      }
    }
    if (unequipBtn) {
      unequipBtn.hidden = !equippedFrameId;
    }

    const freeFrames = FRAME_CATALOG.filter((f) => f.category === 'free');
    const unlockableFrames = FRAME_CATALOG.filter((f) => f.category !== 'free');
    if (freeGridEl) {
      freeGridEl.innerHTML = freeFrames.map((f) => renderFrameCard(f, ctx)).join('');
    }
    if (unlockableGridEl) {
      unlockableGridEl.innerHTML = unlockableFrames.map((f) => renderFrameCard(f, ctx)).join('');
    }
  }

  function renderTitlesSection() {
    const questsApi = global.ByteboundQuests;
    questsApi?.evaluatePrestigeTitles?.({ silent: true });
    const titles = Array.isArray(questsApi?.TITLES) ? questsApi.TITLES : [];
    const qState = questsApi?.getState?.() || {};
    const unlockedMap = qState.unlockedTitles || {};
    const equippedId = questsApi?.getEquippedTitleId?.() || '';
    const unlockedCount = titles.filter((t) => Boolean(unlockedMap[t.id])).length;

    const equippedBarEl = document.getElementById('profileEquippedTitleBar');
    const gridEl = document.getElementById('profileTitlesGrid');

    if (equippedBarEl) {
      if (equippedId && questsApi?.renderTitleBadgeHtml) {
        equippedBarEl.innerHTML = `
          <div class="profile-title-active-copy">
            <span class="profile-title-active-label">ACTIVE TITLE</span>
            ${questsApi.renderTitleBadgeHtml(equippedId)}
          </div>
          <button type="button" class="profile-title-clear-btn" data-profile-equip-title="">Unequip</button>
        `;
      } else {
        equippedBarEl.innerHTML = `
          <div class="profile-title-active-copy">
            <span class="profile-title-active-label">ACTIVE TITLE</span>
            <span class="profile-title-none">None equipped · Select any unlocked title below</span>
          </div>
        `;
      }
    }

    if (gridEl) {
      gridEl.innerHTML = titles.map((t) => {
        const unlocked = Boolean(unlockedMap[t.id]);
        const equipped = unlocked && equippedId === t.id;
        const badgeHtml = questsApi?.renderTitleBadgeHtml ? questsApi.renderTitleBadgeHtml(t.id) : `<span>${esc(t.name)}</span>`;
        const actionBtn = equipped
          ? `<button type="button" class="prestige-equip-btn is-equipped" data-profile-equip-title="">Equipped ✓</button>`
          : unlocked
            ? `<button type="button" class="prestige-equip-btn" data-profile-equip-title="${esc(t.id)}">Equip</button>`
            : `<span class="prestige-lock-chip">Locked</span>`;
        const footLeft = unlocked
          ? `<small>Unlocked ${new Date(unlockedMap[t.id]).toLocaleDateString()}</small>`
          : `<small class="is-muted">${esc(t.category)}</small>`;
        return `<article class="prestige-wardrobe-card profile-title-card${unlocked ? ' is-unlocked' : ' is-locked'}${equipped ? ' is-equipped' : ''}">
          <div class="prestige-wardrobe-top">
            ${badgeHtml}
            ${actionBtn}
          </div>
          <p class="prestige-wardrobe-req">${esc(t.requirement)}</p>
          <div class="prestige-wardrobe-foot">
            ${footLeft}
          </div>
        </article>`;
      }).join('');
    }

    return { unlockedCount, totalCount: titles.length };
  }

  function renderModal() {
    if (renderingModal) return;
    const modal = document.getElementById('iconChangerModal');
    if (!modal) return;
    renderingModal = true;
    try {
      evaluateUnlocks({ silent: true });
      const ctx = readProgressionContext();

      const playerName = global.activePlayerName || 'KNIGHT';
      const equippedMeta = ICON_BY_ID[equippedIconId] || ICON_BY_ID.cpu;
      const equippedTitleId = global.ByteboundQuests?.getEquippedTitleId?.() || '';

      const sideIconEl = document.getElementById('profileSidebarIcon');
      const sideNameEl = document.getElementById('profileSidebarName');
      const sideTitleEl = document.getElementById('profileSidebarTitle');
      if (sideIconEl) {
        sideIconEl.innerHTML = renderFramedIconHtml(equippedIconId, 34, { frameId: equippedFrameId });
        sideIconEl.className = `profile-sidebar-avatar ${equippedMeta.themeClass || 'pi-starter'}${equippedFrameId ? ' has-frame' : ''}`;
      }
      if (sideNameEl) sideNameEl.textContent = playerName;
      if (sideTitleEl) {
        if (equippedTitleId && global.ByteboundQuests?.renderTitleBadgeHtml) {
          sideTitleEl.innerHTML = global.ByteboundQuests.renderTitleBadgeHtml(equippedTitleId, { compact: true });
          sideTitleEl.hidden = false;
        } else {
          sideTitleEl.innerHTML = '<span class="profile-sidebar-notitle">No Title</span>';
          sideTitleEl.hidden = false;
        }
      }

      const starterIcons = ICON_CATALOG.filter((i) => i.category === 'starter');
      const uniqueIcons = ICON_CATALOG.filter((i) => i.category === 'unlockable');
      const unlockedIconsCount = ICON_CATALOG.filter((i) => isIconUnlocked(i.id)).length;
      const unlockedFramesCount = FRAME_CATALOG.filter((f) => isFrameUnlocked(f.id)).length;
      renderFramesSection(ctx);
      const titlesStats = renderTitlesSection();
      syncBadgeUi();

      const navIconsCountEl = document.getElementById('profileNavIconsCount');
      const navFramesCountEl = document.getElementById('profileNavFramesCount');
      const navTitlesCountEl = document.getElementById('profileNavTitlesCount');
      if (navIconsCountEl) navIconsCountEl.textContent = `${unlockedIconsCount}/${ICON_CATALOG.length}`;
      if (navFramesCountEl) navFramesCountEl.textContent = `${unlockedFramesCount}/${FRAME_CATALOG.length}`;
      if (navTitlesCountEl) navTitlesCountEl.textContent = `${titlesStats.unlockedCount}/${titlesStats.totalCount}`;

      modal.querySelectorAll('[data-profile-tab]').forEach((btn) => {
        const isActive = btn.dataset.profileTab === activeTab;
        btn.classList.toggle('is-active', isActive);
        btn.setAttribute('aria-selected', String(isActive));
      });

      const iconsPane = document.getElementById('profileTabIcons');
      const framesPane = document.getElementById('profileTabFrames');
      const titlesPane = document.getElementById('profileTabTitles');
      if (iconsPane) iconsPane.hidden = activeTab !== 'icons';
      if (framesPane) framesPane.hidden = activeTab !== 'frames';
      if (titlesPane) titlesPane.hidden = activeTab !== 'titles';

      const titleHeadingEl = document.getElementById('iconChangerTitle');
      const eyebrowEl = document.getElementById('iconChangerEyebrow');
      const countBadgeEl = document.getElementById('iconUnlockedCount');
      if (activeTab === 'frames') {
        if (eyebrowEl) eyebrowEl.textContent = 'BORDER ORNAMENTS';
        if (titleHeadingEl) titleHeadingEl.textContent = 'Icon Frames';
        if (countBadgeEl) countBadgeEl.textContent = `${unlockedFramesCount} / ${FRAME_CATALOG.length} UNLOCKED`;
      } else if (activeTab === 'titles') {
        if (eyebrowEl) eyebrowEl.textContent = 'PRESTIGE WARDROBE';
        if (titleHeadingEl) titleHeadingEl.textContent = 'Prestige Titles';
        if (countBadgeEl) countBadgeEl.textContent = `${titlesStats.unlockedCount} / ${titlesStats.totalCount} UNLOCKED`;
      } else {
        if (eyebrowEl) eyebrowEl.textContent = 'AVATAR LOADOUT';
        if (titleHeadingEl) titleHeadingEl.textContent = 'Player Icons';
        if (countBadgeEl) countBadgeEl.textContent = `${unlockedIconsCount} / ${ICON_CATALOG.length} UNLOCKED`;
      }

      const preview = ICON_BY_ID[previewIconId] || ICON_BY_ID[equippedIconId] || ICON_BY_ID.cpu;
      const previewUnlocked = isIconUnlocked(preview.id);
      const previewEquipped = equippedIconId === preview.id;
      const previewStatus = getConditionStatus(preview.id, ctx);

      const previewArtEl = document.getElementById('iconPreviewArt');
      const previewRarityEl = document.getElementById('iconPreviewRarity');
      const previewNameEl = document.getElementById('iconPreviewName');
      const previewDescEl = document.getElementById('iconPreviewDesc');
      const previewReqEl = document.getElementById('iconPreviewReq');
      const previewActionBtn = document.getElementById('iconPreviewEquipBtn');
      const starterGridEl = document.getElementById('starterIconsGrid');
      const uniqueGridEl = document.getElementById('unlockableIconsGrid');

      if (previewArtEl) {
        previewArtEl.innerHTML = renderFramedIconHtml(preview.id, 52, { frameId: equippedFrameId }) + (!previewUnlocked ? '<span class="icon-preview-lock" aria-hidden="true">LOCK</span>' : '');
        previewArtEl.className = `icon-preview-frame ${preview.themeClass || 'pi-starter'}${previewUnlocked ? '' : ' is-locked'}`;
      }
      if (previewRarityEl) {
        previewRarityEl.textContent = preview.rarityLabel;
        previewRarityEl.className = `icon-rarity-chip ${preview.themeClass || 'pi-starter'}`;
      }
      if (previewNameEl) previewNameEl.textContent = preview.name;
      if (previewDescEl) previewDescEl.textContent = preview.tagline;
      if (previewReqEl) {
        if (preview.category === 'starter') {
          previewReqEl.textContent = 'Available to all players · Synced across Topbar, Leaderboards & 1v1 Arena.';
          previewReqEl.className = 'icon-preview-req is-unlocked';
        } else if (previewUnlocked) {
          const unlockedDate = unlockedIcons[preview.id] ? new Date(unlockedIcons[preview.id]).toLocaleDateString() : '';
          previewReqEl.textContent = `Unlocked${unlockedDate ? ` (${unlockedDate})` : ''} — ${preview.requirement}`;
          previewReqEl.className = 'icon-preview-req is-unlocked';
        } else {
          previewReqEl.textContent = `Locked · ${preview.requirement} (${previewStatus.progressText})`;
          previewReqEl.className = 'icon-preview-req is-locked';
        }
      }
      if (previewActionBtn) {
        if (previewEquipped) {
          previewActionBtn.textContent = 'Equipped ✓';
          previewActionBtn.disabled = true;
        } else if (previewUnlocked) {
          previewActionBtn.textContent = 'Equip Icon';
          previewActionBtn.disabled = false;
        } else {
          previewActionBtn.textContent = 'Locked';
          previewActionBtn.disabled = true;
        }
      }
      if (starterGridEl) {
        starterGridEl.innerHTML = starterIcons.map((item) => renderIconCard(item, ctx)).join('');
      }
      if (uniqueGridEl) {
        uniqueGridEl.innerHTML = uniqueIcons.map((item) => renderIconCard(item, ctx)).join('');
      }
    } finally {
      renderingModal = false;
    }
  }

  function openModal(triggerEl = null, initialTab = 'icons') {
    const modal = document.getElementById('iconChangerModal');
    if (!modal) return;
    lastTriggerEl = triggerEl || document.activeElement;
    activeTab = (initialTab === 'titles' || initialTab === 'frames') ? initialTab : 'icons';
    previewIconId = equippedIconId;
    previewFrameId = equippedFrameId || FREE_FRAME_ID;
    modalOpen = true;
    modal.hidden = false;
    modal.setAttribute('aria-hidden', 'false');
    renderModal();
    document.getElementById('closeIconChangerBtn')?.focus();
  }

  function closeModal({ restoreFocus = true } = {}) {
    const modal = document.getElementById('iconChangerModal');
    if (!modal) return;
    const wasOpen = modalOpen || !modal.hidden;
    modalOpen = false;
    modal.hidden = true;
    modal.setAttribute('aria-hidden', 'true');
    if (wasOpen && restoreFocus && lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
      try { lastTriggerEl.focus(); } catch {}
    }
    lastTriggerEl = null;
  }

  function bindEvents() {
    const modal = document.getElementById('iconChangerModal');
    const closeBtn = document.getElementById('closeIconChangerBtn');
    const doneBtn = document.getElementById('doneIconChangerBtn');
    const equipBtn = document.getElementById('iconPreviewEquipBtn');
    const equipFrameBtn = document.getElementById('framePreviewEquipBtn');
    const unequipFrameBtn = document.getElementById('frameUnequipBtn');
    const playerBadgeBtn = document.getElementById('playerBadge');

    playerBadgeBtn?.addEventListener('click', () => {
      if (typeof global.hideUiHoverBubble === 'function') global.hideUiHoverBubble();
      openModal(playerBadgeBtn, 'icons');
    });

    closeBtn?.addEventListener('click', () => closeModal());
    doneBtn?.addEventListener('click', () => closeModal());
    modal?.addEventListener('click', (event) => {
      if (event.target === modal) {
        closeModal();
        return;
      }
      const tabBtn = event.target.closest('[data-profile-tab]');
      if (tabBtn) {
        const rawTab = tabBtn.dataset.profileTab;
        const nextTab = (rawTab === 'titles' || rawTab === 'frames') ? rawTab : 'icons';
        if (activeTab !== nextTab) {
          activeTab = nextTab;
          renderModal();
        }
        return;
      }
      const titleBtn = event.target.closest('[data-profile-equip-title]');
      if (titleBtn) {
        const tid = titleBtn.dataset.profileEquipTitle || '';
        global.ByteboundQuests?.equipTitle?.(tid);
        syncBadgeUi();
        renderModal();
        return;
      }
      const frameTile = event.target.closest('[data-frame-pick]');
      if (frameTile) {
        const pickedFrame = frameTile.dataset.framePick;
        if (!FRAME_BY_ID[pickedFrame]) return;
        previewFrameId = pickedFrame;
        if (isFrameUnlocked(pickedFrame)) {
          equipFrame(pickedFrame);
        } else {
          renderModal();
        }
        return;
      }
      const tile = event.target.closest('[data-icon-pick]');
      if (!tile) return;
      const picked = tile.dataset.iconPick;
      if (!ICON_BY_ID[picked]) return;
      previewIconId = picked;
      if (isIconUnlocked(picked)) {
        equipIcon(picked);
      } else {
        renderModal();
      }
    });

    equipBtn?.addEventListener('click', () => {
      if (previewIconId && isIconUnlocked(previewIconId)) {
        equipIcon(previewIconId);
      }
    });

    equipFrameBtn?.addEventListener('click', () => {
      if (previewFrameId && isFrameUnlocked(previewFrameId)) {
        equipFrame(previewFrameId);
      }
    });

    unequipFrameBtn?.addEventListener('click', () => {
      equipFrame('');
    });

    global.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && modalOpen) {
        event.preventDefault();
        closeModal();
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      bindEvents();
      syncBadgeUi();
    });
  } else {
    bindEvents();
    syncBadgeUi();
  }

  const AVATAR_PALETTES = Object.fromEntries(
    ICON_CATALOG.map((item) => [item.id, { label: item.name, ...item.colors }])
  );

  global.ByteboundIcons = {
    CATALOG: ICON_CATALOG,
    BY_ID: ICON_BY_ID,
    STARTER_IDS,
    FRAMES: FRAME_CATALOG,
    FRAME_BY_ID,
    FREE_FRAME_ID,
    resolveIconKey,
    resolveKnownFrameKey,
    defaultIconForName,
    renderIconSvg,
    renderFrameSvg,
    renderFramedIconHtml,
    selectProfile,
    mergeCloudIcons,
    evaluateUnlocks,
    isIconUnlocked,
    isFrameUnlocked,
    getEquippedIconId: () => equippedIconId,
    getEquippedFrameId: () => equippedFrameId,
    getPlayerIcon,
    getPlayerFrame,
    rememberPlayerIcon,
    rememberPlayerFrame,
    getUnlockedIconsMap: () => ({ ...unlockedIcons }),
    getUnlockedFramesMap: () => ({ ...unlockedFrames }),
    getActiveTab: () => activeTab,
    equipIcon,
    equipFrame,
    resetProfile,
    syncBadgeUi,
    refreshModal: () => { if (modalOpen) renderModal(); },
    openModal,
    closeModal,
    isOpen: () => modalOpen,
  };

  global.ByteboundPixelAvatar = {
    renderPixelAvatar: (rawKey, size = 40, frameId = '') => renderFramedIconHtml(rawKey, size, { frameId }),
    resolveAvatarKey: resolveIconKey,
    avatarKeyForName: defaultIconForName,
    AVATAR_PALETTES,
  };
})(window);

import { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { NewYearBackdrop } from './components/NewYearBackdrop';
import { AsadoBackdrop } from './components/AsadoBackdrop';
import { RiverBackdrop } from './components/RiverBackdrop';
import { ThronesBackdrop } from './components/ThronesBackdrop';
import { ClaudeBackdrop } from './components/ClaudeBackdrop';
import { RoyalBackdrop } from './components/RoyalBackdrop';
import { SeasonBackdrop } from './components/SeasonBackdrop';

import { WheelCanvas } from './components/WheelCanvas';
import { WinnerModal } from './components/WinnerModal';
import { WinnerToast } from './components/WinnerToast';
import { PaletteSelector } from './components/PaletteSelector';
import { PaletteModal } from './components/PaletteModal';
import { NamesModal } from './components/NamesModal';
import { DailyEndScreen } from './components/DailyEndScreen';
import { SummaryModal } from './components/SummaryModal';
import {
  DRIVER_NAMES,
  getDriverImage,
  getGotImage,
  formatGotDisplayName,
  resolveDriverName,
} from './components/drivers';
import { PALETTES, PALETTE_IDS } from './components/palettes';
import { securePick } from './utils/secureRandom';

const STORAGE_KEY = 'wheel-names';
const DAILY_LOG_KEY = 'wheel-daily-log';

// el resumen vale solo para el día en que se hizo
const loadDailyLog = () => {
  try {
    const stored = JSON.parse(localStorage.getItem(DAILY_LOG_KEY));
    return stored?.date === new Date().toDateString() ? stored.turns : [];
  } catch {
    return [];
  }
};
const PALETTE_ROTATION_MS = 1800;
const HOGWARTS_HOUSES = [
  {
    id: 'gryffindor',
    name: 'Gryffindor',
    logo: '/houses/Gryffindor.png',
    theme: {
      accent: '#ae0001',
      accentHover: '#d01416',
      text: '#ffcc00',
      border: '#740001',
      confetti: ['#ae0001', '#740001', '#ffcc00', '#d3a625', '#f8e6a0'],
    },
  },
  {
    id: 'hufflepuff',
    name: 'Hufflepuff',
    logo: '/houses/Hufflepuff.png',
    theme: {
      accent: '#ecb939',
      accentHover: '#f5cb62',
      text: '#ffd96a',
      border: '#726255',
      confetti: ['#ecb939', '#f0c75e', '#726255', '#372e29', '#fff0c2'],
    },
  },
  {
    id: 'ravenclaw',
    name: 'Ravenclaw',
    logo: '/houses/Ravenclaw.png',
    theme: {
      accent: '#0e1a40',
      accentHover: '#1b2f70',
      text: '#946b2d',
      border: '#5d5d5d',
      confetti: ['#0e1a40', '#1b2f70', '#946b2d', '#d8b26e', '#f1e2c2'],
    },
  },
  {
    id: 'slytherin',
    name: 'Slytherin',
    logo: '/houses/Slytherin.png',
    theme: {
      accent: '#1a472a',
      accentHover: '#25633b',
      text: '#c0c0c0',
      border: '#5d5d5d',
      confetti: ['#1a472a', '#25633b', '#5d5d5d', '#c0c0c0', '#f3f3f3'],
    },
  },
];

const GOT_FACTIONS = [
  {
    id: 'lannister',
    name: 'Lannister',
    displayLabel: 'Lannister',
    imageFolder: 'Lannister',
    logo: '/GOT/Logo Lannister.png',
    nameFormat: 'suffix',
    theme: {
      accent: '#9b111e',
      accentHover: '#b80c09',
      text: '#d4af37',
      border: '#5c0a0f',
      confetti: ['#9b111e', '#7f0922', '#d4af37', '#1a1a1a', '#f5e6c8'],
    },
  },
  {
    id: 'stark',
    name: 'Stark',
    displayLabel: 'Stark',
    imageFolder: 'Stark',
    logo: '/GOT/Logo Stark.png',
    nameFormat: 'suffix',
    theme: {
      accent: '#4a4a4a',
      accentHover: '#6b6b6b',
      text: '#c8c8c8',
      border: '#2b2b2b',
      confetti: ['#2b2b2b', '#4a4a4a', '#8b9aab', '#c8c8c8', '#e8e8e8'],
    },
  },
  {
    id: 'whitewalker',
    name: 'Whitewalker',
    displayLabel: 'Whitewalker',
    imageFolder: 'Whitewalkers',
    nameFormat: 'prefix',
    theme: {
      accent: '#6b8cae',
      accentHover: '#8aa8c8',
      text: '#e8f4fc',
      border: '#3d5a73',
      confetti: ['#a8c8e8', '#6b8cae', '#3d5a73', '#e8f4fc', '#c5d8eb'],
    },
  },
];

const FOOTBALL_TEAMS = [
  {
    id: 'boca',
    name: 'Boca Juniors',
    logo: '/Teams/Boca.png',
    theme: { confetti: ['#0033a0', '#fcd116', '#ffffff', '#001b5e', '#f7c948'] },
  },
  {
    id: 'river',
    name: 'River Plate',
    logo: '/Teams/River.png',
    theme: { confetti: ['#ffffff', '#d00027', '#1a1a1a', '#f0f0f0', '#b30020'] },
  },
  {
    id: 'barcelona',
    name: 'Barcelona',
    logo: '/Teams/Barcelona.png',
    theme: { confetti: ['#a50044', '#004d98', '#edbb00', '#8b0038', '#003a73'] },
  },
  {
    id: 'realMadrid',
    name: 'Real Madrid',
    logo: '/Teams/RealMadrid.png',
    theme: { confetti: ['#ffffff', '#d4af37', '#4b65a8', '#e8e8e8', '#b8942f'] },
  },
  {
    id: 'manchesterCity',
    name: 'Manchester City',
    logo: '/Teams/ManchesterCity.png',
    theme: { confetti: ['#6cabdd', '#1c2c5b', '#ffffff', '#8ec3ea', '#122045'] },
  },
  {
    id: 'manchesterUnited',
    name: 'Manchester United',
    logo: '/Teams/Manchester%20United.png',
    theme: { confetti: ['#da291c', '#fbe122', '#000000', '#b12016', '#f5cf3d'] },
  },
  {
    id: 'colon',
    name: 'Colon',
    logo: '/Teams/Colon.png',
    theme: { confetti: ['#7f1121', '#000000', '#ffffff', '#5c0c18', '#d8d8d8'] },
  },
  {
    id: 'union',
    name: 'Union',
    logo: '/Teams/Union.png',
    theme: { confetti: ['#d71920', '#ffffff', '#1a1a1a', '#b01419', '#e9e9e9'] },
  },
  {
    id: 'barracas',
    name: 'Barracas Central',
    logo: '/Teams/Barracas.png',
    theme: { confetti: ['#ce1126', '#ffffff', '#121212', '#a20d1e', '#ececec'] },
  },
];

const pickFootballTeam = (usedIds) => {
  const available = FOOTBALL_TEAMS.filter((team) => !usedIds.includes(team.id));

  if (available.length === 0) {
    const team = securePick(FOOTBALL_TEAMS);
    return { team, usedIds: [team.id] };
  }

  const team = securePick(available);
  return { team, usedIds: [...usedIds, team.id] };
};

const WheelOfNames = () => {
  const [names, setNames] = useState(DRIVER_NAMES);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      const parsed = stored ? JSON.parse(stored) : null;

      if (Array.isArray(parsed) && parsed.length > 0) {
        const deduped = [];
        const seen = new Set();

        for (const name of parsed) {
          const rev = name.split("").reverse().join("");
          const key = name < rev ? `${name}|${rev}` : `${rev}|${name}`;

          if (seen.has(key)) continue;

          seen.add(key);

          if (DRIVER_NAMES.includes(name)) {
            deduped.push(name);
          } else if (DRIVER_NAMES.includes(rev)) {
            deduped.push(rev);
          } else {
            deduped.push(name);
          }
        }

        const hasOriginalNames = DRIVER_NAMES.some((name) =>
          deduped.includes(name),
        );

        if (hasOriginalNames) {
          DRIVER_NAMES.forEach((name) => {
            if (!deduped.includes(name)) {
              deduped.push(name);
            }
          });
        }

        setNames(deduped);
      }
    } catch {
      // Ignorar errores de localStorage
    }
  }, []);

  const [mirrored, setMirrored] = useState(false);

  const displayNames = mirrored
    ? names.map((n) => n.split("").reverse().join(""))
    : names;

  const [spinning, setSpinning] = useState(false);
  const [winner, setWinner] = useState(null);
  const [winnerBadge, setWinnerBadge] = useState(null);
  const [winnerConfettiColors, setWinnerConfettiColors] = useState(null);
  const [pastWinners, setPastWinners] = useState([]);
  const [usedFootballTeamIds, setUsedFootballTeamIds] = useState([]);
  const [toast, setToast] = useState(null);
  const modalOpenedAt = useRef(null);

  const [dailyLog, setDailyLog] = useState(loadDailyLog);
  const [summaryOpen, setSummaryOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(DAILY_LOG_KEY, JSON.stringify({ date: new Date().toDateString(), turns: dailyLog }));
    } catch {
      // Ignorar errores de localStorage
    }
  }, [dailyLog]);

  const logTurn = (name, { promoted, remainingSeconds = 0 }) => {
    const seconds = Math.round((Date.now() - (modalOpenedAt.current ?? Date.now())) / 1000);
    const over = Math.max(0, -remainingSeconds);
    setDailyLog((prev) => [...prev, { name, seconds, over, promoted: Boolean(promoted) }]);
  };

  const [paletteId, setPaletteId] = useState('argentina');

  useEffect(() => {
    const randomId = securePick(PALETTE_IDS);

    setPaletteId(randomId);
  }, []);

  const [paletteModalOpen, setPaletteModalOpen] = useState(false);
  const [namesModalOpen, setNamesModalOpen] = useState(false);
  const [harryPaletteStep, setHarryPaletteStep] = useState(0);

  const formatClock = () => {
    const now = new Date();
    return `${now.getHours()}:${now.getMinutes().toString().padStart(2, '0')}`;
  };

  const [clock, setClock] = useState(formatClock);

  useEffect(() => {
    const id = setInterval(() => setClock(formatClock()), 10_000);
    return () => clearInterval(id);
  }, []);

  const setPalette = (id) => setPaletteId(id);
  const isHarryPotterWheel = paletteId === 'harryPotter';
  const isFootballTeamsWheel = paletteId === 'footballTeams';
  const isGotWheel = paletteId === 'got';
  const isVegasWheel = paletteId === 'vegas';
  const currentPalette = PALETTES[paletteId] ?? PALETTES.argentina;
  const paletteColors = useMemo(() => {
    const shouldAnimatePalette = isHarryPotterWheel || isFootballTeamsWheel;

    if (!shouldAnimatePalette) {
      return currentPalette.colors;
    }

    return currentPalette.colors.map(
      (_, index, colors) => colors[(index + harryPaletteStep) % colors.length],
    );
  }, [isHarryPotterWheel, isFootballTeamsWheel, currentPalette.colors, harryPaletteStep]);
  const palettePointer = currentPalette.pointer ?? null;
  const palettePointerClass = currentPalette.pointerClass ?? null;
  const palettePointerType = currentPalette.pointerType ?? null;
  const paletteCenter = currentPalette.center ?? null;
  const paletteWheelStyle = currentPalette.wheelStyle ?? null;

  useEffect(() => {
    if (!isHarryPotterWheel && !isFootballTeamsWheel && !isGotWheel) {
      setHarryPaletteStep(0);
      return () => {};
    }

    if (spinning) {
      return () => {};
    }

    const intervalId = setInterval(() => {
      setHarryPaletteStep((prev) => prev + 1);
    }, PALETTE_ROTATION_MS);

    return () => clearInterval(intervalId);
  }, [isHarryPotterWheel, isFootballTeamsWheel, isGotWheel, spinning]);

  const handleRandomPalette = () => {
    const others = PALETTE_IDS.filter((id) => id !== paletteId);
    setPaletteId(securePick(others));
  };

  const saveNames = (newNames) => {
    setNames(newNames);

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newNames));
    } catch {
      // Ignorar errores de localStorage
    }
  };

  const handleAdd = (name) => saveNames([...names, name]);

  const handleRemove = (index) =>
    saveNames(names.filter((_, i) => i !== index));

  const handleUpdate = (index, name) => {
    const updated = Array.from(names);

    updated[index] = name;
    saveNames(updated);
  };

  const handleMirror = () => {
    setMirrored((prev) => !prev);
  };

  const handleReset = () => {
    setPastWinners([]);
    setUsedFootballTeamIds([]);
    saveNames(DRIVER_NAMES);
  };

  const handleSpin = () => {
    if (spinning || names.length < 1) {
      return;
    }

    setSpinning(true);
  };

  const handleSpinEnd = (winnerName, badgeIndex) => {
    let selectedBadge = null;
    let newUsedIds = usedFootballTeamIds;

    if (isFootballTeamsWheel && badgeIndex >= 0 && badgeIndex < FOOTBALL_TEAMS.length) {
      const segmentTeam = FOOTBALL_TEAMS[badgeIndex];
      if (!newUsedIds.includes(segmentTeam.id)) {
        selectedBadge = segmentTeam;
        newUsedIds = [...newUsedIds, segmentTeam.id];
      } else {
        const { team, usedIds } = pickFootballTeam(newUsedIds);
        selectedBadge = team;
        newUsedIds = usedIds;
      }
    } else if (isHarryPotterWheel && badgeIndex >= 0 && badgeIndex < HOGWARTS_HOUSES.length) {
      selectedBadge = HOGWARTS_HOUSES[badgeIndex];
    } else if (isGotWheel && badgeIndex >= 0 && badgeIndex < GOT_FACTIONS.length) {
      selectedBadge = GOT_FACTIONS[badgeIndex];
    } else if (isGotWheel) {
      selectedBadge = securePick(GOT_FACTIONS);
    }

    if (newUsedIds !== usedFootballTeamIds) {
      setUsedFootballTeamIds(newUsedIds);
    }

    setSpinning(false);
    setWinner(winnerName);
    setWinnerBadge(selectedBadge);
    setWinnerConfettiColors(
      selectedBadge?.theme?.confetti
        ? selectedBadge.theme.confetti
        : paletteColors,
    );
    modalOpenedAt.current = Date.now();
  };

  const handleClose = ({ telegramWalking, promoted, remainingSeconds } = {}) => {
    logTurn(mirrored ? winner.split("").reverse().join("") : winner, { promoted, remainingSeconds });
    const elapsed = Date.now() - (modalOpenedAt.current ?? 0);

    if (promoted) {
      setToast({ name: winner, image: '/Afuera.png' });
    } else if (telegramWalking) {
      setToast({ name: winner, image: '/MuchoTexto.jpg' });
    } else if (elapsed < 10000) {
      setToast({ name: winner });
    }

    setWinner(null);
    setWinnerBadge(null);
    setWinnerConfettiColors(null);
  };

  const handleDismissToast = useCallback(() => setToast(null), []);

  const handleRestore = (name, index) => {
    setPastWinners((prev) => prev.filter((_, i) => i !== index));
    saveNames([...names, name]);
  };

  const handleRemoveAndClose = ({ telegramWalking, promoted, remainingSeconds } = {}) => {
    const elapsed = Date.now() - (modalOpenedAt.current ?? 0);
    const originalName = mirrored ? winner.split("").reverse().join("") : winner;

    if (promoted) {
      setToast({ name: winner, image: '/Afuera.png' });
    } else if (telegramWalking) {
      setToast({ name: winner, image: '/MuchoTexto.jpg' });
    } else if (elapsed < 10000) {
      setToast({ name: winner });
    }

    logTurn(originalName, { promoted, remainingSeconds });
    // al pasar el último, se muestra el resumen
    if (names.every((n) => n === originalName)) setSummaryOpen(true);
    saveNames(names.filter((n) => n !== originalName));
    setPastWinners((prev) => [...prev, originalName]);
    setWinner(null);
    setWinnerBadge(null);
    setWinnerConfettiColors(null);
  };

  return (
    <div className="wheel-page" data-palette={paletteId}>
      {paletteId === 'anioNuevo' && <NewYearBackdrop variant="page" />}
      {paletteId === 'asado' && <AsadoBackdrop variant="page" />}
      {paletteId === 'river' && <RiverBackdrop variant="page" />}
      {paletteId === 'got' && <ThronesBackdrop variant="page" />}
      {paletteId === 'claude' && <ClaudeBackdrop variant="page" />}
      {paletteId === 'realeza' && <RoyalBackdrop variant="page" />}
      <SeasonBackdrop theme={paletteId} variant="page" />
      <div className="wheel-page__header-left">
        <h1 className="wheel-page__title">DREAM TEAM DAILY</h1>
      </div>
      <PaletteSelector
        onOpenModal={() => setPaletteModalOpen(true)}
        onRandom={handleRandomPalette}
        onOpenNames={() => setNamesModalOpen(true)}
        onMirror={handleMirror}
        nameCount={names.length}
        onOpenSummary={() => setSummaryOpen(true)}
        turnCount={dailyLog.length}
      />

      <div className="wheel-page__layout">
        <div className="wheel-page__left">
          {names.length >= 1 ? (
            <WheelCanvas
              names={displayNames}
              spinning={spinning}
              onSpinEnd={handleSpinEnd}
              onClick={handleSpin}
              colors={paletteColors}
              pointer={palettePointer}
              pointerClass={palettePointerClass}
              pointerType={palettePointerType}
              center={paletteCenter}
              wheelStyle={paletteWheelStyle}
              segmentLogos={
                isFootballTeamsWheel
                  ? FOOTBALL_TEAMS.map((team) => team.logo)
                  : isHarryPotterWheel
                    ? HOGWARTS_HOUSES.map((house) => house.logo)
                    : isGotWheel
                      ? GOT_FACTIONS.map((f) => f.logo)
                      : null
              }
              logoRotationStep={
                isFootballTeamsWheel || isHarryPotterWheel || isGotWheel
                  ? harryPaletteStep
                  : 0
              }
            />
          ) : (
            <DailyEndScreen />
          )}
        </div>
      </div>

      <WinnerModal
        winner={winner}
        winnerDisplayName={
          winner && isGotWheel && winnerBadge
            ? formatGotDisplayName(resolveDriverName(winner), winnerBadge)
            : winner && isHarryPotterWheel && winnerBadge
              ? `${winner} ${winnerBadge.name}`
              : winner && paletteId === 'superheroe'
                ? `Super ${winner}`
                : winner
        }
        winnerImage={
          winner
            ? isGotWheel && winnerBadge
              ? getGotImage(winner, winnerBadge.imageFolder)
              : getDriverImage(winner)
            : null
        }
        winnerBadge={winnerBadge}
        themeId={paletteId}
        isVegasTheme={isVegasWheel}
        onClose={handleClose}
        onRemoveAndClose={handleRemoveAndClose}
        confettiColors={winnerConfettiColors ?? paletteColors}
      />
      {toast && (
        <WinnerToast
          name={toast.name}
          image={toast.image}
          right={toast.right}
          onDismiss={handleDismissToast}
        />
      )}
      {paletteModalOpen && (
        <PaletteModal
          value={paletteId}
          onChange={setPalette}
          onClose={() => setPaletteModalOpen(false)}
        />
      )}
      {namesModalOpen && (
        <NamesModal
          names={names}
          onAdd={handleAdd}
          onRemove={handleRemove}
          onUpdate={handleUpdate}
          onReset={handleReset}
          spinning={spinning}
          pastWinners={pastWinners}
          onRestore={handleRestore}
          onClose={() => setNamesModalOpen(false)}
        />
      )}
      {summaryOpen && (
        <SummaryModal turns={dailyLog} onClear={() => setDailyLog([])} onClose={() => setSummaryOpen(false)} />
      )}
      <span className="wheel-page__clock">{clock}</span>
    </div>
  );
};

export default WheelOfNames;

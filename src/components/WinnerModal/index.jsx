import { useState, useEffect, useRef } from "react";
import { CostumedAvatar, hasFace } from "../costumes/CostumedAvatar";
import { getCostume } from "../costumes/costumes";
import { resolveDriverName } from "../drivers";

import { Confetti } from "../Confetti";
import { TelegramTrack } from "../TelegramTrack";
import { PumpkinConfetti } from "../PumpkinConfetti";
import { SpaceBackdrop } from "../SpaceBackdrop";
import { PirateBackdrop } from "../PirateBackdrop";
import { GauchoBackdrop } from "../GauchoBackdrop";
import { XmasBackdrop } from "../XmasBackdrop";
import { VegasBackdrop } from "../VegasBackdrop";
import { FootballBackdrop } from "../FootballBackdrop";
import { MagicBackdrop } from "../MagicBackdrop";
import { StadiumBackdrop } from "../StadiumBackdrop";
import { NewYearBackdrop } from "../NewYearBackdrop";
import { AsadoBackdrop } from "../AsadoBackdrop";
import { RiverBackdrop } from "../RiverBackdrop";
import { ThronesBackdrop } from "../ThronesBackdrop";
import { ClaudeBackdrop } from "../ClaudeBackdrop";
import { RoyalBackdrop } from "../RoyalBackdrop";
import { SeasonBackdrop, SEASON_THEMES } from "../SeasonBackdrop";
import { DeliveryBackdrop } from "../DeliveryBackdrop";

const COUNTDOWN_TOTAL_SECONDS = 150;
const PROMOTED_THRESHOLD = -60;
const EXTRA_SECONDS = 30;
const LESS_SECONDS = 15;

const COUNTDOWN_PALETTE = [
  "#2ecc71",
  "#48cfad",
  "#a0d468",
  "#ffce54",
  "#f1c40f",
  "#e67e22",
  "#fc6e51",
  "#e74c3c",
  "#c0392b",
];

const COUNTDOWN_STAGES = [
  { threshold: 100, icon: "😎" },
  { threshold: 60, icon: "🙂" },
  { threshold: 30, icon: "😬" },
  { threshold: 15, icon: "😧" },
  { threshold: 1, icon: "😱" },
  { threshold: -Infinity, icon: "telegram" },
];

const formatTime = (seconds) => {
  const abs = Math.abs(seconds);
  const m = Math.floor(abs / 60);
  const s = abs % 60;
  const sign = seconds < 0 ? "-" : "";

  return `${sign}${m}:${s.toString().padStart(2, "0")}`;
};

const getCountdownColor = (remainingSeconds) => {
  const clamped = Math.max(0, remainingSeconds);
  const progress = 1 - clamped / COUNTDOWN_TOTAL_SECONDS;
  const index = Math.min(
    Math.floor(progress * COUNTDOWN_PALETTE.length),
    COUNTDOWN_PALETTE.length - 1,
  );

  return COUNTDOWN_PALETTE[index];
};

const getCountdownIcon = (remainingSeconds) => {
  for (const stage of COUNTDOWN_STAGES) {
    if (remainingSeconds >= stage.threshold) return stage.icon;
  }

  return "telegram";
};

const getTelegramProgress = (remainingSeconds) => {
  if (remainingSeconds >= 0) return 0;
  const elapsed = Math.abs(remainingSeconds);
  return Math.min(elapsed / Math.abs(PROMOTED_THRESHOLD), 1);
};

// Ruedas con fondo propio en el cartel del ganador
const THEMED_BOXES = new Set(["espacial", "superheroe", "piratas", "gaucho", "navidad", "meli", "argentina", "harryPotter", "footballTeams", "anioNuevo", "asado", "river", "got", "claude", "realeza", ...SEASON_THEMES]);

const BOCA_NOT_FOUND_NAMES = new Set(["Gio", "Pelu", "Exequi"]);

const WinnerModal = ({
  winner,
  winnerDisplayName,
  winnerImage,
  winnerBadge,
  themeId,
  isVegasTheme,
  onClose,
  onRemoveAndClose,
  confettiColors,
}) => {
  const [remainingSeconds, setRemainingSeconds] = useState(
    COUNTDOWN_TOTAL_SECONDS,
  );
  const [promoted, setPromoted] = useState(false);
  const [showBocaNotFound, setShowBocaNotFound] = useState(false);
  const promotedFiredRef = useRef(false);

  useEffect(() => {
    if (!winner) {
      return () => {};
    }

    setRemainingSeconds(COUNTDOWN_TOTAL_SECONDS);
    setPromoted(false);
    promotedFiredRef.current = false;

    const interval = setInterval(() => {
      setRemainingSeconds((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [winner]);

  useEffect(() => {
    if (remainingSeconds <= PROMOTED_THRESHOLD && !promotedFiredRef.current) {
      promotedFiredRef.current = true;
      setPromoted(true);
    }
  }, [remainingSeconds]);

  useEffect(() => {
    setShowBocaNotFound(false);

    if (
      !winner ||
      winnerBadge?.id !== "boca" ||
      !BOCA_NOT_FOUND_NAMES.has(winner)
    ) {
      return () => {};
    }

    const timeoutId = setTimeout(() => {
      setShowBocaNotFound(true);
    }, 2000);

    return () => clearTimeout(timeoutId);
  }, [winner, winnerBadge]);

  if (!winner) {
    return null;
  }

  const countdownColor = getCountdownColor(remainingSeconds);
  const countdownIcon = getCountdownIcon(remainingSeconds);
  const telegramProgress = getTelegramProgress(remainingSeconds);
  const showTelegram = remainingSeconds < 0 || promoted;

  const displayImage =
    winner === "Jose" && remainingSeconds <= 0
      ? "/drivers/JoseOld.png"
      : winnerImage
        ? `/${winnerImage}`
        : null;
  const houseTheme = winnerBadge?.theme ?? null;
  // Traje: el del escudo que salió (casa / equipo) o, si la rueda no tiene escudos, el de la paleta
  const costume = winnerBadge ? getCostume(winnerBadge.id) : getCostume(themeId);
  const canonicalName = resolveDriverName(winner);
  const faceName =
    canonicalName === "Jose" && remainingSeconds <= 0 ? "JoseOld" : canonicalName;
  const showCostume = Boolean(costume && hasFace(faceName));
  // Pelu y Gio no se bancan la de Boca: a los 2 segundos se la sacan y aparece la de River
  const swapToRiver = showCostume && showBocaNotFound && winnerBadge?.id === "boca";
  const displayName = winnerDisplayName ?? winner;

  const closeWithState = (callback) => {
    const isTelegramWalking = remainingSeconds < 0 && !promoted;
    callback({ telegramWalking: isTelegramWalking, promoted, remainingSeconds });
  };

  const handleBoxKeyDown = (e) => {
    e.stopPropagation();
  };

  return (
    <div
      className={`winner-modal__overlay${isVegasTheme ? " winner-modal__overlay--vegas" : ""}`}
    >
      {isVegasTheme || themeId === "halloween" ? (
        <PumpkinConfetti active={!!winner} />
      ) : (
        <Confetti active={!!winner} colors={confettiColors} />
      )}
      {promoted && !isVegasTheme && (
        <Confetti key="promoted" active colors={confettiColors} />
      )}
      <div
        className={`winner-modal__box${isVegasTheme ? " winner-modal__box--vegas" : ""}${THEMED_BOXES.has(themeId) ? ` winner-modal__box--${themeId}` : ""}`}
        style={
          houseTheme
            ? {
                "--winner-accent": houseTheme.accent,
                "--winner-accent-hover": houseTheme.accentHover,
                "--winner-house-border": houseTheme.border,
              }
            : undefined
        }
        role="dialog"
        aria-modal="true"
        aria-label="Ganador"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={handleBoxKeyDown}
      >
        {themeId === "espacial" && <SpaceBackdrop />}
        {themeId === "piratas" && <PirateBackdrop />}
        {themeId === "gaucho" && <GauchoBackdrop />}
        {themeId === "navidad" && <XmasBackdrop />}
        {themeId === "meli" && <DeliveryBackdrop />}
        {themeId === "argentina" && <FootballBackdrop />}
        {themeId === "harryPotter" && <MagicBackdrop />}
        {themeId === "anioNuevo" && <NewYearBackdrop variant="modal" />}
        {themeId === "asado" && <AsadoBackdrop variant="modal" />}
        {themeId === "river" && <RiverBackdrop variant="modal" />}
        {themeId === "got" && <ThronesBackdrop variant="modal" house={winnerBadge?.id} />}
        {themeId === "claude" && <ClaudeBackdrop variant="modal" />}
        {themeId === "realeza" && <RoyalBackdrop variant="modal" />}
        <SeasonBackdrop theme={themeId} variant="modal" />
        {themeId === "footballTeams" && (
          <StadiumBackdrop colors={winnerBadge?.theme?.confetti} />
        )}
        {isVegasTheme && <VegasBackdrop />}
        {isVegasTheme && (
          <p className="winner-modal__jackpot">JACKPOT WINNER</p>
        )}
        {(displayImage || showCostume || winnerBadge?.logo || showBocaNotFound) && (
          <div className="winner-modal__hero">
            {swapToRiver ? (
              <div className="winner-modal__photo-stack">
                <CostumedAvatar
                  className="winner-modal__photo winner-modal__photo--costume"
                  face={faceName}
                  costume={getCostume("river")}
                  name={displayName}
                  alt={displayName}
                />
                <CostumedAvatar
                  className="winner-modal__photo winner-modal__photo--costume winner-modal__photo--shirt-off"
                  onlyOutfit
                  face={faceName}
                  costume={costume}
                  logo={winnerBadge?.logo}
                  name={displayName}
                  alt=""
                />
              </div>
            ) : showCostume ? (
              <CostumedAvatar
                className="winner-modal__photo winner-modal__photo--costume"
                face={faceName}
                costume={costume}
                logo={winnerBadge?.logo}
                name={displayName}
                alt={displayName}
              />
            ) : displayImage && (
              <img
                className="winner-modal__photo"
                src={displayImage}
                alt={displayName}
              />
            )}
            {/* en Harry Potter y equipos el escudo ya va en el traje; el 404 de Boca se mantiene */}
            {themeId !== "harryPotter" && themeId !== "got" &&
              (showBocaNotFound || (winnerBadge?.logo && themeId !== "footballTeams")) && (
              <div className="winner-modal__house">
                {showBocaNotFound ? (
                  <p className="winner-modal__boca-not-found">404 Not Found</p>
                ) : (
                  <img
                    className="winner-modal__house-logo"
                    src={winnerBadge.logo}
                    alt={`Escudo de ${winnerBadge.name}`}
                  />
                )}
              </div>
            )}
          </div>
        )}
        <p className="winner-modal__name">{displayName}</p>
        <div className="winner-modal__content">
          {remainingSeconds > 0 && (
            <div className="winner-modal__countdown" aria-live="polite">
              <span className="winner-modal__countdown-time">
                <span
                  className="winner-modal__countdown-dot"
                  style={{
                    backgroundColor: countdownColor,
                    animationDuration: `${Math.max(0.4, remainingSeconds / 100)}s`,
                  }}
                />
                {formatTime(remainingSeconds)}
              </span>
            </div>
          )}

          {showTelegram && (
            <TelegramTrack
              progress={promoted ? 1 : telegramProgress}
              delivered={promoted}
              secondsLeft={Math.abs(PROMOTED_THRESHOLD) - Math.abs(remainingSeconds)}
            />
          )}

          {promoted && (
            <div className="winner-modal__promoted">
              <p className="winner-modal__promoted-text">
                ¡¡¡Haz sido ascendido a Cliente!!! 🍾🎉
              </p>
            </div>
          )}
        </div>
        <div className="winner-modal__actions">
          <button
            type="button"
            className="winner-modal__btn winner-modal__btn--info"
            onClick={() => closeWithState(onRemoveAndClose)}
          >
            Siguiente
          </button>
          {!promoted && (
            <button
              type="button"
              className="winner-modal__btn winner-modal__btn--less"
              onClick={() => setRemainingSeconds((prev) => prev - LESS_SECONDS)}
              title="Restar 15 segundos al reloj"
            >
              −15 seg
            </button>
          )}
          {!promoted && (
            <button
              type="button"
              className="winner-modal__btn winner-modal__btn--extra"
              onClick={() => setRemainingSeconds((prev) => prev + EXTRA_SECONDS)}
              title="Sumar 30 segundos al reloj"
            >
              +30 seg
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export { WinnerModal };

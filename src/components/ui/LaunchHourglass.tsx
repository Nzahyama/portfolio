import { useEffect, useState } from "react";
import { CalendarClock } from "lucide-react";

interface RemainingTime {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  done: boolean;
}

interface LaunchHourglassProps {
  targetIso?: string;
  label?: string;
}

function computeRemaining(targetDate: Date): RemainingTime {
  const diff = Math.max(0, targetDate.getTime() - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    done: diff === 0,
  };
}

export default function LaunchHourglass({
  targetIso = "2027-03-01T00:00:00+01:00",
  label = "Déploiement de la version complète (projets & études de cas)",
}: LaunchHourglassProps) {
  const targetDate = new Date(targetIso);
  const [remaining, setRemaining] = useState<RemainingTime>(() => computeRemaining(targetDate));

  useEffect(() => {
    const id = window.setInterval(() => {
      setRemaining(computeRemaining(targetDate));
    }, 1000);
    return () => window.clearInterval(id);
  }, [targetIso]);

  const pad = (n: number): string => String(n).padStart(2, "0");

  const units: Array<[string, number]> = [
    ["Jours", remaining.days],
    ["Heures", remaining.hours],
    ["Min", remaining.minutes],
    ["Sec", remaining.seconds],
  ];

  return (
    <div className="card bg-base-200 border border-base-300 shadow-lg p-6 md:p-8 items-center text-center">
      <div className="relative w-32 h-40 md:w-40 md:h-48 flex items-center justify-center mb-4 animate-gentle-float">
        <svg viewBox="0 0 120 160" className="w-full h-full" aria-hidden="true">
          <rect x="16" y="10" width="88" height="10" rx="5" fill="currentColor" className="text-primary" />
          <rect x="16" y="140" width="88" height="10" rx="5" fill="currentColor" className="text-primary" />
          <path
            d="M28 20 C28 62, 58 72, 58 80 C58 88, 28 98, 28 140 L92 140 C92 98, 62 88, 62 80 C62 72, 92 62, 92 20 Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="3.5"
            className="text-base-content/70"
          />
          <path
            d="M36 34 L84 34 C76 56, 63 68, 60 77 C57 68, 44 56, 36 34 Z"
            fill="currentColor"
            className="text-accent opacity-80"
          />
          {!remaining.done && (
            <line
              x1="60"
              y1="78"
              x2="60"
              y2="136"
              stroke="currentColor"
              strokeWidth="3"
              className="text-primary animate-sand-flow"
            />
          )}
          <path
            d="M36 136 C44 118, 54 110, 60 106 C66 110, 76 118, 84 136 Z"
            fill="currentColor"
            className="text-primary"
          />
        </svg>
      </div>

      <p className="text-sm font-medium text-base-content/85">{label}</p>
      <p className="inline-flex items-center gap-1.5 text-xs text-base-content/60 mt-1.5">
        <CalendarClock className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
        Échéance : {targetDate.toLocaleDateString("fr-FR", { day: "2-digit", month: "long", year: "numeric" })}
      </p>

      <div className="grid grid-cols-4 gap-2 sm:gap-3 mt-5 w-full max-w-md">
        {units.map(([unit, value]) => (
          <div key={unit} className="bg-base-100 border border-base-300 rounded-box p-3">
            <div className="text-2xl sm:text-3xl font-bold text-primary tabular-nums">{pad(value)}</div>
            <div className="text-xs text-base-content/70">{unit}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
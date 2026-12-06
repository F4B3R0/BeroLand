import { useEffect, useState } from 'react';
import { Sparkles } from 'lucide-react';

const EXPRESSIONS = [
  {
    id: 'happy',
    label: 'Senang',
    caption: 'Halo! Siap menemani kerjamu hari ini.',
    accent: '#38BDF8',
  },
  {
    id: 'surprised',
    label: 'Kaget',
    caption: 'Wah! Kursor kamu cepat sekali!',
    accent: '#22D3EE',
  },
  {
    id: 'sleepy',
    label: 'Mengantuk',
    caption: 'Jangan lupa rehat sejenak ya...',
    accent: '#818CF8',
  },
  {
    id: 'excited',
    label: 'Semangat',
    caption: 'Fokus maksimal! Semua tugas pasti beres.',
    accent: '#34D399',
  },
];

export default function RobotMode({ pointer = { x: 0, y: 0 } }) {
  const [exprIndex, setExprIndex] = useState(0);
  const [isBlinking, setIsBlinking] = useState(false);

  useEffect(() => {
    let blinkTimeout;
    const interval = setInterval(() => {
      setIsBlinking(true);
      blinkTimeout = setTimeout(() => {
        setIsBlinking(false);
      }, 150);
    }, 3400);

    return () => {
      clearInterval(interval);
      if (blinkTimeout) clearTimeout(blinkTimeout);
    };
  }, []);

  const expression = EXPRESSIONS[exprIndex];
  const offsetX = Math.max(-1, Math.min(1, pointer.x)) * 5;
  const offsetY = Math.max(-1, Math.min(1, pointer.y)) * 3.5;

  const handleCycleExpression = () => {
    setExprIndex((prev) => (prev + 1) % EXPRESSIONS.length);
  };

  const renderEye = (side) => {
    const baseStyle = {
      transform: `translate(${offsetX}px, ${offsetY}px)`,
      backgroundColor: expression.accent,
      boxShadow: `0 0 14px ${expression.accent}`,
    };

    if (isBlinking) {
      return (
        <span
          key={side}
          style={baseStyle}
          className="block h-1 w-6 rounded-full transition-all duration-100"
        />
      );
    }

    if (expression.id === 'surprised') {
      return (
        <span
          key={side}
          style={baseStyle}
          className="block h-7 w-7 rounded-full transition-all duration-150"
        />
      );
    }

    if (expression.id === 'sleepy') {
      return (
        <span
          key={side}
          style={baseStyle}
          className="block h-2.5 w-6 rounded-full opacity-85 transition-all duration-150"
        />
      );
    }

    if (expression.id === 'excited') {
      return (
        <span
          key={side}
          style={{
            transform: `translate(${offsetX}px, ${offsetY}px)`,
            borderColor: expression.accent,
            filter: `drop-shadow(0 0 8px ${expression.accent})`,
          }}
          className="block h-4 w-6 rounded-t-full border-t-[4px] border-x-[3px] border-b-0 transition-all duration-150"
        />
      );
    }

    return (
      <span
        key={side}
        style={baseStyle}
        className="block h-6 w-5 rounded-full transition-all duration-150"
      />
    );
  };

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handleCycleExpression}
            aria-label={`Sapa Robot — Ekspresi ${expression.label}`}
            className="group relative flex h-14 w-24 shrink-0 items-center justify-center gap-3.5 rounded-2xl border border-white/10 bg-[#090B10] transition hover:border-sky-400/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
          >
            {renderEye('left')}
            {renderEye('right')}
          </button>

          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <span className="text-xs font-semibold text-white">BeroBot</span>
              <span className="rounded-full bg-sky-500/15 px-2 py-0.5 text-[10px] font-medium text-sky-300">
                {expression.label}
              </span>
            </div>
            <p className="mt-1 text-xs leading-relaxed text-slate-300">
              {expression.caption}
            </p>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-white/10 pt-2.5 text-[11px] text-slate-400">
        <span>Gerakkan kursor di layar atau ketuk mata robot</span>
        <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[10px] font-medium text-sky-300">
          <Sparkles className="h-3 w-3" />
          Interaktif
        </span>
      </div>
    </div>
  );
}

import { useEffect, useMemo, useState } from 'react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Plus,
  X,
} from 'lucide-react';

const STORAGE_KEY = 'beroland_demo_todos_v1';

const MONTH_NAMES = [
  'Januari',
  'Februari',
  'Maret',
  'April',
  'Mei',
  'Juni',
  'Juli',
  'Agustus',
  'September',
  'Oktober',
  'November',
  'Desember',
];

const SHORT_MONTH_NAMES = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'Mei',
  'Jun',
  'Jul',
  'Agu',
  'Sep',
  'Okt',
  'Nov',
  'Des',
];

const DAY_NAMES = [
  'Minggu',
  'Senin',
  'Selasa',
  'Rabu',
  'Kamis',
  'Jumat',
  'Sabtu',
];

const SHORT_DAY_NAMES = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];
const WEEKDAY_HEADERS = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'];

const INDONESIAN_HOLIDAYS = [
  { date: '2025-01-01', name: 'Tahun Baru Masehi' },
  { date: '2025-05-01', name: 'Hari Buruh' },
  { date: '2025-06-01', name: 'Hari Lahir Pancasila' },
  { date: '2025-08-17', name: 'Hari Kemerdekaan RI' },
  { date: '2025-12-25', name: 'Natal' },

  { date: '2026-01-01', name: 'Tahun Baru Masehi' },
  { date: '2026-01-16', name: "Isra Mi'raj" },
  { date: '2026-02-17', name: 'Tahun Baru Imlek' },
  { date: '2026-03-19', name: 'Hari Suci Nyepi' },
  { date: '2026-03-21', name: 'Idul Fitri' },
  { date: '2026-03-22', name: 'Idul Fitri' },
  { date: '2026-04-03', name: 'Wafat Yesus Kristus' },
  { date: '2026-05-01', name: 'Hari Buruh' },
  { date: '2026-05-14', name: 'Kenaikan Yesus Kristus' },
  { date: '2026-05-27', name: 'Idul Adha' },
  { date: '2026-05-31', name: 'Hari Raya Waisak' },
  { date: '2026-06-01', name: 'Hari Lahir Pancasila' },
  { date: '2026-06-16', name: 'Tahun Baru Islam' },
  { date: '2026-08-17', name: 'Hari Kemerdekaan RI' },
  { date: '2026-08-25', name: 'Maulid Nabi' },
  { date: '2026-12-25', name: 'Natal' },

  { date: '2027-01-01', name: 'Tahun Baru Masehi' },
  { date: '2027-01-05', name: "Isra Mi'raj" },
  { date: '2027-02-06', name: 'Tahun Baru Imlek' },
  { date: '2027-03-09', name: 'Hari Suci Nyepi' },
  { date: '2027-03-10', name: 'Idul Fitri' },
  { date: '2027-03-11', name: 'Idul Fitri' },
  { date: '2027-03-26', name: 'Wafat Yesus Kristus' },
  { date: '2027-05-01', name: 'Hari Buruh' },
  { date: '2027-05-06', name: 'Kenaikan Yesus Kristus' },
  { date: '2027-05-17', name: 'Idul Adha' },
  { date: '2027-05-20', name: 'Hari Raya Waisak' },
  { date: '2027-06-01', name: 'Hari Lahir Pancasila' },
  { date: '2027-06-06', name: 'Tahun Baru Islam' },
  { date: '2027-08-15', name: 'Maulid Nabi' },
  { date: '2027-08-17', name: 'Hari Kemerdekaan RI' },
  { date: '2027-12-25', name: 'Natal' },
];

const HOLIDAY_MAP = new Map(INDONESIAN_HOLIDAYS.map((h) => [h.date, h.name]));

function toIsoDate(year, monthIndex, day) {
  const mm = String(monthIndex + 1).padStart(2, '0');
  const dd = String(day).padStart(2, '0');
  return `${year}-${mm}-${dd}`;
}

function buildMonthGrid(year, monthIndex, todayIso) {
  const firstDay = new Date(year, monthIndex, 1);
  const offset = (firstDay.getDay() + 6) % 7; // Monday = 0
  const startDate = new Date(year, monthIndex, 1 - offset);

  const cells = [];
  for (let i = 0; i < 42; i += 1) {
    const d = new Date(
      startDate.getFullYear(),
      startDate.getMonth(),
      startDate.getDate() + i,
    );
    const iso = toIsoDate(d.getFullYear(), d.getMonth(), d.getDate());
    cells.push({
      iso,
      day: d.getDate(),
      isCurrentMonth: d.getMonth() === monthIndex && d.getFullYear() === year,
      isToday: iso === todayIso,
      holiday: HOLIDAY_MAP.get(iso) || null,
    });
  }
  return cells;
}

function getTodaySummary(today) {
  const todayStart = new Date(
    today.getFullYear(),
    today.getMonth(),
    today.getDate(),
  );
  const todayIso = toIsoDate(
    todayStart.getFullYear(),
    todayStart.getMonth(),
    todayStart.getDate(),
  );

  const todayHoliday = HOLIDAY_MAP.get(todayIso);
  if (todayHoliday) {
    return `Hari libur: ${todayHoliday}.`;
  }

  for (const h of INDONESIAN_HOLIDAYS) {
    const [y, m, d] = h.date.split('-').map(Number);
    const hDate = new Date(y, m - 1, d);
    const diffDays = Math.round((hDate - todayStart) / 86400000);
    if (diffDays > 0) {
      const shortDay = SHORT_DAY_NAMES[hDate.getDay()];
      const shortMonth = SHORT_MONTH_NAMES[m - 1];
      return `Tidak ada acara. Libur: ${h.name} - ${shortDay}, ${d} ${shortMonth} (${diffDays} hari lagi)`;
    }
  }

  return 'Tidak ada acara hari ini.';
}

function loadStoredTodos() {
  try {
    const raw = window.localStorage?.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function TodayTodoMode() {
  const today = useMemo(() => new Date(), []);
  const todayIso = toIsoDate(
    today.getFullYear(),
    today.getMonth(),
    today.getDate(),
  );

  const [viewDate, setViewDate] = useState(
    () => new Date(today.getFullYear(), today.getMonth(), 1),
  );
  const [todos, setTodos] = useState(loadStoredTodos);
  const [draft, setDraft] = useState('');

  useEffect(() => {
    try {
      window.localStorage?.setItem(STORAGE_KEY, JSON.stringify(todos));
    } catch {
      // Ignore storage quota or private-mode errors
    }
  }, [todos]);

  const headerDate = `${DAY_NAMES[today.getDay()]}, ${today.getDate()} ${MONTH_NAMES[today.getMonth()]} ${today.getFullYear()}`;
  const todaySummary = useMemo(() => getTodaySummary(today), [today]);

  const calendarCells = useMemo(
    () =>
      buildMonthGrid(viewDate.getFullYear(), viewDate.getMonth(), todayIso),
    [viewDate, todayIso],
  );

  const handlePrevMonth = () => {
    setViewDate((prev) => new Date(prev.getFullYear(), prev.getMonth() - 1, 1));
  };

  const handleNextMonth = () => {
    setViewDate((prev) => new Date(prev.getFullYear(), prev.getMonth() + 1, 1));
  };

  const handleAddTodo = (event) => {
    event.preventDefault();
    const cleaned = draft.trim();
    if (!cleaned) return;
    setTodos((prev) => [
      { id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`, title: cleaned, done: false },
      ...prev,
    ]);
    setDraft('');
  };

  const handleToggleTodo = (id) => {
    setTodos((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, done: !item.done } : item,
      ),
    );
  };

  const handleRemoveTodo = (id) => {
    setTodos((prev) => prev.filter((item) => item.id !== id));
  };

  const handleClearCompleted = () => {
    setTodos((prev) => prev.filter((item) => !item.done));
  };

  const hasCompleted = todos.some((t) => t.done);

  return (
    <div className="rounded-2xl border border-emerald-400/15 bg-gradient-to-br from-[#0F241A]/95 via-[#0B1B14]/95 to-[#091410]/95 p-3 text-slate-100">
      {/* Header: Date + Location */}
      <div className="mb-2.5 flex flex-wrap items-center gap-x-2.5 gap-y-0.5">
        <span className="text-xs font-bold tracking-tight text-white">
          {headerDate}
        </span>
        <span className="inline-flex items-center gap-1 text-[10.5px] text-slate-400">
          <MapPin className="h-3 w-3 text-emerald-300/80" />
          Indonesia
        </span>
      </div>

      {/* Two-Column Body: Calendar + Hari ini & Tugas */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-[188px_1fr]">
        {/* Left: Compact Monthly Calendar */}
        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <button
              type="button"
              onClick={handlePrevMonth}
              aria-label="Bulan sebelumnya"
              className="rounded-md p-0.5 text-slate-400 transition hover:bg-white/10 hover:text-white"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
            </button>
            <span className="text-[11px] font-semibold text-white">
              {MONTH_NAMES[viewDate.getMonth()]} {viewDate.getFullYear()}
            </span>
            <button
              type="button"
              onClick={handleNextMonth}
              aria-label="Bulan berikutnya"
              className="rounded-md p-0.5 text-slate-400 transition hover:bg-white/10 hover:text-white"
            >
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="mb-1 grid grid-cols-7 text-center">
            {WEEKDAY_HEADERS.map((day) => (
              <span
                key={day}
                className="text-[9px] font-medium text-slate-400"
              >
                {day}
              </span>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-y-0.5 text-center">
            {calendarCells.map((cell) => (
              <div
                key={cell.iso}
                title={cell.holiday ? `${cell.iso} · ${cell.holiday}` : undefined}
                className={`mx-auto flex h-6 w-6 flex-col items-center justify-center rounded-lg text-[10.5px] leading-none transition ${
                  cell.isToday
                    ? 'border border-teal-400/80 bg-teal-400/15 font-bold text-white'
                    : cell.holiday
                      ? cell.isCurrentMonth
                        ? 'font-semibold text-rose-400'
                        : 'text-rose-400/45'
                      : cell.isCurrentMonth
                        ? 'font-medium text-slate-100'
                        : 'text-slate-500/55'
                }`}
              >
                <span>{cell.day}</span>
                {cell.holiday && (
                  <span
                    className={`mt-0.5 h-1 w-1 rounded-full ${
                      cell.isCurrentMonth ? 'bg-rose-400' : 'bg-rose-400/45'
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Right: Hari ini + Tugas (To-Do) */}
        <div className="flex min-h-[178px] flex-col justify-between border-t border-white/10 pt-2.5 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-3">
          <div>
            {/* Hari ini */}
            <div className="mb-2.5">
              <h4 className="text-[11px] font-bold text-white">Hari ini</h4>
              <p className="mt-0.5 text-[10px] leading-relaxed text-slate-300/85">
                {todaySummary}
              </p>
            </div>

            {/* Tugas header */}
            <div className="mb-1.5 flex items-center justify-between gap-2">
              <h4 className="text-[11px] font-bold text-white">Tugas</h4>
              {hasCompleted && (
                <button
                  type="button"
                  onClick={handleClearCompleted}
                  className="text-[9.5px] font-medium text-emerald-300/80 transition hover:text-emerald-200"
                >
                  Hapus selesai
                </button>
              )}
            </div>
          </div>

          {/* Task List or Empty State */}
          <div className="my-auto max-h-[84px] overflow-y-auto pr-0.5">
            {todos.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-3 text-center">
                <div className="mb-1.5 flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-3.5 w-1.5 rounded-full bg-amber-400 shadow-[0_0_10px_rgba(251,146,60,0.9)]" />
                  <span className="h-3.5 w-1.5 rounded-full bg-amber-400 shadow-[0_0_10px_rgba(251,146,60,0.9)]" />
                </div>
                <p className="text-[10.5px] text-slate-400">Belum ada tugas</p>
              </div>
            ) : (
              <ul className="space-y-1">
                {todos.map((item) => (
                  <li
                    key={item.id}
                    className="group flex items-center gap-1.5 rounded-lg bg-white/[0.06] px-2 py-1"
                  >
                    <button
                      type="button"
                      onClick={() => handleToggleTodo(item.id)}
                      aria-label={
                        item.done
                          ? `Tandai belum selesai: ${item.title}`
                          : `Tandai selesai: ${item.title}`
                      }
                      className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border transition ${
                        item.done
                          ? 'border-emerald-400 bg-emerald-400/20 text-emerald-300'
                          : 'border-slate-400/60 hover:border-emerald-300'
                      }`}
                    >
                      {item.done && <Check className="h-2.5 w-2.5" />}
                    </button>
                    <span
                      className={`min-w-0 flex-1 truncate text-[10.5px] ${
                        item.done
                          ? 'text-slate-400 line-through'
                          : 'text-slate-100'
                      }`}
                    >
                      {item.title}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleRemoveTodo(item.id)}
                      aria-label={`Hapus tugas: ${item.title}`}
                      className="rounded p-0.5 text-slate-400 opacity-75 transition hover:bg-white/10 hover:text-rose-300 group-hover:opacity-100"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Input Bar: Tambah tugas... */}
          <form onSubmit={handleAddTodo} className="mt-2">
            <div className="flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.07] px-2.5 py-1.5 focus-within:border-emerald-400/50">
              <input
                type="text"
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder="Tambah tugas..."
                aria-label="Tambah tugas"
                className="w-full bg-transparent text-[11px] text-white placeholder:text-slate-400 focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Tambahkan tugas"
                className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-white/10 text-emerald-300 transition hover:bg-emerald-400/20"
              >
                <Plus className="h-3 w-3" />
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

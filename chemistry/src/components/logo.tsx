export function Logo({ compact = false, dark = false }: { compact?: boolean; dark?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <span className="relative grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-teal-400 via-cyan-500 to-violet-600 shadow-lg shadow-teal-500/25">
        <svg viewBox="0 0 48 48" className="h-7 w-7" aria-hidden="true">
          <defs>
            <linearGradient id="flaskFill" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#c7fff4" stopOpacity="0.75" />
            </linearGradient>
          </defs>
          <path
            d="M20 7h8v6.4l8.6 17.2A6 6 0 0 1 31.2 40H16.8a6 6 0 0 1-5.4-9.4L20 13.4V7Z"
            fill="url(#flaskFill)"
            opacity="0.95"
          />
          <path d="M18 7h12" stroke="#ffffff" strokeWidth="3.4" strokeLinecap="round" />
          <path d="M17.4 30.5h13.2l4.2 8.1A3.4 3.4 0 0 1 31.7 43H16.3a3.4 3.4 0 0 1-3.1-4.4l4.2-8.1Z" fill="#0f766e" opacity="0.85" />
          <circle cx="23" cy="35" r="2.1" fill="#a7f3d0" />
          <circle cx="29.4" cy="32.4" r="1.3" fill="#a7f3d0" />
          <circle cx="33.5" cy="12" r="2.4" fill="#ffffff" opacity="0.95" />
          <circle cx="9.5" cy="17" r="1.7" fill="#ffffff" opacity="0.8" />
          <path d="M33.5 14.4v4.1M31.5 16.5h4.1" stroke="#67e8f9" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
        <span className="absolute -right-1 -top-1 h-3 w-3 rounded-full bg-amber-300 shadow" />
      </span>
      <span className="leading-tight">
        <span
          className={`block font-[family-name:var(--font-display)] text-lg font-700 tracking-tight ${
            dark ? "text-white" : "text-slate-900"
          }`}
        >
          ChemLab <span className="bg-gradient-to-r from-teal-500 to-violet-600 bg-clip-text text-transparent">7</span>
        </span>
        {!compact && (
          <span className={`block text-[10.5px] font-semibold tracking-wide ${dark ? "text-teal-200" : "text-slate-500"}`}>
            Виртуалды химия зертханасы
          </span>
        )}
      </span>
    </span>
  );
}

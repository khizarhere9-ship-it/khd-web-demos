import React from 'react';
import { Monitor, Moon, Sun } from 'lucide-react';
import { ThemePreference } from './useBrandTheme';

interface ThemeSwitcherProps {
  preference: ThemePreference;
  onChange: (next: ThemePreference) => void;
  /** Legacy tone for the dark conversion bars. Ignored when `surface="showroom"`. */
  variant?: 'dark' | 'light';
  compact?: boolean;
  /** `showroom` paints the switcher with the live showroom tokens (light + dark). */
  surface?: 'default' | 'showroom';
}

/**
 * Accessible Light / Dark / System theme switcher.
 * Smooth transition, zero layout shift, clear active state, keyboard navigable.
 */
export const ThemeSwitcher: React.FC<ThemeSwitcherProps> = ({
  preference,
  onChange,
  variant = 'dark',
  compact = false,
  surface = 'default',
}) => {
  const options: { id: ThemePreference; label: string; Icon: typeof Sun }[] = [
    { id: 'light', label: 'Light', Icon: Sun },
    { id: 'dark', label: 'Dark', Icon: Moon },
    { id: 'system', label: 'System', Icon: Monitor },
  ];

  if (surface === 'showroom') {
    return (
      <div
        role="radiogroup"
        aria-label="Color theme preference"
        className={`tsw-showroom ${compact ? 'tsw-compact' : ''}`}
      >
        {options.map(({ id, label, Icon }) => {
          const active = preference === id;
          return (
            <button
              key={id}
              type="button"
              role="radio"
              aria-checked={active}
              aria-label={`${label} theme`}
              title={`${label} theme`}
              onClick={() => onChange(id)}
              className={`tsw-btn ${active ? 'is-active' : ''}`}
            >
              <Icon size={14} strokeWidth={2} aria-hidden="true" />
              <span className="tsw-label">{label}</span>
            </button>
          );
        })}
      </div>
    );
  }

  const isDark = variant === 'dark';
  const containerClass = isDark
    ? 'border-[#34312B] bg-[#151515] text-[#AAA69D]'
    : 'border-[#CFC9BE] bg-[#ECE7DD] text-[#4A433C]';
  const activeClass = isDark
    ? 'bg-[#C9A45C] text-[#0B0B0B]'
    : 'bg-[#141210] text-white';
  const idleClass = isDark
    ? 'hover:text-[#F5F2EA]'
    : 'hover:text-[#111111]';

  return (
    <div
      role="radiogroup"
      aria-label="Color theme preference"
      className={`inline-flex shrink-0 items-center rounded-sm border p-0.5 ${containerClass}`}
    >
      {options.map(({ id, label, Icon }) => {
        const active = preference === id;
        return (
          <button
            key={id}
            type="button"
            role="radio"
            aria-checked={active}
            aria-label={`${label} theme`}
            title={`${label} theme`}
            onClick={() => onChange(id)}
            className={`inline-flex items-center justify-center gap-1 rounded-sm transition-colors motion-reduce:transition-none ${
              compact ? 'h-7 w-7' : 'h-7 px-2 text-[11px] font-semibold'
            } ${active ? activeClass : idleClass}`}
          >
            <Icon className="h-3.5 w-3.5" aria-hidden="true" />
            {!compact && <span className="hidden sm:inline">{label}</span>}
          </button>
        );
      })}
    </div>
  );
};

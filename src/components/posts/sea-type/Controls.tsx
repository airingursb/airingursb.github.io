import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react';

export type Lang = 'zh' | 'en';
export const LangContext = createContext<Lang>('zh');

/** Pick the string for the article's language: t('中文', 'English'). */
export function useT() {
  const lang = useContext(LangContext);
  return <T,>(zh: T, en: T): T => (lang === 'en' ? en : zh);
}

export function Choices({
  label,
  showLabel = true,
  options,
  value,
  disabled = [],
  onChange,
}: {
  label: string;
  showLabel?: boolean;
  options: readonly string[];
  value: number;
  disabled?: readonly number[];
  onChange: (index: number) => void;
}) {
  return (
    <div className="ctrl-group">
      {showLabel && <span className="ctrl-label">{label}</span>}
      <div className="choices" role="group" aria-label={label}>
        {options.map((option, index) => {
          const isDisabled = disabled.includes(index);
          return (
            <button
              type="button"
              key={`${option}-${index}`}
              disabled={isDisabled}
              aria-pressed={value === index}
              onClick={() => !isDisabled && onChange(index)}
            >
              {option}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function Slider({
  label,
  min,
  max,
  step = 1,
  unit = 'px',
  value,
  onChange,
}: {
  label: string;
  min: number;
  max: number;
  step?: number;
  unit?: string;
  value: number;
  onChange: (value: number) => void;
}) {
  const pct = max > min ? ((value - min) / (max - min)) * 100 : 0;
  return (
    <label className="slider">
      <span className="ctrl-label">{label}</span>
      <span className="slider-track-wrap">
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          style={{ '--pct': `${pct}%` } as React.CSSProperties}
          onChange={(e) => onChange(e.target.valueAsNumber)}
        />
      </span>
      <span className="slider-val">
        {value}
        {unit ? ` ${unit}` : ''}
      </span>
    </label>
  );
}

export function Toggle({
  checked,
  onChange,
  children,
}: {
  checked: boolean;
  onChange: (value: boolean) => void;
  children: ReactNode;
}) {
  return (
    <label className="toggle" data-checked={checked}>
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} />
      <span className="toggle-pill" aria-hidden="true">
        <span className="toggle-knob" />
      </span>
      <span className="toggle-text">{children}</span>
    </label>
  );
}

// Let the reader's ICU data determine segmentation, currency and date formats.
export function useBrowser() {
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  return ready;
}

// Keep the ruler honest when the reading column is narrower than the example.
export function useAvailableWidth() {
  const container = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  useEffect(() => {
    if (!container.current) return;
    const observer = new ResizeObserver(([entry]) => setWidth(Math.floor(entry.contentRect.width)));
    observer.observe(container.current);
    return () => observer.disconnect();
  }, []);
  return { container, width };
}

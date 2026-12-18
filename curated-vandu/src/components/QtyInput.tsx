import { useEffect, useState } from 'react';

interface QtyInputProps {
  value: number;
  min?: number;
  max?: number;
  ariaLabel: string;
  className?: string;
  onCommit: (nextQty: number) => void;
}

export function QtyInput({
  value,
  min = 1,
  max = 9999,
  ariaLabel,
  className = '',
  onCommit,
}: QtyInputProps) {
  const [draft, setDraft] = useState(String(value));
  const [focused, setFocused] = useState(false);

  useEffect(() => {
    if (!focused) setDraft(String(value));
  }, [value, focused]);

  const commitDraft = (raw: string) => {
    if (raw === '') {
      setDraft(String(value));
      return;
    }
    const parsed = Number.parseInt(raw, 10);
    if (!Number.isFinite(parsed)) {
      setDraft(String(value));
      return;
    }
    const clamped = Math.min(max, Math.max(min, parsed));
    setDraft(String(clamped));
    if (clamped !== value) onCommit(clamped);
  };

  return (
    <input
      type="text"
      inputMode="numeric"
      pattern="[0-9]*"
      value={draft}
      aria-label={ariaLabel}
      onFocus={(e) => {
        setFocused(true);
        e.currentTarget.select();
      }}
      onBlur={() => {
        setFocused(false);
        commitDraft(draft);
      }}
      onChange={(e) => {
        const cleaned = e.target.value.replace(/\D+/g, '').slice(0, 4);
        setDraft(cleaned);
        if (cleaned !== '') {
          const parsed = Number.parseInt(cleaned, 10);
          if (Number.isFinite(parsed) && parsed >= Math.max(1, min)) {
            onCommit(Math.min(max, parsed));
          }
        }
      }}
      onKeyDown={(e) => {
        if (e.key === 'Enter') {
          e.currentTarget.blur();
        } else if (e.key === 'Escape') {
          e.preventDefault();
          e.stopPropagation();
          setDraft(String(value));
          e.currentTarget.blur();
        } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          const next = Math.min(max, value + 1);
          setDraft(String(next));
          onCommit(next);
        } else if (e.key === 'ArrowDown') {
          e.preventDefault();
          const next = Math.max(min, value - 1);
          setDraft(String(next));
          if (next !== value) onCommit(next);
        }
      }}
      className={`cur-qty-input ${className}`}
    />
  );
}

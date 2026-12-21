import { useCallback } from 'react';
import { useAppStore } from '../store/useAppStore';
import { STRINGS } from './strings';

/** Current dictionary. Usage: const t = useT(); t.hero.title1 */
export const useT = () => STRINGS[useAppStore((s) => s.lang)];

const FA_DIGITS = '۰۱۲۳۴۵۶۷۸۹';
export const toPersianDigits = (s: string) => s.replace(/\d/g, (d) => FA_DIGITS[+d]);

/**
 * Body-text number formatter: Persian digits when the UI is Persian and the
 * "Persian digits" preference is on. Telemetry never goes through this.
 */
export function useFmt() {
  const fa = useAppStore((s) => s.lang === 'fa' && s.persianDigits);
  return useCallback((v: string | number) => (fa ? toPersianDigits(String(v)) : String(v)), [fa]);
}

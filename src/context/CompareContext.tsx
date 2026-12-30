import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { getDiaryById } from '../data/catalog';
import type { DiaryApp } from '../types/diary';

const STORAGE_KEY = 'diarysearch:compare-ids';
export const MAX_COMPARE_ITEMS = 3;

interface CompareContextValue {
  compareIds: string[];
  compareApps: DiaryApp[];
  isModalOpen: boolean;
  noticeMessage: string | null;
  isSelected: (id: string) => boolean;
  toggleCompare: (id: string) => void;
  removeCompare: (id: string) => void;
  clearCompare: () => void;
  openModal: () => void;
  closeModal: () => void;
}

const CompareContext = createContext<CompareContextValue | null>(null);

function loadInitialIds(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((id): id is string => typeof id === 'string' && Boolean(getDiaryById(id)))
      .slice(0, MAX_COMPARE_ITEMS);
  } catch {
    return [];
  }
}

export function CompareProvider({ children }: { children: ReactNode }) {
  const [compareIds, setCompareIds] = useState<string[]>(loadInitialIds);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [noticeMessage, setNoticeMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(compareIds));
    } catch {
      // sessionStorage が制限された環境ではメモリ内のみ保持
    }
  }, [compareIds]);

  useEffect(() => {
    if (!noticeMessage) return;
    const timer = window.setTimeout(() => setNoticeMessage(null), 2600);
    return () => window.clearTimeout(timer);
  }, [noticeMessage]);

  const compareApps = useMemo(
    () =>
      compareIds
        .map((id) => getDiaryById(id))
        .filter((app): app is DiaryApp => Boolean(app)),
    [compareIds]
  );

  const toggleCompare = (id: string) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id);
      }
      if (prev.length >= MAX_COMPARE_ITEMS) {
        setNoticeMessage(`比較できるのは最大${MAX_COMPARE_ITEMS}件までです。`);
        return prev;
      }
      return [...prev, id];
    });
  };

  const removeCompare = (id: string) => {
    setCompareIds((prev) => prev.filter((item) => item !== id));
  };

  const clearCompare = () => {
    setCompareIds([]);
    setIsModalOpen(false);
  };

  const value: CompareContextValue = {
    compareIds,
    compareApps,
    isModalOpen,
    noticeMessage,
    isSelected: (id: string) => compareIds.includes(id),
    toggleCompare,
    removeCompare,
    clearCompare,
    openModal: () => setIsModalOpen(true),
    closeModal: () => setIsModalOpen(false),
  };

  return <CompareContext.Provider value={value}>{children}</CompareContext.Provider>;
}

export function useCompare(): CompareContextValue {
  const ctx = useContext(CompareContext);
  if (!ctx) {
    throw new Error('useCompare must be used within CompareProvider');
  }
  return ctx;
}

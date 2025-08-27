import { useEffect, useMemo, useRef, useState } from 'react';

type UseRotationOptions = {
  byTimeOfDay?: boolean;
  intervalMs?: number;
  avoidConsecutiveDuplicate?: boolean;
};

export function useRotation<T>(
  items: T[],
  { byTimeOfDay = false, intervalMs, avoidConsecutiveDuplicate = true }: UseRotationOptions
) {
  const [index, setIndex] = useState(0);
  const lastIndexRef = useRef<number | null>(null);

  const list = useMemo(() => items ?? [], [items]);

  useEffect(() => {
    if (!list.length) return;
    if (byTimeOfDay) {
      const hour = new Date().getHours();
      const bucket = Math.floor((hour % 24) / Math.max(1, Math.floor(24 / list.length)));
      setIndex(bucket % list.length);
    } else {
      setIndex(0);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [byTimeOfDay, list.length]);

  useEffect(() => {
    if (!intervalMs || !list.length) return;
    const id = setInterval(() => {
      setIndex((prev) => {
        let next = (prev + 1) % list.length;
        if (avoidConsecutiveDuplicate && lastIndexRef.current === next) {
          next = (next + 1) % list.length;
        }
        lastIndexRef.current = next;
        return next;
      });
    }, intervalMs);
    return () => clearInterval(id);
  }, [intervalMs, list.length, avoidConsecutiveDuplicate]);

  return {
    index,
    current: list.length ? list[index] : undefined,
    setIndex,
    next: () => setIndex((i) => (list.length ? (i + 1) % list.length : 0)),
    prev: () => setIndex((i) => (list.length ? (i - 1 + list.length) % list.length : 0)),
  } as const;
}



import { useEffect, useRef } from 'react';

const isEqual = (a: any, b: any) =>
  JSON.stringify(a) === JSON.stringify(b);

export function useDeepCompareEffect(
  effect: React.EffectCallback,
  deps: any[]
) {
  const prevDeps = useRef<any[]>();

  if (!prevDeps.current || !isEqual(prevDeps.current, deps)) {
    prevDeps.current = deps;
  }

  useEffect(effect, prevDeps.current);
}
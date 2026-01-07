import { useRef } from 'react';

export function useRenderCount(): number {
  const count = useRef(1);
  return count.current++;
}
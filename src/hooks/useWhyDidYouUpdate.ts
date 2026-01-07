import { useEffect, useRef } from 'react';

const isDev = process.env.NODE_ENV !== 'production';

export function useWhyDidYouUpdate<T extends Record<string, any>>(
  name: string,
  props: T
) {
  const prevProps = useRef<T | null>(null);

  useEffect(() => {
    if (!isDev) return;

    if (!prevProps.current) {
      prevProps.current = props;
      return;
    }

    const changes: Record<string, [any, any]> = {};

    Object.keys(props).forEach(key => {
      if (prevProps.current![key] !== props[key]) {
        changes[key] = [prevProps.current![key], props[key]];
      }
    });

    if (Object.keys(changes).length) {
      console.log(`[devloom] ${name} re-rendered due to:`, changes);
    }

    prevProps.current = props;
  });
}
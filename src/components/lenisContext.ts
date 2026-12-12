import { createContext, useContext } from 'react';

export interface LenisContextValue {
  pauseScroll: () => void;
  resumeScroll: () => void;
}

export const LenisContext = createContext<LenisContextValue>({
  pauseScroll: () => {},
  resumeScroll: () => {}
});

export function useLenisScroll() {
  return useContext(LenisContext);
}

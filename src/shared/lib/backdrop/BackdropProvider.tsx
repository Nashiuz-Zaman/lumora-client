"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

interface IBackdropContext {
  backdropOpen: boolean;
  openBackdrop: () => void;
  closeBackdrop: () => void;
  setBackdropOpen: (open: boolean) => void;
}

const BackdropContext = createContext<IBackdropContext | null>(null);

export const BackdropProvider = ({ children }: { children: ReactNode }) => {
  const [backdropOpen, setBackdropState] = useState(false);
  const setBackdropOpen = useCallback(
    (open: boolean) => setBackdropState(open),
    [],
  );
  const openBackdrop = useCallback(() => setBackdropState(true), []);
  const closeBackdrop = useCallback(() => setBackdropState(false), []);

  const value = useMemo(
    () => ({ backdropOpen, openBackdrop, closeBackdrop, setBackdropOpen }),
    [backdropOpen, openBackdrop, closeBackdrop, setBackdropOpen],
  );

  return (
    <BackdropContext.Provider value={value}>
      {children}
    </BackdropContext.Provider>
  );
};

export const useBackdrop = () => {
  const context = useContext(BackdropContext);
  if (!context) {
    throw new Error("useBackdrop must be used within BackdropProvider");
  }
  return context;
};

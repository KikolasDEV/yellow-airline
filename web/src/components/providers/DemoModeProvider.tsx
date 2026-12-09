'use client';

import { createContext, useContext, type ReactNode } from 'react';

const DemoModeContext = createContext(false);

export const DemoModeProvider = ({ enabled, children }: { enabled: boolean; children: ReactNode }) =>
  <DemoModeContext.Provider value={enabled}>{children}</DemoModeContext.Provider>;

export const useDemoMode = () => useContext(DemoModeContext);

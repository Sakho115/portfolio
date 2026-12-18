import React, { createContext, useContext, useEffect, useState, useMemo, useCallback } from 'react';
import { useExperienceStore } from '../state/experienceStore';

export type WorldMode = 'human' | 'skeleton';

interface WorldModeControllerContextType {
  mode: WorldMode;
  selectedWorld: WorldMode | null;
  isSkeleton: boolean;
  isHuman: boolean;
  toggleMode: () => void;
  setMode: (mode: WorldMode) => void;
  selectWorld: (mode: WorldMode) => void;
  clearWorldSelection: () => void;
  isTransitioning: boolean;
  setIsTransitioning: (active: boolean) => void;
}

const WorldContext = createContext<WorldModeControllerContextType | undefined>(undefined);

const STORAGE_MODE_KEY = 'sakho115_world_mode';
const STORAGE_SELECTED_KEY = 'sakho115_selected_world';

export const WorldModeControllerProvider: React.FC<{
  children: React.ReactNode;
  initialMode?: WorldMode;
}> = ({ children, initialMode = 'human' }) => {
  const [mode, setModeState] = useState<WorldMode>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(STORAGE_MODE_KEY) as WorldMode | null;
      if (saved === 'human' || saved === 'skeleton') return saved;
    }
    return initialMode;
  });

  const [selectedWorld, setSelectedWorld] = useState<WorldMode | null>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(STORAGE_SELECTED_KEY) as WorldMode | null;
      if (saved === 'human' || saved === 'skeleton') return saved;
    }
    return null;
  });

  const [isTransitioning, setIsTransitioning] = useState<boolean>(false);

  useEffect(() => {
    const root = document.documentElement;
    if (mode === 'skeleton') {
      root.classList.add('dark', 'skeleton-world');
      root.classList.remove('human-world');
    } else {
      root.classList.remove('dark', 'skeleton-world');
      root.classList.add('human-world');
    }
    localStorage.setItem(STORAGE_MODE_KEY, mode);
    useExperienceStore.getState().setWorldMode(mode);
  }, [mode]);

  const setMode = useCallback(
    (newMode: WorldMode) => {
      if (newMode === mode) return;
      setIsTransitioning(true);
      setModeState(newMode);
      window.setTimeout(() => {
        setIsTransitioning(false);
      }, 600);
    },
    [mode]
  );

  const toggleMode = useCallback(() => {
    setMode(mode === 'human' ? 'skeleton' : 'human');
  }, [mode, setMode]);

  const selectWorld = useCallback((world: WorldMode) => {
    setSelectedWorld(world);
    setModeState(world);
    localStorage.setItem(STORAGE_SELECTED_KEY, world);
    localStorage.setItem(STORAGE_MODE_KEY, world);
  }, []);

  const clearWorldSelection = useCallback(() => {
    setSelectedWorld(null);
    localStorage.removeItem(STORAGE_SELECTED_KEY);
  }, []);

  const value = useMemo(
    () => ({
      mode,
      selectedWorld,
      isSkeleton: mode === 'skeleton',
      isHuman: mode === 'human',
      toggleMode,
      setMode,
      selectWorld,
      clearWorldSelection,
      isTransitioning,
      setIsTransitioning,
    }),
    [mode, selectedWorld, toggleMode, setMode, selectWorld, clearWorldSelection, isTransitioning]
  );

  return <WorldContext.Provider value={value}>{children}</WorldContext.Provider>;
};

export const WorldProvider = WorldModeControllerProvider;

export const useWorldModeController = (): WorldModeControllerContextType => {
  const context = useContext(WorldContext);
  if (!context) {
    throw new Error('useWorldModeController must be used within a WorldModeControllerProvider');
  }
  return context;
};

export const useWorld = useWorldModeController;

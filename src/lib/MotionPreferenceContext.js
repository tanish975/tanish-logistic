import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
} from 'react';
import { MotionConfig } from 'framer-motion';

const STORAGE_KEY = 'tanish-logistic-motion-preference';
const DEFAULT_SNAPSHOT = Object.freeze({
  preference: 'system',
  prefersReducedMotion: false,
  isReady: false,
});

function createMotionPreferenceStore() {
  let snapshot = DEFAULT_SNAPSHOT;
  let initialized = false;
  let mediaQuery;
  let storageListener;
  let systemPreferenceListener;
  const subscribers = new Set();

  function notifySubscribers() {
    subscribers.forEach((subscriber) => subscriber());
  }

  function updateSnapshot(nextSnapshot) {
    if (
      snapshot.preference === nextSnapshot.preference &&
      snapshot.prefersReducedMotion === nextSnapshot.prefersReducedMotion &&
      snapshot.isReady === nextSnapshot.isReady
    ) {
      return;
    }

    snapshot = Object.freeze(nextSnapshot);
    notifySubscribers();
  }

  function getSavedPreference() {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      return saved === 'on' || saved === 'off' ? saved : 'system';
    } catch {
      return 'system';
    }
  }

  function initialize() {
    if (initialized || typeof window === 'undefined') return;
    initialized = true;
    mediaQuery = window.matchMedia?.('(prefers-reduced-motion: reduce)');

    updateSnapshot({
      preference: getSavedPreference(),
      prefersReducedMotion: Boolean(mediaQuery?.matches),
      isReady: true,
    });

    systemPreferenceListener = (event) => {
      updateSnapshot({ ...snapshot, prefersReducedMotion: event.matches });
    };

    if (mediaQuery?.addEventListener) {
      mediaQuery.addEventListener('change', systemPreferenceListener);
    } else {
      mediaQuery?.addListener?.(systemPreferenceListener);
    }

    storageListener = (event) => {
      if (event.key === STORAGE_KEY || event.key === null) {
        updateSnapshot({ ...snapshot, preference: getSavedPreference() });
      }
    };
    window.addEventListener('storage', storageListener);
  }

  function cleanup() {
    if (!initialized || typeof window === 'undefined') return;
    if (mediaQuery?.removeEventListener) {
      mediaQuery.removeEventListener('change', systemPreferenceListener);
    } else {
      mediaQuery?.removeListener?.(systemPreferenceListener);
    }
    window.removeEventListener('storage', storageListener);
    mediaQuery = undefined;
    storageListener = undefined;
    systemPreferenceListener = undefined;
    initialized = false;
  }

  function subscribe(subscriber) {
    subscribers.add(subscriber);
    initialize();
    return () => {
      subscribers.delete(subscriber);
      if (subscribers.size === 0) cleanup();
    };
  }

  function getSnapshot() {
    return snapshot;
  }

  function getServerSnapshot() {
    return DEFAULT_SNAPSHOT;
  }

  function setMotionEnabled(enabled) {
    initialize();
    const preference = enabled ? 'on' : 'off';
    try {
      window.localStorage.setItem(STORAGE_KEY, preference);
    } catch {
      // Keep the current-page preference even if storage is unavailable.
    }
    updateSnapshot({ ...snapshot, preference, isReady: true });
  }

  function resetMotionPreference() {
    initialize();
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // The system preference still applies for the current page.
    }
    updateSnapshot({ ...snapshot, preference: 'system', isReady: true });
  }

  return {
    subscribe,
    getSnapshot,
    getServerSnapshot,
    setMotionEnabled,
    resetMotionPreference,
  };
}

export const MotionPreferenceContext = createContext({
  motionEnabled: true,
  prefersReducedMotion: false,
  preference: 'system',
  isReady: true,
  setMotionEnabled: () => {},
  resetMotionPreference: () => {},
});

export function MotionPreferenceProvider({ children }) {
  const [store] = useState(createMotionPreferenceStore);
  const systemState = useSyncExternalStore(
    store.subscribe,
    store.getSnapshot,
    store.getServerSnapshot
  );
  const motionEnabled =
    systemState.preference === 'on' ||
    (systemState.preference === 'system' && !systemState.prefersReducedMotion);

  useEffect(() => {
    document.documentElement.dataset.motion = motionEnabled ? 'on' : 'off';
  }, [motionEnabled]);

  const setMotionEnabled = useCallback(
    (enabled) => store.setMotionEnabled(enabled),
    [store]
  );
  const resetMotionPreference = useCallback(
    () => store.resetMotionPreference(),
    [store]
  );

  const value = useMemo(
    () => ({
      motionEnabled,
      prefersReducedMotion: systemState.prefersReducedMotion,
      preference: systemState.preference,
      isReady: systemState.isReady,
      setMotionEnabled,
      resetMotionPreference,
    }),
    [
      motionEnabled,
      systemState.prefersReducedMotion,
      systemState.preference,
      systemState.isReady,
      setMotionEnabled,
      resetMotionPreference,
    ]
  );

  return (
    <MotionPreferenceContext.Provider value={value}>
      <MotionConfig reducedMotion={motionEnabled ? 'never' : 'always'}>
        {children}
      </MotionConfig>
    </MotionPreferenceContext.Provider>
  );
}

export function useMotionPreference() {
  return useContext(MotionPreferenceContext);
}

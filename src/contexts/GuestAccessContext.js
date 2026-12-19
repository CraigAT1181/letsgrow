import { createContext, useContext, useMemo, useState } from 'react';

const GuestAccessContext = createContext(null);

export function GuestAccessProvider({ children }) {
  const [hasGuestAccess, setHasGuestAccess] = useState(false);

  const value = useMemo(
    () => ({
      hasGuestAccess,
      continueAsGuest: () => setHasGuestAccess(true),
    }),
    [hasGuestAccess]
  );

  return <GuestAccessContext.Provider value={value}>{children}</GuestAccessContext.Provider>;
}

export function useGuestAccess() {
  const context = useContext(GuestAccessContext);

  if (!context) {
    throw new Error('useGuestAccess must be used inside GuestAccessProvider.');
  }

  return context;
}

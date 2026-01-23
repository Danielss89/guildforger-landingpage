"use client";

import * as React from "react";
import dynamic from "next/dynamic";

// Lazy load the popup modal - only loaded when user clicks a CTA
const NotifyPopupModal = dynamic(() => import("./notify-popup-modal"), {
  ssr: false,
  loading: () => null,
});

// Context for managing popup state globally
interface NotifyPopupContextType {
  isOpen: boolean;
  openPopup: () => void;
  closePopup: () => void;
}

const NotifyPopupContext = React.createContext<NotifyPopupContextType | null>(null);

export function useNotifyPopup() {
  const context = React.useContext(NotifyPopupContext);
  if (!context) {
    throw new Error("useNotifyPopup must be used within NotifyPopupProvider");
  }
  return context;
}

export function NotifyPopupProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = React.useState(false);
  const [hasOpened, setHasOpened] = React.useState(false);

  const openPopup = React.useCallback(() => {
    setHasOpened(true);
    setIsOpen(true);
  }, []);
  const closePopup = React.useCallback(() => setIsOpen(false), []);

  return (
    <NotifyPopupContext.Provider value={{ isOpen, openPopup, closePopup }}>
      {children}
      {/* Only render popup component after first open - enables code splitting */}
      {hasOpened && <NotifyPopupModal isOpen={isOpen} onClose={closePopup} />}
    </NotifyPopupContext.Provider>
  );
}

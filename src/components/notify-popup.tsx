"use client";

import * as React from "react";
import dynamic from "next/dynamic";

// Lazy load the popup modal - only loaded when user clicks a CTA
const NotifyPopupModal = dynamic(() => import("./notify-popup-modal"), {
  ssr: false,
  loading: () => null,
});

// Where the visitor opened the popup from (sent with the sign-up analytics event)
export type NotifySource = "page" | "post" | "header";

// Context for managing popup state globally
interface NotifyPopupContextType {
  isOpen: boolean;
  openPopup: () => void;
  openPopupFrom: (source: NotifySource) => void;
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
  const [source, setSource] = React.useState<NotifySource>("page");

  const openPopupFrom = React.useCallback((from: NotifySource) => {
    setSource(from);
    setHasOpened(true);
    setIsOpen(true);
  }, []);
  const openPopup = React.useCallback(() => openPopupFrom("page"), [openPopupFrom]);
  const closePopup = React.useCallback(() => setIsOpen(false), []);

  return (
    <NotifyPopupContext.Provider value={{ isOpen, openPopup, openPopupFrom, closePopup }}>
      {children}
      {/* Only render popup component after first open - enables code splitting */}
      {hasOpened && <NotifyPopupModal isOpen={isOpen} onClose={closePopup} source={source} />}
    </NotifyPopupContext.Provider>
  );
}

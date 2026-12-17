"use client";

import * as React from "react";
import { Button, type ButtonProps } from "@/components/ui/button";
import { useNotifyPopup, type NotifySource } from "@/components/notify-popup";

interface NotifyCtaButtonProps extends Omit<ButtonProps, "onClick" | "asChild"> {
  children: React.ReactNode;
  source?: NotifySource;
}

export function NotifyCtaButton({ children, source = "page", ...props }: NotifyCtaButtonProps) {
  const { openPopupFrom } = useNotifyPopup();

  return (
    <Button onClick={() => openPopupFrom(source)} {...props}>
      {children}
    </Button>
  );
}

// Plain button version for pages that don't use the Button component
interface NotifyCtaLinkProps {
  children: React.ReactNode;
  className?: string;
  source?: NotifySource;
}

export function NotifyCtaLink({ children, className, source = "page" }: NotifyCtaLinkProps) {
  const { openPopupFrom } = useNotifyPopup();

  return (
    <button onClick={() => openPopupFrom(source)} className={className}>
      {children}
    </button>
  );
}

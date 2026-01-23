"use client";

import * as React from "react";
import { Button, type ButtonProps } from "@/components/ui/button";
import { useNotifyPopup } from "@/components/notify-popup";

interface NotifyCtaButtonProps extends Omit<ButtonProps, "onClick" | "asChild"> {
  children: React.ReactNode;
}

export function NotifyCtaButton({ children, ...props }: NotifyCtaButtonProps) {
  const { openPopup } = useNotifyPopup();

  return (
    <Button onClick={openPopup} {...props}>
      {children}
    </Button>
  );
}

// Plain button version for pages that don't use the Button component
interface NotifyCtaLinkProps {
  children: React.ReactNode;
  className?: string;
}

export function NotifyCtaLink({ children, className }: NotifyCtaLinkProps) {
  const { openPopup } = useNotifyPopup();

  return (
    <button onClick={openPopup} className={className}>
      {children}
    </button>
  );
}

import { createContext } from 'react';

export type ToastType = 'error' | 'info' | 'success';

export type ToastOptions = {
  type?: ToastType;
  actionLabel?: string;
  onAction?: () => void;
  durationMs?: number;
};

type ToastContextValue = {
  showToast: (message: string, options?: ToastOptions) => void;
  dismissToast: (id: string) => void;
};

export const ToastContext = createContext<ToastContextValue | null>(null);

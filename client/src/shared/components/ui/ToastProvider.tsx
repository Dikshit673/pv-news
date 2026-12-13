import { nanoid } from 'nanoid';
import {
  type ReactNode,
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react';

import {
  ToastContext,
  type ToastOptions,
  type ToastType,
} from '@/shared/context/ToastContext';

type ToastMessage = {
  id: string;
  message: string;
  type: ToastType;
  actionLabel?: string;
  onAction?: () => void;
};

type ToastProviderProps = {
  children: ReactNode;
};

export const ToastProvider = ({ children }: ToastProviderProps) => {
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const timers = useRef(new Map<string, number>());

  const dismissToast = useCallback((id: string) => {
    const timer = timers.current.get(id);
    if (timer !== undefined) window.clearTimeout(timer);
    timers.current.delete(id);
    setToasts((currentToasts) =>
      currentToasts.filter((toast) => toast.id !== id)
    );
  }, []);

  const showToast = useCallback(
    (message: string, options: ToastOptions = {}) => {
      const id = nanoid();
      const { durationMs = 6000, ...toastOptions } = options;

      setToasts((currentToasts) => [
        ...currentToasts,
        {
          id,
          message,
          type: 'error',
          ...toastOptions,
        },
      ]);

      if (durationMs > 0) {
        timers.current.set(
          id,
          window.setTimeout(() => dismissToast(id), durationMs)
        );
      }
    },
    [dismissToast]
  );

  useEffect(
    () => () => {
      timers.current.forEach((timer) => window.clearTimeout(timer));
      timers.current.clear();
    },
    []
  );

  return (
    <ToastContext.Provider value={{ showToast, dismissToast }}>
      {children}
      <ol className='toast-viewport' aria-label='Notifications'>
        {toasts.map((toast) => (
          <li
            className={`toast toast--${toast.type}`}
            key={toast.id}
            role={toast.type === 'error' ? 'alert' : 'status'}
          >
            <p className='toast__message'>{toast.message}</p>
            <div className='toast__actions'>
              {toast.actionLabel && toast.onAction && (
                <button
                  className='toast__action'
                  type='button'
                  onClick={() => {
                    dismissToast(toast.id);
                    toast.onAction?.();
                  }}
                >
                  {toast.actionLabel}
                </button>
              )}
              <button
                className='toast__dismiss'
                type='button'
                aria-label='Dismiss notification'
                onClick={() => dismissToast(toast.id)}
              >
                ×
              </button>
            </div>
          </li>
        ))}
      </ol>
    </ToastContext.Provider>
  );
};

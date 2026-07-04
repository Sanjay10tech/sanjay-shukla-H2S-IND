'use client';

import { Toaster } from 'sonner';

export function ToastProvider() {
  return (
    <Toaster
      position="bottom-right"
      toastOptions={{
        className: 'border border-border/60 bg-card text-foreground shadow-lg',
        style: {
          borderRadius: '1rem',
          padding: '1rem',
        },
      }}
      closeButton
      richColors
    />
  );
}

"use client";

import { Toast as BaseToast } from "@base-ui/react/toast";
import type * as React from "react";
import { Icon } from "../internal/icon.tsx";

type ToastKind = "ok" | "warn" | "fail";

export interface ToastOptions {
  /** Names what happened: "Removed mia@example.org". */
  title: string;
  description?: string;
  kind?: ToastKind;
  /** Adds Undo, which runs once and closes the toast. It must be safe to ignore. */
  undo?: () => void;
  timeout?: number;
}

export function ToastProvider({ children }: { children: React.ReactNode }) {
  return (
    <BaseToast.Provider timeout={8000} limit={3}>
      {children}
      <BaseToast.Portal>
        <BaseToast.Viewport className="af-toast-viewport">
          <ToastList />
        </BaseToast.Viewport>
      </BaseToast.Portal>
    </BaseToast.Provider>
  );
}

function ToastList() {
  const { toasts } = BaseToast.useToastManager();
  return toasts.map((toast) => {
    const kind = (toast.type as ToastKind | undefined) ?? "ok";
    return (
      <BaseToast.Root key={toast.id} toast={toast} className="af-toast">
        <Icon name={kind} className={`af-${kind}`} />
        <div>
          <BaseToast.Title render={<span />} />
          <BaseToast.Description render={<small />} />
        </div>
        <span className="af-toast-actions">
          {toast.actionProps ? (
            <BaseToast.Action className="af-button af-button--ghost af-button--sm" />
          ) : null}
          <BaseToast.Close className="af-icon-button" aria-label="Dismiss">
            <Icon name="x" />
          </BaseToast.Close>
        </span>
      </BaseToast.Root>
    );
  });
}

let nextId = 0;

export function useToast() {
  const manager = BaseToast.useToastManager();
  return {
    add({ title, description, kind = "ok", undo, timeout }: ToastOptions) {
      nextId += 1;
      const id = `af-toast-${nextId}`;
      return manager.add({
        id,
        title,
        description,
        type: kind,
        timeout,
        priority: kind === "fail" ? "high" : "low",
        actionProps: undo
          ? {
              children: "Undo",
              onClick: () => {
                manager.close(id);
                undo();
              },
            }
          : undefined,
      });
    },
    close: manager.close,
  };
}

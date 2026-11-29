import { Toast as BaseToast } from "@base-ui/react/toast";
import type * as React from "react";
import { Icon } from "../internal/icon";

type ToastKind = "ok" | "warn" | "fail";

export interface ToastOptions {
  /** Names what happened: "Removed mia@example.org". */
  title: string;
  description?: string;
  kind?: ToastKind;
  /** Adds Undo. It must be safe to ignore: the same result stays reachable elsewhere. */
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
        <span className={`af-${kind}`}>
          <Icon name={kind === "ok" ? "ok" : kind} />
        </span>
        <div>
          <BaseToast.Title render={<span />} />
          <BaseToast.Description render={<small />} />
        </div>
        <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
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

export function useToast() {
  const manager = BaseToast.useToastManager();
  return {
    add({ title, description, kind = "ok", undo, timeout }: ToastOptions) {
      return manager.add({
        title,
        description,
        type: kind,
        timeout,
        priority: kind === "fail" ? "high" : "low",
        actionProps: undo ? { children: "Undo", onClick: undo } : undefined,
      });
    },
    close: manager.close,
  };
}

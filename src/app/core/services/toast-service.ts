import { Injectable, signal } from '@angular/core';

export type ToastType = 'success' | 'warning' | 'danger';

export interface Toast {
  id: number;
  type: ToastType;
  message: string;
}

const TOAST_DURATION_MS = 3000;

@Injectable({ providedIn: 'root' })
export class ToastService {
  private readonly toastList = signal<Toast[]>([]);
  private nextId = 1;

  readonly toasts = this.toastList.asReadonly();

  show(type: ToastType, message: string): void {
    const id = this.nextId++;
    this.toastList.update((toasts) => [...toasts, { id, type, message }]);
    setTimeout(() => this.dismiss(id), TOAST_DURATION_MS);
  }

  dismiss(id: number): void {
    this.toastList.update((toasts) => toasts.filter((toast) => toast.id !== id));
  }
}